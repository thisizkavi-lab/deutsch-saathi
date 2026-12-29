// Goethe-Zertifikat B2 (2025 Format) — Complete Official-Length Examination
// Übungssatz 03 · Gesundheit & Gesellschaft
// Themes: Preventive medicine, volunteering, demographic change, mental health at uni, sleep science.

export const MOCK_B2_03 = {
  id: 'b2-03',
  level: 'b2',
  title: 'Übungssatz 03 · Gesundheit & Gesellschaft',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Gespräche (1× · 5 Clips × 2 Aufgaben = 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Gespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Gespräche aus dem Alltag. Zu jedem Text gibt es zwei Aufgaben. Sie hören jeden Text nur EINMAL. Entscheiden Sie beim Hören, ob die erste Aussage richtig oder falsch ist, und wählen Sie bei der zweiten Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0a',
            format: 'rf',
            prompt: 'Im Betrieb findet der diesjährige Gesundheitstag erst im Herbst statt.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür meldet sich der Mitarbeiter beim Gesundheitstag an?',
            options: [
              { key: 'a', label: 'a', text: 'Für einen Sehtest am Arbeitsplatz.' },
              { key: 'b', label: 'b', text: 'Für eine Ernährungsberatung in der Kantine.' },
              { key: 'c', label: 'c', text: 'Für eine kurze Rückenschulung.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          // TEXT 1 (Items 1–2) · Preventive medicine
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'David',
                gender: 'male',
                de: 'Sag mal, Katrin, sammelst du eigentlich noch Punkte im Vorsorge-Bonusprogramm deiner Krankenkasse? Ich überlege gerade, mich dort auch anzumelden.',
                marks: [
                  ['Vorsorge-Bonusprogramm deiner Krankenkasse', 'clue'],
                ],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Am Anfang war ich total begeistert, weil man für Zahnarztcheck und Impfungen jedes Jahr achtzig Euro zurückbekommt. Aber ehrlich gesagt melde ich mich zum Jahresende wieder ab. Ständig muss ich Stempel hochladen, Fristen kontrollieren und fehlenden Nachweisen hinterhertelefonieren. Zu den Vorsorgeuntersuchungen gehe ich natürlich weiter, nur eben ohne diesen Papierkram.',
                marks: [
                  ['Am Anfang war ich total begeistert', 'trap'],
                  ['melde ich mich zum Jahresende wieder ab', 'answer'],
                  ['Zu den Vorsorgeuntersuchungen gehe ich natürlich weiter', 'clue'],
                ],
              },
              {
                speaker: 'David',
                gender: 'male',
                de: 'Verstehe, das klingt wirklich mühsam. Ich wollte eigentlich vor allem wissen, ob sich der Rückenkurs im Bürgerzentrum lohnt. Du warst doch mal in so einer Gruppe.',
                marks: [
                  ['Rückenkurs im Bürgerzentrum', 'clue'],
                ],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Ja, aber ich gehe dienstags in die Physiotherapie-Praxis am Bahnhof. Im Bürgerzentrum war ich nie – warum nimmst du nicht einfach das Fitnessstudio neben deiner Wohnung? Die Kasse bezuschusst beide Kurse fast gleich hoch.',
                marks: [
                  ['ich gehe dienstags in die Physiotherapie-Praxis am Bahnhof', 'trap'],
                  ['Die Kasse bezuschusst beide Kurse fast gleich hoch', 'trap'],
                ],
              },
              {
                speaker: 'David',
                gender: 'male',
                de: 'Das Studio kenne ich, aber deren letzter Kurs startet schon um halb sechs. Da stehe ich im Spätdienst noch im Labor. Im Bürgerzentrum beginnt die Gruppe erst um zwanzig Uhr – das ist der einzige Termin, den ich nach Feierabend verlässlich schaffe.',
                marks: [
                  ['deren letzter Kurs startet schon um halb sechs', 'clue'],
                  ['Im Bürgerzentrum beginnt die Gruppe erst um zwanzig Uhr – das ist der einzige Termin, den ich nach Feierabend verlässlich schaffe', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Katrin möchte das Bonusprogramm ihrer Krankenkasse auch im nächsten Jahr weiter nutzen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfangslob-und-Wende-Falle',
                  en: 'Early-praise pivot trap',
                  ne: 'सुरुको तारिफपछि पल्टिने जाल',
                },
                evidence: 'Aber ehrlich gesagt melde ich mich zum Jahresende wieder ab.',
                explain: {
                  en: 'Katrin liked the 80-euro reward at first, but the admin hassle annoyed her so much that she is quitting the program at year-end while still going to checkups on her own.',
                  ne: 'सुरुमा ८० युरो बोनस मन परे पनि कागजी झन्झटले गर्दा Katrin ले वर्षको अन्त्यमा त्यो कार्यक्रम छोड्दै छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Warum wählt David den Rückenkurs im Bürgerzentrum?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil seine Krankenkasse dort einen höheren Anteil übernimmt.' },
                  { key: 'b', label: 'b', text: 'Weil Katrin denselben Kurs am Dienstagabend besucht.' },
                  { key: 'c', label: 'c', text: 'Weil die späte Uhrzeit zu seinen Arbeitszeiten passt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausschluss-Falle',
                  en: 'Ruled-out option trap',
                  ne: 'काटिसकिएको विकल्पको जाल',
                },
                evidence: 'Im Bürgerzentrum beginnt die Gruppe erst um zwanzig Uhr – das ist der einzige Termin, den ich nach Feierabend verlässlich schaffe.',
                explain: {
                  en: 'Both courses get almost the same insurance subsidy (rules out a), and Katrin goes to a different clinic (rules out b). Only the 8 p.m. start fits David’s late shifts.',
                  ne: 'दुवै ठाउँमा बिमाको छुट उस्तै छ (a गलत) र Katrin अर्कै ठाउँमा जान्छिन् (b गलत)। बेलुका ८ बजेको समय मात्र David को ड्युटीसँग मिल्छ।',
                },
              },
            ],
          },

          // TEXT 2 (Items 3–4) · Mental health at uni
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hey Felix, du siehst ziemlich erschöpft aus. Hast du dich schon bei der psychologischen Beratungsstelle auf dem Campus gemeldet, wie wir letzte Woche besprochen hatten?',
                marks: [
                  ['psychologischen Beratungsstelle auf dem Campus', 'clue'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Ja, ich habe direkt angerufen und wollte eigentlich ein vertrauliches Einzelgespräch wegen meiner Prüfungsangst. Leider gibt es dafür erst in fünf Wochen wieder freie Plätze. Die Mitarbeiterin hat mich dann aber sofort in einen offenen Workshop gegen Prüfungsstress aufgenommen, der schon übermorgen startet.',
                marks: [
                  ['wollte eigentlich ein vertrauliches Einzelgespräch', 'trap'],
                  ['Leider gibt es dafür erst in fünf Wochen wieder freie Plätze', 'answer'],
                  ['in einen offenen Workshop gegen Prüfungsstress aufgenommen', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das ist doch ein guter erster Schritt! Und überlegst du immer noch, das Statistik-Modul ins nächste Semester zu schieben?',
                marks: [
                  ['das Statistik-Modul ins nächste Semester zu schieben', 'trap'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Bin unsicher. Vielleicht reicht es ja, wenn wir nächste Woche einfach zwei Nächte zusammen in der Bibliothek durchlernen.',
                marks: [
                  ['zwei Nächte zusammen in der Bibliothek durchlernen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Bloß nicht! Das habe ich im vorigen Semester probiert und am Prüfungstag meinen eigenen Namen fast vergessen. Und das Modul zu schieben verlängert dein Studium nur unnötig. Mach lieber jeden Abend pünktlich um neunzehn Uhr Schluss und halte dir mindestens einen kompletten Tag pro Woche absolut lernfrei – danach speichert dein Kopf viel mehr.',
                marks: [
                  ['Bloß nicht! Das habe ich im vorigen Semester probiert', 'trap'],
                  ['das Modul zu schieben verlängert dein Studium nur unnötig', 'trap'],
                  ['Mach lieber jeden Abend pünktlich um neunzehn Uhr Schluss und halte dir mindestens einen kompletten Tag pro Woche absolut lernfrei', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Felix hat für diese Woche ein Einzelgespräch bei der Beratungsstelle bekommen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Wunsch-vs.-Realität-Falle',
                  en: 'Wish vs. reality trap',
                  ne: 'चाहना र वास्तविकताको जाल',
                },
                evidence: 'Leider gibt es dafür erst in fünf Wochen wieder freie Plätze.',
                explain: {
                  en: 'Felix wanted a one-on-one session, but none are free for five weeks; the session starting in two days is an open group workshop, not an individual appointment.',
                  ne: 'Felix ले एकल भेट चाहेका थिए, तर ५ हप्तासम्म पालो छैन; पर्सि सुरु हुने चाहिँ सामूहिक वर्कसप मात्र हो।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt Lakshmi ihrem Kommilitonen für die Vorbereitung?',
                options: [
                  { key: 'a', label: 'a', text: 'Das schwierigste Fach auf das kommende Semester zu verschieben.' },
                  { key: 'b', label: 'b', text: 'Feste tägliche Endzeiten und einen ganzen Ruhetag einzuhalten.' },
                  { key: 'c', label: 'c', text: 'Kurz vor der Prüfung gemeinsam nachts in der Bibliothek zu üben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ablehnungs-Falle',
                  en: 'Rejected-idea trap',
                  ne: 'अस्वीकार गरिएको सुझावको जाल',
                },
                evidence: 'Mach lieber jeden Abend pünktlich um neunzehn Uhr Schluss und halte dir mindestens einen kompletten Tag pro Woche absolut lernfrei',
                explain: {
                  en: 'Lakshmi rejects both all-nighters (“Bloß nicht!”) and postponing the module; instead she recommends stopping at 7 p.m. and taking one full study-free day each week.',
                  ne: 'Lakshmi ले रातभरि पढ्ने र विषय सार्ने दुवै कुरा काट्छिन्; उनले साँझ ७ बजे पढाइ बन्द गर्ने र हप्तामा एक दिन पूरै आराम गर्ने सल्लाह दिन्छिन्।',
                },
              },
            ],
          },

          // TEXT 3 (Items 5–6) · Volunteering
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Jens, du wolltest doch ursprünglich bei der Freiwilligen Feuerwehr einsteigen. Hat das geklappt?',
                marks: [
                  ['ursprünglich bei der Freiwilligen Feuerwehr einsteigen', 'trap'],
                ],
              },
              {
                speaker: 'Jens',
                gender: 'male',
                de: 'Leider nicht, weil die Übungsabende immer auf meine Reisetage fallen. Stattdessen bin ich seit April fest im Team der örtlichen Tafel. Jeden Samstagvormittag sortiere ich dort Obst- und Gemüsekisten für bedürftige Haushalte – das passt super in meinen Alltag, und ich bleibe auf jeden Fall dabei.',
                marks: [
                  ['Stattdessen bin ich seit April fest im Team der örtlichen Tafel', 'answer'],
                  ['Jeden Samstagvormittag sortiere ich dort Obst- und Gemüsekisten', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Klasse! Ich mache ja seit einem Jahr ehrenamtlich Lernpatenschaft für Fünftklässler an der Gesamtschule.',
                marks: [
                  ['Lernpatenschaft für Fünftklässler', 'clue'],
                ],
              },
              {
                speaker: 'Jens',
                gender: 'male',
                de: 'Und wie läuft es? Ich stelle mir vor, dass der Mathestoff und die Abstimmung mit den Lehrkräften ganz schön anstrengend sein können.',
                marks: [
                  ['der Mathestoff und die Abstimmung mit den Lehrkräften', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ach, die Aufgaben in der fünften Klasse schaffe ich locker, und die Schulleitung organisiert die Räume wirklich vorbildlich. Was mir manchmal schwerfällt, ist eher die emotionale Abgrenzung: Wenn Kinder erzählen, dass die Familie ihre Wohnung verliert, nehme ich diese Sorgen oft mit nach Hause.',
                marks: [
                  ['die Aufgaben in der fünften Klasse schaffe ich locker', 'trap'],
                  ['die Schulleitung organisiert die Räume wirklich vorbildlich', 'trap'],
                  ['Was mir manchmal schwerfällt, ist eher die emotionale Abgrenzung', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Jens engagiert sich seit dem Frühjahr regelmäßig bei der Lebensmittelausgabe.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym- & Alternativen-Falle',
                  en: 'Synonym & backup-plan trap',
                  ne: 'समानार्थी र वैकल्पिक योजनाको जाल',
                },
                evidence: 'Stattdessen bin ich seit April fest im Team der örtlichen Tafel.',
                explain: {
                  en: 'Even though the fire brigade fell through, Jens joined the local food bank (“Tafel” = Lebensmittelausgabe) in April (“seit dem Frühjahr”) and helps every Saturday morning.',
                  ne: 'दमकलको योजना नमिले पनि अप्रिल (वसन्त) देखि उनी हरेक शनिबार स्थानीय खाद्य सहयोग केन्द्र (“Tafel”) मा नियमित खटिएका छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was belastet Miriam bei ihrer ehrenamtlichen Arbeit am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Persönliche Probleme der Familien nach dem Treffen loszulassen.' },
                  { key: 'b', label: 'b', text: 'Komplizierte Rechenaufgaben verständlich zu erklären.' },
                  { key: 'c', label: 'c', text: 'Feste Termine mit der Schule abzustimmen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Partner-Vermutungs-Falle',
                  en: 'Partner-guess trap',
                  ne: 'अर्को व्यक्तिले गरेको अनुमानको जाल',
                },
                evidence: 'Was mir manchmal schwerfällt, ist eher die emotionale Abgrenzung: Wenn Kinder erzählen, dass die Familie ihre Wohnung verliert, nehme ich diese Sorgen oft mit nach Hause.',
                explain: {
                  en: 'Jens guesses math and school coordination are hard, but Miriam clears both right away and says keeping emotional distance from family crises is the hardest part.',
                  ne: 'Jens ले गणित र स्कुलको समन्वय गाह्रो होला भन्छन्, तर Miriam ले दुवै सजिलो भएको बताउँदै परिवारको समस्याबाट भावनात्मक दूरी राख्न गाह्रो हुने भन्छिन्।',
                },
              },
            ],
          },

          // TEXT 4 (Items 7–8) · Demographic change
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Mama, hast du dir das neue Mehrgenerationenhaus am Stadtpark tatsächlich angesehen? Ich dachte, du hättest Bedenken wegen des Kinderlärms.',
                marks: [
                  ['Bedenken wegen des Kinderlärms', 'trap'],
                ],
              },
              {
                speaker: 'Frau Bergmann',
                gender: 'female',
                de: 'Einige Nachbarn aus meinem Haus haben tatsächlich Angst vor Trubel im Flur, und am Anfang fragte ich mich auch, ob man dort genug Ruhe hat. Nach zwei Besuchen bin ich aber restlos überzeugt und habe gestern schon meine Bewerbung für eine Zweizimmerwohnung abgegeben.',
                marks: [
                  ['am Anfang fragte ich mich auch, ob man dort genug Ruhe hat', 'trap'],
                  ['Nach zwei Besuchen bin ich aber restlos überzeugt und habe gestern schon meine Bewerbung', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Echt jetzt? Ist die Miete dort so viel günstiger als in deiner jetzigen Wohnung, oder gibt es im Erdgeschoss sogar eine eigene Pflegestation?',
                marks: [
                  ['die Miete dort so viel günstiger', 'trap'],
                  ['im Erdgeschoss sogar eine eigene Pflegestation', 'trap'],
                ],
              },
              {
                speaker: 'Frau Bergmann',
                gender: 'female',
                de: 'Weder noch. Die Miete liegt ziemlich genau auf meinem jetzigen Niveau, und medizinische Pflege gehört nicht zum Konzept – unten gibt es nur eine Gemeinschaftsküche und ein Gästezimmer. Entscheidend für mich ist die gegenseitige Alltagshilfe: Wenn ich mal erkältet bin, bringt eine junge Familie den Einkauf mit, und ich passe dafür hin und wieder nachmittags auf die Kinder auf.',
                marks: [
                  ['Weder noch', 'clue'],
                  ['Entscheidend für mich ist die gegenseitige Alltagshilfe', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Frau Bergmann zweifelt weiterhin daran, ob das Mehrgenerationenhaus zu ihr passt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zeitstufen- & Meinungswechsel-Falle',
                  en: 'Past-doubt vs. current-decision trap',
                  ne: 'पहिलाको शंका र अहिलेको निर्णयको जाल',
                },
                evidence: 'Nach zwei Besuchen bin ich aber restlos überzeugt und habe gestern schon meine Bewerbung für eine Zweizimmerwohnung abgegeben.',
                explain: {
                  en: 'She had brief doubts at the start, but after two visits she is completely convinced (“restlos überzeugt”) and already applied yesterday.',
                  ne: 'सुरुमा अलि शंका लागे पनि दुई पटक हेरेपछि उनी पूरै ढुक्क भएर हिजो नै निवेदन दिइसकिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was gibt für Frau Bergmann den Ausschlag für den Umzug?',
                options: [
                  { key: 'a', label: 'a', text: 'Die deutlich niedrigere monatliche Miete.' },
                  { key: 'b', label: 'b', text: 'Die praktische Unterstützung unter den Bewohnern im Alltag.' },
                  { key: 'c', label: 'c', text: 'Die direkte Betreuung durch eine Pflegestation im Haus.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: '“दुवै होइन” अस्वीकार जाल',
                },
                evidence: 'Entscheidend für mich ist die gegenseitige Alltagshilfe: Wenn ich mal erkältet bin, bringt eine junge Familie den Einkauf mit',
                explain: {
                  en: '“Weder noch” kills both cheaper rent (a) and an on-site nursing station (c). The deciding factor is neighbors helping each other with groceries and babysitting.',
                  ne: '“Weder noch” ले सस्तो भाडा (a) र नर्सिङ स्टेसन (c) दुवै काट्छ; छिमेकीबीचको दैनिक सहयोग नै मुख्य कारण हो।',
                },
              },
            ],
          },

          // TEXT 5 (Items 9–10) · Sleep science
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Marco, trägst du deine Schlafuhr im Nachtdienst eigentlich immer noch? Ich habe meine vor einem Monat in die Schublade gelegt, weil mich diese schlechten Bewertungen morgens nur noch nervöser gemacht haben.',
                marks: [
                  ['Ich habe meine vor einem Monat in die Schublade gelegt', 'trap'],
                ],
              },
              {
                speaker: 'Marco',
                gender: 'male',
                de: 'Kann ich nachvollziehen, auf die täglichen Punkte achte ich auch nicht mehr. Aber ich behalte die Uhr trotzdem am Handgelenk: Der Wochenüberblick erinnert mich zuverlässig daran, nach einer Spätschicht nicht noch ewig am Handy zu hängen, sondern rechtzeitig ins Bett zu gehen.',
                marks: [
                  ['auf die täglichen Punkte achte ich auch nicht mehr', 'trap'],
                  ['ich behalte die Uhr trotzdem am Handgelenk', 'answer'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Clever, wenn man sich davon nicht verrückt machen lässt. Mir fehlte nach der Nachtschicht vor allem ein Trick, um morgens überhaupt einschlafen zu können.',
                marks: [
                  ['um morgens überhaupt einschlafen zu können', 'clue'],
                ],
              },
              {
                speaker: 'Marco',
                gender: 'male',
                de: 'Hat dir denn der Beruhigungstee oder der lange Mittagsschlaf am freien Tag geholfen?',
                marks: [
                  ['der Beruhigungstee oder der lange Mittagsschlaf', 'trap'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Der Tee hat kaum etwas bewirkt, und nach zwei Stunden Schlaf am Nachmittag war ich abends völlig gerädert. Den echten Durchbruch brachte mir eine einfache dunkle Sonnenbrille auf dem Heimweg um sieben Uhr morgens – seit das helle Tageslicht mein Gehirn nicht mehr auf Tag umstellt, schlafe ich zu Hause innerhalb von zehn Minuten ein.',
                marks: [
                  ['Der Tee hat kaum etwas bewirkt', 'trap'],
                  ['nach zwei Stunden Schlaf am Nachmittag war ich abends völlig gerädert', 'trap'],
                  ['Den echten Durchbruch brachte mir eine einfache dunkle Sonnenbrille auf dem Heimweg', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Marco nutzt seine Schlafuhr weiterhin, um seine Schlafenszeiten im Blick zu behalten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Sprecher-Verwechslungs-Falle',
                  en: 'Speaker-swap trap',
                  ne: 'बोल्ने मान्छे साटिने जाल',
                },
                evidence: 'Aber ich behalte die Uhr trotzdem am Handgelenk: Der Wochenüberblick erinnert mich zuverlässig daran, nach einer Spätschicht nicht noch ewig am Handy zu hängen',
                explain: {
                  en: 'Svenja stopped using her watch, not Marco. Marco ignores daily scores yet keeps wearing it so the weekly overview reminds him to go to bed on time.',
                  ne: 'घडी थन्क्याउने Svenja हुन्, Marco होइनन्। Marco ले साप्ताहिक विवरण हेरेर समयमै सुत्न घडी लगाइरहन्छन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was hat Svenjas Einschlafen nach der Nachtschicht entscheidend verbessert?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Tasse Kräutertee unmittelbar vor Dienstende.' },
                  { key: 'b', label: 'b', text: 'Ein zweistündiger Schlaf am Nachmittag des freien Tages.' },
                  { key: 'c', label: 'c', text: 'Das Tragen einer dunklen Brille auf dem morgendlichen Heimweg.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wirkungslose-Versuche-Falle',
                  en: 'Failed-remedies trap',
                  ne: 'काम नगरेको उपायको जाल',
                },
                evidence: 'Den echten Durchbruch brachte mir eine einfache dunkle Sonnenbrille auf dem Heimweg um sieben Uhr morgens',
                explain: {
                  en: 'Tea barely helped and long afternoon naps left her groggy. Blocking morning daylight with dark sunglasses on the way home was the real breakthrough.',
                  ne: 'चियाले खासै काम गरेन र दिउँसो २ घण्टा सुत्दा झन् अल्छी लाग्यो; बिहान घर फर्किँदा कालो चस्मा लगाउँदा मात्र तुरुन्तै निद्रा लाग्न थाल्यो।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Radiointerview (2× · 1 Clip · 6 Aufgaben = 11–16)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören im Radio ein Interview mit dem Schlafforscher Prof. Dr. Henrik Lindemann über die Bedeutung von gesundem Schlaf. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worauf konzentrierte sich Prof. Lindemanns jüngste Studie in München?',
          options: [
            { key: 'a', label: 'a', text: 'Auf den Schlaf von Kleinkindern im ersten Lebensjahr.' },
            { key: 'b', label: 'b', text: 'Auf Schlafgewohnheiten berufstätiger Erwachsener im Alltag.' },
            { key: 'c', label: 'c', text: 'Auf die Wirkung neuer verschreibungspflichtiger Schlafmittel.' },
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
                de: 'Willkommen in unserem Gesundheitsmagazin! Heute spreche ich mit Prof. Dr. Henrik Lindemann, Leiter eines Schlaflabors in München. Herr Professor, fast jeder kennt die Regel: Ein Erwachsener braucht genau acht Stunden Schlaf. Stimmt diese Zahl überhaupt?',
                marks: [
                  ['braucht genau acht Stunden Schlaf', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Diese starre Zahl sorgt bei vielen Menschen tatsächlich für unnötigen Druck. Die acht Stunden sind bloß ein statistischer Durchschnitt. Biologisch gesehen liegt der gesunde Bedarf bei den meisten Erwachsenen irgendwo zwischen sechseinhalb und achteinhalb Stunden. Wer nach sieben Stunden wach und leistungsfähig ist, leidet unter keinem Defizit – und wer sich abends krampfhaft zwingt, acht Stunden zu erreichen, liegt oft erst recht wach.',
                marks: [
                  ['Die acht Stunden sind bloß ein statistischer Durchschnitt', 'clue'],
                  ['liegt der gesunde Bedarf bei den meisten Erwachsenen irgendwo zwischen sechseinhalb und achteinhalb Stunden', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'In Ihrer aktuellen Alltagsstudie haben Sie auch den Einfluss von Smartphones im Bett untersucht. Ist wirklich vor allem das blaue Bildschirmlicht der Hauptschuldige?',
                marks: [
                  ['vor allem das blaue Bildschirmlicht der Hauptschuldige', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Das hat uns selbst am meisten verblüfft: Natürlich bremst helles Licht die Ausschüttung des Schlafhormons Melatonin etwas aus. Doch selbst bei aktivierten Nachtfiltern schliefen unsere Teilnehmenden deutlich später ein, sobald sie kurz vor dem Lichtlöschen Arbeitsmails oder hitzige Nachrichten lasen. Die gedankliche und emotionale Aktivierung hält das Gehirn weitaus stärker wach als das Displaylicht allein.',
                marks: [
                  ['Das hat uns selbst am meisten verblüfft', 'clue'],
                  ['selbst bei aktivierten Nachtfiltern', 'trap'],
                  ['Die gedankliche und emotionale Aktivierung hält das Gehirn weitaus stärker wach als das Displaylicht allein', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Viele Berufstätige schlafen unter der Woche zu wenig und versuchen, das Defizit am Samstag und Sonntag einfach nachzuholen. Funktioniert so ein Schlafkonto?',
                marks: [
                  ['das Defizit am Samstag und Sonntag einfach nachzuholen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Leider nur sehr begrenzt. Eine Stunde länger zu schlafen schadet kaum und lindert akute Müdigkeit. Wer aber bis mittags im Bett bleibt, verschiebt seine innere Uhr um mehrere Stunden nach hinten – wir nennen das sozialen Jetlag. Am Sonntagabend kann man dann nicht rechtzeitig einschlafen und startet am Montagmorgen noch erschöpfter in die Woche.',
                marks: [
                  ['Eine Stunde länger zu schlafen schadet kaum', 'trap'],
                  ['verschiebt seine innere Uhr um mehrere Stunden nach hinten – wir nennen das sozialen Jetlag', 'answer'],
                  ['startet am Montagmorgen noch erschöpfter in die Woche', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Manche halten Müdigkeit ja immer noch für ein reines Komfortproblem. Welche Rolle spielt der Tiefschlaf aus medizinischer Sicht für die Vorsorge?',
                marks: [
                  ['Rolle spielt der Tiefschlaf aus medizinischer Sicht für die Vorsorge', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Eine enorme! Während der Tiefschlafphasen laufen zentrale Reparaturprozesse ab: Das Immunsystem bildet Abwehrzellen, der Zuckerstoffwechsel wird reguliert, und das Gehirn verankert frisch Gelerntes im Langzeitgedächtnis. Wer über Jahre hinweg dauerhaft zu wenig schläft, erhöht sein Risiko für Bluthochdruck und Stoffwechselerkrankungen messbar – weit mehr als durch gelegentliche stressige Einzelwochen.',
                marks: [
                  ['Das Immunsystem bildet Abwehrzellen, der Zuckerstoffwechsel wird reguliert, und das Gehirn verankert frisch Gelerntes im Langzeitgedächtnis', 'answer'],
                  ['weit mehr als durch gelegentliche stressige Einzelwochen', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Was halten Sie von einem kurzen Mittagsschlaf im Büro oder im Homeoffice, dem sogenannten Powernapping?',
                marks: [
                  ['kurzen Mittagsschlaf im Büro oder im Homeoffice', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Richtig eingesetzt ist das ein wunderbares Werkzeug – allerdings mit zwei klaren Grenzen. Das Nickerchen sollte nicht länger als zwanzig Minuten dauern und möglichst vor vierzehn Uhr stattfinden. Schläft man eine ganze Stunde oder erst am späten Nachmittag, rutscht man in den Tiefschlaf, wacht benommen auf und baut den nötigen Schlafdruck für den Abend ab.',
                marks: [
                  ['nicht länger als zwanzig Minuten dauern und möglichst vor vierzehn Uhr stattfinden', 'answer'],
                  ['Schläft man eine ganze Stunde oder erst am späten Nachmittag', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Abschluss: Was müsste sich gesellschaftlich ändern, damit wir insgesamt erholter leben – strengere Gesetze gegen Überstunden oder eher neue Arbeitszeitmodelle?',
                marks: [
                  ['strengere Gesetze gegen Überstunden', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Verbote allein lösen das Kernproblem nicht. Menschen haben unterschiedliche biologische Rhythmen: Frühtypen laufen um sieben Uhr zur Höchstform auf, während Spättypen – besonders Jugendliche – erst ab neun Uhr wirklich aufnahmefähig sind. Wenn Schulen und Betriebe flexiblere Startzeiten statt eines starren Einheitsbeginns erlauben würden, gewännen Gesundheit und Produktivität gleichermaßen.',
                marks: [
                  ['Verbote allein lösen das Kernproblem nicht', 'trap'],
                  ['Wenn Schulen und Betriebe flexiblere Startzeiten statt eines starren Einheitsbeginns erlauben würden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie beurteilt Prof. Lindemann die verbreitete Acht-Stunden-Regel?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie gilt medizinisch für fast jeden Erwachsenen verbindlich.' },
                  { key: 'b', label: 'b', text: 'Sie nennt nur einen Mittelwert, während der echte Bedarf individuell schwankt.' },
                  { key: 'c', label: 'c', text: 'Sie ist veraltet, weil die meisten Menschen heute deutlich mehr Schlaf brauchen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Durchschnitt-vs.-Pflicht-Falle',
                  en: 'Average vs. strict-rule trap',
                  ne: 'औसत र कडा नियमको जाल',
                },
                evidence: 'Die acht Stunden sind bloß ein statistischer Durchschnitt. Biologisch gesehen liegt der gesunde Bedarf bei den meisten Erwachsenen irgendwo zwischen sechseinhalb und achteinhalb Stunden.',
                explain: {
                  en: 'He explains 8 hours is just a statistical average; healthy needs span 6.5 to 8.5 hours, and obsessing over 8 hours creates pointless stress.',
                  ne: '८ घण्टा केवल औसत मात्र हो; वयस्कको वास्तविक आवश्यकता ६.५ देखि ८.५ घण्टाबीच फरक पर्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was hat das Forschungsteam bei der Handy-Untersuchung am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass aufwühlende Inhalte stärker wachhalten als das Bildschirmlicht.' },
                  { key: 'b', label: 'b', text: 'Dass Nachtfilter das Einschlafen vollständig normalisieren.' },
                  { key: 'c', label: 'c', text: 'Dass nur berufliche E-Mails, aber keine privaten Nachrichten stören.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Technik-Fokus-Falle',
                  en: 'Blue-light expectation trap',
                  ne: 'नीलो प्रकाशमा अड्किने जाल',
                },
                evidence: 'Die gedankliche und emotionale Aktivierung hält das Gehirn weitaus stärker wach als das Displaylicht allein.',
                explain: {
                  en: 'Even with night filters on, participants fell asleep later when reading work emails or heated news — mental arousal mattered more than blue light.',
                  ne: 'नाइट फिल्टर अन हुँदा पनि तनावपूर्ण इमेल वा समाचार पढ्दा दिमाग सक्रिय भएर निद्रा ढिलो लाग्यो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Folge hat sehr langes Ausschlafen am Wochenende laut Prof. Lindemann?',
                options: [
                  { key: 'a', label: 'a', text: 'Es gleicht jedes Schlafdefizit der Arbeitswoche zuverlässig aus.' },
                  { key: 'b', label: 'b', text: 'Es führt bei den meisten Menschen sofort zu Kopfschmerzen.' },
                  { key: 'c', label: 'c', text: 'Es bringt die innere Uhr aus dem Takt und erschwert den Wochenstart.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Halbwahrheits-Falle (1 Stunde vs. bis mittags)',
                  en: 'Degree-shift trap (1 hour vs. noon)',
                  ne: 'मात्रा फरक पार्ने जाल',
                },
                evidence: 'Wer aber bis mittags im Bett bleibt, verschiebt seine innere Uhr um mehrere Stunden nach hinten – wir nennen das sozialen Jetlag.',
                explain: {
                  en: 'One extra hour is fine, but sleeping until noon shifts the body clock (“sozialer Jetlag”), making Sunday sleep harder and Monday mornings worse.',
                  ne: 'एक घण्टा बढी सुत्नु ठीकै हो, तर दिउँसोसम्म सुत्दा शरीरको घडी बिग्रिन्छ र सोमबार झन् थकान हुन्छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wofür ist regelmäßiger Tiefschlaf nach Aussage des Experten besonders wichtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Ausschließlich zur Erholung nach einzelnen besonders stressigen Tagen.' },
                  { key: 'b', label: 'b', text: 'Für Abwehrkräfte, Stoffwechsel und das dauerhafte Speichern von Wissen.' },
                  { key: 'c', label: 'c', text: 'Vor allem für die Muskelkraft beim Leistungssport.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Einschränkungs-Falle (ausschließlich)',
                  en: 'Over-narrowing trap (“exclusively”)',
                  ne: '“केवल” शब्दको संकुचित जाल',
                },
                evidence: 'Das Immunsystem bildet Abwehrzellen, der Zuckerstoffwechsel wird reguliert, und das Gehirn verankert frisch Gelerntes im Langzeitgedächtnis.',
                explain: {
                  en: 'Deep sleep builds immune cells, regulates blood-sugar metabolism, and locks newly learned material into long-term memory.',
                  ne: 'गहिरो निद्राले रोग प्रतिरोधात्मक क्षमता, मेटाबोलिजम र सिकेको कुरा दीर्घकालीन स्मृतिमा राख्न मद्दत गर्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Unter welcher Bedingung empfiehlt Prof. Lindemann einen Mittagsschlaf?',
                options: [
                  { key: 'a', label: 'a', text: 'Wenn er kurz bleibt und nicht zu spät am Tag stattfindet.' },
                  { key: 'b', label: 'b', text: 'Wenn er mindestens eine Stunde dauert, um den Tiefschlaf zu erreichen.' },
                  { key: 'c', label: 'c', text: 'Nur für Personen, die ausschließlich im Homeoffice arbeiten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlen-Umkehr-Falle',
                  en: 'Duration-flip trap',
                  ne: 'समय उल्ट्याउने जाल',
                },
                evidence: 'Das Nickerchen sollte nicht länger als zwanzig Minuten dauern und möglichst vor vierzehn Uhr stattfinden.',
                explain: {
                  en: 'A power nap should stay under 20 minutes and finish before 2 p.m.; sleeping a full hour drops you into deep sleep and harms night sleep.',
                  ne: 'दिउँसोको झपकी २० मिनेटभन्दा कम र दिउँसो २ बजेअघि हुनुपर्छ; एक घण्टा सुत्दा रातिको निद्रा बिग्रिन्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche Veränderung fordert Prof. Lindemann am Ende des Interviews?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein gesetzliches Verbot aller Überstunden in der Wirtschaft.' },
                  { key: 'b', label: 'b', text: 'Einen einheitlichen Arbeitsbeginn um sieben Uhr für Frühaufsteher.' },
                  { key: 'c', label: 'c', text: 'Anpassbare Anfangszeiten in Bildung und Beruf statt starrer Vorgaben.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Moderator-Stichwort-Falle',
                  en: 'Host-keyword echo trap',
                  ne: 'प्रस्तोताको शब्द दोहोरिने जाल',
                },
                evidence: 'Wenn Schulen und Betriebe flexiblere Startzeiten statt eines starren Einheitsbeginns erlauben würden, gewännen Gesundheit und Produktivität gleichermaßen.',
                explain: {
                  en: 'He dismisses bans alone (rules out a) and notes early vs. late chronotypes need flexible start times in schools and workplaces instead of one rigid hour.',
                  ne: 'प्रतिबन्धले मात्र समस्या नसुल्झिने भन्दै उनले स्कुल र अफिसमा एउटै कडा समयको सट्टा लचिलो सुरुवात समय हुनुपर्ने बताए।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Gesprächsrunde (1× · 3 Sprecher a/b/c · 6 Aufgaben = 17–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Gesprächsrunde',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Gesprächsrunde im Radio zum Thema „Ehrenamt im Wandel – Wer hält unsere Gesellschaft zusammen?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer welche Aussage macht: die Moderatorin (a), der Soziologe Dr. Martin Seidel (b) oder die Freiwilligenkoordinatorin Lakshmi Shrestha (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Die Gesamtzahl der freiwillig engagierten Menschen ist stabiler, als viele glauben.',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Kerstin Vogt)' },
            { key: 'b', label: 'b', text: 'Dr. Martin Seidel' },
            { key: 'c', label: 'c', text: 'Lakshmi Shrestha' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Kerstin Vogt)',
                gender: 'female',
                de: 'Herzlich willkommen zu unserer Diskussionsrunde! Oft heißt es, niemand wolle sich heute noch ehrenamtlich engagieren. Stimmt dieses düstere Bild, Herr Dr. Seidel?',
                marks: [
                  ['niemand wolle sich heute noch ehrenamtlich engagieren', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Martin Seidel',
                gender: 'male',
                de: 'Unsere Umfragen zeichnen ein deutlich differenzierteres Bild: Die Gesamtzahl der Engagierten bleibt seit Jahren erstaunlich stabil. Was sich allerdings stark verändert hat, ist die Bindung an klassische Posten wie den Vereinsvorstand.',
                marks: [
                  ['Die Gesamtzahl der Engagierten bleibt seit Jahren erstaunlich stabil', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Genau das erlebe ich täglich in unserer Freiwilligenagentur! Viele Studierende und junge Berufstätige möchten gern anpacken, aber sie scheuen mehrjährige Vereinsmitgliedschaften. Stattdessen greifen sie begeistert nach zeitlich begrenzten Mitmach-Aktionen, etwa einer Baumpflanzung am Samstag oder einem Sprachcafé für drei Monate.',
                marks: [
                  ['scheuen mehrjährige Vereinsmitgliedschaften', 'clue'],
                  ['greifen sie begeistert nach zeitlich begrenzten Mitmach-Aktionen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Vogt)',
                gender: 'female',
                de: 'Für solche Kurzzeitprojekte gibt es inzwischen viele Vermittlungs-Apps. Ich habe allerdings bei Recherchen gemerkt, dass rein digitale Portale gerade rüstige Seniorinnen und Senioren abschrecken, weil eine persönliche Ansprechperson im Stadtteil fehlt.',
                marks: [
                  ['rein digitale Portale gerade rüstige Seniorinnen und Senioren abschrecken', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Das stimmt, deshalb halten wir neben der Webseite bewusst zweimal pro Woche eine offene Sprechstunde im Bürgerladen offen. Ältere Freiwillige bringen nämlich enorme Erfahrung mit und sind im demografischen Wandel unverzichtbar.',
                marks: [
                  ['bewusst zweimal pro Woche eine offene Sprechstunde', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Martin Seidel',
                gender: 'male',
                de: 'Hier muss ich aber eine kritische Entwicklung ansprechen: In etlichen Kommunen stopfen Ehrenamtliche längst Lücken, die eigentlich staatliche Kernaufgaben wären. Wenn Freiwillige in der Pflegebegleitung oder bei der Schulbetreuung stillschweigend reguläre Fachkräfte ersetzen, stimmt die Balance nicht mehr.',
                marks: [
                  ['eine kritische Entwicklung ansprechen', 'clue'],
                  ['Freiwillige in der Pflegebegleitung oder bei der Schulbetreuung stillschweigend reguläre Fachkräfte ersetzen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Vogt)',
                gender: 'female',
                de: 'Wäre es da nicht nur fair, ehrenamtliche Arbeit künftig regulär zu vergüten? Immerhin sparen die Städte durch diese Hilfe Millionen.',
                marks: [
                  ['ehrenamtliche Arbeit künftig regulär zu vergüten', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Fahrtkosten und Material müssen natürlich unbürokratisch erstattet werden, sonst schließen wir Menschen mit kleinem Einkommen aus. Eine echte Bezahlung pro Stunde ist aber ein ganz anderes Thema – wie sehen Sie das, Herr Seidel?',
                marks: [
                  ['Fahrtkosten und Material müssen natürlich unbürokratisch erstattet werden', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Martin Seidel',
                gender: 'male',
                de: 'Ich lehne eine reguläre Bezahlung klar ab. Sobald aus freiwilligem Engagement ein bezahlter Nebenjob wird, verändern sich die Erwartungen auf beiden Seiten – die besondere innere Motivation geht verloren, und am Ende entstehen bloß schlecht bezahlte Billigstellen.',
                marks: [
                  ['Ich lehne eine reguläre Bezahlung klar ab', 'answer'],
                  ['die besondere innere Motivation geht verloren', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Viel hilfreicher fände ich ein anderes Zeichen der Anerkennung: Wenn Unternehmen ihren Beschäftigten zwei bis drei bezahlte Freistellungstage im Jahr für gemeinnützige Arbeit gewähren würden, könnten sich auch voll berufstätige Eltern viel leichter einbringen.',
                marks: [
                  ['Wenn Unternehmen ihren Beschäftigten zwei bis drei bezahlte Freistellungstage im Jahr für gemeinnützige Arbeit gewähren würden', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Vogt)',
                gender: 'female',
                de: 'Das hätte mir damals sicher geholfen! Ich habe zehn Jahre lang eine Jugendgruppe im Turnverein trainiert und musste leider aufhören, als wir umgezogen sind und die abendliche Fahrt quer durch die Stadt einfach zu viel Zeit gefressen hat.',
                marks: [
                  ['eine Jugendgruppe im Turnverein trainiert', 'clue'],
                  ['musste leider aufhören, als wir umgezogen sind und die abendliche Fahrt quer durch die Stadt einfach zu viel Zeit gefressen hat', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Martin Seidel',
                gender: 'male',
                de: 'Und genau solche Alltagshürden zeigen, dass es meist nicht am guten Willen fehlt, sondern an passenden Rahmenbedingungen. Vielen Dank für diese spannende Runde!',
                marks: [
                  ['meist nicht am guten Willen fehlt, sondern an passenden Rahmenbedingungen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Kurzfristige Projekte ziehen heute mehr neue Helfer an als langfristige Vereinsbindungen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Kerstin Vogt)' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Seidel' },
                  { key: 'c', label: 'c', text: 'Lakshmi Shrestha' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Themen-Übernahme-Falle',
                  en: 'Topic-handoff trap',
                  ne: 'विषय अघि बढाउँदा बोल्ने मान्छे झुक्किने जाल',
                },
                evidence: 'Viele Studierende und junge Berufstätige möchten gern anpacken, aber sie scheuen mehrjährige Vereinsmitgliedschaften. Stattdessen greifen sie begeistert nach zeitlich begrenzten Mitmach-Aktionen',
                explain: {
                  en: 'Dr. Seidel mentions board roles shifting, but Lakshmi Shrestha specifically contrasts multi-year club ties with the popularity of short-term hands-on projects.',
                  ne: 'Dr. Seidel ले क्लब पदको कुरा मात्र उठाए; छोटो अवधिका प्रोजेक्टमा युवाको आकर्षण बढेको कुरा Lakshmi Shrestha ले भनिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Freiwillige übernehmen inzwischen mancherorts Aufgaben, für die eigentlich bezahltes Fachpersonal zuständig wäre.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Kerstin Vogt)' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Seidel' },
                  { key: 'c', label: 'c', text: 'Lakshmi Shrestha' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kritik-Zuordnungs-Falle',
                  en: 'Critical-stance attribution trap',
                  ne: 'आलोचना कसको हो झुक्किने जाल',
                },
                evidence: 'Wenn Freiwillige in der Pflegebegleitung oder bei der Schulbetreuung stillschweigend reguläre Fachkräfte ersetzen, stimmt die Balance nicht mehr.',
                explain: {
                  en: 'Dr. Seidel warns that municipalities rely on volunteers in elder care and schools to quietly replace trained salaried staff.',
                  ne: 'Dr. Seidel ले हेरचाह र स्कुलमा स्वयंसेवकले नियमित दक्ष कर्मचारीको ठाउँ लिइरहेको भन्दै चिन्ता जनाए।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Rein digitale Angebote können ältere Interessierte vom Mitmachen abhalten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Kerstin Vogt)' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Seidel' },
                  { key: 'c', label: 'c', text: 'Lakshmi Shrestha' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-übersehen-Falle',
                  en: 'Overlooked-host trap',
                  ne: 'प्रस्तोताको भनाइ बेवास्ता गर्ने जाल',
                },
                evidence: 'Ich habe allerdings bei Recherchen gemerkt, dass rein digitale Portale gerade rüstige Seniorinnen und Senioren abschrecken',
                explain: {
                  en: 'Don’t ignore the host! Kerstin Vogt raises this point from her reporting; Lakshmi only agrees afterward and explains her office hours.',
                  ne: 'प्रस्तोतालाई नबिर्सिनुहोस्! अनलाइन पोर्टलले पाका मान्छेलाई हच्काउँछ भन्ने मुख्य कुरा Moderatorin ले उठाएकी हुन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Ehrenamtliche Arbeit sollte nicht wie ein regulärer Lohnjob bezahlt werden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Kerstin Vogt)' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Seidel' },
                  { key: 'c', label: 'c', text: 'Lakshmi Shrestha' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Auslagen-vs.-Lohn-Falle',
                  en: 'Expense-refund vs. wage trap',
                  ne: 'खर्च फिर्ता र तलबको जाल',
                },
                evidence: 'Ich lehne eine reguläre Bezahlung klar ab. Sobald aus freiwilligem Engagement ein bezahlter Nebenjob wird, verändern sich die Erwartungen auf beiden Seiten',
                explain: {
                  en: 'The host asks about wages, Lakshmi only discusses refunding travel costs, and Dr. Seidel explicitly opposes regular pay.',
                  ne: 'Lakshmi ले यातायात खर्च फिर्ताको कुरा गरिन्; नियमित तलब दिनु हुँदैन भनेर स्पष्ट अस्वीकार गर्ने चाहिँ Dr. Seidel हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Firmen könnten das Ehrenamt fördern, indem sie Mitarbeitende an einzelnen Tagen bezahlt freistellen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Kerstin Vogt)' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Seidel' },
                  { key: 'c', label: 'c', text: 'Lakshmi Shrestha' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmungs-Echo-Falle',
                  en: 'Agreement-echo trap',
                  ne: 'सहमतिमा बोल्ने मान्छे झुक्किने जाल',
                },
                evidence: 'Wenn Unternehmen ihren Beschäftigten zwei bis drei bezahlte Freistellungstage im Jahr für gemeinnützige Arbeit gewähren würden',
                explain: {
                  en: 'Lakshmi proposes 2–3 paid volunteer days per year from employers; the host only reacts afterward saying it would have helped her.',
                  ne: 'वर्षमा २–३ दिन तलबसहित स्वयंसेवा बिदा दिनुपर्ने प्रस्ताव Lakshmi Shrestha ले राखिन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Ein längerer Anfahrtsweg war der Grund, ein eigenes Ehrenamt zu beenden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Kerstin Vogt)' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Seidel' },
                  { key: 'c', label: 'c', text: 'Lakshmi Shrestha' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Persönliche-Anekdote-Falle',
                  en: 'Personal-story attribution trap',
                  ne: 'व्यक्तिगत अनुभव कसको हो झुक्किने जाल',
                },
                evidence: 'Ich habe zehn Jahre lang eine Jugendgruppe im Turnverein trainiert und musste leider aufhören, als wir umgezogen sind und die abendliche Fahrt quer durch die Stadt einfach zu viel Zeit gefressen hat.',
                explain: {
                  en: 'Host Kerstin Vogt shares that she quit coaching a youth gymnastics group after moving made the evening trip across town too long.',
                  ne: 'बसाइँ सरेपछि आवतजावतमा धेरै समय लाग्दा खेलकुद क्लबको स्वयंसेवा छोड्नु परेको अनुभव प्रस्तोता Kerstin Vogt ले सुनाइन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Vortrag (2× · 1 Clip · 8 Aufgaben = 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen Vortrag der Ärztin Dr. Sabine Kröger über medizinische Vorsorge in einer alternden Gesellschaft. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann sollte medizinische Vorsorge laut Dr. Kröger idealerweise beginnen?',
          options: [
            { key: 'a', label: 'a', text: 'Erst ab dem Eintritt ins Rentenalter.' },
            { key: 'b', label: 'b', text: 'Bereits im jungen Erwachsenenalter.' },
            { key: 'c', label: 'c', text: 'Sobald erste chronische Beschwerden auftreten.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Guten Abend, meine Damen und Herren! Wenn wir über das Älterwerden sprechen, denken die meisten erst ab sechzig an ihre Gesundheit. Dabei legen wir die Grundlagen für ein rüstiges Alter bereits im jungen Erwachsenenalter. Heute möchte ich zeigen, warum echte Vorsorge viel mehr umfasst als gelegentliche Arzttermine.',
                marks: [
                  ['Grundlagen für ein rüstiges Alter bereits im jungen Erwachsenenalter', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Beginnen wir mit einem erstaunlichen Befund: Obwohl die Krankenkassen zahlreiche Früherkennungsuntersuchungen vollständig bezahlen, nimmt nur ein Teil der Anspruchsberechtigten sie wahr. Am fehlenden Wissen liegt das selten. In Patientengesprächen höre ich vor allem zwei Gründe: Wer sich aktuell fit fühlt, schiebt den Termin vor sich her – und viele fürchten schlicht, bei einer Untersuchung eine beunruhigende Diagnose zu erhalten.',
                marks: [
                  ['Am fehlenden Wissen liegt das selten', 'trap'],
                  ['Wer sich aktuell fit fühlt, schiebt den Termin vor sich her – und viele fürchten schlicht, bei einer Untersuchung eine beunruhigende Diagnose zu erhalten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Angesichts des demografischen Wandels können wir uns dieses Wegschauen kaum noch leisten. In den nächsten zwanzig Jahren steigt der Anteil hochbetagter Menschen stark an, während gleichzeitig medizinisches Personal knapp bleibt. Deshalb muss unser Gesundheitssystem seinen Schwerpunkt verlagern: weg von extrem teuren Spätbehandlungen bereits ausgebrochener chronischer Krankheiten, hin zu frühzeitiger Prävention.',
                marks: [
                  ['medizinisches Personal knapp bleibt', 'clue'],
                  ['weg von extrem teuren Spätbehandlungen bereits ausgebrochener chronischer Krankheiten, hin zu frühzeitiger Prävention', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Was bedeutet Prävention nun ganz konkret im Alltag? Nehmen wir das Thema Bewegung. Viele meiner Patienten glauben, sie müssten am Wochenende einen Halbmarathon laufen, um fit zu bleiben. Tatsächlich belegen Langzeitstudien das Gegenteil: Zügiges Gehen, Treppensteigen und kurze Radwege an jedem einzelnen Tag schützen Herz und Gelenke deutlich zuverlässiger als eine einmalige Extrembelastung am Sonntag.',
                marks: [
                  ['am Wochenende einen Halbmarathon laufen', 'trap'],
                  ['Zügiges Gehen, Treppensteigen und kurze Radwege an jedem einzelnen Tag schützen Herz und Gelenke deutlich zuverlässiger', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Ähnliche Missverständnisse begegnen mir bei der Ernährung. Die Regale in Drogerien quellen über von teuren Vitaminpräparaten und Pulvern, die angeblich das Immunsystem stärken. Für gesunde Menschen mit einer abwechslungsreichen Kost bringen solche Kapseln jedoch keinen belegbaren Vorteil. Sinnvoll sind Nahrungsergänzungsmittel ausschließlich dann, wenn eine Blutuntersuchung einen konkreten Mangel nachweist.',
                marks: [
                  ['teuren Vitaminpräparaten und Pulvern', 'trap'],
                  ['Sinnvoll sind Nahrungsergänzungsmittel ausschließlich dann, wenn eine Blutuntersuchung einen konkreten Mangel nachweist', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Ein Faktor, der in der klassischen Medizin lange unterschätzt wurde, ist die soziale Verbundenheit. Chronische Einsamkeit im höheren Alter ist längst nicht nur ein trauriges Gefühl, sondern ein messbares körperliches Gesundheitsrisiko – in epidemiologischen Studien wirkt sie sich ähnlich schädlich auf das Herz-Kreislauf-System aus wie jahrelanges Rauchen oder unbehandelter Bluthochdruck.',
                marks: [
                  ['längst nicht nur ein trauriges Gefühl', 'clue'],
                  ['ähnlich schädlich auf das Herz-Kreislauf-System aus wie jahrelanges Rauchen oder unbehandelter Bluthochdruck', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Immer häufiger fragen mich Patienten auch nach digitalen Gesundheits-Apps für Blutdruck, Stress oder Ernährung. Zertifizierte Anwendungen auf Rezept können im Alltag durchaus motivieren. Kritisch sehe ich jedoch die Flut frei verkäuflicher Apps: Viele davon sammeln hochsensible Körperdaten zu Werbezwecken, ohne dass unabhängige Studien ihren medizinischen Nutzen je überprüft hätten.',
                marks: [
                  ['Zertifizierte Anwendungen auf Rezept können im Alltag durchaus motivieren', 'trap'],
                  ['sammeln hochsensible Körperdaten zu Werbezwecken, ohne dass unabhängige Studien ihren medizinischen Nutzen je überprüft hätten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Sehr ermutigend sind dagegen neue kommunale Projekte wie sogenannte Gesundheitskioske in sozial benachteiligten Stadtteilen. Dort arbeiten Pflegefachkräfte und Berater ohne Terminzwang und in mehreren Sprachen. Sie erreichen gezielt Menschen, die aus sprachlichen Gründen oder aus Scheu jahrelang keine normale Hausarztpraxis betreten haben.',
                marks: [
                  ['ohne Terminzwang und in mehreren Sprachen', 'clue'],
                  ['erreichen gezielt Menschen, die aus sprachlichen Gründen oder aus Scheu jahrelang keine normale Hausarztpraxis betreten haben', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Lassen Sie mich zum Schluss einen Punkt betonen, der mir persönlich am Herzen liegt: Vorsorge darf nicht allein als private Pflicht auf den Schultern der Einzelnen abgeladen werden. Selbst der beste Vorsatz scheitert, wenn sichere Radwege fehlen, Kantinen kaum frische Gerichte anbieten und Schichtpläne keine Erholung zulassen.',
                marks: [
                  ['nicht allein als private Pflicht auf den Schultern der Einzelnen', 'clue'],
                  ['sichere Radwege fehlen, Kantinen kaum frische Gerichte anbieten und Schichtpläne keine Erholung zulassen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Kröger',
                gender: 'female',
                de: 'Wenn Politik, Arbeitgeber und Städte gemeinsam gesunde Lebensbedingungen schaffen, fällt vernünftiges Verhalten jedem von uns leicht – und wir alle gewinnen wertvolle gesunde Lebensjahre. Herzlichen Dank für Ihre Aufmerksamkeit!',
                marks: [
                  ['gemeinsam gesunde Lebensbedingungen schaffen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Warum lassen viele Versicherte kostenlose Vorsorgeuntersuchungen aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die Krankenkassen zu wenig über die Angebote informieren.' },
                  { key: 'b', label: 'b', text: 'Weil die meisten Untersuchungen selbst bezahlt werden müssen.' },
                  { key: 'c', label: 'c', text: 'Weil sie sich beschwerdefrei fühlen oder schlechte Befunde fürchten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Ursache-Falle',
                  en: 'Negated-cause trap',
                  ne: 'नकारिएको कारणको जाल',
                },
                evidence: 'Wer sich aktuell fit fühlt, schiebt den Termin vor sich her – und viele fürchten schlicht, bei einer Untersuchung eine beunruhigende Diagnose zu erhalten.',
                explain: {
                  en: 'She rules out lack of information (“Am fehlenden Wissen liegt das selten”) and confirms insurers pay fully; feeling fine right now and fear of a bad diagnosis are the real reasons.',
                  ne: 'जानकारीको कमी वा पैसाको समस्या होइन; अहिले ठीक छु भन्ने सोच र नराम्रो रिपोर्ट आउला भन्ने डरले मानिसहरू जाँच छुटाउँछन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welcher Kurswechsel ist wegen der alternden Bevölkerung laut Dr. Kröger nötig?',
                options: [
                  { key: 'a', label: 'a', text: 'Stärker in frühe Vorbeugung statt erst in kostspielige Therapien zu investieren.' },
                  { key: 'b', label: 'b', text: 'Die Kosten für chronisch Kranke künftig privat tragen zu lassen.' },
                  { key: 'c', label: 'c', text: 'Mehr große Krankenhäuser speziell für späte Notfallbehandlungen zu bauen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Richtungs-Umkehr-Falle',
                  en: 'Direction-reversal trap',
                  ne: 'दिशा उल्टिने जाल',
                },
                evidence: 'weg von extrem teuren Spätbehandlungen bereits ausgebrochener chronischer Krankheiten, hin zu frühzeitiger Prävention.',
                explain: {
                  en: 'With an aging population and scarce staff, healthcare must shift away from expensive late treatments toward early prevention.',
                  ne: 'जनसंख्या वृद्ध हुँदै जाँदा महँगो अन्तिम उपचारभन्दा समयमै रोकथाममा ध्यान दिनुपर्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welche Art von Bewegung schützt laut Langzeitstudien am wirksamsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein intensiver Ausdauerlauf einmal pro Woche am Wochenende.' },
                  { key: 'b', label: 'b', text: 'Regelmäßige leichte Aktivität im täglichen Ablauf.' },
                  { key: 'c', label: 'c', text: 'Gezieltes Krafttraining erst ab dem sechzigsten Lebensjahr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Extrem-vs.-Alltag-Falle',
                  en: 'Weekend-warrior trap',
                  ne: 'हप्ताको एक दिन कडा व्यायामको जाल',
                },
                evidence: 'Zügiges Gehen, Treppensteigen und kurze Radwege an jedem einzelnen Tag schützen Herz und Gelenke deutlich zuverlässiger als eine einmalige Extrembelastung am Sonntag.',
                explain: {
                  en: 'Daily brisk walking, stairs, and short bike rides outperform pushing yourself to the limit once on Sunday.',
                  ne: 'आइतबार एकैचोटि कडा दौडिनुभन्दा हरेक दिन छिटो हिँड्ने, सिँढी चढ्ने र साइकल चलाउने बानी मुटु र जोर्नीका लागि धेरै राम्रो हुन्छ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wann hält die Ärztin Nahrungsergänzungsmittel für sinnvoll?',
                options: [
                  { key: 'a', label: 'a', text: 'In der kalten Jahreszeit grundsätzlich für alle Berufstätigen.' },
                  { key: 'b', label: 'b', text: 'Immer als Ergänzung zu einer normalen abwechslungsreichen Ernährung.' },
                  { key: 'c', label: 'c', text: 'Nur nach einem ärztlich festgestellten Mangel im Laborbefund.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Werbeversprechen-Falle',
                  en: 'Marketing-claim trap',
                  ne: 'विज्ञापनको दाबीमा फस्ने जाल',
                },
                evidence: 'Sinnvoll sind Nahrungsergänzungsmittel ausschließlich dann, wenn eine Blutuntersuchung einen konkreten Mangel nachweist.',
                explain: {
                  en: '“Ausschließlich dann” sets a strict rule: supplements only make sense after a blood test confirms a real deficiency.',
                  ne: 'रगत जाँचबाट स्पष्ट कमी देखिएको बेला मात्र भिटामिन चक्की लिनु उपयुक्त हुन्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wie beschreibt Dr. Kröger die medizinische Bedeutung von Einsamkeit im Alter?',
                options: [
                  { key: 'a', label: 'a', text: 'Als ernstzunehmenden Risikofaktor vergleichbar mit Rauchen.' },
                  { key: 'b', label: 'b', text: 'Als rein seelisches Problem ohne nachweisbare körperliche Folgen.' },
                  { key: 'c', label: 'c', text: 'Als unvermeidliche Begleiterscheinung des Rentenalters.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle (nur Gefühl)',
                  en: 'Opposite-claim trap',
                  ne: 'उल्टो दाबीको जाल',
                },
                evidence: 'wirkt sie sich ähnlich schädlich auf das Herz-Kreislauf-System aus wie jahrelanges Rauchen oder unbehandelter Bluthochdruck.',
                explain: {
                  en: 'She rejects seeing loneliness as “only a sad feeling” and compares its cardiovascular harm directly to smoking and high blood pressure.',
                  ne: 'एक्लोपन केवल भावनात्मक पीडा होइन, यसले धूम्रपान वा उच्च रक्तचापजस्तै मुटुमा प्रत्यक्ष हानि गर्छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Was kritisiert die Referentin an vielen frei erhältlichen Gesundheits-Apps?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass sie von Krankenkassen überhaupt nicht bezuschusst werden.' },
                  { key: 'b', label: 'b', text: 'Dass sie persönliche Daten sammeln, ohne medizinisch geprüft zu sein.' },
                  { key: 'c', label: 'c', text: 'Dass sie für ältere Nutzerinnen technisch zu simpel aufgebaut sind.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zertifiziert-vs.-Frei-Falle',
                  en: 'Certified vs. commercial-app split',
                  ne: 'प्रमाणित र सामान्य एप मिसाउने जाल',
                },
                evidence: 'Viele davon sammeln hochsensible Körperdaten zu Werbezwecken, ohne dass unabhängige Studien ihren medizinischen Nutzen je überprüft hätten.',
                explain: {
                  en: 'Certified prescription apps can motivate users, whereas many commercial apps harvest body data for ads without independent medical proof.',
                  ne: 'डाक्टरले तोकेका एप उपयोगी हुन सक्छन्, तर बजारका धेरै एपले वैज्ञानिक प्रमाणबिनै विज्ञापनका लागि व्यक्तिगत स्वास्थ्य डाटा बटुल्छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Worin liegt der besondere Erfolg der neuen Gesundheitskioske?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie führen komplizierte Operationen direkt im Wohnviertel durch.' },
                  { key: 'b', label: 'b', text: 'Sie ersetzen die regulären Hausarztpraxen vollständig.' },
                  { key: 'c', label: 'c', text: 'Sie bieten niedrigschwellige, mehrsprachige Hilfe für schwer erreichbare Gruppen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Übertreibungs-Falle',
                  en: 'Scope-exaggeration trap',
                  ne: 'क्षेत्र बढाइचढाइ गर्ने जाल',
                },
                evidence: 'Dort arbeiten Pflegefachkräfte und Berater ohne Terminzwang und in mehreren Sprachen. Sie erreichen gezielt Menschen, die aus sprachlichen Gründen oder aus Scheu jahrelang keine normale Hausarztpraxis betreten haben.',
                explain: {
                  en: 'Walk-in, multilingual staff reach residents who avoided regular clinics due to language barriers or hesitation.',
                  ne: 'अपोइन्टमेन्टबिनै धेरै भाषामा सल्लाह दिने भएकाले भाषा वा संकोचले क्लिनिक नजाने मानिससम्म सेवा पुगेको छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche zentrale Schlussfolgerung zieht Dr. Kröger am Ende ihres Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Gesundes Verhalten braucht auch förderliche Bedingungen in Alltag und Umfeld.' },
                  { key: 'b', label: 'b', text: 'Jeder Mensch trägt für seine Gesundheit ausschließlich selbst die Verantwortung.' },
                  { key: 'c', label: 'c', text: 'Individuelle Vorsätze spielen neben staatlichen Maßnahmen kaum noch eine Rolle.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Entweder-Oder-Falle',
                  en: 'All-or-nothing trap',
                  ne: 'एकपक्षीय निष्कर्षको जाल',
                },
                evidence: 'Vorsorge darf nicht allein als private Pflicht auf den Schultern der Einzelnen abgeladen werden. … Wenn Politik, Arbeitgeber und Städte gemeinsam gesunde Lebensbedingungen schaffen, fällt vernünftiges Verhalten jedem von uns leicht',
                explain: {
                  en: 'She rejects putting 100% blame on individuals (rules out b) without dismissing personal habits (rules out c): safe bike lanes, good cafeterias, and fair shifts must back up personal choices.',
                  ne: 'स्वास्थ्य जोगाउने जिम्मा व्यक्तिको मात्र होइन (b गलत); सुरक्षित साइकल लेन, राम्रो क्यान्टिन र उचित कामको समयले स्वस्थ बानीलाई सजिलो बनाउनुपर्छ।',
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
      // LESEN TEIL 1 · Vier Standpunkte (4 Blogbeiträge a–d · 9 Aufgaben = 1–9)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vier Standpunkte',
        suggestedMin: 18,
        directionsDe:
          'Sie lesen in einem Hochschul-Blog vier Beiträge zum Thema „Leistungsdruck im Studium – wie bleibt man psychisch gesund?“. Entscheiden Sie, welche Person (a, b, c oder d) die jeweilige Aussage am besten trifft. Jede Person kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Wer beobachtet an der eigenen Fakultät steigende Zahlen bei Krankmeldungen?',
          options: [
            { key: 'a', label: 'a', text: 'Hannah' },
            { key: 'b', label: 'b', text: 'Lukas' },
            { key: 'c', label: 'c', text: 'Lakshmi' },
            { key: 'd', label: 'd', text: 'Prof. Reuter' },
          ],
          answer: 'd',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d)',
            cards: [
              {
                key: 'a',
                title: 'Hannah (23, Medizinstudentin im 7. Semester)',
                meta: 'Beitrag vor 3 Stunden',
                de: 'In den ersten vier Semestern wollte ich überall perfekt sein: Neben den Vorlesungen saß ich in zwei Gremien und arbeitete noch in einem Labor mit. Kurz vor der großen Zwischenprüfung bekam ich dann mitten im Hörsaal eine heftige Panikattacke mit Herzrasen. Erst dieser Warnschuss hat mich dazu gebracht, zwei Nebenprojekte sofort abzugeben und mein Wochenpensum drastisch zu kürzen. Was mich an unserer Fakultät nach wie vor ärgert, sind ältere Dozierende, die stolz erzählen, wie sie früher vierzehn Stunden täglich durchgebüffelt haben – als wäre Erschöpfung ein Qualitätsmerkmal. Heute lerne ich in einer kleinen Gruppe, in der wir offen über Überforderung sprechen und Noten bewusst nicht mehr vergleichen.',
                marks: [
                  ['eine heftige Panikattacke mit Herzrasen', 'clue'],
                  ['Erst dieser Warnschuss hat mich dazu gebracht, zwei Nebenprojekte sofort abzugeben und mein Wochenpensum drastisch zu kürzen', 'answer'],
                  ['ältere Dozierende, die stolz erzählen, wie sie früher vierzehn Stunden täglich durchgebüffelt haben', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lukas (26, Masterstudent Informatik)',
                meta: 'Beitrag vor 6 Stunden',
                de: 'Wenn über Stress im Studium diskutiert wird, geht es fast immer nur um schwierige Klausuren. Aus meiner Sicht zerrt die finanzielle Unsicherheit viel stärker an den Nerven als der eigentliche Fachstoff. Da ich kein BAföG erhalte, arbeite ich achtzehn Stunden pro Woche als Werkstudent, um meine Miete in der Großstadt zahlen zu können. Nach acht Stunden im Büro fehlt abends schlicht die Konzentration für komplizierte Algorithmen. Das neue digitale Selbsthilfeportal unserer Hochschule finde ich zwar gut, weil man die Übungen flexibel abrufen kann. Wirklich helfen würden aber echte Teilzeitstudiengänge, bei denen man langsamer studieren darf, ohne sofort das günstige Semesterticket oder den Wohnheimplatz zu verlieren.',
                marks: [
                  ['zerrt die finanzielle Unsicherheit viel stärker an den Nerven als der eigentliche Fachstoff', 'answer'],
                  ['digitale Selbsthilfeportal unserer Hochschule', 'clue'],
                  ['echte Teilzeitstudiengänge, bei denen man langsamer studieren darf, ohne sofort das günstige Semesterticket oder den Wohnheimplatz zu verlieren', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Lakshmi Shrestha (24, Masterstudentin Public Health)',
                meta: 'Beitrag gestern',
                de: 'Als ich vor anderthalb Jahren aus Kathmandu nach Deutschland kam, unterschätzte ich die doppelte Belastung völlig. Fachliteratur auf Deutsch zu analysieren kostet anfangs doppelt so viel Energie, und gleichzeitig hängen über jedem Semester strenge Behördenfristen für den Aufenthaltstitel – eine nicht bestandene Prüfung fühlt sich da schnell wie eine Existenzfrage an. Lange zögerte ich, die psychologische Beratung aufzusuchen, weil ich Angst hatte, als schwach abgestempelt zu werden. Schließlich fasste ich Mut und trat einem internationalen Peer-Programm bei, das mir enormen Rückhalt gab. Allen Neuankömmlingen rate ich dringend, früh Freundschaften außerhalb des Campus zu schließen, etwa im Chor oder Sportverein, damit sich nicht jedes Gespräch um Leistungspunkte dreht.',
                marks: [
                  ['strenge Behördenfristen für den Aufenthaltstitel', 'answer'],
                  ['Lange zögerte ich, die psychologische Beratung aufzusuchen, weil ich Angst hatte, als schwach abgestempelt zu werden', 'answer'],
                  ['früh Freundschaften außerhalb des Campus zu schließen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Prof. Dr. Thomas Reuter (54, Studiendekan Wirtschaftswissenschaften)',
                meta: 'Beitrag vor 2 Tagen',
                de: 'An unserer Fakultät verzeichnen wir seit einigen Jahren deutlich mehr prüfungsbedingte Krankmeldungen und Studienabbrüche. Ein wesentlicher Grund ist die enge Taktung vieler modularisierter Studiengänge: Wer in sechs Wochen sieben benotete Leistungsnachweise abliefern muss, hat kaum Raum zum Nachdenken. Das fachliche Niveau unserer Abschlüsse zu senken, halte ich jedoch für den völlig falschen Weg. Sinnvoller wäre es, Prüfungen besser über das Semester zu verteilen und einen folgenlosen Freiversuch zu ermöglichen. Gleichzeitig schulen wir unsere Lehrenden, frühe Warnsignale psychischer Krisen zu erkennen – nicht um selbst Laien-Therapie zu betreiben, sondern um betroffene Studierende rechtzeitig an professionelle Stellen weiterzuvermitteln.',
                marks: [
                  ['prüfungsbedingte Krankmeldungen und Studienabbrüche', 'clue'],
                  ['Das fachliche Niveau unserer Abschlüsse zu senken, halte ich jedoch für den völlig falschen Weg', 'answer'],
                  ['Prüfungen besser über das Semester zu verteilen', 'clue'],
                  ['nicht um selbst Laien-Therapie zu betreiben, sondern um betroffene Studierende rechtzeitig an professionelle Stellen weiterzuvermitteln', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer sieht Geldsorgen als größere psychische Belastung an als die fachlichen Anforderungen?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nebentätigkeits-Falle',
              en: 'Side-job overlap trap',
              ne: 'पार्ट-टाइम काम झुक्किने जाल',
            },
            evidence: 'Aus meiner Sicht zerrt die finanzielle Unsicherheit viel stärker an den Nerven als der eigentliche Fachstoff.',
            explain: {
              en: 'Hannah also worked in a lab, and Lakshmi mentions an existential worry over visas, but only Lukas directly says financial insecurity strains nerves more than exam material.',
              ne: 'Hannah ले पनि ल्याबमा काम गरिन्, तर विषयको गाह्रोपनभन्दा पैसाको चिन्ताले धेरै तनाव दिन्छ भनेर सिधै Lukas ले लेखेका छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer lehnt leichtere Prüfungen ab, plädiert aber für eine klügere Terminplanung?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Paraphrase-Falle (Niveau vs. Terminplanung)',
              en: 'Paraphrase trap (standards vs. scheduling)',
              ne: 'स्तर र समयतालिका रूपान्तरण जाल',
            },
            evidence: 'Das fachliche Niveau unserer Abschlüsse zu senken, halte ich jedoch für den völlig falschen Weg. Sinnvoller wäre es, Prüfungen besser über das Semester zu verteilen',
            explain: {
              en: 'Prof. Reuter rejects lowering academic standards (“Niveau … senken”) and favors spreading exams out over the semester.',
              ne: 'Prof. Reuter ले परीक्षाको स्तर घटाउनु गलत हो तर सेमेस्टरभरि परीक्षाको मिति राम्रोसँग फैलाउनुपर्छ भन्छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer hat das eigene Pensum erst nach einer akuten körperlichen Stressreaktion gekürzt?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Auslöser-Falle',
              en: 'Trigger-event trap',
              ne: 'घटनाको कारण झुक्किने जाल',
            },
            evidence: 'Kurz vor der großen Zwischenprüfung bekam ich dann mitten im Hörsaal eine heftige Panikattacke mit Herzrasen. Erst dieser Warnschuss hat mich dazu gebracht, zwei Nebenprojekte sofort abzugeben und mein Wochenpensum drastisch zu kürzen.',
            explain: {
              en: 'Only Hannah describes a physical crisis (a panic attack with a racing heart in the lecture hall) that forced her to cut back her weekly workload.',
              ne: 'लेक्चर हलमै मुटु ढुकढुक हुने प्यानिक अट्याक आएपछि मात्र Hannah ले आफ्ना अतिरिक्त काम घटाएकी हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer berichtet, dass aufenthaltsrechtliche Vorgaben den Prüfungsdruck verschärfen?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Synonym-Falle (Behördenfristen)',
              en: 'Synonym trap (visa deadlines)',
              ne: 'भिसा नियमको समानार्थी जाल',
            },
            evidence: 'gleichzeitig hängen über jedem Semester strenge Behördenfristen für den Aufenthaltstitel – eine nicht bestandene Prüfung fühlt sich da schnell wie eine Existenzfrage an.',
            explain: {
              en: 'Lakshmi explains that strict residence-permit deadlines (“Aufenthaltstitel”) turn a failed exam into a threat to staying in the country.',
              ne: 'Lakshmi ले बसोबास अनुमति (Aufenthaltstitel) को कडा म्यादले गर्दा एउटा परीक्षा फेल हुँदा पनि ठूलो तनाव हुने कुरा लेखेकी छिन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer kritisiert Hochschullehrende, die übermäßige Lernzeiten positiv hervorheben?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Berufsgruppen-Falle (Dozierende)',
              en: 'Role-mention trap (lecturers)',
              ne: 'प्राध्यापक उल्लेख हुँदा झुक्किने जाल',
            },
            evidence: 'Was mich an unserer Fakultät nach wie vor ärgert, sind ältere Dozierende, die stolz erzählen, wie sie früher vierzehn Stunden täglich durchgebüffelt haben – als wäre Erschöpfung ein Qualitätsmerkmal.',
            explain: {
              en: 'Prof. Reuter talks about training lecturers, which can distract skimmers, but Hannah is the one criticizing lecturers who brag about 14-hour cramming days.',
              ne: 'Prof. Reuter ले शिक्षक तालिमको कुरा गरे पनि दैनिक १४ घण्टा पढेको घमण्ड गर्ने शिक्षकको आलोचना Hannah ले गरेकी छिन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer betont, dass Lehrende psychische Probleme zwar erkennen, aber nicht selbst behandeln sollten?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Beratung-vs.-Therapie-Falle',
              en: 'Counseling vs. therapy-boundary trap',
              ne: 'सल्लाह र उपचारको सीमा झुक्किने जाल',
            },
            evidence: 'schulen wir unsere Lehrenden, frühe Warnsignale psychischer Krisen zu erkennen – nicht um selbst Laien-Therapie zu betreiben, sondern um betroffene Studierende rechtzeitig an professionelle Stellen weiterzuvermitteln.',
            explain: {
              en: 'Prof. Reuter trains faculty to spot early signs and refer students to specialists instead of trying to act as amateur therapists.',
              ne: 'Prof. Reuter ले शिक्षकले संकेत चिन्नुपर्ने तर आफैँ उपचार नगरी विज्ञकहाँ पठाउनुपर्ने स्पष्ट पारेका छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer hat professionelle oder unterstützende Hilfe aus Sorge vor Vorurteilen zunächst gemieden?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Hilfsangebot-Falle',
              en: 'Support-service overlap trap',
              ne: 'सहयोग सेवा झुक्किने जाल',
            },
            evidence: 'Lange zögerte ich, die psychologische Beratung aufzusuchen, weil ich Angst hatte, als schwach abgestempelt zu werden.',
            explain: {
              en: 'Lukas uses a digital self-help portal without mentioning stigma; only Lakshmi waited a long time out of fear of being labeled weak.',
              ne: 'कमजोर ठानिएला भन्ने डरले लामो समय परामर्श लिन हिचकिचाएको कुरा Lakshmi ले मात्र बताएकी छिन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer fordert flexiblere Studienmodelle, ohne dass wichtige Sozialleistungen wegfallen?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Detail-Paraphrase-Falle',
              en: 'Detail-paraphrase trap',
              ne: 'सुविधाको रूपान्तरण जाल',
            },
            evidence: 'Wirklich helfen würden aber echte Teilzeitstudiengänge, bei denen man langsamer studieren darf, ohne sofort das günstige Semesterticket oder den Wohnheimplatz zu verlieren.',
            explain: {
              en: 'Lukas asks for genuine part-time tracks that let working students keep their transit pass and dorm room.',
              ne: 'Lukas ले सेमेस्टर टिकट र होस्टेल नगुमाई बिस्तारै पढ्न मिल्ने पार्ट-टाइम कोर्सको माग गरेका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer empfiehlt, sich neben dem Studium bewusst ein soziales Umfeld abseits der Hochschule aufzubauen?',
            options: [
              { key: 'a', label: 'a', text: 'Hannah' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Lakshmi' },
              { key: 'd', label: 'd', text: 'Prof. Reuter' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gruppen-Falle (Lerngruppe vs. Freizeit)',
              en: 'Study-group vs. off-campus trap',
              ne: 'पढाइ समूह र बाहिरी साथीको जाल',
            },
            evidence: 'Allen Neuankömmlingen rate ich dringend, früh Freundschaften außerhalb des Campus zu schließen, etwa im Chor oder Sportverein',
            explain: {
              en: 'Hannah mentions an on-campus study group, whereas Lakshmi specifically recommends making friends OUTSIDE campus in a choir or sports club.',
              ne: 'Hannah ले पढ्ने समूहको कुरा गर्छिन्, तर क्याम्पसबाहिर गायन वा खेलकुद क्लबमा साथी बनाउन सल्लाह दिने चाहिँ Lakshmi हुन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Sätze einfügen (Artikel mit [10]–[15], a–h · 6 Aufgaben)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Sätze einfügen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer Zeitschrift einen Artikel über den demografischen Wandel auf dem Land. Wählen Sie für jede Lücke [10] bis [15] den passenden Satz (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel für Lücke [0]: „In vielen ländlichen Regionen steigt das Durchschnittsalter seit Jahrzehnten stetig an.“',
          answer: '0 (vorgegeben)',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wenn das Dorf älter wird – neue Konzepte gegen die Einsamkeit auf dem Land',
            subhead: 'Wie kleine Gemeinden mit Bürgerbussen, Dorfläden und Wohngemeinschaften auf den demografischen Wandel reagieren',
            paragraphs: [
              {
                de: 'Wer heute durch kleine Ortschaften in Mitteldeutschland oder im Bayerischen Wald fährt, bemerkt den Wandel auf den ersten Blick. [0] Junge Menschen ziehen für Ausbildung oder Studium häufig in größere Städte, während die ältere Generation in den vertrauten Häusern zurückbleibt. [10] Sobald das Autofahren aus gesundheitlichen Gründen nicht mehr möglich ist, wird selbst der wöchentliche Einkauf zu einer kaum lösbaren Hürde.',
                marks: [
                  ['die ältere Generation in den vertrauten Häusern zurückbleibt', 'clue'],
                  ['Sobald das Autofahren aus gesundheitlichen Gründen nicht mehr möglich ist', 'answer'],
                ],
              },
              {
                de: 'Doch nicht überall nehmen die Menschen diese Entwicklung tatenlos hin. In der fränkischen Gemeinde Lindenberg haben Engagierte vor vier Jahren einen genossenschaftlichen Dorfladen gegründet, an dem sich mehr als zweihundert Einwohner mit kleinen Anteilen beteiligt haben. [11] Ältere Kundinnen verweilen dort oft eine Stunde bei einer Tasse Kaffee, tauschen Neuigkeiten aus und verabreden sich zu gemeinsamen Spaziergängen.',
                marks: [
                  ['einen genossenschaftlichen Dorfladen gegründet', 'clue'],
                  ['verweilen dort oft eine Stunde bei einer Tasse Kaffee', 'answer'],
                ],
              },
              {
                de: 'Mindestens ebenso dringend wie die Versorgung mit Lebensmitteln ist die Frage der Mobilität. Reguläre Linienbusse fahren in dünn besiedelten Gebieten oft nur morgens und nachmittags für den Schülerverkehr. [12] Nach einer kurzen Einweisung wechseln sich rüstige Rentner am Steuer ab und fahren Nachbarn auf telefonische Anmeldung direkt zum Hausarzt, zur Apotheke oder zum Bahnhof.',
                marks: [
                  ['Reguläre Linienbusse fahren in dünn besiedelten Gebieten oft nur morgens und nachmittags', 'clue'],
                  ['wechseln sich rüstige Rentner am Steuer ab', 'answer'],
                ],
              },
              {
                de: 'Auch die medizinische Betreuung auf dem Land steht vor gewaltigen Umbrüchen, weil immer mehr Landärzte keinen Nachfolger für ihre Einzelpraxis finden. [13] Dort teilen sich mehrere Mediziner die Sprechzeiten, arbeiten in Teilzeit und werden durch speziell ausgebildete Pflegekräfte entlastet, die Routinekontrollen direkt bei den Patienten zu Hause durchführen.',
                marks: [
                  ['keinen Nachfolger für ihre Einzelpraxis finden', 'clue'],
                  ['Dort teilen sich mehrere Mediziner die Sprechzeiten', 'answer'],
                ],
              },
              {
                de: 'Besondere Aufmerksamkeit zieht derzeit eine neue Wohnform auf sich: ambulant betreute Senioren-Wohngemeinschaften in umgebauten Bauernhöfen. Statt das gewohnte Dorf verlassen und in ein anonymes Pflegeheim in der Kreisstadt ziehen zu müssen, mieten sich acht bis zehn ältere Menschen zusammen ein eigenes Zimmer mit Gemeinschaftsküche. [14] So bleiben soziale Kontakte erhalten, und gleichzeitig wird rund um die Uhr Sicherheit gewährleistet.',
                marks: [
                  ['mieten sich acht bis zehn ältere Menschen zusammen ein eigenes Zimmer mit Gemeinschaftsküche', 'clue'],
                  ['gleichzeitig wird rund um die Uhr Sicherheit gewährleistet', 'answer'],
                ],
              },
              {
                de: 'All diese Beispiele zeigen, dass alternde Dörfer keineswegs zwangsläufig veröden müssen. [15] Wo Kommunen jedoch Räume bereitstellen, bürokratische Hürden senken und Startfinanzierungen sichern, kann das Leben auf dem Land gerade im Alter erstaunlich lebendig bleiben.',
                marks: [
                  ['alternde Dörfer keineswegs zwangsläufig veröden müssen', 'clue'],
                  ['Wo Kommunen jedoch Räume bereitstellen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Denn das Geschäft verkauft längst nicht nur frische Brötchen und Gemüse, sondern dient mit einer kleinen Sitzecke zugleich als sozialer Treffpunkt.',
              },
              {
                key: 'b',
                de: 'Aus diesem Grund kehren viele Großstädter inzwischen nach wenigen Jahren wieder dauerhaft in die Innenstädte zurück.',
              },
              {
                key: 'c',
                de: 'Als erfolgreiche Antwort setzen zahlreiche Landkreise daher auf kommunale Gesundheitszentren statt auf klassische Alleinpraxen.',
              },
              {
                key: 'd',
                de: 'Gleichzeitig schließen in vielen Orten der letzte Bäcker, die Postfiliale und die örtliche Bank, weil die Kundenzahlen sinken.',
              },
              {
                key: 'e',
                de: 'Allerdings stößt rein ehrenamtliches Engagement ohne professionelle Unterstützung der Verwaltung irgendwann an seine Grenzen.',
              },
              {
                key: 'f',
                de: 'Um diese Versorgungslücke zu schließen, organisieren dutzende Dörfer inzwischen eigene ehrenamtliche Bürgerbusse.',
              },
              {
                key: 'g',
                de: 'Zudem steigen die Immobilienpreise in abgelegenen Dörfern deutlich schneller als in den Ballungsräumen.',
              },
              {
                key: 'h',
                de: 'Den Alltag organisieren sie mit Unterstützung von Angehörigen selbst, während ein externer Pflegedienst bei Bedarf medizinische Hilfe übernimmt.',
              },
            ],
          },
        ],
        questions: [
          {
            num: 10,
            format: 'match',
            prompt: 'Welcher Satz (a–h) passt in Lücke [10]?',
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
              de: 'Ursache-Folge-Brücke',
              en: 'Cause-and-effect bridge',
              ne: 'कारण र परिणाम जोड्ने पुल',
            },
            evidence: 'während die ältere Generation in den vertrauten Häusern zurückbleibt. [10] Sobald das Autofahren aus gesundheitlichen Gründen nicht mehr möglich ist, wird selbst der wöchentliche Einkauf zu einer kaum lösbaren Hürde.',
            explain: {
              en: 'Sentence d explains why local shops, bakeries, and banks close as youth leave — directly setting up why weekly shopping becomes impossible once seniors stop driving.',
              ne: 'वाक्य d ले गाउँमा बेकरी र पसल बन्द हुँदै गएको बताउँछ, जसले गर्दा गाडी चलाउन नसकेपछि किनमेल गाह्रो हुने प्रसंग ठ्याक्कै जोडिन्छ।',
            },
          },
          {
            num: 11,
            format: 'match',
            prompt: 'Welcher Satz (a–h) passt in Lücke [11]?',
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
              de: 'Referenz-Anker (das Geschäft → dort)',
              en: 'Reference anchor (“das Geschäft” → “dort”)',
              ne: 'सन्दर्भ जडान (पसल → त्यहाँ)',
            },
            evidence: 'einen genossenschaftlichen Dorfladen gegründet … [11] Ältere Kundinnen verweilen dort oft eine Stunde bei einer Tasse Kaffee',
            explain: {
              en: '“das Geschäft” refers directly back to “Dorfladen”, and “Sitzecke … sozialer Treffpunkt” sets up the next sentence about lingering over coffee.',
              ne: 'वाक्य a को “das Geschäft” अघिल्लो “Dorfladen” सँग जोडिन्छ र “Sitzecke” ले कफी पिउँदै गफ गर्ने पछिल्लो वाक्य खोल्छ।',
            },
          },
          {
            num: 12,
            format: 'match',
            prompt: 'Welcher Satz (a–h) passt in Lücke [12]?',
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
              de: 'Themen-Kette (Linienbusse → Bürgerbusse → Steuer)',
              en: 'Topic chain (buses → volunteer shuttles → steering wheel)',
              ne: 'विषय-श्रृंखला (बस → स्वयंसेवी बस → ड्राइभिङ)',
            },
            evidence: 'Reguläre Linienbusse fahren in dünn besiedelten Gebieten oft nur morgens und nachmittags für den Schülerverkehr. [12] Nach einer kurzen Einweisung wechseln sich rüstige Rentner am Steuer ab',
            explain: {
              en: 'Sentence f bridges the bus gap (“diese Versorgungslücke”) by introducing volunteer community buses (“Bürgerbusse”), explaining what vehicle the retirees drive in the next sentence.',
              ne: 'वाक्य f ले बस सेवाको अभाव पूरा गर्न स्वयंसेवी “Bürgerbusse” ल्याउँछ, जसको स्टेरिङमा अवकाशप्राप्तहरू पालैपालो बस्ने कुरा लगत्तै आउँछ।',
            },
          },
          {
            num: 13,
            format: 'match',
            prompt: 'Welcher Satz (a–h) passt in Lücke [13]?',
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
              de: 'Ortspronomen-Falle (Gesundheitszentren → Dort)',
              en: 'Place-pronoun lock (“Gesundheitszentren” → “Dort”)',
              ne: 'स्थान संकेतको ताल्चा',
            },
            evidence: 'weil immer mehr Landärzte keinen Nachfolger für ihre Einzelpraxis finden. [13] Dort teilen sich mehrere Mediziner die Sprechzeiten',
            explain: {
              en: '“Dort” right after [13] needs a place where multiple doctors work together — sentence c supplies “kommunale Gesundheitszentren statt … Alleinpraxen”.',
              ne: '[13] पछिको “Dort” ले धेरै डाक्टर सँगै बस्ने ठाउँ खोज्छ, जुन वाक्य c को “kommunale Gesundheitszentren” ले पूरा गर्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Welcher Satz (a–h) passt in Lücke [14]?',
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
              de: 'Pronomen- & Inhalts-Klammer (sie → Sicherheit)',
              en: 'Pronoun & safety-link bracket',
              ne: 'सर्वनाम र सुरक्षा जोड्ने कडी',
            },
            evidence: 'mieten sich acht bis zehn ältere Menschen zusammen ein eigenes Zimmer mit Gemeinschaftsküche. [14] So bleiben soziale Kontakte erhalten, und gleichzeitig wird rund um die Uhr Sicherheit gewährleistet.',
            explain: {
              en: 'In sentence h, “sie” matches “acht bis zehn ältere Menschen”, and the external nursing service (“externer Pflegedienst”) explains the 24/7 safety mentioned right after.',
              ne: 'वाक्य h को “sie” ले ८–१० जना पाका बासिन्दा जनाउँछ र बाहिरी नर्सिङ सेवाले लगत्तै उल्लेख गरिएको चौबीसै घण्टा सुरक्षाको आधार दिन्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Welcher Satz (a–h) passt in Lücke [15]?',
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
              de: 'Kontrast-Brücke (Allerdings → jedoch)',
              en: 'Contrast bridge (“Allerdings” → “jedoch”)',
              ne: 'विरोधाभास जोड्ने पुल',
            },
            evidence: 'dass alternde Dörfer keineswegs zwangsläufig veröden müssen. [15] Wo Kommunen jedoch Räume bereitstellen, bürokratische Hürden senken und Startfinanzierungen sichern',
            explain: {
              en: 'Sentence e adds the limit of pure volunteering without city support (“Allerdings … ohne professionelle Unterstützung der Verwaltung”), setting up the “Wo Kommunen jedoch …” solution right after.',
              ne: 'वाक्य e ले सरकारी सहयोगबिना स्वयंसेवाको सीमा देखाउँछ, जसको समाधान लगत्तै “Wo Kommunen jedoch …” बाट आउँछ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Presseartikel (6 Absätze · 6 MC3-Aufgaben = 16–21)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Presseartikel',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer überregionalen Zeitung einen Artikel über „Soziale Rezepte“ in deutschen Hausarztpraxen. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Chor statt Tabletten? Wie „Soziale Rezepte“ die Hausarztpraxis verändern',
            subhead: 'Pilotprojekte in mehreren deutschen Städten verbinden medizinische Behandlung erstmals systematisch mit sozialer Beratung',
            paragraphs: [
              {
                de: 'Wer montagmorgens im Wartezimmer von Dr. Jonas Bergmann in Bremen sitzt, hat längst nicht immer eine Grippe oder ein gebrochenes Gelenk. Nach Schätzungen deutscher Hausärzteverbände beruht rund jeder fünfte Praxisbesuch ganz oder teilweise auf nicht-medizinischen Ursachen: drohender Wohnungsverlust, unbezahlte Rechnungen, Überlastung durch die Pflege Angehöriger oder schlicht anhaltende Einsamkeit. Eine klassische zehnminütige Sprechstunde stößt bei solchen Problemen zwangsläufig an ihre Grenzen.',
                marks: [
                  ['rund jeder fünfte Praxisbesuch ganz oder teilweise auf nicht-medizinischen Ursachen', 'answer'],
                  ['Eine klassische zehnminütige Sprechstunde stößt bei solchen Problemen zwangsläufig an ihre Grenzen', 'clue'],
                ],
              },
              {
                de: 'Aus genau dieser Frustration heraus testen derzeit zwölf Stadtteile in Nord- und Westdeutschland ein Modell, das ursprünglich aus Großbritannien stammt: das sogenannte „Soziale Rezept“. Dabei stellt die Ärztin neben oder statt eines Medikaments eine Überweisung an eine speziell geschulte Soziallotsin im Viertel aus. Diese nimmt sich eine volle Stunde Zeit, um gemeinsam mit dem Patienten nach passenden Angeboten im Umfeld zu suchen – vom Nachbarschaftschor über eine Laufgruppe bis hin zur Schuldnerberatung.',
                marks: [
                  ['ursprünglich aus Großbritannien stammt', 'clue'],
                  ['Überweisung an eine speziell geschulte Soziallotsin im Viertel', 'answer'],
                  ['nimmt sich eine volle Stunde Zeit', 'clue'],
                ],
              },
              {
                de: 'Entscheidend für den Erfolg ist, dass die Patienten nicht bloß mit einem Flyer abgespeist werden. „Viele Menschen in einer Krise bringen kaum noch die Kraft auf, allein bei fremden Vereinen anzurufen“, erklärt Soziallotsin Sabine Mertens. Deshalb begleitet sie besonders verunsicherte Klienten beim allerersten Besuch im Bürgerhaus oder Sportclub persönlich. Nach drei Monaten meldet sich das Team erneut, um zu prüfen, ob der Kontakt trägt oder ob ein anderer Weg sinnvoller wäre.',
                marks: [
                  ['nicht bloß mit einem Flyer abgespeist werden', 'trap'],
                  ['begleitet sie besonders verunsicherte Klienten beim allerersten Besuch im Bürgerhaus oder Sportclub persönlich', 'answer'],
                  ['Nach drei Monaten meldet sich das Team erneut', 'clue'],
                ],
              },
              {
                de: 'Die erste wissenschaftliche Auswertung des zweijährigen Bremer Pilotversuchs fällt vorsichtig optimistisch aus. Von den knapp vierhundert Teilnehmenden berichteten zwei Drittel nach einem halben Jahr von besserem Schlaf und geringerer innerer Unruhe. Gleichzeitig sank die Zahl unnötiger Notfalltermine in der beteiligten Gemeinschaftspraxis spürbar. Die Forscher warnen allerdings vor voreiligen Schlüssen: Da es keine klassische Vergleichsgruppe ohne Beratung gab, lasse sich noch nicht sicher beziffern, wie hoch die langfristigen Einsparungen für die Krankenkassen tatsächlich ausfallen.',
                marks: [
                  ['zwei Drittel nach einem halben Jahr von besserem Schlaf und geringerer innerer Unruhe', 'clue'],
                  ['Da es keine klassische Vergleichsgruppe ohne Beratung gab, lasse sich noch nicht sicher beziffern, wie hoch die langfristigen Einsparungen', 'answer'],
                ],
              },
              {
                de: 'Auch innerhalb der Ärzteschaft stößt das Konzept keineswegs auf einhellige Begeisterung. Kritiker befürchten, dass Praxen durch zusätzliche Dokumentationspflichten noch stärker belastet werden, wenn sie koordinierende Aufgaben übernehmen sollen. Zudem merken Vertreter kleiner Landgemeinden an, dass das schönste soziale Rezept ins Leere laufe, sobald vor Ort Vereine, Beratungsstellen oder bezahlbare Treffpunkte fehlen. Ohne eine funktionierende soziale Infrastruktur im Viertel bleibe der Ansatz eine schicke Idee für Großstädte.',
                marks: [
                  ['keineswegs auf einhellige Begeisterung', 'clue'],
                  ['sobald vor Ort Vereine, Beratungsstellen oder bezahlbare Treffpunkte fehlen', 'answer'],
                ],
              },
              {
                de: 'Befürworter halten dem entgegen, dass gerade die klare Arbeitsteilung Praxen entlaste: Ärzte müssten keine Sozialarbeit leisten, sondern nur eine verlässliche Schnittstelle kennen. Ob das „Soziale Rezept“ bald regulär von allen gesetzlichen Kassen bezahlt wird, entscheidet sich im kommenden Jahr. Klar ist schon heute, dass Gesundheit nicht erst im Behandlungszimmer beginnt, sondern dort, wo Menschen sich eingebunden und handlungsfähig fühlen.',
                marks: [
                  ['Ärzte müssten keine Sozialarbeit leisten, sondern nur eine verlässliche Schnittstelle kennen', 'answer'],
                  ['entscheidet sich im kommenden Jahr', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Welches Problem in Hausarztpraxen schildert der erste Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Immer mehr Patienten erscheinen wegen ansteckender Infekte ohne Termin.' },
              { key: 'b', label: 'b', text: 'Viele Beschwerden hängen mit sozialen Belastungen zusammen, für die kaum Zeit bleibt.' },
              { key: 'c', label: 'c', text: 'Die meisten Hausärzte weigern sich, Gespräche über zehn Minuten hinaus zu führen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ursachen-Falle',
              en: 'Root-cause distortion trap',
              ne: 'मूल कारण बङ्ग्याउने जाल',
            },
            evidence: 'beruht rund jeder fünfte Praxisbesuch ganz oder teilweise auf nicht-medizinischen Ursachen … Eine klassische zehnminütige Sprechstunde stößt bei solchen Problemen zwangsläufig an ihre Grenzen.',
            explain: {
              en: 'Around one in five visits stems from non-medical burdens like debt, caregiving stress, or loneliness, which a standard ten-minute slot cannot solve.',
              ne: 'करिब पाँच भागको एक भाग बिरामी ऋण, एक्लोपन वा सामाजिक तनावले क्लिनिक आउँछन्, जुन १० मिनेटको जाँचमा समाधान हुँदैन।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie funktioniert das „Soziale Rezept“ im zweiten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Ärzte verweisen Betroffene an lokale Beraterinnen, die passende Alltagsangebote finden.' },
              { key: 'b', label: 'b', text: 'Die Hausärzte leiten nach Feierabend selbst Chöre und Sportgruppen im Stadtteil.' },
              { key: 'c', label: 'c', text: 'Patienten erhalten statt Medikamenten grundsätzlich kostenlose Gutscheine für Fitnessstudios.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Rollen-Verwechslungs-Falle',
              en: 'Role-swap trap',
              ne: 'भूमिका साटिने जाल',
            },
            evidence: 'stellt die Ärztin neben oder statt eines Medikaments eine Überweisung an eine speziell geschulte Soziallotsin im Viertel aus. Diese nimmt sich eine volle Stunde Zeit, um gemeinsam mit dem Patienten nach passenden Angeboten im Umfeld zu suchen',
            explain: {
              en: 'The doctor refers patients to a trained neighborhood liaison (“Soziallotsin”) who spends an hour finding local groups or debt counseling.',
              ne: 'डाक्टरले बिरामीलाई तालिमप्राप्त स्थानीय सामाजिक सहयोगी (“Soziallotsin”) कहाँ पठाउँछन्, जसले एक घण्टा बसेर उपयुक्त समूह वा परामर्श खोजिदिन्छिन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Wodurch unterscheidet sich die Begleitung durch Sabine Mertens von bloßen Informationsbroschüren?',
            options: [
              { key: 'a', label: 'a', text: 'Sie übernimmt dauerhaft die gesamte Organisation der Freizeit ihrer Klienten.' },
              { key: 'b', label: 'b', text: 'Sie meldet Patienten verbindlich an, ohne zuvor ihre Wünsche abzufragen.' },
              { key: 'c', label: 'c', text: 'Sie geht bei Bedarf zum ersten Termin mit und fragt später nach den Erfahrungen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Übertreibungs-Falle (dauerhaft vs. allererster Besuch)',
              en: 'Extent trap (permanently vs. first visit)',
              ne: 'अवधि बढाउने जाल (सधैँ बनाम पहिलो पटक)',
            },
            evidence: 'Deshalb begleitet sie besonders verunsicherte Klienten beim allerersten Besuch im Bürgerhaus oder Sportclub persönlich. Nach drei Monaten meldet sich das Team erneut',
            explain: {
              en: 'Rather than just handing out a flyer, she accompanies nervous clients on their very first visit and checks back in after three months.',
              ne: 'पर्चा मात्र थमाउनुको सट्टा उनी संकोच मान्ने व्यक्तिसँग पहिलो पटक आफैँ सँगै जान्छिन् र तीन महिनापछि फलोअप गर्छिन्।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welche Einschränkung nennen die Wissenschaftler bei der Auswertung des Bremer Versuchs?',
            options: [
              { key: 'a', label: 'a', text: 'Die Mehrheit der Teilnehmenden bemerkte keinerlei Verbesserung beim Schlaf.' },
              { key: 'b', label: 'b', text: 'Ohne Kontrollgruppe bleiben genaue Angaben zu finanziellen Einsparungen unsicher.' },
              { key: 'c', label: 'c', text: 'Die Zahl der Notfallbesuche in der Praxis ist während des Projekts sogar gestiegen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Forschungsvorbehalt-Falle',
              en: 'Study-caveat trap',
              ne: 'अध्ययनको सीमा बुझ्ने जाल',
            },
            evidence: 'Da es keine klassische Vergleichsgruppe ohne Beratung gab, lasse sich noch nicht sicher beziffern, wie hoch die langfristigen Einsparungen für die Krankenkassen tatsächlich ausfallen.',
            explain: {
              en: 'Sleep improved for two-thirds and emergency visits fell (ruling out a and c), but without a control group, researchers cannot yet calculate exact long-term savings.',
              ne: 'दुई तिहाइको निद्रा सुध्रियो र आकस्मिक भेट घट्यो (a र c गलत), तर तुलनात्मक समूह नभएकाले दीर्घकालीन बचत ठ्याक्कै मापन हुन सकेको छैन।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Welchen Einwand erheben Vertreter kleiner Landgemeinden gegen das Modell?',
            options: [
              { key: 'a', label: 'a', text: 'Es verfehlt seine Wirkung, wenn es vor Ort kaum Vereine oder Beratungsangebote gibt.' },
              { key: 'b', label: 'b', text: 'Auf dem Land lehnen die meisten Patienten Gruppenaktivitäten grundsätzlich ab.' },
              { key: 'c', label: 'c', text: 'Ländliche Krankenkassen verbieten jede Zusammenarbeit mit Sozialarbeitern.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Nicht-gesagt-Falle',
              en: 'Unstated-reason trap',
              ne: 'नलेखिएको कारणको जाल',
            },
            evidence: 'merken Vertreter kleiner Landgemeinden an, dass das schönste soziale Rezept ins Leere laufe, sobald vor Ort Vereine, Beratungsstellen oder bezahlbare Treffpunkte fehlen.',
            explain: {
              en: 'Rural representatives warn the prescription achieves nothing when local clubs, counseling centers, and affordable meeting spots do not exist.',
              ne: 'गाउँमा क्लब, परामर्श केन्द्र वा सस्तो भेटघाट ठाउँ नै नभए यो योजनाले काम गर्दैन भन्ने ग्रामीण प्रतिनिधिको तर्क छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Wie reagieren Befürworter im letzten Absatz auf die Sorge vor zusätzlicher Arbeit für Ärzte?',
            options: [
              { key: 'a', label: 'a', text: 'Sie verweisen darauf, dass alle Kassen bereits feste Honorare dafür auszahlen.' },
              { key: 'b', label: 'b', text: 'Sie betonen, dass Ärzte bloß weitervermitteln und keine Sozialarbeit übernehmen müssen.' },
              { key: 'c', label: 'c', text: 'Sie schlagen vor, die medizinische Ausbildung künftig um Soziologie zu verlängern.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zukunft-vs.-Gegenwart-Falle',
              en: 'Future-decision vs. present-fact trap',
              ne: 'भविष्यको निर्णयलाई वर्तमान ठान्ने जाल',
            },
            evidence: 'Ärzte müssten keine Sozialarbeit leisten, sondern nur eine verlässliche Schnittstelle kennen.',
            explain: {
              en: 'Statutory insurance funding won’t be decided until next year (rules out a). Supporters argue clear division of labor relieves doctors because they only refer to a reliable contact.',
              ne: 'बिमाबाट नियमित भुक्तानी हुने कुरा अर्को वर्ष मात्र तय हुन्छ (a गलत); समर्थकका अनुसार डाक्टरले सामाजिक काम होइन, भरपर्दो सम्पर्कमा पठाउने मात्र हो।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Acht Meinungen (8 Leserkommentare a–h · 6 Aufgaben = 22–27)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Acht Meinungen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer Zeitschrift kurze Lesermeinungen zur Frage „Sollte ein verpflichtendes soziales Jahr für alle Schulabgänger eingeführt werden?“. Ordnen Sie jede Aussage (22–27) dem passenden Kommentar (a–h) zu. Ein Beispiel (0) ist vorgegeben. Jeder Kommentar kann nur einmal gewählt werden; ein Kommentar bleibt übrig.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Ein Pflichtjahr würde den dringend benötigten Nachwuchs in Ausbildungsberufen zusätzlich verzögern.',
          options: [
            { key: 'a', label: 'a', text: 'Sven' },
            { key: 'b', label: 'b', text: 'Maren' },
            { key: 'c', label: 'c', text: 'Dieter' },
            { key: 'd', label: 'd', text: 'Katja' },
            { key: 'e', label: 'e', text: 'Yusuf' },
            { key: 'f', label: 'f', text: 'Petra' },
            { key: 'g', label: 'g', text: 'Jonas' },
            { key: 'h', label: 'h', text: 'Anke' },
          ],
          answer: 'd',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h',
            cards: [
              {
                key: 'a',
                title: 'Sven (49, Krankenpfleger)',
                de: 'In den Medien klingt es oft so, als könnten ungeschulte Achtzehnjährige mal eben den Personalmangel in Krankenhäusern und Altenheimen lösen. Aus der Praxis weiß ich das Gegenteil: Wer unfreiwillig auf Station steht und erst monatelang angeleitet werden muss, macht dem bestehenden Team mehr Arbeit als er abnimmt. Statt Zwangsdiensten brauchen wir faire Löhne und verlässliche Dienstpläne.',
                marks: [
                  ['macht dem bestehenden Team mehr Arbeit als er abnimmt', 'answer'],
                  ['faire Löhne und verlässliche Dienstpläne', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Maren (21, ehemalige FSJ-Teilnehmerin)',
                de: 'Mein Freiwilliges Soziales Jahr in einer inklusiven Kita war die prägendste Zeit meines Lebens – erst dort habe ich gemerkt, dass ich Heilpädagogik studieren will. Trotzdem bin ich strikt gegen eine Pflicht. Diese Offenheit und Freude im Umgang mit Kindern entsteht doch nur, weil man sich bewusst dafür entschieden hat, und nicht unter Druck.',
                marks: [
                  ['war die prägendste Zeit meines Lebens', 'clue'],
                  ['Trotzdem bin ich strikt gegen eine Pflicht', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Dr. Dieter Hofmann (66, Schulleiter im Ruhestand)',
                de: 'Ich befürworte ein verpflichtendes Jahr ausdrücklich. In unserem Bildungssystem bleiben junge Menschen viel zu lange unter ihresgleichen – Gymnasium hier, Berufsschule dort. Wenn Jugendliche aus völlig unterschiedlichen Lebenswelten ein Jahr lang gemeinsam im Katastrophenschutz oder in der Seniorenhilfe anpacken, wächst der gesellschaftliche Zusammenhalt wieder.',
                marks: [
                  ['bleiben junge Menschen viel zu lange unter ihresgleichen', 'clue'],
                  ['wächst der gesellschaftliche Zusammenhalt wieder', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Katja (38, Personalleiterin)',
                de: 'Wir suchen schon heute händeringend nach Auszubildenden in technischen und kaufmännischen Berufen. Wenn künftig jeder Jahrgang zwangsweise erst ein Jahr später in den Betrieb eintritt, verschärft das den Fachkräftemangel spürbar und bremst gerade jene aus, die bereits genau wissen, welchen Beruf sie ergreifen wollen.',
                marks: [
                  ['verschärft das den Fachkräftemangel spürbar', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Yusuf (29, Handwerksmeister)',
                de: 'Warum schaut die Politik bei dieser Debatte eigentlich immer nur auf die Jüngsten? Viele Menschen gehen heute mit Mitte sechzig topfit in Rente und suchen nach einer sinnvollen Aufgabe. Statt eine Pflicht allein für Schulabgänger zu fordern, sollten wir ein flexibles Engagement-Jahr öffnen, das ausdrücklich auch ältere Generationen einbezieht.',
                marks: [
                  ['immer nur auf die Jüngsten', 'clue'],
                  ['flexibles Engagement-Jahr öffnen, das ausdrücklich auch ältere Generationen einbezieht', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Petra (55, Vereinsvorsitzende)',
                de: 'Die Idee klingt auf dem Papier charmant, aber niemand fragt die kleinen Vereine, wie sie das überhaupt stemmen sollen. Schon jetzt fehlt uns das Geld für eine feste Verwaltungsstelle. Hunderttausende Pflichtdienstleistende ordentlich zu betreuen, zu versichern und rechtssicher einzusetzen, würde kleinere Sport- und Kulturvereine finanziell wie personell hoffnungslos überfordern.',
                marks: [
                  ['kleinere Sport- und Kulturvereine finanziell wie personell hoffnungslos überfordern', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Jonas (19, Abiturient)',
                de: 'Nach zwölf Jahren Schule möchte ich endlich eigene Entscheidungen treffen und im Herbst ein halbes Jahr durch Südamerika reisen, bevor mein Studium beginnt. Außerdem engagiere ich mich schon längst jedes Wochenende privat in einer Klimagruppe – dafür brauche ich keinen staatlichen Stempel.',
                marks: [
                  ['ein halbes Jahr durch Südamerika reisen', 'trap'],
                  ['engagiere ich mich schon längst jedes Wochenende privat', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Anke (43, Sozialarbeiterin)',
                de: 'Wir bräuchten überhaupt keinen Zwang, wenn der bestehende Freiwilligendienst endlich attraktiver ausgestattet würde. Solange das Taschengeld nicht einmal für ein WG-Zimmer reicht, können sich nur Jugendliche aus wohlhabenden Elternhäusern ein soziales Jahr leisten. Mit angemessener Vergütung und Pluspunkten für Studium oder Rente gäbe es sofort genug freiwillige Bewerbungen.',
                marks: [
                  ['Solange das Taschengeld nicht einmal für ein WG-Zimmer reicht', 'clue'],
                  ['Mit angemessener Vergütung und Pluspunkten für Studium oder Rente gäbe es sofort genug freiwillige Bewerbungen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Ein gemeinsames Pflichtjahr könnte soziale Grenzen zwischen Jugendlichen aus verschiedenen Milieus abbauen.',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Maren' },
              { key: 'c', label: 'c', text: 'Dieter' },
              { key: 'd', label: 'd', text: 'Katja' },
              { key: 'e', label: 'e', text: 'Yusuf' },
              { key: 'f', label: 'f', text: 'Petra' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Anke' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Synonym-Falle (unter ihresgleichen)',
              en: 'Idiom-paraphrase trap (“unter ihresgleichen”)',
              ne: 'उखान रूपान्तरणको जाल',
            },
            evidence: 'Wenn Jugendliche aus völlig unterschiedlichen Lebenswelten ein Jahr lang gemeinsam im Katastrophenschutz oder in der Seniorenhilfe anpacken, wächst der gesellschaftliche Zusammenhalt wieder.',
            explain: {
              en: 'Dieter is the sole strong supporter here: working side by side across school tracks breaks social bubbles and strengthens cohesion.',
              ne: 'फरक-फरक पृष्ठभूमिका युवाले सँगै काम गर्दा सामाजिक एकता बढ्छ भन्ने तर्क Dieter को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Unmotivierte oder unerfahrene Helfer belasten bestehende Pflegeteams oft zusätzlich.',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Maren' },
              { key: 'c', label: 'c', text: 'Dieter' },
              { key: 'd', label: 'd', text: 'Katja' },
              { key: 'e', label: 'e', text: 'Yusuf' },
              { key: 'f', label: 'f', text: 'Petra' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Anke' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Branchen-Verwechslungs-Falle (Pflege vs. Vereine)',
              en: 'Sector-swap trap (nursing vs. clubs)',
              ne: 'नर्सिङ र क्लब क्षेत्र झुक्किने जाल',
            },
            evidence: 'Wer unfreiwillig auf Station steht und erst monatelang angeleitet werden muss, macht dem bestehenden Team mehr Arbeit als er abnimmt.',
            explain: {
              en: 'Petra worries about club budgets, whereas nurse Sven specifically points out that reluctant untrained teens create extra supervision work for ward teams.',
              ne: 'Petra ले क्लबको प्रशासनिक भारको कुरा गर्छिन्, तर नर्सिङ टिममा तालिम नपाएका स्वयंसेवकले उल्टै काम थप्छन् भन्ने तर्क Sven को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Bessere finanzielle Bedingungen und Anreize würden ein Pflichtjahr überflüssig machen.',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Maren' },
              { key: 'c', label: 'c', text: 'Dieter' },
              { key: 'd', label: 'd', text: 'Katja' },
              { key: 'e', label: 'e', text: 'Yusuf' },
              { key: 'f', label: 'f', text: 'Petra' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Anke' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Geld-Stichwort-Falle (Löhne vs. Taschengeld)',
              en: 'Money-keyword trap (nurses’ wages vs. volunteer stipend)',
              ne: 'पैसाको शब्दमा झुक्किने जाल',
            },
            evidence: 'Mit angemessener Vergütung und Pluspunkten für Studium oder Rente gäbe es sofort genug freiwillige Bewerbungen.',
            explain: {
              en: 'Sven talks about nurses’ salaries, while Anke argues better volunteer stipends plus university/pension credits would attract plenty of voluntary applicants without compulsion.',
              ne: 'Sven ले नर्सको तलबको कुरा गरेका हुन्, तर भत्ता र अन्य सुविधा बढाए अनिवार्य नियम नै चाहिँदैन भन्ने तर्क Anke को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Soziales Engagement sollte generationenübergreifend angelegt werden und nicht bloß Jugendliche betreffen.',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Maren' },
              { key: 'c', label: 'c', text: 'Dieter' },
              { key: 'd', label: 'd', text: 'Katja' },
              { key: 'e', label: 'e', text: 'Yusuf' },
              { key: 'f', label: 'f', text: 'Petra' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Anke' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Zielgruppen-Falle (Seniorenhilfe vs. Senioren als Helfer)',
              en: 'Helper vs. recipient trap',
              ne: 'सहयोग पाउने र गर्ने झुक्किने जाल',
            },
            evidence: 'Statt eine Pflicht allein für Schulabgänger zu fordern, sollten wir ein flexibles Engagement-Jahr öffnen, das ausdrücklich auch ältere Generationen einbezieht.',
            explain: {
              en: 'Dieter mentions helping seniors (“Seniorenhilfe”), while Yusuf wants healthy retirees themselves included in a flexible service year across generations.',
              ne: 'Dieter ले ज्येष्ठ नागरिकलाई सहयोग गर्ने कुरा गरे, तर स्वस्थ अवकाशप्राप्तहरूलाई नै स्वयंसेवामा समेट्नुपर्छ भन्ने प्रस्ताव Yusuf को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Eine sehr gute persönliche Erfahrung mit dem Freiwilligendienst spricht dennoch nicht für eine allgemeine Pflicht.',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Maren' },
              { key: 'c', label: 'c', text: 'Dieter' },
              { key: 'd', label: 'd', text: 'Katja' },
              { key: 'e', label: 'e', text: 'Yusuf' },
              { key: 'f', label: 'f', text: 'Petra' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Anke' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Lob-trotz-Ablehnung-Falle',
              en: 'Positive-experience-yet-against trap',
              ne: 'सकारात्मक अनुभव भए पनि विपक्षमा हुने जाल',
            },
            evidence: 'Mein Freiwilliges Soziales Jahr in einer inklusiven Kita war die prägendste Zeit meines Lebens … Trotzdem bin ich strikt gegen eine Pflicht.',
            explain: {
              en: 'Maren loved her voluntary social year and found her career through it, yet insists it only worked because it was freely chosen.',
              ne: 'आफ्नो स्वयंसेवी वर्ष जीवनकै उत्कृष्ट समय भए पनि करकापले त्यो जोस मर्छ भनेर Maren ले अनिवार्य नियमको विरोध गरिन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Viele gemeinnützige Einrichtungen hätten gar nicht die Mittel, um zahlreiche Pflichtkräfte ordentlich anzuleiten.',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Maren' },
              { key: 'c', label: 'c', text: 'Dieter' },
              { key: 'd', label: 'd', text: 'Katja' },
              { key: 'e', label: 'e', text: 'Yusuf' },
              { key: 'f', label: 'f', text: 'Petra' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Anke' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Organisations-vs.-Klinik-Falle',
              en: 'Club-infrastructure vs. clinic trap',
              ne: 'संस्था र अस्पतालको समस्या झुक्किने जाल',
            },
            evidence: 'Hunderttausende Pflichtdienstleistende ordentlich zu betreuen, zu versichern und rechtssicher einzusetzen, würde kleinere Sport- und Kulturvereine finanziell wie personell hoffnungslos überfordern.',
            explain: {
              en: 'Petra explains that small sports and culture clubs lack both the money and admin staff to insure and supervise huge numbers of mandatory helpers.',
              ne: 'साना खेलकुद तथा सांस्कृतिक क्लबसँग यति धेरै अनिवार्य स्वयंसेवकलाई बिमा र व्यवस्थापन गर्ने बजेट र कर्मचारी नहुने Petra ले बताइन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Überschriften (3 Abschnitte 28–30 · a–h)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Überschriften',
        suggestedMin: 11,
        directionsDe:
          'Sie lesen Auszüge aus den Richtlinien eines ehrenamtlichen Besuchsdienstes für ältere Menschen. Ordnen Sie jedem Abschnitt (28–30) die passende Überschrift (a–h) zu. Fünf Überschriften passen nicht.',
        documents: [
          {
            docType: 'rules',
            header: 'Richtlinien für Ehrenamtliche · Nachbarschafts- und Besuchsdienst „Gemeinsam Aktiv e. V.“',
            subhead: 'Verbindliche Vereinbarung für alle aktiven Begleitpersonen (Stand: 2025)',
            paragraphs: [
              {
                de: '(28) Alle im Rahmen der Besuche bekannt werdenden persönlichen Angaben – insbesondere Informationen über den Gesundheitszustand, familiäre Verhältnisse oder die finanzielle Situation der betreuten Seniorinnen und Senioren – unterliegen der strengen Schweigepflicht. Diese gilt auch nach Beendigung des Ehrenamts fort. Fotos aus Privatwohnungen dürfen weder gespeichert noch in sozialen Netzwerken veröffentlicht werden; Fallbesprechungen finden ausschließlich anonymisiert in den internen Teamsitzungen statt.',
                marks: [
                  ['Informationen über den Gesundheitszustand, familiäre Verhältnisse oder die finanzielle Situation', 'clue'],
                  ['unterliegen der strengen Schweigepflicht', 'answer'],
                  ['Fotos aus Privatwohnungen dürfen weder gespeichert noch in sozialen Netzwerken veröffentlicht werden', 'answer'],
                ],
              },
              {
                de: '(29) Während aller angemeldeten Einsätze sowie auf dem direkten Hin- und Rückweg sind unsere Freiwilligen über den Verein automatisch haftpflicht- und unfallversichert. Sollte es bei einem Besuch dennoch zu einem Sachschaden oder Sturz kommen, ist die Koordinationsstelle innerhalb von 48 Stunden schriftlich zu informieren. Entstandene Auslagen für Fahrkarten des öffentlichen Nahverkehrs werden gegen Vorlage der Originalbelege am Monatsende erstattet.',
                marks: [
                  ['automatisch haftpflicht- und unfallversichert', 'answer'],
                  ['innerhalb von 48 Stunden schriftlich zu informieren', 'clue'],
                  ['Auslagen für Fahrkarten des öffentlichen Nahverkehrs werden gegen Vorlage der Originalbelege am Monatsende erstattet', 'answer'],
                ],
              },
              {
                de: '(30) Der Besuchsdienst umfasst ausschließlich alltagspraktische Begleitung wie Gespräche, gemeinsame Spaziergänge oder das Erledigen kleiner Besorgungen. Medizinische und pflegerische Tätigkeiten – etwa das Verabreichen von Medikamenten oder Wundversorgung – sind Ehrenamtlichen ausdrücklich untersagt. Ebenso dürfen keine Bankkarten angenommen und Barbeträge über fünfzig Euro nur gegen Quittung entgegengenommen werden. Bemerken Helfende eine plötzliche Verschlechterung des Gesundheitszustands, sind unverzüglich die hinterlegte Notfallnummer sowie die Vereinsleitung zu verständigen.',
                marks: [
                  ['Medizinische und pflegerische Tätigkeiten – etwa das Verabreichen von Medikamenten oder Wundversorgung – sind Ehrenamtlichen ausdrücklich untersagt', 'answer'],
                  ['Barbeträge über fünfzig Euro nur gegen Quittung', 'clue'],
                  ['plötzliche Verschlechterung des Gesundheitszustands, sind unverzüglich die hinterlegte Notfallnummer sowie die Vereinsleitung zu verständigen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Anmeldung und Kündigung der Vereinsmitgliedschaft' },
              { key: 'b', de: 'Versicherungsschutz und Erstattung von Auslagen' },
              { key: 'c', de: 'Medizinische Schulungen für neue Begleitpersonen' },
              { key: 'd', de: 'Vergütung und monatliche Honorarsätze für Einsätze' },
              { key: 'e', de: 'Datenschutz und vertraulicher Umgang mit Informationen' },
              { key: 'f', de: 'Öffentlichkeitsarbeit und Fotodokumentation im Verein' },
              { key: 'g', de: 'Grenzen der Aufgaben und Verhalten bei gesundheitlichen Krisen' },
              { key: 'h', de: 'Dienstfahrzeuge und Parkausweise für den Besuchsdienst' },
            ],
          },
        ],
        questions: [
          {
            num: 28,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (28)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Verbots-Umkehr-Falle (Fotos)',
              en: 'Ban-reversal trap (photos)',
              ne: 'निषेध उल्टो बुझ्ने जाल (फोटो)',
            },
            evidence: 'unterliegen der strengen Schweigepflicht. … Fotos aus Privatwohnungen dürfen weder gespeichert noch in sozialen Netzwerken veröffentlicht werden',
            explain: {
              en: 'Heading f echoes “Fotos”, yet section (28) BANS taking or posting photos and centers on strict confidentiality (“Schweigepflicht”) and data privacy = heading e.',
              ne: 'शीर्षक f मा फोटोको शब्द आए पनि अनुच्छेद (२८) ले फोटो खिच्न र पोस्ट गर्न निषेध गर्दै गोपनीयता र डाटा सुरक्षा (शीर्षक e) तोकेको छ।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (29)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Auslagen-vs.-Honorar-Falle',
              en: 'Expense-refund vs. pay-rate trap',
              ne: 'खर्च फिर्ता र तलब छुट्याउने जाल',
            },
            evidence: 'automatisch haftpflicht- und unfallversichert. … Entstandene Auslagen für Fahrkarten des öffentlichen Nahverkehrs werden gegen Vorlage der Originalbelege am Monatsende erstattet.',
            explain: {
              en: 'Heading d talks about pay rates, which is false; section (29) covers liability/accident insurance and refunding public transit ticket expenses = heading b.',
              ne: 'यहाँ पारिश्रमिक (d) होइन, दुर्घटना/दायित्व बिमा र सार्वजनिक यातायातको टिकट खर्च फिर्ता (b) बारे नियम छ।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (30)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Verneinungs-Falle (Medizinische Tätigkeiten untersagt)',
              en: 'Prohibition-flip trap (medical tasks forbidden)',
              ne: 'चिकित्सकीय काम निषेधको जाल',
            },
            evidence: 'Medizinische und pflegerische Tätigkeiten … sind Ehrenamtlichen ausdrücklich untersagt. … Bemerken Helfende eine plötzliche Verschlechterung des Gesundheitszustands, sind unverzüglich die hinterlegte Notfallnummer sowie die Vereinsleitung zu verständigen.',
            explain: {
              en: 'Heading c traps readers seeing “medizinisch”, yet medical duties are explicitly FORBIDDEN — section (30) defines task boundaries and what to do in a health crisis = heading g.',
              ne: 'चिकित्सकीय काम सिकाउने (c) होइन, बरु गर्न नपाइने कामको सीमा र स्वास्थ्य बिग्रेमा आपतकालीन नम्बरमा खबर गर्ने नियम (g) हो।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (75 Minuten · 2 Aufgaben)
  // ===========================================================================
  schreiben: {
    minutes: 75,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Forumsbeitrag (Erörterung) · ~150w · 60 Punkte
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
          'Sie schreiben einen Forumsbeitrag für eine Gesundheitsplattform zum Thema „Gesundheits-Apps und Fitnesstracker im Alltag – sinnvolle Vorsorge oder unnötiger Stress?“. Behandeln Sie alle vier Inhaltspunkte in einem klar gegliederten Text mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zur Nutzung von Gesundheits-Apps und Fitnesstrackern im Alltag.',
            en: 'Give your own opinion on using health apps and fitness trackers in daily life.',
            ne: 'दैनिक जीवनमा स्वास्थ्य एप र फिटनेस ट्र्याकर प्रयोग गर्नेबारे आफ्नो धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum solche digitalen Angebote heute so weit verbreitet sind.',
            en: 'Explain why these digital tools have become so widespread today.',
            ne: 'यस्ता डिजिटल उपकरण आजभोलि किन यति धेरै चलेका छन् कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie andere Möglichkeiten, langfristig auf die eigene Gesundheit zu achten.',
            en: 'Name other ways to take care of your health over the long term.',
            ne: 'दीर्घकालीन रूपमा आफ्नो स्वास्थ्य जोगाउने अरू उपायहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Explain the advantages of those other options.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'Develop all 4 bullet points clearly with real examples. Going off-topic or writing under 75 words triggers 0 points.',
            ne: 'चारै बुँदा स्पष्ट उदाहरणसहित समेटिनुपर्छ। विषय बाहिर गए वा ७५ शब्दभन्दा कम लेखे ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Use four clear paragraphs with smooth B2 links (“Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'चार स्पष्ट अनुच्छेद र “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजक प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Keep verb-final word order in subordinate clauses (“weil”, “obwohl”, “sodass”), clean case endings, and accurate spelling.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र हिज्जेको ख्याल गर्नुहोस्।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Use precise B2 health vocabulary (“Vorsorge”, “Selbstkontrolle”, “Leistungsdruck”, “Alltagsbewegung”) instead of repeating “gut / schlecht / gesund”.',
            ne: '“gut / schlecht” नदोहोर्‍याई “Vorsorge”, “Selbstkontrolle”, “Leistungsdruck” जस्ता B2 शब्द चलाउनुहोस्।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Diskussion über digitale Gesundheits-Apps und Fitnesstracker vertrete ich eine gemischte Haltung. Grundsätzlich können solche Werkzeuge dabei helfen, Bewegungs- oder Schlafmangel bewusst wahrzunehmen; allerdings schlägt die ständige Selbstvermessung schnell in ungesunden Druck um, sobald rote Warnmeldungen die eigene Stimmung bestimmen.

Dass diese Anwendungen trotzdem Millionen Menschen begeistern, hat klare Gründe. Einerseits liefern Smartphones rund um die Uhr sofortige Rückmeldungen, die wie ein kleines Spiel motivieren. Andererseits suggerieren Werbekampagnen und Krankenkassen-Boni, man könne durch präzise Zahlen die eigene Gesundheit mühelos steuern.

Neben digitalen Helfern existieren jedoch bewährte, technikfreie Wege zur Vorsorge. Man kann beispielsweise feste Alltagswege zu Fuß oder mit dem Rad zurücklegen, regelmäßig an kommunalen Sportgruppen teilnehmen sowie gesetzliche Früherkennungsuntersuchungen beim Hausarzt wahrnehmen.

Der entscheidende Vorteil dieser Alternativen besteht darin, dass sie ohne Datensammlung auskommen und das eigene Körpergefühl stärken statt bloß Werte abzulesen. Darüber hinaus fördern Sportvereine und gemeinsame Spaziergänge echte soziale Kontakte, die nachweislich vor Stress schützen. Zusammenfassend sollten Apps höchstens eine lockere Unterstützung bleiben, niemals aber das eigene Wohlbefinden ersetzen.`,
          marks: [
            ['vertrete ich eine gemischte Haltung', 'answer'],
            ['schlägt die ständige Selbstvermessung schnell in ungesunden Druck um', 'clue'],
            ['Einerseits liefern Smartphones rund um die Uhr sofortige Rückmeldungen', 'clue'],
            ['Andererseits suggerieren Werbekampagnen und Krankenkassen-Boni', 'answer'],
            ['Neben digitalen Helfern existieren jedoch bewährte, technikfreie Wege zur Vorsorge', 'clue'],
            ['feste Alltagswege zu Fuß oder mit dem Rad zurücklegen, regelmäßig an kommunalen Sportgruppen teilnehmen sowie gesetzliche Früherkennungsuntersuchungen', 'answer'],
            ['Der entscheidende Vorteil dieser Alternativen besteht darin, dass sie ohne Datensammlung auskommen', 'answer'],
            ['Zusammenfassend sollten Apps höchstens eine lockere Unterstützung bleiben', 'clue'],
          ],
          why: {
            en: '164 words. Covers every single bullet in its own focused paragraph, balances pros and cons with strong B2 connectors (“Einerseits … Andererseits”, “Neben … jedoch”, “Darüber hinaus”, “Zusammenfassend”), and uses varied health terms.',
            ne: '१६४ शब्द। चारै बुँदालाई छुट्टाछुट्टै स्पष्ट अनुच्छेदमा समेटेको छ, B2 संयोजक र स्तरीय स्वास्थ्य शब्दावली सन्तुलित ढंगले प्रयोग गरेको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde Gesundheits-Apps manchmal gut, aber manchmal sind sie auch schlecht. Viele Leute gucken jeden Tag auf ihre Uhr und bekommen Stress, wenn sie nicht genug Schritte gemacht haben.

Heute benutzen sehr viele Menschen solche Apps, weil fast jeder ein Smartphone hat. Außerdem sind viele Apps kostenlos und zeigen schnell, wie man schläft oder wie viel Sport man macht.

Man kann aber auch ohne App gesund bleiben. Zum Beispiel kann man spazieren gehen, gesund essen und genug schlafen. Das ist gut für den Körper und kostet kein Geld. Ich denke, das ist für alle besser.`,
          marks: [
            ['manchmal gut, aber manchmal sind sie auch schlecht', 'trap'],
            ['gucken jeden Tag auf ihre Uhr', 'trap'],
            ['weil fast jeder ein Smartphone hat', 'clue'],
            ['Man kann aber auch ohne App gesund bleiben', 'clue'],
            ['Das ist gut für den Körper und kostet kein Geld', 'trap'],
          ],
          why: {
            en: 'Only 95 words (far below the 150-word B2 goal). Repeats basic words (“gut / schlecht / viele”), stays at B1 sentence patterns, and gives only two thin lines for bullets 3 and 4.',
            ne: 'जम्मा ९५ शब्द मात्र छ (१५० को लक्ष्यभन्दा निकै कम)। साधारण शब्द बारम्बार दोहोरिएका छन् र बुँदा ३–४ अति नै छोटा र सतही छन्।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Nachricht (SCRAMBLED CARDS · ~100w · 40 Pts)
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
          'Sie engagieren sich seit einem Jahr ehrenamtlich im „Stadtteilzentrum Süd“ und leiten jeden Donnerstagnachmittag eine Smartphone-Sprechstunde für Seniorinnen und Senioren. Im kommenden Monat stehen jedoch Ihre Abschlussprüfungen an der Hochschule an, sodass Sie vier Wochen lang nicht kommen können. Schreiben Sie eine formelle E-Mail an den Koordinator, Herrn Keller. Achtung: Die vier Notizkarten sind absichtlich durcheinander – ordnen Sie sie sinnvoll an! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis für diese kurzfristige Pause.',
            en: 'Politely ask for understanding for this temporary break. (Out of order — place near the END!)',
            ne: 'यो छोटो बिदाको लागि शिष्टतापूर्वक समझदारी माग्नुहोस्। (क्रम उल्टो छ — इमेलको अन्त्यतिर राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag, wie die Sprechstunde trotzdem stattfinden kann.',
            en: 'Offer a concrete solution so the help session can still run. (Place 3rd, right after the reason!)',
            ne: 'सेवा नरोकिने गरी ठोस विकल्प प्रस्ताव गर्नुहोस्। (कारणपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie, warum Sie im kommenden Monat pausieren müssen.',
            en: 'Explain why you have to pause next month. (Place 2nd, right after the occasion!)',
            ne: 'अर्को महिना किन आउन नसक्ने हो कारण स्पष्ट पार्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer E-Mail und den genauen Zeitraum Ihrer Abwesenheit.',
            en: 'State why you are writing and the exact dates you will be away. (Place 1st after the greeting!)',
            ne: 'इमेल लेख्नुको विषय र अनुपस्थित हुने ठ्याक्कै मिति सुरुमै खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'Include all 4 scrambled note cards with concrete dates and a workable replacement plan. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (मिति, कारण, भरपर्दो विकल्प र समझदारी) समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reorder cards logically (Betreff → Anrede → Anlass/Zeitraum → Grund → Lösung → Verständnis → Grußformel) using polite Konjunktiv II.',
            ne: 'कार्डलाई तर्कसंगत क्रम (विषय → मिति → कारण → समाधान → समझदारी) मा मिलाएर शिष्ट Konjunktiv II चलाउनुहोस्।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Maintain formal “Sie / Ihnen / Ihr” throughout, put a comma + lowercase start after the greeting, and keep verbs accurate.',
            ne: 'पूरै इमेलमा शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछि अल्पविराम र सानो अक्षर नियम पालना गर्नुहोस्।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Use natural formal expressions (“pausieren”, “Vertretung übernehmen”, “Übergabe”, “um Ihr Verständnis bitten”).',
            ne: 'औपचारिक शब्दावली (“pausieren”, “Vertretung übernehmen”, “um Ihr Verständnis bitten”) प्रयोग गर्नुहोस्।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Vorübergehende Pause bei der Smartphone-Sprechstunde im Mai

Sehr geehrter Herr Keller,

ich schreibe Ihnen heute wegen meiner ehrenamtlichen Smartphone-Sprechstunde am Donnerstagnachmittag. Leider muss ich mein Engagement vom 2. bis zum 30. Mai für vier Wochen unterbrechen.

Der Grund dafür ist, dass im Mai meine schriftlichen und mündlichen Abschlussprüfungen an der Hochschule stattfinden. Um diese intensive Phase gesundheitlich und zeitlich gut zu bewältigen, muss ich meine Termine vorübergehend reduzieren.

Damit die Seniorinnen und Senioren nicht auf das Angebot verzichten müssen, würde ich vorschlagen, dass mein Kommilitone Jonas Weber mich in diesen vier Wochen vertritt. Er kennt das Zentrum bereits und wäre bereit, die Gruppe nach einer kurzen gemeinsamen Übergabe zuverlässig zu übernehmen.

Für diese kurzfristige Änderung bitte ich Sie herzlich um Ihr Verständnis. Ab dem 6. Juni bin ich wieder wie gewohnt für Sie da.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Vorübergehende Pause bei der Smartphone-Sprechstunde im Mai', 'clue'],
            ['ich schreibe Ihnen heute wegen meiner ehrenamtlichen Smartphone-Sprechstunde am Donnerstagnachmittag. Leider muss ich mein Engagement vom 2. bis zum 30. Mai für vier Wochen unterbrechen.', 'answer'],
            ['Der Grund dafür ist, dass im Mai meine schriftlichen und mündlichen Abschlussprüfungen an der Hochschule stattfinden.', 'answer'],
            ['würde ich vorschlagen, dass mein Kommilitone Jonas Weber mich in diesen vier Wochen vertritt', 'answer'],
            ['bitte ich Sie herzlich um Ihr Verständnis', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: '140 words. Cleanly reorders the 4 scrambled cards (4 → 3 → 2 → 1), includes exact dates, names a concrete stand-in with a handover plan, and uses crisp formal “Sie” + Konjunktiv II.',
            ne: '१४० शब्द। छरिएका ४ कार्डलाई सही क्रम (४ → ३ → २ → १) मा मिलाइएको छ, ठ्याक्कै मिति र सट्टामा आउने साथीको नामसहित भरपर्दो समाधान छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Herr Keller,

bitte haben Sie Verständnis für meine Pause. Vielleicht kann jemand anderes aus dem Zentrum im Mai die Gruppe machen. Ich habe im Moment leider sehr viel Stress wegen meiner Prüfungen. Deshalb kann ich nächsten Monat am Donnerstag nicht kommen. Im Juni komme ich dann wahrscheinlich wieder.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Keller', 'trap'],
            ['bitte haben Sie Verständnis für meine Pause', 'trap'],
            ['Vielleicht kann jemand anderes aus dem Zentrum', 'trap'],
            ['kann ich nächsten Monat am Donnerstag nicht kommen', 'clue'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 52 words (barely above the 50-word fail line!). Follows the scrambled card order blindly, uses informal “Hallo / Viele Grüße”, omits exact dates, and pushes the replacement work back onto Herr Keller (“vielleicht kann jemand anderes”).',
            ne: 'जम्मा ५२ शब्द (५० को शून्य-अंक सीमाको एकदम छेउमा!)। उल्टै क्रममा लेखिएको छ, “Hallo / Viele Grüße” अनौपचारिक छ, र ठोस विकल्प नदिई अर्कै कोही खोज्न भनिएको छ।',
          },
        },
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
      // SPRECHEN TEIL 1 · Vortrag halten (prepMin: 15, speakMin: 4 · 5 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vortrag halten',
        prepMin: 15,
        speakMin: 4,
        modeLabel: {
          en: '4-min structured talk',
          ne: '४-मिनेट प्रस्तुति',
        },
        directionsDe:
          'Halten Sie einen klar gegliederten Vortrag (ca. 4 Minuten) zum unten stehenden Thema. Gehen Sie auf alle vier Punkte ein und reagieren Sie danach auf Rückfragen Ihres Gesprächspartners sowie der Prüfenden. Für Teil 1 und Teil 2 haben Sie insgesamt 15 Minuten Vorbereitungszeit.',
        promptTitle: 'Thema: Mit Stress im Studium und Berufsalltag gesund umgehen',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie mehrere Möglichkeiten vor, wie man Stress im Studium oder Beruf vorbeugen und abbauen kann.',
            cue: 'Schlafhygiene · regelmäßiger Sport · Achtsamkeitskurse · psychologische Beratung',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (konkrete Umsetzung im Alltag, Aufwand, Wirkung).',
            cue: 'Fokus: feste Schlafhygiene & bildschirmfreie Abendroutine',
          },
          {
            head: '3. Vor- und Nachteile abwägen',
            prompt: 'Nennen Sie zentrale Stärken und Grenzen dieser Methode im Vergleich zu anderen Wegen.',
            cue: 'Einerseits (kostenlos, medizinisch belegt) … andererseits (Disziplin nötig, schwer bei Schichtdienst)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und antworten Sie mit einem konkreten Beispiel.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag! Was machst du denn konkret, wenn vor einer wichtigen Prüfung abends trotzdem das Gedankenkarussell startet?',
            en: 'Thanks for your interesting talk! What do you actually do when racing thoughts still hit at night right before a major exam?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद! ठूलो परीक्षाअघिको राति तनावले मनमा कुरा खेलिरह्यो भने तपाईं के गर्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin (Frau Lindner)',
            gender: 'female',
            de: 'Wie stark sollten Hochschulen und Arbeitgeber Ihrer Meinung nach selbst Verantwortung für die Stressprävention übernehmen?',
            en: 'How much responsibility should universities and employers take themselves for preventing stress, in your view?',
            ne: 'तपाईंको विचारमा तनाव रोकथामका लागि युनिभर्सिटी र अफिसले कति जिम्मेवारी लिनुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Guten Tag! In meinem Vortrag beschäftige ich mich heute mit der Frage, wie man im Studium und Berufsalltag gesund mit Stress umgehen kann. Da Leistungsdruck und ständige Erreichbarkeit bei vielen zu Erschöpfung führen, stehen heute ganz unterschiedliche Wege offen: Manche setzen auf Ausdauersport oder Yoga, andere besuchen Achtsamkeitskurse, nutzen Beratungsstellen am Campus oder bauen bewusste Schlaf- und Erholungsroutinen in ihren Tag ein.',
            marks: [
              ['In meinem Vortrag beschäftige ich mich heute mit der Frage', 'clue'],
              ['Ausdauersport oder Yoga, andere besuchen Achtsamkeitskurse, nutzen Beratungsstellen am Campus oder bauen bewusste Schlaf- und Erholungsroutinen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Eine Möglichkeit möchte ich heute besonders genau darstellen: die konsequente Schlafhygiene mit einer bildschirmfreien Abendstunde. Praktisch bedeutet das, jeden Tag zu einer ähnlichen Zeit ins Bett zu gehen, eine Stunde vorher keine Arbeitsmails oder Nachrichten mehr zu lesen und stattdessen kurz spazieren zu gehen oder ein Buch in die Hand zu nehmen. Aus der Schlafforschung wissen wir, dass tiefer Schlaf Stresshormone zuverlässig abbaut und das Gedächtnis schützt.',
            marks: [
              ['Eine Möglichkeit möchte ich heute besonders genau darstellen', 'clue'],
              ['jeden Tag zu einer ähnlichen Zeit ins Bett zu gehen, eine Stunde vorher keine Arbeitsmails oder Nachrichten mehr zu lesen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Methode. Der größte Vorteil liegt auf der Hand: Sie kostet keinen Cent, braucht keine spezielle Ausrüstung und wirkt sich sowohl körperlich als auch seelisch sofort positiv aus. Auf der anderen Seite verlangt sie viel Selbstdisziplin, und für Menschen im Schichtdienst oder in heißen Prüfungsphasen ist ein starrer Rhythmus nur schwer durchzuhalten. Zusammenfassend ist guter Schlaf aus meiner Sicht das wichtigste Fundament gegen Stress, das sich ideal mit Bewegung kombinieren lässt. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Rückfragen!',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Methode', 'clue'],
              ['kostet keinen Cent, braucht keine spezielle Ausrüstung', 'answer'],
              ['Auf der anderen Seite verlangt sie viel Selbstdisziplin', 'answer'],
              ['ich freue mich jetzt auf Ihre Rückfragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag! Was machst du denn konkret, wenn vor einer wichtigen Prüfung abends trotzdem das Gedankenkarussell startet?',
            marks: [
              ['wenn vor einer wichtigen Prüfung abends trotzdem das Gedankenkarussell startet', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das kenne ich sehr gut! Mir hilft dann ein einfacher Zettel neben dem Bett: Ich schreibe in drei Minuten alle offenen Aufgaben für den nächsten Morgen auf, klappe den Block zu und lege das Handy ins andere Zimmer. Sobald die Punkte auf Papier stehen, muss mein Kopf sie nicht mehr die ganze Nacht festhalten.',
            marks: [
              ['Das kenne ich sehr gut!', 'clue'],
              ['schreibe in drei Minuten alle offenen Aufgaben für den nächsten Morgen auf', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak freely from short keyword notes — reading full sentences costs heavy Delivery points. Clearly signpost each transition (“Eine Möglichkeit möchte ich besonders genau darstellen …”, “Auf der anderen Seite …”) and give one concrete personal example in Q&A.',
          ne: 'तयारी पानाबाट पूरै वाक्य पढ्दा अंक काटिन्छ; मुख्य शब्द मात्र हेरेर बोल्नुहोस्। हरेक खण्ड परिवर्तन स्पष्ट जनाउनुहोस् र प्रश्नोत्तरमा एउटा ठोस व्यक्तिगत उदाहरण दिनुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (Pro & Kontra · prepMin: 15, speakMin: 5 · 6 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Diskussion (Pro & Kontra)',
        prepMin: 15,
        speakMin: 5,
        modeLabel: {
          en: 'Pro/Contra pair debate',
          ne: 'पक्ष–विपक्ष बहस',
        },
        directionsDe:
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Begründen Sie Ihren Standpunkt klar, gehen Sie aktiv auf die Argumente Ihres Gegenübers ein und finden Sie am Ende eine gemeinsame Lösung oder einen realistischen Kompromiss.',
        promptTitle: 'Streitfrage: Sollten Krankenkassen niedrigere Beiträge verlangen, wenn Versicherte regelmäßig Sport treiben und Vorsorgeuntersuchungen wahrnehmen?',
        cards: [
          {
            head: '1. Standpunkt klären',
            prompt: 'Positionieren Sie sich gleich am Anfang klar für oder gegen gesundheitsabhängige Beitragsrabatte.',
            cue: 'Meiner Ansicht nach … / Ich stehe Rabatten kritisch gegenüber …',
          },
          {
            head: '2. Prävention & Kosten (Pro)',
            prompt: 'Anreiz für mehr Bewegung und Früherkennung · Entlastung des Gesundheitssystems im demografischen Wandel.',
            cue: 'Motivation und Kostensenkung abwägen',
          },
          {
            head: '3. Solidarität & Datenschutz (Kontra)',
            prompt: 'Benachteiligung chronisch Kranker oder Schichtarbeitender · Risiko sensibler Fitnessdaten bei Versicherungen.',
            cue: 'Solidarprinzip und Privatsphäre verteidigen',
          },
          {
            head: '4. Kompromiss aushandeln',
            prompt: 'Verbinden Sie beide Perspektiven in einem fairen Modell für Vorsorge ohne soziale Härten.',
            cue: 'Könnten wir uns darauf einigen, dass …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Aber schau dir doch die explodierenden Gesundheitskosten durch unsere alternde Gesellschaft an! Wenn jemand regelmäßig zur Vorsorge geht und Sport macht, spart er der Gemeinschaft Geld – warum sollte das nicht belohnt werden?',
            en: 'Look at healthcare costs exploding as society ages! If someone goes to checkups and exercises regularly, they save the system money — why shouldn’t that be rewarded?',
            ne: 'समाज वृद्ध हुँदै जाँदा स्वास्थ्य खर्च आकासिएको छ नि! नियमित जाँच र व्यायाम गरेर समाजको पैसा बचाउनेलाई किन छुट नदिने?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Man könnte chronisch Kranke doch einfach von strengen Sportzielen ausnehmen. Dann bliebe der Anreiz für gesunde Menschen erhalten, ohne jemanden ungerecht zu bestrafen, oder?',
            en: 'We could simply exempt people with chronic conditions from strict fitness goals. That keeps the incentive for healthy people without punishing anyone unfairly, right?',
            ne: 'दीर्घरोगीहरूलाई कडा खेलकुद लक्ष्यबाट छुट दिन त सकिन्छ नि। त्यसो गर्दा अरूलाई प्रेरणा पनि मिल्छ र अन्याय पनि हुँदैन, होइन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Wollen wir gleich starten? Ich stehe gestaffelten Krankenkassenbeiträgen nach Sport und Vorsorge ehrlich gesagt sehr skeptisch gegenüber. Unser Gesundheitssystem beruht auf dem Solidarprinzip: Alle zahlen nach ihrem Einkommen ein, nicht nach ihrem privaten Lebensstil.',
            marks: [
              ['Ich stehe gestaffelten Krankenkassenbeiträgen nach Sport und Vorsorge ehrlich gesagt sehr skeptisch gegenüber', 'answer'],
              ['beruht auf dem Solidarprinzip', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Das Solidarprinzip ist mir auch wichtig, aber angesichts des demografischen Wandels steigen die Kosten rasant. Wenn finanzielle Rabatte mehr Menschen dazu bringen, Früherkennung wahrzunehmen und sich täglich zu bewegen, profitieren am Ende doch alle Beitragszahler davon.',
            marks: [
              ['Das Solidarprinzip ist mir auch wichtig, aber', 'clue'],
              ['profitieren am Ende doch alle Beitragszahler davon', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen echten Engpass an – mehr Prävention brauchen wir zweifellos. Allerdings vergisst man dabei leicht, wie ungleich die Lebensbedingungen sind: Eine alleinerziehende Pflegekraft im Schichtdienst hat kaum Zeit fürs Fitnessstudio, während ein gut bezahlter Büroangestellter leicht Rabatte sammelt. Zudem müssten Versicherte dafür sehr sensible Gesundheits- und Bewegungsdaten an ihre Kasse weitergeben.',
            marks: [
              ['Da sprichst du einen echten Engpass an', 'clue'],
              ['wie ungleich die Lebensbedingungen sind', 'answer'],
              ['sehr sensible Gesundheits- und Bewegungsdaten an ihre Kasse weitergeben', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Der Datenschutzpunkt überzeugt mich wirklich, das wäre heikel. Aber was wäre, wenn man chronisch Kranke ausnimmt und keine Daten von Fitnesstrackern verlangt, sondern bloß den Nachweis über normale Vorsorgeuntersuchungen?',
            marks: [
              ['Der Datenschutzpunkt überzeugt mich wirklich', 'clue'],
              ['bloß den Nachweis über normale Vorsorgeuntersuchungen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das geht schon in eine viel bessere Richtung! Wie wäre folgender Kompromiss: Der Grundbeitrag bleibt für alle solidarisch gleich, sodass niemand für Krankheit oder wenig Freizeit bestraft wird. Stattdessen bezuschussen die Kassen Sportvereine, Rückenschulen und Vorsorgechecks unbürokratisch direkt – ohne App-Überwachung und ohne höhere Beiträge für andere.',
            marks: [
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['Der Grundbeitrag bleibt für alle solidarisch gleich', 'answer'],
              ['bezuschussen die Kassen Sportvereine, Rückenschulen und Vorsorgechecks unbürokratisch direkt', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Einverstanden! So fördern wir echte Vorsorge, schützen sensible Daten und gefährden das Solidarprinzip nicht. Dann halten wir genau diese Lösung als gemeinsames Ergebnis fest.',
            marks: [
              ['Einverstanden!', 'clue'],
              ['halten wir genau diese Lösung als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'React directly to your partner’s last argument before making your next point (“Da sprichst du einen echten Engpass an … Allerdings …”). Never turn Teil 2 into two separate speeches, and steer clearly toward a shared compromise in the final minute.',
          ne: 'अर्को तर्क राख्नुअघि सधैँ साथीको अन्तिम बुँदा समातेर प्रतिक्रिया दिनुहोस् (“Da sprichst du einen echten Engpass an … Allerdings …”)। भाग २ मा एक्लाएक्लै भाषण नगर्नुहोस् र अन्तिम मिनेटमा स्पष्ट साझा सम्झौतामा पुग्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B2_03
