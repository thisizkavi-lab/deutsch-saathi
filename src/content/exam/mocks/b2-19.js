// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 19
// Theme: Arbeitsmigration & Fachkräfte (Anerkennung ausländischer Abschlüsse, Onboarding internationaler Teams, Deutsch am Arbeitsplatz vs. Englisch, Brain Drain, Betriebsvereinbarung Integration)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_19 = {
  id: 'b2-19',
  level: 'b2',
  title: 'Übungssatz 19 · Arbeitsmigration & Fachkräfte',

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
            prompt: 'Das kommunale Welcome Center berät ausschließlich Arbeitgeber aus der Industrie.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür braucht man bei der offenen Sprechstunde am Donnerstag keinen Termin?',
            options: [
              { key: 'a', label: 'a', text: 'Für eine ausführliche rechtliche Prüfung von Arbeitsverträgen.' },
              { key: 'b', label: 'b', text: 'Für eine erste Orientierung zu Anerkennung und Sprachkursen.' },
              { key: 'c', label: 'c', text: 'Für die beglaubigte Übersetzung von Hochschulzeugnissen.' },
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
                speaker: 'Sven',
                gender: 'male',
                de: 'Hast du schon das neue Online-Portal für die Anerkennung ausländischer Abschlüsse getestet, Priya? In den Nachrichten hieß es, damit würden die Wartezeiten sofort für alle Bewerber halbiert.',
                marks: [
                  ['damit würden die Wartezeiten sofort für alle Bewerber halbiert', 'trap'],
                ],
              },
              {
                speaker: 'Priya',
                gender: 'female',
                de: 'Ich habe meine Unterlagen für den Ingenieurabschluss letzte Woche tatsächlich darüber hochgeladen. Die digitale Checkliste und der Dokumentenupload funktionieren wirklich übersichtlich. Allerdings darf man sich nichts vormachen: Die eigentliche fachliche Prüfung in der Behörde dauert wegen Personalmangels immer noch mehrere Monate.',
                marks: [
                  ['Die digitale Checkliste und der Dokumentenupload funktionieren wirklich übersichtlich', 'trap'],
                  ['Die eigentliche fachliche Prüfung in der Behörde dauert wegen Personalmangels immer noch mehrere Monate', 'answer'],
                ],
              },
              {
                speaker: 'Sven',
                gender: 'male',
                de: 'Schade, wir bräuchten gerade dringend Verstärkung im Konstruktionsteam. Wobei mich bei der Einarbeitung neuer internationaler Kolleginnen etwas ganz anderes noch mehr sorgt. Zusätzliche Software-Lizenzen bewilligt die Geschäftsleitung problemlos, und die meisten Kolleginnen im Büro sind total hilfsbereit. Aber niemand plant für die Patinnen feste Zeitfenster im Wochenplan ein, sodass das Einarbeiten immer irgendwie zwischen zwei Terminen untergeht.',
                marks: [
                  ['Zusätzliche Software-Lizenzen bewilligt die Geschäftsleitung problemlos', 'trap'],
                  ['die meisten Kolleginnen im Büro sind total hilfsbereit', 'trap'],
                  ['niemand plant für die Patinnen feste Zeitfenster im Wochenplan ein, sodass das Einarbeiten immer irgendwie zwischen zwei Terminen untergeht', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Laut Priya verkürzt das neue Online-Portal die fachliche Bearbeitungszeit in der Behörde bereits deutlich.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Lob-dann-Einschränkung-Falle',
                  en: 'Praise-then-pivot trap',
                  ne: 'सुरुमा तारिफ गरेर वास्तविक समस्या बताउने जाल',
                },
                evidence: 'Die eigentliche fachliche Prüfung in der Behörde dauert wegen Personalmangels immer noch mehrere Monate.',
                explain: {
                  en: 'Priya praises the clear checklist and digital upload, but right after “Allerdings” she says the actual review at the office still takes several months due to staff shortages.',
                  ne: 'Priya ले अनलाइन चेकलिस्ट र अपलोडको तारिफ गर्छिन्, तर “Allerdings” पछि कर्मचारी अभावले सरकारी जाँच अझै महिनौँ लाग्छ भन्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was sieht Sven bei der Einarbeitung internationaler Fachkräfte in seiner Abteilung als größtes Problem?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Geschäftsleitung spart bei notwendigen Computerprogrammen.' },
                  { key: 'b', label: 'b', text: 'Betreuende Kolleginnen bekommen keine feste Zeit für das Onboarding.' },
                  { key: 'c', label: 'c', text: 'Im bestehenden Team fehlt die Bereitschaft zur gegenseitigen Hilfe.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out issues trap',
                  ne: 'अस्वीकार गरिएका बुँदाको जाल',
                },
                evidence: 'Aber niemand plant für die Patinnen feste Zeitfenster im Wochenplan ein, sodass das Einarbeiten immer irgendwie zwischen zwei Terminen untergeht.',
                explain: {
                  en: 'Sven rules out software costs (approved easily) and colleague reluctance (most are very helpful). The real bottleneck is that mentors get no scheduled time in their weekly plan.',
                  ne: 'Sven ले सफ्टवेयर र साथीहरूको सहयोगमा समस्या नभएको बताउँछन्। मुख्य समस्या मेन्टरहरूका लागि हप्ताको तालिकामा छुट्टै समय नछुट्याइनु हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Guten Tag, ich rufe für meine Schwester an, die vor zwei Monaten als ausgebildete Pflegefachkraft nach Deutschland gekommen ist. Kostet die Erstberatung zur Berufsanerkennung bei Ihrem Welcome Center eigentlich eine Gebühr?',
                marks: [
                  ['Kostet die Erstberatung zur Berufsanerkennung bei Ihrem Welcome Center eigentlich eine Gebühr', 'clue'],
                ],
              },
              {
                speaker: 'Frau Hartmann',
                gender: 'female',
                de: 'Nein, überhaupt nicht. Unsere gesamte Erst- und Begleitberatung im Welcome Center ist unabhängig von der Staatsangehörigkeit komplett kostenfrei. Kosten entstehen Ihrer Schwester erst später extern, zum Beispiel wenn Zeugnisse durch vereidigte Übersetzerinnen übertragen oder amtliche Beglaubigungen bezahlt werden müssen.',
                marks: [
                  ['Unsere gesamte Erst- und Begleitberatung im Welcome Center ist unabhängig von der Staatsangehörigkeit komplett kostenfrei', 'answer'],
                  ['wenn Zeugnisse durch vereidigte Übersetzerinnen übertragen oder amtliche Beglaubigungen bezahlt werden müssen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Das ist eine große Erleichterung. Und noch eine Frage zum Deutschlernen: Sie hat bereits das Niveau B eins und arbeitet in Teilzeit im Früh- und Spätdienst. Wäre da ein täglicher Vollzeitkurs am Vormittag sinnvoll oder lieber eine reine Lern-App?',
                marks: [
                  ['ein täglicher Vollzeitkurs am Vormittag', 'trap'],
                  ['eine reine Lern-App', 'trap'],
                ],
              },
              {
                speaker: 'Frau Hartmann',
                gender: 'female',
                de: 'Ein Vormittagskurs in Vollzeit kollidiert leider ständig mit den Klinikschichten, und eine App ohne Lehrkraft trainiert zu wenig freie Patientengespräche. Ich empfehle ihr stattdessen unseren staatlich geförderten Berufssprachkurs für Pflegeberufe am frühen Abend – der deckt genau den Fachwortschatz für B zwei ab und lässt sich gut mit Teilzeit verbinden.',
                marks: [
                  ['kollidiert leider ständig mit den Klinikschichten', 'trap'],
                  ['trainiert zu wenig freie Patientengespräche', 'trap'],
                  ['Ich empfehle ihr stattdessen unseren staatlich geförderten Berufssprachkurs für Pflegeberufe am frühen Abend', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die Erstberatung zur Berufsanerkennung im Welcome Center ist für alle Ratsuchenden kostenlos.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Gebühren-Abgrenzung',
                  en: 'Fee-scope precision',
                  ne: 'शुल्कको सही दायरा छुट्याउने प्रश्न',
                },
                evidence: 'Unsere gesamte Erst- und Begleitberatung im Welcome Center ist unabhängig von der Staatsangehörigkeit komplett kostenfrei.',
                explain: {
                  en: 'Frau Hartmann confirms all initial and follow-up counseling at the Welcome Center is completely free for everyone; fees only arise externally for certified translations or official stamps.',
                  ne: 'Frau Hartmann ले Welcome Center को सुरुवाती र निरन्तर परामर्श सबै नागरिकका लागि पूरै नि:शुल्क भएको बताउँछिन् (बाहिर अनुवाद गर्दा मात्र पैसा लाग्छ)।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welches Sprachangebot empfiehlt Frau Hartmann für Herrn Demirs Schwester?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen täglichen Intensivkurs am Vormittag.' },
                  { key: 'b', label: 'b', text: 'Selbstständiges Üben mit einer digitalen Lern-App.' },
                  { key: 'c', label: 'c', text: 'Einen geförderten Berufssprachkurs für die Pflege am frühen Abend.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Alternativen-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Ich empfehle ihr stattdessen unseren staatlich geförderten Berufssprachkurs für Pflegeberufe am frühen Abend',
                explain: {
                  en: 'She rejects morning full-time classes (clash with hospital shifts) and self-study apps (too little patient-speaking practice), recommending the subsidized early-evening job-specific German course.',
                  ne: 'बिहानको कोर्स ड्युटीसँग जुध्ने र एपमा बिरामीसँग बोल्ने अभ्यास नपुग्ने भन्दै उनले साँझपखको सरकारी अनुदानप्राप्त नर्सिङ जर्मन कोर्स सुझाउँछिन्।',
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
                de: 'Viele mittelständische Technikfirmen klagen über offene Stellen. Ein Hersteller von Solaranlagen in der Nähe von Stuttgart geht seit drei Jahren neue Wege bei der internationalen Personalgewinnung und Einarbeitung. Unser Reporter Jonas Brenner war vor Ort.',
                marks: [
                  ['bei der internationalen Personalgewinnung und Einarbeitung', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als der Betrieb vor drei Jahren begann, Fachkräfte im Ausland zu suchen, verließ man sich zunächst fast ausschließlich auf teure internationale Vermittlungsagenturen. Inzwischen kommen jedoch mehr als die Hälfte aller neuen Technikerinnen und Techniker über direkte Kooperationen mit ausländischen Fachschulen sowie über Empfehlungen eigener Mitarbeitender. Die Kündigungsquote in der Probezeit hat sich seither nicht etwa erhöht, sondern sogar halbiert.',
                marks: [
                  ['verließ man sich zunächst fast ausschließlich auf teure internationale Vermittlungsagenturen', 'trap'],
                  ['Inzwischen kommen jedoch mehr als die Hälfte aller neuen Technikerinnen und Techniker über direkte Kooperationen mit ausländischen Fachschulen sowie über Empfehlungen eigener Mitarbeitender', 'answer'],
                  ['Die Kündigungsquote in der Probezeit hat sich seither nicht etwa erhöht, sondern sogar halbiert', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Besonders überrascht hat die Personalchefin allerdings eine unerwartete Nebenwirkung des neuen Patenprogramms: Nachdem erfahrene Monteure lernten, Arbeitsabläufe klarer und ohne interne Abkürzungen zu erklären, berichteten auch viele langjährige deutsche Beschäftigte von einer deutlich entspannteren und klareren Kommunikation im gesamten Werk.',
                marks: [
                  ['Besonders überrascht hat die Personalchefin', 'clue'],
                  ['berichteten auch viele langjährige deutsche Beschäftigte von einer deutlich entspannteren und klareren Kommunikation im gesamten Werk', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Der Solaranlagen-Hersteller gewinnt internationale Fachkräfte bis heute fast nur über externe Agenturen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Inzwischen-Falle',
                  en: 'Past-vs.-now shift trap',
                  ne: 'पहिले र अहिलेको समय-फरक जाल',
                },
                evidence: 'Inzwischen kommen jedoch mehr als die Hälfte aller neuen Technikerinnen und Techniker über direkte Kooperationen mit ausländischen Fachschulen sowie über Empfehlungen eigener Mitarbeitender.',
                explain: {
                  en: 'Relying on external agencies was only how they started three years ago (“zunächst”). Today (“inzwischen”) over half arrive via direct partnerships with technical colleges and staff referrals.',
                  ne: 'एजेन्सीको भर पर्नु तीन वर्षअघिको सुरुवात मात्र थियो। अहिले आधाभन्दा बढी प्राविधिक सिधै साझेदार कलेज र कर्मचारीको सिफारिसबाट आउँछन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welcher Effekt des Patenprogramms hat die Personalchefin besonders erstaunt?',
                options: [
                  { key: 'a', label: 'a', text: 'Auch langjährige deutsche Beschäftigte erleben eine klarere Kommunikation im Team.' },
                  { key: 'b', label: 'b', text: 'Die Zahl der Kündigungen während der Probezeit ist stark gestiegen.' },
                  { key: 'c', label: 'c', text: 'Erfahrene Monteure weigerten sich, auf Abkürzungen zu verzichten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-outcome trap',
                  ne: 'उल्टो नतिजाको जाल',
                },
                evidence: 'berichteten auch viele langjährige deutsche Beschäftigte von einer deutlich entspannteren und klareren Kommunikation im gesamten Werk.',
                explain: {
                  en: 'Probation-period resignations actually dropped by half, and technicians actively adopted clearer explanations. The surprise was that longtime German staff also benefited from clearer communication.',
                  ne: 'परीक्षण कालमा काम छाड्ने दर आधा घट्यो। सबैभन्दा अचम्मको कुरा चाहिँ लामो समयदेखि काम गरिरहेका जर्मन कर्मचारीले पनि टिममा संवाद स्पष्ट र सहज भएको बताए।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Mensch, Lakshmi, herzlichen Glückwunsch zum Start in der Medizintechnik-Firma in Augsburg! Bei so vielen internationalen Kolleginnen läuft bei euch im Team bestimmt alles auf Englisch, oder?',
                marks: [
                  ['läuft bei euch im Team bestimmt alles auf Englisch', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Nur teilweise, Moritz. Unsere technische Software-Dokumentation und schnelle Kurznachrichten im Chat schreiben wir tatsächlich auf Englisch. Sobald wir aber unsere wöchentlichen Projektbesprechungen oder Übergaben haben, sprechen wir bewusst Deutsch, damit alle Neuankömmlinge im Berufsalltag sicherer werden. Aber sag mal, hast du eigentlich das tolle Angebot aus Berlin angenommen?',
                marks: [
                  ['Unsere technische Software-Dokumentation und schnelle Kurznachrichten im Chat schreiben wir tatsächlich auf Englisch', 'clue'],
                  ['Sobald wir aber unsere wöchentlichen Projektbesprechungen oder Übergaben haben, sprechen wir bewusst Deutsch', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Nein, ich habe gestern schweren Herzens abgesagt. Das Einstiegsgehalt hätte wirklich gestimmt, und ein englischsprachiges Entwicklerteam hätte mir sogar Spaß gemacht. Aber die Firma bestand strikt auf fünf Tagen Anwesenheit im Büro – und solange meine Partnerin ihr Anerkennungspraktikum noch in München abschließt, hätte ich mindestens zwei Tage pro Woche mobil arbeiten müssen.',
                marks: [
                  ['Das Einstiegsgehalt hätte wirklich gestimmt', 'trap'],
                  ['ein englischsprachiges Entwicklerteam hätte mir sogar Spaß gemacht', 'trap'],
                  ['die Firma bestand strikt auf fünf Tagen Anwesenheit im Büro – und solange meine Partnerin ihr Anerkennungspraktikum noch in München abschließt, hätte ich mindestens zwei Tage pro Woche mobil arbeiten müssen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'In Lakshmis neuem Team finden die wöchentlichen Projektbesprechungen auf Deutsch statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kontext-Trennung (Chat vs. Besprechung)',
                  en: 'Context split (chat vs. meetings)',
                  ne: 'च्याट र बैठक छुट्याउने प्रश्न',
                },
                evidence: 'Sobald wir aber unsere wöchentlichen Projektbesprechungen oder Übergaben haben, sprechen wir bewusst Deutsch',
                explain: {
                  en: 'Lakshmi’s team uses English for software docs and quick chat messages, but deliberately conducts weekly project meetings and handovers in German.',
                  ne: 'सफ्टवेयर कागजात र छोटो च्याट अंग्रेजीमा भए पनि हप्ताको प्रोजेक्ट बैठक र हस्तान्तरणमा जानीजानी जर्मन नै बोलिन्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat Moritz das Stellenangebot in Berlin abgelehnt?',
                options: [
                  { key: 'a', label: 'a', text: 'Das angebotene Gehalt war deutlich niedriger als erwartet.' },
                  { key: 'b', label: 'b', text: 'Er wollte nicht in einem englischsprachigen Team arbeiten.' },
                  { key: 'c', label: 'c', text: 'Der Arbeitgeber ließ keine mobilen Arbeitstage neben dem Praktikum seiner Partnerin zu.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Aber die Firma bestand strikt auf fünf Tagen Anwesenheit im Büro – und solange meine Partnerin ihr Anerkennungspraktikum noch in München abschließt, hätte ich mindestens zwei Tage pro Woche mobil arbeiten müssen.',
                explain: {
                  en: 'Moritz says the salary was right and he would have enjoyed an English-speaking team. The dealbreaker was strict five-day office attendance while his partner finishes her recognition internship in Munich.',
                  ne: 'Moritz लाई तलब र अंग्रेजी टिम दुवै मन परेको थियो। तर पार्टनरको म्युनिखमा इन्टर्नसिप नसकिउन्जेल हप्तामा दुई दिन घरबाट काम गर्न नदिएकाले उनले जागिर अस्वीकार गरे।',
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
                de: 'Zum Schluss noch ein Hinweis für internationale Bewerberinnen und regionale Betriebe: Am kommenden Samstag findet im Messezentrum der jährliche Fachkräftetag statt. Organisatorin Andrea Körner fasst die wichtigsten Punkte zusammen.',
                marks: [
                  ['der jährliche Fachkräftetag', 'clue'],
                ],
              },
              {
                speaker: 'Frau Körner',
                gender: 'female',
                de: 'Viele Interessierte zögern vorab, weil sie glauben, für unseren kostenlosen Zeugnis-Kurzcheck müssten bereits teure beglaubigte Übersetzungen vorliegen. Das stimmt ausdrücklich nicht: Für die erste Einschätzung am Samstag reichen ganz normale Kopien oder digitale Scans im Original oder auf Englisch völlig aus.',
                marks: [
                  ['müssten bereits teure beglaubigte Übersetzungen vorliegen', 'trap'],
                  ['Für die erste Einschätzung am Samstag reichen ganz normale Kopien oder digitale Scans im Original oder auf Englisch völlig aus', 'answer'],
                ],
              },
              {
                speaker: 'Frau Körner',
                gender: 'female',
                de: 'Während wir im vergangenen Jahr noch vor allem klassische Lebenslauf-Trainings im Programm hatten, steht diesmal ein ganz praktisches Nachmittagspodium im Mittelpunkt. Statt allgemeiner Gehaltsverhandlungen für Führungskräfte diskutieren Kommunen und Arbeitgeber konkret darüber, wie bezahlbare Werkswohnungen und schnelle Kita-Plätze für zugezogene Familien geschaffen werden können.',
                marks: [
                  ['im vergangenen Jahr noch vor allem klassische Lebenslauf-Trainings', 'trap'],
                  ['Statt allgemeiner Gehaltsverhandlungen für Führungskräfte', 'trap'],
                  ['wie bezahlbare Werkswohnungen und schnelle Kita-Plätze für zugezogene Familien geschaffen werden können', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Für den Zeugnis-Kurzcheck am Samstag müssen Besucher bereits beglaubigte Übersetzungen mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'गलत भ्रम खण्डनको जाल',
                },
                evidence: 'Für die erste Einschätzung am Samstag reichen ganz normale Kopien oder digitale Scans im Original oder auf Englisch völlig aus.',
                explain: {
                  en: 'Frau Körner explicitly debunks this assumption (“Das stimmt ausdrücklich nicht”): plain copies or digital scans in the original language or English are enough for Saturday’s quick check.',
                  ne: 'प्रमाणित अनुवाद चाहिन्छ भन्ने भ्रम उनले सीधै काटेकी छन् — शनिबारको सुरुवाती जाँचका लागि सामान्य कपी वा डिजिटल स्क्यान नै पर्याप्त हुन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worum geht es in der zentralen Nachmittagsrunde des diesjährigen Fachkräftetags?',
                options: [
                  { key: 'a', label: 'a', text: 'Um bezahlbaren Wohnraum und Kinderbetreuung für zugezogene Familien.' },
                  { key: 'b', label: 'b', text: 'Um das Verfassen klassischer deutscher Lebensläufe.' },
                  { key: 'c', label: 'c', text: 'Um Strategien für Gehaltsverhandlungen auf Leitungsebene.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & contrast trap',
                  ne: 'पोहोरको कार्यक्रम र “Statt” शब्दको जाल',
                },
                evidence: 'diskutieren Kommunen und Arbeitgeber konkret darüber, wie bezahlbare Werkswohnungen und schnelle Kita-Plätze für zugezogene Familien geschaffen werden können.',
                explain: {
                  en: 'CV workshops were last year (“im vergangenen Jahr”), and executive salary talks are ruled out (“Statt …”). This year’s centerpiece is affordable staff housing and daycare spots for arriving families.',
                  ne: 'CV तालिम पोहोरको विषय थियो र तलब वार्ता यो पालि हुँदैन (“Statt”)। यस वर्षको मुख्य छलफल बाहिरबाट आउने परिवारका लागि सस्तो कोठा र बालस्याहार केन्द्रबारे हो।',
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
          'Sie hören im Radio ein Interview mit Dr. Katja Sommer, Leiterin der regionalen Fachkräfte-Allianz Südwest, über die Gewinnung und Bindung internationaler Fachkräfte im Mittelstand. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann unterstützt die Fachkräfte-Allianz Südwest kleine und mittlere Betriebe in der Region?',
          options: [
            { key: 'a', label: 'a', text: 'Seit einem halben Jahr.' },
            { key: 'b', label: 'b', text: 'Seit zwei Jahren.' },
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
                de: 'Willkommen bei „Wirtschaft im Gespräch“. Mein Gast heute ist Doktor Katja Sommer, Leiterin der Fachkräfte-Allianz Südwest. Vor genau zwei Jahren haben sich achtzig Handwerks- und Industriebetriebe Ihrer Region zu diesem Netzwerk zusammengeschlossen. Was war damals eigentlich der entscheidende Anstoß – gab es ein neues Förderprogramm aus Brüssel?',
                marks: [
                  ['Vor genau zwei Jahren', 'clue'],
                  ['ein neues Förderprogramm aus Brüssel', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sommer',
                gender: 'female',
                de: 'Nein, Fördergelder aus Brüssel spielten anfangs überhaupt keine Rolle, und auch ein plötzlicher Einbruch bei unseren eigenen Ausbildungszahlen war nicht der Hauptgrund. Ausschlaggebend war vielmehr eine ganz praktische Erfahrung: Ein kleiner Betrieb mit dreißig Beschäftigten hat gar keine eigene Rechtsabteilung, die Visaanträge, Anerkennungsverfahren und Behördenfristen neben dem Tagesgeschäft stemmen kann. Genau diese Verwaltungsarbeit bündeln wir jetzt gemeinsam.',
                marks: [
                  ['Fördergelder aus Brüssel spielten anfangs überhaupt keine Rolle', 'trap'],
                  ['ein plötzlicher Einbruch bei unseren eigenen Ausbildungszahlen war nicht der Hauptgrund', 'trap'],
                  ['Ein kleiner Betrieb mit dreißig Beschäftigten hat gar keine eigene Rechtsabteilung, die Visaanträge, Anerkennungsverfahren und Behördenfristen neben dem Tagesgeschäft stemmen kann', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sie befragen alle neu eingestellten Fachkräfte aus dem Ausland nach ihren ersten sechs Monaten. Was hat Sie an den Ergebnissen am meisten überrascht – klagen die meisten über zu hohe fachliche Anforderungen?',
                marks: [
                  ['klagen die meisten über zu hohe fachliche Anforderungen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sommer',
                gender: 'female',
                de: 'Überraschenderweise kaum. Sowohl die technischen Aufgaben als auch die Überstundenvergütung wurden überwiegend fair bewertet. Was den Menschen hingegen am stärksten zusetzte, lag außerhalb der Werkhalle: die frustrierende Suche nach einer bezahlbaren Wohnung und das Gefühl von Einsamkeit an den ersten Wochenenden. Wer sich privat nicht wohlfühlt, wechselt trotz tollem Arbeitsvertrag oft nach einem Jahr wieder den Ort.',
                marks: [
                  ['Sowohl die technischen Aufgaben als auch die Überstundenvergütung wurden überwiegend fair bewertet', 'trap'],
                  ['die frustrierende Suche nach einer bezahlbaren Wohnung und das Gefühl von Einsamkeit an den ersten Wochenenden', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Unter den Mitgliedsbetrieben hört man aber auch deutliche Frustration. Manche befürchten, dass neue Mitarbeitende gar kein Deutsch lernen wollen oder Übersetzungsprogramme noch zu schlecht sind. Welchen Einwand nehmen Sie selbst am ernstesten?',
                marks: [
                  ['gar kein Deutsch lernen wollen oder Übersetzungsprogramme noch zu schlecht sind', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sommer',
                gender: 'female',
                de: 'Die Lernbereitschaft der Zuwandernden ist nach unseren Zahlen ausgesprochen hoch, und digitale Hilfsmittel funktionieren immer besser. Wirklich gravierend finde ich dagegen die uneinheitlichen und extrem langen Bearbeitungszeiten der Anerkennungsstellen in den einzelnen Bundesländern. Wenn hochqualifizierte Bewerberinnen acht oder zehn Monate auf einen Bescheid warten müssen, unterschreiben sie irgendwann entnervt bei Firmen in anderen Ländern.',
                marks: [
                  ['Die Lernbereitschaft der Zuwandernden ist nach unseren Zahlen ausgesprochen hoch', 'trap'],
                  ['die uneinheitlichen und extrem langen Bearbeitungszeiten der Anerkennungsstellen in den einzelnen Bundesländern. Wenn hochqualifizierte Bewerberinnen acht oder zehn Monate auf einen Bescheid warten müssen, unterschreiben sie irgendwann entnervt bei Firmen in anderen Ländern', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Einige Unternehmen aus Ihrem Netzwerk bezahlen ihren internationalen Mitarbeitenden inzwischen vier Stunden Deutschunterricht pro Woche während der regulären Arbeitszeit. Ist das für kleinere Betriebe nicht schlicht zu teuer?',
                marks: [
                  ['vier Stunden Deutschunterricht pro Woche während der regulären Arbeitszeit', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sommer',
                gender: 'female',
                de: 'Gesetzlich verpflichtet ist dazu niemand, und natürlich zögern manche Chefs beim ersten Blick auf die Rechnung. Rechnet man jedoch nüchtern nach, lohnt sich diese Investition rasch: Eine einzige vorzeitige Kündigung oder ein teures Missverständnis bei Sicherheitsabläufen kostet den Betrieb ein Vielfaches eines halbjährigen Sprachkurses. Außerdem steigen Motivation und Bindung spürbar, wenn Mitarbeitende nicht völlig erschöpft spät abends pauken müssen.',
                marks: [
                  ['Gesetzlich verpflichtet ist dazu niemand', 'trap'],
                  ['Eine einzige vorzeitige Kündigung oder ein teures Missverständnis bei Sicherheitsabläufen kostet den Betrieb ein Vielfaches eines halbjährigen Sprachkurses', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sie bieten nicht nur Kurse für Neuankömmlinge an, sondern auch Workshops zur interkulturellen Zusammenarbeit für bestehende deutsche Teams. Was verändert sich dadurch im Alltag?',
                marks: [
                  ['Workshops zur interkulturellen Zusammenarbeit für bestehende deutsche Teams', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sommer',
                gender: 'female',
                de: 'Die Teams stellen keineswegs komplett auf Englisch um, und niemand erwartet plötzlich ein völlig neues Verhalten. Entscheidend ist vielmehr, dass unausgesprochene Erwartungen – etwa wie direkt man Kritik äußert, wann man bei Unsicherheit nachfragt oder wie strikt Pausen geregelt sind – endlich offen besprochen werden. Dadurch verschwinden stille Missverständnisse, bevor echte Konflikte entstehen.',
                marks: [
                  ['Die Teams stellen keineswegs komplett auf Englisch um', 'trap'],
                  ['dass unausgesprochene Erwartungen – etwa wie direkt man Kritik äußert, wann man bei Unsicherheit nachfragt oder wie strikt Pausen geregelt sind – endlich offen besprochen werden', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss: Was muss sich in der deutschen Fachkräftepolitik langfristig ändern, damit wir im internationalen Wettbewerb mithalten können?',
                marks: [
                  ['langfristig ändern', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sommer',
                gender: 'female',
                de: 'Weder hilft es, sämtliche Qualitätsprüfungen abzuschaffen, noch sollten wir Fachkräfte nur als befristete Arbeitskräfte auf Zeit betrachten. Erfolgreich werden wir erst dann sein, wenn wir zügige digitale Anerkennungsverfahren mit einer echten Willkommenskultur vor Ort verbinden – also bezahlbare Wohnungen, Kitaplätze und verlässliche Perspektiven für die gesamte Familie mitdenken.',
                marks: [
                  ['Weder hilft es, sämtliche Qualitätsprüfungen abzuschaffen', 'trap'],
                  ['noch sollten wir Fachkräfte nur als befristete Arbeitskräfte auf Zeit betrachten', 'trap'],
                  ['wenn wir zügige digitale Anerkennungsverfahren mit einer echten Willkommenskultur vor Ort verbinden – also bezahlbare Wohnungen, Kitaplätze und verlässliche Perspektiven für die gesamte Familie mitdenken', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Grund für die Gründung der Fachkräfte-Allianz Südwest?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein neues europäisches Förderprogramm verpflichtete die Region dazu.' },
                  { key: 'b', label: 'b', text: 'Die Zahl der einheimischen Auszubildenden war plötzlich eingebrochen.' },
                  { key: 'c', label: 'c', text: 'Kleineren Betrieben fehlten eigene Fachleute für Visa- und Anerkennungsformalitäten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Auslöser-Falle',
                  en: 'Negated-triggers trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Ein kleiner Betrieb mit dreißig Beschäftigten hat gar keine eigene Rechtsabteilung, die Visaanträge, Anerkennungsverfahren und Behördenfristen neben dem Tagesgeschäft stemmen kann.',
                explain: {
                  en: 'Dr. Sommer explicitly rules out EU subsidies and a sudden drop in domestic trainees; the real trigger was that small firms lack dedicated legal staff to handle visa and recognition bureaucracy alone.',
                  ne: 'Dr. Sommer ले ब्रसेल्सको अनुदान र स्थानीय प्रशिक्षार्थी घटेको कारण दुवै नकारिन्। ३० जना कर्मचारी भएका साना कम्पनीसँग भिसा र मान्यताको कागजी काम सम्हाल्ने छुट्टै कानुनी विभाग नहुनु मुख्य कारण थियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was stellte für viele neue Fachkräfte laut Befragung die größte Belastung im ersten halben Jahr dar?',
                options: [
                  { key: 'a', label: 'a', text: 'Wohnungssuche und mangelnde soziale Kontakte außerhalb der Arbeit.' },
                  { key: 'b', label: 'b', text: 'Überforderung durch zu schwierige technische Aufgaben im Betrieb.' },
                  { key: 'c', label: 'c', text: 'Unzufriedenheit mit der Bezahlung von Überstunden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Beruf-vs.-Alltag-Falle',
                  en: 'Job-vs.-private-life trap',
                  ne: 'काम र निजी जीवन छुट्याउने जाल',
                },
                evidence: 'Was den Menschen hingegen am stärksten zusetzte, lag außerhalb der Werkhalle: die frustrierende Suche nach einer bezahlbaren Wohnung und das Gefühl von Einsamkeit an den ersten Wochenenden.',
                explain: {
                  en: 'Technical tasks and overtime pay were rated fair; the biggest strain happened outside work — finding affordable housing and feeling lonely on early weekends.',
                  ne: 'प्राविधिक काम र ओभरटाइम तलब ठीकै मानियो। तर कामबाहिर सस्तो कोठा नपाउनु र सुरुका छुट्टीका दिनमा एक्लो महसुस हुनु सबैभन्दा ठूलो समस्या देखियो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Problem sieht Dr. Sommer als besonders schwerwiegend an?',
                options: [
                  { key: 'a', label: 'a', text: 'Zu geringe Bereitschaft der Zuwandernden, Deutsch zu lernen.' },
                  { key: 'b', label: 'b', text: 'Lange und regional unterschiedliche Wartezeiten bei der Anerkennung.' },
                  { key: 'c', label: 'c', text: 'Unzuverlässige digitale Übersetzungshilfen im Arbeitsalltag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Vorurteile-Falle',
                  en: 'Refuted-assumptions trap',
                  ne: 'खण्डन गरिएका अनुमानको जाल',
                },
                evidence: 'Wirklich gravierend finde ich dagegen die uneinheitlichen und extrem langen Bearbeitungszeiten der Anerkennungsstellen in den einzelnen Bundesländern.',
                explain: {
                  en: 'She calls language motivation high and digital tools improving; the truly serious issue is inconsistent, months-long recognition waits that push applicants to take jobs in other countries.',
                  ne: 'नयाँ मान्छेमा भाषा सिक्ने जाँगर धेरै छ र प्रविधि पनि सुध्रँदैछ। तर विभिन्न राज्यका कार्यालयमा फरक-फरक र लामो प्रतीक्षा समयले गर्दा दक्ष मान्छे अरू देश जान बाध्य हुन्छन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie begründet Dr. Sommer bezahlte Deutschkurse während der Arbeitszeit?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein neues Gesetz verpflichtet alle Betriebe zur vollständigen Kostenübernahme.' },
                  { key: 'b', label: 'b', text: 'Sprachschulen dürfen für Berufstätige abends keine Kurse mehr anbieten.' },
                  { key: 'c', label: 'c', text: 'Sie verhindern deutlich teurere Kündigungen und Sicherheitsfehler.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wirtschaftliche-Rechnung-Falle',
                  en: 'Cost-benefit rationale check',
                  ne: 'खर्च र फाइदाको तर्क चिन्ने प्रश्न',
                },
                evidence: 'Eine einzige vorzeitige Kündigung oder ein teures Missverständnis bei Sicherheitsabläufen kostet den Betrieb ein Vielfaches eines halbjährigen Sprachkurses.',
                explain: {
                  en: 'She states nobody is legally forced to pay, but calculates that one early resignation or safety misunderstanding costs far more than a six-month language course.',
                  ne: 'कानुनी बाध्यता नभए पनि एउटै कर्मचारीले बीचैमा काम छाड्दा वा सुरक्षामा गल्ती हुँदा हुने नोक्सानी ६ महिनाको भाषा कोर्सको खर्चभन्दा कैयौँ गुणा बढी हुन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was bewirken die interkulturellen Workshops für bestehende deutsche Teams laut Dr. Sommer?',
                options: [
                  { key: 'a', label: 'a', text: 'Unterschwellige Regeln zu Kritik, Rückfragen und Pausen werden offen geklärt.' },
                  { key: 'b', label: 'b', text: 'Die Abteilungen wechseln im gesamten Betrieb vollständig auf Englisch.' },
                  { key: 'c', label: 'c', text: 'Alle bisherigen Arbeitsabläufe im Unternehmen werden sofort ersetzt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Übertreibungs-Falle',
                  en: 'Exaggeration distractor trap',
                  ne: 'अतिशयोक्ति विकल्पको जाल',
                },
                evidence: 'dass unausgesprochene Erwartungen – etwa wie direkt man Kritik äußert, wann man bei Unsicherheit nachfragt oder wie strikt Pausen geregelt sind – endlich offen besprochen werden.',
                explain: {
                  en: 'Teams do not switch completely to English or overhaul every routine; the workshops bring unspoken rules about feedback, asking questions, and breaks into the open before friction grows.',
                  ne: 'टिमले पूरै अंग्रेजी अपनाउने वा सबै चलन बदल्ने होइन, बरु आलोचना गर्ने शैली, प्रश्न सोध्ने बानी र ब्रेकको नियम खुला छलफल गरेर गलतफहमी हटाइन्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welchen langfristigen Kurs empfiehlt Dr. Sommer für die deutsche Fachkräftepolitik?',
                options: [
                  { key: 'a', label: 'a', text: 'Sämtliche fachlichen Gleichwertigkeitsprüfungen komplett streichen.' },
                  { key: 'b', label: 'b', text: 'Schnelle digitale Anerkennung mit langfristigen Angeboten für ganze Familien verbinden.' },
                  { key: 'c', label: 'c', text: 'Ausländische Fachkräfte vorrangig über befristete Kurzzeitverträge anwerben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Balance-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका चरम विकल्पको जाल',
                },
                evidence: 'wenn wir zügige digitale Anerkennungsverfahren mit einer echten Willkommenskultur vor Ort verbinden – also bezahlbare Wohnungen, Kitaplätze und verlässliche Perspektiven für die gesamte Familie mitdenken.',
                explain: {
                  en: 'She rejects both scrapping quality checks and treating newcomers as temporary labor, advocating fast digital recognition paired with housing, childcare, and real prospects for whole families.',
                  ne: 'उनले जाँच पूरै हटाउनु र अस्थायी मजदुरजस्तो व्यवहार गर्नु दुवै अस्वीकार गर्दै छिटो डिजिटल मान्यता र पूरै परिवारका लागि आवास-बालस्याहारको व्यवस्था जोड्न सुझाउँछिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Fachkräftezuwanderung und Brain Drain – wer gewinnt, wer verliert?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Prof. Dr. Thomas Bergmann (b) oder die Pflegedienstleiterin Anja Novak (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer begrüßt die Gäste zur Gesprächsrunde über globale Fachkräftewanderung?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
            { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Bergmann (Arbeitsmarktforscher)' },
            { key: 'c', label: 'c', text: 'Anja Novak (Pflegedienstleiterin)' },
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
                de: 'Guten Abend und herzlich willkommen zu unserer Gesprächsrunde über globale Fachkräftewanderung. Zu Gast im Studio sind der Arbeitsmarktforscher Professor Doktor Thomas Bergmann und Anja Novak, Pflegedienstleiterin an einem großen Klinikum. Frau Novak, deutsche Krankenhäuser werben derzeit intensiv im Ausland um Personal – ist das angesichts unseres Mangels nicht einfach notwendig?',
                marks: [
                  ['deutsche Krankenhäuser werben derzeit intensiv im Ausland um Personal', 'clue'],
                ],
              },
              {
                speaker: 'Anja Novak (Pflegedienstleiterin)',
                gender: 'female',
                de: 'Wir spüren den Personalmangel auf jeder Station, das steht außer Frage. Trotzdem warne ich aus eigener Erfahrung vor aggressiver Abwerbung in Ländern, die selbst unter akutem Fachkräftemangel leiden. Wenn wir dort ganze Jahrgänge fertig ausgebildeter Pflegekräfte abziehen, reißen wir enorme Lücken in die dortige Gesundheitsversorgung – das ist ethisch einfach nicht vertretbar.',
                marks: [
                  ['warne ich aus eigener Erfahrung vor aggressiver Abwerbung in Ländern, die selbst unter akutem Fachkräftemangel leiden', 'answer'],
                  ['reißen wir enorme Lücken in die dortige Gesundheitsversorgung', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Ein ernster Einwand, wobei die Wirkung nicht immer nur einseitig negativ sein muss. Ich sehe das in meiner eigenen Verwandtschaft: Mein Cousin hat vor zwölf Jahren als Elektroingenieur in Deutschland gearbeitet, regelmäßig seine Familie unterstützt und später mit dem hier gesammelten Know-how in seiner Heimatstadt eine eigene Ausbildungswerkstatt aufgebaut.',
                marks: [
                  ['Ich sehe das in meiner eigenen Verwandtschaft', 'clue'],
                  ['Mein Cousin hat vor zwölf Jahren als Elektroingenieur in Deutschland gearbeitet, regelmäßig seine Familie unterstützt und später mit dem hier gesammelten Know-how in seiner Heimatstadt eine eigene Ausbildungswerkstatt aufgebaut', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Bergmann',
                gender: 'male',
                de: 'Genau solche zirkulären Wege zeigen, wie fairer Austausch gelingen kann, Frau Richter. Der nachhaltigste Ansatz sind aus meiner Sicht jedoch bilaterale Ausbildungspartnerschaften: Deutschland finanziert dabei gemeinsam mit Partnerländern zusätzliche Ausbildungsplätze vor Ort. Ein Teil der Absolventen kommt regulär nach Deutschland, während der andere Teil die Infrastruktur im Herkunftsland direkt stärkt.',
                marks: [
                  ['Der nachhaltigste Ansatz sind aus meiner Sicht jedoch bilaterale Ausbildungspartnerschaften: Deutschland finanziert dabei gemeinsam mit Partnerländern zusätzliche Ausbildungsplätze vor Ort', 'answer'],
                ],
              },
              {
                speaker: 'Anja Novak (Pflegedienstleiterin)',
                gender: 'female',
                de: 'Solche Partnerschaften unterstütze ich sehr, aber wir müssen auch im eigenen Haus aufräumen. Mich ärgert im Klinikalltag enorm, dass erfahrene Pflegekräfte mit abgeschlossenem Studium aus dem Ausland bei uns oft monatelang nur als Pflegehelferinnen unter ihrem eigentlichen Niveau eingesetzt werden, bloß weil die formale Anerkennung stockt. Das demotiviert hochqualifizierte Menschen von Anfang an.',
                marks: [
                  ['Solche Partnerschaften unterstütze ich sehr', 'trap'],
                  ['dass erfahrene Pflegekräfte mit abgeschlossenem Studium aus dem Ausland bei uns oft monatelang nur als Pflegehelferinnen unter ihrem eigentlichen Niveau eingesetzt werden, bloß weil die formale Anerkennung stockt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Herr Professor Bergmann, manche Wirtschaftsverbände rechnen vor, dass Deutschland jährlich vierhunderttausend Zuwandernde bräuchte. Lässt sich unsere demografische Lücke denn überhaupt allein durch Zuwanderung schließen?',
                marks: [
                  ['Lässt sich unsere demografische Lücke denn überhaupt allein durch Zuwanderung schließen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Bergmann',
                gender: 'male',
                de: 'Diese Illusion sollte man dringend aufgeben. Zuwanderung ist zwar ein unverzichtbarer Baustein, kann den Renteneintritt der geburtenstarken Jahrgänge aber niemals im Alleingang ausgleichen. Genauso wichtig sind verlässliche Kinderbetreuung, damit mehr Teilzeitkräfte ihre Stunden aufstocken können, gezielte Weiterbildung für Arbeitslose im Inland und längeres, gesundes Arbeiten für ältere Beschäftigte.',
                marks: [
                  ['Diese Illusion sollte man dringend aufgeben', 'clue'],
                  ['kann den Renteneintritt der geburtenstarken Jahrgänge aber niemals im Alleingang ausgleichen. Genauso wichtig sind verlässliche Kinderbetreuung, damit mehr Teilzeitkräfte ihre Stunden aufstocken können, gezielte Weiterbildung für Arbeitslose im Inland', 'answer'],
                ],
              },
              {
                speaker: 'Anja Novak (Pflegedienstleiterin)',
                gender: 'female',
                de: 'In der Pflege kann ich das voll unterschreiben: Viele ehemalige Kolleginnen würden sofort zurückkehren, wenn die Dienstpläne verlässlicher wären und die Arbeitsbelastung sänke.',
                marks: [
                  ['In der Pflege kann ich das voll unterschreiben', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Bevor wir schließen, möchte ich noch eine aktuelle Umfrage des Wirtschaftsinstituts einbringen, die mich wirklich nachdenklich gemacht hat: Demnach springt fast jeder dritte qualifizierte Interessent noch vor der Einreise ab, weil die Wartezeiten für einen regulären Visatermin in vielen deutschen Botschaften einfach viel zu lang sind.',
                marks: [
                  ['springt fast jeder dritte qualifizierte Interessent noch vor der Einreise ab, weil die Wartezeiten für einen regulären Visatermin in vielen deutschen Botschaften einfach viel zu lang sind', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Bergmann',
                gender: 'male',
                de: 'Und genau an diesem Punkt zeigt sich: Faire globale Fachkräftepolitik beginnt mit schnellen, respektvollen Verfahren statt endloser Warteschlangen.',
                marks: [
                  ['schnellen, respektvollen Verfahren statt endloser Warteschlangen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer warnt aus ethischen Gründen davor, Pflegekräfte aus Ländern mit eigenem Mangel abzuwerben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Novak (Pflegedienstleiterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Expertenrolle-Falle',
                  en: 'Expected-expert swap trap',
                  ne: 'पेशा हेरेर अन्दाज गर्ने जाल',
                },
                evidence: 'Trotzdem warne ich aus eigener Erfahrung vor aggressiver Abwerbung in Ländern, die selbst unter akutem Fachkräftemangel leiden. ... das ist ethisch einfach nicht vertretbar.',
                explain: {
                  en: 'You might guess the labor researcher, but nursing director Anja Novak raises the ethical warning against draining healthcare staff from countries with shortages of their own.',
                  ne: 'अनुसन्धानकर्ताले भनेजस्तो लाग्न सक्छ, तर अस्पतालकी नर्सिङ प्रमुख Anja Novak आफैँले कर्मचारी अभाव भएका देशबाट नर्स तान्नु नैतिक रूपमा गलत भएको चेतावनी दिन्छिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer erzählt ein persönliches Familienbeispiel dafür, wie Rückkehrende ihr Herkunftsland stärken können?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Novak (Pflegedienstleiterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै पारिवारिक उदाहरण जाल',
                },
                evidence: 'Mein Cousin hat vor zwölf Jahren als Elektroingenieur in Deutschland gearbeitet, regelmäßig seine Familie unterstützt und später mit dem hier gesammelten Know-how in seiner Heimatstadt eine eigene Ausbildungswerkstatt aufgebaut.',
                explain: {
                  en: 'The host (Frau Richter) shares the story of her cousin who worked in Germany as an electrical engineer and later opened a training workshop in his hometown.',
                  ne: 'कार्यक्रम प्रस्तोता Frau Richter ले जर्मनीमा इन्जिनियर भएर काम गरेका आफ्ना भाइले पछि स्वदेश फर्केर तालिम केन्द्र खोलेको पारिवारिक अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer schlägt gemeinsame Ausbildungsprogramme vor, bei denen Deutschland zusätzliche Plätze in Partnerländern mitfinanziert?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Novak (Pflegedienstleiterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति जनाउने र मूल सुझाव दिने छुट्याउने जाल',
                },
                evidence: 'Der nachhaltigste Ansatz sind aus meiner Sicht jedoch bilaterale Ausbildungspartnerschaften: Deutschland finanziert dabei gemeinsam mit Partnerländern zusätzliche Ausbildungsplätze vor Ort.',
                explain: {
                  en: 'Anja Novak expresses support afterwards, but Prof. Bergmann is the one who proposes bilateral training partnerships co-funded by Germany.',
                  ne: 'Anja Novak ले पछि समर्थन मात्र जनाउँछिन्; साझेदार देशमा थप तालिम सिट सह-लगानी गर्ने मुख्य प्रस्ताव Prof. Bergmann को हो।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer kritisiert, dass gut ausgebildete Fachkräfte während langer Anerkennungsverfahren unter ihrem Niveau arbeiten müssen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Novak (Pflegedienstleiterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Klinikalltag-Zuordnung',
                  en: 'Workplace-practice attribution',
                  ne: 'व्यावहारिक कार्यस्थल अनुभव चिन्ने प्रश्न',
                },
                evidence: 'dass erfahrene Pflegekräfte mit abgeschlossenem Studium aus dem Ausland bei uns oft monatelang nur als Pflegehelferinnen unter ihrem eigentlichen Niveau eingesetzt werden, bloß weil die formale Anerkennung stockt.',
                explain: {
                  en: 'Anja Novak criticizes how experienced degree-holding nurses are kept in assistant roles for months while waiting for recognition.',
                  ne: 'मान्यता ढिला हुँदा विदेशबाट पढेका अनुभवी नर्सलाई महिनौँसम्म सहायक पदमै सीमित राखिने गुनासो Anja Novak ले गरेकी छन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer betont, dass neben Zuwanderung auch bessere Kinderbetreuung und inländische Weiterbildung nötig sind?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Novak (Pflegedienstleiterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Argument-Falle',
                  en: 'Questioner vs. arguer trap',
                  ne: 'प्रश्न सोध्ने र तर्क दिने छुट्याउने जाल',
                },
                evidence: 'Genauso wichtig sind verlässliche Kinderbetreuung, damit mehr Teilzeitkräfte ihre Stunden aufstocken können, gezielte Weiterbildung für Arbeitslose im Inland',
                explain: {
                  en: 'The host only asks if immigration alone suffices. Prof. Bergmann replies that reliable childcare, domestic retraining, and healthy longer careers are equally essential.',
                  ne: 'प्रस्तोताले प्रश्न मात्र सोधेकी हुन्। Prof. Bergmann ले भरपर्दो बालस्याहार र देशभित्रकै तालिम उत्तिकै महत्त्वपूर्ण रहेको बताउँछन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer verweist auf eine Umfrage zu abschreckend langen Wartezeiten bei deutschen Botschaften?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Novak (Pflegedienstleiterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn attribution trap',
                  ne: 'अन्तिमतिरको पालो छुटाउने जाल',
                },
                evidence: 'Demnach springt fast jeder dritte qualifizierte Interessent noch vor der Einreise ab, weil die Wartezeiten für einen regulären Visatermin in vielen deutschen Botschaften einfach viel zu lang sind.',
                explain: {
                  en: 'Right before closing, the host introduces economic-institute survey data showing nearly one in three qualified candidates drops out over slow embassy visa appointments.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता आफैँले सर्वेक्षणको तथ्यांक सुनाउँदै दूतावासको लामो भिसा प्रतीक्षाले झन्डै एक तिहाइ उम्मेदवार बीचमै पछि हट्ने बताउँछिन्।',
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
          'Sie hören einen Vortrag der Organisationspsychologin Dr. Miriam Seifert über Sprache und Teamkultur in internationalen Unternehmen in Deutschland. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Vor welchem Publikum hält Dr. Miriam Seifert ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Vor ausländischen Studienanfängerinnen und Studienanfängern.' },
            { key: 'b', label: 'b', text: 'Bei einer Fachtagung für Personalleitungen und Betriebsräte.' },
            { key: 'c', label: 'c', text: 'Auf einer Messe für private Sprachschulen.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu dieser Fachtagung für Personalleitungen und Betriebsräte. Gleich zu Beginn möchte ich einen beliebten Irrtum ausräumen: Viele Geschäftsführungen glauben, sobald sie Englisch offiziell zur Unternehmenssprache erklären, seien sämtliche Kommunikationshürden über Nacht verschwunden.',
                marks: [
                  ['Fachtagung für Personalleitungen und Betriebsräte', 'clue'],
                  ['sobald sie Englisch offiziell zur Unternehmenssprache erklären, seien sämtliche Kommunikationshürden über Nacht verschwunden', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Die Praxis zeigt ein viel differenzierteres Bild. Selbst wenn Präsentationen und Projektberichte auf Englisch laufen, bleiben informelle Gespräche in der Kaffeeküche oder auf dem Flur häufig im schnellen lokalen Dialekt auf Deutsch. Genau dort werden aber oft entscheidende Projektänderungen besprochen – und wer nicht mitkommt, fühlt sich rasch vom Vertrauenskreis des Teams ausgeschlossen.',
                marks: [
                  ['Selbst wenn Präsentationen und Projektberichte auf Englisch laufen', 'trap'],
                  ['Genau dort werden aber oft entscheidende Projektänderungen besprochen – und wer nicht mitkommt, fühlt sich rasch vom Vertrauenskreis des Teams ausgeschlossen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Wenn Betriebe das Deutschlernen gezielt fördern wollen, schneidet in unseren Evaluierungen ein Ansatz besonders gut ab: das arbeitsplatznahe Sprachtraining. Im Unterschied zu allgemeinen Lehrbuchkursen üben neue Mitarbeitende dabei genau jene Übergabesätze, Sicherheitsbegriffe und Rückfragen, die sie am nächsten Morgen unmittelbar an ihrer Maschine oder im Kundenkontakt anwenden können.',
                marks: [
                  ['arbeitsplatznahe Sprachtraining', 'clue'],
                  ['üben neue Mitarbeitende dabei genau jene Übergabesätze, Sicherheitsbegriffe und Rückfragen, die sie am nächsten Morgen unmittelbar an ihrer Maschine oder im Kundenkontakt anwenden können', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Aufschlussreiche Zahlen dazu lieferte unsere Nürnberger Feldstudie aus dem Jahr zweitausendvierundzwanzig mit vierzig Ingenieur- und Logistikteams. Überraschenderweise unterschied sich die rein fachliche Fehlerquote zwischen englischsprachigen und zweisprachigen Abteilungen kaum. Deutlich überlegen bei der langfristigen Mitarbeiterbindung waren jedoch jene Teams, die klare, gemeinsam vereinbarte Sprachregeln für den Alltag festgelegt hatten.',
                marks: [
                  ['unterschied sich die rein fachliche Fehlerquote zwischen englischsprachigen und zweisprachigen Abteilungen kaum', 'trap'],
                  ['Deutlich überlegen bei der langfristigen Mitarbeiterbindung waren jedoch jene Teams, die klare, gemeinsam vereinbarte Sprachregeln für den Alltag festgelegt hatten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Leider begehen dennoch viele deutsche Unternehmen beim Onboarding denselben strukturellen Fehler: Sie betrachten den Spracherwerb ausschließlich als private Feierabendpflicht der ausländischen Fachkräfte, schulen aber ihre deutschsprachigen Stammteams mit keinem Wort darin, verständlich zu formulieren und auf verwirrende Hausabkürzungen zu verzichten.',
                marks: [
                  ['Sie betrachten den Spracherwerb ausschließlich als private Feierabendpflicht der ausländischen Fachkräfte, schulen aber ihre deutschsprachigen Stammteams mit keinem Wort darin, verständlich zu formulieren und auf verwirrende Hausabkürzungen zu verzichten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Häufig werde ich gefragt, ob moderne Übersetzungsprogramme mit künstlicher Intelligenz diese Mühe bald komplett überflüssig machen. Für Handbücher, Schichtpläne und erste Checklisten sind solche Werkzeuge tatsächlich eine enorme Hilfe. Im persönlichen Teamgespräch ersetzen sie jedoch weder echtes Zuhören noch spontanen Humor, aus denen überhaupt erst Vertrauen wächst.',
                marks: [
                  ['Für Handbücher, Schichtpläne und erste Checklisten sind solche Werkzeuge tatsächlich eine enorme Hilfe', 'clue'],
                  ['Im persönlichen Teamgespräch ersetzen sie jedoch weder echtes Zuhören noch spontanen Humor, aus denen überhaupt erst Vertrauen wächst', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Was können Abteilungsleitungen also schon ab nächster Woche konkret umsetzen? Eine überraschend wirksame Routine ist eine feste fünfzehnminütige Runde am Freitagvormittag in einfachem, deutlichem Deutsch: Neue Fachbegriffe aus der Woche werden in einem gemeinsamen Team-Glossar gesammelt, und jeder darf ohne Scheu nachfragen, was bestimmte Wendungen bedeuten.',
                marks: [
                  ['eine feste fünfzehnminütige Runde am Freitagvormittag in einfachem, deutlichem Deutsch: Neue Fachbegriffe aus der Woche werden in einem gemeinsamen Team-Glossar gesammelt, und jeder darf ohne Scheu nachfragen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'In einem Logistikbetrieb in Bremen hat allein diese wöchentliche Viertelstunde dazu geführt, dass interne Rückfragen im Schichtbetrieb deutlich offener gestellt wurden und selbst schüchterne Neueinsteiger nach drei Monaten aktiv Verbesserungsvorschläge einbrachten.',
                marks: [
                  ['selbst schüchterne Neueinsteiger nach drei Monaten aktiv Verbesserungsvorschläge einbrachten', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Miriam Seifert',
                gender: 'female',
                de: 'Mein Fazit lautet daher: Starre Alles-oder-nichts-Vorgaben helfen in gemischten Betrieben niemandem weiter. Statt ideologischer Grabenkämpfe zwischen Deutsch und Englisch brauchen Unternehmen transparente Abmachungen, in welchen Situationen Englisch als Brücke dient, wo klares Deutsch unverzichtbar bleibt und wie alle Beteiligten gemeinsam an einer verständlichen Sprache arbeiten. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Starre Alles-oder-nichts-Vorgaben helfen in gemischten Betrieben niemandem weiter', 'trap'],
                  ['transparente Abmachungen, in welchen Situationen Englisch als Brücke dient, wo klares Deutsch unverzichtbar bleibt und wie alle Beteiligten gemeinsam an einer verständlichen Sprache arbeiten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welchen verbreiteten Irrtum korrigiert Dr. Seifert gleich zu Beginn ihres Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Englisch als offizielle Firmensprache sofort alle Verständigungsprobleme beseitigt.' },
                  { key: 'b', label: 'b', text: 'Dass Betriebsräte grundsätzlich gegen internationale Teams eingestellt sind.' },
                  { key: 'c', label: 'c', text: 'Dass deutsche Führungskräfte überhaupt kein Englisch sprechen können.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Irrtums-Korrektur',
                  en: 'Misconception-correction check',
                  ne: 'भ्रम सच्याउने बुँदा चिन्ने प्रश्न',
                },
                evidence: 'Viele Geschäftsführungen glauben, sobald sie Englisch offiziell zur Unternehmenssprache erklären, seien sämtliche Kommunikationshürden über Nacht verschwunden.',
                explain: {
                  en: 'Right at the start, Dr. Seifert debunks the belief that declaring English the official corporate language wipes out all communication barriers overnight.',
                  ne: 'सुरुमै Dr. Seifert ले अंग्रेजीलाई आधिकारिक भाषा घोषणा गर्नेबित्तिकै सबै संवादका अवरोध रातारात हराउँछन् भन्ने विश्वास गलत रहेको बताउँछिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welches Problem entsteht laut Dr. Seifert in gemischtsprachigen Firmen bei Pausengesprächen?',
                options: [
                  { key: 'a', label: 'a', text: 'Internationale Mitarbeitende dürfen die Kaffeeküche nicht mitbenutzen.' },
                  { key: 'b', label: 'b', text: 'Projektberichte werden zu langsam ins Englische übersetzt.' },
                  { key: 'c', label: 'c', text: 'Wichtige Projektinfos gehen verloren und Neuankömmlinge fühlen sich ausgeschlossen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Formell-vs.-Informell-Falle',
                  en: 'Formal-vs.-informal trap',
                  ne: 'औपचारिक र अनौपचारिक संवाद बीचको जाल',
                },
                evidence: 'Genau dort werden aber oft entscheidende Projektänderungen besprochen – und wer nicht mitkommt, fühlt sich rasch vom Vertrauenskreis des Teams ausgeschlossen.',
                explain: {
                  en: 'Even when reports are in English, informal chats in fast local German carry crucial project updates — leaving newcomers who cannot follow feeling outside the team’s circle of trust.',
                  ne: 'रिपोर्ट अंग्रेजीमा भए पनि खाजा खाने ठाउँको अनौपचारिक जर्मन गफमै महत्त्वपूर्ण परिवर्तनबारे कुरा हुन्छ र बुझ्न नसक्ने नयाँ साथीहरू एक्लिएको महसुस गर्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Warum schneidet arbeitsplatznahes Sprachtraining in den Auswertungen besonders gut ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Es dauert nur einen einzigen Nachmittag pro Halbjahr.' },
                  { key: 'b', label: 'b', text: 'Die gelernten Fachwendungen lassen sich sofort im eigenen Arbeitsalltag nutzen.' },
                  { key: 'c', label: 'c', text: 'Es verzichtet vollständig auf gesprochene Rückfragen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxisnähe-Erkennung',
                  en: 'Workplace-relevance check',
                  ne: 'व्यावहारिक उपयोगिता चिन्ने प्रश्न',
                },
                evidence: 'üben neue Mitarbeitende dabei genau jene Übergabesätze, Sicherheitsbegriffe und Rückfragen, die sie am nächsten Morgen unmittelbar an ihrer Maschine oder im Kundenkontakt anwenden können.',
                explain: {
                  en: 'Unlike generic textbooks, job-embedded language coaching drills the exact handover phrases, safety terms, and follow-up questions staff apply the very next morning.',
                  ne: 'सामान्य पाठ्यपुस्तकभन्दा फरक, कार्यस्थलमै आधारित तालिमले भोलिपल्टै मेसिन वा ग्राहकसँग चाहिने सुरक्षा र हस्तान्तरणका वाक्य सिकाउँछ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was zeigte die Nürnberger Feldstudie mit vierzig Ingenieur- und Logistikteams?',
                options: [
                  { key: 'a', label: 'a', text: 'Klare gemeinsame Sprachregeln führten zu einer deutlich stärkeren Mitarbeiterbindung.' },
                  { key: 'b', label: 'b', text: 'Zweisprachige Teams machten doppelt so viele technische Fehler.' },
                  { key: 'c', label: 'c', text: 'Englischsprachige Teams arbeiteten ganz ohne Konflikte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Fehlerquote-vs.-Bindung-Falle',
                  en: 'Error-rate vs. retention trap',
                  ne: 'गल्ती दर र कर्मचारी टिकाइ बीचको जाल',
                },
                evidence: 'Deutlich überlegen bei der langfristigen Mitarbeiterbindung waren jedoch jene Teams, die klare, gemeinsam vereinbarte Sprachregeln für den Alltag festgelegt hatten.',
                explain: {
                  en: 'Technical error rates barely differed between English-only and bilingual teams; what clearly boosted long-term retention was having shared, transparent everyday language rules.',
                  ne: 'प्राविधिक गल्ती दरमा खासै फरक थिएन, तर दैनिक भाषा नियम स्पष्ट बनाउने टिममा कर्मचारी लामो समय टिक्ने देखियो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen Fehler kritisiert die Psychologin an vielen deutschen Unternehmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie bieten zu viele kostenlose Sprachkurse während der Arbeitszeit an.' },
                  { key: 'b', label: 'b', text: 'Sie verbieten ausländischen Mitarbeitenden jede Fachabkürzung.' },
                  { key: 'c', label: 'c', text: 'Sie erwarten Sprachanpassung nur von Neuen, statt auch Stammteams zu schulen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Einseitigkeits-Kritik',
                  en: 'One-sided responsibility check',
                  ne: 'एकतर्फी अपेक्षाको आलोचना चिन्ने प्रश्न',
                },
                evidence: 'Sie betrachten den Spracherwerb ausschließlich als private Feierabendpflicht der ausländischen Fachkräfte, schulen aber ihre deutschsprachigen Stammteams mit keinem Wort darin, verständlich zu formulieren und auf verwirrende Hausabkürzungen zu verzichten.',
                explain: {
                  en: 'She criticizes treating language learning as a private evening chore for newcomers while never training native German staff to speak clearly and drop confusing in-house jargon.',
                  ne: 'भाषा सिक्ने जिम्मा नयाँ मान्छेको बेलुकाको निजी काम मात्र ठान्ने तर पुराना जर्मन कर्मचारीलाई स्पष्ट बोल्न नसिकाउने गल्तीको उनले आलोचना गरेकी छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie bewertet Dr. Seifert Übersetzungsprogramme mit künstlicher Intelligenz im Betrieb?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie machen persönliches Sprachenlernen in wenigen Jahren überflüssig.' },
                  { key: 'b', label: 'b', text: 'Sie helfen bei Dokumenten, ersetzen aber kein persönliches Vertrauen im Gespräch.' },
                  { key: 'c', label: 'c', text: 'Sie sind selbst für einfache Schichtpläne noch zu ungenau.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sowohl-als-auch-Differenzierung',
                  en: 'Nuanced usefulness check',
                  ne: 'उपयोगिता र सीमा छुट्याउने प्रश्न',
                },
                evidence: 'Für Handbücher, Schichtpläne und erste Checklisten sind solche Werkzeuge tatsächlich eine enorme Hilfe. Im persönlichen Teamgespräch ersetzen sie jedoch weder echtes Zuhören noch spontanen Humor, aus denen überhaupt erst Vertrauen wächst.',
                explain: {
                  en: 'AI tools are a great help for manuals, shift schedules, and checklists, yet cannot replace real listening and spontaneous humor that build team trust.',
                  ne: 'AI अनुवाद उपकरण म्यानुअल र तालिकाको लागि धेरै उपयोगी छन्, तर आपसी विश्वास बढाउने प्रत्यक्ष संवाद र ठट्टाको ठाउँ लिन सक्दैनन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche wöchentliche Gewohnheit empfiehlt Dr. Seifert gemischten Abteilungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine kurze Freitagsrunde in klarem Deutsch zum Sammeln neuer Fachbegriffe.' },
                  { key: 'b', label: 'b', text: 'Einen zweistündigen Grammatiktest für alle neuen Mitarbeitenden.' },
                  { key: 'c', label: 'c', text: 'Das vollständige Verbot von Englisch an jedem Freitag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Routine-Verzerrung-Falle',
                  en: 'Method-distortion trap',
                  ne: 'अभ्यासको तरिका बङ्ग्याउने जाल',
                },
                evidence: 'eine feste fünfzehnminütige Runde am Freitagvormittag in einfachem, deutlichem Deutsch: Neue Fachbegriffe aus der Woche werden in einem gemeinsamen Team-Glossar gesammelt, und jeder darf ohne Scheu nachfragen',
                explain: {
                  en: 'She recommends a 15-minute Friday morning huddle in plain German where the team adds weekly technical terms to a shared glossary and anyone can ask questions comfortably.',
                  ne: 'उनले शुक्रबार बिहान १५ मिनेट सरल जर्मनमा बसेर हप्ताका नयाँ प्राविधिक शब्द साझा सूचीमा टिप्ने र धक नमानी सोध्ने बानी सुझाउँछिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches Fazit zieht Dr. Seifert am Ende ihres Vortrags für gemischte Betriebe?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle deutschen Betriebe sollten innerhalb von zwei Jahren komplett auf Englisch wechseln.' },
                  { key: 'b', label: 'b', text: 'Deutsch muss in jeder Besprechung ohne Ausnahmen durchgesetzt werden.' },
                  { key: 'c', label: 'c', text: 'Unternehmen brauchen transparente situative Sprachabsprachen statt starrer Extreme.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Alles-oder-nichts-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'चरम निष्कर्षको जाल',
                },
                evidence: 'Statt ideologischer Grabenkämpfe zwischen Deutsch und Englisch brauchen Unternehmen transparente Abmachungen, in welchen Situationen Englisch als Brücke dient, wo klares Deutsch unverzichtbar bleibt und wie alle Beteiligten gemeinsam an einer verständlichen Sprache arbeiten.',
                explain: {
                  en: 'She explicitly dismisses rigid all-or-nothing rules and calls for transparent agreements defining when English serves as a bridge, where clear German is essential, and how everyone cooperates.',
                  ne: 'कठोर एकतर्फी नियम होइन, बरु कुन अवस्थामा अंग्रेजी र कुन अवस्थामा स्पष्ट जर्मन चलाउने भन्ने पारदर्शी सहमति चाहिन्छ भन्ने उनको निष्कर्ष हो।',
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
          'Sie lesen in einem Berufsportal vier Beiträge zum Thema „Ankommen und Arbeiten im neuen Land“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat in Deutschland zusätzlich die Meisterprüfung erfolgreich abgelegt?',
          options: [
            { key: 'a', label: 'a', text: 'Mateo' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Sabine Lindemann' },
            { key: 'd', label: 'd', text: 'Karim' },
          ],
          answer: 'd',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Ankommen und Arbeiten im neuen Land',
            cards: [
              {
                key: 'a',
                title: 'Mateo (29, Softwareentwickler aus Kolumbien)',
                meta: 'Karriereforum · vor 4 Stunden',
                de: 'Mein Start in Berlin verlief beruflich erstaunlich reibungslos. Weil mein Informatikabschluss bereits in der offiziellen Datenbank gelistet war, blieb mir ein monatelanges individuelles Anerkennungsverfahren glücklicherweise erspart. Im Unternehmen arbeiten wir seit dem ersten Tag komplett auf Englisch, was die fachliche Einarbeitung enorm beschleunigt hat. Rückblickend sehe ich darin aber auch eine echte Falle: Außerhalb des Büros – bei Arztterminen, Behördenbriefen oder der Wohnungssuche – fühlte ich mich jahrelang abgeschnitten, weil mein Arbeitgeber Deutschkurse zunächst für überflüssig hielt.',
                marks: [
                  ['Weil mein Informatikabschluss bereits in der offiziellen Datenbank gelistet war, blieb mir ein monatelanges individuelles Anerkennungsverfahren glücklicherweise erspart', 'answer'],
                  ['Im Unternehmen arbeiten wir seit dem ersten Tag komplett auf Englisch', 'clue'],
                  ['Außerhalb des Büros – bei Arztterminen, Behördenbriefen oder der Wohnungssuche – fühlte ich mich jahrelang abgeschnitten', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (27, Medizinisch-technische Laborassistentin)',
                meta: 'Karriereforum · gestern',
                de: 'Bis mein Abschluss aus Kathmandu vollständig anerkannt war, musste ich fast neun Monate warten und zwischendurch unter meiner Qualifikation aushelfen. Umso wertvoller war danach die Tandem-Einarbeitung an meiner neuen Klinik in Heidelberg: Drei Monate lang begleitete mich eine erfahrene Kollegin bei jeder Schichtübergabe und erklärte alle Laborroutinen in verständlichem Fachdeutsch. Fast wäre mein Wechsel trotzdem an der Wohnungssuche gescheitert – ohne das bezahlbare Übergangszimmer im Personalwohnheim meiner Klinik hätte ich die Stelle wahrscheinlich gar nicht antreten können.',
                marks: [
                  ['musste ich fast neun Monate warten', 'trap'],
                  ['die Tandem-Einarbeitung an meiner neuen Klinik in Heidelberg: Drei Monate lang begleitete mich eine erfahrene Kollegin bei jeder Schichtübergabe und erklärte alle Laborroutinen in verständlichem Fachdeutsch', 'answer'],
                  ['ohne das bezahlbare Übergangszimmer im Personalwohnheim meiner Klinik hätte ich die Stelle wahrscheinlich gar nicht antreten können', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Sabine Lindemann (51, Personalleiterin im Maschinenbau)',
                meta: 'Karriereforum · vor 2 Tagen',
                de: 'Kleine und mittlere Betriebe ohne eigene Rechtsabteilung geraten bei der Rekrutierung im Ausland schnell an ihre Grenzen, weil Zuständigkeiten zwischen Ausländerbehörden, Botschaften und Kammern oft kaum abgestimmt sind. Eine riesige Hilfe war für uns allerdings das regionale Welcome Center, das uns mit einer festen Ansprechperson sicher durch das beschleunigte Fachkräfteverfahren gelotst hat. Gleichzeitig sage ich anderen Firmen immer wieder: Internationale Fachkräfte bleiben nur, wenn auch die deutschen Stammteams interkulturell geschult werden und offiziell Zeit für die Begleitung erhalten.',
                marks: [
                  ['Kleine und mittlere Betriebe ohne eigene Rechtsabteilung geraten bei der Rekrutierung im Ausland schnell an ihre Grenzen, weil Zuständigkeiten zwischen Ausländerbehörden, Botschaften und Kammern oft kaum abgestimmt sind', 'answer'],
                  ['das regionale Welcome Center, das uns mit einer festen Ansprechperson sicher durch das beschleunigte Fachkräfteverfahren gelotst hat', 'answer'],
                  ['wenn auch die deutschen Stammteams interkulturell geschult werden und offiziell Zeit für die Begleitung erhalten', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Karim (34, Elektromeister und Ausbilder)',
                meta: 'Karriereforum · vor 5 Tagen',
                de: 'Als ich vor acht Jahren nach Deutschland kam, wurde meine im Heimatland erworbene Ausbildung zunächst nur teilweise anerkannt. Erst durch eine sechsmonatige praktische Anpassungsqualifizierung im Betrieb erhielt ich die volle Gleichwertigkeit – und drei Jahre später habe ich sogar die deutsche Meisterprüfung bestanden. Mich stört es manchmal, wenn zugezogene Fachkräfte nur als hilfsbedürftig dargestellt werden, obwohl sie oft wertvolle neue Lösungswege mitbringen. Andererseits warne ich Arbeitgeber klar: Wer nach erfolgreicher Anerkennung keine faire Bezahlung und keine Aufstiegschancen bietet, verliert seine Fachkräfte rasch wieder an die Schweiz oder Österreich.',
                marks: [
                  ['Erst durch eine sechsmonatige praktische Anpassungsqualifizierung im Betrieb erhielt ich die volle Gleichwertigkeit', 'answer'],
                  ['sogar die deutsche Meisterprüfung bestanden', 'clue'],
                  ['Wer nach erfolgreicher Anerkennung keine faire Bezahlung und keine Aufstiegschancen bietet, verliert seine Fachkräfte rasch wieder an die Schweiz oder Österreich', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer beklagt, dass mittelständische Firmen von schlecht abgestimmten Behördenabläufen überfordert werden?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Behörden-Perspektive-Falle',
              en: 'Employer-vs.-applicant trap',
              ne: 'रोजगारदाता र कर्मचारीको दृष्टिकोण छुट्याउने जाल',
            },
            evidence: 'Kleine und mittlere Betriebe ohne eigene Rechtsabteilung geraten bei der Rekrutierung im Ausland schnell an ihre Grenzen, weil Zuständigkeiten zwischen Ausländerbehörden, Botschaften und Kammern oft kaum abgestimmt sind.',
            explain: {
              en: 'Lakshmi and Mateo also mention bureaucracy, but HR manager Sabine Lindemann specifically describes how small and mid-sized firms without legal teams get overwhelmed by uncoordinated agencies.',
              ne: 'कागजी झन्झट अरूले पनि उल्लेख गर्छन्, तर कानुनी विभाग नभएका साना-मझौला कम्पनीहरू सरकारी निकायबीच समन्वय नहुँदा थिचिने गुनासो Sabine Lindemann को हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer profitierte bei der fachlichen und sprachlichen Einarbeitung direkt von einer begleiteten Tandem-Phase?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Forderung-vs.-Erlebnis-Falle',
              en: 'Recommendation vs. personal experience',
              ne: 'सुझाव र आफ्नै अनुभव छुट्याउने जाल',
            },
            evidence: 'Umso wertvoller war danach die Tandem-Einarbeitung an meiner neuen Klinik in Heidelberg: Drei Monate lang begleitete mich eine erfahrene Kollegin bei jeder Schichtübergabe und erklärte alle Laborroutinen in verständlichem Fachdeutsch.',
            explain: {
              en: 'Sabine calls for mentoring time in general, whereas Lakshmi Shrestha experienced a three-month paired onboarding firsthand at her Heidelberg clinic.',
              ne: 'Sabine ले सामान्य सुझाव दिएकी छन्; हाइडेलबर्गको क्लिनिकमा ३ महिना अनुभवी सहकर्मीसँग जोडी बनेर प्रयोगशालाको काम र जर्मन सिकेको प्रत्यक्ष अनुभव लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer bedauert, dass eine rein englischsprachige Arbeitsumgebung das Einleben außerhalb der Firma erschwerte?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Vorteil-dann-Falle-Erkennung',
              en: 'Initial-benefit-then-trap match',
              ne: 'सुरुको फाइदापछि देखिएको कमजोरी चिन्ने',
            },
            evidence: 'Im Unternehmen arbeiten wir seit dem ersten Tag komplett auf Englisch ... Außerhalb des Büros – bei Arztterminen, Behördenbriefen oder der Wohnungssuche – fühlte ich mich jahrelang abgeschnitten',
            explain: {
              en: 'Mateo notes English sped up his tech onboarding, but calls it a trap in hindsight because it left him isolated at doctor visits, official letters, and apartment hunting.',
              ne: 'अफिसमा पूरै अंग्रेजी चल्दा काम छिटो भए पनि डाक्टर, सरकारी चिठी र कोठा खोज्ने काममा वर्षौँसम्म अलगिएको महसुस भएको Mateo ले लेखेका छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer warnt davor, dass anerkannte Fachkräfte bei schlechten Karrierechancen bald in Nachbarländer weiterziehen?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Bindungs-Bedingung-Split',
              en: 'Retention-condition split',
              ne: 'कर्मचारी टिक्ने सर्त छुट्याउने प्रश्न',
            },
            evidence: 'Wer nach erfolgreicher Anerkennung keine faire Bezahlung und keine Aufstiegschancen bietet, verliert seine Fachkräfte rasch wieder an die Schweiz oder Österreich.',
            explain: {
              en: 'Karim warns employers that without fair pay and promotion paths after recognition, skilled workers quickly move on to Switzerland or Austria.',
              ne: 'मान्यता पाएपछि उचित तलब र पदोन्नतिको अवसर नदिए दक्ष कर्मचारी छिट्टै स्विट्जरल्यान्ड वा अस्ट्रिया सरेर जान्छन् भन्ने चेतावनी Karim को हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Für wen war eine befristete Firmenunterkunft entscheidend, um die neue Stelle überhaupt antreten zu können?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wohnungssuche-Doppelung (a vs. b)',
              en: 'Shared-keyword split (housing)',
              ne: 'कोठा खोज्ने शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'ohne das bezahlbare Übergangszimmer im Personalwohnheim meiner Klinik hätte ich die Stelle wahrscheinlich gar nicht antreten können.',
            explain: {
              en: 'Mateo mentions housing briefly as a language struggle, but only Lakshmi explains that an affordable temporary room in her clinic’s staff residence enabled her to start the job.',
              ne: 'Mateo ले कोठा खोज्ने कुरा भाषासँग जोडेका छन्, तर क्लिनिकको कर्मचारी आवासमा सस्तो अस्थायी कोठा नपाएको भए जागिर नै सुरु गर्न सकिँदैनथ्यो भन्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer fordert gezielte Schulungen und fest eingeplante Betreuungszeit für das bestehende deutsche Team?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Stammteam-Fokus',
              en: 'Existing-staff training focus',
              ne: 'पुराना कर्मचारीको तालिममा ध्यान दिने',
            },
            evidence: 'Internationale Fachkräfte bleiben nur, wenn auch die deutschen Stammteams interkulturell geschult werden und offiziell Zeit für die Begleitung erhalten.',
            explain: {
              en: 'Sabine Lindemann tells other companies that international hires only stay when existing German teams receive intercultural training and official time for mentoring.',
              ne: 'अन्तर्राष्ट्रिय कर्मचारी टिकाउन पुराना जर्मन कर्मचारीलाई पनि अन्तरसांस्कृतिक तालिम र मार्गदर्शनका लागि आधिकारिक समय दिनुपर्छ भन्ने Sabine Lindemann हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer musste nach einer Teilanerkennung zunächst eine praktische Zusatzmaßnahme im Betrieb absolvieren?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Anerkennungsweg-Unterschied (a vs. b vs. d)',
              en: 'Recognition-path distinction',
              ne: 'मान्यता प्रक्रियाको फरक छुट्याउने जाल',
            },
            evidence: 'wurde meine im Heimatland erworbene Ausbildung zunächst nur teilweise anerkannt. Erst durch eine sechsmonatige praktische Anpassungsqualifizierung im Betrieb erhielt ich die volle Gleichwertigkeit',
            explain: {
              en: 'Mateo skipped individual recognition, Lakshmi waited nine months, and Karim completed a six-month practical bridging course (“Anpassungsqualifizierung”) after partial recognition.',
              ne: 'Mateo लाई व्यक्तिगत जाँच परेन, लक्ष्मीले ९ महिना कुरिन्, तर आंशिक मान्यतापछि ६ महिनाको व्यावहारिक कोर्स पूरा गर्ने Karim हुन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wem blieb ein langes individuelles Anerkennungsverfahren dank eines Eintrags in einer amtlichen Liste erspart?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Erkennung',
              en: 'Exempt-case recognition',
              ne: 'झन्झटमुक्त अपवाद चिन्ने प्रश्न',
            },
            evidence: 'Weil mein Informatikabschluss bereits in der offiziellen Datenbank gelistet war, blieb mir ein monatelanges individuelles Anerkennungsverfahren glücklicherweise erspart.',
            explain: {
              en: 'Because Mateo’s computer science degree was already listed in the official database, he avoided a months-long individual recognition process.',
              ne: 'कम्प्युटर साइन्सको डिग्री आधिकारिक डाटाबेसमा पहिले नै सूचीकृत भएकाले महिनौँको व्यक्तिगत मान्यता प्रक्रियाबाट जोगिने व्यक्ति Mateo हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer lobt eine öffentliche Beratungsstelle für die verlässliche Begleitung im beschleunigten Verfahren?',
            options: [
              { key: 'a', label: 'a', text: 'Mateo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindemann' },
              { key: 'd', label: 'd', text: 'Karim' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kritik-und-Lob-Balance',
              en: 'Critique-plus-praise check',
              ne: 'आलोचना र प्रशंसा दुवै छुट्याउने',
            },
            evidence: 'Eine riesige Hilfe war für uns allerdings das regionale Welcome Center, das uns mit einer festen Ansprechperson sicher durch das beschleunigte Fachkräfteverfahren gelotst hat.',
            explain: {
              en: 'Despite criticizing fragmented authorities, Sabine praises the regional Welcome Center whose dedicated advisor guided her firm through the fast-track skilled-worker procedure.',
              ne: 'सरकारी समन्वयको आलोचना गरे पनि एउटै निश्चित सम्पर्क व्यक्तिमार्फत द्रुत प्रक्रियामा सघाएकोमा क्षेत्रीय Welcome Center को तारिफ गर्ने Sabine हुन्।',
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
          'Sie lesen in einer Wirtschaftszeitung einen Artikel über die Anerkennung ausländischer Berufs- und Hochschulabschlüsse in Deutschland. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „In Kliniken, Ingenieurbüros und Kitas fehlen bundesweit hunderttausende Fachkräfte.“ → passt vor den Kontrast „Dennoch arbeitet ein großer Teil …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Warteschleife Anerkennung: Warum qualifizierte Fachkräfte oft monatelang ausgebremst werden',
            subhead: 'Trotz dringenden Personalbedarfs verzögern uneinheitliche Verfahren den Berufseinstieg – neue Gesetze und digitale Portale sollen endlich Tempo bringen',
            paragraphs: [
              {
                de: 'In Kliniken, Ingenieurbüros und Kitas fehlen bundesweit hunderttausende Fachkräfte. Dennoch arbeitet ein großer Teil gut ausgebildeter Zuwanderinnen und Zuwanderer nach der Ankunft zunächst in einfachen Aushilfsjobs weit unter dem eigenen Abschluss. [10] Besonders in reglementierten Berufen wie Pflege, Medizin oder im Lehramt müssen Bewerberinnen ihre Gleichwertigkeit amtlich prüfen lassen, bevor sie eigenständig tätig werden dürfen.',
                marks: [
                  ['zunächst in einfachen Aushilfsjobs weit unter dem eigenen Abschluss', 'clue'],
                  ['Besonders in reglementierten Berufen wie Pflege, Medizin oder im Lehramt', 'clue'],
                ],
              },
              {
                de: 'Weil Bildung und Berufsrecht in Deutschland weitgehend Ländersache sind, unterscheiden sich Formulare, Nachweispflichten und Bearbeitungsdauern von Bundesland zu Bundesland erheblich. Selbst wenn zwei Personen an derselben ausländischen Hochschule studiert haben, verlangt die eine Behörde seitenweise übersetzte Modulhandbücher, während eine andere nach wenigen Wochen entscheidet. [11] Für Bewerberinnen und kleinere Betriebe, die ihre Dienstpläne verlässlich organisieren müssen, bedeutet diese Ungewissheit eine enorme finanzielle und seelische Belastung.',
                marks: [
                  ['unterscheiden sich Formulare, Nachweispflichten und Bearbeitungsdauern von Bundesland zu Bundesland erheblich', 'clue'],
                  ['bedeutet diese Ungewissheit eine enorme finanzielle und seelische Belastung', 'answer'],
                ],
              },
              {
                de: 'Mit dem reformierten Fachkräfteeinwanderungsgesetz versucht der Gesetzgeber nun, diesen Engpass zu entschärfen. Über die neue Anerkennungspartnerschaft können qualifizierte Beschäftigte aus Nicht-EU-Staaten bereits einreisen und in ihrem Berufsfeld arbeiten, während das formale Verfahren parallel weiterläuft. [12] Stattdessen vereinbaren Arbeitgeber und Beschäftigte einen verbindlichen Zeitplan, der Praxisarbeit mit gezielten Ausgleichskursen oder Sprachprüfungen verknüpft.',
                marks: [
                  ['bereits einreisen und in ihrem Berufsfeld arbeiten, während das formale Verfahren parallel weiterläuft', 'clue'],
                  ['Stattdessen vereinbaren Arbeitgeber und Beschäftigte einen verbindlichen Zeitplan', 'answer'],
                ],
              },
              {
                de: 'Handwerkskammern und Klinikverbände begrüßen diese größere Flexibilität grundsätzlich, warnen aber davor, fachliche Standards leichtfertig aufzugeben. In sicherheitskritischen Bereichen wie der Elektrotechnik oder der Intensivpflege bleibt die Überprüfung praktischer Kompetenzen unverzichtbar, um Patientinnen und Kollegen zu schützen. [13] Gerade deshalb plädieren viele Fachleute dafür, praxisnahe Kenntnisprüfungen direkt am Arbeitsplatz auszubauen, statt sich allein auf Jahrzehnte alte Papierdokumente zu stützen.',
                marks: [
                  ['bleibt die Überprüfung praktischer Kompetenzen unverzichtbar', 'clue'],
                  ['Gerade deshalb plädieren viele Fachleute dafür, praxisnahe Kenntnisprüfungen direkt am Arbeitsplatz auszubauen', 'clue'],
                ],
              },
              {
                de: 'Wie schnell die Verfahren werden können, wenn Zuständigkeiten gebündelt und digitalisiert werden, zeigen derzeit mehrere Modellregionen. Ein einheitliches Online-Portal führt Antragstellende in verständlicher Sprache durch alle Unterlagen, meldet fehlende Nachweise automatisch und informiert sowohl Bewerber als auch künftige Arbeitgeber über den aktuellen Stand. [14] Überall dort, wo Bundesländer ihre Fachprüfung in zentralen Kompetenzzentren bündeln, statt sie auf dutzende kleine Behörden zu verteilen, sinkt die durchschnittliche Wartezeit nahezu um die Hälfte.',
                marks: [
                  ['meldet fehlende Nachweise automatisch und informiert sowohl Bewerber als auch künftige Arbeitgeber', 'clue'],
                  ['sinkt die durchschnittliche Wartezeit nahezu um die Hälfte', 'answer'],
                ],
              },
              {
                de: 'Am Ende ist eine reibungslose Anerkennung längst keine bloße Verwaltungsfrage mehr, sondern ein entscheidender Faktor im weltweiten Wettbewerb um Talente. Zielländer wie Kanada oder die Niederlande werben gezielt mit digitalen Statusabfragen und verlässlichen Fristen um Ingenieurinnen und Pflegekräfte. [15] Nur wenn Deutschland langwierige Warteschleifen in faire, planbare Wege verwandelt, werden gut ausgebildete Neuankömmlinge bleiben und hier langfristig Wurzeln schlagen.',
                marks: [
                  ['ein entscheidender Faktor im weltweiten Wettbewerb um Talente', 'clue'],
                  ['werden gut ausgebildete Neuankömmlinge bleiben und hier langfristig Wurzeln schlagen', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Dadurch entfallen endlose Rückfragen per Briefpost, die früher oft mehrere Monate verschlangen.',
              },
              {
                key: 'b',
                de: 'Eine vollständige Gleichwertigkeit muss also nicht mehr zwingend schon vor der Einreise im Heimatland nachgewiesen werden.',
              },
              {
                key: 'c',
                de: 'Zudem bevorzugen viele Rentnerinnen und Rentner im Ruhestand einen Umzug in wärmere Regionen Südeuropas.',
              },
              {
                key: 'd',
                de: 'Der Hauptgrund dafür liegt meist nicht in fehlender Motivation, sondern in komplizierten Verfahren zur Anerkennung ausländischer Abschlüsse.',
              },
              {
                key: 'e',
                de: 'Wer monatelang im Ungewissen bleibt, entscheidet sich zunehmend für ein Zielland mit schnelleren und verlässlicheren Abläufen.',
              },
              {
                key: 'f',
                de: 'Manche Anträge liegen wegen fehlender digitaler Schnittstellen und unterbesetzter Ämter mehr als ein Jahr unbearbeitet in den Akten.',
              },
              {
                key: 'g',
                de: 'Bereits im neunzehnten Jahrhundert zogen tausende deutsche Handwerker auf der Walz durch benachbarte Länder.',
              },
              {
                key: 'h',
                de: 'Entscheidend ist jedoch, tatsächliches Können zeitnah zu prüfen, statt Bewerber an fehlenden Stempeln scheitern zu lassen.',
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
              de: 'Ursachen-Brücke („Der Hauptgrund dafür“)',
              en: 'Cause-bridge cohesion check',
              ne: 'कारण जोड्ने पुल जाँच',
            },
            evidence: 'in einfachen Aushilfsjobs weit unter dem eigenen Abschluss. [10] Besonders in reglementierten Berufen wie Pflege, Medizin oder im Lehramt',
            explain: {
              en: 'Sentence d (“Der Hauptgrund dafür …”) explains why qualified newcomers end up in low-skilled jobs and directly introduces degree-recognition procedures for regulated professions.',
              ne: 'वाक्य d को “Der Hauptgrund dafür” ले दक्ष मान्छे किन तल्लो तहको काम गर्न बाध्य हुन्छन् भन्ने कारण खुलाएर लगत्तैको मान्यता प्रक्रियासँग जोड्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Referenz-Anker („diese Ungewissheit“)',
              en: 'Pronoun-anchor lock',
              ne: 'सर्वनाम-संकेत मिलान',
            },
            evidence: 'während eine andere nach wenigen Wochen entscheidet. [11] Für Bewerberinnen und kleinere Betriebe ... bedeutet diese Ungewissheit eine enorme finanzielle und seelische Belastung.',
            explain: {
              en: 'Sentence f shows files sitting untouched for over a year in understaffed offices, setting up “diese Ungewissheit” (this uncertainty) immediately after [11].',
              ne: 'वाक्य f ले कतिपय निवेदन एक वर्षभन्दा बढी फाइलमै थन्किने यथार्थ देखाउँछ, जुन लगत्तै आउने “diese Ungewissheit” सँग ठ्याक्कै मिल्छ।',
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
            answer: 'b',
            trapTag: {
              de: 'Konnektor-Kette („also nicht mehr → Stattdessen“)',
              en: 'Connector-chain lock',
              ne: 'संयोजक शृंखला मिलान',
            },
            evidence: 'während das formale Verfahren parallel weiterläuft. [12] Stattdessen vereinbaren Arbeitgeber und Beschäftigte einen verbindlichen Zeitplan',
            explain: {
              en: 'Sentence b states full equivalence is no longer required before entry (“nicht mehr zwingend …”), which unlocks “Stattdessen” (Instead) in the very next sentence.',
              ne: 'वाक्य b ले प्रवेश गर्नुअघि नै पूरा मान्यता चाहिँदैन (“nicht mehr”) भन्छ, जसले लगत्तैको “Stattdessen” (बरु त्यसको सट्टा) खोल्छ।',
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
              de: 'Kontrast-Erweiterung (Können vs. Stempel)',
              en: 'Contrast-continuation check',
              ne: 'तुलनात्मक निरन्तरता जाँच',
            },
            evidence: 'bleibt die Überprüfung praktischer Kompetenzen unverzichtbar, um Patientinnen und Kollegen zu schützen. [13] Gerade deshalb plädieren viele Fachleute dafür, praxisnahe Kenntnisprüfungen direkt am Arbeitsplatz auszubauen',
            explain: {
              en: 'Sentence h (“Entscheidend ist jedoch, tatsächliches Können zeitnah zu prüfen …”) bridges safety standards directly into “Gerade deshalb … praxisnahe Kenntnisprüfungen”.',
              ne: 'वाक्य h ले कागजी छापभन्दा वास्तविक सीप छिटो जाँच्नु मुख्य कुरा हो भन्छ, जसले लगत्तैको व्यावहारिक परीक्षाको तर्कसँग जोड्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Folge-Signal („Dadurch entfallen …“)',
              en: 'Result-signal match',
              ne: 'परिणाम संकेत मिलान',
            },
            evidence: 'meldet fehlende Nachweise automatisch und informiert sowohl Bewerber als auch künftige Arbeitgeber über den aktuellen Stand. [14] Überall dort, wo Bundesländer ihre Fachprüfung in zentralen Kompetenzzentren bündeln',
            explain: {
              en: 'Sentence a (“Dadurch entfallen endlose Rückfragen per Briefpost …”) gives the direct payoff of the automatic online portal described right before [14].',
              ne: 'वाक्य a को “Dadurch” ले अघिल्लो वाक्यको अनलाइन पोर्टलका कारण महिनौँ खाने हुलाकी चिठीपत्र हट्ने सिधा नतिजा देखाउँछ।',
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
              de: 'Ablenker-Ausschluss (c & g)',
              en: 'Off-topic distractor check',
              ne: 'अप्रासंगिक वाक्य हटाउने जाँच',
            },
            evidence: 'Zielländer wie Kanada oder die Niederlande werben gezielt mit digitalen Statusabfragen und verlässlichen Fristen ... [15] Nur wenn Deutschland langwierige Warteschleifen in faire, planbare Wege verwandelt',
            explain: {
              en: 'Sentence e connects competing countries like Canada and the Netherlands directly to applicants choosing faster destinations. Sentences c (retirees) and g (19th-century artisans) are off-topic distractors.',
              ne: 'वाक्य e ले क्यानडा र नेदरल्यान्डजस्ता देशको प्रतिस्पर्धालाई छिटो प्रक्रिया रोज्ने उम्मेदवारसँग जोड्छ। वाक्य c र g प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über globale Arbeitsmigration und ihre Folgen für Herkunftsländer. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Zwischen Weltoffenheit und Abwanderung: Was Arbeitsmigration für Herkunftsländer bedeutet',
            subhead: 'Während europäische Betriebe um Fachkräfte werben, wächst der Druck, Abwanderung fair und partnerschaftlich zu gestalten',
            paragraphs: [
              {
                de: 'Jahrelang drehte sich die deutsche Debatte über Arbeitsmigration fast ausschließlich um eine einzige Frage: Wie viele Fachkräfte braucht die eigene Wirtschaft, um Wohlstand und Pflege zu sichern? Lange bevor einzelne Branchen kurzfristig schwächere Konjunkturphasen spürten oder digitale Automatisierung neue Debatten auslöste, hatte sich der Blickwinkel bereits spürbar verschoben. Entwicklungsökonomen und Gesundheitsorganisationen lenken die Aufmerksamkeit verstärkt auf die andere Seite der Medaille – nämlich darauf, welche Lücken entstehen, wenn gut ausgebildete Ärztinnen, Pflegekräfte und Ingenieure ihre Herkunftsländer in großer Zahl verlassen.',
                marks: [
                  ['Lange bevor einzelne Branchen kurzfristig schwächere Konjunkturphasen spürten oder digitale Automatisierung neue Debatten auslöste', 'trap'],
                  ['welche Lücken entstehen, wenn gut ausgebildete Ärztinnen, Pflegekräfte und Ingenieure ihre Herkunftsländer in großer Zahl verlassen', 'answer'],
                ],
              },
              {
                de: 'Die Migrationsforscherin Prof. Dr. Leila Haddad warnt allerdings vor pauschalen Urteilen über den sogenannten „Brain Drain“. Verlieren ländliche Krankenhäuser in kleineren Staaten binnen weniger Jahre einen Großteil ihres Fachpersonals ohne Ersatz, seien die sozialen Schäden unbestreitbar. Andererseits zeigten Langzeitstudien, dass viele Ausgewanderte ihre Familien finanziell stabilisieren, fachliche Netzwerke aufbauen und nach einigen Jahren mit neuem Kapital und moderner Praxis zurückkehren – entscheidend sei also, wie Migration politisch gestaltet werde.',
                marks: [
                  ['warnt allerdings vor pauschalen Urteilen', 'clue'],
                  ['seien die sozialen Schäden unbestreitbar. Andererseits zeigten Langzeitstudien, dass viele Ausgewanderte ihre Familien finanziell stabilisieren, fachliche Netzwerke aufbauen und nach einigen Jahren mit neuem Kapital und moderner Praxis zurückkehren', 'answer'],
                ],
              },
              {
                de: 'Wie ein partnerschaftliches Modell konkret aussehen kann, zeigt ein gemeinsames Ausbildungsprogramm deutscher Technikschulen mit Partnereinrichtungen in Tunesien und Nepal. Zwar sanken die organisatorischen Anlaufkosten in den ersten beiden Jahren keineswegs, doch die Zahl der voll finanzierten Ausbildungsplätze vor Ort verdoppelte sich. Während die eine Hälfte der Absolventinnen anschließend regulär und ohne Vermittlungsgebühren nach Deutschland wechselte, blieb die andere Hälfte im eigenen Land und stärkte dort Betriebe sowie Berufsschulen.',
                marks: [
                  ['sanken die organisatorischen Anlaufkosten in den ersten beiden Jahren keineswegs', 'trap'],
                  ['die Zahl der voll finanzierten Ausbildungsplätze vor Ort verdoppelte sich. Während die eine Hälfte der Absolventinnen anschließend regulär und ohne Vermittlungsgebühren nach Deutschland wechselte, blieb die andere Hälfte im eigenen Land', 'answer'],
                ],
              },
              {
                de: 'Scharfe Kritik äußern Gewerkschaften und Beratungsstellen dagegen an unseriösen privaten Vermittlungsagenturen, die im boomenden Fachkräftemarkt schnelles Geld suchen. Ihre Vorwürfe richten sich weniger gegen internationale Berufsmobilität an sich als vielmehr gegen intransparente Bindungsverträge: Immer wieder werden Pflegekräfte und Handwerker verpflichtet, mehrere tausend Euro Vertragsstrafe zu zahlen, falls sie innerhalb der ersten drei Jahre den Arbeitgeber wechseln – selbst dann, wenn zugesagte Arbeitsbedingungen gar nicht eingehalten werden.',
                marks: [
                  ['weniger gegen internationale Berufsmobilität an sich', 'trap'],
                  ['intransparente Bindungsverträge: Immer wieder werden Pflegekräfte und Handwerker verpflichtet, mehrere tausend Euro Vertragsstrafe zu zahlen, falls sie innerhalb der ersten drei Jahre den Arbeitgeber wechseln', 'answer'],
                ],
              },
              {
                de: 'Einen vielversprechenden Gegenakzent setzt seit zwei Jahren das Förderprogramm „Wissen im Austausch“. Erfahrene Ingenieurinnen, Techniker und Mediziner aus Partnerländern, die mehrere Jahre in Deutschland gearbeitet haben, können sich dafür zeitweise von ihrem deutschen Betrieb freistellen lassen. Mit finanzieller Unterstützung leiten sie sechs bis zwölf Monate lang Werkstätten oder Lehrveranstaltungen in ihren Heimatländern – mit einer festen Rückkehroption auf ihre bisherige Stelle in Deutschland.',
                marks: [
                  ['können sich dafür zeitweise von ihrem deutschen Betrieb freistellen lassen. Mit finanzieller Unterstützung leiten sie sechs bis zwölf Monate lang Werkstätten oder Lehrveranstaltungen in ihren Heimatländern – mit einer festen Rückkehroption auf ihre bisherige Stelle in Deutschland', 'answer'],
                ],
              },
              {
                de: 'Die Erfahrungen der vergangenen Jahre machen deutlich, dass einfache Gegensätze dem globalen Arbeitsmarkt nicht gerecht werden. Weder schützt eine Abschottung der Grenzen ärmere Länder vor Perspektivlosigkeit, noch darf rücksichtsloses Abwerben zum Dauerzustand werden. Nur wenn wohlhabende Zielländer Ausbildungskapazitäten in Partnerstaaten mitfinanzieren und zugleich faire, transparente Arbeitsbedingungen im Inland garantieren, wird Arbeitsmigration zu einem echten Gewinn für beide Seiten.',
                marks: [
                  ['Weder schützt eine Abschottung der Grenzen ärmere Länder vor Perspektivlosigkeit, noch darf rücksichtsloses Abwerben zum Dauerzustand werden', 'clue'],
                  ['wenn wohlhabende Zielländer Ausbildungskapazitäten in Partnerstaaten mitfinanzieren und zugleich faire, transparente Arbeitsbedingungen im Inland garantieren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Wodurch hat sich die Debatte über Arbeitsmigration laut dem ersten Absatz verändert?',
            options: [
              { key: 'a', label: 'a', text: 'Wegen der Automatisierung werden kaum noch Fachkräfte benötigt.' },
              { key: 'b', label: 'b', text: 'Eine schwächere Konjunktur hat den Mangel im Inland bereits gelöst.' },
              { key: 'c', label: 'c', text: 'Die Folgen der Abwanderung für die Herkunftsländer rücken stärker in den Blick.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Before-that timeline trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'Entwicklungsökonomen und Gesundheitsorganisationen lenken die Aufmerksamkeit verstärkt auf die andere Seite der Medaille – nämlich darauf, welche Lücken entstehen, wenn gut ausgebildete Ärztinnen, Pflegekräfte und Ingenieure ihre Herkunftsländer in großer Zahl verlassen.',
            explain: {
              en: 'Economic dips and automation are mentioned after “Lange bevor” as separate, later topics. The real shift is greater focus on staff gaps left behind in countries of origin.',
              ne: 'मन्दी र अटोमेसन धेरै पछि आएका सन्दर्भ हुन्। बहस बदलिनुको मुख्य कारण दक्ष जनशक्ति बाहिरिँदा मूल देशमा पर्ने असरमाथि ध्यान बढ्नु हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie bewertet Prof. Dr. Leila Haddad die Auswirkungen von Abwanderung auf Herkunftsländer?',
            options: [
              { key: 'a', label: 'a', text: 'Sie lehnt pauschale Urteile ab, weil neben Schäden auch Rückfluss von Wissen und Geld entsteht.' },
              { key: 'b', label: 'b', text: 'Sie hält negative Folgen für ländliche Krankenhäuser für völlig übertrieben.' },
              { key: 'c', label: 'c', text: 'Sie glaubt, dass Ausgewanderte fast nie wieder in ihre Heimat zurückkehren.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Einerseits-andererseits-Genauigkeit',
              en: 'Balanced-stance check',
              ne: 'सन्तुलित विचार चिन्ने प्रश्न',
            },
            evidence: 'warnt allerdings vor pauschalen Urteilen ... seien die sozialen Schäden unbestreitbar. Andererseits zeigten Langzeitstudien, dass viele Ausgewanderte ihre Familien finanziell stabilisieren, fachliche Netzwerke aufbauen und nach einigen Jahren mit neuem Kapital und moderner Praxis zurückkehren',
            explain: {
              en: 'Prof. Haddad warns against sweeping judgments: unreplaced staff losses in rural clinics are real, yet remittances, networks, and returning experts also bring clear benefits depending on policy.',
              ne: 'Prof. Haddad एकतर्फी निष्कर्षविरुद्ध छिन्: ग्रामीण अस्पतालमा घाटा हुने सत्य भए पनि अर्कोतिर रेमिट्यान्स, सञ्जाल र सीपसहित फर्कनेबाट फाइदा पनि हुन्छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Was war ein konkretes Ergebnis des gemeinsamen Ausbildungsprogramms in Tunesien und Nepal?',
            options: [
              { key: 'a', label: 'a', text: 'Die organisatorischen Anlaufkosten konnten sofort stark gesenkt werden.' },
              { key: 'b', label: 'b', text: 'Vor Ort wurden doppelt so viele Plätze geschaffen, sodass auch die Partnerländer Fachkräfte behielten.' },
              { key: 'c', label: 'c', text: 'Fast alle Absolventinnen wanderten gegen hohe Vermittlungsgebühren nach Deutschland aus.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Keineswegs-Falle',
              en: 'Negated-cost distractor trap',
              ne: '“keineswegs” नकार शब्दको जाल',
            },
            evidence: 'die Zahl der voll finanzierten Ausbildungsplätze vor Ort verdoppelte sich. Während die eine Hälfte der Absolventinnen anschließend regulär und ohne Vermittlungsgebühren nach Deutschland wechselte, blieb die andere Hälfte im eigenen Land',
            explain: {
              en: 'Startup costs did not drop (“keineswegs”) and there were zero broker fees. The real result was doubling funded local spots so half stayed to strengthen local workshops and schools.',
              ne: 'सुरुवाती खर्च घटेन र एजेन्सी शुल्क पनि थिएन। मुख्य उपलब्धि चाहिँ स्थानीय तालिम सिट दोब्बर भएर आधा जनशक्ति आफ्नै देशमा रहन पाउनु भयो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Wogegen richtet sich die scharfe Kritik von Gewerkschaften und Beratungsstellen vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Gegen jede Form internationaler Berufsmobilität im Pflegebereich.' },
              { key: 'b', label: 'b', text: 'Gegen staatliche Ausbildungsprogramme mit ausländischen Schulen.' },
              { key: 'c', label: 'c', text: 'Gegen unfaire Vermittlungsverträge mit hohen Strafen bei einem Stellenwechsel.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weniger-gegen-vs.-Vielmehr-Falle',
              en: '“Less against X than against Y” trap',
              ne: 'मुख्य निसाना छुट्याउने जाल',
            },
            evidence: 'Ihre Vorwürfe richten sich weniger gegen internationale Berufsmobilität an sich als vielmehr gegen intransparente Bindungsverträge: Immer wieder werden Pflegekräfte und Handwerker verpflichtet, mehrere tausend Euro Vertragsstrafe zu zahlen, falls sie innerhalb der ersten drei Jahre den Arbeitgeber wechseln',
            explain: {
              en: 'Unions do not oppose international mobility itself; they attack murky agency contracts imposing thousands of euros in penalties if staff switch employers within three years.',
              ne: 'ट्रेड युनियनको विरोध अन्तर्राष्ट्रिय रोजगारीविरुद्ध होइन, बरु ३ वर्षभित्र काम फेर्दा हजारौँ युरो जरिवाना तिर्न बाध्य पार्ने अपारदर्शी करारविरुद्ध हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was ermöglicht das Programm „Wissen im Austausch“ erfahrenen Fachkräften?',
            options: [
              { key: 'a', label: 'a', text: 'Eine geförderte Lehrtätigkeit im Heimatland mit sicherer Rückkehr auf ihre deutsche Stelle.' },
              { key: 'b', label: 'b', text: 'Einen endgültigen Wechsel aus dem deutschen Betrieb ohne weitere Förderung.' },
              { key: 'c', label: 'c', text: 'Eine kostenlose Umschulung in einen völlig anderen Berufszweig.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Dauerhaft-vs.-Zeitweise-Falle',
              en: 'Permanent-vs.-temporary trap',
              ne: 'अस्थायी र स्थायी बीचको जाल',
            },
            evidence: 'können sich dafür zeitweise von ihrem deutschen Betrieb freistellen lassen. Mit finanzieller Unterstützung leiten sie sechs bis zwölf Monate lang Werkstätten oder Lehrveranstaltungen in ihren Heimatländern – mit einer festen Rückkehroption auf ihre bisherige Stelle in Deutschland.',
            explain: {
              en: 'Participants take a temporary 6-to-12-month funded leave to teach or lead workshops back home while keeping a guaranteed return option to their German job.',
              ne: 'सहभागीहरूले आर्थिक सहयोगसहित ६–१२ महिना स्वदेशमा तालिम दिन पाउँछन् र जर्मनीको पुरानो जागिरमा फर्कने सुरक्षित अधिकार कायमै रहन्छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel im Schlussabsatz zur gerechten Gestaltung von Arbeitsmigration?',
            options: [
              { key: 'a', label: 'a', text: 'Ärmere Länder sollten Fachkräfte durch strenge Ausreiseverbote im Land halten.' },
              { key: 'b', label: 'b', text: 'Faire Migration verlangt Investitionen in Ausbildung im Ausland und gute Bedingungen im Inland.' },
              { key: 'c', label: 'c', text: 'Der globale Wettbewerb macht Rücksichtnahme auf Partnerländer unmöglich.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced stance',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Nur wenn wohlhabende Zielländer Ausbildungskapazitäten in Partnerstaaten mitfinanzieren und zugleich faire, transparente Arbeitsbedingungen im Inland garantieren, wird Arbeitsmigration zu einem echten Gewinn für beide Seiten.',
            explain: {
              en: 'The author rejects both sealing borders and ruthless poaching, arguing that win-win migration needs co-funded training abroad alongside fair, transparent work conditions at home.',
              ne: 'लेखक सिमाना थुन्ने र निर्मम ढंगले जनशक्ति तान्ने दुवै चरम धारणा अस्वीकार गर्दै साझेदार देशमा तालिम लगानी र देशभित्र निष्पक्ष कार्यअवस्था चाहिन्छ भन्छन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Deutsch am Arbeitsplatz oder Englisch als Firmensprache?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand betont, dass man für langfristige gesellschaftliche Teilhabe in Deutschland trotz englischer Projektmeetings Deutsch braucht.',
          options: [],
          answer: 'c (Beate, 44)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Deutsch am Arbeitsplatz oder Englisch als Firmensprache?',
            cards: [
              {
                key: 'a',
                title: 'Miriam (36)',
                meta: 'Kommentar a',
                de: 'In unserer Softwareabteilung suchen wir seit Monaten vergebens nach Spezialisten. Wenn mittelständische Firmen schon bei der Bewerbung fließendes Deutsch auf C1-Niveau verlangen, verlieren sie hochqualifizierte Talente sofort an Arbeitgeber in den Niederlanden oder Schweden, wo man ganz selbstverständlich auf Englisch startet.',
                marks: [
                  ['schon bei der Bewerbung fließendes Deutsch auf C1-Niveau verlangen', 'clue'],
                  ['verlieren sie hochqualifizierte Talente sofort an Arbeitgeber in den Niederlanden oder Schweden', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Thomas (52)',
                meta: 'Kommentar b',
                de: 'Im Büro mag Englisch gut klappen, aber in unserer Produktionshalle halte ich einen schnellen Wechsel für riskant. Viele ältere Monteure haben seit dreißig Jahren kein Englisch mehr gesprochen. Wenn bei laufenden Maschinen Sicherheitswarnungen oder Schichtübergaben missverstanden werden, drohen echte Arbeitsunfälle.',
                marks: [
                  ['Viele ältere Monteure haben seit dreißig Jahren kein Englisch mehr gesprochen', 'clue'],
                  ['Wenn bei laufenden Maschinen Sicherheitswarnungen oder Schichtübergaben missverstanden werden, drohen echte Arbeitsunfälle', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Beate (44)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'In internationalen Projektmeetings ist Englisch sicher praktisch. Wer jedoch langfristig in Deutschland leben, sich im Elternbeirat einbringen oder politische Debatten verfolgen möchte, kommt an guten Deutschkenntnissen letztlich nicht vorbei.',
                marks: [
                  ['Wer jedoch langfristig in Deutschland leben', 'clue'],
                  ['kommt an guten Deutschkenntnissen letztlich nicht vorbei', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Rohan (28)',
                meta: 'Kommentar d',
                de: 'Mein Betrieb in Nürnberg hat das Problem hervorragend gelöst: Im ersten Jahr durfte ich meine Projekte komplett auf Englisch betreuen, bekam aber vier bezahlte Arbeitsstunden pro Woche für einen Fachdeutschkurs. Nach achtzehn Monaten habe ich bereits meinen ersten Workshop mit deutschen Kunden völlig sicher auf Deutsch geleitet.',
                marks: [
                  ['Im ersten Jahr durfte ich meine Projekte komplett auf Englisch betreuen, bekam aber vier bezahlte Arbeitsstunden pro Woche für einen Fachdeutschkurs', 'answer'],
                  ['meinen ersten Workshop mit deutschen Kunden völlig sicher auf Deutsch geleitet', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Jana (41)',
                meta: 'Kommentar e',
                de: 'Viele Firmen werben mit einer internationalen englischen Arbeitskultur, aber nach zwei Jahren merkt man oft eine unsichtbare Grenze. Das tägliche Programmieren funktioniert prima auf Englisch, doch sobald es um Führungspositionen, den Betriebsrat oder interne Beförderungen geht, haben fließend Deutschsprechende stillschweigend klare Vorteile.',
                marks: [
                  ['eine unsichtbare Grenze', 'clue'],
                  ['sobald es um Führungspositionen, den Betriebsrat oder interne Beförderungen geht, haben fließend Deutschsprechende stillschweigend klare Vorteile', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Holger (59)',
                meta: 'Kommentar f',
                de: 'Mich nerven vor allem die vielen überflüssigen englischen Werbesprüche im Fernsehen und auf Bahnhofs-Plakaten. Wenn selbst ein ganz normaler Bäcker um die Ecke plötzlich „Coffee to go“ und „Fresh Bakery“ ans Fenster klebt, klingt das für mich einfach nur albern und gekünstelt.',
                marks: [
                  ['überflüssigen englischen Werbesprüche im Fernsehen und auf Bahnhofs-Plakaten', 'trap'],
                  ['klingt das für mich einfach nur albern und gekünstelt', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Sofia (31)',
                meta: 'Kommentar g',
                de: 'In dieser Debatte wird fast immer nur von den Neuankömmlingen Anpassung verlangt. Dabei könnten auch deutschsprachige Kolleginnen enorm viel beitragen: Wenn man in Besprechungen etwas langsamer spricht, schweren Dialekt weglässt und betriebliche Abkürzungen kurz erklärt, klappt Verständigung auf Deutsch viel leichter.',
                marks: [
                  ['fast immer nur von den Neuankömmlingen Anpassung verlangt', 'clue'],
                  ['Wenn man in Besprechungen etwas langsamer spricht, schweren Dialekt weglässt und betriebliche Abkürzungen kurz erklärt', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Markus (47)',
                meta: 'Kommentar h',
                de: 'Eine starre Einheitsregel für das gesamte Unternehmen halte ich für falsch. Statt von oben entweder nur Deutsch oder nur Englisch vorzuschreiben, sollte jede Abteilung je nach Kundenkontakt selbst festlegen dürfen, wo Englisch sinnvoll ist und wo Deutsch verbindlich bleibt.',
                marks: [
                  ['Eine starre Einheitsregel für das gesamte Unternehmen halte ich für falsch', 'clue'],
                  ['sollte jede Abteilung je nach Kundenkontakt selbst festlegen dürfen, wo Englisch sinnvoll ist und wo Deutsch verbindlich bleibt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer befürchtet Sicherheitsrisiken in der Produktion, wenn ein Teil der Belegschaft kaum Englisch versteht?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Thomas' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Rohan' },
              { key: 'e', label: 'e', text: 'Jana' },
              { key: 'f', label: 'f', text: 'Holger' },
              { key: 'g', label: 'g', text: 'Sofia' },
              { key: 'h', label: 'h', text: 'Markus' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Branchen-Spezifik (Büro vs. Halle)',
              en: 'Office-vs.-factory-floor check',
              ne: 'अफिस र कारखाना छुट्याउने प्रश्न',
            },
            evidence: 'Viele ältere Monteure haben seit dreißig Jahren kein Englisch mehr gesprochen. Wenn bei laufenden Maschinen Sicherheitswarnungen oder Schichtübergaben missverstanden werden, drohen echte Arbeitsunfälle.',
            explain: {
              en: 'Thomas (b) warns that many older technicians barely speak English, so misunderstandings around running machinery and shift handovers could lead to real workplace accidents.',
              ne: 'धेरै पुराना प्राविधिकले ३० वर्षदेखि अंग्रेजी नबोलेकाले मेसिन चल्दा सुरक्षा चेतावनी नबुझेर दुर्घटना हुन सक्ने चिन्ता Thomas (b) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer berichtet aus eigener Erfahrung, wie ein Start auf Englisch plus bezahlte Sprachkurse zum sicheren Umgang mit deutschen Kunden führte?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Thomas' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Rohan' },
              { key: 'e', label: 'e', text: 'Jana' },
              { key: 'f', label: 'f', text: 'Holger' },
              { key: 'g', label: 'g', text: 'Sofia' },
              { key: 'h', label: 'h', text: 'Markus' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Persönliche-Erfolgsgeschichte',
              en: 'Personal-experience match',
              ne: 'आफ्नै सकारात्मक अनुभव पहिचान',
            },
            evidence: 'Im ersten Jahr durfte ich meine Projekte komplett auf Englisch betreuen, bekam aber vier bezahlte Arbeitsstunden pro Woche für einen Fachdeutschkurs. Nach achtzehn Monaten habe ich bereits meinen ersten Workshop mit deutschen Kunden völlig sicher auf Deutsch geleitet.',
            explain: {
              en: 'Rohan (d) describes working in English during year one while taking four paid hours of German per week, allowing him to run a German client workshop after 18 months.',
              ne: 'पहिलो वर्ष अंग्रेजीमा काम गर्दै हप्तामा ४ घण्टा तलबसहितको जर्मन कोर्स लिएर १८ महिनामा जर्मन ग्राहकको वर्कसप चलाएको अनुभव Rohan (d) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer argumentiert, dass strenge Deutsch-Voraussetzungen bei der Einstellung dringend gesuchte Bewerber an Nachbarländer verlieren?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Thomas' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Rohan' },
              { key: 'e', label: 'e', text: 'Jana' },
              { key: 'f', label: 'f', text: 'Holger' },
              { key: 'g', label: 'g', text: 'Sofia' },
              { key: 'h', label: 'h', text: 'Markus' },
            ],
            answer: 'a',
            trapTag: {
              de: 'IT-Stichwort-Split (a vs. e)',
              en: 'Tech-context split (hiring vs. promotion)',
              ne: 'भर्ना र पदोन्नति बीचको फरक',
            },
            evidence: 'Wenn mittelständische Firmen schon bei der Bewerbung fließendes Deutsch auf C1-Niveau verlangen, verlieren sie hochqualifizierte Talente sofort an Arbeitgeber in den Niederlanden oder Schweden',
            explain: {
              en: 'Both Miriam (a) and Jana (e) mention software work, but Miriam argues that demanding C1 German up front drives specialists straight to Dutch or Swedish competitors.',
              ne: 'Miriam र Jana दुवै सफ्टवेयर क्षेत्रको कुरा गर्छन्, तर सुरुमै C1 जर्मन माग्दा दक्ष मान्छे नेदरल्यान्ड वा स्विडेन जाने तर्क Miriam (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass Aufstieg und Mitsprache selbst in englischsprachigen Firmen oft an sehr gutem Deutsch hängen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Thomas' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Rohan' },
              { key: 'e', label: 'e', text: 'Jana' },
              { key: 'f', label: 'f', text: 'Holger' },
              { key: 'g', label: 'g', text: 'Sofia' },
              { key: 'h', label: 'h', text: 'Markus' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Unsichtbare-Hürde-Erkennung',
              en: 'Glass-ceiling observation match',
              ne: 'अदृश्य पदोन्नति बाधा चिन्ने',
            },
            evidence: 'doch sobald es um Führungspositionen, den Betriebsrat oder interne Beförderungen geht, haben fließend Deutschsprechende stillschweigend klare Vorteile.',
            explain: {
              en: 'Jana (e) notes an invisible barrier: daily coding runs in English, yet management roles, works council seats, and internal promotions quietly favor fluent German speakers.',
              ne: 'दैनिक काम अंग्रेजीमा चले पनि नेतृत्व पद, कर्मचारी समिति र पदोन्नतिमा राम्रो जर्मन बोल्नेलाई नै भित्रभित्रै फाइदा हुन्छ भन्ने Jana (e) को भनाइ हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer fordert, dass auch deutschsprachige Beschäftigte deutlicher sprechen und unklare Abkürzungen vermeiden sollten?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Thomas' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Rohan' },
              { key: 'e', label: 'e', text: 'Jana' },
              { key: 'f', label: 'f', text: 'Holger' },
              { key: 'g', label: 'g', text: 'Sofia' },
              { key: 'h', label: 'h', text: 'Markus' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Gegenseitige-Anpassung-Match',
              en: 'Two-way effort match',
              ne: 'दुवै पक्षको प्रयास चिन्ने प्रश्न',
            },
            evidence: 'Wenn man in Besprechungen etwas langsamer spricht, schweren Dialekt weglässt und betriebliche Abkürzungen kurz erklärt, klappt Verständigung auf Deutsch viel leichter.',
            explain: {
              en: 'Sofia (g) argues adjustment should not fall solely on newcomers: native German speakers can help greatly by speaking more slowly, dropping heavy dialect, and explaining company acronyms.',
              ne: 'नयाँ मान्छेले मात्र होइन, जर्मन भाषी सहकर्मीले पनि बिस्तारै बोलेर, स्थानीय लवज छाडेर र छोटा शब्द बुझाएर सघाउनुपर्छ भन्ने Sofia (g) हुन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer plädiert für unterschiedliche Sprachregelungen pro Abteilung statt einer einzigen Vorgabe für die gesamte Firma?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Thomas' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Rohan' },
              { key: 'e', label: 'e', text: 'Jana' },
              { key: 'f', label: 'f', text: 'Holger' },
              { key: 'g', label: 'g', text: 'Sofia' },
              { key: 'h', label: 'h', text: 'Markus' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Holger f)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरको कमेन्ट (f) बाट जोगिने',
            },
            evidence: 'Eine starre Einheitsregel für das gesamte Unternehmen halte ich für falsch. ... sollte jede Abteilung je nach Kundenkontakt selbst festlegen dürfen, wo Englisch sinnvoll ist und wo Deutsch verbindlich bleibt.',
            explain: {
              en: 'Markus (h) opposes a rigid company-wide rule and proposes letting each department choose its language balance based on customer contact. (Holger f is the unused distractor about English advertising slogans.)',
              ne: 'पूरै कम्पनीमा एउटै कठोर नियम होइन, ग्राहक सम्पर्क हेरेर प्रत्येक विभागले आफैँ भाषा नियम तोक्न पाउनुपर्छ भन्ने Markus (h) हुन्। (Holger f विज्ञापनबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus einer Betriebsvereinbarung zur Integration internationaler Fachkräfte in einem mittelständischen Unternehmen. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Betriebsvereinbarung zur betrieblichen Integration internationaler Fachkräfte (Auszug)',
            subhead: 'Verbindliche Regelungen zwischen Geschäftsleitung und Betriebsrat für neu eingestellte Mitarbeitende aus dem Ausland',
            paragraphs: [
              {
                de: '(28) · Jede neu eingestellte internationale Fachkraft erhält für die ersten drei Beschäftigungsmonate eine geschulte Ansprechperson aus der eigenen Abteilung als betriebliche Patin oder betrieblichen Paten. Den ausgewählten Patinnen und Paten werden für Einweisungsgespräche, Rundgänge und wöchentliche Rückmeldungen zwei bezahlte Stunden pro Woche innerhalb der regulären Arbeitszeit freigehalten. Nach vier sowie nach zwölf Wochen findet ein gemeinsames Orientierungsgespräch mit der Abteilungsleitung statt, um offene Fragen frühzeitig zu klären.',
                marks: [
                  ['erhält für die ersten drei Beschäftigungsmonate eine geschulte Ansprechperson aus der eigenen Abteilung als betriebliche Patin oder betrieblichen Paten', 'answer'],
                  ['zwei bezahlte Stunden pro Woche innerhalb der regulären Arbeitszeit freigehalten', 'answer'],
                  ['Nach vier sowie nach zwölf Wochen', 'trap'],
                  ['ein gemeinsames Orientierungsgespräch mit der Abteilungsleitung', 'clue'],
                ],
              },
              {
                de: '(29) · Beschäftigte, die bei Arbeitsantritt noch nicht über zertifizierte Deutschkenntnisse auf dem Niveau B2 verfügen, haben Anspruch auf bis zu vier bezahlte Arbeitsstunden wöchentlich für einen anerkannten berufsbezogenen Sprachkurs. Das Unternehmen übernimmt sämtliche Kurs- und Prüfungsgebühren vollständig, sofern eine regelmäßige Teilnahme von mindestens achtzig Prozent nachgewiesen wird. Eventuelle Fahrtkosten zu externen Bildungsträgern außerhalb des Werksgeländes werden hingegen nicht gesondert erstattet.',
                marks: [
                  ['Anspruch auf bis zu vier bezahlte Arbeitsstunden wöchentlich für einen anerkannten berufsbezogenen Sprachkurs', 'answer'],
                  ['übernimmt sämtliche Kurs- und Prüfungsgebühren vollständig', 'answer'],
                  ['Fahrtkosten zu externen Bildungsträgern', 'trap'],
                ],
              },
              {
                de: '(30) · Solange ein laufendes Verfahren zur formellen Berufsanerkennung noch nicht abgeschlossen ist, legt die Personalabteilung gemeinsam mit der betroffenen Person einen schriftlichen Stufenplan fest, der die genaue tarifliche Höhergruppierung ab dem Tag der vollen Anerkennung verbindlich garantiert. Zudem gewährt der Betrieb bis zu fünf bezahlte Sonderurlaubstage pro Jahr für erforderliche Behördentermine oder Kenntnisprüfungen. Für die ersten sechs Monate nach der Einreise vermittelt das Unternehmen bei Bedarf übergangsweise möblierte Werkswohnungen zum Selbstkostenpreis.',
                marks: [
                  ['einen schriftlichen Stufenplan fest, der die genaue tarifliche Höhergruppierung ab dem Tag der vollen Anerkennung verbindlich garantiert', 'answer'],
                  ['bis zu fünf bezahlte Sonderurlaubstage pro Jahr für erforderliche Behördentermine oder Kenntnisprüfungen', 'answer'],
                  ['übergangsweise möblierte Werkswohnungen zum Selbstkostenpreis', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Regelungen zu mobilem Arbeiten und Homeoffice außerhalb Deutschlands' },
              { key: 'b', de: 'Kündigungsfristen und Verlängerung der gesetzlichen Probezeit' },
              { key: 'c', de: 'Unterstützung bei Behördengängen, Wohnraum und tariflicher Einstufung während der Anerkennung' },
              { key: 'd', de: 'Erstattung von Fahrtkosten bei externen Dienstreisen ins Ausland' },
              { key: 'e', de: 'Einarbeitungsbegleitung und Freistellung betrieblicher Patinnen und Paten' },
              { key: 'f', de: 'Datenschutz bei digitalen Bewerbungsgesprächen über externe Plattformen' },
              { key: 'g', de: 'Wahlverfahren und Aufgaben der betrieblichen Auszubildendenvertretung' },
              { key: 'h', de: 'Freistellung und Kostenübernahme für berufsbezogene Deutschkurse' },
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
              de: 'Zeitraum-Falle („drei Monate / zwölf Wochen“)',
              en: 'Timeframe-association trap',
              ne: 'अवधि देखेर झुक्किने जाल',
            },
            evidence: 'eine geschulte Ansprechperson aus der eigenen Abteilung als betriebliche Patin oder betrieblichen Paten. Den ausgewählten Patinnen und Paten werden ... zwei bezahlte Stunden pro Woche innerhalb der regulären Arbeitszeit freigehalten.',
            explain: {
              en: 'Paragraph (28) regulates onboarding mentorship and the two weekly paid release hours for company buddies, matching heading e. Heading b is a trap playing on the three-month duration without any mention of dismissal or probation extension.',
              ne: 'अनुच्छेद (28) ले नयाँ कर्मचारीका लागि मेन्टर (Paten) र उनीहरूलाई हप्तामा २ घण्टा तलबसहितको समय दिने नियम बताउँछ, जुन शीर्षक e सँग मिल्छ। शीर्षक b मा बर्खास्तीको कुरा छ जुन पाठमा छैन।',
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
            answer: 'h',
            trapTag: {
              de: 'Nebendetail-Falle („Fahrtkosten / extern“)',
              en: 'Side-detail trap (travel costs)',
              ne: 'सानो विवरणमा झुक्किने जाल (यातायात खर्च)',
            },
            evidence: 'Anspruch auf bis zu vier bezahlte Arbeitsstunden wöchentlich für einen anerkannten berufsbezogenen Sprachkurs. Das Unternehmen übernimmt sämtliche Kurs- und Prüfungsgebühren vollständig',
            explain: {
              en: 'Paragraph (29) covers paid work-time release (up to 4 hours/week) and full coverage of course and exam fees for job-related German classes (heading h). Heading d latches onto “Fahrtkosten / extern” and invents foreign business trips.',
              ne: 'अनुच्छेद (29) ले कामसँग सम्बन्धित जर्मन कोर्सका लागि हप्तामा ४ घण्टा बिदा र सम्पूर्ण शुल्क कम्पनीले बेहोर्ने नियम बताउँछ (शीर्षक h)। शीर्षक d यातायात खर्च शब्द देखेर झुक्याउने जाल हो।',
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
            answer: 'c',
            trapTag: {
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'einen schriftlichen Stufenplan fest, der die genaue tarifliche Höhergruppierung ab dem Tag der vollen Anerkennung verbindlich garantiert. Zudem gewährt der Betrieb bis zu fünf bezahlte Sonderurlaubstage pro Jahr für erforderliche Behördentermine ... übergangsweise möblierte Werkswohnungen zum Selbstkostenpreis.',
            explain: {
              en: 'Paragraph (30) bundles all three points in heading c during recognition: guaranteed pay-grade step-up, paid leave for office/exam appointments, and six-month transitional company housing.',
              ne: 'अनुच्छेद (30) ले शीर्षक c का तीनै बुँदा समेट्छ: मान्यतापछि तलब तह बढ्ने ग्यारेन्टी, सरकारी काम र जाँचका लागि बिदा, र ६ महिनासम्म कम्पनीको अस्थायी आवास।',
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
          'Sie schreiben einen Forumsbeitrag für ein Wirtschafts- und Arbeitsportal zum Thema „Fachkräfte aus dem Ausland – was brauchen neue Mitarbeitende für einen gelungenen Start?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, welche Bedeutung internationale Fachkräfte heute für deutsche Unternehmen haben.',
            en: 'State your opinion on how important international skilled workers are for German companies today.',
            ne: 'आजको समयमा जर्मन कम्पनीहरूका लागि अन्तर्राष्ट्रिय दक्ष जनशक्तिको महत्त्वबारे आफ्नो धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum der Einstieg in einem neuen Betrieb und einem neuen Land oft schwierig ist.',
            en: 'Give reasons why starting out in a new company and a new country is often difficult.',
            ne: 'नयाँ देश र नयाँ कार्यालयमा सुरुवाती दिनहरू किन गाह्रो हुन्छन् भन्ने कारणहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie konkrete Maßnahmen, mit denen Arbeitgeber und Teams neue Mitarbeitende wirksam unterstützen können.',
            en: 'Name concrete measures employers and teams can use to support newly arrived colleagues effectively.',
            ne: 'रोजगारदाता र टिमले नयाँ अन्तर्राष्ट्रिय सहकर्मीलाई प्रभावकारी रूपमा सघाउने ठोस उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser Maßnahmen sowohl für die neuen Mitarbeitenden als auch für die Unternehmen.',
            en: 'Explain the benefits of these measures for both the new employees and the companies.',
            ne: 'ती उपायबाट नयाँ कर्मचारी र कम्पनी दुवैलाई हुने फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets developed with concrete workplace examples and balanced reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा कार्यस्थलका ठोस उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph structure with strong B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final order in subordinate clauses (“dass”, “während”, “weil”), clean case endings, and reliable passive or reflexive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Topic-specific B2 workplace vocabulary (“Fachkräftemangel”, “Anerkennungsverfahren”, “Einarbeitungszeit”, “Fluktuation”) instead of repeating “gut / Problem / helfen”.',
            ne: '“gut / Problem / helfen” नदोहोर्‍याई “Fachkräftemangel”, “Anerkennungsverfahren”, “Fluktuation” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `Angesichts des wachsenden Fachkräftemangels in der Pflege, im Handwerk und in technischen Berufen bin ich überzeugt, dass internationale Mitarbeitende für viele deutsche Betriebe unverzichtbar geworden sind. Ohne qualifizierte Zuwanderung lassen sich wichtige Stellen langfristig kaum besetzen und zentrale Dienstleistungen für die Gesellschaft nicht sichern.

Trotzdem fällt vielen Neuankömmlingen der berufliche Einstieg überraschend schwer. Einerseits kosten langwierige Anerkennungsverfahren, Behördengänge und die angespannte Wohnungssuche enorm viel Kraft; andererseits führen unausgesprochene Kommunikationsregeln im Team sowie Fachdeutsch unter Zeitdruck häufig zu unnötiger Unsicherheit und dem Gefühl, nicht richtig dazuzugehören.

Arbeitgeber können diesen Start jedoch mit überschaubarem Aufwand deutlich erleichtern. Besonders wirksam sind feste betriebliche Patinnen und Paten mit vereinbarter Einarbeitungszeit, bezahlte berufsbezogene Deutschkurse während der Arbeitszeit sowie praktische Hilfe bei der ersten Unterkunft. Darüber hinaus sollten auch erfahrene Kolleginnen und Kollegen durch kurze interkulturelle Workshops auf gemischte Teams vorbereitet werden.

Von einer strukturierten Integration profitieren letztlich beide Seiten. Neue Fachkräfte fassen schneller Vertrauen, arbeiten zügiger selbstständig und bleiben dem Standort treu. Gleichzeitig sparen Unternehmen hohe Kosten durch geringere Fluktuation und gewinnen vielfältige Perspektiven. Zusammenfassend ist gutes Onboarding keine freiwillige Nettigkeit, sondern eine kluge Zukunftsinvestition.`,
          marks: [
            ['bin ich überzeugt, dass internationale Mitarbeitende für viele deutsche Betriebe unverzichtbar geworden sind', 'answer'],
            ['Einerseits kosten langwierige Anerkennungsverfahren, Behördengänge und die angespannte Wohnungssuche enorm viel Kraft', 'answer'],
            ['andererseits führen unausgesprochene Kommunikationsregeln im Team sowie Fachdeutsch unter Zeitdruck häufig zu unnötiger Unsicherheit', 'answer'],
            ['feste betriebliche Patinnen und Paten mit vereinbarter Einarbeitungszeit, bezahlte berufsbezogene Deutschkurse während der Arbeitszeit sowie praktische Hilfe bei der ersten Unterkunft', 'answer'],
            ['Darüber hinaus sollten auch erfahrene Kolleginnen und Kollegen durch kurze interkulturelle Workshops auf gemischte Teams vorbereitet werden', 'clue'],
            ['sparen Unternehmen hohe Kosten durch geringere Fluktuation und gewinnen vielfältige Perspektiven', 'answer'],
            ['Zusammenfassend ist gutes Onboarding keine freiwillige Nettigkeit, sondern eine kluge Zukunftsinvestition', 'clue'],
          ],
          why: {
            en: '180 words. Devotes one tight, balanced paragraph to each of the 4 bullets, links ideas cleanly with B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”), and uses sharp workplace vocabulary (“Anerkennungsverfahren”, “Fluktuation”, “Zukunftsinvestition”).',
            ne: '१८० शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits”, “Darüber hinaus” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक कार्यस्थल शब्दावलीले लेखलाई प्रभावशाली बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn Fachkräfte aus dem Ausland nach Deutschland kommen. Viele Firmen finden heute keine guten Leute mehr und brauchen dringend Hilfe bei der Arbeit.

Der Anfang ist oft schwer, weil die Sprache nicht einfach ist und man keine Freunde hat. Außerdem gibt es in Deutschland sehr viele Papiere und alles dauert lange.

Die Firmen können einfach helfen. Sie können freundlich sein und manchmal einen Kurs bezahlen oder eine Party machen. Das ist gut für alle, weil die neuen Leute dann froh sind und besser arbeiten. Ich hoffe, dass alles bald leichter wird.`,
          marks: [
            ['Ich finde es sehr gut', 'trap'],
            ['weil die Sprache nicht einfach ist und man keine Freunde hat', 'clue'],
            ['Sie können freundlich sein und manchmal einen Kurs bezahlen oder eine Party machen', 'trap'],
            ['Das ist gut für alle, weil die neuen Leute dann froh sind', 'trap'],
          ],
          why: {
            en: 'Only 96 words (well below the 150-word B2 expectation), repeats basic A2/B1 phrasing (“sehr gut”, “Leute”, “einfach helfen”), stays vague on concrete employer support (“eine Party machen”), and misses company-side benefits like lower turnover.',
            ne: 'जम्मा ९६ शब्द मात्र छ (१५० को B2 लक्ष्यभन्दा धेरै कम), “sehr gut / Leute / einfach” दोहोरिएको छ, ठोस उपाय अस्पष्ट छन् (“eine Party machen”), र कम्पनीलाई हुने फाइदा प्रस्ट छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Give each bullet ~40–45 words so you reach 170–185 words naturally and cover every single task requirement.',
            ne: 'हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १७०–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Use B2 connectors', ne: '२. B2 संयोजक प्रयोग गर्नुहोस्' },
            en: 'Upgrade plain “und / aber / weil” sentences with “Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus” र “Zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Check verb order', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Spend the final 5 minutes verifying word count (>150), verb-final endings in subordinate clauses, and noun capitalization.',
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
          'Sie haben vor über vier Monaten bei der zuständigen Landesstelle für Berufsanerkennung Ihren vollständigen Antrag auf Anerkennung Ihres ausländischen Hochschulabschlusses (Bachelor in Medizintechnik, Aktenzeichen AZ-2026-4819) eingereicht, bisher aber noch keinen Bescheid erhalten. Nun haben Sie ein konkretes Stellenangebot eines Betriebs in Stuttgart, der den Arbeitsvertrag in sechs Wochen abschließen möchte und dafür einen aktuellen Nachweis benötigt. Schreiben Sie eine formelle E-Mail an Ihre Sachbearbeiterin, Frau Sabine Brandt. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis für Ihre Nachfrage und danken Sie im Voraus für die Mühe.',
            en: 'Politely ask for understanding for your inquiry and thank her in advance. (Scrambled — put this 4th, right before signing off!)',
            ne: 'आफ्नो सोधपुछप्रति शिष्टतापूर्वक समझदारी माग्नुहोस् र अग्रिम धन्यवाद दिनुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Bitten Sie um Auskunft zum Bearbeitungsstand oder um einen schriftlichen Zwischenbescheid bis zu einem konkreten Datum.',
            en: 'Ask for a status update or a written interim confirmation by a concrete date. (Put this 3rd, right after explaining the urgency!)',
            ne: 'प्रक्रियाको अवस्था वा निश्चित मितिभित्र लिखित मध्यवर्ती प्रमाण (Zwischenbescheid) माग्नुहोस्। (तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht sowie das Datum und das Aktenzeichen Ihres Anerkennungsantrags.',
            en: 'State why you are writing along with the submission date and reference number of your application. (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण, निवेदन बुझाएको मिति र फाइल नम्बर (Aktenzeichen) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie den Grund für die Dringlichkeit (konkretes Stellenangebot und Zeitplan des Arbeitgebers).',
            en: 'Explain why the matter is urgent (concrete job offer and the employer’s timeline). (Put this 2nd, right after the occasion!)',
            ne: 'किन हतार भयो स्पष्ट कारण लेख्नुहोस् (पक्का जागिरको प्रस्ताव र कम्पनीको समयतालिका)। (दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards answered with accurate administrative details (reference number, employer deadline, interim notice). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (फाइल नम्बर, कारण, मितिसहितको अनुरोध, धन्यवाद) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass & Aktenzeichen → Dringlichkeit → Bitte um Auskunft/Zwischenbescheid → Dank & Verständnis → Grußformel).',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → विषय → कारण → अनुरोध → धन्यवाद → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean polite modal/Konjunktiv II clauses.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियम।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal official-correspondence wording (“Aktenzeichen”, “Bearbeitungsstand”, “Zwischenbescheid ausstellen”, “im Voraus danken”).',
            ne: 'औपचारिक सरकारी पत्राचारको शब्दावली (“Aktenzeichen”, “Bearbeitungsstand”, “Zwischenbescheid ausstellen”, “im Voraus danken”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Rückfrage zum Bearbeitungsstand und Bitte um Zwischenbescheid (Aktenzeichen AZ-2026-4819)

Sehr geehrte Frau Brandt,

ich wende mich heute wegen meines Antrags auf Anerkennung meines Bachelorabschlusses in Medizintechnik (Aktenzeichen AZ-2026-4819) an Sie, den ich am 12. Mai dieses Jahres vollständig bei Ihrer Stelle eingereicht habe.

Der Grund für meine dringende Nachfrage ist ein konkretes Stellenangebot eines medizintechnischen Betriebs in Stuttgart. Mein zukünftiger Arbeitgeber möchte den Arbeitsvertrag bereits in sechs Wochen abschließen, benötigt dafür jedoch vorab einen Nachweis über den aktuellen Stand meines Anerkennungsverfahrens.

Daher möchte ich Sie höflich fragen, wann voraussichtlich mit dem abschließenden Bescheid zu rechnen ist. Sollte die Prüfung noch einige Wochen andauern, wäre ich Ihnen sehr dankbar, wenn Sie mir bis zum 25. September einen kurzen schriftlichen Zwischenbescheid ausstellen könnten.

Für Ihr Verständnis und Ihre Mühe danke ich Ihnen im Voraus herzlich.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Rückfrage zum Bearbeitungsstand und Bitte um Zwischenbescheid (Aktenzeichen AZ-2026-4819)', 'clue'],
            ['ich wende mich heute wegen meines Antrags auf Anerkennung meines Bachelorabschlusses in Medizintechnik (Aktenzeichen AZ-2026-4819) an Sie', 'answer'],
            ['Der Grund für meine dringende Nachfrage ist ein konkretes Stellenangebot eines medizintechnischen Betriebs in Stuttgart', 'answer'],
            ['wann voraussichtlich mit dem abschließenden Bescheid zu rechnen ist', 'answer'],
            ['wenn Sie mir bis zum 25. September einen kurzen schriftlichen Zwischenbescheid ausstellen könnten', 'answer'],
            ['Für Ihr Verständnis und Ihre Mühe danke ich Ihnen im Voraus herzlich', 'answer'],
          ],
          why: {
            en: '139 words. Reorders the 4 scrambled cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with an informative Betreff including the reference number, explains the employer’s 6-week contract schedule, uses diplomatic Konjunktiv II (“wäre ich Ihnen sehr dankbar, wenn Sie … könnten”), and gives an exact target date.',
            ne: '१३९ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, फाइल नम्बरसहितको स्पष्ट Betreff, कम्पनीको ६ हप्ताको समयसीमा, शिष्ट Konjunktiv II र २५ सेप्टेम्बरसम्मको स्पष्ट मिति छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Brandt,

bitte haben Sie Verständnis und danke für die Mühe. Schicken Sie mir bitte schnell ein Papier für meinen Chef. Ich schreibe Ihnen wegen meinem Zeugnis aus dem Ausland, ich warte schon sehr lange. Eine Firma in Stuttgart will mir Arbeit geben und braucht bald eine Antwort von Ihrem Amt.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Brandt', 'trap'],
            ['bitte haben Sie Verständnis und danke für die Mühe', 'trap'],
            ['Schicken Sie mir bitte schnell ein Papier', 'trap'],
            ['wegen meinem Zeugnis', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 55 words (barely above the 50-word zero-point cutoff!). Blindly keeps the scrambled card order (thanking her before explaining the request), drops the Betreff, reference number, and target date, uses casual “Hallo / Viele Grüße” with an official agency, and sounds abrupt (“Schicken Sie mir bitte schnell”).',
            ne: 'जम्मा ५५ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेखिएको छ, Betreff, फाइल नम्बर र मिति छुटेको छ, सरकारी अधिकारीलाई “Hallo / Viele Grüße” र आदेशात्मक भाषा चलाइएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Number the cards', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Reorder the 4 scrambled cards before drafting: 1 Occasion & reference → 2 Urgency → 3 Concrete request + date → 4 Polite thanks.',
            ne: 'लेख्नुअघि छरिएका ४ कार्ड मिलाउनुहोस्: १ विषय र फाइल नम्बर → २ कारण → ३ ठोस मितिसहितको अनुरोध → ४ शिष्ट धन्यवाद।',
          },
          {
            label: { en: '2. Keep official register', ne: '२. औपचारिक शैली जोगाउनुहोस्' },
            en: 'Include “Betreff:” with the Aktenzeichen, open with “Sehr geehrte Frau Brandt,” + lowercase first word, and close with “Mit freundlichen Grüßen” + full name.',
            ne: 'Aktenzeichen सहितको “Betreff:”, “Sehr geehrte Frau Brandt,” पछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Soften requests', ne: '३. अनुरोध शिष्ट बनाउनुहोस्' },
            en: 'Replace imperative commands (“Schicken Sie …”) with polite Konjunktiv II (“wäre ich Ihnen sehr dankbar, wenn Sie … könnten”).',
            ne: 'आदेशात्मक वाक्यको सट्टा शिष्ट Konjunktiv II (“wäre ich Ihnen sehr dankbar, wenn Sie … könnten”) चलाउनुहोस्।',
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
        promptTitle: 'Thema: Berufliche Integration in einem neuen Land',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, internationale Fachkräfte gut in den Berufsalltag zu integrieren.',
            cue: 'Betriebliche Sprachkurse · Mentoring-Programme · Anerkennungsberatung · Gemischte Teams',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Beteiligte, Aufwand und Wirkung im Alltag).',
            cue: 'Fokus: z. B. Betriebliche Mentoring-Programme (Patenmodell)',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Maßnahme sachlich gegeneinander ab.',
            cue: 'Einerseits (persönliche Orientierung, Vertrauen, Alltagsdeutsch) … andererseits (Zeitaufwand für Mentoren, unterschiedliche Qualität)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Wie kann denn ein kleiner Handwerksbetrieb mit zwanzig Leuten ein Mentoring-Programm umsetzen, ohne dass die erfahrenen Fachkräfte völlig überlastet sind?',
            en: 'Thanks for your clear talk! How can a small craft business with twenty employees run a mentoring program without completely overloading its experienced staff?',
            ne: 'तिम्रो स्पष्ट प्रस्तुतिको लागि धन्यवाद! जम्मा २० जना कर्मचारी भएको सानो कम्पनीले पुराना अनुभवी कर्मचारीलाई धेरै बोझ नपारी मेन्टरिङ कार्यक्रम कसरी चलाउन सक्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Scholz)',
            gender: 'female',
            de: 'Was ist Ihrer Einschätzung nach langfristig entscheidender dafür, dass internationale Fachkräfte bleiben: gute Begleitung im Betrieb oder sozialer Anschluss außerhalb der Arbeit?',
            en: 'In your view, what matters more in the long run for keeping international skilled workers: good support inside the company or social connection outside work?',
            ne: 'तपाईंको विचारमा अन्तर्राष्ट्रिय दक्ष जनशक्ति लामो समय टिक्न कुन कुरा बढी निर्णायक हुन्छ: कार्यालयभित्रको सहयोग कि कामबाहिरको सामाजिक घुलमिल?',
          },
          {
            speaker: 'Prüfer (Herr Baier)',
            gender: 'male',
            de: 'Sollten Unternehmen gesetzlich verpflichtet werden, bezahlte Deutschkurse während der Arbeitszeit anzubieten, oder sollte das freiwillig bleiben?',
            en: 'Should companies be legally required to offer paid German courses during working hours, or should that remain voluntary?',
            ne: 'कम्पनीहरूलाई कामको समयमै तलबसहितको जर्मन कोर्स दिन कानुनी बाध्यता लगाउनुपर्छ कि स्वेच्छिक नै छाड्नुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Berufliche Integration in einem neuen Land“ vorstellen. Wenn Fachkräfte aus dem Ausland in Deutschland starten, gibt es verschiedene wirksame Wege, den Übergang zu erleichtern: Unternehmen können betriebliche Sprachkurse anbieten, feste Mentoring-Programme einführen, professionelle Anerkennungsberatung vermitteln oder bewusst gemischte, interkulturelle Teams zusammenstellen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['betriebliche Sprachkurse anbieten, feste Mentoring-Programme einführen, professionelle Anerkennungsberatung vermitteln oder bewusst gemischte, interkulturelle Teams zusammenstellen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer beleuchten möchte ich die betrieblichen Mentoring-Programme, weil sie im Alltag einen unmittelbaren Unterschied machen. Bei diesem Modell bekommt jede neue Mitarbeiterin für die ersten drei bis sechs Monate eine erfahrene Kollegin aus derselben Abteilung als feste Ansprechperson zur Seite gestellt. In kurzen wöchentlichen Gesprächen erklärt die Mentorin nicht nur Arbeitsabläufe und Fachbegriffe, sondern auch ungeschriebene Regeln im Team – etwa wie man Rückfragen stellt oder Feedback gibt.',
            marks: [
              ['Genauer beleuchten möchte ich die betrieblichen Mentoring-Programme', 'clue'],
              ['bekommt jede neue Mitarbeiterin für die ersten drei bis sechs Monate eine erfahrene Kollegin aus derselben Abteilung als feste Ansprechperson zur Seite gestellt', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Betrachten wir nun die Vor- und Nachteile dieses Ansatzes. Ein großer Vorteil besteht darin, dass Neuankömmlinge schnell Vertrauen fassen, Hemmungen vor dem Sprechen verlieren und Missverständnisse frühzeitig gelöst werden; außerdem fühlen sich viele schon nach wenigen Wochen als echter Teil der Abteilung. Auf der anderen Seite kostet gutes Mentoring spürbar Zeit: Wenn die Betreuenden nicht teilweise von anderen Aufgaben entlastet werden, entsteht schnell Stress, und die Wirkung hängt stark vom Engagement der einzelnen Person ab. Zusammenfassend ist Mentoring besonders stark, wenn es mit klaren Sprachangeboten kombiniert wird. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Betrachten wir nun die Vor- und Nachteile dieses Ansatzes', 'clue'],
              ['dass Neuankömmlinge schnell Vertrauen fassen, Hemmungen vor dem Sprechen verlieren und Missverständnisse frühzeitig gelöst werden', 'answer'],
              ['Auf der anderen Seite kostet gutes Mentoring spürbar Zeit', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Wie kann denn ein kleiner Handwerksbetrieb mit zwanzig Leuten ein Mentoring-Programm umsetzen, ohne dass die erfahrenen Fachkräfte völlig überlastet sind?',
            marks: [
              ['ein kleiner Handwerksbetrieb mit zwanzig Leuten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr praxisnahe Frage. In kleineren Betrieben muss nicht eine einzige Person alles allein schultern: Man kann die Verantwortung auf zwei Kolleginnen aufteilen, die jeweils eine fest eingeplante Stunde pro Woche für kurze Rücksprachen erhalten. Zusätzlich helfen gemeinsame Netzwerke über die Handwerkskammer, sodass kleine Firmen Schulungen für ihre Mentoren nicht selbst organisieren müssen.',
            marks: [
              ['Das ist eine sehr praxisnahe Frage', 'clue'],
              ['die Verantwortung auf zwei Kolleginnen aufteilen, die jeweils eine fest eingeplante Stunde pro Woche für kurze Rücksprachen erhalten', 'answer'],
              ['gemeinsame Netzwerke über die Handwerkskammer', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Scholz)',
            gender: 'female',
            de: 'Was ist Ihrer Einschätzung nach langfristig entscheidender dafür, dass internationale Fachkräfte bleiben: gute Begleitung im Betrieb oder sozialer Anschluss außerhalb der Arbeit?',
            marks: [
              ['gute Begleitung im Betrieb oder sozialer Anschluss außerhalb der Arbeit', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Meiner Erfahrung nach greifen beide Bereiche eng ineinander. In den ersten Monaten ist ein unterstützender Betrieb oft der wichtigste Anker, weil man dort den größten Teil des Tages verbringt und erste vertraute Kontakte knüpft. Auf lange Sicht bleiben Fachkräfte aber nur dann wirklich gern, wenn sie auch außerhalb der Firma ankommen – also eine bezahlbare Wohnung finden, Vereine oder Nachbarn kennenlernen und sich mit ihrer Familie im Alltag zu Hause fühlen.',
            marks: [
              ['Meiner Erfahrung nach greifen beide Bereiche eng ineinander', 'clue'],
              ['In den ersten Monaten ist ein unterstützender Betrieb oft der wichtigste Anker', 'answer'],
              ['wenn sie auch außerhalb der Firma ankommen – also eine bezahlbare Wohnung finden, Vereine oder Nachbarn kennenlernen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Use your 15-minute prep to jot short keywords only — never write out full speeches to read aloud. Clearly signpost all 4 sections (“Genauer beleuchten möchte ich …”, “Betrachten wir nun die Vor- und Nachteile …”) and answer both partner and examiner follow-ups with 2–3 concrete sentences.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै भाषण लेखेर नपढ्नुहोस्। चारै खण्ड स्पष्ट संकेत शब्दले जोड्नुहोस् र साथी तथा परीक्षकको प्रश्नमा २–३ ठोस वाक्यमा जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword blocks for Teil 1 and keep 7 minutes to prepare pros, cons, and a compromise for Teil 2.',
            ne: 'भाग १ का ४ बुँदा टिप्न ८ मिनेट र भाग २ को बहस तयारीमा ७ मिनेट छुट्याउनुहोस्।',
          },
          {
            label: { en: '2. Signpost steps', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Announce each transition aloud so the examiners can track your structure smoothly without interrupting.',
            ne: 'प्रत्येक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् ताकि परीक्षकले सजिलै मूल्यांकन गर्न सकून्।',
          },
          {
            label: { en: '3. Nail both Q&As', ne: '३. दुवै प्रश्नोत्तर सम्हाल्नुहोस्' },
            en: 'Acknowledge the question warmly (“Das ist eine sehr praxisnahe Frage …”) and back your reply with a realistic workplace example.',
            ne: '“Das ist eine sehr praxisnahe Frage …” बाट सुरु गरेर कार्यस्थलको वास्तविक उदाहरणसहित जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten deutsche Unternehmen im Fachkräftemangel Englisch als gleichberechtigte Arbeitssprache einführen?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob deutsche Betriebe Englisch als gleichberechtigte Arbeitssprache einführen sollten.',
            cue: 'Meiner Überzeugung nach … / Ich sehe eine generelle Einführung eher skeptisch …',
          },
          {
            head: '2. Fachkräftegewinnung & Tempo (Pro)',
            prompt: 'Schnellere Besetzung offener Stellen · internationale Wettbewerbsfähigkeit · Fachkräfte können sofort produktiv mitarbeiten.',
            cue: 'Attraktivität im Ausland & schneller Einstieg',
          },
          {
            head: '3. Teamzusammenhalt & Alltag (Kontra)',
            prompt: 'Überforderung älterer oder nicht englischsprachiger Beschäftigter · geringerer Anreiz zum Deutschlernen · Risiken bei Kundenkontakt und Sicherheit.',
            cue: 'Teilhabe aller Beschäftigten & Integration',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Lösung.',
            cue: 'Wie wäre es mit einem abgestuften Modell …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Aber was ist mit den vielen älteren Kolleginnen und Kollegen in der Produktion oder Verwaltung, die seit der Schule kaum noch Englisch gesprochen haben? Die fühlen sich doch im eigenen Betrieb plötzlich abgehängt!',
            en: 'But what about all the older colleagues in production or administration who have barely spoken English since school? Wouldn’t they suddenly feel left behind in their own workplace?',
            ne: 'तर उत्पादन वा प्रशासनमा काम गर्ने धेरै पुराना सहकर्मीले स्कुलपछि अंग्रेजी नै बोलेका छैनन् नि! उनीहरू आफ्नै अफिसमा पछाडि परेको महसुस गर्दैनन् र?',
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Und noch ein Punkt: Wenn im Job dauerhaft alles auf Englisch läuft, fehlt internationalen Fachkräften doch die wichtigste Motivation, überhaupt Deutsch zu lernen – und außerhalb der Firma bleiben sie isoliert.',
            en: 'And another point: if everything at work permanently runs in English, international specialists lose their biggest motivation to learn German — and end up isolated outside the company.',
            ne: 'अनि अर्को कुरा: काममा सधैँ अंग्रेजी मात्र चले अन्तर्राष्ट्रिय कर्मचारीमा जर्मन सिक्ने जाँगर नै हराउँछ र अफिसबाहिर उनीहरू एक्लिन्छन् नि।',
          },
          {
            speaker: 'Prüferin (Frau Scholz)',
            gender: 'female',
            de: 'Wie ließe sich eine solche Sprachregelung denn in kleinen Handwerksbetrieben oder im Pflegebereich umsetzen, wo die Kundschaft und die Patientinnen überwiegend Deutsch erwarten?',
            en: 'How could such a language policy even work in small craft firms or healthcare, where customers and patients overwhelmingly expect German?',
            ne: 'ग्राहक र बिरामीले प्रायः जर्मन नै अपेक्षा गर्ने साना सीपमूलक व्यवसाय वा नर्सिङ क्षेत्रमा यस्तो भाषा नियम कसरी लागू गर्न सकिएला र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich befürworte es klar, dass deutsche Unternehmen in geeigneten Bereichen Englisch als gleichberechtigte Arbeitssprache einführen. Angesichts hunderttausender offener Stellen verlieren wir sonst hochqualifizierte Ingenieurinnen, IT-Kräfte und Forscher an Nachbarländer, nur weil sie noch kein perfektes C-eins-Deutsch sprechen.',
            marks: [
              ['Ich befürworte es klar, dass deutsche Unternehmen in geeigneten Bereichen Englisch als gleichberechtigte Arbeitssprache einführen', 'answer'],
              ['verlieren wir sonst hochqualifizierte Ingenieurinnen, IT-Kräfte und Forscher an Nachbarländer', 'clue'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Das Argument mit dem Fachkräftemangel leuchtet mir zwar ein, aber bei einer breiten Einführung sehe ich große Probleme für den Zusammenhalt im Team. Viele erfahrene Kolleginnen in der Produktion oder in der Verwaltung haben seit Jahrzehnten kein Englisch mehr gebraucht. Wenn Meetings plötzlich nur noch auf Englisch laufen, fühlen sich genau die Menschen ausgegrenzt, die den Betrieb seit Jahren tragen.',
            marks: [
              ['Das Argument mit dem Fachkräftemangel leuchtet mir zwar ein, aber', 'clue'],
              ['fühlen sich genau die Menschen ausgegrenzt, die den Betrieb seit Jahren tragen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du eine völlig berechtigte Sorge an – niemand darf im eigenen Unternehmen abgehängt werden. Deshalb meine ich auch nicht, dass jede kleine Bäckerei oder jede Krankenhausstation komplett auf Englisch wechseln sollte. In internationalen Projekt- und Entwicklungsteams ermöglicht Englisch als gleichberechtigte Sprache jedoch, dass Fachkräfte ab dem ersten Monat ihr volles Wissen einbringen, statt jahrelang in Warteschleifen zu sitzen.',
            marks: [
              ['Da sprichst du eine völlig berechtigte Sorge an', 'clue'],
              ['In internationalen Projekt- und Entwicklungsteams ermöglicht Englisch als gleichberechtigte Sprache jedoch, dass Fachkräfte ab dem ersten Monat ihr volles Wissen einbringen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'In reinen Entwicklungsteams mag das stimmen. Mich überzeugt aber noch ein zweiter Punkt nicht: Wenn am Arbeitsplatz dauerhaft alles auf Englisch geregelt wird, lernen viele Neuankömmlinge kaum Deutsch. Spätestens bei der Wohnungssuche, bei Behörden oder in der Schule der Kinder entsteht dann eine soziale Blase, aus der man schwer herauskommt.',
            marks: [
              ['Wenn am Arbeitsplatz dauerhaft alles auf Englisch geregelt wird, lernen viele Neuankömmlinge kaum Deutsch', 'clue'],
              ['entsteht dann eine soziale Blase', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dieser Einwand überzeugt mich wirklich, denn langfristige Integration braucht tatsächlich Deutsch. Wie wäre es mit folgendem Kompromiss: Jede Abteilung legt je nach Kundenkontakt selbst fest, wo Englisch als gleichberechtigte Arbeitssprache genutzt wird. Gleichzeitig gilt für internationale Neueinsteiger ein verbindliches Stufenmodell – in den ersten achtzehn Monaten dient Englisch als Brücke im Projekt, während der Betrieb vier bezahlte Stunden berufsbezogenes Deutsch pro Woche finanziert und die Teams regelmäßige Runden in klarem Deutsch üben.',
            marks: [
              ['Dieser Einwand überzeugt mich wirklich', 'clue'],
              ['Wie wäre es mit folgendem Kompromiss', 'clue'],
              ['Jede Abteilung legt je nach Kundenkontakt selbst fest, wo Englisch als gleichberechtigte Arbeitssprache genutzt wird', 'answer'],
              ['in den ersten achtzehn Monaten dient Englisch als Brücke im Projekt, während der Betrieb vier bezahlte Stunden berufsbezogenes Deutsch pro Woche finanziert', 'answer'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Diesen Mittelweg finde ich ausgesprochen überzeugend! So gewinnen Unternehmen rasch dringend benötigte Fachkräfte, überfordern aber keine deutschen Stammteams und fördern trotzdem nachhaltig das Deutschlernen. Darauf können wir uns sehr gern einigen.',
            marks: [
              ['Diesen Mittelweg finde ich ausgesprochen überzeugend', 'clue'],
              ['Darauf können wir uns sehr gern einigen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top Goethe B2 Interaction marks come from directly responding to your partner’s latest argument (“Da sprichst du eine völlig berechtigte Sorge an …”, “Dieser Einwand überzeugt mich wirklich …”) before countering and steering smoothly into a concrete compromise.',
          ne: 'साथीको भर्खरैको आपत्ति सीधै टिपेर (“Da sprichst du eine völlig berechtigte Sorge an …”, “Dieser Einwand überzeugt mich wirklich …”) जवाफ फर्काए र अन्त्यमा व्यावहारिक सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Map both sides', ne: '१. दुवै पक्षको खाका बनाउनुहोस्' },
            en: 'During prep, note 2 strong reasons for your stance, 2 likely objections from your partner, and 1 workable middle ground.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक बीचको उपाय टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Keep each turn to 30–40 seconds, validate your partner’s concern first, and then introduce your next point.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको चिन्ता बुझेको जनाउनुहोस् अनि आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Close with compromise', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, open with “Wie wäre es mit folgendem Kompromiss …” so both speakers finish with a clear shared solution.',
            ne: 'चौथो मिनेटतिर “Wie wäre es mit folgendem Kompromiss …” भनेर स्पष्ट साझा समाधानमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_19
