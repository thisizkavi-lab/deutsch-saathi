// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 24
// Theme: Familie, Rollenbilder & Generationen (Gleichberechtigte Elternzeit, Generation Z am Arbeitsplatz, Pflege über Distanz, Moderne Familienmodelle, Kita-Betreuungsordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_24 = {
  id: 'b2-24',
  level: 'b2',
  title: 'Übungssatz 24 · Familie, Rollenbilder & Generationen',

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
            prompt: 'Die städtische Familienberatungsstelle bietet Beratungsgespräche nur vormittags an.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Was muss man drei Tage vor einem Eltern-Workshop anmelden?',
            options: [
              { key: 'a', label: 'a', text: 'Die Ausleihe von Ratgebern aus der Mediathek.' },
              { key: 'b', label: 'b', text: 'Die kostenlose Kinderbetreuung im Spielzimmer.' },
              { key: 'c', label: 'c', text: 'Die Ermäßigung für den Parkschein im Hof.' },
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
                speaker: 'Miriam',
                gender: 'female',
                de: 'Schön, dass du wieder im Büro bist, Janek! Sechs Monate Elternzeit am Stück sieht man bei Männern in unserer Entwicklungsabteilung ja immer noch selten. Musstest du damals lange mit unserem Teamleiter verhandeln?',
                marks: [
                  ['Sechs Monate Elternzeit am Stück', 'clue'],
                  ['lange mit unserem Teamleiter verhandeln', 'trap'],
                ],
              },
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Eigentlich überhaupt nicht, Miriam. Unser Teamleiter war von Anfang an ausgesprochen hilfsbereit und hat sofort eine saubere Projektübergabe mit mir geplant. Eher genervt haben mich die lockeren Sprüche von zwei älteren Kollegen auf dem Flur, die meinten, ich würde mir ein halbes Jahr bezahlten Sonderurlaub gönnen.',
                marks: [
                  ['Unser Teamleiter war von Anfang an ausgesprochen hilfsbereit', 'answer'],
                  ['zwei älteren Kollegen auf dem Flur, die meinten, ich würde mir ein halbes Jahr bezahlten Sonderurlaub gönnen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Typisch! Und wenn du jetzt ehrlich zurückblickst: Was hat dich in dem halben Jahr zu Hause mit dem Kleinen am meisten überrascht?',
                marks: [
                  ['am meisten überrascht', 'clue'],
                ],
              },
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Auf die kurzen Nächte war ich längst eingestellt, und das niedrigere Einkommen während des Elterngeldes hatten meine Frau und ich vorab solide eingeplant. Wirklich unterschätzt habe ich aber diese ununterbrochene Planungsarbeit im Kopf: Kinderarzttermine, Impfungen, Einkaufslisten und Wäscheberge laufen gleichzeitig ohne echte Pause – abends war ich oft erschöpfter als nach zehn Stunden im Büro.',
                marks: [
                  ['Auf die kurzen Nächte war ich längst eingestellt', 'trap'],
                  ['das niedrigere Einkommen während des Elterngeldes hatten meine Frau und ich vorab solide eingeplant', 'trap'],
                  ['diese ununterbrochene Planungsarbeit im Kopf: Kinderarzttermine, Impfungen, Einkaufslisten und Wäscheberge laufen gleichzeitig ohne echte Pause', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Janeks Teamleiter versuchte zunächst, ihn von der sechsmonatigen Elternzeit abzubringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslung (Chef vs. Kollegen)',
                  en: 'Role-swap trap (boss vs. coworkers)',
                  ne: 'व्यक्ति झुक्किने जाल (बोस बनाम सहकर्मी)',
                },
                evidence: 'Unser Teamleiter war von Anfang an ausgesprochen hilfsbereit und hat sofort eine saubere Projektübergabe mit mir geplant.',
                explain: {
                  en: 'Only two older coworkers made annoying jokes in the hallway; Janek’s team lead supported his six-month leave right from the start.',
                  ne: 'हलमा दुई जना पुराना सहकर्मीले मात्र जिस्क्याएका थिए; Janek का टिम लिडर सुरुदेखि नै धेरै सहयोगी थिए।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was hat Janek während seiner sechs Monate zu Hause am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass das Elterngeld deutlich knapper ausfiel als erwartet.' },
                  { key: 'b', label: 'b', text: 'Dass er unter dem Schlafmangel viel stärker litt als gedacht.' },
                  { key: 'c', label: 'c', text: 'Dass das ständige Organisieren von Alltag und Terminen ohne Pause auslaugt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out factors trap',
                  ne: 'अस्वीकार गरिएका कारणको जाल',
                },
                evidence: 'Wirklich unterschätzt habe ich aber diese ununterbrochene Planungsarbeit im Kopf: Kinderarzttermine, Impfungen, Einkaufslisten und Wäscheberge laufen gleichzeitig ohne echte Pause',
                explain: {
                  en: 'Janek expected short nights and budgeted for lower income. What truly caught him off guard was the nonstop mental planning without real breaks.',
                  ne: 'कम निद्रा र घटेको तलबबारे उनी पहिले नै तयार थिए। उनलाई साँच्चै थकाएको चाहिँ विश्रामबिना चलिरहने दैनिक योजना र व्यवस्थापनको बोझले हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Nowak',
                gender: 'male',
                de: 'Guten Tag, ich rufe aus Frankfurt an und weiß gar nicht, ob ich bei Ihrem Pflegestützpunkt überhaupt richtig bin. Meine achtzigjährige Mutter lebt nämlich allein in Rostock, also über fünfhundert Kilometer entfernt, und braucht nach einem Sturz langsam mehr Hilfe im Haushalt.',
                marks: [
                  ['über fünfhundert Kilometer entfernt', 'clue'],
                ],
              },
              {
                speaker: 'Frau Bergmann',
                gender: 'female',
                de: 'Da sind Sie bei uns völlig richtig, Herr Nowak. Viele Angehörige glauben, man dürfe sich nur am Wohnort der Eltern beraten lassen. Tatsächlich beraten wir Sie hier an Ihrem eigenen Wohnort kostenfrei und vertraulich – auf Wunsch schalten wir Ihre Mutter beim nächsten Gespräch einfach per Videokonferenz dazu.',
                marks: [
                  ['man dürfe sich nur am Wohnort der Eltern beraten lassen', 'trap'],
                  ['beraten wir Sie hier an Ihrem eigenen Wohnort kostenfrei und vertraulich', 'answer'],
                ],
              },
              {
                speaker: 'Herr Nowak',
                gender: 'male',
                de: 'Das erleichtert mich enorm! Ich habe schon überlegt, sofort auf eigene Rechnung eine private Reinigungsfirma zu beauftragen oder im Betrieb auf Teilzeit zu reduzieren, damit ich jedes zweite Wochenende hochfahren kann.',
                marks: [
                  ['sofort auf eigene Rechnung eine private Reinigungsfirma zu beauftragen', 'trap'],
                  ['im Betrieb auf Teilzeit zu reduzieren', 'trap'],
                ],
              },
              {
                speaker: 'Frau Bergmann',
                gender: 'female',
                de: 'Warten Sie damit bitte noch einen Moment! Bevor Sie privat viel Geld ausgeben oder Ihre Arbeitszeit vorschnell kürzen, sollten Sie unbedingt zuerst bei der Krankenkasse Ihrer Mutter einen Antrag auf Feststellung eines Pflegegrades stellen. Schon ab Pflegegrad eins steht ihr ein monatlicher Entlastungsbetrag zu, über den anerkannte Hilfsdienste vor Ort abgerechnet werden können.',
                marks: [
                  ['Bevor Sie privat viel Geld ausgeben oder Ihre Arbeitszeit vorschnell kürzen', 'trap'],
                  ['unbedingt zuerst bei der Krankenkasse Ihrer Mutter einen Antrag auf Feststellung eines Pflegegrades stellen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Herr Nowak kann sich auch an seinem eigenen Wohnort kostenlos zur Pflege seiner weit entfernt lebenden Mutter beraten lassen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Irrtum-Richtigstellung',
                  en: 'Myth-correction check',
                  ne: 'भ्रम सच्याउने प्रश्न',
                },
                evidence: 'Tatsächlich beraten wir Sie hier an Ihrem eigenen Wohnort kostenfrei und vertraulich',
                explain: {
                  en: 'Frau Bergmann corrects the common assumption and confirms that he can get free, confidential advice right where he lives in Frankfurt.',
                  ne: 'Frau Bergmann ले आमाबुबा बस्ने सहरमै जानुपर्ने भ्रम काट्दै आफ्नै सहरमा नि:शुल्क र गोप्य परामर्श पाइने पक्का गर्छिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welchen ersten Schritt empfiehlt Frau Bergmann Herrn Nowak?',
                options: [
                  { key: 'a', label: 'a', text: 'Zunächst einen Antrag auf Feststellung eines Pflegegrades zu stellen.' },
                  { key: 'b', label: 'b', text: 'Sofort eine private Reinigungsfirma auf eigene Kosten zu buchen.' },
                  { key: 'c', label: 'c', text: 'Seine berufliche Arbeitszeit vorsorglich auf Teilzeit zu verringern.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Stopped-ideas trap',
                  ne: 'रोकिएका योजनाको जाल',
                },
                evidence: 'sollten Sie unbedingt zuerst bei der Krankenkasse Ihrer Mutter einen Antrag auf Feststellung eines Pflegegrades stellen.',
                explain: {
                  en: 'She tells him to pause paying privately or cutting his hours and apply for a formal care-level assessment first so insurance funds local support.',
                  ne: 'उनले निजी खर्च गर्न वा जागिरको समय घटाउन हतार नगरी पहिले आमाको स्वास्थ्य बिमामा Pflegegrad को निवेदन दिन सुझाउँछिन्।',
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
                de: 'In Freiburg wohnen seit zwei Jahren junge Familien, Alleinerziehende und Rentnerinnen gemeinsam in einem neuen Mehrgenerationen-Hof. Unser Reporter Simon Brandt hat nachgefragt, wie gut das Zusammenleben im Alltag tatsächlich klappt.',
                marks: [
                  ['neuen Mehrgenerationen-Hof', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als die ersten Familien einzogen, befürchteten viele Nachbarn ständigen Ärger über spielende Kinder im Innenhof. Erstaunlicherweise gab es in zwei Jahren kaum eine einzige Lärmbeschwerde – im Gegenteil, die älteren Mieter genießen das lebendige Treiben. Auch die Mieten blieben dank der Genossenschaft für Alleinerziehende bezahlbar.',
                marks: [
                  ['befürchteten viele Nachbarn ständigen Ärger über spielende Kinder', 'trap'],
                  ['gab es in zwei Jahren kaum eine einzige Lärmbeschwerde', 'answer'],
                  ['die Mieten blieben dank der Genossenschaft für Alleinerziehende bezahlbar', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Die größte reale Hürde tauchte an einer ganz anderen Stelle auf: Wer pflegt das gemeinsame Grün, repariert den Spielplatz und räumt im Winter den Hof? Weil immer dieselben fünf Personen einsprangen, entstand bald Frust. Inzwischen löst ein rotierender Aufgabenplan das Problem fair – und auch bei den beliebten Vorlesestunden der Seniorinnen herrschen klare, freiwillige Absprachen ohne Druck.',
                marks: [
                  ['Die größte reale Hürde', 'clue'],
                  ['Wer pflegt das gemeinsame Grün, repariert den Spielplatz und räumt im Winter den Hof', 'answer'],
                  ['beliebten Vorlesestunden der Seniorinnen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'In dem Freiburger Wohnprojekt kommt es häufig zu Beschwerden älterer Bewohner über Kinderlärm.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Befürchtung-vs.-Realität-Falle',
                  en: 'Initial-fear vs. reality trap',
                  ne: 'सुरुको डर र वास्तविकता बीचको जाल',
                },
                evidence: 'Erstaunlicherweise gab es in zwei Jahren kaum eine einzige Lärmbeschwerde – im Gegenteil, die älteren Mieter genießen das lebendige Treiben.',
                explain: {
                  en: 'Neighbors feared noise trouble at move-in, but in two years there was barely a single complaint—older residents actually enjoy the lively courtyard.',
                  ne: 'सुरुमा हल्लाखल्लाको डर मात्र थियो; दुई वर्षमा गुनासो नै आएन, बरु ज्येष्ठ बासिन्दाले रमाइलो वातावरण मन पराएका छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Worin bestand nach zwei Jahren die größte tatsächliche Herausforderung im Projekt?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Suche nach freiwilligen Seniorinnen für Vorlesestunden.' },
                  { key: 'b', label: 'b', text: 'In der gerechten Verteilung von Reparaturen und Hofpflege.' },
                  { key: 'c', label: 'c', text: 'In stark gestiegenen Mieten für alleinerziehende Eltern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Positiv-Detail-Falle',
                  en: 'Working-aspect distractor trap',
                  ne: 'राम्रो पक्षलाई समस्याजस्तो देखाउने जाल',
                },
                evidence: 'Die größte reale Hürde tauchte an einer ganz anderen Stelle auf: Wer pflegt das gemeinsame Grün, repariert den Spielplatz und räumt im Winter den Hof?',
                explain: {
                  en: 'Rents stayed affordable and reading hours are popular. The real conflict was that the same five people kept doing courtyard maintenance and repairs until they set up a rotating schedule.',
                  ne: 'भाडा सस्तो नै रह्यो र कथा सुनाउने सेसन पनि लोकप्रिय छ। मुख्य समस्या चाहिँ मर्मत र आँगन सफाइको काम बराबरी बाँडफाँड नहुनु थियो।',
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
                de: 'Sag mal, Lakshmi, deine jüngere Schwester hat doch gerade ihre erste volle Stelle nach dem Studium angefangen. Stimmt eigentlich das Klischee, dass die ganz Jungen heute am liebsten gar nicht mehr Vollzeit arbeiten wollen?',
                marks: [
                  ['gar nicht mehr Vollzeit arbeiten wollen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Überhaupt nicht, Philipp! Sie arbeitet hochmotiviert vierzig Stunden in der Woche und hat schon im dritten Monat selbstständig eine Kundenkampagne geleitet. Nur als ihr Chef kurzfristig unbezahlte Wochenendschichten verlangte, hat sie freundlich aber bestimmt abgelehnt – nach vierzig Stunden braucht sie eben klare Grenzen. Wie lief denn die Einarbeitung eurer neuen Auszubildenden?',
                marks: [
                  ['arbeitet hochmotiviert vierzig Stunden in der Woche', 'answer'],
                  ['als ihr Chef kurzfristig unbezahlte Wochenendschichten verlangte, hat sie freundlich aber bestimmt abgelehnt', 'answer'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Richtig gut! Unsere drei Neuen beherrschen die Lager-Software im Schlaf, und übertriebene Gehaltsforderungen habe ich kein einziges Mal gehört. Verblüfft hat mich allerdings, wie offen sie schon in der ersten Woche um kurze, ehrliche Rückmeldungen alle vierzehn Tage gebeten haben – statt wie wir früher ein ganzes Jahr aufs Jahresgespräch zu warten.',
                marks: [
                  ['beherrschen die Lager-Software im Schlaf', 'trap'],
                  ['übertriebene Gehaltsforderungen habe ich kein einziges Mal gehört', 'trap'],
                  ['wie offen sie schon in der ersten Woche um kurze, ehrliche Rückmeldungen alle vierzehn Tage gebeten haben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmis jüngere Schwester arbeitet engagiert in Vollzeit, lehnt aber unbezahlte Wochenendschichten ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Differenzierungs-Genauigkeit',
                  en: 'Nuanced-boundary accuracy',
                  ne: 'सन्तुलित सीमा चिन्ने प्रश्न',
                },
                evidence: 'Sie arbeitet hochmotiviert vierzig Stunden in der Woche ... Nur als ihr Chef kurzfristig unbezahlte Wochenendschichten verlangte, hat sie freundlich aber bestimmt abgelehnt',
                explain: {
                  en: 'Lakshmi confirms her sister works a motivated 40-hour full-time week, while firmly turning down unpaid weekend shifts.',
                  ne: 'Lakshmi ले बहिनीले हप्तामा ४० घण्टा लगनशील भएर काम गर्ने तर पारिश्रमिक नआउने शनिबार-आइतबारको सिफ्ट भने स्पष्ट अस्वीकार गरेको बताउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was hat Philipp bei den neuen Auszubildenden in seiner Firma besonders überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass sie ungewöhnlich hohe Einstiegsgehälter verlangten.' },
                  { key: 'b', label: 'b', text: 'Dass ihnen wichtige digitale Grundkenntnisse fehlten.' },
                  { key: 'c', label: 'c', text: 'Dass sie aktiv regelmäßiges Feedback in kurzen Abständen einforderten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Widerlegte-Klischees-Falle',
                  en: 'Debunked-stereotypes trap',
                  ne: 'गलत ठहरिएका धारणाको जाल',
                },
                evidence: 'Verblüfft hat mich allerdings, wie offen sie schon in der ersten Woche um kurze, ehrliche Rückmeldungen alle vierzehn Tage gebeten haben',
                explain: {
                  en: 'The trainees knew the software easily and never demanded inflated pay. What surprised Philipp was their proactive request for honest biweekly feedback.',
                  ne: 'नयाँ प्रशिक्षार्थीलाई सफ्टवेयर सजिलै आउँथ्यो र धेरै तलब पनि मागेनन्। Philipp लाई छक्क पारेको कुरा हरेक दुई हप्तामा स्पष्ट फिडब्याक माग्ने बानी थियो।',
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
                de: 'Zum Schluss ein Blick auf eine schöne Initiative für mehr Miteinander zwischen Jung und Alt: Der Verein „Wahl-Großeltern im Viertel“ vermittelt Seniorinnen und Senioren an junge Familien ohne Verwandte in der Nähe. Koordinatorin Petra Winkler erklärt, wie das funktioniert.',
                marks: [
                  ['Wahl-Großeltern im Viertel', 'clue'],
                ],
              },
              {
                speaker: 'Frau Winkler',
                gender: 'female',
                de: 'Oft zögern ältere Menschen, sich bei uns zu melden, weil sie denken, sie bräuchten eine pädagogische Ausbildung als Erzieherin oder Lehrer. Das ist ein Missverständnis: Entscheidend sind allein Lebenserfahrung, Geduld und ein erweitertes Führungszeugnis, das wir kostenfrei beantragen.',
                marks: [
                  ['weil sie denken, sie bräuchten eine pädagogische Ausbildung als Erzieherin oder Lehrer', 'trap'],
                  ['Entscheidend sind allein Lebenserfahrung, Geduld und ein erweitertes Führungszeugnis', 'answer'],
                ],
              },
              {
                speaker: 'Frau Winkler',
                gender: 'female',
                de: 'Während wir im ersten Projektjahr noch häufig für kurzfristige Notfälle in den Sommerferien oder bei Klassenarbeiten eingesprungen sind, setzen wir in diesem Jahr bewusst einen anderen Schwerpunkt: Wir vermitteln ausschließlich feste, wöchentliche Treffen – zum Beispiel jeden Mittwoch gemeinsam vom Kindergarten abholen oder zusammen backen –, damit über Monate hinweg echtes Vertrauen entsteht.',
                marks: [
                  ['im ersten Projektjahr noch häufig für kurzfristige Notfälle in den Sommerferien oder bei Klassenarbeiten', 'trap'],
                  ['vermitteln ausschließlich feste, wöchentliche Treffen – zum Beispiel jeden Mittwoch gemeinsam vom Kindergarten abholen oder zusammen backen –, damit über Monate hinweg echtes Vertrauen entsteht', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Als Wahl-Großeltern dürfen sich ausschließlich Menschen mit pädagogischer Ausbildung bewerben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Missverständnis-Falle',
                  en: 'Debunked-requirement trap',
                  ne: 'भ्रमपूर्ण सर्तको जाल',
                },
                evidence: 'Das ist ein Missverständnis: Entscheidend sind allein Lebenserfahrung, Geduld und ein erweitertes Führungszeugnis',
                explain: {
                  en: 'Frau Winkler explicitly calls the need for teaching or childcare qualifications a misunderstanding—life experience, patience, and a background check suffice.',
                  ne: 'शिक्षण तालिम चाहिन्छ भन्ने कुरा भ्रम मात्र हो भनेर Frau Winkler ले स्पष्ट पारेकी छन् — जीवनको अनुभव, धैर्य र प्रहरी रिपोर्ट नै पर्याप्त हुन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worauf legt die Initiative in diesem Jahr ihren Schwerpunkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf verlässliche, regelmäßige wöchentliche Treffen zum Beziehungsaufbau.' },
                  { key: 'b', label: 'b', text: 'Auf kurzfristige Notfallbetreuung während der Sommerferien.' },
                  { key: 'c', label: 'c', text: 'Auf gezielte Nachhilfe vor wichtigen Klassenarbeiten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorjahres-Wende-Falle',
                  en: 'Last-year shift trap',
                  ne: 'पोहोर र यसपालिको फरक जाल',
                },
                evidence: 'setzen wir in diesem Jahr bewusst einen anderen Schwerpunkt: Wir vermitteln ausschließlich feste, wöchentliche Treffen',
                explain: {
                  en: 'Holiday emergencies and school-test help were in the first project year. This year the focus is strictly regular weekly meetings to build lasting trust.',
                  ne: 'गर्मी बिदाको आपतकालीन हेरचाह र परीक्षाको मद्दत पहिलो वर्षको कुरा थियो। यसपालि विश्वास बढाउन नियमित साप्ताहिक भेटघाटमा मात्र ध्यान दिइएको छ।',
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
          'Sie hören im Radio ein Interview mit der Familiensoziologin Dr. Katja Sommerfeld über moderne Familienmodelle und Rollenbilder. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann leitet Dr. Katja Sommerfeld die bundesweite Langzeitstudie zu Familienformen?',
          options: [
            { key: 'a', label: 'a', text: 'Seit vier Jahren.' },
            { key: 'b', label: 'b', text: 'Seit acht Jahren.' },
            { key: 'c', label: 'c', text: 'Seit zwölf Jahren.' },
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
                de: 'Willkommen bei „Gesellschaft heute“. Mein Gast im Studio ist die Soziologin Doktor Katja Sommerfeld, die seit acht Jahren eine bundesweite Langzeitstudie zu modernen Familienformen leitet. Frau Doktor Sommerfeld, in Talkshows heißt es oft, die klassische Familie sterbe aus und junge Menschen scheuten jede feste Bindung. Stimmen Ihre Zahlen damit überein?',
                marks: [
                  ['seit acht Jahren', 'clue'],
                  ['junge Menschen scheuten jede feste Bindung', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sommerfeld',
                gender: 'female',
                de: 'Überhaupt nicht – das ist sogar das hartnäckigste Missverständnis in der gesamten Debatte. Unsere Befragungen zeigen eindeutig, dass sich über achtzig Prozent der jungen Erwachsenen nach wie vor verlässliche Partnerschaften und ein stabiles Familienleben wünschen. Verändert hat sich nicht der Wunsch nach Bindung, sondern die Vielfalt der Lebensformen: Patchworkfamilien, unverheiratete Elternpaare, Regenbogenfamilien und geteilte Haushalte prägen den Alltag heute genauso selbstverständlich wie die klassische Ehe.',
                marks: [
                  ['das hartnäckigste Missverständnis', 'clue'],
                  ['wünschen', 'clue'],
                  ['Verändert hat sich nicht der Wunsch nach Bindung, sondern die Vielfalt der Lebensformen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Viele junge Paare nehmen sich vor der Geburt des ersten Kindes fest vor, Beruf und Haushalt gerecht aufzuteilen. Warum kippt das Modell trotzdem bei so vielen schon im ersten Jahr zurück in alte Muster?',
                marks: [
                  ['zurück in alte Muster', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sommerfeld',
                gender: 'female',
                de: 'Die meisten Väter möchten heute tatsächlich präsent sein, und kaum eine junge Mutter plant von vornherein einen dauerhaften Karriereknick. Den Ausschlag geben selten ideologische Vorstellungen, sondern harte Rechenbeispiele am Küchentisch: Wenn ein Partner etwas besser verdient und das Steuersystem ungleiche Einkommen zusätzlich begünstigt, wirkt es kurzfristig schlicht sicherer, wenn die besser bezahlte Person voll weiterarbeitet und die andere ihre Stunden deutlich kürzt.',
                marks: [
                  ['Die meisten Väter möchten heute tatsächlich präsent sein', 'trap'],
                  ['selten ideologische Vorstellungen', 'trap'],
                  ['Wenn ein Partner etwas besser verdient und das Steuersystem ungleiche Einkommen zusätzlich begünstigt, wirkt es kurzfristig schlicht sicherer', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Ihrem neuen Forschungsbericht fällt immer wieder der englische Begriff „Mental Load“. Manche Hörerinnen und Hörer denken dabei an Überstunden oder körperliche Hausarbeit. Was meinen Sie damit genau?',
                marks: [
                  ['Überstunden oder körperliche Hausarbeit', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sommerfeld',
                gender: 'female',
                de: 'Es geht weder um stressige Büroprojekte noch allein ums Staubsaugen oder Kochen. Mit Mental Load beschreiben wir die unsichtbare Organisationsarbeit im Hintergrund: Wer behält im Kopf, wann die nächste Vorsorgeuntersuchung ansteht, welche Winterstiefel zu klein geworden sind, wann die Anmeldefrist für die Ferienbetreuung abläuft und welches Geschenk zum Kindergeburtstag mitgenommen wird? In rund drei Vierteln der untersuchten Haushalte bleibt diese stille Koordination auch dann überwiegend bei den Müttern, wenn die sichtbare Hausarbeit längst geteilt ist.',
                marks: [
                  ['weder um stressige Büroprojekte noch allein ums Staubsaugen oder Kochen', 'trap'],
                  ['beschreiben wir die unsichtbare Organisationsarbeit im Hintergrund: Wer behält im Kopf, wann die nächste Vorsorgeuntersuchung ansteht', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Schauen wir auf Familien nach einer Trennung. Immer mehr geschiedene Eltern wählen das sogenannte Wechselmodell, bei dem Kinder abwechselnd eine Woche bei jedem Elternteil leben. Überfordert dieses ständige Pendeln die Kinder nicht?',
                marks: [
                  ['Überfordert dieses ständige Pendeln die Kinder nicht', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sommerfeld',
                gender: 'female',
                de: 'Diese Sorge hören wir oft, aber unsere Langzeitdaten zeichnen ein deutlich differenzierteres Bild. Zwei Kinderzimmer in räumlicher Nähe zur Schule schaden weder den Schulnoten noch dem Zugehörigkeitsgefühl. Wirklich belastend für Kinder ist nicht der wöchentliche Wechsel zwischen zwei Wohnungen, sondern ein anhaltender, verbitterter Streit zwischen den Eltern. Wo Mutter und Vater respektvoll miteinander kommunizieren, kommen Kinder mit dem Wechselmodell erstaunlich gut zurecht.',
                marks: [
                  ['schaden weder den Schulnoten noch dem Zugehörigkeitsgefühl', 'trap'],
                  ['Wirklich belastend für Kinder ist nicht der wöchentliche Wechsel zwischen zwei Wohnungen, sondern ein anhaltender, verbitterter Streit zwischen den Eltern', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Besonders unter Druck stehen weiterhin alleinerziehende Mütter und Väter. Woran scheitert deren berufliches Weiterkommen am häufigsten – etwa an mangelnder Qualifikation?',
                marks: [
                  ['an mangelnder Qualifikation', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sommerfeld',
                gender: 'female',
                de: 'Ganz im Gegenteil, Alleinerziehende sind im Schnitt sehr gut ausgebildet und hoch motiviert zu arbeiten. Das größte strukturelle Hindernis im Alltag sind starre Schichtpläne, späte Pflichtbesprechungen und lange Pendelwege, die schlicht nicht zu den Öffnungszeiten von Kitas und Grundschulen passen. Wenn die Einrichtung punkt sechzehn Uhr schließt und niemand einspringen kann, bleibt selbst gut qualifizierten Fachkräften oft nur eine schlecht bezahlte Teilzeitstelle.',
                marks: [
                  ['im Schnitt sehr gut ausgebildet und hoch motiviert', 'trap'],
                  ['Das größte strukturelle Hindernis im Alltag sind starre Schichtpläne, späte Pflichtbesprechungen und lange Pendelwege, die schlicht nicht zu den Öffnungszeiten von Kitas und Grundschulen passen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss: Wenn Sie eine einzige wirksame Reform in der Arbeitswelt auswählen dürften, um echte Gleichberechtigung zu fördern – wofür würden Sie sich entscheiden?',
                marks: [
                  ['wirksame Reform in der Arbeitswelt', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sommerfeld',
                gender: 'female',
                de: 'Einmalige Geldprämien zur Geburt verpuffen schnell, und strenge staatliche Kontrollen in Betrieben stoßen meist nur auf Widerstand. Der stärkste Hebel aus meiner Sicht wäre es, Führungsaufgaben ganz selbstverständlich in geteilter Teilzeit zu ermöglichen und beiden Elternteilen direkt nach der Geburt mehrere bezahlte gemeinsame Wochen zu sichern. Erst wenn Karrieren nicht mehr an ständiger Anwesenheit gemessen werden, haben Familien echte Wahlfreiheit.',
                marks: [
                  ['Einmalige Geldprämien zur Geburt verpuffen schnell', 'trap'],
                  ['strenge staatliche Kontrollen in Betrieben stoßen meist nur auf Widerstand', 'trap'],
                  ['Führungsaufgaben ganz selbstverständlich in geteilter Teilzeit zu ermöglichen und beiden Elternteilen direkt nach der Geburt mehrere bezahlte gemeinsame Wochen zu sichern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was stellt Dr. Sommerfeld zu Beginn über junge Erwachsene klar?',
                options: [
                  { key: 'a', label: 'a', text: 'Immer mehr junge Menschen lehnen feste Beziehungen grundsätzlich ab.' },
                  { key: 'b', label: 'b', text: 'Der Wunsch nach verlässlicher Bindung bleibt hoch, zeigt sich aber in vielfältigeren Formen.' },
                  { key: 'c', label: 'c', text: 'Die klassische Ehe ist aus dem deutschen Alltag nahezu vollständig verschwunden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Talkshow-Klischee-Falle',
                  en: 'Debunked-cliché trap',
                  ne: 'खण्डन गरिएको धारणाको जाल',
                },
                evidence: 'Verändert hat sich nicht der Wunsch nach Bindung, sondern die Vielfalt der Lebensformen',
                explain: {
                  en: 'Over 80% of young adults still want stable, reliable partnerships; what changed is the wider variety of family shapes alongside traditional marriage.',
                  ne: '८० प्रतिशतभन्दा बढी युवाले अझै पनि भरपर्दो सम्बन्ध र परिवार चाहन्छन्; बदलिएको कुरा केवल परिवारको विविध स्वरूप हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Warum fallen viele junge Paare nach der Geburt des ersten Kindes in traditionelle Rollen zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil Einkommensunterschiede und steuerliche Anreize diese Aufteilung kurzfristig sicherer wirken lassen.' },
                  { key: 'b', label: 'b', text: 'Weil junge Väter im Alltag kaum Interesse an der Kinderbetreuung haben.' },
                  { key: 'c', label: 'c', text: 'Weil die meisten Mütter ihren Beruf von Anfang an dauerhaft aufgeben möchten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte-Motive-Falle',
                  en: 'Dismissed-motives trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Wenn ein Partner etwas besser verdient und das Steuersystem ungleiche Einkommen zusätzlich begünstigt, wirkt es kurzfristig schlicht sicherer',
                explain: {
                  en: 'She explicitly says fathers want to be involved and mothers don’t plan career setbacks; pay gaps and tax perks drive the short-term financial math.',
                  ne: 'बुबाहरू सहभागी हुन चाहन्छन् र आमाहरूले पनि करिअर छाड्न चाहँदैनन्; तर तलबको अन्तर र कर प्रणालीले असमान बाँडफाँडलाई तत्काल सुरक्षित देखाउँछ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was versteht die Forscherin unter dem Begriff „Mental Load“?',
                options: [
                  { key: 'a', label: 'a', text: 'Beruflichen Zeitdruck durch häufige unbezahlte Überstunden.' },
                  { key: 'b', label: 'b', text: 'Die körperlich anstrengende Reinigung von Wohnung und Garten.' },
                  { key: 'c', label: 'c', text: 'Die unsichtbare Planungs- und Koordinationsarbeit für den gesamten Familienalltag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Abgrenzung',
                  en: 'Neither-nor definition trap',
                  ne: '“weder … noch” परिभाषा जाल',
                },
                evidence: 'Mit Mental Load beschreiben wir die unsichtbare Organisationsarbeit im Hintergrund: Wer behält im Kopf, wann die nächste Vorsorgeuntersuchung ansteht',
                explain: {
                  en: 'She rules out office projects and physical chores (“weder … noch”) and defines Mental Load as invisible background planning like checkups, deadlines, and sizes.',
                  ne: 'उनले अफिसको काम र सरसफाइ दुवै अस्वीकार गर्दै स्वास्थ्य जाँच, म्याद र दैनिक सामानको अदृश्य योजना सम्झिरहने बोझलाई Mental Load भनेकी छन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Zu welchem Ergebnis kommt die Studie beim Wechselmodell nach einer Trennung?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Pendeln zwischen zwei Wohnungen verschlechtert fast immer die Schulnoten.' },
                  { key: 'b', label: 'b', text: 'Für die Kinder ist ein konfliktarmer Umgang der Eltern wichtiger als ein einziger Wohnort.' },
                  { key: 'c', label: 'c', text: 'Kinder verlieren durch zwei Kinderzimmer schnell ihr Zugehörigkeitsgefühl.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ursache-Verschiebung-Falle',
                  en: 'Real-cause shift trap',
                  ne: 'वास्तविक कारण चिन्ने जाल',
                },
                evidence: 'Wirklich belastend für Kinder ist nicht der wöchentliche Wechsel zwischen zwei Wohnungen, sondern ein anhaltender, verbitterter Streit zwischen den Eltern.',
                explain: {
                  en: 'Having two homes hurts neither grades nor belonging; what genuinely harms children is ongoing bitter conflict between the parents.',
                  ne: 'दुईवटा घर हुँदा पढाइ वा अपनत्वमा असर पर्दैन; बच्चालाई साँच्चै असर पार्ने कुरा आमाबाबु बीचको निरन्तरको झगडा हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was erschwert Alleinerziehenden laut Dr. Sommerfeld die berufliche Entwicklung am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Starre Arbeits- und Besprechungszeiten, die nicht zu Betreuungszeiten passen.' },
                  { key: 'b', label: 'b', text: 'Fehlende berufliche Abschlüsse und geringe Arbeitsmotivation.' },
                  { key: 'c', label: 'c', text: 'Ein gesetzliches Verbot von Teilzeitverträgen in vielen Branchen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-der-Annahme-Falle',
                  en: 'Opposite-assumption trap',
                  ne: 'उल्टो अनुमानको जाल',
                },
                evidence: 'Das größte strukturelle Hindernis im Alltag sind starre Schichtpläne, späte Pflichtbesprechungen und lange Pendelwege, die schlicht nicht zu den Öffnungszeiten von Kitas und Grundschulen passen.',
                explain: {
                  en: 'Single parents are well-qualified and motivated (“Ganz im Gegenteil”). Their main obstacle is rigid shifts and late meetings clashing with 4 p.m. daycare closures.',
                  ne: 'एकल अभिभावक दक्ष र मेहनती हुन्छन्। उनीहरूको मुख्य बाधा किटा र स्कुल बन्द हुने समयसँग नमिल्ने कडा सिफ्ट र ढिलो मिटिङ हो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche Maßnahme hält Dr. Sommerfeld für den stärksten Hebel für echte Gleichberechtigung?',
                options: [
                  { key: 'a', label: 'a', text: 'Hohe einmalige Geldprämien unmittelbar nach jeder Geburt.' },
                  { key: 'b', label: 'b', text: 'Regelmäßige staatliche Kontrollen in privaten Unternehmen.' },
                  { key: 'c', label: 'c', text: 'Teilzeit-Führungsmodelle und bezahlte gemeinsame Startwochen für beide Elternteile.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verworfene-Alternativen-Falle',
                  en: 'Rejected-policies trap',
                  ne: 'अस्वीकार गरिएका नीतिको जाल',
                },
                evidence: 'Führungsaufgaben ganz selbstverständlich in geteilter Teilzeit zu ermöglichen und beiden Elternteilen direkt nach der Geburt mehrere bezahlte gemeinsame Wochen zu sichern.',
                explain: {
                  en: 'She dismisses one-time cash bonuses and state inspections, advocating part-time leadership sharing plus paid joint weeks right after birth.',
                  ne: 'उनले एकमुष्ट नगद भत्ता र सरकारी छानबिन दुवै अस्वीकार गर्दै पार्ट-टाइम नेतृत्व र बच्चा जन्मेपछि दुवै अभिभावकलाई तलबी साझा हप्ता दिन सुझाउँछिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Generation Z am Arbeitsplatz – verwöhnt oder einfach realistisch?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: der Moderator Herr Albrecht (a), die Arbeitspsychologin Dr. Farida Mansour (b) oder der Handwerksmeister Ulrich Peters (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer stellt die Gäste und das Thema der Diskussionsrunde vor?',
          options: [
            { key: 'a', label: 'a', text: 'Moderator (Herr Albrecht)' },
            { key: 'b', label: 'b', text: 'Dr. Farida Mansour (Arbeitspsychologin)' },
            { key: 'c', label: 'c', text: 'Ulrich Peters (Handwerksmeister & Ausbildungsleiter)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderator (Herr Albrecht)',
                gender: 'male',
                de: 'Guten Abend zu unserer Talkrunde „Generationen im Betrieb“. Bei mir sitzen die Arbeitspsychologin Doktor Farida Mansour und der Elektromeister Ulrich Peters, der jedes Jahr acht Auszubildende betreut. Herr Peters, viele Betriebe klagen, junge Leute hätten schlicht keine Lust mehr anzupacken. Bestätigt sich das auf Ihren Baustellen?',
                marks: [
                  ['junge Leute hätten schlicht keine Lust mehr anzupacken', 'trap'],
                ],
              },
              {
                speaker: 'Ulrich Peters (Handwerksmeister)',
                gender: 'male',
                de: 'Mit diesem pauschalen Urteil kann ich gar nichts anfangen, Herr Albrecht. Wenn ich mir meine neunzehnjährigen Lehrlinge anschaue, dann packen die kräftig mit an und übernehmen erstaunlich früh Verantwortung – vorausgesetzt, man erklärt ihnen auf Augenhöhe, warum ein Arbeitsschritt wichtig ist, statt sie monatelang nur die Werkstatt fegen zu lassen.',
                marks: [
                  ['Mit diesem pauschalen Urteil kann ich gar nichts anfangen', 'clue'],
                  ['packen die kräftig mit an und übernehmen erstaunlich früh Verantwortung', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Farida Mansour (Arbeitspsychologin)',
                gender: 'female',
                de: 'Das deckt sich exakt mit unseren Erhebungen. Was ältere Vorgesetzte oft als fehlenden Ehrgeiz missverstehen, ist bei näherem Hinsehen eine sehr nüchterne Reaktion auf unsichere Zeiten. Diese Altersgruppe hat den Schulabschluss mitten in einer Pandemie erlebt, begleitet von hoher Inflation und Klimakrisen – da ist der starke Wunsch nach planbarer Sicherheit und psychischer Gesundheit keine Bequemlichkeit, sondern Selbstschutz.',
                marks: [
                  ['Schulabschluss mitten in einer Pandemie erlebt, begleitet von hoher Inflation und Klimakrisen', 'answer'],
                  ['Wunsch nach planbarer Sicherheit und psychischer Gesundheit keine Bequemlichkeit, sondern Selbstschutz', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Herr Albrecht)',
                gender: 'male',
                de: 'Da muss ich schmunzeln, denn ich denke sofort an meinen eigenen Berufseinstieg Ende der Neunzigerjahre in einer Zeitungsredaktion. Damals blieb ich fast jeden Abend bis einundzwanzig Uhr im Büro und habe unzählige unbezahlte Überstunden geschluckt, ohne jemals nachzufragen. Ehrlich gesagt finde ich es heute richtig gesund, dass junge Beschäftigte solche Zustände nicht mehr still hinnehmen.',
                marks: [
                  ['meinen eigenen Berufseinstieg Ende der Neunzigerjahre', 'clue'],
                  ['unzählige unbezahlte Überstunden geschluckt, ohne jemals nachzufragen', 'answer'],
                ],
              },
              {
                speaker: 'Ulrich Peters (Handwerksmeister)',
                gender: 'male',
                de: 'Genau deshalb haben wir in meinem Betrieb vor zwei Jahren mutig umgedacht. Seitdem bieten wir unseren Monteuren freiwillig eine Viertagewoche mit längeren Schichten von Montag bis Donnerstag an, sodass der Freitag komplett frei bleibt. Das Ergebnis hat mich selbst umgehauen: Unsere Krankmeldungen sind spürbar zurückgegangen, und auf jede freie Lehrstelle gehen plötzlich doppelt so viele Bewerbungen ein.',
                marks: [
                  ['bieten wir unseren Monteuren freiwillig eine Viertagewoche mit längeren Schichten von Montag bis Donnerstag an', 'answer'],
                  ['auf jede freie Lehrstelle gehen plötzlich doppelt so viele Bewerbungen ein', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Farida Mansour (Arbeitspsychologin)',
                gender: 'female',
                de: 'Solche konkreten Modelle bewundere ich sehr, Herr Peters. Gleichzeitig möchte ich aber vor einem großen Denkfehler in dieser ganzen Debatte warnen: Viele Unterschiede, die wir heute der Generation Z zuschreiben, hängen gar nicht am Geburtsjahr, sondern schlicht an der jeweiligen Lebensphase. Auch Zwanzigjährige in den Achtzigern suchten zunächst Freiheit und Sinn, bevor später Kredite, Kinder und Leitungsrollen andere Prioritäten setzten.',
                marks: [
                  ['Solche konkreten Modelle bewundere ich sehr', 'trap'],
                  ['hängen gar nicht am Geburtsjahr, sondern schlicht an der jeweiligen Lebensphase', 'answer'],
                ],
              },
              {
                speaker: 'Ulrich Peters (Handwerksmeister)',
                gender: 'male',
                de: 'Da ist sicher etwas Wahres dran – nur spüre ich im Alltag schon manchmal Spannungen, wenn meine langjährigen Altgesellen das Gefühl bekommen, jede neue Regelung werde bloß für die Jüngsten erfunden.',
                marks: [
                  ['manchmal Spannungen', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Herr Albrecht)',
                gender: 'male',
                de: 'Ein wichtiger Punkt! Ich habe vor einigen Wochen zwei Mittelstandsbetriebe besucht, die genau gegen dieses Gegeneinander gemischte Lerntandems gebildet haben: Erfahrene Fachleute geben dort ihr Wissen im direkten Kundenkontakt weiter, während die Berufseinsteiger im Gegenzug beim Aufbau digitaler Projekttools helfen. Wäre so ein gegenseitiges Lernen nicht ein viel besserer Weg als ständige Vorwürfe?',
                marks: [
                  ['gemischte Lerntandems gebildet haben: Erfahrene Fachleute geben dort ihr Wissen im direkten Kundenkontakt weiter, während die Berufseinsteiger im Gegenzug beim Aufbau digitaler Projekttools helfen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Farida Mansour (Arbeitspsychologin)',
                gender: 'female',
                de: 'Auf jeden Fall – sobald beide Seiten merken, dass ihre jeweilige Stärke ernst genommen wird, verschwinden die künstlichen Gräben zwischen Jung und Alt erstaunlich schnell.',
                marks: [
                  ['dass ihre jeweilige Stärke ernst genommen wird', 'clue'],
                ],
              },
              {
                speaker: 'Ulrich Peters (Handwerksmeister)',
                gender: 'male',
                de: 'Und genau diese Mischung aus Erfahrung und frischem Wind hält am Ende jeden Betrieb lebendig.',
                marks: [
                  ['Mischung aus Erfahrung und frischem Wind', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer widerspricht dem Vorurteil, dass junge Auszubildende grundsätzlich leistungsscheu seien?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Albrecht)' },
                  { key: 'b', label: 'b', text: 'Dr. Farida Mansour (Arbeitspsychologin)' },
                  { key: 'c', label: 'c', text: 'Ulrich Peters (Handwerksmeister & Ausbildungsleiter)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Expertenrolle-Falle',
                  en: 'Expected-expert swap trap',
                  ne: 'पेशा हेरेर अनुमान गर्ने जाल',
                },
                evidence: 'Mit diesem pauschalen Urteil kann ich gar nichts anfangen ... packen die kräftig mit an und übernehmen erstaunlich früh Verantwortung',
                explain: {
                  en: 'You might expect the older craftsman to complain, yet Ulrich Peters firmly rejects the stereotype and praises his 19-year-old apprentices.',
                  ne: 'पुराना प्रशिक्षकले गुनासो गर्लान् जस्तो लाग्न सक्छ, तर Ulrich Peters आफैँले यो पूर्वाग्रह काट्दै आफ्ना प्रशिक्षार्थी मेहनती भएको बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer erklärt das starke Sicherheitsbedürfnis junger Beschäftigter mit Krisenerfahrungen in ihrer Jugend?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Albrecht)' },
                  { key: 'b', label: 'b', text: 'Dr. Farida Mansour (Arbeitspsychologin)' },
                  { key: 'c', label: 'c', text: 'Ulrich Peters (Handwerksmeister & Ausbildungsleiter)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Begründungs-Zuordnung',
                  en: 'Cause-attribution match',
                  ne: 'कारण बताउने व्यक्ति पहिचान',
                },
                evidence: 'Diese Altersgruppe hat den Schulabschluss mitten in einer Pandemie erlebt, begleitet von hoher Inflation und Klimakrisen – da ist der starke Wunsch nach planbarer Sicherheit und psychischer Gesundheit keine Bequemlichkeit, sondern Selbstschutz.',
                explain: {
                  en: 'Dr. Farida Mansour connects Gen Z’s desire for stability and mental health to finishing school during the pandemic, inflation, and climate crises.',
                  ne: 'महामारी, महँगी र जलवायु संकटबीच हुर्केकाले सुरक्षा र मानसिक स्वास्थ्यको चाहना आत्मरक्षा हो भनेर Dr. Farida Mansour ले व्याख्या गर्छिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer berichtet aus eigener Vergangenheit von unbezahlten Überstunden, die damals niemand infrage stellte?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Albrecht)' },
                  { key: 'b', label: 'b', text: 'Dr. Farida Mansour (Arbeitspsychologin)' },
                  { key: 'c', label: 'c', text: 'Ulrich Peters (Handwerksmeister & Ausbildungsleiter)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Damals blieb ich fast jeden Abend bis einundzwanzig Uhr im Büro und habe unzählige unbezahlte Überstunden geschluckt, ohne jemals nachzufragen.',
                explain: {
                  en: 'Unexpectedly, the host (Herr Albrecht) recalls working until 9 p.m. unpaid in a late-1990s newsroom without ever questioning it.',
                  ne: 'कार्यक्रम प्रस्तोता Herr Albrecht आफैँले नब्बेको दशकमा पत्रिकामा काम गर्दा राति ९ बजेसम्म अतिरिक्त तलबबिनै काम गरेको अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer hat im eigenen Betrieb erfolgreich eine freiwillige Viertagewoche eingeführt?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Albrecht)' },
                  { key: 'b', label: 'b', text: 'Dr. Farida Mansour (Arbeitspsychologin)' },
                  { key: 'c', label: 'c', text: 'Ulrich Peters (Handwerksmeister & Ausbildungsleiter)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Lob-vs.-Urheber-Falle',
                  en: 'Praise vs. creator trap',
                  ne: 'तारिफ गर्ने र लागू गर्ने छुट्याउने जाल',
                },
                evidence: 'Seitdem bieten wir unseren Monteuren freiwillig eine Viertagewoche mit längeren Schichten von Montag bis Donnerstag an, sodass der Freitag komplett frei bleibt.',
                explain: {
                  en: 'Dr. Mansour praises the idea afterward, but Ulrich Peters is the business owner who actually introduced the four-day week for his technicians.',
                  ne: 'Dr. Mansour ले पछि तारिफ मात्र गर्छिन्; आफ्नो कम्पनीमा चार-दिने हप्ता लागू गर्ने मालिक Ulrich Peters हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer führt viele vermeintliche Generationsunterschiede eher auf die jeweilige Lebensphase als auf das Geburtsjahr zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Albrecht)' },
                  { key: 'b', label: 'b', text: 'Dr. Farida Mansour (Arbeitspsychologin)' },
                  { key: 'c', label: 'c', text: 'Ulrich Peters (Handwerksmeister & Ausbildungsleiter)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-These-Falle',
                  en: 'Agreement vs. thesis-holder trap',
                  ne: 'सहमति र मूल तर्क छुट्याउने जाल',
                },
                evidence: 'Viele Unterschiede, die wir heute der Generation Z zuschreiben, hängen gar nicht am Geburtsjahr, sondern schlicht an der jeweiligen Lebensphase.',
                explain: {
                  en: 'Ulrich Peters briefly nods to it, but Dr. Mansour is the one who warns that twenty-year-olds in every decade shared similar priorities before loans and kids.',
                  ne: 'जन्म वर्षभन्दा जीवनको चरणले प्राथमिकता बदल्छ भन्ने मुख्य वैज्ञानिक तर्क Dr. Mansour ले राखेकी हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer bringt gemischte Lerntandems aus älteren und jüngeren Beschäftigten als Lösung ins Gespräch?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Albrecht)' },
                  { key: 'b', label: 'b', text: 'Dr. Farida Mansour (Arbeitspsychologin)' },
                  { key: 'c', label: 'c', text: 'Ulrich Peters (Handwerksmeister & Ausbildungsleiter)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host proposal trap',
                  ne: 'अन्तिमतिर प्रस्तोताले राखेको प्रस्ताव जाल',
                },
                evidence: 'Ich habe vor einigen Wochen zwei Mittelstandsbetriebe besucht, die genau gegen dieses Gegeneinander gemischte Lerntandems gebildet haben',
                explain: {
                  en: 'Near the end of the debate, the host introduces cross-generational learning tandems he saw at two mid-sized companies.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Herr Albrecht आफैँले पुरानो र नयाँ पुस्ता बीचको लर्निङ ट्यान्डमको प्रस्ताव ल्याउँछन्।',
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
          'Sie hören einen Vortrag des Alterns- und Pflegeforschers Prof. Dr. Clemens Roth über Pflege über große räumliche Distanz. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Roth seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei einer Fortbildung für Krankenversicherungen.' },
            { key: 'b', label: 'b', text: 'Auf einem Kongress für Familien- und Alternsforschung.' },
            { key: 'c', label: 'c', text: 'Bei einem Informationsabend einer Seniorenresidenz.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu diesem Kongress für Familien- und Alternsforschung. Wenn in der Öffentlichkeit über alt gewordene Eltern und weit entfernt lebende Kinder gesprochen wird, schwingt oft ein stiller Vorwurf mit: Die heutige Generation kümmere sich angeblich weniger als früher. Diesen Eindruck möchte ich gleich zu Beginn korrigieren.',
                marks: [
                  ['Kongress für Familien- und Alternsforschung', 'clue'],
                  ['Die heutige Generation kümmere sich angeblich weniger als früher', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Unsere Daten belegen das genaue Gegenteil: Die familiäre Hilfsbereitschaft ist in den letzten dreißig Jahren kaum gesunken. Was sich jedoch grundlegend verändert hat, ist die berufliche Mobilität. Weil junge Fachkräfte für Ausbildung und Arbeit immer häufiger in andere Städte oder sogar ins Ausland ziehen, trennen heute oft mehrere hundert Kilometer die Generationen.',
                marks: [
                  ['Die familiäre Hilfsbereitschaft ist in den letzten dreißig Jahren kaum gesunken', 'answer'],
                  ['Was sich jedoch grundlegend verändert hat, ist die berufliche Mobilität', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Für diese sogenannten Distance Caregiver entsteht eine ganz eigene Belastung. Zwar schlagen regelmäßige Bahnfahrten und Benzin durchaus ins Budget, und tägliche Telefonate sind heute technisch kinderleicht. Am stärksten zermürbt die Betroffenen jedoch etwas Unsichtbares: das quälende Schuldgefühl, nie genug vor Ort zu sein, gepaart mit einer dauerhaften inneren Alarmbereitschaft vor dem nächsten plötzlichen Sturz oder Krankenhausanruf.',
                marks: [
                  ['schlagen regelmäßige Bahnfahrten und Benzin durchaus ins Budget', 'trap'],
                  ['tägliche Telefonate sind heute technisch kinderleicht', 'trap'],
                  ['das quälende Schuldgefühl, nie genug vor Ort zu sein, gepaart mit einer dauerhaften inneren Alarmbereitschaft vor dem nächsten plötzlichen Sturz', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Erschwerend kommt hinzu, dass auch die älteren Eltern selbst das Thema oft jahrelang vor sich herschieben. Dahinter steckt selten Misstrauen gegenüber örtlichen Ärztinnen oder der Wunsch nach einem raschen Umzug ins Pflegeheim. Vielmehr fürchten viele Senioren den Verlust ihrer gewohnten Selbstständigkeit und möchten ihre ohnehin beruflich stark eingespannten Kinder um keinen Preis belasten.',
                marks: [
                  ['selten Misstrauen gegenüber örtlichen Ärztinnen oder der Wunsch nach einem raschen Umzug ins Pflegeheim', 'trap'],
                  ['fürchten viele Senioren den Verlust ihrer gewohnten Selbstständigkeit und möchten ihre ohnehin beruflich stark eingespannten Kinder um keinen Preis belasten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Ein bemerkenswertes Defizit zeigte zudem unsere Befragung berufstätiger Angehöriger im Jahr 2024. Während die meisten größeren Arbeitgeber heute selbstverständlich Konzepte für junge Eltern anbieten, verfügt nicht einmal jeder fünfte Betrieb über klare Regelungen für Mitarbeitende mit pflegebedürftigen Eltern. Die Folge: Viele Betroffene verschweigen ihre schwierige Lage im Büro aus Angst, bei wichtigen Projekten übergangen zu werden.',
                marks: [
                  ['Konzepte für junge Eltern anbieten', 'trap'],
                  ['verfügt nicht einmal jeder fünfte Betrieb über klare Regelungen für Mitarbeitende mit pflegebedürftigen Eltern. Die Folge: Viele Betroffene verschweigen ihre schwierige Lage im Büro', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Häufig werde ich gefragt, ob digitale Hilfsmittel – etwa automatische Tablettenspender, Bewegungssensoren oder regelmäßige Videogespräche – die Entfernung überbrücken können. Hier plädiere ich für Realismus: Technik kann niemals menschliche Wärme oder praktische Pflege ersetzen. Kombiniert mit einer verlässlichen Vertrauensperson vor Ort schenken solche Werkzeuge aber spürbare Sicherheit und schlagen früh Alarm, wenn gewohnte Abläufe stocken.',
                marks: [
                  ['Technik kann niemals menschliche Wärme oder praktische Pflege ersetzen', 'answer'],
                  ['Kombiniert mit einer verlässlichen Vertrauensperson vor Ort schenken solche Werkzeuge aber spürbare Sicherheit', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Ein besonders empfindlicher Punkt in vielen Familien ist die Aufgabenverteilung unter Geschwistern. Fast automatisch übernimmt das Kind, das räumlich am nächsten wohnt, sämtliche Arztfahrten und Einkäufe, während weiter entfernte Geschwister glauben, es laufe schon alles rund. Ohne offene Absprachen wächst schnell stille Verbitterung – dabei könnten entfernte Geschwister wunderbar die gesamte Bürokratie, Versicherungsfragen und finanzielle Organisation schultern.',
                marks: [
                  ['übernimmt das Kind, das räumlich am nächsten wohnt, sämtliche Arztfahrten und Einkäufe', 'answer'],
                  ['Ohne offene Absprachen wächst schnell stille Verbitterung', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Mein wichtigster praktischer Rat an Familien lautet daher: Warten Sie nicht auf die erste akute Krise! Nutzen Sie einen ruhigen Feiertagsbesuch, um gemeinsam eine gut sortierte Notfallmappe anzulegen – mit aktuellen Medikamentenplänen, wichtigen Arztnummern, rechtsgültigen Vorsorgevollmachten und den Kontaktdaten verlässlicher Nachbarn im Haus.',
                marks: [
                  ['Warten Sie nicht auf die erste akute Krise', 'clue'],
                  ['gemeinsam eine gut sortierte Notfallmappe anzulegen – mit aktuellen Medikamentenplänen, wichtigen Arztnummern, rechtsgültigen Vorsorgevollmachten und den Kontaktdaten verlässlicher Nachbarn', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Roth',
                gender: 'male',
                de: 'Lassen Sie mich zusammenfassen: Pflege über hunderte Kilometer lässt sich dauerhaft nicht durch erschöpfenden privaten Heldenmut allein bewältigen. Sie gelingt nur dann würdevoll für alle Generationen, wenn frühzeitige Familienplanung, aufgeschlossene Arbeitgeber und lebendige lokale Unterstützungsnetze Hand in Hand greifen. Vielen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['nicht durch erschöpfenden privaten Heldenmut allein bewältigen', 'trap'],
                  ['wenn frühzeitige Familienplanung, aufgeschlossene Arbeitgeber und lebendige lokale Unterstützungsnetze Hand in Hand greifen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Prof. Dr. Roth zu Beginn über das familiäre Engagement richtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Hilfsbereitschaft ist kaum gesunken; vor allem berufliche Mobilität trennt Generationen räumlich.' },
                  { key: 'b', label: 'b', text: 'Erwachsene Kinder kümmern sich heute deutlich seltener um ihre Eltern als vor dreißig Jahren.' },
                  { key: 'c', label: 'c', text: 'Die meisten Familien leben in Deutschland inzwischen wieder dauerhaft unter einem Dach.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorwurf-Korrektur-Falle',
                  en: 'Myth-correction check',
                  ne: 'गलत आरोप सच्याउने प्रश्न',
                },
                evidence: 'Die familiäre Hilfsbereitschaft ist in den letzten dreißig Jahren kaum gesunken. Was sich jedoch grundlegend verändert hat, ist die berufliche Mobilität.',
                explain: {
                  en: 'He refutes the accusation that younger generations care less; willingness to help barely dropped, while job mobility pulls families apart geographically.',
                  ne: 'नयाँ पुस्ताले वास्ता गर्दैन भन्ने आरोप गलत हो; सहयोग गर्ने भावना घटेको छैन, तर जागिर र पढाइका लागि टाढा जानुपर्ने बाध्यता बढेको छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Was belastet Angehörige bei der Pflege aus der Ferne laut dem Referenten am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die technischen Schwierigkeiten bei täglichen Telefonaten.' },
                  { key: 'b', label: 'b', text: 'Ausschließlich die hohen Ausgaben für Bahntickets und Benzin.' },
                  { key: 'c', label: 'c', text: 'Anhaltende Schuldgefühle und ständige Anspannung vor plötzlichen Notfällen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwar-aber-Gewichtung',
                  en: 'Concession-priority trap',
                  ne: '“zwar … jedoch” मुख्य कारण जाल',
                },
                evidence: 'das quälende Schuldgefühl, nie genug vor Ort zu sein, gepaart mit einer dauerhaften inneren Alarmbereitschaft vor dem nächsten plötzlichen Sturz',
                explain: {
                  en: 'Travel costs matter and calls are easy, but the heaviest toll is constant guilt over not being there plus permanent readiness for sudden emergencies.',
                  ne: 'यात्रा खर्च त पर्छ नै, तर सबैभन्दा बढी थकाउने कुरा साथमा नहुँदाको अपराधबोध र अचानक के होला भन्ने निरन्तरको तनाव हो।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Warum zögern viele ältere Eltern selbst, offen über ihren Hilfebedarf zu sprechen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sie den Ärztinnen an ihrem Wohnort grundsätzlich misstrauen.' },
                  { key: 'b', label: 'b', text: 'Weil sie den Verlust ihrer Selbstständigkeit fürchten und ihre Kinder nicht belasten wollen.' },
                  { key: 'c', label: 'c', text: 'Weil sie ohnehin möglichst früh in ein Pflegeheim umziehen möchten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-reasons trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Vielmehr fürchten viele Senioren den Verlust ihrer gewohnten Selbstständigkeit und möchten ihre ohnehin beruflich stark eingespannten Kinder um keinen Preis belasten.',
                explain: {
                  en: 'Distrust of doctors and wanting a care home are explicitly ruled out (“selten”); older parents fear losing independence and burdening busy children.',
                  ne: 'डाक्टरप्रति अविश्वास वा वृद्धाश्रम जाने रहर कारण होइन; आफू परनिर्भर भइन्छ र व्यस्त छोराछोरीलाई दुःख हुन्छ भन्ने डरले उनीहरू चुप बस्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was ergab die Befragung von 2024 über die Rolle von Arbeitgebern?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur wenige Betriebe haben klare Pflege-Angebote, weshalb Beschäftigte ihre Lage oft verheimlichen.' },
                  { key: 'b', label: 'b', text: 'Fast alle größeren Unternehmen bieten umfangreiche Programme für die Elternpflege an.' },
                  { key: 'c', label: 'c', text: 'Arbeitgeber fördern pflegende Angehörige deutlich besser als junge Eltern.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gruppen-Verwechslung (Kinder vs. Eltern)',
                  en: 'Group-swap trap (childcare vs. eldercare)',
                  ne: 'समूह झुक्किने जाल (बच्चा बनाम वृद्ध अभिभावक)',
                },
                evidence: 'verfügt nicht einmal jeder fünfte Betrieb über klare Regelungen für Mitarbeitende mit pflegebedürftigen Eltern. Die Folge: Viele Betroffene verschweigen ihre schwierige Lage im Büro',
                explain: {
                  en: 'Most firms support young parents, not eldercare—fewer than one in five have clear rules for caring for aging parents, so employees keep quiet at work.',
                  ne: 'धेरै कम्पनीमा साना बच्चाका अभिभावकका लागि मात्र सुविधा छ; पाँचमध्ये एक कम्पनीमा पनि वृद्ध आमाबाबुको हेरचाहबारे नियम नहुँदा कर्मचारीले कुरा लुकाउँछन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wie bewertet Prof. Dr. Roth digitale Hilfsmittel wie Sensoren oder Tablettenspender?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie können den persönlichen Kontakt und Pflegekräfte nahezu vollständig ersetzen.' },
                  { key: 'b', label: 'b', text: 'Sie sind für ältere Menschen grundsätzlich zu kompliziert und nutzlos.' },
                  { key: 'c', label: 'c', text: 'Sie ersetzen keine menschliche Nähe, bieten aber mit lokalen Kontakten hilfreiche Sicherheit.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Realismus-Balance-Falle',
                  en: 'Balanced-assessment check',
                  ne: 'सन्तुलित मूल्यांकन जाँच',
                },
                evidence: 'Technik kann niemals menschliche Wärme oder praktische Pflege ersetzen. Kombiniert mit einer verlässlichen Vertrauensperson vor Ort schenken solche Werkzeuge aber spürbare Sicherheit',
                explain: {
                  en: 'He calls for realism: technology never replaces human warmth, yet paired with a trusted local person it adds valuable safety and early alerts.',
                  ne: 'प्रविधिले मानवीय माया र हेरचाहको ठाउँ लिन सक्दैन, तर स्थानीय विश्वसनीय व्यक्तिको साथमा प्रयोग गर्दा सुरक्षा र समयमै जानकारी दिन्छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welches Problem entsteht häufig bei der Aufgabenverteilung zwischen Geschwistern?',
                options: [
                  { key: 'a', label: 'a', text: 'Weit entfernt lebende Geschwister weigern sich grundsätzlich, bürokratische Dinge zu regeln.' },
                  { key: 'b', label: 'b', text: 'Das näher wohnende Kind trägt fast die gesamte Alltagslast, weil klare Absprachen fehlen.' },
                  { key: 'c', label: 'c', text: 'Eltern verbieten ihren Kindern meistens, Versicherungsfragen gemeinsam zu klären.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Möglichkeit-vs.-Problem-Falle',
                  en: 'Problem vs. suggested-solution trap',
                  ne: 'समस्या र उपाय छुट्याउने जाल',
                },
                evidence: 'Fast automatisch übernimmt das Kind, das räumlich am nächsten wohnt, sämtliche Arztfahrten und Einkäufe ... Ohne offene Absprachen wächst schnell stille Verbitterung',
                explain: {
                  en: 'By default, the closest sibling absorbs all rides and errands while distant siblings assume everything runs smoothly, breeding resentment without clear division.',
                  ne: 'नजिक बस्ने छोरा वा छोरीमाथि सबै दैनिक भार पर्छ र स्पष्ट सल्लाह नहुँदा भित्रभित्रै मनमुटाव बढ्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche konkrete Maßnahme empfiehlt der Forscher Familien noch vor einer akuten Krise?',
                options: [
                  { key: 'a', label: 'a', text: 'In ruhiger Zeit gemeinsam eine Notfallmappe mit Vollmachten und wichtigen Kontakten erstellen.' },
                  { key: 'b', label: 'b', text: 'Alle Medikamente vorsorglich über eine zentrale Online-Apotheke bestellen.' },
                  { key: 'c', label: 'c', text: 'Die Wohnung der Eltern sofort verkaufen und einen Umzug planen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Plausible-invention trap',
                  ne: 'पाठमै नभएको अनुमानको जाल',
                },
                evidence: 'gemeinsam eine gut sortierte Notfallmappe anzulegen – mit aktuellen Medikamentenplänen, wichtigen Arztnummern, rechtsgültigen Vorsorgevollmachten und den Kontaktdaten verlässlicher Nachbarn',
                explain: {
                  en: 'He advises using a calm holiday visit to put together an emergency folder with medication lists, doctors, powers of attorney, and trusted neighbors.',
                  ne: 'संकट आउनुअघि नै शान्त समयमा औषधिको सूची, डाक्टरको नम्बर, अख्तियारीपत्र र छिमेकीको सम्पर्क भएको आपतकालीन फाइल बनाउन उनको सल्लाह छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches zentrale Fazit zieht Prof. Dr. Roth zur Pflege über große Entfernungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Pflege über große Distanz verlangt vor allem noch größeren privaten Einsatz einzelner Kinder.' },
                  { key: 'b', label: 'b', text: 'Junge Fachkräfte sollten künftig grundsätzlich am Wohnort ihrer Eltern bleiben.' },
                  { key: 'c', label: 'c', text: 'Gute Pflege aus der Ferne gelingt nur im Zusammenspiel von Familie, Betrieben und lokalen Netzen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneintes-Ideal-Falle',
                  en: 'Rejected-heroism trap',
                  ne: 'अस्वीकार गरिएको तर्कको जाल',
                },
                evidence: 'Sie gelingt nur dann würdevoll für alle Generationen, wenn frühzeitige Familienplanung, aufgeschlossene Arbeitgeber und lebendige lokale Unterstützungsnetze Hand in Hand greifen.',
                explain: {
                  en: 'He explicitly rejects relying on exhausting private heroism alone; dignified distance care needs early family talks, supportive employers, and local networks working together.',
                  ne: 'एक्लैको त्यागले मात्र यो सम्भव हुँदैन; पूर्वतयारी, सहयोगी रोजगारदाता र स्थानीय सहयोग सञ्जाल मिलेर मात्र टाढाबाट सम्मानजनक हेरचाह सम्भव हुन्छ।',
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
          'Sie lesen in einem Familien- und Berufsblog vier Beiträge zum Thema „Sollten Mütter und Väter die Elternzeit konsequent halbe-halbe teilen?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person arbeitet in einem mittelständischen Technikunternehmen?',
          options: [
            { key: 'a', label: 'a', text: 'Maren' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Stefan' },
            { key: 'd', label: 'd', text: 'Nermin' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Gleichberechtigte Elternzeit in Beruf und Familie',
            cards: [
              {
                key: 'a',
                title: 'Maren (34, Teamleiterin in einer Werbeagentur)',
                meta: 'Familienblog · vor 2 Stunden',
                de: 'Mein Partner und ich haben die vierzehn Monate Elterngeld konsequent sieben zu sieben geteilt, und ich würde es jederzeit wieder genauso machen. Der größte Gewinn für uns war, dass unser Sohn von Anfang an beide Eltern als gleichwertige Bezugspersonen erlebt hat – mein Mann geht genauso souverän zu Kinderarztterminen und beruhigt den Kleinen nachts wie ich. Was mich allerdings bis heute ärgert: Selbst in einer jungen, modernen Agentur musste sich mein Partner wegen seiner sieben Monate deutlich öfter vor Vorgesetzten rechtfertigen als ich. Eine echte Gleichverteilung gelingt eben nur dann reibungslos, wenn beide Arbeitgeber frühzeitig eine klare Vertretung einplanen.',
                marks: [
                  ['unser Sohn von Anfang an beide Eltern als gleichwertige Bezugspersonen erlebt hat – mein Mann geht genauso souverän zu Kinderarztterminen', 'answer'],
                  ['musste sich mein Partner wegen seiner sieben Monate deutlich öfter vor Vorgesetzten rechtfertigen als ich', 'answer'],
                  ['wenn beide Arbeitgeber frühzeitig eine klare Vertretung einplanen', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (31, Pflegefachkraft in einem Klinikum)',
                meta: 'Familienblog · gestern',
                de: 'In meiner Heimat Nepal wachsen Kinder ganz selbstverständlich im Kreis einer Großfamilie auf, in der Großeltern, Tanten und Nachbarn im Alltag mit anpacken. Hier in Deutschland ohne nahe Verwandte fühlte sich das erste Babyjahr für uns deutlich intensiver an. Statt dass einer von uns ein ganzes Jahr komplett aus dem Beruf ausstieg, haben mein Mann und ich uns bewusst für das Modell ElterngeldPlus entschieden: Wir arbeiteten beide parallel fünfundzwanzig Stunden pro Woche und teilten uns die Betreuungstage. Gerade im Schichtdienst half mir das enorm, den Anschluss im Team zu behalten – auch dank der digitalen Dienstplan-App unserer Klinik, über die Eltern kurzfristig Schichten tauschen können.',
                marks: [
                  ['In meiner Heimat Nepal wachsen Kinder ganz selbstverständlich im Kreis einer Großfamilie auf, in der Großeltern, Tanten und Nachbarn im Alltag mit anpacken', 'answer'],
                  ['Statt dass einer von uns ein ganzes Jahr komplett aus dem Beruf ausstieg, haben mein Mann und ich uns bewusst für das Modell ElterngeldPlus entschieden: Wir arbeiteten beide parallel fünfundzwanzig Stunden pro Woche', 'answer'],
                  ['dank der digitalen Dienstplan-App unserer Klinik', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Stefan (38, Ingenieur in einem mittelständischen Maschinenbaubetrieb)',
                meta: 'Familienblog · vor 3 Tagen',
                de: 'Bei unserer ersten Tochter habe ich mich damals bloß getraut, die klassischen zwei Partnermonate zu nehmen – im Rückblick bereue ich sehr, wie viele erste Schritte und kleine Alltagsmomente ich dadurch verpasst habe. Beim zweiten Kind bin ich deshalb fünf Monate zu Hause geblieben. Überraschenderweise hatte meine Auszeit sogar einen positiven Nebeneffekt fürs Unternehmen: Weil mein Wissen plötzlich nicht mehr nur in meinem Kopf stecken durfte, hat unser Team endlich alle Abläufe sauber dokumentiert. Dennoch sehe ich die Sorgen kleinerer Handwerks- und Industriebetriebe realistisch: Ohne einfache staatliche Zuschüsse für befristete Vertretungen geraten kleine Firmen bei längeren Ausfällen schnell an ihre Grenzen.',
                marks: [
                  ['im Rückblick bereue ich sehr, wie viele erste Schritte und kleine Alltagsmomente ich dadurch verpasst habe', 'answer'],
                  ['Weil mein Wissen plötzlich nicht mehr nur in meinem Kopf stecken durfte, hat unser Team endlich alle Abläufe sauber dokumentiert', 'answer'],
                  ['Ohne einfache staatliche Zuschüsse für befristete Vertretungen geraten kleine Firmen bei längeren Ausfällen schnell an ihre Grenzen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Nermin (41, selbstständige Grafikdesignerin & zweifache Mutter)',
                meta: 'Familienblog · vor 5 Tagen',
                de: 'So sehr ich mir partnerschaftliche Familien wünsche, halte ich von einer starren gesetzlichen Fünfzig-zu-fünfzig-Pflicht wenig. Wer wie ich ein kleines eigenes Designstudio führt, kann nicht einfach sechs Monate komplett abtauchen, ohne jahrelang aufgebaute Stammkunden dauerhaft zu verlieren. Bei unserem zweiten Kind hat mein festangestellter Mann neun Monate Elternzeit übernommen, während ich bereits nach drei Monaten wieder in Teilzeit vom Homeoffice aus Projekte bearbeitet habe. Unser Beispiel zeigt, dass faire Partnerschaft ganz unterschiedlich aussehen kann – wichtiger als starre Quoten wären gerechtere Berechnungsregeln beim Elterngeld für Selbstständige.',
                marks: [
                  ['halte ich von einer starren gesetzlichen Fünfzig-zu-fünfzig-Pflicht wenig. Wer wie ich ein kleines eigenes Designstudio führt, kann nicht einfach sechs Monate komplett abtauchen, ohne jahrelang aufgebaute Stammkunden dauerhaft zu verlieren', 'answer'],
                  ['hat mein festangestellter Mann neun Monate Elternzeit übernommen, während ich bereits nach drei Monaten wieder in Teilzeit vom Homeoffice aus Projekte bearbeitet habe. Unser Beispiel zeigt, dass faire Partnerschaft ganz unterschiedlich aussehen kann', 'answer'],
                  ['gerechtere Berechnungsregeln beim Elterngeld für Selbstständige', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer lehnt starre gesetzliche Quoten ab, weil Selbstständige bei längeren Pausen ihre Kundschaft verlieren können?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Firmen-vs.-Selbstständige-Falle',
              en: 'Small-firm vs. freelancer trap',
              ne: 'साना कम्पनी र स्वतन्त्र व्यवसायी छुट्याउने जाल',
            },
            evidence: 'halte ich von einer starren gesetzlichen Fünfzig-zu-fünfzig-Pflicht wenig. Wer wie ich ein kleines eigenes Designstudio führt, kann nicht einfach sechs Monate komplett abtauchen, ohne jahrelang aufgebaute Stammkunden dauerhaft zu verlieren.',
            explain: {
              en: 'Stefan talks about small employers, whereas Nermin runs her own design studio and warns that rigid 50/50 quotas risk losing loyal clients.',
              ne: 'Stefan ले साना कम्पनीको कुरा गर्छन्, तर आफ्नै डिजाइन स्टुडियो चलाउने Nermin ले कडा कोटाले स्थायी ग्राहक गुम्न सक्ने तर्क गर्छिन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer bedauert im Rückblick, beim ersten Kind zu wenig Zeit zu Hause verbracht zu haben?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Erstkind-Stichwort-Falle',
              en: 'First-child keyword trap',
              ne: 'पहिलो बच्चा शब्दमा झुक्किने जाल',
            },
            evidence: 'Bei unserer ersten Tochter habe ich mich damals bloß getraut, die klassischen zwei Partnermonate zu nehmen – im Rückblick bereue ich sehr, wie viele erste Schritte und kleine Alltagsmomente ich dadurch verpasst habe.',
            explain: {
              en: 'Stefan openly regrets only taking two partner months with his first daughter and missing so many everyday milestones.',
              ne: 'पहिलो छोरीको बेला जम्मा दुई महिना मात्र बिदा लिएर धेरै सुरुवाती पल गुमाएकोमा पछुतो मान्ने Stefan हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer kritisiert, dass Männer eine längere Elternzeit im Berufsleben noch immer stärker rechtfertigen müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sprecher-Rollen-Falle (Frau berichtet über Mann)',
              en: 'Partner-experience attribution trap',
              ne: 'आफ्नै पार्टनरको अनुभव सुनाउने जाल',
            },
            evidence: 'Selbst in einer jungen, modernen Agentur musste sich mein Partner wegen seiner sieben Monate deutlich öfter vor Vorgesetzten rechtfertigen als ich.',
            explain: {
              en: 'Even though the criticism concerns men at work, it is Maren who reports that her male partner had to justify his seven months far more often than she did.',
              ne: 'पुरुषले बढी सफाइ दिनुपर्ने गुनासो भए पनि यो अनुभव आफ्नो श्रीमान्को सन्दर्भमा Maren ले लेखेकी हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer entschied sich bewusst dafür, parallel in Teilzeit weiterzuarbeiten, statt ein ganzes Jahr komplett auszusetzen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Teilzeit-Verwechslung (b vs. d)',
              en: 'Part-time overlap trap (b vs. d)',
              ne: 'पार्ट-टाइम शब्द दोहोरिने जाल (b बनाम d)',
            },
            evidence: 'Statt dass einer von uns ein ganzes Jahr komplett aus dem Beruf ausstieg, haben mein Mann und ich uns bewusst für das Modell ElterngeldPlus entschieden: Wir arbeiteten beide parallel fünfundzwanzig Stunden pro Woche',
            explain: {
              en: 'Nermin returned part-time while her husband took nine full months off; Lakshmi and her husband both worked 25 hours in parallel via ElterngeldPlus.',
              ne: 'Nermin का श्रीमान्ले पूरै ९ महिना बिदा लिए; दुवै जनाले एकैचोटि हप्तामा २५ घण्टा पार्ट-टाइम काम गर्ने ElterngeldPlus मोडल रोज्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer beobachtete, dass die eigene Abwesenheit die Arbeitsabläufe im Team sogar verbessert hat?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Team-Stichwort-Falle',
              en: 'Team-keyword overlap trap',
              ne: '“Team” शब्दमा झुक्किने जाल',
            },
            evidence: 'Überraschenderweise hatte meine Auszeit sogar einen positiven Nebeneffekt fürs Unternehmen: Weil mein Wissen plötzlich nicht mehr nur in meinem Kopf stecken durfte, hat unser Team endlich alle Abläufe sauber dokumentiert.',
            explain: {
              en: 'Stefan describes how his five-month leave forced his engineering team to document all workflows properly instead of relying on knowledge in one person’s head.',
              ne: 'आफ्नो पाँच महिनाको बिदाले गर्दा टिमले बल्ल सबै कामको प्रक्रिया व्यवस्थित ढंगले लेख्न थालेको सकारात्मक असर Stefan ले बताएका छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer zeigt am eigenen Beispiel, dass eine faire Aufteilung nicht zwingend genau fünfzig zu fünfzig sein muss?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Gleichverteilung-Gegensatz',
              en: '50/50 contrast check',
              ne: '५०/५० तुलना जाँच',
            },
            evidence: 'hat mein festangestellter Mann neun Monate Elternzeit übernommen, während ich bereits nach drei Monaten wieder in Teilzeit vom Homeoffice aus Projekte bearbeitet habe. Unser Beispiel zeigt, dass faire Partnerschaft ganz unterschiedlich aussehen kann',
            explain: {
              en: 'Maren split 7+7 evenly, whereas Nermin’s husband took 9 months and she resumed part-time after 3—showing fair partnerships need not be mathematically 50/50.',
              ne: 'Maren ले ठ्याक्कै ७–७ महिना बाँडिन्, तर श्रीमान्ले ९ महिना लिएर आफू ३ महिनामै काममा फर्केको उदाहरण दिँदै बराबरीको अर्थ सधैँ ५०–५० नै हुनुपर्दैन भन्ने Nermin हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer vergleicht die Kinderbetreuung in Deutschland mit der Unterstützung durch Großfamilien im Herkunftsland?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kulturvergleich-Erkennung',
              en: 'Cross-cultural comparison match',
              ne: 'सांस्कृतिक तुलना पहिचान',
            },
            evidence: 'In meiner Heimat Nepal wachsen Kinder ganz selbstverständlich im Kreis einer Großfamilie auf, in der Großeltern, Tanten und Nachbarn im Alltag mit anpacken. Hier in Deutschland ohne nahe Verwandte fühlte sich das erste Babyjahr für uns deutlich intensiver an.',
            explain: {
              en: 'Lakshmi contrasts growing up in Nepal surrounded by grandparents, aunts, and neighbors with raising a baby in Germany without relatives nearby.',
              ne: 'नेपालमा हजुरबुबा-हजुरआमा र आफन्तको साथमा बच्चा हुर्कने चलनलाई जर्मनीको एक्लो अनुभवसँग तुलना गर्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer hebt hervor, dass die geteilte Auszeit die eigenständige Beziehung des Partners zum Kind spürbar gestärkt hat?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Beziehungsgewinn-Zuordnung',
              en: 'Bonding-benefit attribution',
              ne: 'सम्बन्ध बलियो भएको फाइदा चिन्ने प्रश्न',
            },
            evidence: 'Der größte Gewinn für uns war, dass unser Sohn von Anfang an beide Eltern als gleichwertige Bezugspersonen erlebt hat – mein Mann geht genauso souverän zu Kinderarztterminen und beruhigt den Kleinen nachts wie ich.',
            explain: {
              en: 'Maren calls it their biggest win that her son sees both parents as equal caregivers and her husband handles pediatrician visits and nights confidently.',
              ne: 'छोराले दुवैलाई बराबर अभिभावक मानेको र श्रीमान्ले डाक्टरकहाँ लैजानेदेखि राति फकाउनेसम्म सहजै सम्हाल्ने गरेको मुख्य फाइदा Maren ले बताएकी छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer fordert finanzielle Unterstützung für kleinere Betriebe, um Vertretungen während der Elternzeit zu bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Nermin' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vertretung-Stichwort-Falle (a vs. c)',
              en: 'Replacement-keyword trap (a vs. c)',
              ne: '“Vertretung” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Ohne einfache staatliche Zuschüsse für befristete Vertretungen geraten kleine Firmen bei längeren Ausfällen schnell an ihre Grenzen.',
            explain: {
              en: 'Maren only urges employers to plan handovers early; Stefan specifically calls for simple state subsidies so small firms can fund temporary replacements.',
              ne: 'Maren ले समयमै सट्टा योजना बनाउन मात्र भन्छिन्; साना कम्पनीलाई अस्थायी कर्मचारी राख्न सरकारी अनुदान चाहिन्छ भन्ने माग Stefan को हो।',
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
          'Sie lesen in einer Zeitschrift einen Artikel über erwachsene Kinder, die ihre Eltern über große räumliche Distanz pflegen. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Für Millionen Berufstätige gehört es heute zum Alltag, weit entfernt vom eigenen Elternhaus zu leben.“ → führt direkt zum Thema Mobilität hin',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Zwischen zwei Welten: Wie erwachsene Kinder ihre Eltern aus der Ferne pflegen',
            subhead: 'Immer mehr Berufstätige leben hunderte Kilometer entfernt von ihren alternden Eltern – wie lokale Netze, klare Absprachen und flexible Betriebe Entlastung schaffen',
            paragraphs: [
              {
                de: 'Für Millionen Berufstätige gehört es heute zum Alltag, weit entfernt vom eigenen Elternhaus zu leben. Solange Mutter und Vater rüstig sind, funktioniert der Kontakt über wöchentliche Videoanrufe und gemeinsame Feiertage weitgehend mühelos. [10] Spätestens dann merken viele Töchter und Söhne, wie schwer sich ein Vollzeitjob mit regelmäßigen Fahrten quer durch das Land vereinbaren lässt.',
                marks: [
                  ['über wöchentliche Videoanrufe und gemeinsame Feiertage weitgehend mühelos', 'clue'],
                  ['Spätestens dann merken viele Töchter und Söhne', 'answer'],
                ],
              },
              {
                de: 'Wer in derselben Straße wohnt, kann nach Feierabend rasch Medikamente vorbeibringen oder beim Einkauf helfen. Pflegende aus der Ferne hingegen verbringen freie Wochenenden im Zug, telefonieren in der Mittagspause mit Arztpraxen und fahren sonntagabends erschöpft wieder ab. [11] Genau diese emotionale Dauerbelastung übersehen Außenstehende häufig, weil die sichtbare Arbeit meist hinter verschlossenen Türen oder am Telefon stattfindet.',
                marks: [
                  ['fahren sonntagabends erschöpft wieder ab', 'clue'],
                  ['Genau diese emotionale Dauerbelastung übersehen Außenstehende häufig', 'answer'],
                ],
              },
              {
                de: 'Zusätzliche Spannungen entstehen oft innerhalb der eigenen Familie, insbesondere zwischen mehreren Geschwistern. Häufig übernimmt fast wie selbstverständlich die Schwester oder der Bruder vor Ort sämtliche Besorgungen, während weiter entfernt lebende Angehörige bloß zu Geburtstagen vorbeischauen. [12] Dabei lässt sich die Verantwortung durchaus fair teilen, etwa indem entfernte Familienmitglieder systematisch Behördenbriefe, Versicherungsanträge und laufende Abrechnungen übernehmen.',
                marks: [
                  ['während weiter entfernt lebende Angehörige bloß zu Geburtstagen vorbeischauen', 'clue'],
                  ['Dabei lässt sich die Verantwortung durchaus fair teilen', 'answer'],
                ],
              },
              {
                de: 'Fachleute raten deshalb davon ab, jede Lücke durch immer häufigere Blitzbesuche am Wochenende schließen zu wollen. Weit nachhaltiger ist es, rechtzeitig ein verlässliches Unterstützungsnetz direkt am Wohnort der Eltern aufzubauen. [13] Wer solche stabilen Kontakte frühzeitig knüpft, muss im akuten Notfall nicht panisch aus vierhundert Kilometern Entfernung improvisieren.',
                marks: [
                  ['ein verlässliches Unterstützungsnetz direkt am Wohnort der Eltern aufzubauen', 'clue'],
                  ['Wer solche stabilen Kontakte frühzeitig knüpft', 'answer'],
                ],
              },
              {
                de: 'Auch in der Arbeitswelt wächst allmählich das Bewusstsein für dieses demografische Thema, denn immer mehr erfahrene Fachkräfte betreuen neben dem Beruf betagte Angehörige. [14] Solche flexiblen Regelungen kosten Unternehmen langfristig meist deutlich weniger als der Verlust eingearbeiteter Mitarbeiterinnen, die aus purer Erschöpfung kündigen.',
                marks: [
                  ['immer mehr erfahrene Fachkräfte betreuen neben dem Beruf betagte Angehörige', 'clue'],
                  ['Solche flexiblen Regelungen kosten Unternehmen langfristig meist deutlich weniger', 'answer'],
                ],
              },
              {
                de: 'Nicht zuletzt entscheidet die Offenheit zwischen den Generationen darüber, wie würdevoll der Übergang gelingt. Viele Eltern schweigen lange aus Stolz, während ihre Kinder sich scheuen, das heikle Thema Alter anzusprechen. [15] So verwandelt sich die räumliche Entfernung zwar nicht in unmittelbare Nähe, verliert aber zumindest einen großen Teil ihres Schreckens.',
                marks: [
                  ['während ihre Kinder sich scheuen, das heikle Thema Alter anzusprechen', 'clue'],
                  ['verliert aber zumindest einen großen Teil ihres Schreckens', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Dazu gehören ambulante Pflegedienste, kommunale Besuchskreise und mindestens eine vertraute Nachbarin mit Ersatzschlüssel.',
              },
              {
                key: 'b',
                de: 'Zurück bleibt fast immer das quälende Gefühl, weder den Eltern noch dem eigenen Alltag wirklich gerecht zu werden.',
              },
              {
                key: 'c',
                de: 'Noch im neunzehnten Jahrhundert lebten auf ländlichen Bauernhöfen häufig vier Generationen dauerhaft unter einem einzigen Dach.',
              },
              {
                key: 'd',
                de: 'Wer Wünsche zu Wohnform, Vollmachten und Hilfsangeboten in gesunden Zeiten offen bespricht, erspart allen Beteiligten spätere Krisen.',
              },
              {
                key: 'e',
                de: 'Doch nach einem plötzlichen Sturz oder einer schweren Diagnose kippt diese entspannte Routine oft binnen weniger Tage in einen organisatorischen Kraftakt.',
              },
              {
                key: 'f',
                de: 'Fortschrittliche Arbeitgeber gewähren deshalb kurzfristige bezahlte Pflegetage oder erlauben zeitweises mobiles Arbeiten direkt vom Haus der Eltern aus.',
              },
              {
                key: 'g',
                de: 'Zugleich diskutieren zahlreiche medizinische Fakultäten über strengere Zulassungstests für angehende Ärztinnen und Ärzte.',
              },
              {
                key: 'h',
                de: 'Fehlen verbindliche Absprachen, stauen sich unausgesprochene Erwartungen schnell zu schmerzhaften Konflikten auf.',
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
              de: 'Wendepunkt-Brücke („Doch … → Spätestens dann“)',
              en: 'Turning-point cohesion check',
              ne: 'अवस्था पल्टिने वाक्य-जडान जाँच',
            },
            evidence: 'weitgehend mühelos. [10] Spätestens dann merken viele Töchter und Söhne, wie schwer sich ein Vollzeitjob mit regelmäßigen Fahrten quer durch das Land vereinbaren lässt.',
            explain: {
              en: 'Sentence e (“Doch nach einem plötzlichen Sturz …”) flips the calm routine into a sudden crisis, directly unlocking “Spätestens dann” in the next sentence.',
              ne: 'वाक्य e ले सहज अवस्था अचानक लड्दा वा बिरामी पर्दा संकटमा बदलिने मोड ल्याउँछ, जुन लगत्तैको “Spätestens dann” सँग ठ्याक्कै मिल्छ।',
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
              de: 'Referenz-Anker („diese emotionale Dauerbelastung“)',
              en: 'Pronoun-anchor check',
              ne: 'सर्वनाम-सन्दर्भ जाँच',
            },
            evidence: 'fahren sonntagabends erschöpft wieder ab. [11] Genau diese emotionale Dauerbelastung übersehen Außenstehende häufig',
            explain: {
              en: 'Sentence b introduces the nagging feeling of failing both parents and daily life (“das quälende Gefühl …”), which is picked up by “Genau diese emotionale Dauerbelastung”.',
              ne: 'वाक्य b ले न अभिभावकलाई न आफ्नै जीवनलाई न्याय गर्न सकेको पीडादायी अनुभूति थप्छ, जसलाई लगत्तैको “diese emotionale Dauerbelastung” ले समाउँछ।',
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
              de: 'Konflikt-zu-Lösung-Brücke („Konflikten → Dabei“)',
              en: 'Conflict-to-solution bridge',
              ne: 'द्वन्द्वबाट समाधान जोड्ने पुल',
            },
            evidence: 'während weiter entfernt lebende Angehörige bloß zu Geburtstagen vorbeischauen. [12] Dabei lässt sich die Verantwortung durchaus fair teilen',
            explain: {
              en: 'Sentence h shows how unspoken expectations among siblings turn into painful conflicts, setting up the constructive contrast “Dabei lässt sich die Verantwortung durchaus fair teilen”.',
              ne: 'वाक्य h ले स्पष्ट सल्लाह नहुँदा दाजुभाइ-दिदीबहिनी बीच द्वन्द्व बढ्ने बताउँछ, जसको उत्तर लगत्तैको “Dabei …” वाक्यले दिन्छ।',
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
              de: 'Aufzählungs-Referenz („Dazu gehören → solche stabilen Kontakte“)',
              en: 'Reference-list chain check',
              ne: 'उदाहरण सूची जडान जाँच',
            },
            evidence: 'ein verlässliches Unterstützungsnetz direkt am Wohnort der Eltern aufzubauen. [13] Wer solche stabilen Kontakte frühzeitig knüpft',
            explain: {
              en: 'Sentence a (“Dazu gehören …”) specifies what the local support network consists of—nursing services, visiting groups, and a trusted neighbor—leading directly into “solche stabilen Kontakte”.',
              ne: 'वाक्य a को “Dazu gehören” ले स्थानीय सहयोग सञ्जालमा के-के पर्छन् (नर्सिङ सेवा, छिमेकी) खुलाउँछ, जुन लगत्तैको “solche stabilen Kontakte” सँग जोडिन्छ।',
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
              de: 'Rückbezug („Solche flexiblen Regelungen“)',
              en: 'Forward-reference lock',
              ne: 'अगाडिको सन्दर्भ जोड्ने जाँच',
            },
            evidence: 'betreuen neben dem Beruf betagte Angehörige. [14] Solche flexiblen Regelungen kosten Unternehmen langfristig meist deutlich weniger',
            explain: {
              en: 'Sentence f names concrete employer measures (paid care days and remote work from parents’ home), which “Solche flexiblen Regelungen” refers straight back to.',
              ne: 'वाक्य f ले तलबी केयर-बिदा र अभिभावकको घरबाट रिमोट काम गर्ने सुविधा बताउँछ, जसलाई लगत्तैको “Solche flexiblen Regelungen” ले जनाउँछ।',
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
              en: 'Off-topic distractor check',
              ne: 'अप्रासंगिक वाक्य (c र g) हटाउने जाँच',
            },
            evidence: 'während ihre Kinder sich scheuen, das heikle Thema Alter anzusprechen. [15] So verwandelt sich die räumliche Entfernung zwar nicht in unmittelbare Nähe',
            explain: {
              en: 'Sentence d explains how open talks about wishes and powers of attorney during healthy times prevent crises, bridging smoothly into the conclusion “So …”. Sentences c (19th-century farms) and g (medical school entry tests) do not fit.',
              ne: 'वाक्य d ले स्वस्थ छँदै इच्छा र अख्तियारीबारे खुलेर कुरा गर्दा पछि संकट टर्ने बताउँदै निष्कर्ष जोड्छ। वाक्य c र g प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Konflikt rund um die Generation Z am Arbeitsplatz. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Verwöhnt oder vernünftig? Was der Streit um die Generation Z am Arbeitsplatz wirklich verrät',
            subhead: 'Zwischen dem Ruf nach planbarer Freizeit, dem Fachkräftemangel und bewährter Berufserfahrung prallen in vielen Betrieben unterschiedliche Vorstellungen von guter Arbeit aufeinander',
            paragraphs: [
              {
                de: 'Kaum ein Stichwort erhitzt in Personalabteilungen und Wirtschaftsrunden derzeit so schnell die Gemüter wie die sogenannte Generation Z – also jene jungen Erwachsenen, die zwischen 1995 und 2010 geboren wurden. Dass ihre Erwartungen plötzlich so laut diskutiert werden, liegt allerdings weder daran, dass junge Absolventen ihre Ausbildungen massenhaft abbrechen, noch an einer plötzlichen Ablehnung von Erwerbsarbeit. Entscheidend ist eine stille demografische Wende: Weil Millionen Angehörige der geburtenstarken Jahrgänge in Rente gehen, finden Berufseinsteiger erstmals seit Jahrzehnten einen Arbeitsmarkt vor, auf dem sie selbst Bedingungen verhandeln können.',
                marks: [
                  ['weder daran, dass junge Absolventen ihre Ausbildungen massenhaft abbrechen, noch an einer plötzlichen Ablehnung von Erwerbsarbeit', 'trap'],
                  ['Weil Millionen Angehörige der geburtenstarken Jahrgänge in Rente gehen, finden Berufseinsteiger erstmals seit Jahrzehnten einen Arbeitsmarkt vor, auf dem sie selbst Bedingungen verhandeln können', 'answer'],
                ],
              },
              {
                de: 'Auch der Arbeitsmarktforscher Dr. Tobias Wendt rät dazu, populäre Schlagworte von harten Fakten zu trennen. Seine Auswertungen zeigen, dass die durchschnittliche Wochenarbeitszeit vollzeitbeschäftigter Berufseinsteiger gegenüber früheren Jahrgängen kaum gesunken ist. Verändert habe sich vielmehr die Bereitschaft, ständige Erreichbarkeit am Wochenende oder unbezahlte Überstunden stillschweigend als Beweis für Loyalität anzuerkennen. Wer pünktlich Feierabend mache, liefere tagsüber oft keineswegs schlechtere Ergebnisse ab.',
                marks: [
                  ['durchschnittliche Wochenarbeitszeit vollzeitbeschäftigter Berufseinsteiger gegenüber früheren Jahrgängen kaum gesunken ist', 'answer'],
                  ['ständige Erreichbarkeit am Wochenende oder unbezahlte Überstunden stillschweigend als Beweis für Loyalität anzuerkennen', 'answer'],
                ],
              },
              {
                de: 'Wie praxisnah sich solche Spannungen entschärfen lassen, erlebte kürzlich ein mittelständischer Maschinenbauer bei Stuttgart. Statt die reguläre Achtunddreißig-Stunden-Woche zu kürzen oder ungewöhnlich hohe Einstiegsprämien zu zahlen, führte das Unternehmen für alle Neulinge strukturierte Einarbeitungspläne, monatliche Rückmeldungsgespräche und feste Ansprechpersonen ein. Binnen zwei Jahren halbierte sich die Zahl der Kündigungen während der Probezeit und der ersten beiden Berufsjahre nahezu.',
                marks: [
                  ['Statt die reguläre Achtunddreißig-Stunden-Woche zu kürzen oder ungewöhnlich hohe Einstiegsprämien zu zahlen', 'trap'],
                  ['strukturierte Einarbeitungspläne, monatliche Rückmeldungsgespräche und feste Ansprechpersonen', 'clue'],
                  ['halbierte sich die Zahl der Kündigungen während der Probezeit und der ersten beiden Berufsjahre nahezu', 'answer'],
                ],
              },
              {
                de: 'Trotz solcher Erfolge wäre es zu kurz gedacht, ausschließlich die Wünsche der Jüngsten in den Blick zu nehmen. In vertraulichen Mitarbeiterbefragungen äußern viele erfahrene Beschäftigte über fünfzig spürbare Ernüchterung. Ihr Unmut richtet sich meist gar nicht gegen flexible Homeoffice-Tage an sich, sondern gegen das Gefühl mangelnder Wertschätzung: Wenn die Geschäftsleitung jedes neue Anliegen der Einsteiger feiert, während jahrzehntelange Verlässlichkeit der Stammbelegschaft als selbstverständlich hingenommen wird, leidet der Zusammenhalt im gesamten Team.',
                marks: [
                  ['meist gar nicht gegen flexible Homeoffice-Tage an sich', 'trap'],
                  ['gegen das Gefühl mangelnder Wertschätzung: Wenn die Geschäftsleitung jedes neue Anliegen der Einsteiger feiert, während jahrzehntelange Verlässlichkeit der Stammbelegschaft als selbstverständlich hingenommen wird', 'answer'],
                ],
              },
              {
                de: 'Einen vielversprechenden Ausweg erprobt seit anderthalb Jahren ein großes Krankenhaus in Hannover mit seinem Modell der „Generationen-Tandems“. Dabei arbeiten frisch examinierte Pflegekräfte sechs Monate lang im festen Zweierteam mit erfahrenen Kolleginnen zusammen. Keine Seite übernimmt die alleinige Lehrerrolle: Während die Neulinge digitale Dokumentationssysteme und moderne Softwaretricks einbringen, profitieren sie im Gegenzug von der ruhigen Routine der Älteren in hektischen Notfällen.',
                marks: [
                  ['Keine Seite übernimmt die alleinige Lehrerrolle', 'clue'],
                  ['Während die Neulinge digitale Dokumentationssysteme und moderne Softwaretricks einbringen, profitieren sie im Gegenzug von der ruhigen Routine der Älteren in hektischen Notfällen', 'answer'],
                ],
              },
              {
                de: 'Am Ende entlarvt der Blick in erfolgreiche Betriebe die ganze Debatte über „faule Junge“ und „sture Alte“ als unfruchtbare Vereinfachung. Wo Geschäftsleitungen Generationen gegeneinander ausspielen, wächst bloß Misstrauen. Zukunftsweisende Unternehmen verzichten auf pauschale Schubladen und vereinbaren stattdessen klare, transparente Spielregeln, die sowohl verlässliche Erholung als auch langjährige Erfahrung fair honorieren.',
                marks: [
                  ['die ganze Debatte über „faule Junge“ und „sture Alte“ als unfruchtbare Vereinfachung', 'clue'],
                  ['verzichten auf pauschale Schubladen und vereinbaren stattdessen klare, transparente Spielregeln, die sowohl verlässliche Erholung als auch langjährige Erfahrung fair honorieren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum prägen die Wünsche der Generation Z laut dem ersten Absatz derzeit so stark die Arbeitsmarktdebatte?',
            options: [
              { key: 'a', label: 'a', text: 'Weil junge Menschen heute auffällig häufig ihre Berufsausbildung vorzeitig abbrechen.' },
              { key: 'b', label: 'b', text: 'Weil durch viele Renteneintritte ein Fachkräftemangel herrscht, der Jungen Verhandlungsmacht gibt.' },
              { key: 'c', label: 'c', text: 'Weil die Mehrheit junger Absolventen Erwerbsarbeit inzwischen grundsätzlich ablehnt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-noch-Ausschlussfalle',
              en: 'Neither-nor distractor trap',
              ne: '“weder … noch” अस्वीकार जाल',
            },
            evidence: 'Weil Millionen Angehörige der geburtenstarken Jahrgänge in Rente gehen, finden Berufseinsteiger erstmals seit Jahrzehnten einen Arbeitsmarkt vor, auf dem sie selbst Bedingungen verhandeln können.',
            explain: {
              en: 'The article explicitly dismisses mass dropouts and work refusal (“weder … noch”); mass retirements shifted bargaining power to young hires.',
              ne: 'तालिम छाड्ने वा काम नै नरुचाउने कुरा गलत हो; धेरै अनुभवी मान्छे रिटायर भएकाले बल्ल नयाँ पुस्ताले सर्त राख्न सक्ने अवस्था आएको हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Was zeigen die Auswertungen des Arbeitsmarktforschers Dr. Tobias Wendt?',
            options: [
              { key: 'a', label: 'a', text: 'Vollzeit-Einsteiger arbeiten zeitlich kaum weniger, lehnen aber unbezahlte Zusatzbelastungen eher ab.' },
              { key: 'b', label: 'b', text: 'Junge Vollzeitbeschäftigte arbeiten wöchentlich deutlich kürzer als frühere Jahrgänge.' },
              { key: 'c', label: 'c', text: 'Wer pünktlich Feierabend macht, erzielt im Vergleich messbar schwächere Arbeitsergebnisse.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kaum-vs.-Deutlich-Falle',
              en: 'Degree-distortion trap',
              ne: 'मात्रा बङ्ग्याउने जाल',
            },
            evidence: 'dass die durchschnittliche Wochenarbeitszeit vollzeitbeschäftigter Berufseinsteiger gegenüber früheren Jahrgängen kaum gesunken ist. Verändert habe sich vielmehr die Bereitschaft, ständige Erreichbarkeit am Wochenende oder unbezahlte Überstunden stillschweigend als Beweis für Loyalität anzuerkennen.',
            explain: {
              en: 'Weekly full-time hours barely fell (“kaum gesunken”) and results aren’t worse; what changed is refusing unpaid overtime and constant weekend availability.',
              ne: 'साप्ताहिक काम गर्ने घण्टा खासै घटेको छैन र नतिजा पनि कमजोर छैन; बदलिएको कुरा त बिनातलब अतिरिक्त काम र बिदामा फोन उठाउने बाध्यता नस्वीकार्नु हो।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welche Wirkung hatten die neuen Maßnahmen des Stuttgarter Maschinenbauers?',
            options: [
              { key: 'a', label: 'a', text: 'Das Unternehmen konnte die reguläre Wochenarbeitszeit deutlich verkürzen.' },
              { key: 'b', label: 'b', text: 'Hohe Einstiegsprämien lockten doppelt so viele internationale Fachkräfte an.' },
              { key: 'c', label: 'c', text: 'Frühe Kündigungen neuer Beschäftigter gingen innerhalb von zwei Jahren um fast die Hälfte zurück.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Statt-Falle (nicht genutzte Mittel)',
              en: '“Instead-of” distractor trap',
              ne: '“Statt” प्रयोग नगरिएका उपायको जाल',
            },
            evidence: 'Binnen zwei Jahren halbierte sich die Zahl der Kündigungen während der Probezeit und der ersten beiden Berufsjahre nahezu.',
            explain: {
              en: 'The firm did NOT cut the 38-hour week or pay big sign-on bonuses (“Statt …”); structured onboarding and monthly feedback nearly halved early resignations.',
              ne: 'कम्पनीले कामको घण्टा घटाएन र ठूलो बोनस पनि दिएन; व्यवस्थित सुरुवाती तालिम र मासिक फिडब्याकले गर्दा सुरुवाती दुई वर्षमा जागिर छाड्ने दर झन्डै आधा घट्यो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Worüber ärgern sich viele erfahrene Mitarbeitende über fünfzig laut Mitarbeiterbefragungen?',
            options: [
              { key: 'a', label: 'a', text: 'Vor allem über die grundsätzliche Einführung von Homeoffice-Möglichkeiten.' },
              { key: 'b', label: 'b', text: 'Darüber, dass ihre langjährige Verlässlichkeit weniger Beachtung findet als Wünsche der Neulinge.' },
              { key: 'c', label: 'c', text: 'Darüber, dass sie gezwungen werden, vertrauliche Umfragen auszufüllen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-gegen-sondern-Falle',
              en: '“Not X, rather Y” trap',
              ne: 'मुख्य असन्तुष्टि छुट्याउने जाल',
            },
            evidence: 'Ihr Unmut richtet sich meist gar nicht gegen flexible Homeoffice-Tage an sich, sondern gegen das Gefühl mangelnder Wertschätzung: Wenn die Geschäftsleitung jedes neue Anliegen der Einsteiger feiert, während jahrzehntelange Verlässlichkeit der Stammbelegschaft als selbstverständlich hingenommen wird',
            explain: {
              en: 'They don’t resent remote days themselves (“gar nicht gegen …”); they feel unappreciated when leadership spotlights newcomers while taking senior staff’s decades of loyalty for granted.',
              ne: 'उनीहरू होमअफिसको विरोधी होइनन्; नयाँको हरेक मागलाई महत्व दिँदा आफ्नो दशकौँको इमानदारी र लगनलाई सामान्य ठानिएको देखेर चित्त दुखेको हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet die „Generationen-Tandems“ am Krankenhaus in Hannover?',
            options: [
              { key: 'a', label: 'a', text: 'Junge und erfahrene Pflegekräfte lernen wechselseitig von den Stärken der jeweils anderen Seite.' },
              { key: 'b', label: 'b', text: 'Ausschließlich die langjährigen Fachkräfte schulen neue Mitarbeitende über sechs Monate.' },
              { key: 'c', label: 'c', text: 'Berufseinsteiger übernehmen komplett die Leitung der Notfallstation.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Einseitigkeits-Falle',
              en: 'One-way vs. two-way trap',
              ne: 'एक्लो बनाम दोहोरो सिकाइको जाल',
            },
            evidence: 'Keine Seite übernimmt die alleinige Lehrerrolle: Während die Neulinge digitale Dokumentationssysteme und moderne Softwaretricks einbringen, profitieren sie im Gegenzug von der ruhigen Routine der Älteren in hektischen Notfällen.',
            explain: {
              en: 'Neither side holds the sole teacher role: newcomers contribute digital skills while gaining calm emergency experience from veteran nurses.',
              ne: 'कुनै एक पक्ष मात्र शिक्षक हुँदैन: नयाँले डिजिटल सीप सिकाउँछन् र बदलामा पुरानाबाट आपतकालीन अवस्थामा शान्त भएर काम गर्ने अनुभव सिक्छन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel am Ende zur Generationendebatte im Betrieb?',
            options: [
              { key: 'a', label: 'a', text: 'Betriebe sollten konsequent ältere Mitarbeitende bevorzugen, um Konflikte zu vermeiden.' },
              { key: 'b', label: 'b', text: 'Der Gegensatz zwischen Generationen lässt sich in modernen Firmen kaum noch überbrücken.' },
              { key: 'c', label: 'c', text: 'Statt pauschaler Klischees brauchen Unternehmen klare, faire Regeln für alle Altersgruppen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Schubladen-Ablehnung',
              en: 'Anti-stereotype conclusion check',
              ne: 'पूर्वाग्रहविरोधी निष्कर्ष जाँच',
            },
            evidence: 'Zukunftsweisende Unternehmen verzichten auf pauschale Schubladen und vereinbaren stattdessen klare, transparente Spielregeln, die sowohl verlässliche Erholung als auch langjährige Erfahrung fair honorieren.',
            explain: {
              en: 'The closing paragraph rejects lazy-vs.-stubborn labels and advocates transparent rules that value both reliable rest and long-term experience.',
              ne: 'लेखक अल्छी युवा वा जिद्दी पाकाजस्ता ट्याग हटाएर विश्राम र अनुभव दुवैको कदर गर्ने स्पष्ट र निष्पक्ष नियम बनाउन सुझाउँछन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte die bezahlte Elternzeit gesetzlich zu gleichen Teilen zwischen beiden Elternteilen aufgeteilt werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand lehnt eine gesetzliche Aufteilung ab, weil der Staat nicht in private Familienentscheidungen eingreifen sollte.',
          options: [],
          answer: 'b (Dieter, 57)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Gesetzliche Aufteilung der bezahlten Elternzeit',
            cards: [
              {
                key: 'a',
                title: 'Klara (32)',
                meta: 'Kommentar a',
                de: 'Ich bin klar für eine verbindliche Aufteilung, denn freiwillige Appelle haben in den letzten fünfzehn Jahren viel zu wenig bewegt. Erst wenn Väter gesetzlich ebenso verlässlich mehrere Monate ausfallen wie Mütter, hören Personalabteilungen endlich auf, junge Frauen bei Beförderungen und Einstellungen heimlich als größeres Risiko zu betrachten.',
                marks: [
                  ['freiwillige Appelle haben in den letzten fünfzehn Jahren viel zu wenig bewegt', 'clue'],
                  ['hören Personalabteilungen endlich auf, junge Frauen bei Beförderungen und Einstellungen heimlich als größeres Risiko zu betrachten', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Dieter (57)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Wie Mutter und Vater ihre Zeit mit dem Baby aufteilen, ist eine zutiefst persönliche Entscheidung innerhalb der eigenen vier Wände. Der Staat darf Familien nicht vorschreiben, welches Modell moralisch besser ist, da jede berufliche und finanzielle Lebenslage anders aussieht.',
                marks: [
                  ['Der Staat darf Familien nicht vorschreiben, welches Modell moralisch besser ist', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Oskar (36)',
                meta: 'Kommentar c',
                de: 'Ich war selbst acht Monate zu Hause, aber starre Quoten setzen aus meiner Sicht am falschen Hebel an. Solange das Ehegattensplitting steuerlich hohe Gehaltsunterschiede belohnt und eine ungleiche Stundenverteilung rechnerisch attraktiver macht, bremst das Steuersystem genau jene Gleichberechtigung aus, die der Gesetzgeber anderswo erzwingen will.',
                marks: [
                  ['starre Quoten setzen aus meiner Sicht am falschen Hebel an', 'clue'],
                  ['Solange das Ehegattensplitting steuerlich hohe Gehaltsunterschiede belohnt und eine ungleiche Stundenverteilung rechnerisch attraktiver macht', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Aylin (29)',
                meta: 'Kommentar d',
                de: 'Ein Blick nach Island und Schweden zeigt doch längst, wie gut nicht übertragbare Partnermonate wirken. Dort stieg die Beteiligung der Väter binnen eines Jahrzehnts rasant an, und gleichzeitig verbesserte sich langfristig die eigenständige Rentenabsicherung der Mütter spürbar – wir müssen das Rad also gar nicht neu erfinden.',
                marks: [
                  ['Ein Blick nach Island und Schweden zeigt doch längst, wie gut nicht übertragbare Partnermonate wirken', 'answer'],
                  ['verbesserte sich langfristig die eigenständige Rentenabsicherung der Mütter spürbar', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Gisela (64)',
                meta: 'Kommentar e',
                de: 'Wenn ich heute sehe, wie viele tausend Euro junge Eltern für nagelneue Kinderwagen, Babykameras und Designerbetten ausgeben, staune ich wirklich. In meiner Generation haben wir fast die gesamte Ausstattung auf Flohmärkten getauscht oder von Nachbarn geliehen – das schont nicht nur den Geldbeutel, sondern auch die Umwelt.',
                marks: [
                  ['für nagelneue Kinderwagen, Babykameras und Designerbetten ausgeben', 'trap'],
                  ['auf Flohmärkten getauscht oder von Nachbarn geliehen', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Malte (42)',
                meta: 'Kommentar f',
                de: 'Bei aller Sympathie für mehr Gleichberechtigung darf ein solches Gesetz niemals blind für Ausnahmen sein. Alleinerziehende sowie Paare, bei denen ein Elternteil schwer krank ist oder beruflich monatelang im Ausland eingesetzt wird, brauchen unbedingt faire Härtefallregelungen, damit ihnen kein einziger bezahlter Monat verloren geht.',
                marks: [
                  ['Alleinerziehende sowie Paare, bei denen ein Elternteil schwer krank ist oder beruflich monatelang im Ausland eingesetzt wird', 'answer'],
                  ['brauchen unbedingt faire Härtefallregelungen, damit ihnen kein einziger bezahlter Monat verloren geht', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Samira (35)',
                meta: 'Kommentar g',
                de: 'Bei uns kam der Wandel eher zufällig: Ursprünglich wollte mein Mann nur zwei Monate pausieren, musste aber auf sechs Monate verlängern, weil unser Kitaplatz erst später frei wurde. Rückblickend sagen wir beide, dass diese Erfahrung unser Verständnis füreinander nachhaltig verändert und unzählige Haushaltsstreits verhindert hat.',
                marks: [
                  ['musste aber auf sechs Monate verlängern, weil unser Kitaplatz erst später frei wurde', 'clue'],
                  ['unser Verständnis füreinander nachhaltig verändert und unzählige Haushaltsstreits verhindert hat', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Holger (48)',
                meta: 'Kommentar h',
                de: 'Als Inhaber einer kleinen Handwerksbäckerei mit sechs Beschäftigten habe ich gar nichts gegen längere Väterzeiten. Was mir schlaflose Nächte bereitet, sind kurzfristige Ausfälle ohne verlässlichen Vorlauf. Wenn längere Anmeldefristen gelten und kleine Betriebe unbürokratische Hilfen für Vertretungen erhalten, lässt sich das problemlos organisieren.',
                marks: [
                  ['habe ich gar nichts gegen längere Väterzeiten', 'trap'],
                  ['Wenn längere Anmeldefristen gelten und kleine Betriebe unbürokratische Hilfen für Vertretungen erhalten', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer hält eine Reform steuerlicher Anreize für wichtiger als eine starre Elternzeit-Quote?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Dieter' },
              { key: 'c', label: 'c', text: 'Oskar' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Malte' },
              { key: 'g', label: 'g', text: 'Samira' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Steuersystem-Argument',
              en: 'Tax-incentive focus',
              ne: 'कर प्रणालीको तर्क पहिचान',
            },
            evidence: 'starre Quoten setzen aus meiner Sicht am falschen Hebel an. Solange das Ehegattensplitting steuerlich hohe Gehaltsunterschiede belohnt ... bremst das Steuersystem genau jene Gleichberechtigung aus',
            explain: {
              en: 'Oskar (c) argues rigid quotas pull the wrong lever as long as the Ehegattensplitting tax rule financially rewards unequal income splits.',
              ne: 'कडा कोटाभन्दा असमान आम्दानीलाई फाइदा दिने Ehegattensplitting कर प्रणाली सुधार गर्नु मुख्य हो भन्ने Oskar (c) को तर्क छ।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer fordert klare Ausnahmeregelungen für besondere Lebenslagen wie Alleinerziehende oder Krankheit?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Dieter' },
              { key: 'c', label: 'c', text: 'Oskar' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Malte' },
              { key: 'g', label: 'g', text: 'Samira' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Härtefall-Zuordnung',
              en: 'Hardship-exception match',
              ne: 'विशेष अपवाद माग गर्ने टिप्पणी',
            },
            evidence: 'Alleinerziehende sowie Paare, bei denen ein Elternteil schwer krank ist oder beruflich monatelang im Ausland eingesetzt wird, brauchen unbedingt faire Härtefallregelungen',
            explain: {
              en: 'Malte (f) warns that single parents and families dealing with serious illness or work abroad need fair hardship clauses so they don’t lose paid months.',
              ne: 'एकल अभिभावक, गम्भीर बिरामी वा विदेशमा काम गर्ने परिवारका लागि उचित अपवादको नियम चाहिन्छ भन्ने Malte (f) को भनाइ हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer erwartet von der Pflichtteilung, dass Frauen bei Karrierechancen nicht länger als Risiko gesehen werden?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Dieter' },
              { key: 'c', label: 'c', text: 'Oskar' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Malte' },
              { key: 'g', label: 'g', text: 'Samira' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Pro-Stimmen-Unterschied (a vs. d)',
              en: 'HR-bias vs. pension benefit split',
              ne: 'करिअर पूर्वाग्रह र पेन्सन तर्क छुट्याउने',
            },
            evidence: 'Erst wenn Väter gesetzlich ebenso verlässlich mehrere Monate ausfallen wie Mütter, hören Personalabteilungen endlich auf, junge Frauen bei Beförderungen und Einstellungen heimlich als größeres Risiko zu betrachten.',
            explain: {
              en: 'Klara (a) argues mandatory months for fathers stop HR departments from quietly treating young women as a bigger hiring and promotion risk.',
              ne: 'बुबाहरू पनि कानुनी रूपमै बिदा बस्न थालेपछि मात्र अफिसहरूले युवा महिलालाई बढुवा वा जागिरमा जोखिम मान्न छाड्छन् भन्ने Klara (a) को धारणा छ।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schildert, wie eine ungeplant verlängerte Väterzeit Konflikte in der eigenen Partnerschaft verringert hat?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Dieter' },
              { key: 'c', label: 'c', text: 'Oskar' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Malte' },
              { key: 'g', label: 'g', text: 'Samira' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Persönliche-Erfahrung-Split (c vs. g)',
              en: 'Personal-story split (c vs. g)',
              ne: 'व्यक्तिगत अनुभव छुट्याउने (c बनाम g)',
            },
            evidence: 'Ursprünglich wollte mein Mann nur zwei Monate pausieren, musste aber auf sechs Monate verlängern ... Rückblickend sagen wir beide, dass diese Erfahrung unser Verständnis füreinander nachhaltig verändert und unzählige Haushaltsstreits verhindert hat.',
            explain: {
              en: 'Samira (g) describes how a delayed daycare spot pushed her husband to stay home six months instead of two, permanently reducing household arguments.',
              ne: 'किटा सिट ढिलो पाउँदा श्रीमान्ले ६ महिना बिदा लम्ब्याउनु परेको र त्यसले घरायसी झगडा नै घटाएको अनुभव Samira (g) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer verweist auf positive Erfahrungen nordeuropäischer Staaten mit nicht übertragbaren Partnermonaten?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Dieter' },
              { key: 'c', label: 'c', text: 'Oskar' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Malte' },
              { key: 'g', label: 'g', text: 'Samira' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Länderbeispiel-Zuordnung',
              en: 'International-model match',
              ne: 'अन्तर्राष्ट्रिय उदाहरण पहिचान',
            },
            evidence: 'Ein Blick nach Island und Schweden zeigt doch längst, wie gut nicht übertragbare Partnermonate wirken.',
            explain: {
              en: 'Aylin (d) cites Iceland and Sweden as proof that non-transferable partner months rapidly raise fathers’ participation and strengthen mothers’ pensions.',
              ne: 'आइसल्यान्ड र स्विडेनमा हस्तान्तरण नहुने पार्टनर-महिनाले बुबाहरूको सहभागिता र आमाहरूको पेन्सन सुधारेको उदाहरण Aylin (d) ले दिएकी छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer wünscht sich als Kleinunternehmer vor allem bessere Planbarkeit durch längere Anmeldefristen?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Dieter' },
              { key: 'c', label: 'c', text: 'Oskar' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Malte' },
              { key: 'g', label: 'g', text: 'Samira' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Gisela e)',
              en: 'Off-topic distractor check (Gisela e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Als Inhaber einer kleinen Handwerksbäckerei mit sechs Beschäftigten ... Wenn längere Anmeldefristen gelten und kleine Betriebe unbürokratische Hilfen für Vertretungen erhalten, lässt sich das problemlos organisieren.',
            explain: {
              en: 'Bakery owner Holger (h) welcomes longer fathers’ leave as long as longer advance notice and simple replacement support help small firms plan ahead. (Gisela e is the unused distractor about secondhand baby gear.)',
              ne: 'सानो बेकरी चलाउने Holger (h) ले अगाडि नै सूचना दिने म्याद लामो भए र सट्टा कर्मचारी राख्न सजिलो सहयोग पाए समस्या नहुने बताउँछन्। (Gisela e सेकेन्डह्यान्ड सामानबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Betreuungs- und Benutzungsordnung einer kommunalen Kindertagesstätte. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Betreuungs- und Benutzungsordnung der Kindertagesstätte „Sonnenblume“ (Auszug)',
            subhead: 'Verbindliche Regelungen für Sorgeberechtigte und Abholpersonen',
            paragraphs: [
              {
                de: '(28) · Kinder dürfen grundsätzlich nur an die Personensorgeberechtigten oder an volljährige Personen übergeben werden, die vorab schriftlich in der Abholliste hinterlegt wurden und sich bei Bedarf durch einen Lichtbildausweis ausweisen können. Kurzfristige Änderungen müssen der Gruppenleitung bis spätestens dreizehn Uhr telefonisch gemeldet werden. Alle Kinder sind pünktlich bis zum regulären Betriebsschluss um siebzehn Uhr abzuholen; bei mehr als zweimaliger unentschuldigter Verspätung pro Quartal wird ab jeder angefangenen halben Stunde eine pauschale Aufsichtsgebühr von fünfzehn Euro erhoben.',
                marks: [
                  ['nur an die Personensorgeberechtigten oder an volljährige Personen übergeben werden, die vorab schriftlich in der Abholliste hinterlegt wurden', 'answer'],
                  ['pünktlich bis zum regulären Betriebsschluss um siebzehn Uhr abzuholen', 'clue'],
                  ['bei mehr als zweimaliger unentschuldigter Verspätung pro Quartal wird ab jeder angefangenen halben Stunde eine pauschale Aufsichtsgebühr von fünfzehn Euro erhoben', 'answer'],
                ],
              },
              {
                de: '(29) · Bei Fieber über achtunddreißig Grad, Erbrechen, Durchfall oder dem Verdacht auf eine ansteckende Infektionskrankheit darf das Kind die Einrichtung zum Schutz der Gruppe nicht besuchen und muss bis acht Uhr dreißig über die Kita-App abgemeldet werden. Nach Magen-Darm-Erkrankungen ist eine Rückkehr erst nach achtundvierzig vollständig symptomfreien Stunden zulässig. Verschreibungspflichtige Medikamente verabreicht das pädagogische Fachpersonal ausschließlich nach Vorlage einer unterschriebenen ärztlichen Dosierungsanweisung.',
                marks: [
                  ['Bei Fieber über achtunddreißig Grad, Erbrechen, Durchfall oder dem Verdacht auf eine ansteckende Infektionskrankheit', 'answer'],
                  ['bis acht Uhr dreißig über die Kita-App abgemeldet werden', 'answer'],
                  ['Verschreibungspflichtige Medikamente verabreicht das pädagogische Fachpersonal ausschließlich nach Vorlage einer unterschriebenen ärztlichen Dosierungsanweisung', 'answer'],
                ],
              },
              {
                de: '(30) · Die planmäßigen Schließzeiten der Einrichtung – einschließlich pädagogischer Konzeptionstage und der dreiwöchigen Sommerschließzeit – umfassen höchstens zwanzig Werktage pro Kalenderjahr und werden den Familien jeweils bis zum fünfzehnten Oktober für das Folgejahr schriftlich bekannt gegeben. Eltern, die in diesen Zeiträumen nachweislich keinen Urlaub nehmen können, haben die Möglichkeit, spätestens vier Wochen vorher schriftlich einen begrenzten Notbetreuungsplatz in einer kommunalen Partnereinrichtung im selben Stadtbezirk zu beantragen.',
                marks: [
                  ['Die planmäßigen Schließzeiten der Einrichtung', 'answer'],
                  ['bis zum fünfzehnten Oktober für das Folgejahr schriftlich bekannt gegeben', 'answer'],
                  ['spätestens vier Wochen vorher schriftlich einen begrenzten Notbetreuungsplatz in einer kommunalen Partnereinrichtung im selben Stadtbezirk zu beantragen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Abstellflächen für Kinderwagen und Fahrräder vor dem Haupteingang' },
              { key: 'b', de: 'Verhalten bei Krankheit, Meldepflicht und Medikamentengabe' },
              { key: 'c', de: 'Speiseplan, Allergieberatung und Abrechnung des Mittagessens' },
              { key: 'd', de: 'Beitragsbefreiung und Zuschüsse bei verspäteter Eingewöhnung' },
              { key: 'e', de: 'Abholberechtigung und Regelungen bei verspäteter Abholung' },
              { key: 'f', de: 'Aufnahmeverfahren, Warteliste und Kündigungsfristen des Betreuungsvertrags' },
              { key: 'g', de: 'Schließzeiten, Jahresplanung und Anmeldung zur Notbetreuung' },
              { key: 'h', de: 'Haftung bei Verlust von Kleidung, Spielzeug und persönlichem Eigentum' },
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
              de: 'Einzelwort-Falle („verspätet“: d vs. e)',
              en: 'Single-word trap (late: d vs. e)',
              ne: '“verspätet” शब्दमा झुक्किने जाल (d बनाम e)',
            },
            evidence: 'nur an die Personensorgeberechtigten oder an volljährige Personen übergeben werden, die vorab schriftlich in der Abholliste hinterlegt wurden ... bei mehr als zweimaliger unentschuldigter Verspätung pro Quartal wird ab jeder angefangenen halben Stunde eine pauschale Aufsichtsgebühr von fünfzehn Euro erhoben.',
            explain: {
              en: 'Paragraph (28) specifies who is authorized to pick up a child and the €15 fee for repeated late pick-ups, matching heading e. Heading d hijacks “verspätet” for fee waivers during settling-in, which is not mentioned.',
              ne: 'अनुच्छेद (28) ले बच्चा लिन पाउने अधिकृत व्यक्ति र ढिलो लिन आउँदा लाग्ने १५ युरो शुल्क बताउँछ, जुन शीर्षक e सँग मिल्छ। शीर्षक d मा “verspätet” शब्द हालेर झुक्याइएको छ।',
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
              de: 'Dreifach-Abdeckung',
              en: 'Three-part scope match',
              ne: 'तीनवटै बुँदा समेट्ने शीर्षक',
            },
            evidence: 'Bei Fieber über achtunddreißig Grad ... bis acht Uhr dreißig über die Kita-App abgemeldet werden ... Verschreibungspflichtige Medikamente verabreicht das pädagogische Fachpersonal ausschließlich nach Vorlage einer unterschriebenen ärztlichen Dosierungsanweisung.',
            explain: {
              en: 'Paragraph (29) covers illness rules (fever, 48 symptom-free hours), reporting absences by 8:30 a.m., and administering prescription medicine with a doctor’s note — all three elements of heading b.',
              ne: 'अनुच्छेद (29) ले बिरामी हुँदाका नियम, बिहान ८:३० भित्र जानकारी दिनुपर्ने नियम र डाक्टरको पुर्जीसहित औषधि खुवाउने नियम गरी शीर्षक b का तीनै पक्ष समेट्छ।',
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
            evidence: 'Die planmäßigen Schließzeiten der Einrichtung ... werden den Familien jeweils bis zum fünfzehnten Oktober für das Folgejahr schriftlich bekannt gegeben ... spätestens vier Wochen vorher schriftlich einen begrenzten Notbetreuungsplatz in einer kommunalen Partnereinrichtung im selben Stadtbezirk zu beantragen.',
            explain: {
              en: 'Paragraph (30) deals strictly with annual closure days (max 20 workdays), advance October publication, and applying four weeks ahead for emergency care at a partner Kita, matching heading g completely.',
              ne: 'अनुच्छेद (30) ले वार्षिक बन्द दिन, अक्टोबरमै आउने वार्षिक तालिका र चार हप्ताअघि आपतकालीन हेरचाहको निवेदन दिने प्रक्रिया बताउँछ, जुन शीर्षक g सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Gesellschaftsportal zum Thema „Gleichberechtigte Aufteilung von Beruf und Kinderbetreuung – was steht noch im Weg?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zur gleichberechtigten Aufteilung von Beruf und Kinderbetreuung.',
            en: 'State your own opinion on sharing work and childcare equally between parents.',
            ne: 'पेशा र बालबच्चाको हेरचाह बराबरी बाँड्ने विषयमा आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum die Aufgaben in vielen Familien noch immer ungleich verteilt sind.',
            en: 'Give reasons why responsibilities are still divided unequally in many families.',
            ne: 'धेरै परिवारमा काम र हेरचाह अझै असमान रूपले बाँडिनुका कारणहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Möglichkeiten, wie Politik und Arbeitgeber Familien wirksam unterstützen können.',
            en: 'Name ways politics and employers can effectively support families.',
            ne: 'सरकार र रोजगारदाताले परिवारलाई प्रभावकारी रूपमा कसरी सघाउन सक्छन् उपायहरू दिनुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile einer wirklich gleichberechtigten Aufteilung für Familien und Gesellschaft.',
            en: 'Explain the benefits of truly equal sharing for families and society.',
            ne: 'वास्तविक बराबरी बाँडफाँडबाट परिवार र समाजलाई हुने फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points developed with concrete causes, practical solutions, and clear benefits. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस कारण, व्यावहारिक उपाय र स्पष्ट फाइदासहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph forum essay using smooth B2 transitions (“Obwohl …”, “Einerseits … andererseits”, “Neben …”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Obwohl …”, “Einerseits … andererseits”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Clean subordinate clauses (“dass”, “obwohl”, “da”), accurate case endings, and confident modal/infinitive constructions.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 family and labor vocabulary (“Erwerbsarbeit”, “Sorgearbeit”, “Rollenmuster”, “Ganztagsbetreuung”, “Altersarmut”) instead of repeating basic words.',
            ne: 'साधारण शब्द नदोहोर्‍याई “Erwerbsarbeit”, “Sorgearbeit”, “Rollenmuster”, “Ganztagsbetreuung” जस्ता सटीक B2 शब्दावली।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über moderne Familienmodelle befürworte ich eine wirklich gleichberechtigte Aufteilung von Erwerbsarbeit und Kinderbetreuung ausdrücklich. Obwohl viele junge Paare heute partnerschaftliche Ideale vertreten, bleibt der Alltag nach der Geburt eines Kindes noch allzu oft von traditionellen Rollenmustern geprägt.

Dass diese Ungleichheit fortbesteht, hat mehrere handfeste Ursachen. Einerseits führen bestehende Gehaltsunterschiede und steuerliche Anreize wie das Ehegattensplitting dazu, dass der geringer verdienende Elternteil häufiger dauerhaft in Teilzeit wechselt; andererseits erschweren fehlende Kitaplätze sowie unzuverlässige Öffnungszeiten eine stabile berufliche Entwicklung beider Partner.

Um echte Wahlfreiheit im Alltag zu schaffen, müssen Politik und Wirtschaft gemeinsam entschlossen handeln. Neben dem verlässlichen Ausbau bezahlbarer Ganztagsbetreuung und einer gerechteren Steuerreform könnten Unternehmen Führungspositionen konsequent in geteilter Teilzeit anbieten und längere bezahlte Partnermonate nach der Geburt als selbstverständlich im Betriebsalltag verankern.

Der entscheidende Vorteil einer fairen Aufteilung liegt auf der Hand: Kinder profitieren von zwei präsenten Bezugspersonen, Mütter verringern ihr Risiko späterer Altersarmut, und Betriebe gewinnen langfristig ausgeglichene, loyale Fachkräfte. Zusammenfassend lohnt sich der Abbau alter Hürden für Familien und Gesellschaft gleichermaßen.`,
          marks: [
            ['befürworte ich eine wirklich gleichberechtigte Aufteilung von Erwerbsarbeit und Kinderbetreuung ausdrücklich', 'answer'],
            ['Obwohl viele junge Paare heute partnerschaftliche Ideale vertreten', 'clue'],
            ['Einerseits führen bestehende Gehaltsunterschiede und steuerliche Anreize wie das Ehegattensplitting dazu', 'answer'],
            ['andererseits erschweren fehlende Kitaplätze sowie unzuverlässige Öffnungszeiten eine stabile berufliche Entwicklung beider Partner', 'answer'],
            ['Neben dem verlässlichen Ausbau bezahlbarer Ganztagsbetreuung und einer gerechteren Steuerreform', 'answer'],
            ['Führungspositionen konsequent in geteilter Teilzeit anbieten und längere bezahlte Partnermonate nach der Geburt als selbstverständlich im Betriebsalltag verankern', 'answer'],
            ['Kinder profitieren von zwei präsenten Bezugspersonen, Mütter verringern ihr Risiko späterer Altersarmut', 'answer'],
            ['Zusammenfassend lohnt sich der Abbau alter Hürden für Familien und Gesellschaft gleichermaßen', 'clue'],
          ],
          why: {
            en: '168 words. Covers all 4 bullets evenly in four cohesive paragraphs, connects arguments with polished B2 discourse markers (“Obwohl …”, “Einerseits … andererseits”, “Neben …”, “Zusammenfassend”), and uses accurate topic vocabulary (“Erwerbsarbeit”, “Rollenmuster”, “Altersarmut”).',
            ne: '१६८ शब्द। चारै बुँदालाई चार सन्तुलित अनुच्छेदमा समेटिएको छ, “Obwohl …”, “Einerseits … andererseits”, “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले लेखलाई प्रभावशाली बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn Mutter und Vater die Arbeit und die Kinder gerecht teilen. Heute arbeiten viele Frauen auch gern und Väter wollen mehr Zeit mit den Kindern haben.

Oft klappt das aber nicht gut, weil Männer meistens mehr Geld verdienen und es zu wenige Plätze im Kindergarten gibt. Deshalb bleiben meistens die Frauen zu Hause und machen fast alles allein.

Der Staat und die Firmen sollten einfach mehr helfen und mehr Geld geben. Dann haben Familien weniger Stress und die Kinder sind glücklicher. Ich hoffe, das wird bald besser.`,
          marks: [
            ['Ich finde es sehr gut', 'trap'],
            ['weil Männer meistens mehr Geld verdienen und es zu wenige Plätze im Kindergarten gibt', 'clue'],
            ['einfach mehr helfen und mehr Geld geben', 'trap'],
            ['Dann haben Familien weniger Stress und die Kinder sind glücklicher', 'trap'],
          ],
          why: {
            en: 'Only 92 words (well below the 150-word B2 expectation), relies on repetitive simple words (“sehr gut”, “mehr”, “einfach”), keeps bullets 3 and 4 vague (“mehr helfen und mehr Geld geben”), and lacks varied B2 sentence connectors.',
            ne: 'जम्मा ९२ शब्द मात्र छ (१५० शब्दको B2 लक्ष्यभन्दा धेरै कम), “gut / mehr / einfach” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ अस्पष्ट छन्, र वाक्य बनावट B1 स्तरकै छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 equal blocks', ne: '१. ४ बराबरी अनुच्छेद बनाउनुहोस्' },
            en: 'Plan ~40–45 words per bullet so every content point gets real depth and your total naturally lands around 165–185 words.',
            ne: 'हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Vary B2 connectors', ne: '२. B2 संयोजक विविध बनाउनुहोस्' },
            en: 'Use “Obwohl …”, “Einerseits … andererseits”, “Neben …”, and “Zusammenfassend” instead of chaining flat “und / weil” sentences.',
            ne: 'साधारण “und / weil” को सट्टा “Obwohl …”, “Einerseits … andererseits”, “Neben …” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Proofread verbs & count', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Reserve 5 final minutes to confirm you exceed 150 words, check verb-final subordinate clauses, and verify noun capitalization.',
            ne: 'अन्तिम ५ मिनेटमा १५० शब्द नाघेको पक्का गर्नुहोस् र सहायक वाक्यको अन्तिम क्रिया तथा नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Ihr vierjähriges Kind besucht die städtische Kindertagesstätte „Sonnenblume“, die von Frau Claudia Weber geleitet wird. Wegen Personalmangels wurden im letzten Monat dreimal sehr kurzfristig Schließtage angekündigt, oft erst am späten Nachmittag vorher. Schreiben Sie eine formelle E-Mail an Frau Weber und schlagen Sie ein rotierendes Eltern-Notfallkonzept vor. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis für die angespannte Lage vieler Eltern und um ein kurzes Gespräch.',
            en: 'Politely ask for understanding for parents’ difficult situation and request a brief meeting. (Scrambled — put 4th before signing off!)',
            ne: 'अभिभावकहरूको कठिन अवस्थाप्रति समझदारी र छोटो भेटघाटको अनुरोध गर्नुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा चौथो राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für ein rotierendes Eltern-Notfallkonzept sowie frühzeitigere Informationen.',
            en: 'Propose a concrete rotating parent-backup plan and earlier advance notices. (Put 3rd, right after explaining the impact!)',
            ne: 'पालोपालो चल्ने अभिभावक आपतकालीन योजना र अगाडि नै सूचना दिने ठोस प्रस्ताव राख्नुहोस्। (तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (die drei kurzfristigen Schließtage im vergangenen Monat).',
            en: 'State why you are writing (the three short-notice closure days last month). (Put 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य कारण (गत महिनाका तीनवटा अचानक बन्द दिन) खुलाउनुहोस्। (पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie sachlich, welche Schwierigkeiten diese plötzlichen Ausfälle für berufstätige Familien verursachen.',
            en: 'Explain calmly what difficulties these sudden closures cause for working families. (Put 2nd, right after the occasion!)',
            ne: 'अचानक किटा बन्द हुँदा कामकाजी परिवारलाई पर्ने समस्या शान्त र स्पष्ट रूपमा बताउनुहोस्। (दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards addressed with constructive, realistic details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, समस्या, ठोस प्रस्ताव, समझदारी र भेटघाट) रचनात्मक रूपमा समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logically reordered formal email (Betreff → Anrede → Anlass → Folgen → konkreter Vorschlag → Gesprächsbitte & Verständnis → Grußformel) with diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई सही औपचारिक क्रममा मिलाउने (Betreff → विषय → असर → प्रस्ताव → भेटघाट/समझदारी → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase start after the greeting comma, and clean word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Polite institutional wording (“Personalengpässe”, “Elternbeirat”, “rotierender Eltern-Notfallpool”, “frühzeitige Vorwarnung”, “zur Verfügung stehen”).',
            ne: 'औपचारिक र शिष्ट शब्दावली (“Personalengpässe”, “Elternbeirat”, “rotierender Eltern-Notfallpool”, “zur Verfügung stehen”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Kurzfristige Schließtage – Vorschlag für ein Eltern-Notfallkonzept

Sehr geehrte Frau Weber,

ich wende mich heute wegen der drei kurzfristigen Schließtage im vergangenen Monat an Sie, die unsere Gruppe „Sonnenkäfer“ aufgrund von Personalengpässen betroffen haben.

Obwohl ich die angespannte Personalsituation im Kita-Team gut nachvollziehen kann, stellen so plötzliche Absagen am Vorabend berufstätige Eltern ohne Großeltern vor Ort vor erhebliche Probleme, da sich kurzfristig kaum Urlaub oder Schichtvertretungen organisieren lassen.

Ich würde daher gerne vorschlagen, gemeinsam mit dem Elternbeirat einen freiwilligen, rotierenden Eltern-Notfallpool aufzubauen, bei dem sich jeweils zwei Eltern an kritischen Tagen abwechselnd unterstützen. Zudem wäre eine frühzeitige Vorwarnung über die Kita-App mindestens achtundvierzig Stunden im Voraus eine große Hilfe.

Für ein kurzes persönliches Gespräch stehe ich Ihnen gerne zur Verfügung. Für Ihr Verständnis danke ich Ihnen bereits im Voraus.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Kurzfristige Schließtage – Vorschlag für ein Eltern-Notfallkonzept', 'clue'],
            ['ich wende mich heute wegen der drei kurzfristigen Schließtage im vergangenen Monat an Sie', 'answer'],
            ['Obwohl ich die angespannte Personalsituation im Kita-Team gut nachvollziehen kann', 'clue'],
            ['stellen so plötzliche Absagen am Vorabend berufstätige Eltern ohne Großeltern vor Ort vor erhebliche Probleme', 'answer'],
            ['Ich würde daher gerne vorschlagen, gemeinsam mit dem Elternbeirat einen freiwilligen, rotierenden Eltern-Notfallpool aufzubauen', 'answer'],
            ['Zudem wäre eine frühzeitige Vorwarnung über die Kita-App mindestens achtundvierzig Stunden im Voraus eine große Hilfe', 'clue'],
            ['Für ein kurzes persönliches Gespräch stehe ich Ihnen gerne zur Verfügung. Für Ihr Verständnis danke ich Ihnen bereits im Voraus', 'answer'],
          ],
          why: {
            en: '135 words. Reorders the 4 scrambled cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with a clear Betreff and polite “Sehr geehrte Frau Weber,”, shows empathy for the staff before presenting a constructive rotating backup pool and 48-hour warning window in diplomatic Konjunktiv II.',
            ne: '१३५ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र शिष्ट सम्बोधन छ, कर्मचारीको कठिनाइ बुझेको जनाउँदै रचनात्मक अभिभावक आपतकालीन समूह (Eltern-Notfallpool) र ४८ घण्टाअघिको सूचना प्रस्ताव गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Weber,

bitte haben Sie Verständnis für die Eltern und wir müssen bald reden. Vielleicht können die Eltern irgendwann irgendwie helfen, wenn die Kita zu ist. Ich schreibe Ihnen wegen der drei Schließtage letzten Monat. Das ist sehr schlecht für meine Arbeit, weil ich keinen Babysitter habe. Sie müssen das bitte sofort besser planen!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Weber', 'trap'],
            ['bitte haben Sie Verständnis für die Eltern und wir müssen bald reden', 'trap'],
            ['irgendwann irgendwie helfen', 'trap'],
            ['Ich schreibe Ihnen wegen der drei Schließtage letzten Monat', 'clue'],
            ['Sie müssen das bitte sofort besser planen!', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 58 words (barely above the 50-word fail line). Blindly follows the scrambled card order, uses casual “Hallo / Viele Grüße”, omits a Betreff, makes a vague suggestion (“irgendwann irgendwie helfen”), and sounds demanding (“Sie müssen … sofort!”) instead of cooperative.',
            ne: 'जम्मा ५८ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेखिएको छ, Betreff छैन, “Hallo / Viele Grüße” अनौपचारिक छ, सुझाव अस्पष्ट (“irgendwann irgendwie”) छ, र “Sie müssen sofort!” आदेशात्मक सुनिन्छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble before writing', ne: '१. लेख्नुअघि कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards logically first (1 Occasion → 2 Practical impact → 3 Concrete proposal → 4 Request for talk & understanding).',
            ne: 'लेख्नुअघि ४ कार्डलाई तर्कसंगत क्रम दिनुहोस् (१ कारण → २ व्यावहारिक असर → ३ ठोस प्रस्ताव → ४ भेटघाट र समझदारी)।',
          },
          {
            label: { en: '2. Keep tone constructive', ne: '२. शान्त र सहयोगी भाषा राख्नुहोस्' },
            en: 'Acknowledge the Kita team’s workload (“Obwohl ich … nachvollziehen kann”) and present ideas using polite Konjunktiv II (“Ich würde gerne vorschlagen …”).',
            ne: 'किटा टिमको कठिनाइ बुझेको जनाएर (“Obwohl ich … nachvollziehen kann”) शिष्ट Konjunktiv II मा प्रस्ताव राख्नुहोस्।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Include “Betreff:”, “Sehr geehrte Frau Weber,” + lowercase opening word, consistent “Sie/Ihnen”, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau Weber,” पछि सानो अक्षर, शुद्ध “Sie/Ihnen” र अन्त्यमा पूरा नाम पक्का गर्नुहोस्।',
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
        promptTitle: 'Thema: Vereinbarkeit von Familie und Beruf im Alltag',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, Beruf und Familienleben gut miteinander zu verbinden.',
            cue: 'Flexible Arbeitszeiten · geteilte Elternzeit · Betriebskita · familiäres und nachbarschaftliches Netzwerk',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf im Alltag, Voraussetzungen und Nutzen für Familien).',
            cue: 'Fokus: Flexible Arbeitszeiten und mobiles Arbeiten (Gleitzeit & Homeoffice)',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (weniger Pendeln, Puffer bei Kinderarzt/Kita) … andererseits (Entgrenzung, nicht für alle Berufe möglich)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen sehr strukturierten Vortrag! Wie schaffst du es denn bei flexiblen Arbeitszeiten zu Hause, abends wirklich abzuschalten, damit der Beruf nicht ständig ins Familienleben hineinrutscht?',
            en: 'Thanks for your very well-structured talk! With flexible working hours at home, how do you actually manage to switch off in the evening so work doesn’t constantly spill into family life?',
            ne: 'तपाईंको व्यवस्थित प्रस्तुतिको लागि धन्यवाद! घरबाट लचिलो समयमा काम गर्दा बेलुका कामको तनाव परिवारभित्र नछिरोस् भनेर कसरी छुट्ट्याउनुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Becker)',
            gender: 'female',
            de: 'Sie haben selbst erwähnt, dass mobiles Arbeiten nicht in jedem Beruf funktioniert. Welche Lösungen halten Sie für Eltern in der Pflege, im Handwerk oder im Einzelhandel für besonders wichtig?',
            en: 'You mentioned yourself that remote work isn’t possible in every job. Which solutions do you consider most important for parents in nursing, trades, or retail?',
            ne: 'तपाईं आफैँले भन्नुभयो सबै पेशामा होमअफिस मिल्दैन। नर्सिङ, प्राविधिक काम वा पसलमा काम गर्ने अभिभावकका लागि कस्ता उपाय सबैभन्दा महत्त्वपूर्ण देख्नुहुन्छ?',
          },
          {
            speaker: 'Prüfer (Herr Hartmann)',
            gender: 'male',
            de: 'Wer trägt Ihrer Ansicht nach die größere Verantwortung für eine gute Vereinbarkeit von Familie und Beruf – der Staat oder die einzelnen Unternehmen?',
            en: 'In your view, who carries the bigger responsibility for work-life balance for families — the state or individual companies?',
            ne: 'तपाईंको विचारमा परिवार र कामको सन्तुलन मिलाउन कसको जिम्मेवारी ठूलो हुन्छ — सरकारको कि व्यक्तिगत कम्पनीहरूको?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Vereinbarkeit von Familie und Beruf im Alltag“ beleuchten. Für viele junge Eltern stellt sich die Frage, wie sich berufliche Ziele und verlässliche Kinderbetreuung unter einen Hut bringen lassen. Dafür gibt es grundsätzlich vier zentrale Ansätze: flexible Arbeitszeiten mit mobilem Arbeiten, eine partnerschaftlich geteilte Elternzeit, eine Betriebskita direkt am Arbeitsplatz sowie ein starkes Netzwerk aus Großeltern, Freunden oder Nachbarschaftshilfen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['flexible Arbeitszeiten mit mobilem Arbeiten, eine partnerschaftlich geteilte Elternzeit, eine Betriebskita direkt am Arbeitsplatz sowie ein starkes Netzwerk', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer darstellen möchte ich das Modell der flexiblen Arbeitszeiten kombiniert mit mobilem Arbeiten, weil es vielen Büro- und Wissensberufen unmittelbar Spielraum verschafft. Dabei gibt es statt starrer Präsenzzeiten eine verlässliche Kernzeit – zum Beispiel von neun bis fünfzehn Uhr – sowie Gleitzeitkonten und zwei bis drei Homeoffice-Tage pro Woche. So kann ein Elternteil das Kind entspannt in die Kita bringen, die Mittagspause sinnvoll nutzen oder bei einer leichten Erkältung oder einem Kita-Schließtag von zu Hause aus weiterarbeiten.',
            marks: [
              ['Genauer darstellen möchte ich das Modell der flexiblen Arbeitszeiten kombiniert mit mobilem Arbeiten', 'clue'],
              ['eine verlässliche Kernzeit – zum Beispiel von neun bis fünfzehn Uhr – sowie Gleitzeitkonten und zwei bis drei Homeoffice-Tage pro Woche', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieses Ansatzes. Ein großer Vorteil besteht darin, dass tägliche Pendelzeiten wegfallen und Eltern spontane Termine beim Kinderarzt oder Elternabende mit deutlich weniger Stress bewältigen können. Auf der anderen Seite birgt große Flexibilität die Gefahr, dass Arbeit und Privatleben verschwimmen und man abends nach dem Zubettgehen der Kinder noch Mails beantwortet; außerdem hilft Homeoffice Menschen in Präsenzberufen leider gar nicht. Zusammenfassend ist Flexibilität ein enorm wichtiger Baustein, ersetzt aber keine verlässliche Kinderbetreuung. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Rückfragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieses Ansatzes', 'clue'],
              ['dass tägliche Pendelzeiten wegfallen und Eltern spontane Termine beim Kinderarzt oder Elternabende mit deutlich weniger Stress bewältigen können', 'answer'],
              ['dass Arbeit und Privatleben verschwimmen', 'answer'],
              ['ich freue mich jetzt auf Ihre Rückfragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen sehr strukturierten Vortrag! Wie schaffst du es denn bei flexiblen Arbeitszeiten zu Hause, abends wirklich abzuschalten, damit der Beruf nicht ständig ins Familienleben hineinrutscht?',
            marks: [
              ['abends wirklich abzuschalten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr wichtige Frage, Moritz! Aus meiner Erfahrung helfen klare, sichtbare Rituale am besten: Ich trage meine festen Abholzeiten transparent in den Teamkalender ein, klappe den Arbeitslaptop um siebzehn Uhr dreißig konsequent zu und schalte dienstliche Benachrichtigungen auf dem Handy komplett aus. Wenn das ganze Team diese Grenzen respektiert, bleibt der Feierabend wirklich frei für die Familie.',
            marks: [
              ['Das ist eine sehr wichtige Frage', 'clue'],
              ['trage meine festen Abholzeiten transparent in den Teamkalender ein, klappe den Arbeitslaptop um siebzehn Uhr dreißig konsequent zu', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Becker)',
            gender: 'female',
            de: 'Sie haben selbst erwähnt, dass mobiles Arbeiten nicht in jedem Beruf funktioniert. Welche Lösungen halten Sie für Eltern in der Pflege, im Handwerk oder im Einzelhandel für besonders wichtig?',
            marks: [
              ['Eltern in der Pflege, im Handwerk oder im Einzelhandel', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Gerade für Präsenzberufe braucht es ganz andere, handfeste Entlastungen. Besonders wirksam sind aus meiner Sicht verlässliche Dienstpläne, die mindestens vier Wochen im Voraus feststehen, sowie familienfreundliche Kernschichten für Eltern kleiner Kinder. Außerdem helfen Betriebskitas mit längeren Randöffnungszeiten und unbürokratische bezahlte Notfalltage, wenn ein Kind plötzlich erkrankt.',
            marks: [
              ['verlässliche Dienstpläne, die mindestens vier Wochen im Voraus feststehen', 'answer'],
              ['Betriebskitas mit längeren Randöffnungszeiten und unbürokratische bezahlte Notfalltage', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only brief keywords during the 15-minute prep so your talk flows naturally instead of sounding read aloud. Signpost every section clearly (“Genauer darstellen möchte ich …”, “Kommen wir nun zu …”) and answer both partner and examiner questions with concrete everyday examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् ताकि नहेरी स्वाभाविक बोल्न सकियोस्। हरेक खण्ड परिवर्तन स्पष्ट संकेत शब्दले जोड्नुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा ठोस दैनिक उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep wisely', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Use 8 minutes to outline 4 short keyword lists for Teil 1 and keep 7 minutes free to prepare your Teil 2 debate arguments and compromise.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौताको तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost every step', ne: '२. हरेक खण्ड स्पष्ट जनाउनुहोस्' },
            en: 'Announce each transition aloud so examiners easily follow your structure and award top Coherence marks.',
            ne: 'प्रत्येक कार्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् ताकि परीक्षकले संरचना सजिलै पछ्याएर पूरा अंक दिऊन्।',
          },
          {
            label: { en: '3. Give concrete Q&A replies', ne: '३. प्रश्नोत्तरमा ठोस उदाहरण दिनुहोस्' },
            en: 'Acknowledge the question warmly (“Das ist eine sehr wichtige Frage …”) and deliver 2–3 focused sentences with practical examples.',
            ne: 'प्रश्नलाई सहजै सम्बोधन गरेर (“Das ist eine sehr wichtige Frage …”) २–३ स्पष्ट वाक्यमा व्यावहारिक उदाहरणसहित उत्तर दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte die bezahlte Elternzeit gesetzlich zu gleichen Teilen zwischen beiden Elternteilen aufgeteilt werden müssen?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob eine gesetzliche Fünfzig-zu-fünfzig-Aufteilung der bezahlten Elternzeit sinnvoll ist oder nicht.',
            cue: 'Ich spreche mich klar dafür aus … / Ich stehe einer starren Pflicht kritisch gegenüber …',
          },
          {
            head: '2. Chancengleichheit & Rollenwandel (Pro)',
            prompt: 'Faire Karrierechancen für Frauen · stärkere Bindung der Väter ans Kind · klare Rückendeckung gegenüber Vorgesetzten.',
            cue: 'Gleichberechtigung · Kulturwandel im Betrieb',
          },
          {
            head: '3. Wahlfreiheit & Sonderfälle (Kontra)',
            prompt: 'Eingriff in private Familienplanung · Einkommensverlust bei Gehaltsgefälle · Probleme für Selbstständige, Kleinbetriebe und Alleinerziehende.',
            cue: 'Selbstbestimmung · wirtschaftliche Realität',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf ein praktikables Modell.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Aber greift eine starre gesetzliche Pflicht nicht viel zu tief ins Privatleben ein? Wenn ein Elternteil deutlich mehr verdient, verliert die Familie bei einer halben Aufteilung doch jeden Monat viel Geld!',
            en: 'Doesn’t a rigid legal mandate interfere far too deeply in private life? If one parent earns much more, splitting fifty-fifty costs the family a lot of money every month!',
            ne: 'तर कडा कानुनी बाध्यताले परिवारको निजी जीवनमा धेरै हस्तक्षेप गर्दैन र? एक जनाको तलब धेरै हुँदा आधा-आधा बाँड्दा परिवारलाई हरेक महिना ठूलो आर्थिक घाटा लाग्छ नि!',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Und was machen eigentlich Mütter, die länger stillen möchten, oder Selbstständige, die ihren kleinen Betrieb nicht einfach ein halbes Jahr zuschließen können?',
            en: 'And what about mothers who want to breastfeed longer, or self-employed parents who can’t simply shut their small business for half a year?',
            ne: 'अनि लामो समय बच्चालाई दूध खुवाउन चाहने आमा वा छ महिनासम्म आफ्नै सानो व्यवसाय बन्द गर्न नसक्ने स्वतन्त्र व्यवसायीले के गर्ने नि?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Denk auch an kleine Handwerksbetriebe mit fünf Mitarbeitenden: Wenn dort plötzlich ein Geselle sieben Monate fehlt, bricht doch die ganze Auftragsplanung zusammen.',
            en: 'Also think about small trade workshops with five employees: if a skilled technician is suddenly gone for seven months, the whole order schedule collapses.',
            ne: 'पाँच जना कर्मचारी भएका साना वर्कसपबारे पनि सोच्नुहोस् न — त्यहाँ एक जना दक्ष कामदार सात महिना नहुँदा पूरै कामको तालिका नै बिग्रन्छ।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen, Moritz. Ich spreche mich grundsätzlich dafür aus, dass der Gesetzgeber deutlich mehr bezahlte Elternzeit fest beiden Elternteilen reserviert. Freiwillige Appelle reichen seit Jahren nicht aus: Noch immer nehmen die meisten Väter bloß zwei Monate, während Mütter langfristig berufliche Nachteile und geringere Renten in Kauf nehmen. Eine verbindliche Regelung gibt zudem auch Vätern im Betrieb endlich den Rücken frei, längere Familienzeit ohne Rechtfertigungsdruck einzufordern.',
            marks: [
              ['dass der Gesetzgeber deutlich mehr bezahlte Elternzeit fest beiden Elternteilen reserviert', 'answer'],
              ['gibt zudem auch Vätern im Betrieb endlich den Rücken frei', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Das Ziel von mehr Gleichberechtigung teile ich absolut, Lakshmi, aber eine starre Fünfzig-zu-fünfzig-Pflicht geht mir zu weit. Jede Familie lebt in einer anderen Situation: Wenn ein Partner deutlich mehr verdient, drohen empfindliche finanzielle Einbußen, und auch die Stillzeit in den ersten Monaten lässt sich nicht einfach gesetzlich aufteilen. Solche Entscheidungen sollten Paare selbst treffen dürfen.',
            marks: [
              ['Das Ziel von mehr Gleichberechtigung teile ich absolut', 'clue'],
              ['eine starre Fünfzig-zu-fünfzig-Pflicht geht mir zu weit', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du sehr reale Bedenken an – natürlich darf kein Gesetz Familien in finanzielle Not stürzen oder die Stillzeit ignorieren. Allerdings sollten wir fragen, warum ein Gehaltsunterschied überhaupt dauerhaft bestehen bleibt: Genau weil Frauen heute fast allein die langen Babypausen übernehmen, steigen sie seltener auf. Beispiele aus Island und Schweden zeigen, dass sich die Einkommen der Partner langfristig angleichen, sobald nicht übertragbare Partnermonate normal werden.',
            marks: [
              ['Da sprichst du sehr reale Bedenken an', 'clue'],
              ['Beispiele aus Island und Schweden zeigen, dass sich die Einkommen der Partner langfristig angleichen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Das skandinavische Beispiel leuchtet mir ein. Trotzdem darf man Sonderfälle nicht vergessen: Was passiert mit Alleinerziehenden, mit Selbstständigen, die ihre Kundschaft verlieren würden, oder mit kleinen Handwerksbetrieben, die kaum eine siebenmonatige Vertretung finanzieren können?',
            marks: [
              ['Das skandinavische Beispiel leuchtet mir ein', 'clue'],
              ['Alleinerziehenden, mit Selbstständigen, die ihre Kundschaft verlieren würden', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das überzeugt mich vollständig – eine starre Einheitsregel ohne Spielraum wäre tatsächlich ungerecht. Wie wäre folgender Kompromiss: Statt einer starren Sieben-zu-sieben-Aufteilung führen wir ein flexibles Modell mit vier festen, nicht übertragbaren Monaten pro Elternteil ein, während die restlichen sechs Monate völlig frei aufteilbar bleiben – zum Beispiel für die Stillzeit oder Selbstständige. Gleichzeitig erhalten Alleinerziehende garantiert den vollen Anspruch, und kleine Betriebe bekommen unbürokratische Vertretungszuschüsse.',
            marks: [
              ['Das überzeugt mich vollständig', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['vier festen, nicht übertragbaren Monaten pro Elternteil ein, während die restlichen sechs Monate völlig frei aufteilbar bleiben', 'answer'],
              ['Alleinerziehende garantiert den vollen Anspruch, und kleine Betriebe bekommen unbürokratische Vertretungszuschüsse', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Mit diesem Mittelweg bin ich vollkommen einverstanden! Vier feste Monate pro Seite setzen einen starken Impuls für echten Rollenwandel, gleichzeitig behalten Familien genug Freiheit für ihre individuelle Lebenslage, und weder Alleinerziehende noch Kleinbetriebe werden benachteiligt. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Mittelweg bin ich vollkommen einverstanden', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction scores when you directly validate your partner’s last objection (“Da sprichst du sehr reale Bedenken an …”, “Das überzeugt mich vollständig …”) before countering and steering smoothly toward a nuanced compromise.',
          ne: 'साथीको भर्खरैको तर्क स्वीकारेर (“Da sprichst du sehr reale Bedenken an …”, “Das überzeugt mich vollständig …”) जवाफ फर्काए र व्यावहारिक सम्झौतामा पुगे B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong reasons for your side, 2 objections your partner will likely raise, and 1 balanced middle-ground solution during prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ बीचको सन्तुलित समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Bounce every turn', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Keep turns concise (30–40 seconds), pick up your partner’s exact point first, and then add your counterargument.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क थप्नुहोस्।',
          },
          {
            label: { en: '3. Seal the compromise', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, offer a realistic middle path (“Wie wäre folgender Kompromiss …”) so both speakers close with clear agreement.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_24
