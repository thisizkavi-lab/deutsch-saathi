// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 30
// Theme: Lebenslanges Lernen & Persönliche Zukunft
//   (Sabbatical & berufliche Auszeit, Quereinstieg mit 40+, Mikro-Zertifikate statt Masterstudium,
//    Auslandsjahr nach der Ausbildung, Bildungsurlaub-Richtlinie)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_30 = {
  id: 'b2-30',
  level: 'b2',
  title: 'Übungssatz 30 · Lebenslanges Lernen & Persönliche Zukunft',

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
            prompt: 'Die Weiterbildungsberatung der Volkshochschule kostet für Berufstätige eine feste Gebühr.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wann finden die neuen Online-Sprechstunden zur Kursauswahl statt?',
            options: [
              { key: 'a', label: 'a', text: 'Montagmorgen ab acht Uhr.' },
              { key: 'b', label: 'b', text: 'Mittwochmittag in der Pause.' },
              { key: 'c', label: 'c', text: 'Donnerstagabend ab achtzehn Uhr.' },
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
                speaker: 'Daniel',
                gender: 'male',
                de: 'Ich habe gehört, dass du ab Oktober wirklich ein viermonatiges Sabbatical nimmst, Miriam! Fliegst du dann einmal quer um den Globus, so richtig mit Strand und Fernreisen?',
                marks: [
                  ['ein viermonatiges Sabbatical nimmst', 'clue'],
                  ['einmal quer um den Globus, so richtig mit Strand und Fernreisen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Alle fragen mich das zuerst, aber darauf habe ich überhaupt keine Lust. Ich bleibe ganz bewusst in Europa, helfe sechs Wochen lang bei der Ernte auf einem ökologischen Weingut in Österreich und besuche danach einen mehrwöchigen Tischlerkurs im Schwarzwald. Ich möchte einfach mal wieder mit den Händen arbeiten, statt nur vor Tabellen zu sitzen.',
                marks: [
                  ['darauf habe ich überhaupt keine Lust', 'answer'],
                  ['bleibe ganz bewusst in Europa, helfe sechs Wochen lang bei der Ernte auf einem ökologischen Weingut in Österreich und besuche danach einen mehrwöchigen Tischlerkurs', 'clue'],
                ],
              },
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Das klingt wunderbar geerdet. War es denn schwer, das im Büro durchzusetzen? Bei uns tun sich manche Vorgesetzte ja schwer mit solchen Wünschen.',
                marks: [
                  ['tun sich manche Vorgesetzte ja schwer', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Unsere Abteilungsleiterin war tatsächlich sofort begeistert, und die Lohnbuchhaltung hatte die Gehaltsaufteilung über mein Zeitwertkonto innerhalb einer Woche sauber durchgerechnet. Wirklich zäh war allein die Suche nach einer passenden Vertretung für meine drei laufenden Großkundenprojekte – das hat uns fast drei Monate gekostet.',
                marks: [
                  ['Unsere Abteilungsleiterin war tatsächlich sofort begeistert', 'trap'],
                  ['die Lohnbuchhaltung hatte die Gehaltsaufteilung über mein Zeitwertkonto innerhalb einer Woche sauber durchgerechnet', 'trap'],
                  ['Wirklich zäh war allein die Suche nach einer passenden Vertretung für meine drei laufenden Großkundenprojekte', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam möchte während ihres Sabbaticals eine längere Fernreise um die Welt unternehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erwartung-Korrektur-Falle',
                  en: 'Assumption-correction trap',
                  ne: 'अनुमान काट्ने जाल',
                },
                evidence: 'Alle fragen mich das zuerst, aber darauf habe ich überhaupt keine Lust. Ich bleibe ganz bewusst in Europa',
                explain: {
                  en: 'Daniel brings up a round-the-world trip, but Miriam rejects it immediately and says she is deliberately staying in Europe (Austria and the Black Forest).',
                  ne: 'Daniel ले विश्व भ्रमणको कुरा उठाउँछन्, तर Miriam ले त्यो मन नपर्ने भन्दै युरोपमै बसेर खेती र सिकर्मी तालिम गर्ने बताउँछिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was war bei der Vorbereitung von Miriams beruflicher Auszeit am schwierigsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Zustimmung ihrer direkten Vorgesetzten zu erhalten.' },
                  { key: 'b', label: 'b', text: 'Eine geeignete Vertretung für ihre laufenden Kundenprojekte zu organisieren.' },
                  { key: 'c', label: 'c', text: 'Die genaue Berechnung ihres Gehalts durch die Buchhaltung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Hürden-Falle',
                  en: 'Ruled-out hurdles trap',
                  ne: 'सजिलै मिलेका कुरा हटाउने जाल',
                },
                evidence: 'Wirklich zäh war allein die Suche nach einer passenden Vertretung für meine drei laufenden Großkundenprojekte – das hat uns fast drei Monate gekostet.',
                explain: {
                  en: 'Her boss supported the idea right away and payroll finished the calculation in a week. The only tough hurdle was finding cover for her three big client projects.',
                  ne: 'बोस तुरुन्तै राजी भइन् र लेखा शाखाले एक हप्तामै हिसाब निकाल्यो। मुख्य गाह्रो काम चाहिँ चलिरहेका ग्राहक प्रोजेक्टको सट्टा मान्छे खोज्नु थियो।',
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
                de: 'Guten Tag, Frau Yalçın. Ich bin vierundvierzig, habe fünfzehn Jahre lang eine kleine Buchhandlung geleitet und möchte jetzt in die Software-Qualitätssicherung wechseln. Muss ich dafür wirklich noch einmal ein dreijähriges Informatikstudium anfangen?',
                marks: [
                  ['noch einmal ein dreijähriges Informatikstudium anfangen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yalçın',
                gender: 'female',
                de: 'Nein, beruhigen Sie sich, Herr Brandt. Für einen Quereinstieg ab vierzig ist ein komplettes Vollzeitstudium in diesem Bereich meistens gar nicht nötig und dauert oft auch viel zu lange. Viele mittelständische Betriebe stellen ausdrücklich erfahrene Quereinsteigende ein, wenn sie eine solide, praxisnahe Weiterbildung von sechs bis neun Monaten nachweisen.',
                marks: [
                  ['Für einen Quereinstieg ab vierzig ist ein komplettes Vollzeitstudium in diesem Bereich meistens gar nicht nötig', 'answer'],
                  ['eine solide, praxisnahe Weiterbildung von sechs bis neun Monaten nachweisen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Das macht mir Mut! Soll ich dann am besten schon nächste Woche auf eigene Rechnung einen kurzen Abendkurs buchen oder mich erst einmal für ein unbezahltes Praktikum bewerben?',
                marks: [
                  ['auf eigene Rechnung einen kurzen Abendkurs buchen', 'trap'],
                  ['für ein unbezahltes Praktikum bewerben', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yalçın',
                gender: 'female',
                de: 'Weder noch. Privates Geld sollten Sie vorab nicht ausgeben, und längere unbezahlte Praktika führen in der IT-Branche selten direkt zu einer festen Stelle. Ich rate Ihnen stattdessen, heute gemeinsam mit mir einen Bildungsgutschein zu beantragen – damit finanziert die Arbeitsagentur einen anerkannten Vollzeitkurs, in dem bereits eine sechswöchige Praxisphase in einem Partnerbetrieb enthalten ist.',
                marks: [
                  ['Privates Geld sollten Sie vorab nicht ausgeben', 'trap'],
                  ['unbezahlte Praktika führen in der IT-Branche selten direkt zu einer festen Stelle', 'trap'],
                  ['Ich rate Ihnen stattdessen, heute gemeinsam mit mir einen Bildungsgutschein zu beantragen – damit finanziert die Arbeitsagentur einen anerkannten Vollzeitkurs, in dem bereits eine sechswöchige Praxisphase in einem Partnerbetrieb enthalten ist', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Laut der Beraterin brauchen ältere Quereinsteigende für die Software-Qualitätssicherung meist kein neues Vollzeitstudium.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Verneinungs-Genauigkeit',
                  en: 'Negation-match precision',
                  ne: 'नकारात्मक वाक्यको सही मिलान',
                },
                evidence: 'Für einen Quereinstieg ab vierzig ist ein komplettes Vollzeitstudium in diesem Bereich meistens gar nicht nötig',
                explain: {
                  en: 'Frau Yalçın clearly confirms that a full-time degree is usually unnecessary for career changers over 40; a 6-to-9-month practical training is typically enough.',
                  ne: 'Frau Yalçın ले ४० वर्ष नाघेका पेसा बदल्नेहरूका लागि पूरै पूर्णकालीन डिग्री आवश्यक नपर्ने स्पष्ट बताउँछिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt die Berufsberaterin Herrn Brandt als nächsten Schritt?',
                options: [
                  { key: 'a', label: 'a', text: 'Aus eigener Tasche sofort einen kurzen Abendkurs zu bezahlen.' },
                  { key: 'b', label: 'b', text: 'Zunächst ein mehrmonatiges unbezahltes Praktikum zu beginnen.' },
                  { key: 'c', label: 'c', text: 'Einen staatlich geförderten Kurs mit integrierter Praxisphase zu beantragen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Ausschluss-Falle',
                  en: '“Neither-nor” rejection trap',
                  ne: '“Weder noch” अस्वीकार जाल',
                },
                evidence: 'Ich rate Ihnen stattdessen, heute gemeinsam mit mir einen Bildungsgutschein zu beantragen – damit finanziert die Arbeitsagentur einen anerkannten Vollzeitkurs, in dem bereits eine sechswöchige Praxisphase in einem Partnerbetrieb enthalten ist.',
                explain: {
                  en: 'She rejects both self-funded evening classes and unpaid internships (“Weder noch”) and advises applying for a Bildungsgutschein covering a certified course with a six-week company placement.',
                  ne: 'उनले आफ्नै खर्चको बेलुकीको कक्षा र बिना तलबको इन्टर्नसिप दुवै अस्वीकार गर्दै सरकारी भाउचरबाट चल्ने प्रयोगात्मक तालिममा निवेदन दिन सुझाउँछिन्।',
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
                de: 'Ein Auslandsjahr nach der dualen Berufsausbildung galt lange als Ausnahme für wenige Mutige. Im Programm „Handwerk weltweit“ der regionalen Handwerkskammer sieht das inzwischen ganz anders aus. Unser Reporter Janek Weiß hat nachgefragt.',
                marks: [
                  ['Auslandsjahr nach der dualen Berufsausbildung', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als die Kammer das Stipendienprogramm vor vier Jahren startete, meldeten sich zunächst nur zwölf junge Gesellinnen und Gesellen, weil viele den Anschluss im Heimatbetrieb fürchteten. Heute gehen jedes Jahr bereits über neunzig frisch ausgebildete Fachkräfte für sechs bis zwölf Monate in Partnerbetriebe nach Frankreich, Norwegen oder Japan.',
                marks: [
                  ['meldeten sich zunächst nur zwölf junge Gesellinnen und Gesellen', 'trap'],
                  ['Heute gehen jedes Jahr bereits über neunzig frisch ausgebildete Fachkräfte', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Dass sich die Sprachkenntnisse der Teilnehmenden deutlich bessern und fast alle nach der vereinbarten Zeit wieder nach Deutschland zurückkehren, hatte die Programmleiterin erwartet. Am meisten erstaunt hat sie jedoch eine Zahl aus der Nachbefragung: Über achtzig Prozent der Rückkehrenden erhalten binnen eines Jahres bereits erste Führungs- oder Ausbilderaufgaben in ihren Betrieben, weil sie ungewohnte Arbeitsabläufe sicher beherrschen.',
                marks: [
                  ['Dass sich die Sprachkenntnisse der Teilnehmenden deutlich bessern und fast alle nach der vereinbarten Zeit wieder nach Deutschland zurückkehren, hatte die Programmleiterin erwartet', 'trap'],
                  ['Am meisten erstaunt hat sie jedoch eine Zahl aus der Nachbefragung: Über achtzig Prozent der Rückkehrenden erhalten binnen eines Jahres bereits erste Führungs- oder Ausbilderaufgaben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Zahl der Absolventinnen und Absolventen, die an dem Auslandsprogramm teilnehmen, ist in den letzten Jahren stark gestiegen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Damals-vs.-Heute-Entwicklung',
                  en: 'Start-vs.-today growth check',
                  ne: 'पहिले र अहिलेको संख्या तुलना',
                },
                evidence: 'meldeten sich zunächst nur zwölf junge Gesellinnen und Gesellen ... Heute gehen jedes Jahr bereits über neunzig frisch ausgebildete Fachkräfte',
                explain: {
                  en: 'Participation rose from just twelve graduates four years ago to more than ninety per year today.',
                  ne: 'चार वर्षअघि जम्मा १२ जना मात्र सहभागी हुन्थे, तर अहिले हरेक वर्ष ९० भन्दा बढी युवा विदेश जाने गरेका छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Programmleiterin bei der Auswertung am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass sehr viele Rückkehrende schnell Leitungs- oder Ausbilderaufgaben übernehmen.' },
                  { key: 'b', label: 'b', text: 'Dass fast niemand im Ausland seine Fremdsprachenkenntnisse verbessern konnte.' },
                  { key: 'c', label: 'c', text: 'Dass die Mehrheit nach dem Programm dauerhaft im Ausland bleibt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erwartet-vs.-Überraschend-Falle',
                  en: 'Expected-vs.-surprising trap',
                  ne: 'अपेक्षित र अचम्मको नतिजा छुट्याउने जाल',
                },
                evidence: 'Am meisten erstaunt hat sie jedoch eine Zahl aus der Nachbefragung: Über achtzig Prozent der Rückkehrenden erhalten binnen eines Jahres bereits erste Führungs- oder Ausbilderaufgaben in ihren Betrieben',
                explain: {
                  en: 'Better languages and returning home were expected (and options b and c flip those facts). Her true surprise was that over 80% quickly step into leadership or trainer roles.',
                  ne: 'भाषा सुध्रिने र स्वदेश फर्कने कुरा अपेक्षित थियो। ८०% भन्दा बढीले एक वर्षभित्रै नेतृत्व वा प्रशिक्षकको जिम्मा पाउनु सबैभन्दा अचम्मको कुरा रह्यो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Sag mal, Lakshmi, hast du dich jetzt eigentlich für den berufsbegleitenden Master in Datenanalyse eingeschrieben? Du wolltest dich doch im Frühjahr bewerben.',
                marks: [
                  ['für den berufsbegleitenden Master in Datenanalyse eingeschrieben', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Ich fand den Studienplan ehrlich gesagt super und hätte sogar einen kleinen Gebührenzuschuss bekommen. Trotzdem habe ich mich vorerst gegen den zweijährigen Master entschieden, weil ich mich beruflich nicht vier Semester lang an jeden Samstag binden will. Stattdessen mache ich gerade zwei kompakte Mikro-Zertifikate über jeweils zwölf Wochen. Wie lief denn dein großer kostenloser Online-Kurs?',
                marks: [
                  ['fand den Studienplan ehrlich gesagt super und hätte sogar einen kleinen Gebührenzuschuss bekommen', 'trap'],
                  ['Trotzdem habe ich mich vorerst gegen den zweijährigen Master entschieden', 'answer'],
                  ['mache ich gerade zwei kompakte Mikro-Zertifikate', 'clue'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Den habe ich nach der Hälfte leider abgebrochen. Die Plattform lief technisch einwandfrei, und die kurzen Zwischentests am Kapitelende waren auch gut machbar. Aber ohne feste Abgabefristen und ohne echte Rückmeldungen von einer Lehrperson habe ich die Lernvideos wegen dringender Büropflichten immer wieder auf Sonntagabend verschoben, bis ich irgendwann komplett raus war.',
                marks: [
                  ['Die Plattform lief technisch einwandfrei', 'trap'],
                  ['die kurzen Zwischentests am Kapitelende waren auch gut machbar', 'trap'],
                  ['ohne feste Abgabefristen und ohne echte Rückmeldungen von einer Lehrperson', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi beginnt in diesem Jahr ein zweijähriges berufsbegleitendes Masterstudium.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Interesse-vs.-Entscheidung-Falle',
                  en: 'Liking-vs.-deciding trap',
                  ne: 'मन परेको र अन्तिम निर्णय छुट्याउने जाल',
                },
                evidence: 'Trotzdem habe ich mich vorerst gegen den zweijährigen Master entschieden ... Stattdessen mache ich gerade zwei kompakte Mikro-Zertifikate',
                explain: {
                  en: 'Lakshmi liked the syllabus and even had a fee grant available, yet decided against the two-year master’s and chose two 12-week micro-credentials instead.',
                  ne: 'लक्ष्मीलाई कोर्स राम्रो लागेको थियो र छात्रवृत्ति पनि मिल्थ्यो, तर दुई वर्षको मास्टर्स छाडेर उनले १२ हप्ताका दुई छोटा सर्टिफिकेट कोर्स रोजिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat Tarek seinen kostenlosen Online-Kurs vorzeitig beendet?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die Kursplattform ständig technische Probleme machte.' },
                  { key: 'b', label: 'b', text: 'Weil ihm klare Fristen und persönliche Rückmeldungen fehlten.' },
                  { key: 'c', label: 'c', text: 'Weil ihm die kurzen Tests am Kapitelende zu schwierig waren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Ursachen-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Aber ohne feste Abgabefristen und ohne echte Rückmeldungen von einer Lehrperson habe ich die Lernvideos wegen dringender Büropflichten immer wieder auf Sonntagabend verschoben',
                explain: {
                  en: 'Tarek explicitly notes the platform ran smoothly and the quizzes were manageable. What derailed him was the lack of firm deadlines and real teacher feedback.',
                  ne: 'प्लेटफर्म राम्रो चलेको थियो र टेस्ट पनि सजिलै थियो। तोकिएको म्याद र शिक्षकको प्रत्यक्ष प्रतिक्रिया नहुँदा उनले कोर्स बीचमै छाडे।',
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
                de: 'Zum Abschluss noch ein Tipp aus der Stadt: Am Donnerstagabend lädt die Volkshochschule zu einer offenen Informationsveranstaltung rund um den gesetzlichen Bildungsurlaub ein. Referentin Sabine Meißner erklärt, worauf es ankommt.',
                marks: [
                  ['gesetzlichen Bildungsurlaub', 'clue'],
                ],
              },
              {
                speaker: 'Frau Meißner',
                gender: 'female',
                de: 'Viele Angestellte glauben noch immer, Bildungsurlaub dürfe man ausschließlich für eng fachbezogene Computer- oder Softwarekurse nutzen. Das ist ein weit verbreiteter Irrtum: Je nach Bundesland werden auch Sprachkurse, politische Bildung und Seminare zur Stressbewältigung voll anerkannt, während der Arbeitgeber das reguläre Gehalt weiterzahlt.',
                marks: [
                  ['dürfe man ausschließlich für eng fachbezogene Computer- oder Softwarekurse nutzen', 'trap'],
                  ['Das ist ein weit verbreiteter Irrtum: Je nach Bundesland werden auch Sprachkurse, politische Bildung und Seminare zur Stressbewältigung voll anerkannt', 'answer'],
                ],
              },
              {
                speaker: 'Frau Meißner',
                gender: 'female',
                de: 'Während wir im vergangenen Jahr vor allem die unterschiedlichen Gesetze der sechzehn Bundesländer verglichen haben, gehen wir an diesem Donnerstag ganz praktisch vor: Statt allgemeine Sprachreisen vorzustellen, formulieren wir Schritt für Schritt einen rechtssicheren Antrag und üben gute Antworten, falls Vorgesetzte wegen voller Terminkalender Bedenken anmelden.',
                marks: [
                  ['im vergangenen Jahr vor allem die unterschiedlichen Gesetze der sechzehn Bundesländer verglichen', 'trap'],
                  ['Statt allgemeine Sprachreisen vorzustellen', 'trap'],
                  ['formulieren wir Schritt für Schritt einen rechtssicheren Antrag und üben gute Antworten, falls Vorgesetzte wegen voller Terminkalender Bedenken anmelden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Gesetzlicher Bildungsurlaub kann nur für eng berufsbezogene Computerkurse bewilligt werden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Irrtum-Widerlegung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'Das ist ein weit verbreiteter Irrtum: Je nach Bundesland werden auch Sprachkurse, politische Bildung und Seminare zur Stressbewältigung voll anerkannt',
                explain: {
                  en: 'Frau Meißner calls that assumption a widespread myth: language courses, civic education, and stress-management seminars also qualify.',
                  ne: 'कम्प्युटर कोर्स मात्र मिल्छ भन्नु ठूलो भ्रम भएको उनले बताइन् — भाषा, नागरिक शिक्षा र तनाव व्यवस्थापन तालिम पनि मान्य हुन्छन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worauf liegt der Schwerpunkt der Veranstaltung am Donnerstagabend?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf einem detaillierten Vergleich der Gesetze aller sechzehn Bundesländer.' },
                  { key: 'b', label: 'b', text: 'Auf der Vorstellung günstiger Sprachreisen im Ausland.' },
                  { key: 'c', label: 'c', text: 'Auf dem korrekten Antrag und dem Umgang mit möglichen Einwänden im Betrieb.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorjahres- & Statt-Falle',
                  en: 'Last-year & “instead-of” trap',
                  ne: 'पोहोरको विषय र “Statt” शब्दको जाल',
                },
                evidence: 'formulieren wir Schritt für Schritt einen rechtssicheren Antrag und üben gute Antworten, falls Vorgesetzte wegen voller Terminkalender Bedenken anmelden.',
                explain: {
                  en: 'Comparing state laws was last year’s topic, and language trips are explicitly ruled out (“Statt …”). This Thursday focuses on writing a valid request and handling manager objections.',
                  ne: 'प्रदेशका कानुनको तुलना पोहोरको विषय थियो र भाषा यात्रा हुँदैन (“Statt”)। यसपालि सही निवेदन लेख्ने र हाकिमको आपत्ति सम्हाल्ने अभ्यास हुन्छ।',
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
          'Sie hören im Radio ein Interview mit der Arbeitsmarktexpertin Dr. Hannah Brenner über berufliche Neuorientierung und Quereinstieg ab vierzig Jahren. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viele Erwerbstätige wechseln laut der erwähnten Studie nach dem vierzigsten Lebensjahr noch einmal das Berufsfeld?',
          options: [
            { key: 'a', label: 'a', text: 'Etwa jede fünfte beschäftigte Person.' },
            { key: 'b', label: 'b', text: 'Weniger als fünf Prozent aller Beschäftigten.' },
            { key: 'c', label: 'c', text: 'Mehr als die Hälfte aller Fachkräfte.' },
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
                de: 'Willkommen bei „Arbeitswelt im Wandel“. Mein Gast heute ist die Arbeitsmarktforscherin Doktor Hannah Brenner. Eine neue Befragung zeigt, dass inzwischen rund jede fünfte beschäftigte Person in Deutschland nach dem vierzigsten Geburtstag noch einmal komplett die Branche wechselt. Flüchten die meisten vor der Automatisierung oder lockt vor allem ein höheres Gehalt?',
                marks: [
                  ['rund jede fünfte beschäftigte Person', 'clue'],
                  ['Flüchten die meisten vor der Automatisierung oder lockt vor allem ein höheres Gehalt', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Beides spielt in unseren Tiefeninterviews überraschend selten die Hauptrolle. Viele Menschen nehmen beim Neuanfang sogar vorübergehend etwas weniger Geld in Kauf, und nur ein kleiner Teil wurde durch neue Technik verdrängt. Der weitaus häufigste Auslöser ist das Gefühl, im bisherigen Beruf seit Jahren auf der Stelle zu treten und keinen echten Sinn mehr in den täglichen Aufgaben zu sehen.',
                marks: [
                  ['nehmen beim Neuanfang sogar vorübergehend etwas weniger Geld in Kauf', 'trap'],
                  ['nur ein kleiner Teil wurde durch neue Technik verdrängt', 'trap'],
                  ['Der weitaus häufigste Auslöser ist das Gefühl, im bisherigen Beruf seit Jahren auf der Stelle zu treten und keinen echten Sinn mehr in den täglichen Aufgaben zu sehen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Trotzdem zögern viele über Vierzigjährige, weil sie glauben, im Wettbewerb mit frisch ausgebildeten Mittzwanzigern keine Chance zu haben. Welche Stärken bringen Ältere denn tatsächlich mit?',
                marks: [
                  ['im Wettbewerb mit frisch ausgebildeten Mittzwanzigern', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Natürlich kennen Jüngere manchmal die allerneuesten Softwareprogramme schneller, und von Älteren zu erwarten, dass sie klaglos unbezahlte Überstunden leisten, wäre völlig verkehrt. Was Unternehmen an Quereinsteigenden mit zwanzig Jahren Berufspraxis jedoch enorm schätzen, ist ihre innere Ruhe in schwierigen Konflikten sowie die Fähigkeit, komplexe Arbeitsabläufe zuverlässig selbst zu organisieren.',
                marks: [
                  ['kennen Jüngere manchmal die allerneuesten Softwareprogramme schneller', 'trap'],
                  ['dass sie klaglos unbezahlte Überstunden leisten, wäre völlig verkehrt', 'trap'],
                  ['ihre innere Ruhe in schwierigen Konflikten sowie die Fähigkeit, komplexe Arbeitsabläufe zuverlässig selbst zu organisieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn diese Erfahrung so wertvoll ist – warum scheitern dann trotzdem noch so viele Wechselwillige schon in der Bewerbungsphase? Liegt es an fehlenden staatlichen Fördermitteln oder an mangelnden Online-Lernangeboten?',
                marks: [
                  ['fehlenden staatlichen Fördermitteln oder an mangelnden Online-Lernangeboten', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'An Kursen im Internet herrscht längst kein Mangel, und auch die öffentlichen Förderprogramme wurden zuletzt spürbar ausgebaut. Das größte Nadelöhr sitzt mitten in den Personalabteilungen: Viele Betriebe nutzen automatische Filter, die jede Bewerbung sofort aussortieren, wenn nicht exakt der klassische Ausbildungs- oder Studienabschluss im Lebenslauf steht – noch bevor ein Mensch die tatsächlichen Fähigkeiten überhaupt prüft.',
                marks: [
                  ['An Kursen im Internet herrscht längst kein Mangel', 'trap'],
                  ['auch die öffentlichen Förderprogramme wurden zuletzt spürbar ausgebaut', 'trap'],
                  ['Viele Betriebe nutzen automatische Filter, die jede Bewerbung sofort aussortieren, wenn nicht exakt der klassische Ausbildungs- oder Studienabschluss im Lebenslauf steht', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ein weiteres großes Thema ist das Geld. Viele Interessierte haben eine Familie oder laufende Kredite und fürchten einen deutlichen Gehaltseinbruch beim Einstieg in ein neues Feld.',
                marks: [
                  ['deutlichen Gehaltseinbruch', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Diese Sorge ist absolut legitim, denn einen pauschalen staatlichen Gehaltsausgleich über fünf Jahre gibt es natürlich nicht. Trotzdem rate ich davon ab, jede Stelle mit niedrigerem Startgehalt sofort abzulehnen. Unsere Verlaufsdaten zeigen klar: Wer sich vorher ein realistisches Finanzpolster für zwölf bis achtzehn Monate aufbaut, holt den anfänglichen Rückgang durch rasche Aufstiegsschritte meist innerhalb weniger Jahre wieder auf.',
                marks: [
                  ['einen pauschalen staatlichen Gehaltsausgleich über fünf Jahre gibt es natürlich nicht', 'trap'],
                  ['rate ich davon ab, jede Stelle mit niedrigerem Startgehalt sofort abzulehnen', 'trap'],
                  ['Wer sich vorher ein realistisches Finanzpolster für zwölf bis achtzehn Monate aufbaut, holt den anfänglichen Rückgang durch rasche Aufstiegsschritte meist innerhalb weniger Jahre wieder auf', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Können Sie ein konkretes Unternehmen nennen, bei dem die Integration von Quereinsteigenden besonders gut funktioniert?',
                marks: [
                  ['Integration von Quereinsteigenden', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Sehr gern. Ein kommunaler Pflegedienst in Bremen hat kürzlich viel Aufmerksamkeit bekommen – nicht etwa, weil dort auf fachliche Prüfungen verzichtet würde oder nur ehemalige Ärztinnen eingestellt werden. Vielmehr räumt der Betrieb neuen Quereinsteigenden sechs Monate lang feste bezahlte Lernzeiten im Dienstplan ein und stellt jeder Person eine erfahrene Patin zur Seite, die Fragen direkt im Alltag klärt.',
                marks: [
                  ['nicht etwa, weil dort auf fachliche Prüfungen verzichtet würde oder nur ehemalige Ärztinnen eingestellt werden', 'trap'],
                  ['räumt der Betrieb neuen Quereinsteigenden sechs Monate lang feste bezahlte Lernzeiten im Dienstplan ein und stellt jeder Person eine erfahrene Patin zur Seite', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss ein praktischer Rat für Hörerinnen und Hörer, die mit dem Gedanken an einen Neuanfang spielen, aber noch unsicher sind: Wie startet man am klügsten?',
                marks: [
                  ['noch unsicher sind: Wie startet man am klügsten', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Auf keinen Fall sollte man im Frust sofort kündigen und ins Blaue hinein Bewerbungen schreiben, und auch ein fünfjähriges Zweitstudium ist selten der erste Schritt. Viel sinnvoller ist ein realistischer Praxistest: Nutzen Sie einige Urlaubstage für kurze Hospitationen oder engagieren Sie sich ein paar Wochen ehrenamtlich in der Zielbranche, bevor Sie große Entscheidungen treffen.',
                marks: [
                  ['Auf keinen Fall sollte man im Frust sofort kündigen', 'trap'],
                  ['auch ein fünfjähriges Zweitstudium ist selten der erste Schritt', 'trap'],
                  ['Nutzen Sie einige Urlaubstage für kurze Hospitationen oder engagieren Sie sich ein paar Wochen ehrenamtlich in der Zielbranche', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was gibt laut Dr. Brenner am häufigsten den Anstoß für einen Berufswechsel ab vierzig?',
                options: [
                  { key: 'a', label: 'a', text: 'Die plötzliche Verdrängung des eigenen Arbeitsplatzes durch moderne Technik.' },
                  { key: 'b', label: 'b', text: 'Die Erwartung eines sofort deutlich höheren Monatsgehalts.' },
                  { key: 'c', label: 'c', text: 'Das Gefühl fehlenden Sinns und mangelnder Entwicklung im bisherigen Beruf.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Motive-Falle',
                  en: 'Ruled-out motives trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Der weitaus häufigste Auslöser ist das Gefühl, im bisherigen Beruf seit Jahren auf der Stelle zu treten und keinen echten Sinn mehr in den täglichen Aufgaben zu sehen.',
                explain: {
                  en: 'She rules out automation and higher pay as the primary drivers; the most common trigger is feeling stuck and losing a sense of meaning at work.',
                  ne: 'प्रविधिको डर र धेरै तलब मुख्य कारण होइनन्। पुरानै काममा प्रगतिको बाटो नदेख्नु र काममा अर्थ हराउनु मुख्य कारण हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welche Stärke schätzen Betriebe laut Dr. Brenner besonders an erfahrenen Quereinsteigenden?',
                options: [
                  { key: 'a', label: 'a', text: 'Gelassenheit in Konflikten und selbstständige Arbeitsorganisation.' },
                  { key: 'b', label: 'b', text: 'Schnelleres Beherrschen der allerneuesten Softwareprogramme.' },
                  { key: 'c', label: 'c', text: 'Höhere Bereitschaft zu regelmäßigen unbezahlten Überstunden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gruppen-Verwechslung-Falle',
                  en: 'Group-attribution trap',
                  ne: 'उमेर समूह साट्ने जाल',
                },
                evidence: 'ihre innere Ruhe in schwierigen Konflikten sowie die Fähigkeit, komplexe Arbeitsabläufe zuverlässig selbst zu organisieren.',
                explain: {
                  en: 'Newer software is attributed to younger hires, and unpaid overtime is rejected outright. Older switchers stand out for staying calm in conflicts and organizing complex workflows independently.',
                  ne: 'नयाँ सफ्टवेयर युवाले छिटो सिक्छन् र बिना तलबको ओभरटाइम गलत हो। अनुभवी व्यक्तिहरूको बलियो पक्ष विवादमा शान्त रहनु र जटिल काम आफैँ मिलाउनु हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Hindernis kritisiert Dr. Brenner im Bewerbungsprozess am schärfsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Fehlen bezahlbarer Online-Weiterbildungskurse.' },
                  { key: 'b', label: 'b', text: 'Starre Vorauswahl-Filter, die Bewerbungen ohne passenden Abschluss aussortieren.' },
                  { key: 'c', label: 'c', text: 'Die vollständige Streichung staatlicher Weiterbildungszuschüsse.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Engpässe-Falle',
                  en: 'Refuted-bottlenecks trap',
                  ne: 'खण्डन गरिएका बाधाको जाल',
                },
                evidence: 'Viele Betriebe nutzen automatische Filter, die jede Bewerbung sofort aussortieren, wenn nicht exakt der klassische Ausbildungs- oder Studienabschluss im Lebenslauf steht',
                explain: {
                  en: 'Online courses are plentiful and public grants were recently expanded; the real bottleneck is automated HR filters rejecting anyone without the exact traditional diploma.',
                  ne: 'अनलाइन कोर्स र सरकारी अनुदानको कमी छैन। मुख्य बाधा त परम्परागत डिग्री नमिलेकै भरमा निवेदन सुरुमै फाल्ने कम्पनीको स्वचालित फिल्टर हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie bewertet Dr. Brenner mögliche Gehaltseinbußen zu Beginn einer Neuorientierung?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit guter Rücklagenplanung lässt sich ein geringeres Startgehalt oft rasch ausgleichen.' },
                  { key: 'b', label: 'b', text: 'Wechselwillige sollten grundsätzlich kein niedrigeres Einstiegsgehalt akzeptieren.' },
                  { key: 'c', label: 'c', text: 'Der Staat übernimmt fünf Jahre lang den kompletten Einkommensunterschied.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-Rat-Falle',
                  en: 'Extreme-advice trap',
                  ne: 'अतिवादी सुझावको जाल',
                },
                evidence: 'Wer sich vorher ein realistisches Finanzpolster für zwölf bis achtzehn Monate aufbaut, holt den anfänglichen Rückgang durch rasche Aufstiegsschritte meist innerhalb weniger Jahre wieder auf.',
                explain: {
                  en: 'There is no five-year state wage top-up, and she advises against automatically rejecting lower starting pay: with a 12-to-18-month financial cushion, people usually catch up quickly.',
                  ne: 'सरकारले पाँच वर्ष तलब थपिदिने नियम छैन र कम सुरुवाती तलब सिधै अस्वीकार गर्नु हुँदैन। १२–१८ महिनाको बचत योजना बनाए केही वर्षमै कमाइ फेरि माथि उठ्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was macht das Beispiel des Bremer Pflegedienstes so erfolgreich?',
                options: [
                  { key: 'a', label: 'a', text: 'Er verzichtet bei Quereinsteigenden auf alle fachlichen Abschlussprüfungen.' },
                  { key: 'b', label: 'b', text: 'Er stellt ausschließlich ehemalige Ärztinnen aus Krankenhäusern ein.' },
                  { key: 'c', label: 'c', text: 'Er bietet bezahlte Lernzeiten im Dienstplan und persönliche Patinnen im Team.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Ausnahmen-Falle',
                  en: 'Negated-claims trap',
                  ne: '“nicht etwa” जाल',
                },
                evidence: 'räumt der Betrieb neuen Quereinsteigenden sechs Monate lang feste bezahlte Lernzeiten im Dienstplan ein und stellt jeder Person eine erfahrene Patin zur Seite',
                explain: {
                  en: 'She explicitly says the clinic does NOT skip exams or only hire former doctors; its success comes from paid study blocks on the roster and dedicated workplace mentors.',
                  ne: 'त्यहाँ परीक्षा हटाइएको वा पूर्व डाक्टर मात्र लिइएको होइन। ड्युटी समयमै तलबसहित पढ्ने समय र अनुभवी सहयोगी (Patin) दिनु नै सफलताको कारण हो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welchen ersten Schritt empfiehlt Dr. Brenner unentschlossenen Interessierten?',
                options: [
                  { key: 'a', label: 'a', text: 'Sofort zu kündigen, um sich in Ruhe überall zu bewerben.' },
                  { key: 'b', label: 'b', text: 'Den Wunschberuf über kurze Hospitationen oder Ehrenamt praktisch zu testen.' },
                  { key: 'c', label: 'c', text: 'Zuerst ein reguläres fünfjähriges Zweitstudium aufzunehmen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Wege-Falle',
                  en: 'Rejected-paths trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Nutzen Sie einige Urlaubstage für kurze Hospitationen oder engagieren Sie sich ein paar Wochen ehrenamtlich in der Zielbranche, bevor Sie große Entscheidungen treffen.',
                explain: {
                  en: 'She warns strongly against quitting in frustration and calls a 5-year degree rarely the right first step, advising short job shadowing or volunteering to test the field first.',
                  ne: 'रिसको झोँकमा जागिर छाड्नु र सिधै पाँच वर्षे पढाइ थाल्नु दुवै गलत हो। पहिला छोटो अवलोकन (Hospitation) वा स्वयंसेवाबाट नयाँ क्षेत्र जाँच्नुपर्छ।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Mikro-Zertifikate statt Masterstudium – wie wertvoll sind kurze Weiterbildungsabschlüsse?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Albers (a), Prof. Dr. Matthias Krug (b) oder die Personalleiterin Svenja Hartmann (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Gesprächsrunde zum Thema Mikro-Zertifikate?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
            { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Krug (Hochschuldekan)' },
            { key: 'c', label: 'c', text: 'Svenja Hartmann (Personalleiterin)' },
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
                de: 'Guten Abend zu unserer Diskussionsrunde „Karriere neu denken“. Bei mir im Studio sind Professor Matthias Krug, Dekan an einer technischen Hochschule, und Svenja Hartmann, Personalleiterin eines mittelständischen Softwareunternehmens. Frau Hartmann, haben kurze Mikro-Zertifikate in Ihren Bewerbungsgesprächen überhaupt eine realistische Chance gegen den klassischen Master?',
                marks: [
                  ['haben kurze Mikro-Zertifikate in Ihren Bewerbungsgesprächen überhaupt eine realistische Chance', 'clue'],
                ],
              },
              {
                speaker: 'Svenja Hartmann (Personalleiterin)',
                gender: 'female',
                de: 'Absolut, das erleben wir fast jede Woche. Erst im vergangenen Jahr haben wir zwei Datenanalystinnen fest eingestellt, die keinen Masterabschluss, dafür aber zwei anspruchsvolle achtwöchige Zertifikate und überzeugende eigene Projektbeispiele mitbrachten. Im Arbeitsalltag zählt für uns, ob jemand reale Probleme lösen kann.',
                marks: [
                  ['haben wir zwei Datenanalystinnen fest eingestellt, die keinen Masterabschluss, dafür aber zwei anspruchsvolle achtwöchige Zertifikate und überzeugende eigene Projektbeispiele mitbrachten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Matthias Krug',
                gender: 'male',
                de: 'Für konkrete Tagesaufgaben mag das kurzfristig passen, Frau Hartmann, aber ich sehe eine deutliche Gefahr, wenn wir akademische Abschlüsse vorschnell für veraltet erklären. Ein sechswöchiger Online-Kurs vermittelt zwar ein aktuelles Werkzeug, doch ein richtiges Studium schult methodisches Denken und tiefes Grundlagenwissen, das auch in zehn Jahren noch trägt, wenn heutige Programme längst verschwunden sind.',
                marks: [
                  ['Ein sechswöchiger Online-Kurs vermittelt zwar ein aktuelles Werkzeug', 'trap'],
                  ['ein richtiges Studium schult methodisches Denken und tiefes Grundlagenwissen, das auch in zehn Jahren noch trägt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Da muss ich schmunzeln, denn ich habe vor fünf Jahren selbst eine ziemlich teure Lektion gelernt. Damals zahlte ich eintausendachthundert Euro für einen abendlichen Zertifikatskurs im digitalen Redaktionsmanagement – und bei meiner nächsten Bewerbung kannte kein einziger Chefredakteur den Anbieter, sodass das Dokument praktisch wertlos blieb.',
                marks: [
                  ['zahlte ich eintausendachthundert Euro für einen abendlichen Zertifikatskurs im digitalen Redaktionsmanagement – und bei meiner nächsten Bewerbung kannte kein einziger Chefredakteur den Anbieter, sodass das Dokument praktisch wertlos blieb', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Hartmann (Personalleiterin)',
                gender: 'female',
                de: 'Genau dieses Wildwuchs-Problem treibt uns in den Personalabteilungen derzeit um! Jede Woche flattern hunderte bunte Online-Abzeichen auf meinen Tisch, ohne dass klar wird, wie viele Lernstunden dahinterstehen. Deshalb fordere ich dringend ein einheitliches staatliches Qualitätssiegel für digitale Kurzabschlüsse mit klaren Prüfungsstandards.',
                marks: [
                  ['fordere ich dringend ein einheitliches staatliches Qualitätssiegel für digitale Kurzabschlüsse mit klaren Prüfungsstandards', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Matthias Krug',
                gender: 'male',
                de: 'Ein verlässliches Gütesiegel unterstütze ich sofort. Noch weiter führt aus meiner Sicht aber ein anderes Modell, das wir an unserer Fakultät gerade erproben: stapelbare Hochschulmodule. Berufstätige belegen nach Bedarf einzelne geprüfte Zertifikate und können vier oder fünf dieser Bausteine über einige Jahre hinweg vollständig auf einen regulären Masterabschluss anrechnen lassen.',
                marks: [
                  ['Ein verlässliches Gütesiegel unterstütze ich sofort', 'trap'],
                  ['stapelbare Hochschulmodule. Berufstätige belegen nach Bedarf einzelne geprüfte Zertifikate und können vier oder fünf dieser Bausteine über einige Jahre hinweg vollständig auf einen regulären Masterabschluss anrechnen lassen', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Hartmann (Personalleiterin)',
                gender: 'female',
                de: 'Das wäre tatsächlich das Beste aus beiden Welten! Unsere Entwicklerinnen könnten sofort das passende Modul wählen und sich dennoch langfristig einen anerkannten Hochschulgrad erarbeiten.',
                marks: [
                  ['Das wäre tatsächlich das Beste aus beiden Welten', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Bleibt noch die Frage, warum Weiterbildung in kleineren Betrieben oft trotzdem liegen bleibt. Ich habe vor der Sendung eine aktuelle Befragung der Industrie- und Handelskammer gelesen: Demnach scheitern kleine und mittlere Betriebe heute gar nicht so sehr an den Kursgebühren, sondern vor allem daran, dass sie ihre Fachkräfte bei voller Auftragslage kaum für Lernzeiten entbehren können.',
                marks: [
                  ['scheitern kleine und mittlere Betriebe heute gar nicht so sehr an den Kursgebühren, sondern vor allem daran, dass sie ihre Fachkräfte bei voller Auftragslage kaum für Lernzeiten entbehren können', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Hartmann (Personalleiterin)',
                gender: 'female',
                de: 'Das unterschreibe ich sofort – genau deshalb brauchen wir flexible kleine Einheiten, die sich realistisch in den Wochenplan einbauen lassen.',
                marks: [
                  ['flexible kleine Einheiten, die sich realistisch in den Wochenplan einbauen lassen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Matthias Krug',
                gender: 'male',
                de: 'Solange Hochschulen und Unternehmen dabei hohe fachliche Standards gemeinsam bewahren, gewinnen am Ende alle Beteiligten.',
                marks: [
                  ['hohe fachliche Standards gemeinsam bewahren', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer hat bereits Bewerberinnen mit Mikro-Zertifikaten anstelle eines Masterabschlusses eingestellt?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Krug (Hochschuldekan)' },
                  { key: 'c', label: 'c', text: 'Svenja Hartmann (Personalleiterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Praxis-Zuordnung',
                  en: 'Workplace-practice attribution',
                  ne: 'व्यावहारिक अनुभव चिन्ने प्रश्न',
                },
                evidence: 'Erst im vergangenen Jahr haben wir zwei Datenanalystinnen fest eingestellt, die keinen Masterabschluss, dafür aber zwei anspruchsvolle achtwöchige Zertifikate und überzeugende eigene Projektbeispiele mitbrachten.',
                explain: {
                  en: 'HR head Svenja Hartmann explains that her company hired two data analysts last year based on rigorous 8-week certificates and strong project portfolios.',
                  ne: 'HR प्रमुख Svenja Hartmann ले मास्टर्स नभएको तर आठ हप्ताका दुई कडा सर्टिफिकेट र बलियो प्रोजेक्ट भएका दुई जनालाई जागिर दिएको बताउँछिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer bezweifelt, dass kurze Kurse langfristig tragfähiges Grundlagenwissen ersetzen können?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Krug (Hochschuldekan)' },
                  { key: 'c', label: 'c', text: 'Svenja Hartmann (Personalleiterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zugeständnis-dann-Warnung-Falle',
                  en: 'Concession-then-warning trap',
                  ne: 'सुरुमा सहमति जनाएर चेतावनी दिने जाल',
                },
                evidence: 'Ein sechswöchiger Online-Kurs vermittelt zwar ein aktuelles Werkzeug, doch ein richtiges Studium schult methodisches Denken und tiefes Grundlagenwissen, das auch in zehn Jahren noch trägt',
                explain: {
                  en: 'Prof. Krug concedes that short courses teach current tools, yet insists a full degree builds methodological thinking and foundations that stay valid in ten years.',
                  ne: 'Prof. Krug ले छोटा कोर्सले अहिलेको टुल मात्र सिकाउने तर पूर्ण पढाइले १० वर्षपछि पनि काम लाग्ने गहिरो आधार तयार पार्ने तर्क गर्छन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer berichtet von einem selbst bezahlten Kurs, dessen Abschluss bei Bewerbungen kaum anerkannt wurde?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Krug (Hochschuldekan)' },
                  { key: 'c', label: 'c', text: 'Svenja Hartmann (Personalleiterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Überraschung',
                  en: 'Unexpected-host anecdote trap',
                  ne: 'प्रस्तोताको आफ्नै घटना जाल',
                },
                evidence: 'Damals zahlte ich eintausendachthundert Euro für einen abendlichen Zertifikatskurs im digitalen Redaktionsmanagement – und bei meiner nächsten Bewerbung kannte kein einziger Chefredakteur den Anbieter, sodass das Dokument praktisch wertlos blieb.',
                explain: {
                  en: 'Surprisingly, the moderator (Frau Albers) shares her own negative story of paying 1,800 euros for a certificate nobody in editorial rooms recognized.',
                  ne: 'प्रस्तोता Frau Albers आफैँले १,८०० युरो तिरेर गरेको सर्टिफिकेट कुनै सम्पादकले नचिनेको तीतो अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer verlangt ein einheitliches staatliches Qualitätssiegel für kurze digitale Abschlüsse?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Krug (Hochschuldekan)' },
                  { key: 'c', label: 'c', text: 'Svenja Hartmann (Personalleiterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति जनाउने र मूल माग राख्ने छुट्याउने जाल',
                },
                evidence: 'Deshalb fordere ich dringend ein einheitliches staatliches Qualitätssiegel für digitale Kurzabschlüsse mit klaren Prüfungsstandards.',
                explain: {
                  en: 'Prof. Krug agrees briefly right afterward, but it is Svenja Hartmann who urgently demands a unified state quality seal for short digital credentials.',
                  ne: 'Prof. Krug ले पछि समर्थन मात्र गर्छन्, तर स्पष्ट परीक्षा मापदण्डसहितको सरकारी गुणस्तर छापको माग Svenja Hartmann ले उठाएकी हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer regt an, mehrere kleinere Zertifikate schrittweise auf einen Hochschulabschluss anzurechnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Krug (Hochschuldekan)' },
                  { key: 'c', label: 'c', text: 'Svenja Hartmann (Personalleiterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Beifall-vs.-Vorschlag-Falle',
                  en: 'Praise vs. proposer trap',
                  ne: 'तारिफ गर्ने र प्रस्ताव राख्ने छुट्याउने जाल',
                },
                evidence: 'stapelbare Hochschulmodule. Berufstätige belegen nach Bedarf einzelne geprüfte Zertifikate und können vier oder fünf dieser Bausteine über einige Jahre hinweg vollständig auf einen regulären Masterabschluss anrechnen lassen.',
                explain: {
                  en: 'Svenja Hartmann applauds the idea, yet Prof. Krug is the one proposing stackable university modules that count toward a full master’s degree.',
                  ne: 'Svenja ले प्रस्तावको तारिफ गर्छिन्, तर छोटा मोड्युल जोड्दै मास्टर्समा गन्ने योजना Prof. Krug ले अघि सारेका हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer weist darauf hin, dass kleineren Firmen vor allem die Zeit und nicht das Geld für Kurse fehlt?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Krug (Hochschuldekan)' },
                  { key: 'c', label: 'c', text: 'Svenja Hartmann (Personalleiterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host data trap',
                  ne: 'अन्तिमतिरको प्रस्तोता तथ्यांक जाल',
                },
                evidence: 'Demnach scheitern kleine und mittlere Betriebe heute gar nicht so sehr an den Kursgebühren, sondern vor allem daran, dass sie ihre Fachkräfte bei voller Auftragslage kaum für Lernzeiten entbehren können.',
                explain: {
                  en: 'Near the end of the talk, the moderator cites a chamber-of-commerce survey showing small firms mainly lack spare staff time rather than course fees.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता आफैँले वाणिज्य संघको सर्वेक्षण उद्धृत गर्दै साना कम्पनीलाई शुल्कभन्दा समयको अभाव हुने बताउँछिन्।',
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
          'Sie hören einen Vortrag der Bildungsökonomin Dr. Clara Winter über lebenslanges Lernen in einer sich wandelnden Arbeitswelt. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Dr. Clara Winter ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei einer Erstsemester-Begrüßung an der Hochschule.' },
            { key: 'b', label: 'b', text: 'Bei einer Betriebsversammlung eines Logistikkonzerns.' },
            { key: 'c', label: 'c', text: 'Bei einer Fachtagung für berufliche Weiterbildung.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, herzlichen Dank für die Einladung zu dieser Fachtagung für berufliche Weiterbildung. Gleich zu Beginn möchte ich mit einem zähen Vorurteil aufräumen: Häufig heißt es, Menschen über fünfzig lernten schlicht zu langsam und hätten deshalb weniger Interesse an Kursen.',
                marks: [
                  ['Fachtagung für berufliche Weiterbildung', 'clue'],
                  ['Menschen über fünfzig lernten schlicht zu langsam und hätten deshalb weniger Interesse an Kursen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Aus der Gehirnforschung wissen wir längst das Gegenteil: Zwar lässt das reine Auswendiglernen einzelner Fakten leicht nach, doch verknüpfen ältere Beschäftigte neue Inhalte deutlich souveräner mit ihrer Erfahrung. Dass ihre Teilnahmequote dennoch niedriger liegt, hängt vor allem damit zusammen, dass Unternehmen ihre Weiterbildungsbudgets überwiegend in Mitarbeitende unter vierzig investieren.',
                marks: [
                  ['lässt das reine Auswendiglernen einzelner Fakten leicht nach', 'trap'],
                  ['dass Unternehmen ihre Weiterbildungsbudgets überwiegend in Mitarbeitende unter vierzig investieren', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Zudem sollten wir kritisch hinterfragen, wie Weiterbildung heute organisiert wird. Klassische zweitägige Seminare im Tagungshotel mit hunderten Folien sorgen zwar kurzfristig für Begeisterung. Wenn die Teilnehmenden am Montag aber sofort wieder im alten Stress versinken und das Gelernte nicht innerhalb von zwei Wochen praktisch anwenden, verflüchtigen sich rund achtzig Prozent der Inhalte erschreckend schnell.',
                marks: [
                  ['sorgen zwar kurzfristig für Begeisterung', 'trap'],
                  ['das Gelernte nicht innerhalb von zwei Wochen praktisch anwenden, verflüchtigen sich rund achtzig Prozent der Inhalte erschreckend schnell', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Deutlich nachhaltiger wirken einfache Modelle mitten im Betriebsalltag – etwa generationenübergreifende Lern-Tandems. Dabei zeigen jüngere Kolleginnen pragmatische Abkürzungen in digitalen Programmen, während erfahrene Fachkräfte ihren Blick für schwierige Kundengespräche und Krisensituationen teilen. Niemand spielt den allwissenden Lehrer, sondern beide Seiten profitieren auf Augenhöhe.',
                marks: [
                  ['generationenübergreifende Lern-Tandems', 'clue'],
                  ['zeigen jüngere Kolleginnen pragmatische Abkürzungen in digitalen Programmen, während erfahrene Fachkräfte ihren Blick für schwierige Kundengespräche und Krisensituationen teilen. Niemand spielt den allwissenden Lehrer, sondern beide Seiten profitieren auf Augenhöhe', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Wie stark feste Rahmenbedingungen zählen, zeigte auch eine Stuttgarter Betriebsstudie aus dem Jahr zweitausendfünfundzwanzig. Zwei Fertigungsteams erhielten Zugang zu exakt derselben digitalen Lernbibliothek. Während das erste Team nebenher in Eigenregie lernen sollte, bekam das zweite Team jeden Freitagvormittag zwei bezahlte Lernstunden fest im Schichtplan reserviert – mit dem Ergebnis, dass dort fast alle Module beendet wurden und die Fehlerquote in der Produktion spürbar sank.',
                marks: [
                  ['Zwei Fertigungsteams erhielten Zugang zu exakt derselben digitalen Lernbibliothek', 'clue'],
                  ['jeden Freitagvormittag zwei bezahlte Lernstunden fest im Schichtplan reserviert – mit dem Ergebnis, dass dort fast alle Module beendet wurden und die Fehlerquote in der Produktion spürbar sank', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Besonders nachdenklich stimmt mich jedoch die wachsende soziale Schere bei der Weiterbildung. Akademisch ausgebildete Fachkräfte nehmen im Schnitt dreimal so häufig an Fortbildungen teil wie Beschäftigte in Logistik, Einzelhandel oder Gebäudereinigung – und das, obwohl gerade einfache Routinetätigkeiten in den kommenden zehn Jahren am stärksten vom Wandel betroffen sind.',
                marks: [
                  ['wachsende soziale Schere bei der Weiterbildung', 'clue'],
                  ['obwohl gerade einfache Routinetätigkeiten in den kommenden zehn Jahren am stärksten vom Wandel betroffen sind', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Oft werde ich gefragt, ob personalisierte Lern-Apps mit künstlicher Intelligenz diese Lücke schließen können. Manche Kritiker befürchten ein völlig unpersönliches Lernen vor dem Bildschirm. Richtig eingesetzt helfen adaptive Programme jedoch gerade Menschen im Schichtdienst, weil sie in kurzen Etappen im eigenen Tempo üben können – vorausgesetzt, für komplexere Fragen stehen weiterhin echte menschliche Ansprechpersonen bereit.',
                marks: [
                  ['Manche Kritiker befürchten ein völlig unpersönliches Lernen vor dem Bildschirm', 'trap'],
                  ['helfen adaptive Programme jedoch gerade Menschen im Schichtdienst, weil sie in kurzen Etappen im eigenen Tempo üben können – vorausgesetzt, für komplexere Fragen stehen weiterhin echte menschliche Ansprechpersonen bereit', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Was können Berufstätige nun ganz persönlich für ihre eigene Zukunft tun? Statt hektisch jedem neuen Trend hinterherzujagen, empfehle ich eine feste jährliche Routine: Nehmen Sie sich einmal im Jahr ein ruhiges Wochenende für eine persönliche Kompetenz-Bilanz, notieren Sie drei Stärken Ihres Alltags, zwei Aufgaben, die an Bedeutung verlieren, und wählen Sie daraus genau ein realistisches Lernziel für die kommenden zwölf Monate.',
                marks: [
                  ['Statt hektisch jedem neuen Trend hinterherzujagen', 'trap'],
                  ['ein ruhiges Wochenende für eine persönliche Kompetenz-Bilanz, notieren Sie drei Stärken Ihres Alltags, zwei Aufgaben, die an Bedeutung verlieren, und wählen Sie daraus genau ein realistisches Lernziel für die kommenden zwölf Monate', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Clara Winter',
                gender: 'female',
                de: 'Lebenslanges Lernen darf weder zur anstrengenden Pflicht ständiger Selbstoptimierung verkommen noch allein auf den Schultern der Einzelnen lasten. Es gelingt dann am besten, wenn Betriebe, Staat und Beschäftigte Zeit und Kosten fair miteinander teilen, damit Neugier über ein vierzigjähriges Arbeitsleben hinweg lebendig bleibt. Vielen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['weder zur anstrengenden Pflicht ständiger Selbstoptimierung verkommen noch allein auf den Schultern der Einzelnen lasten', 'trap'],
                  ['wenn Betriebe, Staat und Beschäftigte Zeit und Kosten fair miteinander teilen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Worauf führt Dr. Winter die niedrigere Weiterbildungsquote älterer Beschäftigter vor allem zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Unternehmen geben ihre Förderbudgets vorwiegend für jüngere Mitarbeitende aus.' },
                  { key: 'b', label: 'b', text: 'Ältere Berufstätige können neue Zusammenhänge kaum noch mit Erfahrung verbinden.' },
                  { key: 'c', label: 'c', text: 'Ab fünfzig Jahren verschwindet das Interesse an fachlichen Kursen fast vollständig.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorurteil-vs.-Ursache-Falle',
                  en: 'Stereotype-vs.-cause trap',
                  ne: 'भ्रम र वास्तविक कारण छुट्याउने जाल',
                },
                evidence: 'Dass ihre Teilnahmequote dennoch niedriger liegt, hängt vor allem damit zusammen, dass Unternehmen ihre Weiterbildungsbudgets überwiegend in Mitarbeitende unter vierzig investieren.',
                explain: {
                  en: 'She debunks the claim that people over 50 cannot learn or lack interest; the main reason is that employers spend most training budgets on staff under 40.',
                  ne: '५० कटेका मान्छे सिक्न सक्दैनन् भन्ने धारणा गलत हो। मुख्य कारण त कम्पनीहरूले तालिमको बजेट धेरैजसो ४० वर्षमुनिका कर्मचारीमा खर्च गर्नु हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Was bemängelt die Referentin an klassischen zweitägigen Tagungsseminaren?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie lösen bei den Teilnehmenden überhaupt keine Motivation aus.' },
                  { key: 'b', label: 'b', text: 'Sie dauern für berufstätige Eltern deutlich zu viele Wochen.' },
                  { key: 'c', label: 'c', text: 'Ohne zeitnahe Anwendung im Arbeitsalltag geht das Wissen schnell wieder verloren.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwar-aber-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … aber” मोडको जाल',
                },
                evidence: 'Wenn die Teilnehmenden am Montag aber sofort wieder im alten Stress versinken und das Gelernte nicht innerhalb von zwei Wochen praktisch anwenden, verflüchtigen sich rund achtzig Prozent der Inhalte erschreckend schnell.',
                explain: {
                  en: 'Two-day hotel seminars do spark brief enthusiasm, yet roughly 80% of the content disappears quickly if not applied at work within two weeks.',
                  ne: 'दुई दिने सेमिनारले एकछिन उत्साह त दिन्छ, तर दुई हप्ताभित्र काममा प्रयोग नभए करिब ८०% सिकाइ छिट्टै हराएर जान्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Worin sieht Dr. Winter die besondere Stärke generationenübergreifender Lern-Tandems?',
                options: [
                  { key: 'a', label: 'a', text: 'Erfahrene Mitarbeitende übernehmen allein die Rolle strenger Lehrkräfte.' },
                  { key: 'b', label: 'b', text: 'Jüngere und ältere Kolleginnen tauschen unterschiedliche Fähigkeiten auf Augenhöhe aus.' },
                  { key: 'c', label: 'c', text: 'Sie ersetzen sämtliche formalen Prüfungen in Ausbildungsberufen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Verzerrung-Falle',
                  en: 'One-way-role distortion trap',
                  ne: 'एक्लो भूमिका देखाउने जाल',
                },
                evidence: 'zeigen jüngere Kolleginnen pragmatische Abkürzungen in digitalen Programmen, während erfahrene Fachkräfte ihren Blick für schwierige Kundengespräche und Krisensituationen teilen. Niemand spielt den allwissenden Lehrer, sondern beide Seiten profitieren auf Augenhöhe.',
                explain: {
                  en: 'Nobody acts as the all-knowing teacher; younger staff share digital shortcuts while experienced workers share client and crisis skills as equals.',
                  ne: 'यहाँ कोही एक्लो शिक्षक हुँदैन — युवाले डिजिटल तरिका सिकाउँछन् भने अनुभवीले ग्राहक र संकट व्यवस्थापनको सीप बराबरी स्तरमा बाँड्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Welches Ergebnis brachte die Stuttgarter Betriebsstudie von 2025?',
                options: [
                  { key: 'a', label: 'a', text: 'Fest eingeplante bezahlte Lernstunden führten zu höheren Abschlüssen und weniger Fehlern.' },
                  { key: 'b', label: 'b', text: 'Das Team ohne feste Lernzeiten beendete fast doppelt so viele Online-Module.' },
                  { key: 'c', label: 'c', text: 'Beide Gruppen lehnten die digitale Lernbibliothek nach kurzer Zeit ab.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gruppen-Tausch-Falle',
                  en: 'Control-vs.-study group swap',
                  ne: 'दुई समूहको नतिजा साट्ने जाल',
                },
                evidence: 'bekam das zweite Team jeden Freitagvormittag zwei bezahlte Lernstunden fest im Schichtplan reserviert – mit dem Ergebnis, dass dort fast alle Module beendet wurden und die Fehlerquote in der Produktion spürbar sank.',
                explain: {
                  en: 'Reserving two paid learning hours every Friday morning in the shift roster led to nearly full module completion and noticeably fewer production errors.',
                  ne: 'हरेक शुक्रबार बिहान दुई घण्टा तलबसहित पढ्ने समय छुट्याइएको टोलीले झन्डै सबै मोड्युल पूरा गर्‍यो र उत्पादनको गल्ती पनि घट्यो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Was beschreibt Dr. Winter als die „soziale Schere“ bei der Weiterbildung?',
                options: [
                  { key: 'a', label: 'a', text: 'Akademikerinnen finden immer seltener passende Kurse auf hohem Niveau.' },
                  { key: 'b', label: 'b', text: 'Beschäftigte in stark bedrohten Routineberufen nutzen Fortbildungen am seltensten.' },
                  { key: 'c', label: 'c', text: 'Mitarbeitende in Logistik und Handel nehmen dreimal häufiger an Kursen teil.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlen-Umkehr-Falle',
                  en: 'Ratio-reversal trap',
                  ne: 'अनुपात उल्ट्याउने जाल',
                },
                evidence: 'Akademisch ausgebildete Fachkräfte nehmen im Schnitt dreimal so häufig an Fortbildungen teil wie Beschäftigte in Logistik, Einzelhandel oder Gebäudereinigung – und das, obwohl gerade einfache Routinetätigkeiten in den kommenden zehn Jahren am stärksten vom Wandel betroffen sind.',
                explain: {
                  en: 'Option c flips the ratio: university graduates take courses three times more often, while workers in routine jobs facing the biggest disruption participate least.',
                  ne: 'विकल्प c ले अनुपात उल्ट्याएको छ। डिग्री भएकाहरूले तीन गुणा धेरै तालिम लिन्छन्, जबकि परिवर्तनको सबैभन्दा ठूलो जोखिममा रहेका नियमित कामदारहरू पछि परेका छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie beurteilt Dr. Winter adaptive Lern-Apps mit künstlicher Intelligenz?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie machen menschliche Lehrkräfte im Berufsleben künftig überflüssig.' },
                  { key: 'b', label: 'b', text: 'Sie eignen sich ausschließlich für Jugendliche mit schnellem Internetzugang.' },
                  { key: 'c', label: 'c', text: 'Sie nützen Schichtarbeitenden beim flexiblen Üben, solange persönliche Hilfe bleibt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Bedingungs-Genauigkeit („vorausgesetzt“)',
                  en: 'Conditional-approval check',
                  ne: 'सर्तसहितको समर्थन जाँच',
                },
                evidence: 'helfen adaptive Programme jedoch gerade Menschen im Schichtdienst, weil sie in kurzen Etappen im eigenen Tempo üben können – vorausgesetzt, für komplexere Fragen stehen weiterhin echte menschliche Ansprechpersonen bereit.',
                explain: {
                  en: 'She welcomes adaptive apps for shift workers learning at their own pace, strictly provided real human contacts stay available for deeper questions.',
                  ne: 'शिफ्टमा काम गर्नेलाई आफ्नै गतिमा सिक्न यस्ता एप उपयोगी छन्, तर जटिल प्रश्नका लागि वास्तविक मान्छे उपलब्ध हुनुपर्छ भन्ने उनको सर्त छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche jährliche Methode schlägt die Referentin Berufstätigen vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Einmal im Jahr eine persönliche Kompetenz-Bilanz mit einem klaren Lernziel zu erstellen.' },
                  { key: 'b', label: 'b', text: 'Jeden Monat mindestens drei neue Trend-Zertifikate gleichzeitig zu beginnen.' },
                  { key: 'c', label: 'c', text: 'Alle zwölf Monate präventiv den Arbeitgeber und die Branche zu wechseln.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Statt-Kontrast-Falle',
                  en: 'Rejected-hype contrast trap',
                  ne: '“Statt” विपरीत तुलनाको जाल',
                },
                evidence: 'Nehmen Sie sich einmal im Jahr ein ruhiges Wochenende für eine persönliche Kompetenz-Bilanz ... und wählen Sie daraus genau ein realistisches Lernziel für die kommenden zwölf Monate.',
                explain: {
                  en: 'Rather than chasing every trend, she recommends one quiet weekend each year for a personal skills review and picking one realistic 12-month learning goal.',
                  ne: 'हरेक नयाँ ट्रेन्डको पछि लाग्नुको सट्टा वर्षमा एकपटक शान्त शनिबार-आइतबार बसेर आफ्नै सीपको मूल्यांकन गरी एउटा स्पष्ट लक्ष्य तोक्न उनले सुझाएकी छन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist die zentrale Botschaft am Ende des Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Jede Person sollte die gesamte Verantwortung für Weiterbildung allein tragen.' },
                  { key: 'b', label: 'b', text: 'Zeit und Kosten für lebenslanges Lernen sollten fair zwischen Betrieben, Staat und Beschäftigten geteilt werden.' },
                  { key: 'c', label: 'c', text: 'Berufstätige sollten durch strenge Kontrollen zur ständigen Selbstoptimierung verpflichtet werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Schluss-Falle',
                  en: 'Neither-nor conclusion trap',
                  ne: '“weder … noch” निष्कर्षको जाल',
                },
                evidence: 'Es gelingt dann am besten, wenn Betriebe, Staat und Beschäftigte Zeit und Kosten fair miteinander teilen, damit Neugier über ein vierzigjähriges Arbeitsleben hinweg lebendig bleibt.',
                explain: {
                  en: 'She rejects both stressful self-optimization mandates and dumping the whole burden on individuals, calling for fair cost and time sharing among employers, the state, and workers.',
                  ne: 'एक्लै कर्मचारीमाथि भार थोपर्ने वा दबाबमा राख्ने दुवै गलत हुन्। कम्पनी, राज्य र कर्मचारीबीच समय र खर्चको न्यायपूर्ण बाँडफाँट नै सही बाटो हो।',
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
      // LESEN TEIL 1 · Vier Standpunkte (Blogbeiträge a–d · Aufgaben 1–9)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vier Standpunkte',
        suggestedMin: 18,
        directionsDe:
          'Sie lesen in einem Berufs-Blog vier Beiträge zum Thema „Berufliche Auszeit oder Neuanfang – wie gelingt der Schnitt im Arbeitsleben?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person leitet selbst einen kleinen Handwerksbetrieb?',
          options: [
            { key: 'a', label: 'a', text: 'Nadine' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Henning' },
            { key: 'd', label: 'd', text: 'Tanja' },
          ],
          answer: 'd',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Berufliche Auszeit & Neuorientierung',
            cards: [
              {
                key: 'a',
                title: 'Nadine (36, Projektleiterin in einer Werbeagentur)',
                meta: 'Berufsforum · vor 4 Stunden',
                de: 'Nach zehn rastlosen Jahren habe ich mir eine sechsmonatige unbezahlte Auszeit gegönnt – drei Monate Wandern in Portugal und drei Monate ruhiges Sortieren zu Hause. Viele dachten, ich würde danach komplett kündigen, doch ich bin tatsächlich zu derselben Agentur zurückgekehrt; allerdings arbeite ich dort seither in einer Vier-Tage-Woche und lasse das Diensthandy ab achtzehn Uhr konsequent aus. Am härtesten war die lange Vorbereitungszeit: Um die Pause ohne Schulden zu finanzieren, musste ich fast vier Jahre lang streng sparen und auf größere Urlaube verzichten. Eines weiß ich heute sicher: Eine Auszeit allein repariert gar nichts, wenn man danach in denselben Überstunden-Alltag zurückfällt.',
                marks: [
                  ['bin tatsächlich zu derselben Agentur zurückgekehrt; allerdings arbeite ich dort seither in einer Vier-Tage-Woche und lasse das Diensthandy ab achtzehn Uhr konsequent aus', 'answer'],
                  ['musste ich fast vier Jahre lang streng sparen und auf größere Urlaube verzichten', 'answer'],
                  ['Eine Auszeit allein repariert gar nichts, wenn man danach in denselben Überstunden-Alltag zurückfällt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (29, Gesundheits- und Krankenpflegerin)',
                meta: 'Berufsforum · gestern',
                de: 'Nach meiner Ausbildung und vier Jahren auf einer Krankenhausstation nutzte ich ein Stipendium für eine zehnmonatige Fachphase in einer Rehabilitationsklinik in der Schweiz und absolviere nun berufsbegleitend die Weiterbildung zur Praxisanleiterin. Die neuen Abläufe im Ausland haben mein Selbstvertrauen enorm gestärkt und mir konkrete Ideen für ruhigere Schichtübergaben geliefert. Enttäuschend finde ich jedoch, dass viele kleinere Kliniken nach einer längeren Lernpause noch immer keine verbindliche Rückkehr auf die bisherige Station garantieren, was viele junge Kolleginnen abschreckt. Außerdem wird in der Debatte oft vergessen, dass Menschen mit familiären Pflegeaufgaben von klassischen mehrmonatigen Sabbaticals kaum profitieren können – sie brauchen stattdessen kürzere, bezahlte Weiterbildungsblöcke.',
                marks: [
                  ['zehnmonatige Fachphase in einer Rehabilitationsklinik in der Schweiz', 'clue'],
                  ['dass viele kleinere Kliniken nach einer längeren Lernpause noch immer keine verbindliche Rückkehr auf die bisherige Station garantieren', 'answer'],
                  ['dass Menschen mit familiären Pflegeaufgaben von klassischen mehrmonatigen Sabbaticals kaum profitieren können', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Henning (48, ehemaliger Bankkaufmann, heute Berufsschullehrer)',
                meta: 'Berufsforum · vor 2 Tagen',
                de: 'Mit fünfundvierzig habe ich nach zwei Jahrzehnten im Bankgeschäft die Reißleine gezogen, weil Filialschließungen und ständiger Verkaufsdruck mir jede Freude nahmen. Über ein staatliches Seiteneinstiegsprogramm unterrichtete ich bereits zwölf Stunden pro Woche an einer Berufsschule und holte parallel meine pädagogische Prüfung nach. Ehemalige Kollegen hielten mich für verrückt, weil ich bewusst auf ein spürbar höheres Gehalt und feste Prämien verzichtet habe – bereut habe ich den Schritt wegen des sinnvollen Alltags mit den Auszubildenden trotzdem keine Sekunde. Wirklich zermürbend war allein die Bürokratie am Anfang: Verschiedene Behörden brauchten ganze sieben Monate, um meine alten Zeugnisse formal zu prüfen, bevor mein Vertrag endlich unterschrieben werden konnte.',
                marks: [
                  ['bewusst auf ein spürbar höheres Gehalt und feste Prämien verzichtet habe', 'answer'],
                  ['bereut habe ich den Schritt wegen des sinnvollen Alltags mit den Auszubildenden trotzdem keine Sekunde', 'clue'],
                  ['Verschiedene Behörden brauchten ganze sieben Monate, um meine alten Zeugnisse formal zu prüfen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Tanja (41, Inhaberin einer kleinen Schreinerei mit acht Beschäftigten)',
                meta: 'Berufsforum · vor 5 Tagen',
                de: 'Als Chefin eines achtköpfigen Handwerksbetriebs befürworte ich lebenslanges Lernen ausdrücklich und übernehme regelmäßig die Kosten für Fachkurse meiner Tischlerinnen und Tischler. Wenn jedoch mitten in der sommerlichen Hochsaison gleich zwei erfahrene Kräfte für vier Monate in ein Sabbatical gehen möchten, gerät eine kleine Werkstatt schnell an ihre wirtschaftliche Grenze, weil auf dem Arbeitsmarkt kaum kurzfristiger Ersatz zu finden ist. Statt kleine Betriebe mit starren Pflichten zu überfordern, fände ich einen regionalen Vertretungspool sinnvoll: Mehrere Handwerksbetriebe könnten gemeinsam mit der Kammer mobile Ersatzfachkräfte beschäftigen, die Auszeiten flexibel überbrücken.',
                marks: [
                  ['Chefin eines achtköpfigen Handwerksbetriebs', 'clue'],
                  ['befürworte ich lebenslanges Lernen ausdrücklich', 'answer'],
                  ['gerät eine kleine Werkstatt schnell an ihre wirtschaftliche Grenze', 'clue'],
                  ['Mehrere Handwerksbetriebe könnten gemeinsam mit der Kammer mobile Ersatzfachkräfte beschäftigen, die Auszeiten flexibel überbrücken', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer beklagt langwierige behördliche Prüfungen früherer Abschlüsse beim Berufswechsel?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vorbereitungszeit-Verwechslung (a vs. c)',
              en: 'Prep-time vs. bureaucracy trap',
              ne: 'तयारी समय र प्रशासनिक ढिलाइ छुट्याउने जाल',
            },
            evidence: 'Wirklich zermürbend war allein die Bürokratie am Anfang: Verschiedene Behörden brauchten ganze sieben Monate, um meine alten Zeugnisse formal zu prüfen',
            explain: {
              en: 'Nadine spent four years saving money, whereas Henning struggled with seven months of bureaucracy while agencies verified his old diplomas.',
              ne: 'Nadine ले पैसा बचाउन चार वर्ष लगाइन्, तर पुराना प्रमाणपत्र जाँच्न सरकारी निकायले सात महिना लगाएको गुनासो Henning को हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass Berufstätige mit Pflegeverantwortung in der Familie lange Auszeiten kaum nutzen können?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Pflege-Stichwort-Genauigkeit',
              en: 'Caregiving-detail match',
              ne: 'घरेलु हेरचाहको बुँदा पहिचान',
            },
            evidence: 'dass Menschen mit familiären Pflegeaufgaben von klassischen mehrmonatigen Sabbaticals kaum profitieren können – sie brauchen stattdessen kürzere, bezahlte Weiterbildungsblöcke.',
            explain: {
              en: 'Lakshmi points out that employees caring for relatives rarely benefit from multi-month sabbaticals and need shorter paid training blocks instead.',
              ne: 'परिवारको हेरचाह गर्ने जिम्मेवारी भएका कर्मचारीले लामो Sabbatical लिन नसक्ने र उनीहरूलाई छोटा तालिम ब्लक चाहिने कुरा लक्ष्मी श्रेष्ठले उठाएकी छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer kehrte nach einer mehrmonatigen Pause an den alten Arbeitsplatz zurück, änderte dort aber die eigenen Arbeitsregeln?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Rückkehr-Stichwort-Falle (a vs. b)',
              en: 'Return-keyword split',
              ne: '“फर्कने” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'ich bin tatsächlich zu derselben Agentur zurückgekehrt; allerdings arbeite ich dort seither in einer Vier-Tage-Woche und lasse das Diensthandy ab achtzehn Uhr konsequent aus.',
            explain: {
              en: 'Lakshmi talks about clinics failing to guarantee return rights, while Nadine actually returned to the same ad agency on a four-day week with strict evening boundaries.',
              ne: 'लक्ष्मीले पुराना वार्डमा फर्कने ग्यारेन्टी नहुने कुरा गरिन्; पुरानै अफिस फर्केर हप्तामा चार दिन काम गर्ने र ६ बजेपछि फोन बन्द गर्ने नियम Nadine ले बनाइन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer schlägt vor, dass mehrere kleine Betriebe gemeinsam mobile Vertretungskräfte organisieren?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Lösungsvorschlag-Zuordnung',
              en: 'Concrete-solution match',
              ne: 'ठोस समाधान पहिचान',
            },
            evidence: 'Mehrere Handwerksbetriebe könnten gemeinsam mit der Kammer mobile Ersatzfachkräfte beschäftigen, die Auszeiten flexibel überbrücken.',
            explain: {
              en: 'Carpentry owner Tanja suggests a regional replacement pool run jointly by several small workshops and the Chamber of Crafts.',
              ne: 'साना कारखानाहरूले चेम्बरसँग मिलेर सट्टा काम गर्ने घुम्ती दक्ष कामदार राख्ने प्रस्ताव Tanja ले राखेकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer nahm für eine sinnvollere tägliche Arbeit bewusst niedrigere Einkünfte in Kauf?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Geld-Kontext-Falle (a vs. c)',
              en: 'Saving-vs.-pay-cut trap',
              ne: 'बचत र तलब घट्नु बीचको जाल',
            },
            evidence: 'weil ich bewusst auf ein spürbar höheres Gehalt und feste Prämien verzichtet habe – bereut habe ich den Schritt wegen des sinnvollen Alltags mit den Auszubildenden trotzdem keine Sekunde.',
            explain: {
              en: 'Nadine saved up beforehand for an unpaid break, whereas Henning permanently gave up a higher bank salary and bonuses to teach apprentices.',
              ne: 'Nadine ले बिदाका लागि पैसा जम्मा गरिन्, तर सार्थक कामका लागि बैंकको धेरै तलब र बोनस स्थायी रूपमा छाड्ने Henning हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer musste mehrere Jahre lang eisern sparen, um sich eine längere Pause ohne Schulden leisten zu können?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Finanzierung-Stichwort-Falle',
              en: 'Financing-angle distinction',
              ne: 'खर्च व्यवस्थापनको फरक बुँदा',
            },
            evidence: 'Um die Pause ohne Schulden zu finanzieren, musste ich fast vier Jahre lang streng sparen und auf größere Urlaube verzichten.',
            explain: {
              en: 'Lakshmi used a scholarship for Switzerland, whereas Nadine had to save strictly for nearly four years and skip big vacations to fund her unpaid break.',
              ne: 'लक्ष्मी छात्रवृत्तिमा गएकी थिइन्, तर ऋण नलागोस् भनेर झन्डै चार वर्ष कडा बचत गर्ने Nadine हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer kritisiert, dass kleinere Arbeitgeber nach einer längeren Lernpause oft keine sichere Rückkehr an den alten Einsatzort zusagen?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kleinbetrieb-Stichwort-Falle (b vs. d)',
              en: 'Small-employer keyword split',
              ne: 'साना संस्था शब्दमा झुक्किने जाल',
            },
            evidence: 'Enttäuschend finde ich jedoch, dass viele kleinere Kliniken nach einer längeren Lernpause noch immer keine verbindliche Rückkehr auf die bisherige Station garantieren',
            explain: {
              en: 'Tanja defends small workshops from an owner’s view; Lakshmi criticizes smaller clinics for refusing to guarantee a return to the same ward after a learning break.',
              ne: 'Tanja साना कारखानाकी मालिक हुन्, तर साना अस्पतालले तालिमपछि पुरानै वार्डमा फर्कने ग्यारेन्टी नदिने गुनासो लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer warnt davor, dass eine Pause wirkungslos bleibt, wenn sich danach am gewohnten Arbeitsdruck nichts verändert?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Erkenntnis-Paraphrase',
              en: 'Key-takeaway paraphrase',
              ne: 'मुख्य निष्कर्ष पहिचान',
            },
            evidence: 'Eine Auszeit allein repariert gar nichts, wenn man danach in denselben Überstunden-Alltag zurückfällt.',
            explain: {
              en: 'Nadine concludes that taking a break fixes nothing on its own if you slip right back into the same overtime routine afterward.',
              ne: 'बिदा सकिएपछि फेरि उही ओभरटाइमको चापमा फर्कने हो भने Auszeit एक्लैले केही सुधार्दैन भन्ने चेतावनी Nadine को हो।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer finanziert Fortbildungen gerne mit, sieht aber bei parallelen langen Auszeiten die Belastungsgrenze kleiner Firmen erreicht?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Henning' },
              { key: 'd', label: 'd', text: 'Tanja' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ja-aber-Haltung-Erkennung',
              en: 'Supportive-yet-strained stance',
              ne: 'समर्थन तर सीमा देखाउने धारणा',
            },
            evidence: 'übernehme regelmäßig die Kosten für Fachkurse meiner Tischlerinnen und Tischler. Wenn jedoch mitten in der sommerlichen Hochsaison gleich zwei erfahrene Kräfte für vier Monate in ein Sabbatical gehen möchten, gerät eine kleine Werkstatt schnell an ihre wirtschaftliche Grenze',
            explain: {
              en: 'Tanja gladly pays for specialist courses for her carpenters, yet warns that two simultaneous four-month sabbaticals push a tiny workshop to its financial limit.',
              ne: 'Tanja आफ्ना कामदारको तालिम खर्च खुसीसाथ तिर्छिन्, तर व्यस्त सिजनमा एकैपटक दुई जना चार महिना बिदामा जाँदा सानो कारखाना थेग्न नसक्ने बताउँछिन्।',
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
          'Sie lesen in einer Wirtschafts- und Bildungszeitschrift einen Artikel über kompakte Mikro-Zertifikate im Berufsleben. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Noch vor dreißig Jahren reichte ein einziger Abschluss oft für das gesamte Erwerbsleben.“ → passt vor den Kontrast „Heute verändern digitale Werkzeuge …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Kompaktes Wissen statt langer Semester: Der Aufstieg der Mikro-Zertifikate',
            subhead: 'Immer mehr Hochschulen und Unternehmen setzen auf kurze, modulare Qualifikationen – doch das neue Modell wirft Fragen nach Vergleichbarkeit und Tiefe auf',
            paragraphs: [
              {
                de: 'Noch vor dreißig Jahren reichte ein einziger Abschluss oft für das gesamte Erwerbsleben. Heute verändern digitale Werkzeuge, Klimavorgaben und neue Geschäftsmodelle viele Berufsbilder innerhalb weniger Jahre grundlegend. [10] Genau diese Lücke versuchen sogenannte Mikro-Zertifikate zu schließen, die in wenigen Wochen klar umrissene Fachkompetenzen vermitteln.',
                marks: [
                  ['verändern digitale Werkzeuge, Klimavorgaben und neue Geschäftsmodelle viele Berufsbilder innerhalb weniger Jahre grundlegend', 'clue'],
                  ['Genau diese Lücke versuchen sogenannte Mikro-Zertifikate zu schließen', 'answer'],
                ],
              },
              {
                de: 'Anders als klassische Masterstudiengänge, die sich über mehrere Jahre erstrecken, konzentrieren sich Mikro-Zertifikate auf ein eng begrenztes Anwendungsfeld – etwa Energieberatung, barrierefreies Webdesign oder nachhaltiges Lieferkettenrecht. [11] Dieses fertige Praxisstück können Absolventinnen direkt ihrem Bewerbungsprofil beifügen und im Vorstellungsgespräch konkret erläutern.',
                marks: [
                  ['konzentrieren sich Mikro-Zertifikate auf ein eng begrenztes Anwendungsfeld', 'clue'],
                  ['Dieses fertige Praxisstück können Absolventinnen direkt ihrem Bewerbungsprofil beifügen', 'answer'],
                ],
              },
              {
                de: 'In Branchen mit akutem Fachkräftemangel begrüßen viele Personalabteilungen diesen gezielten Ansatz ausdrücklich. [12] Gleichzeitig stärkt eine vom Arbeitgeber finanzierte Weiterbildung die Bindung ans Unternehmen, weil Beschäftigte spüren, dass ihre persönliche Entwicklung ernst genommen wird.',
                marks: [
                  ['begrüßen viele Personalabteilungen diesen gezielten Ansatz ausdrücklich', 'clue'],
                  ['Gleichzeitig stärkt eine vom Arbeitgeber finanzierte Weiterbildung die Bindung ans Unternehmen', 'clue'],
                ],
              },
              {
                de: 'Dennoch warnen Bildungsforscher und Gewerkschaften vor unkritischer Begeisterung für immer kürzere Lehrgänge. Auf dem kaum regulierten privaten Weiterbildungsmarkt tragen Angebote von höchst unterschiedlicher Qualität oft ähnlich klangvolle englische Titel. [13] Ohne verlässliche Prüfstandards droht dem Konzept daher rasch ein empfindlicher Vertrauensverlust.',
                marks: [
                  ['Angebote von höchst unterschiedlicher Qualität oft ähnlich klangvolle englische Titel', 'clue'],
                  ['Ohne verlässliche Prüfstandards droht dem Konzept daher rasch ein empfindlicher Vertrauensverlust', 'answer'],
                ],
              },
              {
                de: 'Staatliche Hochschulen reagieren inzwischen auf diese Kritik, indem sie modulare Zertifikatsreihen nach dem europäischen Leistungspunkte-System entwickeln. [14] Dieses Baukastenprinzip verbindet die hohe Flexibilität kurzer Lerneinheiten mit der langfristigen Verlässlichkeit anerkannter akademischer Grade.',
                marks: [
                  ['modulare Zertifikatsreihen nach dem europäischen Leistungspunkte-System', 'clue'],
                  ['Dieses Baukastenprinzip verbindet die hohe Flexibilität kurzer Lerneinheiten mit der langfristigen Verlässlichkeit anerkannter akademischer Grade', 'answer'],
                ],
              },
              {
                de: 'Letztlich geht es in der Bildungsdebatte nicht um ein Entweder-oder zwischen kompakten Kursen und einer breiten Grundausbildung. [15] So könnten Mikro-Zertifikate tatsächlich zu einem tragenden Baustein des lebenslangen Lernens werden – vorausgesetzt, inhaltliche Qualität und transparente Anerkennung bleiben verbindlich gesichert.',
                marks: [
                  ['nicht um ein Entweder-oder zwischen kompakten Kursen und einer breiten Grundausbildung', 'clue'],
                  ['zu einem tragenden Baustein des lebenslangen Lernens werden', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Wer mehrere solcher geprüften Bausteine über einige Jahre hinweg sammelt, kann sie schrittweise zu einem vollwertigen Bachelor- oder Masterabschluss kombinieren.',
              },
              {
                key: 'b',
                de: 'Am Ende jeder Einheit steht meist eine anwendungsnahe Projektarbeit statt einer rein theoretischen Multiple-Choice-Klausur.',
              },
              {
                key: 'c',
                de: 'Gleichzeitig klagen viele Studierendenwerke über den akuten Mangel an bezahlbaren Wohnheimzimmern in beliebten Universitätsstädten.',
              },
              {
                key: 'd',
                de: 'Für Personalverantwortliche ist auf den ersten Blick kaum noch erkennbar, ob hinter einem digitalen Abzeichen vierzig Stunden intensives Training oder nur ein kurzes Video-Quiz stecken.',
              },
              {
                key: 'e',
                de: 'Bereits im neunzehnten Jahrhundert richteten Handwerksvereine erste Abendkurse für technisches Zeichnen und Buchführung ein.',
              },
              {
                key: 'f',
                de: 'Viele Berufstätige suchen deshalb nach überschaubaren Lernformaten, die sich realistisch neben einer Vollzeitstelle bewältigen lassen.',
              },
              {
                key: 'g',
                de: 'Sie müssen nicht mehr jahrelang auf frisch ausgebildete Hochschulabsolventen warten, sondern können vorhandene Mitarbeitende zügig für neue Aufgaben fit machen.',
              },
              {
                key: 'h',
                de: 'Erst das Zusammenspiel aus solidem Basiswissen und laufender Spezialisierung macht Menschen krisenfest für eine wandelbare Arbeitswelt.',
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
            answer: 'f',
            trapTag: {
              de: 'Bedarf-Lücke-Brücke',
              en: 'Need-to-gap cohesion bridge',
              ne: 'माग र समाधान जोड्ने पुल',
            },
            evidence: 'viele Berufsbilder innerhalb weniger Jahre grundlegend. [10] Genau diese Lücke versuchen sogenannte Mikro-Zertifikate zu schließen',
            explain: {
              en: 'Sentence f (“Viele Berufstätige suchen deshalb nach überschaubaren Lernformaten …”) states the exact gap that “Genau diese Lücke” refers to right after [10].',
              ne: 'वाक्य f ले व्यस्त जागिरेले खोजिरहेका छोटा सिकाइ ढाँचाको आवश्यकता बताउँछ, जसलाई लगत्तैको “Genau diese Lücke” ले ठ्याक्कै जोड्छ।',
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
              de: 'Referenz-Anker („Dieses fertige Praxisstück“)',
              en: 'Pronoun-anchor lock',
              ne: 'सर्वनाम-संकेत मिलान',
            },
            evidence: 'auf ein eng begrenztes Anwendungsfeld ... [11] Dieses fertige Praxisstück können Absolventinnen direkt ihrem Bewerbungsprofil beifügen',
            explain: {
              en: 'Sentence b introduces the practical final project (“anwendungsnahe Projektarbeit”), which is picked up directly by “Dieses fertige Praxisstück”.',
              ne: 'वाक्य b मा उल्लेख भएको “anwendungsnahe Projektarbeit” (प्रयोगात्मक प्रोजेक्ट) लाई लगत्तैको “Dieses fertige Praxisstück” ले समात्छ।',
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
              de: 'Pronomen-Anschluss („Personalabteilungen → Sie“)',
              en: 'Subject-pronoun continuation',
              ne: 'कर्ता-सर्वनाम निरन्तरता',
            },
            evidence: 'begrüßen viele Personalabteilungen diesen gezielten Ansatz ausdrücklich. [12] Gleichzeitig stärkt eine vom Arbeitgeber finanzierte Weiterbildung die Bindung ans Unternehmen',
            explain: {
              en: '“Sie” in sentence g refers straight back to “Personalabteilungen”, explaining why HR teams can upskill current staff quickly instead of waiting years for new graduates.',
              ne: 'वाक्य g को “Sie” ले अघिल्लो “Personalabteilungen” लाई जनाउँछ र किन उनीहरूले पुराना कर्मचारीलाई छिटो तयार पार्न सक्छन् भन्ने कारण खुलाउँछ।',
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
            answer: 'd',
            trapTag: {
              de: 'Qualitäts-Kette (Titel → Abzeichen → Prüfstandards)',
              en: 'Quality-logic chain check',
              ne: 'गुणस्तर-तर्क शृंखला जाँच',
            },
            evidence: 'Angebote von höchst unterschiedlicher Qualität oft ähnlich klangvolle englische Titel. [13] Ohne verlässliche Prüfstandards droht dem Konzept daher rasch ein empfindlicher Vertrauensverlust.',
            explain: {
              en: 'Sentence d explains why flashy titles create confusion (40 hours of training vs. a short video quiz), directly justifying the “daher … ohne verlässliche Prüfstandards” warning.',
              ne: 'वाक्य d ले ४० घण्टाको तालिम र सानो भिडियो क्विज छुट्याउन गाह्रो भएको बताउँछ, जसले लगत्तैको परीक्षा मापदण्ड र विश्वास घट्ने चेतावनीलाई जोड्छ।',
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
              de: 'Metapher-Anschluss („Bausteine → Baukastenprinzip“)',
              en: 'Lexical-echo lock (Bausteine)',
              ne: 'शब्द-जडान (Bausteine → Baukastenprinzip)',
            },
            evidence: 'modulare Zertifikatsreihen nach dem europäischen Leistungspunkte-System entwickeln. [14] Dieses Baukastenprinzip verbindet die hohe Flexibilität kurzer Lerneinheiten',
            explain: {
              en: 'Sentence a introduces collecting audited building blocks (“Bausteine”) toward a full bachelor’s or master’s, setting up “Dieses Baukastenprinzip” immediately after.',
              ne: 'वाक्य a मा आएका “geprüften Bausteine” जोडेर पूरा डिग्री बनाउने कुरालाई लगत्तैको “Dieses Baukastenprinzip” ले सिधै जोड्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Ausschluss (c & e)',
              en: 'Off-track distractor check',
              ne: 'अप्रासंगिक वाक्य (c र e) हटाउने जाँच',
            },
            evidence: 'nicht um ein Entweder-oder zwischen kompakten Kursen und einer breiten Grundausbildung. [15] So könnten Mikro-Zertifikate tatsächlich zu einem tragenden Baustein des lebenslangen Lernens werden',
            explain: {
              en: 'Sentence h resolves the “not either-or” premise by emphasizing the interplay of solid foundational knowledge and ongoing specialization. Sentences c (student dorms) and e (19th-century evening schools) are unrelated distractors.',
              ne: 'वाक्य h ले बलियो आधारभूत ज्ञान र निरन्तर विशेष तालिमको सहकार्यमा जोड दिन्छ। वाक्य c (होस्टल अभाव) र e (१९औँ शताब्दी) प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Wochenzeitung einen Artikel über späte Berufswechsel und den Quereinstieg ab vierzig Jahren. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Neustart in der Lebensmitte: Wie der Quereinstieg ab vierzig gelingt',
            subhead: 'Zwischen akutem Fachkräftemangel, strengen Zeugnis-Regeln und neuen Praxismodellen wagen immer mehr Erfahrene den Branchenwechsel',
            paragraphs: [
              {
                de: 'Lange bevor künstliche Intelligenz ganze Berufsgruppen umbaute oder die geburtenstarken Jahrgänge in den Ruhestand gingen, verliefen Erwerbsbiografien in Deutschland deutlich starrer als etwa in Dänemark oder Kanada. Arbeitsmarktstudien belegten früh, dass keineswegs mangelnde Lernbereitschaft älterer Beschäftigter die größte Bremse war. Entscheidend war vielmehr eine tief verwurzelte Kultur des Berufsprinzips: Über Jahrzehnte galt nur ein lückenloser Lebenslauf im einmal erlernten Fach als verlässlicher Beweis für hohe Kompetenz.',
                marks: [
                  ['Lange bevor künstliche Intelligenz ganze Berufsgruppen umbaute oder die geburtenstarken Jahrgänge in den Ruhestand gingen', 'trap'],
                  ['keineswegs mangelnde Lernbereitschaft älterer Beschäftigter', 'trap'],
                  ['Über Jahrzehnte galt nur ein lückenloser Lebenslauf im einmal erlernten Fach als verlässlicher Beweis für hohe Kompetenz', 'answer'],
                ],
              },
              {
                de: 'Heute zwingt der spürbare Personalmangel in Bereichen wie Energiewende, Logistik und Bildung viele Betriebe zum Umdenken. Der Karriereberater Martin Söllner beurteilt den späten Wechsel dennoch nüchtern: Ein Umstieg mit fünfundvierzig gelinge immer dann überzeugend, wenn Bewerbende ihre übertragbaren Stärken – etwa Projektsteuerung, Kundenkommunikation oder Kostenkontrolle – gezielt in die Sprache der neuen Branche übersetzen. Wer hingegen darauf vertraut, dass allein frühere Positionstitel Eindruck machen, stößt meist schnell auf verschlossene Türen.',
                marks: [
                  ['beurteilt den späten Wechsel dennoch nüchtern', 'clue'],
                  ['gelinge immer dann überzeugend, wenn Bewerbende ihre übertragbaren Stärken – etwa Projektsteuerung, Kundenkommunikation oder Kostenkontrolle – gezielt in die Sprache der neuen Branche übersetzen', 'answer'],
                  ['dass allein frühere Positionstitel Eindruck machen', 'trap'],
                ],
              },
              {
                de: 'Wie erfolgreich durchdachte Programme wirken können, zeigt ein Modellprojekt eines regionalen Energieversorgers in Hannover. Das Unternehmen schuf eine neunmonatige bezahlte Einstiegsklasse, in der Interessierte aus Einzelhandel, Gastronomie und Verwaltung systematisch zu Planerinnen für Wärmepumpen und Stromnetze geschult wurden. Während die Zahl klassischer Initiativbewerbungen junger Ingenieurinnen unverändert niedrig blieb, konnte der Betrieb binnen eines Jahres achtzehn offene Fachstellen mit hochmotivierten Quereinsteigenden besetzen.',
                marks: [
                  ['Während die Zahl klassischer Initiativbewerbungen junger Ingenieurinnen unverändert niedrig blieb', 'trap'],
                  ['konnte der Betrieb binnen eines Jahres achtzehn offene Fachstellen mit hochmotivierten Quereinsteigenden besetzen', 'answer'],
                ],
              },
              {
                de: 'Gleichwohl warnen Arbeitsmarktforscherinnen davor, die berufliche Neuerfindung romantisch zu verklären. Ihre Skepsis richtet sich weniger gegen das Lernvermögen von Menschen über vierzig als vielmehr gegen handfeste finanzielle und bürokratische Hürden: Wer ein mittleres Einkommen bezieht und eine Familie versorgt, kann kaum zwölf Monate unbezahlte Umschulung überbrücken, und das Geflecht aus unterschiedlichen Förderregeln zwischen Bund, Ländern und Arbeitsagenturen überfordert viele Interessierte ohne fachkundige Begleitung.',
                marks: [
                  ['weniger gegen das Lernvermögen von Menschen über vierzig', 'trap'],
                  ['kann kaum zwölf Monate unbezahlte Umschulung überbrücken, und das Geflecht aus unterschiedlichen Förderregeln zwischen Bund, Ländern und Arbeitsagenturen überfordert viele Interessierte', 'answer'],
                ],
              },
              {
                de: 'Einen überzeugenden Gegenentwurf erprobt seit anderthalb Jahren der Nürnberger „Qualifizierungs-Verbund“. Vierzehn mittelständische Firmen aus verschiedenen Branchen organisieren dort gemeinsam vierwöchige bezahlte Hospitationen, bei denen Beschäftigte ein benachbartes Berufsfeld realistisch kennenlernen können, ohne ihre aktuelle Stelle sofort aufgeben zu müssen. Die teilnehmenden Betriebe behalten zwar die letzte Entscheidung über jede spätere Einstellung, sparen aber erhebliche Kosten, weil Fehlentscheidungen noch vor Beginn teurer Kurse erkannt werden.',
                marks: [
                  ['vierwöchige bezahlte Hospitationen, bei denen Beschäftigte ein benachbartes Berufsfeld realistisch kennenlernen können, ohne ihre aktuelle Stelle sofort aufgeben zu müssen', 'answer'],
                  ['behalten zwar die letzte Entscheidung über jede spätere Einstellung', 'trap'],
                ],
              },
              {
                de: 'Am Ende hilft ein ehrlicher Blick auf Chancen und Grenzen beiden Seiten weiter. Ein Branchenwechsel in der Lebensmitte ist weder ein Zeichen früheren Scheiterns noch ein automatisches Heilmittel gegen jede Unzufriedenheit im Job. Erst wenn Arbeitgeber gelebte Berufserfahrung genauso ernst nehmen wie formale Zeugnisse und die Politik verlässliche finanzielle Brücken für Umschulungen schafft, wird lebenslanges Lernen vom wohlklingenden Schlagwort zur realistischen Option für breite Schichten.',
                marks: [
                  ['weder ein Zeichen früheren Scheiterns noch ein automatisches Heilmittel gegen jede Unzufriedenheit im Job', 'trap'],
                  ['wenn Arbeitgeber gelebte Berufserfahrung genauso ernst nehmen wie formale Zeugnisse und die Politik verlässliche finanzielle Brücken für Umschulungen schafft', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Worin lag laut dem ersten Abschnitt ein wesentlicher Grund für die früher starren Berufsbiografien in Deutschland?',
            options: [
              { key: 'a', label: 'a', text: 'Ältere Beschäftigte zeigten deutlich weniger Bereitschaft zum Lernen.' },
              { key: 'b', label: 'b', text: 'Nur ein geradliniger Lebenslauf in einem einzigen Fach galt lange als Beleg für Können.' },
              { key: 'c', label: 'c', text: 'Künstliche Intelligenz erschwerte bereits vor Jahrzehnten jeden Branchenwechsel.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Timeline & negated-cause trap',
              ne: '“Lange bevor” समय र नकारिएको कारण जाल',
            },
            evidence: 'Über Jahrzehnte galt nur ein lückenloser Lebenslauf im einmal erlernten Fach als verlässlicher Beweis für hohe Kompetenz.',
            explain: {
              en: 'AI came much later (“Lange bevor”), and lack of willingness to learn is explicitly refuted (“keineswegs”). The main brake was the cultural belief that only a seamless career in one field proves competence.',
              ne: 'AI धेरै पछि आएको हो र सिक्ने इच्छा नभएको कुरा पाठले काटेको छ। मुख्य कारण एउटै पेसाको निरन्तर बायोडाटालाई मात्र योग्यता मान्ने पुरानो सोच थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Unter welcher Voraussetzung schätzt Karriereberater Martin Söllner einen späten Wechsel positiv ein?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn Bewerbende bisherige Stärken klar auf die Anforderungen der neuen Branche übertragen.' },
              { key: 'b', label: 'b', text: 'Wenn Bewerbende vor allem ihre bisherigen hohen Führungstitel in den Vordergrund stellen.' },
              { key: 'c', label: 'c', text: 'Wenn Bewerbende sämtliche Erfahrungen aus früheren Berufen aus dem Lebenslauf streichen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Genauigkeit („immer dann, wenn“)',
              en: 'Conditional-success check',
              ne: 'सफलताको सर्त पहिचान',
            },
            evidence: 'Ein Umstieg mit fünfundvierzig gelinge immer dann überzeugend, wenn Bewerbende ihre übertragbaren Stärken – etwa Projektsteuerung, Kundenkommunikation oder Kostenkontrolle – gezielt in die Sprache der neuen Branche übersetzen.',
            explain: {
              en: 'Relying only on old job titles leads to closed doors (ruling out b); success comes from translating transferable skills into the language of the target field.',
              ne: 'पुरानो पदको नामले मात्र ढोका खुल्दैन; पहिलेको प्रोजेक्ट, ग्राहक र खर्च व्यवस्थापन सीपलाई नयाँ क्षेत्रको भाषामा बुझाउन सके मात्र सफलता मिल्छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welchen Effekt hatte die bezahlte Einstiegsklasse des Energieversorgers in Hannover?',
            options: [
              { key: 'a', label: 'a', text: 'Die Zahl der Bewerbungen junger Ingenieurinnen verdoppelte sich.' },
              { key: 'b', label: 'b', text: 'Der Betrieb musste seine Fachstellen wegen zu hoher Kosten reduzieren.' },
              { key: 'c', label: 'c', text: 'Zahlreiche offene Planungsstellen wurden innerhalb eines Jahres mit Quereinsteigenden besetzt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Unverändert-Detail-Falle',
              en: 'Unchanged-metric trap',
              ne: 'नबदलिएको तथ्यांकको जाल',
            },
            evidence: 'konnte der Betrieb binnen eines Jahres achtzehn offene Fachstellen mit hochmotivierten Quereinsteigenden besetzen.',
            explain: {
              en: 'Applications from young engineers stayed just as low as before; the real result was filling 18 open specialist planning roles within one year with career changers.',
              ne: 'युवा इन्जिनियरको निवेदन पहिलेजस्तै कम रह्यो; मुख्य उपलब्धि एक वर्षभित्रै १८ वटा खाली पद पेसा बदलेका व्यक्तिबाट भरिनु थियो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Worin sehen Arbeitsmarktforscherinnen das eigentliche Risiko beim Quereinstieg?',
            options: [
              { key: 'a', label: 'a', text: 'In der nachlassenden Lernfähigkeit von Berufstätigen über vierzig Jahren.' },
              { key: 'b', label: 'b', text: 'In Einkommenslücken während Umschulungen und unübersichtlichen Förderregeln.' },
              { key: 'c', label: 'c', text: 'In mangelnder Bereitschaft der Medien, über Berufswechsel zu berichten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-gegen-vs.-Vielmehr-Falle',
              en: '“Less about X than about Y” trap',
              ne: 'वास्तविक बाधा छुट्याउने जाल',
            },
            evidence: 'kann kaum zwölf Monate unbezahlte Umschulung überbrücken, und das Geflecht aus unterschiedlichen Förderregeln zwischen Bund, Ländern und Arbeitsagenturen überfordert viele Interessierte',
            explain: {
              en: 'Their skepticism is NOT about over-40 learning capacity (“weniger gegen …”); the real barriers are surviving unpaid retraining financially and navigating fragmented funding rules.',
              ne: 'उनीहरूको चिन्ता सिक्ने क्षमताप्रति होइन, बरु बिना तलबको तालिम अवधि धान्ने आर्थिक दबाब र जटिल सरकारी अनुदान नियमप्रति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet das Modell des Nürnberger „Qualifizierungs-Verbunds“?',
            options: [
              { key: 'a', label: 'a', text: 'Teilnehmende Betriebe verpflichten sich automatisch zur unbefristeten Übernahme.' },
              { key: 'b', label: 'b', text: 'Beschäftigte müssen vor einer Hospitation zunächst ihren bestehenden Vertrag kündigen.' },
              { key: 'c', label: 'c', text: 'Interessierte testen andere Berufsfelder vier Wochen lang bezahlt bei laufendem Arbeitsvertrag.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenteil-Bedingung-Falle',
              en: 'Flipped-condition trap',
              ne: 'सर्त उल्ट्याउने जाल',
            },
            evidence: 'vierwöchige bezahlte Hospitationen, bei denen Beschäftigte ein benachbartes Berufsfeld realistisch kennenlernen können, ohne ihre aktuelle Stelle sofort aufgeben zu müssen.',
            explain: {
              en: 'Companies keep final hiring choice (ruling out a) and workers do NOT quit first (ruling out b): they try a neighboring field for four paid weeks while keeping their current job.',
              ne: 'कम्पनीसँग अन्तिम निर्णयको अधिकार रहन्छ र कामदारले जागिर छाड्नु पर्दैन — हालको जागिर कायमै राखेर चार हप्ता तलबसहित अर्को क्षेत्र जाँच्न पाइन्छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welchen Standpunkt vertritt der Artikel im abschließenden Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Offenere Bewertung von Erfahrung und verlässliche Förderbrücken sind für realistische Wechsel nötig.' },
              { key: 'b', label: 'b', text: 'Ein später Berufswechsel löst zuverlässig jede Unzufriedenheit im Arbeitsleben.' },
              { key: 'c', label: 'c', text: 'Ein Branchenwechsel ab vierzig deutet meist auf frühere berufliche Fehler hin.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced stance',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Erst wenn Arbeitgeber gelebte Berufserfahrung genauso ernst nehmen wie formale Zeugnisse und die Politik verlässliche finanzielle Brücken für Umschulungen schafft, wird lebenslanges Lernen vom wohlklingenden Schlagwort zur realistischen Option',
            explain: {
              en: 'The writer explicitly rejects both extremes (neither a sign of failure nor a magic cure) and argues that open hiring plus reliable financial bridges make mid-career switches realistic.',
              ne: 'लेखकले दुवै अतिवादी सोच (असफलताको संकेत वा हरेक समस्याको जादुई उपाय) अस्वीकार गर्दै अनुभवको सम्मान र भरपर्दो आर्थिक सहायता चाहिने निष्कर्ष निकालेका छन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte ein gefördertes Auslandsjahr nach der Berufsausbildung genauso selbstverständlich werden wie ein Auslandssemester im Studium?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag d).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand sorgt sich, dass junge Fachkräfte kleinen Betrieben bei knappem Personal ein ganzes Jahr lang fehlen könnten.',
          options: [],
          answer: 'd (Uwe, 57)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Auslandsjahr nach der Berufsausbildung',
            cards: [
              {
                key: 'a',
                title: 'Maren (24)',
                meta: 'Kommentar a',
                de: 'Nach meiner Prüfung als Augenoptikerin habe ich neun Monate in Dublin gearbeitet – fachlich und menschlich ein riesiger Gewinn. Das größte Problem war aber nicht die Sprache, sondern der Informationsmangel: Während an jeder Hochschule Infostände für Auslandssemester stehen, erwähnte an meiner Berufsschule niemand je die bestehenden Stipendien. Berufsschulen müssten Auszubildende endlich aktiv und frühzeitig auf solche Förderprogramme hinweisen.',
                marks: [
                  ['nicht die Sprache, sondern der Informationsmangel', 'clue'],
                  ['Berufsschulen müssten Auszubildende endlich aktiv und frühzeitig auf solche Förderprogramme hinweisen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Kamil (28)',
                meta: 'Kommentar b',
                de: 'Mein achtmonatiger Einsatz in einer kleinen Bäckerei in Lyon hat meine berufliche Zukunft komplett verändert. Dort lernte ich ungewohnte Teigführungen und neue Produktionsabläufe kennen, die in keinem deutschen Lehrbuch standen. Genau diese Mischung aus neuen Fachkniffen und gewachsener Selbstständigkeit gab mir nach der Rückkehr den Mut, gemeinsam mit meiner Schwester eine eigene Spezialitätenbäckerei zu gründen.',
                marks: [
                  ['ungewohnte Teigführungen und neue Produktionsabläufe', 'clue'],
                  ['gab mir nach der Rückkehr den Mut, gemeinsam mit meiner Schwester eine eigene Spezialitätenbäckerei zu gründen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Beate (49)',
                meta: 'Kommentar c',
                de: 'Die Idee klingt wunderbar, scheitert in der Praxis aber oft am Geldbeutel. Viele junge Fachkräfte haben bereits eine eigene Wohnung und können sich schlicht keine doppelte Miete leisten, wenn sie im Ausland nur eine bescheidene Aufwandsentschädigung erhalten. Solange es keine unkomplizierten Wohnkostenzuschüsse gibt, bleibt das Auslandsjahr ein Privileg für jene, deren Eltern kräftig mitfinanzieren.',
                marks: [
                  ['können sich schlicht keine doppelte Miete leisten', 'answer'],
                  ['Solange es keine unkomplizierten Wohnkostenzuschüsse gibt', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Uwe (57)',
                meta: 'Kommentar d · Beispiel (0)',
                de: 'Ich bilde in meiner Kfz-Werkstatt seit über zwanzig Jahren junge Leute aus und stecke viel Zeit in jeden Einzelnen. Wenn die frisch geprüften Fachkräfte danach sofort für zwölf Monate ins Ausland verschwinden, reißt das bei unserer ohnehin dünnen Personaldecke eine Lücke, die ein kleiner Betrieb kaum schließen kann.',
                marks: [
                  ['reißt das bei unserer ohnehin dünnen Personaldecke eine Lücke', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Ralf (38)',
                meta: 'Kommentar e',
                de: 'Ich persönlich reise im Sommerurlaub am liebsten drei Wochen lang entspannt mit dem Zug durch Norditalien. Wenn man kleine Pensionen abseits der Großstädte bucht und nicht hetzt, erholt man sich meiner Erfahrung nach viel besser als bei stressigen Flugreisen in ferne Metropolen.',
                marks: [
                  ['im Sommerurlaub am liebsten drei Wochen lang entspannt mit dem Zug', 'trap'],
                  ['erholt man sich meiner Erfahrung nach viel besser als bei stressigen Flugreisen', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Selina (22)',
                meta: 'Kommentar f',
                de: 'Ein komplettes Jahr in einem fremden Land wirkt auf viele Auszubildende erst einmal abschreckend, vor allem wenn sie noch nie allein gewohnt haben. Viel mehr junge Leute würden den Schritt wagen, wenn man als sanften Einstieg zunächst kürzere Partnerpraktika von sechs bis acht Wochen schon während des letzten Ausbildungsjahres anbietet.',
                marks: [
                  ['Ein komplettes Jahr in einem fremden Land wirkt auf viele Auszubildende erst einmal abschreckend', 'clue'],
                  ['als sanften Einstieg zunächst kürzere Partnerpraktika von sechs bis acht Wochen schon während des letzten Ausbildungsjahres anbietet', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Jürgen (52)',
                meta: 'Kommentar g',
                de: 'Kurzsichtige Arbeitgeber sehen bei einem Auslandsaufenthalt nur den vorübergehenden Ausfall. Unsere Erfahrungen im Verband zeigen das genaue Gegenteil: Betriebe, die junge Mechatronikerinnen bewusst ein halbes Jahr zu Partnerfirmen schicken und eine feste Rückkehrstelle zusichern, binden ihre Fachkräfte langfristig viel stärker und gewinnen obendrein wertvolle internationale Lieferantenkontakte.',
                marks: [
                  ['sehen bei einem Auslandsaufenthalt nur den vorübergehenden Ausfall', 'trap'],
                  ['binden ihre Fachkräfte langfristig viel stärker und gewinnen obendrein wertvolle internationale Lieferantenkontakte', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Leila (31)',
                meta: 'Kommentar h',
                de: 'So sehr ich internationale Erfahrungen schätze – wir dürfen nicht den Fehler machen, ein Auslandsjahr zum neuen unausgesprochenen Muss im Lebenslauf zu erheben. Manche junge Fachkräfte betreuen jüngere Geschwister, engagieren sich im lokalen Verein oder lernen auf Baustellen vor Ort mindestens genauso viel. Mobilität muss ein freiwilliges Angebot bleiben und darf niemanden benachteiligen, der lieber hierbleibt.',
                marks: [
                  ['nicht den Fehler machen, ein Auslandsjahr zum neuen unausgesprochenen Muss im Lebenslauf zu erheben', 'answer'],
                  ['Mobilität muss ein freiwilliges Angebot bleiben und darf niemanden benachteiligen, der lieber hierbleibt', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer verlangt, dass Berufsschulen Auszubildende aktiver über Fördermöglichkeiten fürs Ausland informieren?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Kamil' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Uwe' },
              { key: 'e', label: 'e', text: 'Ralf' },
              { key: 'f', label: 'f', text: 'Selina' },
              { key: 'g', label: 'g', text: 'Jürgen' },
              { key: 'h', label: 'h', text: 'Leila' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Förderung-Stichwort-Falle (a vs. c)',
              en: 'Funding-angle split (info vs. rent)',
              ne: 'जानकारी अभाव र भाडा खर्च छुट्याउने जाल',
            },
            evidence: 'Berufsschulen müssten Auszubildende endlich aktiv und frühzeitig auf solche Förderprogramme hinweisen.',
            explain: {
              en: 'Beate (c) calls for rent subsidies, whereas Maren (a) criticizes lack of information and demands vocational schools tell trainees early about existing mobility grants.',
              ne: 'Beate (c) ले भाडा अनुदान मागेकी छन्, तर भोकेसनल स्कुलले नै छात्रवृत्तिबारे पहिल्यै सक्रिय जानकारी दिनुपर्छ भन्ने माग Maren (a) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer regt kürzere Auslandspraktika als niedrigschwelligen Einstieg für unsichere Jugendliche an?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Kamil' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Uwe' },
              { key: 'e', label: 'e', text: 'Ralf' },
              { key: 'f', label: 'f', text: 'Selina' },
              { key: 'g', label: 'g', text: 'Jürgen' },
              { key: 'h', label: 'h', text: 'Leila' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Dauer-Vergleich-Match',
              en: 'Duration-step match',
              ne: 'छोटो अवधिको सुझाव पहिचान',
            },
            evidence: 'wenn man als sanften Einstieg zunächst kürzere Partnerpraktika von sechs bis acht Wochen schon während des letzten Ausbildungsjahres anbietet.',
            explain: {
              en: 'Selina (f) notes a whole year feels daunting for first-timers and proposes 6-to-8-week partner placements as an easier first step.',
              ne: 'पूरै एक वर्ष विदेश बस्न धेरैलाई डर लाग्ने भएकाले सुरुमा ६–८ हप्ताको छोटो इन्टर्नसिप राख्नुपर्ने सुझाव Selina (f) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer argumentiert, dass auch die entsendenden Betriebe dauerhaft von Auslandsphasen ihrer Fachkräfte profitieren?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Kamil' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Uwe' },
              { key: 'e', label: 'e', text: 'Ralf' },
              { key: 'f', label: 'f', text: 'Selina' },
              { key: 'g', label: 'g', text: 'Jürgen' },
              { key: 'h', label: 'h', text: 'Leila' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Arbeitgeber-Kontrast (d vs. g)',
              en: 'Employer-stance split',
              ne: 'रोजगारदाताको विपरीत धारणा (d बनाम g)',
            },
            evidence: 'Betriebe, die junge Mechatronikerinnen bewusst ein halbes Jahr zu Partnerfirmen schicken und eine feste Rückkehrstelle zusichern, binden ihre Fachkräfte langfristig viel stärker und gewinnen obendrein wertvolle internationale Lieferantenkontakte.',
            explain: {
              en: 'While Uwe (d) fears staff gaps, Jürgen (g) points out that firms backing six-month exchanges retain staff longer and gain international supplier contacts.',
              ne: 'Uwe (d) ले मान्छे कम हुने डर देखाउँछन्, तर Jürgen (g) ले विदेश पठाउने कम्पनीमा कर्मचारी झन् धेरै समय टिक्ने र अन्तर्राष्ट्रिय सम्पर्क बढ्ने बताउँछन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer warnt davor, dass fehlende Auslandserfahrung bei Bewerbungen künftig zu einem Nachteil werden könnte?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Kamil' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Uwe' },
              { key: 'e', label: 'e', text: 'Ralf' },
              { key: 'f', label: 'f', text: 'Selina' },
              { key: 'g', label: 'g', text: 'Jürgen' },
              { key: 'h', label: 'h', text: 'Leila' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Pflicht-vs.-Freiwilligkeit-Match',
              en: 'Voluntary-vs.-mandatory warning',
              ne: 'स्वेच्छा र अनिवार्य सर्त छुट्याउने',
            },
            evidence: 'wir dürfen nicht den Fehler machen, ein Auslandsjahr zum neuen unausgesprochenen Muss im Lebenslauf zu erheben. ... Mobilität muss ein freiwilliges Angebot bleiben und darf niemanden benachteiligen, der lieber hierbleibt.',
            explain: {
              en: 'Leila (h) insists a year abroad must stay voluntary and never become an unspoken résumé requirement that penalizes people who stay home.',
              ne: 'विदेश अनुभवलाई बायोडाटाको अघोषित अनिवार्य सर्त बनाएर स्वदेशमै बस्नेलाई पछि पार्न नहुने चेतावनी Leila (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer macht doppelte Wohnkosten als soziales Hindernis aus und fordert unkomplizierte Zuschüsse?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Kamil' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Uwe' },
              { key: 'e', label: 'e', text: 'Ralf' },
              { key: 'f', label: 'f', text: 'Selina' },
              { key: 'g', label: 'g', text: 'Jürgen' },
              { key: 'h', label: 'h', text: 'Leila' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Wohnkosten-Fokus',
              en: 'Double-rent barrier match',
              ne: 'दोहोरो कोठाभाडा समस्या पहिचान',
            },
            evidence: 'können sich schlicht keine doppelte Miete leisten ... Solange es keine unkomplizierten Wohnkostenzuschüsse gibt, bleibt das Auslandsjahr ein Privileg',
            explain: {
              en: 'Beate (c) highlights that trainees with their own apartments cannot pay double rent and calls for simple housing grants so it does not remain a privilege for wealthy families.',
              ne: 'आफ्नै कोठा भएका युवाले दोहोरो भाडा तिर्न नसक्ने भएकाले सजिलो आवास अनुदान चाहिने तर्क Beate (c) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer schildert, wie neue fachliche Methoden aus dem Ausland den Schritt in die eigene Firmengründung ermöglichten?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Kamil' },
              { key: 'c', label: 'c', text: 'Beate' },
              { key: 'd', label: 'd', text: 'Uwe' },
              { key: 'e', label: 'e', text: 'Ralf' },
              { key: 'f', label: 'f', text: 'Selina' },
              { key: 'g', label: 'g', text: 'Jürgen' },
              { key: 'h', label: 'h', text: 'Leila' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ablenker-Falle (Ralf e)',
              en: 'Off-topic distractor check (Ralf e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Dort lernte ich ungewohnte Teigführungen und neue Produktionsabläufe kennen ... gab mir nach der Rückkehr den Mut, gemeinsam mit meiner Schwester eine eigene Spezialitätenbäckerei zu gründen.',
            explain: {
              en: 'Kamil (b) describes how unfamiliar baking techniques learned in Lyon gave him the courage to start his own specialty bakery. (Ralf e is the unused distractor about relaxing train holidays in northern Italy.)',
              ne: 'लियोनमा सिकेको नयाँ बेकिङ सीपले आफ्नै बेकरी खोल्ने आँट दिएको अनुभव Kamil (b) को हो। (Ralf e सामान्य रेल यात्रा बिदाबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der betrieblichen Richtlinie zum gesetzlichen Bildungsurlaub eines Unternehmens. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Betriebsvereinbarung zum gesetzlichen Bildungsurlaub (Auszug)',
            subhead: 'Verbindliche Richtlinien der Personalabteilung für Anspruch, Kursanerkennung und Kostenregelung',
            paragraphs: [
              {
                de: '(28) · Alle Beschäftigten mit einer ununterbrochenen Betriebszugehörigkeit von mindestens sechs Monaten haben Anspruch auf bis zu fünf Arbeitstage bezahlte Freistellung je Kalenderjahr. Der schriftliche Antrag muss spätestens sechs Wochen vor Beginn der Maßnahme zusammen mit dem offiziellen Anerkennungsbescheid bei der Personalabteilung eingereicht werden. Muss ein fristgerecht gestellter Antrag wegen zwingender betrieblicher Gründe – etwa einer Häufung bereits genehmigter Urlaubsanträge im selben Team – abgelehnt werden, lässt sich der nicht genutzte Anspruch einmalig in das folgende Kalenderjahr übertragen.',
                marks: [
                  ['Betriebszugehörigkeit von mindestens sechs Monaten haben Anspruch auf bis zu fünf Arbeitstage', 'answer'],
                  ['spätestens sechs Wochen vor Beginn der Maßnahme', 'answer'],
                  ['Urlaubsanträge im selben Team', 'trap'],
                  ['einmalig in das folgende Kalenderjahr übertragen', 'answer'],
                ],
              },
              {
                de: '(29) · Im Rahmen dieser Richtlinie werden ausschließlich Präsenz- oder Live-Online-Seminare an staatlich anerkannten Bildungseinrichtungen bewilligt, die mindestens sechs volle Unterrichtsstunden pro Tag umfassen. Neben unmittelbar arbeitsplatzbezogenen Fachkursen gelten ausdrücklich auch akkreditierte Sprachkurse sowie Seminare zur politischen Bildung als förderfähig. Reine Selbstlernvideos ohne verbindliche Anwesenheitskontrolle sowie Freizeit- und Hobbykurse ohne offizielles Teilnahmezertifikat begründen hingegen keinen gesetzlichen Freistellungsanspruch.',
                marks: [
                  ['ausschließlich Präsenz- oder Live-Online-Seminare an staatlich anerkannten Bildungseinrichtungen', 'answer'],
                  ['mindestens sechs volle Unterrichtsstunden pro Tag', 'clue'],
                  ['Reine Selbstlernvideos ohne verbindliche Anwesenheitskontrolle sowie Freizeit- und Hobbykurse ohne offizielles Teilnahmezertifikat begründen hingegen keinen gesetzlichen Freistellungsanspruch', 'answer'],
                ],
              },
              {
                de: '(30) · Während des bewilligten Bildungsurlaubs zahlt der Arbeitgeber das vertraglich vereinbarte Grundgehalt ohne Kürzungen weiter; der reguläre Erholungsurlaub wird davon nicht berührt. Sämtliche Seminargebühren, Arbeitsmaterialien sowie Fahrt- und Übernachtungskosten tragen die Teilnehmenden grundsätzlich selbst. Bei nachweislich abteilungsrelevanten Fachkursen gewährt das Unternehmen auf gesonderten Antrag jedoch einen freiwilligen Zuschuss von bis zu vierhundert Euro pro Kalenderjahr, sofern die offizielle Teilnahmebescheinigung binnen vierzehn Tagen nach Kursende vorgelegt wird.',
                marks: [
                  ['zahlt der Arbeitgeber das vertraglich vereinbarte Grundgehalt ohne Kürzungen weiter', 'answer'],
                  ['Sämtliche Seminargebühren, Arbeitsmaterialien sowie', 'answer'],
                  ['Fahrt- und Übernachtungskosten', 'trap'],
                  ['tragen die Teilnehmenden grundsätzlich selbst', 'answer'],
                  ['einen freiwilligen Zuschuss von bis zu vierhundert Euro pro Kalenderjahr', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Gehaltsfortzahlung, Eigenkosten und möglicher Betriebszuschuss' },
              { key: 'b', de: 'Kündigungsschutz während unbezahlter mehrmonatiger Sabbaticals' },
              { key: 'c', de: 'Anspruchsvoraussetzungen, Antragsfristen und Übertragung ins Folgejahr' },
              { key: 'd', de: 'Steuerliche Absetzbarkeit privater Arbeitszimmer im Homeoffice' },
              { key: 'e', de: 'Erstattung sämtlicher Reisekosten bei verpflichtenden Dienstreisen' },
              { key: 'f', de: 'Anforderungen an anerkannte Kursformate und ausgeschlossene Angebote' },
              { key: 'g', de: 'Rückzahlungspflicht von Weiterbildungskosten bei Eigenkündigung' },
              { key: 'h', de: 'Bezahlter Sonderurlaub bei familiären Notfällen und privaten Umzügen' },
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
            answer: 'c',
            trapTag: {
              de: 'Einzelwort-Falle („Urlaubsanträge“)',
              en: 'Single-word trap (leave requests)',
              ne: 'एउटा शब्दमा झुक्किने जाल (बिदा)',
            },
            evidence: 'Betriebszugehörigkeit von mindestens sechs Monaten haben Anspruch auf bis zu fünf Arbeitstage ... spätestens sechs Wochen vor Beginn der Maßnahme ... einmalig in das folgende Kalenderjahr übertragen.',
            explain: {
              en: 'Paragraph (28) covers all three parts of heading c: eligibility (6 months’ tenure), the 6-week application deadline, and carrying over unused days into next year. Heading h invents family emergencies and moving leave.',
              ne: 'अनुच्छेद (28) ले शीर्षक c का तीनै बुँदा समेट्छ: ६ महिनाको योग्यता, ६ हप्ताअघिको म्याद र अर्को वर्ष सार्ने नियम। शीर्षक h मा पारिवारिक आपत् र बसाइँसराइको कुरा छ जुन पाठमा छैन।',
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
            answer: 'f',
            trapTag: {
              de: 'Gesamt-Struktur-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'ausschließlich Präsenz- oder Live-Online-Seminare an staatlich anerkannten Bildungseinrichtungen ... Reine Selbstlernvideos ohne verbindliche Anwesenheitskontrolle sowie Freizeit- und Hobbykurse ohne offizielles Teilnahmezertifikat begründen hingegen keinen gesetzlichen Freistellungsanspruch.',
            explain: {
              en: 'Paragraph (29) defines both criteria for eligible courses (recognized provider, live format, 6 hours/day) and excluded formats (self-paced videos, hobby courses), matching heading f completely.',
              ne: 'अनुच्छेद (29) ले मान्य हुने कोर्सका मापदण्ड र अमान्य हुने ढाँचा (अफलाइन भिडियो, सोखका कक्षा) दुवै स्पष्ट पार्छ, जुन शीर्षक f सँग ठ्याक्कै मिल्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Reisekosten-Wortfalle (e vs. a)',
              en: 'Travel-cost keyword trap',
              ne: 'यात्रा खर्च शब्दको जाल (e बनाम a)',
            },
            evidence: 'zahlt der Arbeitgeber das vertraglich vereinbarte Grundgehalt ohne Kürzungen weiter ... Sämtliche Seminargebühren, Arbeitsmaterialien sowie Fahrt- und Übernachtungskosten tragen die Teilnehmenden grundsätzlich selbst. ... einen freiwilligen Zuschuss von bis zu vierhundert Euro pro Kalenderjahr',
            explain: {
              en: 'Heading a captures all three points: continued base salary, participant-borne course/travel costs, and an optional €400 company grant. Heading e traps on travel costs and wrongly talks about mandatory business trips.',
              ne: 'शीर्षक a ले तलब निरन्तरता, आफ्नै खर्च र ४०० युरोको ऐच्छिक अनुदान तीनै समेट्छ। शीर्षक e यात्रा खर्च शब्द देखेर झुक्याउने अनिवार्य अफिसियल भ्रमणको जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein Karriere- und Bildungsportal zum Thema „Berufliche Auszeiten (Sabbaticals) – Luxus für wenige oder notwendige Investition in die Zukunft?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu mehrmonatigen beruflichen Auszeiten (Sabbaticals).',
            en: 'State your clear opinion on multi-month career breaks (sabbaticals).',
            ne: 'केही महिनाको व्यावसायिक बिदा (Sabbatical) बारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum immer mehr Berufstätige eine längere Auszeit vom Arbeitsalltag wünschen.',
            en: 'Give reasons why more and more working adults want a longer break from daily work.',
            ne: 'किन धेरैभन्दा धेरै जागिरेहरू नियमित कामबाट लामो विश्राम लिन चाहन्छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, im Berufsleben neue Kraft zu schöpfen oder sich weiterzuentwickeln.',
            en: 'Name other ways to recharge or grow professionally during working life.',
            ne: 'पेसागत जीवनमै नयाँ ऊर्जा बटुल्ने वा सीप बढाउने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Explain the advantages of those alternative approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets addressed thoroughly with concrete workplace examples. Under 75 words (<50%) triggers an automatic 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित पूरा हुनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clean 4-paragraph layout with B2 linking phrases (“In der aktuellen Debatte”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate subordinate-clause verb placement (“weil”, “obwohl”, “sodass”), reliable case endings, and clean passive or infinitive structures.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 work-and-learning terms (“Erschöpfung vorbeugen”, “Bildungsurlaub”, “Zeitwertkonto”, “berufliche Neuorientierung”) instead of repeating “gut / Pause / Arbeit”.',
            ne: '“gut / Pause / Arbeit” बारम्बार नदोहोर्‍याई “Erschöpfung vorbeugen”, “Bildungsurlaub”, “berufliche Neuorientierung” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über berufliche Auszeiten halte ich Sabbaticals keineswegs für überflüssigen Luxus, sondern für eine sinnvolle Investition in die langfristige Arbeitsfähigkeit. Da viele Menschen heute über vierzig Jahre lang erwerbstätig bleiben, reichen kurze Urlaube oft nicht mehr aus, um dauerhaft gesund und motiviert zu bleiben.

Dass immer mehr Beschäftigte eine mehrmonatige Pause wünschen, hat nachvollziehbare Ursachen. Einerseits führen ständige Erreichbarkeit, Personalmangel und hoher Termindruck zu schleichender Erschöpfung; andererseits verändert der schnelle technische Wandel viele Berufe so stark, dass Zeit für Abstand und gezielte Weiterbildung fehlt.

Da sich jedoch nicht alle Berufstätigen ein mehrmonatiges Sabbatical finanziell oder familiär leisten können, braucht es weitere alltagstaugliche Alternativen. Dazu gehören beispielsweise der jährliche gesetzliche Bildungsurlaub, eine befristete Reduzierung auf eine Vier-Tage-Woche, betrieblich begleitete Lern-Tandems oder interne Jobrotationen in andere Abteilungen.

Der große Vorteil dieser Alternativen liegt darin, dass sie ohne empfindliche Gehaltslücken auskommen, familiäre Verpflichtungen berücksichtigen und auch für kleinere Teams verlässlich planbar bleiben. Zusammenfassend lohnt es sich für Betriebe und Gesellschaft gleichermaßen, neben fairen Sabbatical-Modellen vielfältige, sozial offene Formen des lebenslangen Lernens zu fördern.`,
          marks: [
            ['halte ich Sabbaticals keineswegs für überflüssigen Luxus, sondern für eine sinnvolle Investition in die langfristige Arbeitsfähigkeit', 'answer'],
            ['Einerseits führen ständige Erreichbarkeit, Personalmangel und hoher Termindruck zu schleichender Erschöpfung', 'answer'],
            ['andererseits verändert der schnelle technische Wandel viele Berufe so stark, dass Zeit für Abstand und gezielte Weiterbildung fehlt', 'answer'],
            ['braucht es weitere alltagstaugliche Alternativen', 'clue'],
            ['der jährliche gesetzliche Bildungsurlaub, eine befristete Reduzierung auf eine Vier-Tage-Woche, betrieblich begleitete Lern-Tandems oder interne Jobrotationen', 'answer'],
            ['Der große Vorteil dieser Alternativen liegt darin, dass sie ohne empfindliche Gehaltslücken auskommen, familiäre Verpflichtungen berücksichtigen und auch für kleinere Teams verlässlich planbar bleiben', 'answer'],
            ['Zusammenfassend lohnt es sich für Betriebe und Gesellschaft gleichermaßen', 'clue'],
          ],
          why: {
            en: '173 words. Gives each of the 4 bullets its own focused paragraph, connects ideas smoothly with B2 structures (“keineswegs … sondern”, “Einerseits … andererseits”, “Da … jedoch”, “Zusammenfassend”), uses natural career vocabulary (“Arbeitsfähigkeit”, “Jobrotationen”, “Gehaltslücken”), and stays balanced throughout.',
            ne: '१७३ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेद दिइएको छ, “keineswegs … sondern”, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले लेख प्रभावशाली बनेको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde ein Sabbatical eine sehr gute Idee. Viele Leute arbeiten heute sehr viel und brauchen irgendwann eine lange Pause vom Büro.

Heute gibt es viel Stress bei der Arbeit und viele Menschen sind müde. Manchmal hat man einfach keine Lust mehr auf den gleichen Job und will reisen oder etwas Neues machen.

Man kann aber auch andere Sachen probieren. Zum Beispiel kann man weniger Stunden arbeiten oder am Abend einen Kurs besuchen. Das ist gut, weil man dann mehr Zeit für die Familie hat und nicht so viel Geld verliert. Deshalb sollten Firmen mehr Pausen erlauben.`,
          marks: [
            ['Ich finde ein Sabbatical eine sehr gute Idee', 'trap'],
            ['Heute gibt es viel Stress bei der Arbeit und viele Menschen sind müde', 'clue'],
            ['Man kann aber auch andere Sachen probieren', 'trap'],
            ['Das ist gut, weil man dann mehr Zeit für die Familie hat', 'trap'],
          ],
          why: {
            en: 'Only 97 words (well below the 150-word B2 target), repeats simple A2/B1 phrases (“sehr gute Idee”, “Leute”, “Sachen”, “Das ist gut”), treats bullets 3 and 4 superficially, and lacks B2 discourse connectors.',
            ne: 'जम्मा ९७ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gute Idee / Leute / Sachen” दोहोरिएको छ, बुँदा ३ र ४ सतही छन् र B2 स्तरका संयोजक संरचना छैनन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 blocks', ne: '१. ४ अनुच्छेदको योजना बनाउनुहोस्' },
            en: 'Aim for ~42–46 words per bullet so you land cleanly between 165 and 185 words while covering every single point.',
            ne: 'हरेक बुँदालाई ~४२–४६ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade links', ne: '२. B2 संयोजक चलाउनुहोस्' },
            en: 'Swap flat “und / aber / weil” chains for “keineswegs … sondern”, “Einerseits … andererseits”, “Da … jedoch”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “keineswegs … sondern”, “Einerseits … andererseits” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Check grammar', ne: '३. अन्त्यमा व्याकरण जाँच्नुहोस्' },
            en: 'Use the final 5 minutes to count words (>150), verify verb-final clauses, and check noun capitalization and endings.',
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
          'Sie arbeiten seit zwei Jahren als Projektkoordinatorin in einem mittelständischen Unternehmen. Im Herbst möchten Sie fünf Tage gesetzlichen Bildungsurlaub nutzen, um am staatlich anerkannten Intensivkurs „Datenanalyse und Projektsteuerung in der Praxis“ (12. bis 16. Oktober) teilzunehmen. Schreiben Sie eine formelle E-Mail an Frau Sabine Wendt in der Personalabteilung. Achtung: Die vier Notizkarten stehen absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine baldige Rückmeldung und bedanken Sie sich im Voraus für die Prüfung Ihres Antrags.',
            en: 'Politely ask for a prompt reply and thank them in advance for reviewing your request. (Scrambled — put this 4th, right before signing off!)',
            ne: 'छिटो जवाफको शिष्ट अनुरोध गर्दै निवेदन जाँचिदिएकोमा अग्रिम धन्यवाद दिनुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie, wie Ihre laufenden Aufgaben im Team während der fünf Tage zuverlässig vertreten werden.',
            en: 'Explain how your ongoing team tasks will be reliably covered during the five days. (Put this 3rd, after stating the job benefit!)',
            ne: 'पाँच दिन अनुपस्थित हुँदा टिमका चलिरहेका काम कसरी भरपर्दो रूपमा सम्हालिन्छन् स्पष्ट पार्नुहोस्। (फाइदा बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht sowie den genauen Zeitraum und Titel des anerkannten Intensivkurses.',
            en: 'State the reason for writing plus the exact dates and title of the recognized intensive course. (Put this 1st right after the greeting!)',
            ne: 'इमेलको मुख्य उद्देश्य, मान्यताप्राप्त कोर्सको नाम र ठ्याक्कै मिति खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Begründen Sie den fachlichen Nutzen dieses Intensivkurses für Ihre tägliche Arbeit im Unternehmen.',
            en: 'Explain the practical value of this intensive course for your daily work at the company. (Put this 2nd, right after the request!)',
            ne: 'यो कोर्सले कम्पनीको दैनिक काममा पुर्‍याउने व्यावहारिक फाइदा प्रस्ट पार्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed with concrete dates, course value, and a realistic handover plan. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (मिति/कोर्स, कामको फाइदा, सट्टा व्यवस्था, शिष्ट अनुरोध) स्पष्ट हुनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logically reordered (Betreff → Anrede → Antrag & Kursdaten → fachlicher Nutzen → Vertretungsplan → Dank & Bitte um Rückmeldung → Grußformel) using polite Konjunktiv II.',
            ne: 'छरिएका कार्डलाई औपचारिक क्रममा मिलाउने (Betreff → अनुरोध → फाइदा → सट्टा व्यवस्था → धन्यवाद/जवाफ अनुरोध → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and accurate German word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Appropriate HR/workplace vocabulary (“gesetzlicher Bildungsurlaub”, “Anerkennungsbescheid”, “Übergabeliste”, “fristgerecht beantragen”).',
            ne: 'औपचारिक कार्यालय र HR शब्दावली (“gesetzlicher Bildungsurlaub”, “Anerkennungsbescheid”, “Übergabeliste”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Antrag auf fünf Tage gesetzlichen Bildungsurlaub (12.–16. Oktober)

Sehr geehrte Frau Wendt,

hiermit möchte ich fristgerecht fünf Tage gesetzlichen Bildungsurlaub vom 12. bis 16. Oktober beantragen, um am staatlich anerkannten Intensivkurs „Datenanalyse und Projektsteuerung in der Praxis“ teilzunehmen. Den offiziellen Anerkennungsbescheid habe ich dieser E-Mail beigefügt.

Die vermittelten Methoden zur übersichtlichen Auswertung von Projektkennzahlen lassen sich unmittelbar in meiner täglichen Koordination anwenden und würden unsere Quartalsberichte deutlich effizienter gestalten.

Für einen reibungslosen Ablauf während meiner Abwesenheit ist bereits gesorgt: Mein Kollege Lukas Weber hat sich bereit erklärt, dringende Kundenanfragen zu übernehmen, und ich werde vorab eine vollständige Übergabeliste erstellen.

Für die Prüfung meines Antrags danke ich Ihnen herzlich im Voraus und würde mich über eine baldige schriftliche Rückmeldung sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Antrag auf fünf Tage gesetzlichen Bildungsurlaub (12.–16. Oktober)', 'clue'],
            ['hiermit möchte ich fristgerecht fünf Tage gesetzlichen Bildungsurlaub vom 12. bis 16. Oktober beantragen, um am staatlich anerkannten Intensivkurs „Datenanalyse und Projektsteuerung in der Praxis“ teilzunehmen', 'answer'],
            ['Die vermittelten Methoden zur übersichtlichen Auswertung von Projektkennzahlen lassen sich unmittelbar in meiner täglichen Koordination anwenden', 'answer'],
            ['Mein Kollege Lukas Weber hat sich bereit erklärt, dringende Kundenanfragen zu übernehmen, und ich werde vorab eine vollständige Übergabeliste erstellen', 'answer'],
            ['Für die Prüfung meines Antrags danke ich Ihnen herzlich im Voraus und würde mich über eine baldige schriftliche Rückmeldung sehr freuen', 'answer'],
          ],
          why: {
            en: '126 words. Unscrambles all 4 cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with an informative Betreff and formal greeting, mentions attaching the official recognition certificate, proves direct value for the company, gives a concrete team coverage plan, and closes politely in Konjunktiv II.',
            ne: '१२६ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रम (३ → ४ → २ → १) मा मिलाइएको छ, स्पष्ट Betreff, प्रमाणपत्र संलग्न, कम्पनीलाई हुने फाइदा, सहकर्मीसँगको सट्टा योजना र शिष्ट Konjunktiv II अन्त्य छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Wendt,

bitte antworten Sie mir schnell und danke schon mal. Meine Kollegen können meine Arbeit in der Woche irgendwie mitmachen. Ich möchte nämlich im Oktober fünf Tage Bildungsurlaub für einen Datenkurs nehmen. Der Kurs ist bestimmt sehr interessant für meine Zukunft, deshalb müssen Sie mir das bitte genehmigen.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Wendt', 'trap'],
            ['bitte antworten Sie mir schnell und danke schon mal', 'trap'],
            ['irgendwie mitmachen', 'trap'],
            ['im Oktober fünf Tage Bildungsurlaub für einen Datenkurs nehmen', 'clue'],
            ['müssen Sie mir das bitte genehmigen', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 53 words (barely above the 50-word zero-point cutoff!). Follows the scrambled order blindly, omits exact dates and course title, offers a vague handover (“irgendwie mitmachen”), uses casual “Hallo / Viele Grüße”, and sounds pushy (“müssen Sie mir …”) without explaining any benefit for the company.',
            ne: 'जम्मा ५३ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेखिएको छ, ठ्याक्कै मिति र कोर्स नाम छुटेको छ, सट्टा व्यवस्था अस्पष्ट (“irgendwie”) छ, “Hallo / Viele Grüße” अनौपचारिक भयो र “müssen Sie mir” आदेशात्मक सुनियो।',
          },
        },
        protocol: [
          {
            label: { en: '1. Sort cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 scrambled cards logically before writing (1 Request & dates → 2 Benefit for firm → 3 Team coverage → 4 Thanks & reply).',
            ne: 'लेख्नुअघि ४ कार्डलाई क्रम दिनुहोस् (१ अनुरोध र मिति → २ कम्पनीको फाइदा → ३ सट्टा व्यवस्था → ४ धन्यवाद र जवाफ अनुरोध)।',
          },
          {
            label: { en: '2. Keep HR formality', ne: '२. औपचारिक HR शैली राख्नुहोस्' },
            en: 'Include a crisp “Betreff:”, “Sehr geehrte Frau …,”, lowercase first word after the comma, and “Mit freundlichen Grüßen” + full name.',
            ne: 'स्पष्ट “Betreff:”, “Sehr geehrte Frau …,”, अल्पविरामपछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Show reliability', ne: '३. जिम्मेवार योजना देखाउनुहोस्' },
            en: 'Name a colleague for backup, mention a handover list, and attach the official Anerkennungsbescheid so HR can approve smoothly.',
            ne: 'सट्टा काम गर्ने सहकर्मी, हस्तान्तरण सूची र मान्यता प्रमाणपत्र संलग्न रहेको उल्लेख गर्दा स्वीकृति सहज हुन्छ।',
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
        promptTitle: 'Thema: Weiterbildung im Berufsleben – Bildungsurlaub, berufsbegleitendes Studium, Online-Zertifikate oder Praktikum in einer anderen Branche?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und beschreiben Sie mehrere Wege, sich neben dem Beruf gezielt weiterzubilden.',
            cue: 'Bildungsurlaub · berufsbegleitendes Studium · Online-Zertifikate · Branchenpraktikum',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Stellen Sie eine dieser Möglichkeiten ausführlicher vor (Ablauf, Zeitaufwand, Kosten und praktische Umsetzung).',
            cue: 'Fokus: zum Beispiel gesetzlicher Bildungsurlaub',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen Ihrer gewählten Weiterbildungsform ausgewogen ab.',
            cue: 'Einerseits (bezahlte Zeit, volle Konzentration) … andererseits (eigene Kursgebühren, nur fünf Tage)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, bedanken Sie sich und gehen Sie spontan auf Fragen von Partner und Prüfenden ein.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Wenn man fünf Tage lang im Bildungsurlaub ist, wartet am Montag oft ein riesiger Berg unerledigter Arbeit. Wie lässt sich das im Alltag vermeiden?',
            en: 'Thanks for your clear talk! When you take five days of educational leave, a huge pile of unfinished work often waits on Monday. How can you avoid that in practice?',
            ne: 'स्पष्ट प्रस्तुतिको लागि धन्यवाद! पाँच दिन शैक्षिक बिदामा बस्दा सोमबार अफिसमा थुप्रै काम थुप्रिने डर हुन्छ। व्यवहारमा यसलाई कसरी टार्ने नि?',
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Wer sollte Ihrer Meinung nach die Hauptkosten für berufliche Weiterbildung tragen – eher die Arbeitgeber oder die Beschäftigten selbst?',
            en: 'In your opinion, who should carry the main costs of professional continuing education — employers or employees themselves?',
            ne: 'तपाईंको विचारमा पेसागत तालिमको मुख्य खर्च कसले बेहोर्नुपर्छ — रोजगारदाताले कि कर्मचारी आफैँले?',
          },
          {
            speaker: 'Prüfer (Herr Sommer)',
            gender: 'male',
            de: 'Wie unterscheidet sich das Angebot an beruflicher Weiterbildung in Deutschland von den Möglichkeiten, die Sie aus Nepal oder anderen Ländern kennen?',
            en: 'How do continuing-education options in Germany compare with what you know from Nepal or other countries?',
            ne: 'जर्मनीमा कामदारका लागि पाइने तालिमका अवसरहरू नेपाल वा तपाईंले चिनेका अरू देशका अवसरभन्दा कसरी फरक छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Weiterbildung im Berufsleben“ beleuchten. Da sich Anforderungen in fast allen Branchen rasant verändern, stehen Berufstätigen ganz unterschiedliche Wege offen: Man kann den gesetzlichen Bildungsurlaub nutzen, ein berufsbegleitendes Abend- oder Wochenendstudium aufnehmen, gezielte Online-Zertifikate abschließen oder über ein kurzes Praktikum Einblick in eine völlig andere Branche gewinnen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['den gesetzlichen Bildungsurlaub nutzen, ein berufsbegleitendes Abend- oder Wochenendstudium aufnehmen, gezielte Online-Zertifikate abschließen oder über ein kurzes Praktikum Einblick in eine völlig andere Branche gewinnen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich den gesetzlichen Bildungsurlaub, weil viele Beschäftigte diese Möglichkeit noch gar nicht kennen. In fast allen deutschen Bundesländern haben Angestellte jedes Jahr Anspruch auf fünf bezahlte Arbeitstage für ein staatlich anerkanntes Seminar – egal ob es sich um einen Fachkurs, eine Sprachintensivwoche oder politische Bildung handelt. Man stellt den Antrag mindestens sechs Wochen vorher beim Arbeitgeber, erhält sein reguläres Gehalt weiter und kann sich eine volle Woche ohne Alltagsablenkung auf ein Thema konzentrieren.',
            marks: [
              ['Genauer vorstellen möchte ich den gesetzlichen Bildungsurlaub', 'clue'],
              ['Anspruch auf fünf bezahlte Arbeitstage für ein staatlich anerkanntes Seminar', 'answer'],
              ['erhält sein reguläres Gehalt weiter und kann sich eine volle Woche ohne Alltagsablenkung auf ein Thema konzentrieren', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Form. Ein großer Vorteil ist, dass die Weiterbildung nicht auf Kosten der knappen Freizeit oder der regulären Urlaubstage geht und man durch den Abstand zum Büro wirklich tief in neue Inhalte eintaucht. Auf der anderen Seite tragen Teilnehmende die Seminargebühren und mögliche Reisekosten meistens selbst, und für einen kompletten Berufswechsel reichen fünf Tage natürlich nicht aus. Zusammenfassend ist der Bildungsurlaub ein hervorragender Baustein, um regelmäßig frische Impulse zu sammeln. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Form', 'clue'],
              ['nicht auf Kosten der knappen Freizeit oder der regulären Urlaubstage geht', 'answer'],
              ['Auf der anderen Seite tragen Teilnehmende die Seminargebühren und mögliche Reisekosten meistens selbst', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Wenn man fünf Tage lang im Bildungsurlaub ist, wartet am Montag oft ein riesiger Berg unerledigter Arbeit. Wie lässt sich das im Alltag vermeiden?',
            marks: [
              ['ein riesiger Berg unerledigter Arbeit', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein sehr wichtiger Einwand aus der Praxis! Aus meiner Erfahrung hilft vor allem frühe Planung: Weil man den Antrag ohnehin mindestens sechs Wochen vorher einreicht, kann man das Team rechtzeitig informieren, feste Vertretungen für dringende Aufgaben festlegen und sich für den Montagmorgen nach der Rückkehr gezielt zwei Stunden zum Sortieren der Nachrichten blocken.',
            marks: [
              ['Das ist ein sehr wichtiger Einwand aus der Praxis', 'clue'],
              ['feste Vertretungen für dringende Aufgaben festlegen und sich für den Montagmorgen nach der Rückkehr gezielt zwei Stunden zum Sortieren der Nachrichten blocken', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Wer sollte Ihrer Meinung nach die Hauptkosten für berufliche Weiterbildung tragen – eher die Arbeitgeber oder die Beschäftigten selbst?',
            marks: [
              ['die Hauptkosten für berufliche Weiterbildung tragen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Meiner Ansicht nach hängt das stark vom Ziel der Weiterbildung ab. Wenn ein Kurs unmittelbar für neue Aufgaben im Betrieb benötigt wird, sollte eindeutig der Arbeitgeber sowohl die Zeit als auch die Gebühren übernehmen. Geht es hingegen um eine ganz persönliche Neuorientierung in eine andere Branche, finde ich eine geteilte Finanzierung aus Eigenanteil und staatlichen Förderprogrammen fair – besonders damit kleinere Betriebe nicht überfordert werden.',
            marks: [
              ['hängt das stark vom Ziel der Weiterbildung ab', 'clue'],
              ['Wenn ein Kurs unmittelbar für neue Aufgaben im Betrieb benötigt wird, sollte eindeutig der Arbeitgeber sowohl die Zeit als auch die Gebühren übernehmen', 'answer'],
              ['eine geteilte Finanzierung aus Eigenanteil und staatlichen Förderprogrammen fair', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak freely from brief keyword notes rather than reading full sentences. Clearly signpost each transition (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”), and answer both partner and examiner questions with structured two-to-three-sentence replies.',
          ne: 'पूरै वाक्य नलेखी मुख्य शब्दको टिपोट हेरेर स्वतन्त्र रूपमा बोल्नुहोस्। हरेक खण्ड परिवर्तन स्पष्ट जनाउनुहोस् र साथी तथा परीक्षकका प्रश्नमा २–३ सन्तुलित वाक्यमा जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword boxes for Teil 1 and reserve 7 minutes to outline your Teil 2 debate arguments and compromise.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द लेख्न ८ मिनेट दिनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौता तयार पार्नुहोस्।',
          },
          {
            label: { en: '2. Signpost sections', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Announce each step aloud (“In meinem Vortrag …”, “Genauer vorstellen …”, “Zusammenfassend …”) so examiners follow effortlessly.',
            ne: 'हरेक भाग स्पष्ट संकेत शब्दले सुरु गर्नुहोस् ताकि परीक्षकले संरचना सजिलै पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Answer with nuance', ne: '३. सन्तुलित जवाफ दिनुहोस्' },
            en: 'Avoid one-line answers during Q&A — acknowledge the question, distinguish two cases (“Wenn … hingegen …”), and end crisply.',
            ne: 'प्रश्नोत्तरमा छोटो एक-वाक्य उत्तर नदिनुहोस् — प्रश्नको सम्मान गर्दै दुई पक्ष छुट्याएर स्पष्ट निष्कर्ष दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte jede beschäftigte Person in Deutschland alle fünf Jahre einen gesetzlichen Anspruch auf eine mehrmonatige bezahlte Weiterbildungsauszeit haben?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob ein gesetzlicher Anspruch auf eine mehrmonatige bezahlte Weiterbildungsauszeit alle fünf Jahre sinnvoll ist.',
            cue: 'Ich bin klar dafür, weil … / Ein pauschales Recht sehe ich kritisch …',
          },
          {
            head: '2. Zukunftssicherheit & Fairness (Pro)',
            prompt: 'Schneller Wandel am Arbeitsmarkt · Chancengleichheit auch für geringere Einkommen · Vorbeugung gegen Erschöpfung.',
            cue: 'Soziale Teilhabe & langfristige Arbeitsfähigkeit',
          },
          {
            head: '3. Kleinbetriebe & Kosten (Kontra)',
            prompt: 'Akuter Fachkräftemangel in kleinen Firmen · hohe Lohnfortzahlung · Risiko fehlender Lernerfolge ohne klare Kontrolle.',
            cue: 'Belastung kleiner Betriebe & Finanzierung',
          },
          {
            head: '4. Tragfähiger Kompromiss',
            prompt: 'Greifen Sie die Einwände Ihres Partners auf und entwickeln Sie gemeinsam eine realistische, gestaffelte Lösung.',
            cue: 'Wie wäre folgender Mittelweg …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Aber denk doch mal an kleine Handwerksbetriebe oder Arztpraxen mit sechs Mitarbeitenden! Wenn dort alle fünf Jahre jemand mehrere Monate bezahlt fehlt, bricht der ganze Betrieb zusammen.',
            en: 'Just think about small craft shops or medical practices with six staff! If someone takes several paid months off every five years, the whole business collapses.',
            ne: 'छ जना मात्र कर्मचारी भएको सानो कारखाना वा क्लिनिकको कुरा सोच त! हरेक पाँच वर्षमा कोही महिनौँ तलबसहित बिदामा गए पूरै व्यवसाय ठप्प हुन्छ नि।',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Und wer soll das überhaupt bezahlen? Wenn Lohnnebenkosten oder Steuern deswegen steigen, verlieren Unternehmen an Wettbewerbsfähigkeit und am Ende leiden alle darunter.',
            en: 'And who is supposed to pay for it? If payroll costs or taxes go up because of this, companies lose competitiveness and everyone suffers in the end.',
            ne: 'अनि यसको खर्च कसले तिर्ने नि? यसले कर वा तलब खर्च बढायो भने कम्पनीहरू प्रतिस्पर्धामा पछि पर्छन् र अन्त्यमा सबैलाई असर पर्छ।',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Wie willst du außerdem verhindern, dass manche eine bezahlte Weiterbildungsauszeit einfach als verlängerten Urlaub nutzen, ohne am Ende wirklich etwas Neues gelernt zu haben?',
            en: 'Also, how do you stop some people from simply treating a paid learning break as an extended holiday without actually learning anything new?',
            ne: 'त्यसमाथि, कोही मान्छेले सिकाइको नाममा तलबसहितको बिदालाई लामो घुमघाम मात्र बनाउँदैनन् भन्ने ग्यारेन्टी कसरी गर्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt in unsere Streitfrage einsteigen. Grundsätzlich befürworte ich einen gesetzlichen Anspruch auf eine bezahlte Weiterbildungsauszeit sehr stark. Viele Berufe verändern sich durch Digitalisierung und Klimawandel so schnell, dass ein paar einzelne Kurstage nicht mehr genügen. Ohne gesetzliche Absicherung können sich heute fast nur Gutverdienende eine längere Lernpause leisten, während Menschen mit kleinerem Einkommen den Anschluss verlieren.',
            marks: [
              ['Grundsätzlich befürworte ich einen gesetzlichen Anspruch auf eine bezahlte Weiterbildungsauszeit sehr stark', 'answer'],
              ['Ohne gesetzliche Absicherung können sich heute fast nur Gutverdienende eine längere Lernpause leisten', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Den Gedanken an mehr Chancengleichheit finde ich sympathisch, aber ein pauschales Recht alle fünf Jahre halte ich für unrealistisch. Stell dir eine kleine Bäckerei oder eine Pflegepraxis mit sieben Leuten vor: Wenn dort regelmäßig Fachkräfte für drei Monate bezahlt ausfallen, können diese Betriebe weder das Gehalt weiterzahlen noch kurzfristig Ersatz finden.',
            marks: [
              ['Den Gedanken an mehr Chancengleichheit finde ich sympathisch, aber', 'clue'],
              ['können diese Betriebe weder das Gehalt weiterzahlen noch kurzfristig Ersatz finden', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du eine absolut berechtigte Sorge an – kleine Betriebe dürfen wir natürlich nicht überfordern. Gleichzeitig kostet es die gesamte Wirtschaft langfristig noch viel mehr, wenn Beschäftigte mit fünfzig ausbrennen oder veraltete Qualifikationen haben. Deshalb dürfte die Lohnfortzahlung nicht allein auf den Schultern einzelner Kleinbetriebe liegen, sondern müsste über einen gemeinsamen Weiterbildungsfonds abgefedert werden.',
            marks: [
              ['Da sprichst du eine absolut berechtigte Sorge an', 'clue'],
              ['kostet es die gesamte Wirtschaft langfristig noch viel mehr, wenn Beschäftigte mit fünfzig ausbrennen oder veraltete Qualifikationen haben', 'answer'],
              ['über einen gemeinsamen Weiterbildungsfonds abgefedert werden', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Ein gemeinsamer Fonds würde kleine Firmen zwar entlasten, aber mich beschäftigt noch ein zweiter Punkt: Woher wissen wir, dass eine solche bezahlte Auszeit wirklich für echte Qualifizierung genutzt wird und nicht wie ein verlängerter Sommerurlaub verpufft?',
            marks: [
              ['Ein gemeinsamer Fonds würde kleine Firmen zwar entlasten, aber', 'clue'],
              ['nicht wie ein verlängerter Sommerurlaub verpufft', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das sehe ich ganz genauso – ohne klare Spielregeln verliert das Modell sofort die Akzeptanz. Wie wäre daher folgender Kompromiss: Statt starr alle fünf Jahre gilt der Anspruch alle sieben Jahre für vier bis zwölf Wochen, finanziert über einen solidarischen Fonds, der Kleinbetrieben auch Zuschüsse für Vertretungskräfte zahlt. Außerdem wird die Förderung streng an staatlich anerkannte Kurse mit Abschlussnachweis gekoppelt, und Teams sprechen die Zeiträume frühzeitig ab.',
            marks: [
              ['Das sehe ich ganz genauso', 'clue'],
              ['Wie wäre daher folgender Kompromiss', 'clue'],
              ['alle sieben Jahre für vier bis zwölf Wochen, finanziert über einen solidarischen Fonds, der Kleinbetrieben auch Zuschüsse für Vertretungskräfte zahlt', 'answer'],
              ['streng an staatlich anerkannte Kurse mit Abschlussnachweis gekoppelt', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Mit diesem gestaffelten Modell kann ich mich wirklich gut anfreunden! Durch den siebenjährigen Rhythmus, die finanzielle Entlastung für kleine Betriebe und den verpflichtenden Kursnachweis bleiben beide Seiten geschützt. Halten wir genau diesen Kompromiss als unser gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem gestaffelten Modell kann ich mich wirklich gut anfreunden', 'clue'],
              ['Halten wir genau diesen Kompromiss als unser gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top Goethe B2 Interaction marks come from directly responding to your partner’s last objection (“Da sprichst du eine absolut berechtigte Sorge an …”, “Das sehe ich ganz genauso …”) before offering a concrete safeguard and reaching a shared conclusion.',
          ne: 'साथीको भर्खरैको आपत्तिलाई प्रत्यक्ष सम्बोधन गरेर (“Da sprichst du eine absolut berechtigte Sorge an …”, “Das sehe ich ganz genauso …”) ठोस समाधान र साझा सम्झौतामा पुगे B2 Interaction मा उत्कृष्ट अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both views', ne: '१. दुवै पक्ष तयार पार्नुहोस्' },
            en: 'Write down 2 solid arguments for your side, 2 objections your partner is likely to raise, and 1 workable compromise.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. React every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns crisp (~35 seconds): first acknowledge your partner’s point, then add a fresh reason or condition.',
            ne: 'एक पालो करिब ३५ सेकेन्ड बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो नयाँ तर्क थप्नुहोस्।',
          },
          {
            label: { en: '3. Seal the deal', ne: '३. साझा निष्कर्ष निकाल्नुहोस्' },
            en: 'Around minute 4, open the compromise with “Wie wäre daher folgender Kompromiss …” and invite your partner’s agreement.',
            ne: 'चौथो मिनेटतिर “Wie wäre daher folgender Kompromiss …” बाट बीचको बाटो राखेर साथीको सहमतिमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_30
