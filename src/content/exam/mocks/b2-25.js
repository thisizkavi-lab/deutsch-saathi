// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 25
// Theme: Kunst, Architektur & Öffentlicher Raum (Street-Art vs. Sachbeschädigung, Umnutzung alter Industrieanlagen, Denkmalschutz vs. Klimasanierung, Städtische Musikschulen, Atelierhaus-Ordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_25 = {
  id: 'b2-25',
  level: 'b2',
  title: 'Übungssatz 25 · Kunst, Architektur & Öffentlicher Raum',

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
            prompt: 'Der neue Skulpturenpfad im Stadtpark ist nur an den Wochenenden zugänglich.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wie erfahren Besucherinnen und Besucher mehr über die einzelnen Skulpturen?',
            options: [
              { key: 'a', label: 'a', text: 'Durch gedruckte Kataloge an der Parkkasse.' },
              { key: 'b', label: 'b', text: 'Über kleine Informationstafeln mit kostenlosen Hörbeiträgen.' },
              { key: 'c', label: 'c', text: 'Nur im Rahmen wöchentlicher Führungen des Kulturamts.' },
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
                speaker: 'Tarek',
                gender: 'male',
                de: 'Sag mal, Miriam, warst du schon an der neuen legalen Sprühwand drüben am alten Güterbahnhof? Im Nachbarschaftsforum haben sich ein paar Anwohner ziemlich laut über den Farbgeruch beklagt.',
                marks: [
                  ['ein paar Anwohner ziemlich laut über den Farbgeruch beklagt', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ja, ich laufe da jeden Morgen mit dem Hund vorbei. Ehrlich gesagt halte ich diese freigegebene Mauer trotzdem für eine ausgesprochen sinnvolle Sache. Seit die Stadt die achtzig Meter lange Betonwand offiziell geöffnet hat, werden die frisch gestrichenen Hauswände in unserer Straße kaum noch heimlich beschmiert.',
                marks: [
                  ['halte ich diese freigegebene Mauer trotzdem für eine ausgesprochen sinnvolle Sache', 'answer'],
                  ['werden die frisch gestrichenen Hauswände in unserer Straße kaum noch heimlich beschmiert', 'clue'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Stimmt, für die Hausbesitzer ist das eine echte Entlastung. Und super ist auch, dass das Kulturamt keine Gebühr verlangt und schon Jugendliche ab vierzehn Jahren mitmalen dürfen. Mich stört allerdings eines gewaltig: Wenn jemand drei Tage an einem aufwendigen Porträt arbeitet, wird das Werk oft schon am nächsten Wochenende von anderen wieder komplett übermalt.',
                marks: [
                  ['dass das Kulturamt keine Gebühr verlangt', 'trap'],
                  ['schon Jugendliche ab vierzehn Jahren mitmalen dürfen', 'trap'],
                  ['wird das Werk oft schon am nächsten Wochenende von anderen wieder komplett übermalt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam hält die neue legale Street-Art-Wand am Güterbahnhof grundsätzlich für eine gute Lösung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Fremdmeinung-vs.-Eigene-Haltung',
                  en: 'Others’ complaint vs. own view',
                  ne: 'अरूको गुनासो र आफ्नै धारणा छुट्याउने',
                },
                evidence: 'Ehrlich gesagt halte ich diese freigegebene Mauer trotzdem für eine ausgesprochen sinnvolle Sache.',
                explain: {
                  en: 'Only a few neighbors complained about paint fumes; Miriam herself welcomes the wall because illegal tagging on local house fronts dropped.',
                  ne: 'रङको गन्धबारे केही छिमेकीले मात्र गुनासो गरेका हुन्; Miriam आफैँले यो भित्ताले घरका भित्ता फोहोर हुनबाट जोगाएको भन्दै राम्रो मान्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was bemängelt Tarek an der aktuellen Nutzung der Sprühwand?',
                options: [
                  { key: 'a', label: 'a', text: 'Jugendliche unter achtzehn Jahren dürfen dort nicht malen.' },
                  { key: 'b', label: 'b', text: 'Aufwendige Wandbilder bleiben oft nur sehr kurze Zeit sichtbar.' },
                  { key: 'c', label: 'c', text: 'Das Kulturamt erhebt eine hohe Nutzungsgebühr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out points trap',
                  ne: 'अस्वीकार गरिएका बुँदाको जाल',
                },
                evidence: 'Wenn jemand drei Tage an einem aufwendigen Porträt arbeitet, wird das Werk oft schon am nächsten Wochenende von anderen wieder komplett übermalt.',
                explain: {
                  en: 'Tarek praises that the wall is free and open from age fourteen, ruling out a and c. His complaint is that detailed portraits get painted over within days.',
                  ne: 'नि:शुल्क भएको र १४ वर्षदेखि नै चलाउन पाइने कुरा Tarek ले तारिफ गर्छन्। उनको गुनासो मिहिनेत गरेर बनाएको चित्र अर्को हप्ता नै अरूले छोपिदिने समस्याप्रति हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Kramer',
                gender: 'female',
                de: 'Guten Tag! Ich möchte nach vielen Jahren endlich Klarinette lernen. Auf einem älteren Aushang habe ich gelesen, dass Ihre städtische Musikschule für Erwachsene ausschließlich teuren Einzelunterricht anbietet. Stimmt das noch?',
                marks: [
                  ['für Erwachsene ausschließlich teuren Einzelunterricht anbietet', 'trap'],
                ],
              },
              {
                speaker: 'Herr Lindner',
                gender: 'male',
                de: 'Da haben Sie tatsächlich noch unseren alten Flyer erwischt, Frau Kramer. Bis vor zwei Jahren war das zwar die Regel, aber seit diesem Herbst bieten wir speziell für erwachsene Anfängerinnen und Anfänger auch kleine Dreiergruppen für Holzblasinstrumente und Gitarre an – das ist deutlich günstiger und motiviert enorm.',
                marks: [
                  ['Bis vor zwei Jahren war das zwar die Regel', 'trap'],
                  ['seit diesem Herbst bieten wir speziell für erwachsene Anfängerinnen und Anfänger auch kleine Dreiergruppen für Holzblasinstrumente und Gitarre an', 'answer'],
                ],
              },
              {
                speaker: 'Frau Kramer',
                gender: 'female',
                de: 'Das klingt großartig! Sollte ich mir vor dem Kursbeginn direkt eine gebrauchte Klarinette im Musikgeschäft kaufen, und kann ich bald im Stadtorchester mitspielen?',
                marks: [
                  ['eine gebrauchte Klarinette im Musikgeschäft kaufen', 'trap'],
                  ['im Stadtorchester mitspielen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Lindner',
                gender: 'male',
                de: 'Für das Stadtorchester brauchen Sie mindestens zwei Jahre Spielpraxis, und vom sofortigen Kauf rate ich eher ab, falls Sie später doch das Instrument wechseln möchten. Am vernünftigsten ist es, für das erste halbe Jahr eines unserer gewarteten Leihinstrumente zu mieten – das kostet gerade einmal zwölf Euro im Monat.',
                marks: [
                  ['Für das Stadtorchester brauchen Sie mindestens zwei Jahre Spielpraxis', 'trap'],
                  ['vom sofortigen Kauf rate ich eher ab', 'trap'],
                  ['Am vernünftigsten ist es, für das erste halbe Jahr eines unserer gewarteten Leihinstrumente zu mieten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'An der städtischen Musikschule können Erwachsene weiterhin nur Einzelunterricht besuchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Alte-Regel-vs.-Neu-Falle',
                  en: 'Outdated-flyer vs. current rule trap',
                  ne: 'पुरानो नियम र नयाँ व्यवस्था बीचको जाल',
                },
                evidence: 'seit diesem Herbst bieten wir speziell für erwachsene Anfängerinnen und Anfänger auch kleine Dreiergruppen für Holzblasinstrumente und Gitarre an',
                explain: {
                  en: 'One-on-one lessons only was the old rule from two years ago. Since this autumn, the music school also runs small groups of three for adult beginners.',
                  ne: 'एक्लै पढ्नुपर्ने नियम दुई वर्षअघिको मात्र थियो। यो शरददेखि वयस्क सिकारुका लागि तीन जनाको सानो समूह कक्षा पनि सुरु भएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt Herr Lindner Frau Kramer für den Einstieg?',
                options: [
                  { key: 'a', label: 'a', text: 'Zunächst sechs Monate lang ein Instrument von der Schule auszuleihen.' },
                  { key: 'b', label: 'b', text: 'Sofort ein günstiges gebrauchtes Instrument im Fachhandel zu kaufen.' },
                  { key: 'c', label: 'c', text: 'Gleich von Anfang an den Proben des Stadtorchesters beizutreten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgeratene-Optionen-Falle',
                  en: 'Advised-against options trap',
                  ne: 'नगर्न भनिएका विकल्पको जाल',
                },
                evidence: 'Am vernünftigsten ist es, für das erste halbe Jahr eines unserer gewarteten Leihinstrumente zu mieten',
                explain: {
                  en: 'He advises against buying immediately and says the city orchestra requires two years of experience, recommending renting a school instrument for the first six months.',
                  ne: 'तुरुन्तै किन्नु ठीक नहुने र अर्केस्ट्राका लागि दुई वर्षको अभ्यास चाहिने भन्दै उनले पहिलो छ महिना स्कुलकै बाजा भाडामा लिन सुझाउँछन्।',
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
                de: 'Fast dreißig Jahre lang stand die historische Spinnereifabrik am Kanal leer. Nun öffnet das denkmalgeschützte Ziegelgebäude unter dem Namen „Kulturwerk Nord“ wieder seine Tore. Unser Reporter Fabian Berg hat die Baustelle bis zur Eröffnung begleitet.',
                marks: [
                  ['historische Spinnereifabrik am Kanal', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Das Ergebnis kann sich wirklich sehen lassen: Im riesigen Hauptgebäude teilen sich künftig eine Druckwerkstatt, eine offene Holzwerkstatt und schallisolierte öffentliche Proberäume für junge Bands die ehemaligen Websäle. Die direkten Nachbarn standen von Anfang an geschlossen hinter dem Projekt, und die riesigen Dachfenster nach Norden schenken den Ateliers ideales Tageslicht.',
                marks: [
                  ['teilen sich künftig eine Druckwerkstatt, eine offene Holzwerkstatt und schallisolierte öffentliche Proberäume für junge Bands die ehemaligen Websäle', 'answer'],
                  ['Die direkten Nachbarn standen von Anfang an geschlossen hinter dem Projekt', 'trap'],
                  ['die riesigen Dachfenster nach Norden schenken den Ateliers ideales Tageslicht', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Doch ganz reibungslos verlief der Umbau nicht. Die mit Abstand größte und teuerste Überraschung tauchte erst auf, als die Bauleute den alten Betonboden öffneten: Jahrzehntelang waren dort chemische Färbemittel ins Erdreich gesickert, sodass der gesamte Hallenboden aufwendig gereinigt und abgedichtet werden musste.',
                marks: [
                  ['Die mit Abstand größte und teuerste Überraschung', 'clue'],
                  ['waren dort chemische Färbemittel ins Erdreich gesickert, sodass der gesamte Hallenboden aufwendig gereinigt und abgedichtet werden musste', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'In der umgebauten Spinnereifabrik stehen künftig neben Werkstätten auch Proberäume für Musikgruppen zur Verfügung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Inhalts-Genauigkeit',
                  en: 'Direct facility match',
                  ne: 'सुविधाको सही पहिचान',
                },
                evidence: 'teilen sich künftig eine Druckwerkstatt, eine offene Holzwerkstatt und schallisolierte öffentliche Proberäume für junge Bands die ehemaligen Websäle.',
                explain: {
                  en: 'The main building houses print and wood workshops alongside soundproof public rehearsal rooms for young bands.',
                  ne: 'मुख्य भवनमा प्रिन्ट र काठका कार्यशालासँगै युवा ब्यान्डहरूका लागि साउन्डप्रुफ अभ्यास कोठाहरू पनि छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welches unerwartete Problem erschwerte den Umbau der alten Fabrik am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Anhaltende Proteste der Anwohnerinnen und Anwohner im Viertel.' },
                  { key: 'b', label: 'b', text: 'Zu dunkle Räume wegen der kleinen historischen Fenster.' },
                  { key: 'c', label: 'c', text: 'Aufwendige Beseitigung alter Chemierückstände im Boden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Jahrzehntelang waren dort chemische Färbemittel ins Erdreich gesickert, sodass der gesamte Hallenboden aufwendig gereinigt und abgedichtet werden musste.',
                explain: {
                  en: 'Neighbors backed the project and skylights gave ideal daylight (ruling out a and b). The huge surprise was cleaning chemical dye residue from the hall floor.',
                  ne: 'छिमेकीको समर्थन थियो र छतको झ्यालबाट राम्रो उज्यालो आउँथ्यो। मुख्य समस्या भुइँमुनि रङका पुराना रसायन सफा गर्नुपरेको थियो।',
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
                de: 'Hey Lakshmi, bist du mit deinem Entwurf für den Architekturwettbewerb am Marktplatz schon weitergekommen? Ich habe gehört, du willst die komplette Fläche mit hellem Naturstein pflastern lassen, damit es wie ein klassischer italienischer Platz aussieht.',
                marks: [
                  ['die komplette Fläche mit hellem Naturstein pflastern lassen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Oh nein, genau das will ich unbedingt vermeiden, Moritz! Eine komplett versiegelte Steinfläche heizt sich im Juli auf über vierzig Grad auf. In meinem Konzept bleibe ich bei wasserdurchlässigen Kieswegen, schattigen Platanen und kleinen Regenwasserbecken, an denen sich Kinder abkühlen können. Übrigens, reichst du deinen Entwurf überhaupt noch ein?',
                marks: [
                  ['Oh nein, genau das will ich unbedingt vermeiden', 'answer'],
                  ['bleibe ich bei wasserdurchlässigen Kieswegen, schattigen Platanen und kleinen Regenwasserbecken', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Ja, zum Glück doch noch! Letzte Woche hätte ich allerdings beinahe hingeschmissen. Nicht wegen der Technik – mein Backup hat alle dreidimensionalen Zeichnungen gerettet, und Zweierteams lässt die Jury ausdrücklich zu. Aber die vorgegebene Kostenobergrenze kam mir anfangs viel zu knapp vor, bis mir unsere Tutorin gezeigt hat, wie wir mit recyceltem Beton sparen können.',
                marks: [
                  ['mein Backup hat alle dreidimensionalen Zeichnungen gerettet', 'trap'],
                  ['Zweierteams lässt die Jury ausdrücklich zu', 'trap'],
                  ['die vorgegebene Kostenobergrenze kam mir anfangs viel zu knapp vor', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'In ihrem Wettbewerbsentwurf plant Lakshmi, den gesamten Marktplatz vollständig mit Naturstein zu pflastern.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht-Widerlegung-Falle',
                  en: 'Corrected-rumor trap',
                  ne: 'अफवाह खण्डनको जाल',
                },
                evidence: 'Oh nein, genau das will ich unbedingt vermeiden, Moritz! ... In meinem Konzept bleibe ich bei wasserdurchlässigen Kieswegen, schattigen Platanen und kleinen Regenwasserbecken',
                explain: {
                  en: 'Moritz repeats a rumor about paving the whole square in stone, which Lakshmi firmly rejects in favor of permeable gravel paths, shade trees, and water basins.',
                  ne: 'Moritz ले सुनेको हल्लालाई लक्ष्मीले सिधै काट्छिन् — पूरै ढुङ्गा छाप्नुको सट्टा उनी पानी सोस्ने बाटो, छायाँ दिने रूख र पानीका ससाना पोखरी बनाउने योजनामा छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum wollte Moritz seine Teilnahme am Wettbewerb fast absagen?',
                options: [
                  { key: 'a', label: 'a', text: 'Seine dreidimensionalen Zeichnungen waren unwiederbringlich gelöscht.' },
                  { key: 'b', label: 'b', text: 'Das festgelegte Baubudget erschien ihm zunächst zu niedrig.' },
                  { key: 'c', label: 'c', text: 'Die Wettbewerbsregeln verbieten die Zusammenarbeit in Zweierteams.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Ruled-out causes trap',
                  ne: 'अस्वीकार गरिएका कारणको जाल',
                },
                evidence: 'Aber die vorgegebene Kostenobergrenze kam mir anfangs viel zu knapp vor',
                explain: {
                  en: 'Backups saved his 3D drawings and two-person teams are permitted. He almost quit because the budget cap looked far too tight at first.',
                  ne: 'ब्याकअपले फाइल बचायो र दुई जनाको टिम पनि मान्य छ। तोकिएको बजेट सीमा सुरुमा साह्रै थोरै लागेकाले उनले छोड्न आँटेका थिए।',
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
                de: 'Zum Schluss ein Veranstaltungstipp für Kunst- und Architekturfans: Am kommenden Samstag lädt das Hafenviertel wieder zur „Nacht der offenen Ateliers“ ein. Organisatorin Klara Sommer verrät, was Besucherinnen und Besucher beachten sollten.',
                marks: [
                  ['Nacht der offenen Ateliers', 'clue'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Viele Leute fragen an der Hotline, ob sie vorab online Tickets für die fünfunddreißig offenen Werkstätten buchen müssen. Das ist gar nicht nötig: Sie spazieren am Samstag zwischen siebzehn und dreiundzwanzig Uhr einfach spontan und kostenlos herein. Nur für unseren kleinen Keramik-Schnupperkurs am späten Abend bitten wir wegen der begrenzten Arbeitsplätze um eine Anmeldung.',
                marks: [
                  ['ob sie vorab online Tickets für die fünfunddreißig offenen Werkstätten buchen müssen', 'trap'],
                  ['Sie spazieren am Samstag zwischen siebzehn und dreiundzwanzig Uhr einfach spontan und kostenlos herein', 'answer'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Eine richtige Premiere haben wir dieses Jahr auch im Programm: Während die Öffnungszeiten wie gewohnt beim Samstagabend bleiben und wir auf eine öffentliche Versteigerung verzichten, öffnen erstmals fünf junge Architekturbüros ihre Bürotüren und zeigen Holzmodelle geplanter Stadtplätze zum Anfassen und Diskutieren.',
                marks: [
                  ['Öffnungszeiten wie gewohnt beim Samstagabend bleiben', 'trap'],
                  ['auf eine öffentliche Versteigerung verzichten', 'trap'],
                  ['öffnen erstmals fünf junge Architekturbüros ihre Bürotüren und zeigen Holzmodelle geplanter Stadtplätze', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Wer die offenen Ateliers im Hafenviertel besichtigen möchte, muss vorher online eine Eintrittskarte buchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausnahme-vs.-Regel-Falle',
                  en: 'Exception vs. general rule trap',
                  ne: 'अपवाद र सामान्य नियम बीचको जाल',
                },
                evidence: 'Das ist gar nicht nötig: Sie spazieren am Samstag zwischen siebzehn und dreiundzwanzig Uhr einfach spontan und kostenlos herein.',
                explain: {
                  en: 'No advance ticket is needed for the 35 open studios — you can walk in free. Registration applies only to one small evening pottery workshop.',
                  ne: '३५ वटा स्टुडियो हेर्न अनलाइन टिकट चाहिँदैन, सिधै नि:शुल्क छिर्न पाइन्छ। नाम दर्ता त रातिको सानो माटोको काम गर्ने कोर्सका लागि मात्र हो।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was ist in diesem Jahr neu bei der „Nacht der offenen Ateliers“?',
                options: [
                  { key: 'a', label: 'a', text: 'Erstmals stellen auch Architekturbüros Modelle künftiger Bauprojekte vor.' },
                  { key: 'b', label: 'b', text: 'Die Veranstaltung beginnt bereits am Freitagnachmittag.' },
                  { key: 'c', label: 'c', text: 'Am Ende des Abends werden sämtliche Kunstwerke öffentlich versteigert.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Neuerungen-Falle',
                  en: 'Ruled-out changes trap',
                  ne: 'नकारिएका परिवर्तनको जाल',
                },
                evidence: 'öffnen erstmals fünf junge Architekturbüros ihre Bürotüren und zeigen Holzmodelle geplanter Stadtplätze zum Anfassen und Diskutieren.',
                explain: {
                  en: 'Hours stay Saturday evening only and there is no auction. The premiere is five young architecture studios displaying wooden models of planned public squares.',
                  ne: 'समय शनिबार साँझ नै छ र लिलामी पनि हुँदैन। यसपालिको नयाँ कुरा पाँचवटा युवा आर्किटेक्चर अफिसले भावी सहरका मोडल देखाउने कार्यक्रम हो।',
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
          'Sie hören im Radio ein Interview mit der Architektin Bettina Kranz über Denkmalschutz und klimagerechte Sanierung alter Gebäude. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange berät Bettina Kranz bereits Städte beim Umgang mit historischen Gebäuden?',
          options: [
            { key: 'a', label: 'a', text: 'Seit etwa fünf Jahren.' },
            { key: 'b', label: 'b', text: 'Seit mehr als fünfzehn Jahren.' },
            { key: 'c', label: 'c', text: 'Seit fast dreißig Jahren.' },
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
                de: 'Herzlich willkommen bei „Stadt und Baukultur“. Mein Gast ist heute die Architektin Bettina Kranz, die seit mehr als fünfzehn Jahren Gemeinden beim behutsamen Umbau historischer Häuser berät. Frau Kranz, wenn über Denkmalschutz und Klimaschutz diskutiert wird, fliegen oft die Fetzen. Was stört Sie an dieser Debatte am meisten?',
                marks: [
                  ['seit mehr als fünfzehn Jahren', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Kranz',
                gender: 'female',
                de: 'Mich ärgert keineswegs, dass es zu wenig Förderprogramme gäbe oder junge Kolleginnen sich nicht für alte Fassaden interessierten – beides hat sich sogar verbessert. Was mich wirklich frustriert, ist die ständige Behauptung, Denkmalschutz und Klimaschutz seien unversöhnliche Gegner. In Wahrheit ziehen beide an demselben Strang, wenn man kreativ plant.',
                marks: [
                  ['dass es zu wenig Förderprogramme gäbe oder junge Kolleginnen sich nicht für alte Fassaden interessierten', 'trap'],
                  ['die ständige Behauptung, Denkmalschutz und Klimaschutz seien unversöhnliche Gegner', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Konkret gefragt: Viele Eigentümer möchten ihr zweihundert Jahre altes Fachwerkhaus einfach von außen dick einpacken, um Heizkosten zu sparen. Warum raten Sie fast immer davon ab?',
                marks: [
                  ['von außen dick einpacken', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Kranz',
                gender: 'female',
                de: 'Nicht etwa, weil es für kleine Häuser pauschal verboten wäre oder nicht gegen Kälte helfen würde. Aber eine dicke Kunststoffschicht von außen zerstört nicht nur die historischen Proportionen ganzer Straßenzüge, sondern verhindert auch, dass alte Holzbalken und Ziegelwände wieder trocknen. Eingeschlossene Feuchtigkeit richtet dann binnen weniger Jahre gewaltige Bauschäden an.',
                marks: [
                  ['Nicht etwa, weil es für kleine Häuser pauschal verboten wäre', 'trap'],
                  ['zerstört nicht nur die historischen Proportionen ganzer Straßenzüge, sondern verhindert auch, dass alte Holzbalken und Ziegelwände wieder trocknen', 'answer'],
                  ['Eingeschlossene Feuchtigkeit richtet dann binnen weniger Jahre gewaltige Bauschäden an', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ein zweiter Streitpunkt sind undichte Holzfenster. Muss man die historischen Rahmen heute wirklich herausreißen und durch dreifach verglaste Kunststofffenster ersetzen?',
                marks: [
                  ['durch dreifach verglaste Kunststofffenster ersetzen', 'trap'],
                ],
              },
              {
                speaker: 'Bettina Kranz',
                gender: 'female',
                de: 'Auf keinen Fall, das wäre oft sogar die teuerste und kurzlebigste Lösung, und einfache Klebefolien bringen im Winter praktisch gar nichts. Handwerker können gut erhaltene Holzrahmen wunderbar reparieren, neue Dichtungen einfräsen und dünnes Isolierglas oder ein zweites schlankes Innenfenster einbauen. Damit erreichen wir fast Neubauwerte, und das Fenster hält weitere achtzig Jahre.',
                marks: [
                  ['einfache Klebefolien bringen im Winter praktisch gar nichts', 'trap'],
                  ['gut erhaltene Holzrahmen wunderbar reparieren, neue Dichtungen einfräsen und dünnes Isolierglas oder ein zweites schlankes Innenfenster einbauen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wie stehen Sie zu Solaranlagen auf roten Altstadtdächern? Manche Denkmalschützer laufen da sofort Sturm.',
                marks: [
                  ['Solaranlagen auf roten Altstadtdächern', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Kranz',
                gender: 'female',
                de: 'Ein pauschales Verbot halte ich längst für überholt, und Solarkraft nur auf Neubauten am Stadtrand zu verschieben reicht schlicht nicht aus. Mittlerweile gibt es matte, ziegelrote Solarmodule, die sich so harmonisch in die Dachfläche einfügen, dass man sie von der Straße aus kaum noch bemerkt. Wo die Optik respektiert wird, sollte jedes alte Dach Strom erzeugen dürfen.',
                marks: [
                  ['Ein pauschales Verbot halte ich längst für überholt', 'trap'],
                  ['nur auf Neubauten am Stadtrand zu verschieben reicht schlicht nicht aus', 'trap'],
                  ['matte, ziegelrote Solarmodule, die sich so harmonisch in die Dachfläche einfügen, dass man sie von der Straße aus kaum noch bemerkt', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Trotzdem rechnen manche Investoren vor, dass ein moderner Neubau am Ende weniger Heizenergie verbraucht als ein sanierter Altbau. Warum verteidigen Sie alte Häuser auch aus Klimasicht so entschieden?',
                marks: [
                  ['ein moderner Neubau am Ende weniger Heizenergie verbraucht', 'trap'],
                ],
              },
              {
                speaker: 'Bettina Kranz',
                gender: 'female',
                de: 'Weil solche Rechnungen einen riesigen Posten unterschlagen! Ein unsanierter Altbau verbraucht natürlich mehr Heizwärme, und beim Abriss landet leider noch immer ein großer Teil des Bauschutts auf Deponien statt im Recycling. Doch in jedem bestehenden Haus steckt bereits die gewaltige Energiemenge seiner früheren Herstellung. Wer ein tragfähiges Gebäude stehen lässt, vermeidet hunderte Tonnen neues Kohlendioxid für Zement und Stahl.',
                marks: [
                  ['Ein unsanierter Altbau verbraucht natürlich mehr Heizwärme', 'trap'],
                  ['landet leider noch immer ein großer Teil des Bauschutts auf Deponien', 'trap'],
                  ['steckt bereits die gewaltige Energiemenge seiner früheren Herstellung. Wer ein tragfähiges Gebäude stehen lässt, vermeidet hunderte Tonnen neues Kohlendioxid', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn Sie zum Schluss einen einzigen Wunsch an die deutschen Kommunen frei hätten – was müsste sich in den Bauämtern zuerst ändern?',
                marks: [
                  ['in den Bauämtern zuerst ändern', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Kranz',
                gender: 'female',
                de: 'Weder brauchen wir höhere Bußgelder noch eine Abschaffung der Denkmallisten. Was Eigentümer am meisten zermürbt, ist das monatelange Hin und Her zwischen getrennten Ämtern. Mein Wunsch sind unkomplizierte gemeinsame Beratungstermine vor Ort, bei denen Denkmalpflege und Energieberatung an einem Tisch sitzen und direkt tragfähige Lösungen freigeben.',
                marks: [
                  ['Weder brauchen wir höhere Bußgelder noch eine Abschaffung der Denkmallisten', 'trap'],
                  ['unkomplizierte gemeinsame Beratungstermine vor Ort, bei denen Denkmalpflege und Energieberatung an einem Tisch sitzen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was stört Bettina Kranz an der öffentlichen Debatte über Denkmalschutz und Klimaschutz am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Es gibt kaum staatliche Förderprogramme für alte Häuser.' },
                  { key: 'b', label: 'b', text: 'Junge Architektinnen interessieren sich kaum für historische Bauten.' },
                  { key: 'c', label: 'c', text: 'Beide Anliegen werden häufig als unvereinbare Gegensätze behandelt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Kritik-Falle',
                  en: 'Negated-complaints trap',
                  ne: 'नकारिएका गुनासोको जाल',
                },
                evidence: 'Was mich wirklich frustriert, ist die ständige Behauptung, Denkmalschutz und Klimaschutz seien unversöhnliche Gegner.',
                explain: {
                  en: 'She says subsidies and young architects’ interest have both improved. What frustrates her is treating heritage conservation and climate protection as enemies.',
                  ne: 'अनुदान र युवा आर्किटेक्टको चासो दुवै बढेको उनले बताउँछिन्। सम्पदा संरक्षण र जलवायु संरक्षणलाई शत्रुजसरी प्रस्तुत गरिने प्रवृत्ति उनलाई मन पर्दैन।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Warum spricht sich die Architektin bei historischen Fachwerkhäusern meist gegen dicke Außendämmungen aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verändern die Fassaden und schließen schädliche Feuchtigkeit im Gemäuer ein.' },
                  { key: 'b', label: 'b', text: 'Sie bieten im Winter keinen wirksamen Schutz vor Kälte.' },
                  { key: 'c', label: 'c', text: 'Sie sind bei kleinen Häusern grundsätzlich gesetzlich verboten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nicht-etwa-Falle',
                  en: '“Not because…” trap',
                  ne: '“त्यसकारण होइन” मोडको जाल',
                },
                evidence: 'zerstört nicht nur die historischen Proportionen ganzer Straßenzüge, sondern verhindert auch, dass alte Holzbalken und Ziegelwände wieder trocknen. Eingeschlossene Feuchtigkeit richtet dann binnen weniger Jahre gewaltige Bauschäden an.',
                explain: {
                  en: 'She rules out blanket bans and poor winter insulation; outer plastic foam ruins streetscape proportions and traps damp inside timber and brick walls.',
                  ne: 'पर्याप्त न्यानो नहुने वा प्रतिबन्ध भएको कुरा होइन; बाहिरी प्लास्टिक तहले सडकको रूप बिगार्छ र भित्र चिस्यान थुनिएर पुरानो काठ-इँटा सडाउँछ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Lösung empfiehlt Bettina Kranz für undichte historische Holzfenster?',
                options: [
                  { key: 'a', label: 'a', text: 'Den Austausch gegen moderne Kunststofffenster mit Dreifachverglasung.' },
                  { key: 'b', label: 'b', text: 'Die Instandsetzung der Rahmen samt Isolierglas oder zusätzlichem Innenfenster.' },
                  { key: 'c', label: 'c', text: 'Das Aufkleben isolierender Schutzfolien auf die alten Scheiben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Alternativen-Falle',
                  en: 'Dismissed-alternatives trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'gut erhaltene Holzrahmen wunderbar reparieren, neue Dichtungen einfräsen und dünnes Isolierglas oder ein zweites schlankes Innenfenster einbauen.',
                explain: {
                  en: 'She rejects plastic replacements (short-lived) and adhesive films (useless in winter), recommending repairing the wood frames with thin insulated glass or an inner window.',
                  ne: 'प्लास्टिक झ्याल र टाँस्ने फिल्म दुवै अस्वीकार गर्दै उनले पुरानै काठको फ्रेम मर्मत गरी पातलो इन्सुलेटेड सिसा वा भित्री झ्याल थप्न सुझाउँछिन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie bewertet die Architektin Solaranlagen auf denkmalgeschützten Dächern?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie hält ein generelles Verbot in historischen Kernen für unverzichtbar.' },
                  { key: 'b', label: 'b', text: 'Sie möchte Solarkraft lieber auf Neubauten am Stadtrand begrenzen.' },
                  { key: 'c', label: 'c', text: 'Sie unterstützt farblich angepasste Solarziegel, die das Dachbild wahren.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Überholt-Falle',
                  en: 'Outdated-ban contrast trap',
                  ne: 'पुरानो प्रतिबन्धको जाल',
                },
                evidence: 'Mittlerweile gibt es matte, ziegelrote Solarmodule, die sich so harmonisch in die Dachfläche einfügen, dass man sie von der Straße aus kaum noch bemerkt.',
                explain: {
                  en: 'She calls blanket bans outdated and outer-ring-only solar insufficient, backing matte brick-red solar panels that blend seamlessly into old roofs.',
                  ne: 'पूर्ण प्रतिबन्ध पुरानो भइसक्यो; छानाको रङसँग मिल्ने म्याट इँटा-रातो सोलार प्यानल लगाएर पुरानो छानाबाटै बिजुली निकाल्नुपर्ने उनको धारणा छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welches Klimaschutz-Argument spricht laut Bettina Kranz für den Erhalt alter Häuser?',
                options: [
                  { key: 'a', label: 'a', text: 'Die im Bauwerk gespeicherte Herstellungsenergie bleibt erhalten und spart viel Kohlendioxid.' },
                  { key: 'b', label: 'b', text: 'Alte Häuser benötigen schon im unsanierten Zustand weniger Heizwärme als Neubauten.' },
                  { key: 'c', label: 'c', text: 'Abbruchmaterial lässt sich heute fast vollständig ohne Verluste recyceln.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Umgedrehte-Fakten-Falle',
                  en: 'Reversed-facts trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Doch in jedem bestehenden Haus steckt bereits die gewaltige Energiemenge seiner früheren Herstellung. Wer ein tragfähiges Gebäude stehen lässt, vermeidet hunderte Tonnen neues Kohlendioxid',
                explain: {
                  en: 'Unrenovated old buildings do use more heat and demolition rubble still goes to landfills (ruling out b and c). Keeping solid buildings preserves embodied energy and avoids huge CO2 emissions from new cement and steel.',
                  ne: 'पुरानो घर भत्काएर नयाँ सिमेन्ट-स्टिल बनाउँदा सयौँ टन कार्बन निस्कन्छ; बलियो पुरानो घर जोगाउँदा त्यसमा पहिले नै खर्च भइसकेको ऊर्जा बचत हुन्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was wünscht sich Bettina Kranz vor allem von den kommunalen Behörden?',
                options: [
                  { key: 'a', label: 'a', text: 'Höhere Bußgelder bei unerlaubten Umbauten an Altbauten.' },
                  { key: 'b', label: 'b', text: 'Gemeinsame Vor-Ort-Beratung durch Denkmalpflege und Energieberatung.' },
                  { key: 'c', label: 'c', text: 'Die vollständige Streichung städtischer Denkmallisten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: '“न यो न त्यो” मोडको जाल',
                },
                evidence: 'Mein Wunsch sind unkomplizierte gemeinsame Beratungstermine vor Ort, bei denen Denkmalpflege und Energieberatung an einem Tisch sitzen',
                explain: {
                  en: 'She rejects higher fines and scrapping monument lists (“Weder … noch …”), calling instead for joint on-site consultations between heritage officers and energy advisors.',
                  ne: 'जरिवाना बढाउने वा सम्पदा सूची हटाउने दुवै अस्वीकार गर्दै उनले सम्पदा र ऊर्जा सल्लाहकार सँगै बसेर छिटो निर्णय दिने व्यवस्था माग्छिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Städtische Musikschulen unter Spardruck: Pflichtaufgabe oder freiwilliger Luxus?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Albers (a), der Musikschulleiter Martin Gärtner (b) oder die Kommunalpolitikerin Julia Breitenbach (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Runde und fragt nach den Folgen knapper Gemeindehaushalte?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
            { key: 'b', label: 'b', text: 'Martin Gärtner (Musikschulleiter)' },
            { key: 'c', label: 'c', text: 'Julia Breitenbach (Kommunalpolitikerin)' },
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
                de: 'Guten Abend zu unserem Kulturforum „Ton und Takt“. Viele Städte müssen sparen, und oft geraten zuerst die öffentlichen Musikschulen in den Blick. Bei mir sitzen Musikschulleiter Martin Gärtner und die Kommunalpolitikerin Julia Breitenbach. Herr Gärtner, manche Gemeinden erhöhen die Unterrichtsgebühren um zwanzig Prozent – was bedeutet das für Ihre Arbeit?',
                marks: [
                  ['oft geraten zuerst die öffentlichen Musikschulen in den Blick', 'clue'],
                ],
              },
              {
                speaker: 'Martin Gärtner (Musikschulleiter)',
                gender: 'male',
                de: 'Die Folgen sehen wir leider schon nach wenigen Monaten an unseren Abmeldezahlen. Wenn ein Platz für Geige oder Klavier plötzlich über hundert Euro im Monat kostet, können sich das normale Familien mit zwei Kindern schlicht nicht mehr leisten. Dann wird musikalische Bildung wieder zum exklusiven Privileg wohlhabender Haushalte – genau das Gegenteil unseres öffentlichen Auftrags.',
                marks: [
                  ['Dann wird musikalische Bildung wieder zum exklusiven Privileg wohlhabender Haushalte', 'answer'],
                ],
              },
              {
                speaker: 'Julia Breitenbach (Kommunalpolitikerin)',
                gender: 'female',
                de: 'Ich verstehe Ihren Ärger sehr gut, Herr Gärtner, und niemand im Stadtrat streicht gern bei Kindern. Man muss aber fairerweise sagen, wie kommunale Haushalte funktionieren: Gesetzliche Pflichtaufgaben wie Kitas, Schulgebäude, Sozialleistungen und Feuerwehr müssen zuerst bezahlt werden. Wenn die Steuereinnahmen einbrechen, geraten die sogenannten freiwilligen Leistungen eben sofort unter enormen Druck.',
                marks: [
                  ['niemand im Stadtrat streicht gern bei Kindern', 'trap'],
                  ['Gesetzliche Pflichtaufgaben wie Kitas, Schulgebäude, Sozialleistungen und Feuerwehr müssen zuerst bezahlt werden', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Da spüre ich sofort wieder meine eigene Kindheit in einer Kleinstadt: Meine Eltern hätten sich niemals eine eigene Querflöte leisten können. Nur weil unsere städtische Musikschule mir damals für ein paar Mark ein Leihinstrument in die Hand drückte, habe ich überhaupt erst entdeckt, wie viel Selbstvertrauen gemeinsames Musizieren schenkt.',
                marks: [
                  ['meine eigene Kindheit in einer Kleinstadt', 'clue'],
                  ['Nur weil unsere städtische Musikschule mir damals für ein paar Mark ein Leihinstrument in die Hand drückte', 'answer'],
                ],
              },
              {
                speaker: 'Martin Gärtner (Musikschulleiter)',
                gender: 'male',
                de: 'Genau solche Biografien beweisen den Wert unserer Häuser, Frau Albers! Aber das Geldproblem zeigt sich noch an einer zweiten, oft übersehenen Stelle: Fast die Hälfte der Lehrkräfte an deutschen Musikschulen arbeitet auf unsicheren Honorarverträgen ohne bezahlten Urlaub oder Krankengeld. Wer nicht einmal verlässlich planen kann, wandert ab – deshalb finden wir kaum noch junge Fachkräfte für ganze Instrumentengruppen.',
                marks: [
                  ['Fast die Hälfte der Lehrkräfte an deutschen Musikschulen arbeitet auf unsicheren Honorarverträgen ohne bezahlten Urlaub oder Krankengeld', 'answer'],
                  ['deshalb finden wir kaum noch junge Fachkräfte', 'clue'],
                ],
              },
              {
                speaker: 'Julia Breitenbach (Kommunalpolitikerin)',
                gender: 'female',
                de: 'Dass feste Stellen für Lehrkräfte dringend nötig sind, bestreite ich überhaupt nicht. Gerade deshalb sollten wir aber neue organisatorische Wege gehen, statt jedes Jahr nur über höhere Zuschüsse zu streiten. In unserer Nachbarstadt kooperiert die Musikschule fest mit allen Ganztagsschulen: Der Unterricht findet nachmittags direkt in bestehenden Klassenräumen statt, sodass sich Gebäudekosten teilen lassen und auch Kinder ohne elterlichen Fahrdienst erreicht werden.',
                marks: [
                  ['Dass feste Stellen für Lehrkräfte dringend nötig sind, bestreite ich überhaupt nicht', 'trap'],
                  ['kooperiert die Musikschule fest mit allen Ganztagsschulen: Der Unterricht findet nachmittags direkt in bestehenden Klassenräumen statt, sodass sich Gebäudekosten teilen lassen', 'answer'],
                ],
              },
              {
                speaker: 'Martin Gärtner (Musikschulleiter)',
                gender: 'male',
                de: 'Solche Schulkooperationen begrüße ich ausdrücklich, solange sie nicht als Vorwand dienen, unsere eigenen Ensemble-Räume komplett abzuschaffen. Schließlich musizieren bei uns auch Berufstätige und Senioren am Abend.',
                marks: [
                  ['Solche Schulkooperationen begrüße ich ausdrücklich', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Bevor wir zum Ende kommen, noch ein Blick in die Forschung, die ich mir für heute herausgesucht habe: Aktuelle kultursoziologische Studien belegen, dass bezahlbare Musikangebote nicht nur einzelne Talente fördern, sondern messbar das soziale Klima und den Zusammenhalt in ganzen Stadtteilen stärken – gerade dort, wo Menschen unterschiedlicher Herkunft zusammenleben.',
                marks: [
                  ['Aktuelle kultursoziologische Studien belegen', 'clue'],
                  ['messbar das soziale Klima und den Zusammenhalt in ganzen Stadtteilen stärken', 'answer'],
                ],
              },
              {
                speaker: 'Julia Breitenbach (Kommunalpolitikerin)',
                gender: 'female',
                de: 'Und genau deswegen kämpfe ich im Kulturausschuss dafür, dass Musikschulen vom Land endlich als echte Bildungsaufgabe mit langfristiger Grundfinanzierung anerkannt werden.',
                marks: [
                  ['als echte Bildungsaufgabe mit langfristiger Grundfinanzierung anerkannt werden', 'clue'],
                ],
              },
              {
                speaker: 'Martin Gärtner (Musikschulleiter)',
                gender: 'male',
                de: 'Wenn Bund, Länder und Gemeinden da gemeinsam Verantwortung übernehmen, bleibt Musik wirklich ein offener Raum für alle Generationen.',
                marks: [
                  ['ein offener Raum für alle Generationen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer befürchtet, dass stark steigende Gebühren Musikunterricht auf wohlhabende Familien beschränken?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Martin Gärtner (Musikschulleiter)' },
                  { key: 'c', label: 'c', text: 'Julia Breitenbach (Kommunalpolitikerin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Standpunkt-Falle',
                  en: 'Questioner vs. responder trap',
                  ne: 'प्रश्न सोध्ने र उत्तर दिने छुट्याउने जाल',
                },
                evidence: 'Dann wird musikalische Bildung wieder zum exklusiven Privileg wohlhabender Haushalte',
                explain: {
                  en: 'The host introduces the 20% fee hike, but music school director Martin Gärtner warns it turns musical education back into a privilege for wealthy households.',
                  ne: 'शुल्क वृद्धिको प्रसंग प्रस्तोताले उठाएकी हुन्, तर त्यसले संगीत शिक्षालाई धनी परिवारमा सीमित पार्छ भन्ने चेतावनी संगीत स्कुल प्रमुख Martin Gärtner को हो।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer begründet den Spardruck damit, dass Gemeinden gesetzliche Pflichtaufgaben zuerst finanzieren müssen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Martin Gärtner (Musikschulleiter)' },
                  { key: 'c', label: 'c', text: 'Julia Breitenbach (Kommunalpolitikerin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Haushalts-Argument-Zuordnung',
                  en: 'Budget-argument attribution',
                  ne: 'बजेट तर्क पहिचान',
                },
                evidence: 'Gesetzliche Pflichtaufgaben wie Kitas, Schulgebäude, Sozialleistungen und Feuerwehr müssen zuerst bezahlt werden.',
                explain: {
                  en: 'Local politician Julia Breitenbach explains that mandatory duties like daycares, schools, welfare, and fire departments legally come first in municipal budgets.',
                  ne: 'स्थानीय राजनीतिज्ञ Julia Breitenbach ले बालगृह, स्कुल भवन र दमकलजस्ता कानुनी अनिवार्य खर्च पहिले तिर्नुपर्ने बाध्यता बताउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer erzählt aus eigener Kindheit, durch ein günstiges Leihinstrument den Weg zur Musik gefunden zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Martin Gärtner (Musikschulleiter)' },
                  { key: 'c', label: 'c', text: 'Julia Breitenbach (Kommunalpolitikerin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Überraschung',
                  en: 'Unexpected-host personal memory',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Nur weil unsere städtische Musikschule mir damals für ein paar Mark ein Leihinstrument in die Hand drückte, habe ich überhaupt erst entdeckt',
                explain: {
                  en: 'Surprisingly, the host (Frau Albers) shares how borrowing an inexpensive flute from her town music school introduced her to music as a child.',
                  ne: 'अचम्मको कुरा, प्रस्तोता Frau Albers आफैँले सानोमा सस्तोमा भाडाको बाँसुरी पाएर संगीत सिकेको व्यक्तिगत अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer führt den Mangel an Musiklehrkräften vor allem auf unsichere Honorarverträge zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Martin Gärtner (Musikschulleiter)' },
                  { key: 'c', label: 'c', text: 'Julia Breitenbach (Kommunalpolitikerin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति जनाउने र मूल तर्क राख्ने छुट्याउने जाल',
                },
                evidence: 'Fast die Hälfte der Lehrkräfte an deutschen Musikschulen arbeitet auf unsicheren Honorarverträgen ohne bezahlten Urlaub oder Krankengeld. ... deshalb finden wir kaum noch junge Fachkräfte',
                explain: {
                  en: 'Julia Breitenbach agrees briefly, but Martin Gärtner raises the issue of insecure freelance contracts driving away qualified teachers.',
                  ne: 'Julia ले पछि सहमति जनाए पनि अस्थायी करारकै कारण योग्य संगीत शिक्षक नपाइने मुख्य कारण Martin Gärtner ले उठाएका हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer schlägt feste Kooperationen mit Ganztagsschulen vor, um Räume gemeinsam zu nutzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Martin Gärtner (Musikschulleiter)' },
                  { key: 'c', label: 'c', text: 'Julia Breitenbach (Kommunalpolitikerin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmungs-Verwechslung',
                  en: 'Endorser vs. proposer trap',
                  ne: 'प्रस्ताव राख्ने र समर्थन गर्ने छुट्याउने जाल',
                },
                evidence: 'kooperiert die Musikschule fest mit allen Ganztagsschulen: Der Unterricht findet nachmittags direkt in bestehenden Klassenräumen statt, sodass sich Gebäudekosten teilen lassen',
                explain: {
                  en: 'Martin Gärtner welcomes the idea with a caveat, but Julia Breitenbach proposes sharing afternoon classrooms with all-day schools to split building costs.',
                  ne: 'Martin ले शर्तसहित समर्थन गर्छन्, तर दिउँसो स्कुलका कक्षाकोठा साझा प्रयोग गरेर खर्च बाँड्ने प्रस्ताव Julia Breitenbach को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer verweist auf Studien, nach denen gemeinsames Musizieren den Zusammenhalt in Stadtteilen fördert?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Martin Gärtner (Musikschulleiter)' },
                  { key: 'c', label: 'c', text: 'Julia Breitenbach (Kommunalpolitikerin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host attribution trap',
                  ne: 'अन्तिमतिर प्रस्तोताको भनाइ चिन्ने जाल',
                },
                evidence: 'Aktuelle kultursoziologische Studien belegen, dass bezahlbare Musikangebote nicht nur einzelne Talente fördern, sondern messbar das soziale Klima und den Zusammenhalt in ganzen Stadtteilen stärken',
                explain: {
                  en: 'Near the end of the discussion, the host cites sociological studies showing affordable music programs strengthen neighborhood cohesion.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता आफैँले सस्तो संगीत कार्यक्रमले टोल-समुदायको मेलमिलाप बलियो बनाउने अध्ययनको नतिजा उद्धृत गर्छिन्।',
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
          'Sie hören einen Vortrag der Stadtplanerin Professorin Martina Eckert über die Umnutzung alter Industrieanlagen zu Kulturquartieren. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In welchem Rahmen hält Professorin Eckert ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei der Eröffnung einer neuen Einkaufspassage.' },
            { key: 'b', label: 'b', text: 'Auf einer Fachtagung für Stadtentwicklung und Architektur.' },
            { key: 'c', label: 'c', text: 'In einem Einführungskurs für Immobilienmakler.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, auf dieser Fachtagung für Stadtentwicklung und Architektur über ein Thema zu sprechen, das unsere Städte grundlegend prägt: die Umnutzung alter Industrieanlagen. Gleich vorweg möchte ich ein hartnäckiges Vorurteil ausräumen: Wenn eine Gießerei oder Weberei schließt, bleibt keineswegs nur eine teure Bauruine ohne praktischen Nutzwert zurück.',
                marks: [
                  ['Fachtagung für Stadtentwicklung und Architektur', 'clue'],
                  ['bleibt keineswegs nur eine teure Bauruine ohne praktischen Nutzwert zurück', 'answer'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Im Gegenteil: Gerade historische Fabrikhallen aus dem neunzehnten und frühen zwanzigsten Jahrhundert besitzen eine bauliche Qualität, die heute kaum noch bezahlbar wäre. Zwar verfügen sie selten über moderne Heiztechnik und eignen sich kaum unverändert für enge Standardwohnungen, aber ihre gewaltigen, stützenfreien Hallen und hohen Decken erlauben ausgesprochen flexible Umbauten für Ateliers, Theater, Büros oder Werkstätten.',
                marks: [
                  ['verfügen sie selten über moderne Heiztechnik', 'trap'],
                  ['eignen sich kaum unverändert für enge Standardwohnungen', 'trap'],
                  ['ihre gewaltigen, stützenfreien Hallen und hohen Decken erlauben ausgesprochen flexible Umbauten', 'answer'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Allerdings sollten wir die Kehrseite erfolgreicher Kulturquartiere nicht verschweigen. Immer wieder beobachten wir dasselbe Muster: Zuerst ziehen junge Künstlerinnen, kleine Werkstätten und gemeinnützige Vereine in die rauen Hallen und machen das vergessene Viertel weithin bekannt. Fünf bis zehn Jahre später steigen die Bodenpreise und Mieten rundherum so stark an, dass genau diese Pioniere das Areal wieder verlassen müssen.',
                marks: [
                  ['die Kehrseite erfolgreicher Kulturquartiere', 'clue'],
                  ['steigen die Bodenpreise und Mieten rundherum so stark an, dass genau diese Pioniere das Areal wieder verlassen müssen', 'answer'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Dass diese Verdrängung kein Naturgesetz ist, zeigt das eindrucksvolle Beispiel eines ehemaligen städtischen Schlachthofs in Süddeutschland. Anstatt das Gelände rasch an den meistbietenden Investor zu verkaufen oder durch Luxuswohnungen querzufinanzieren, übertrug die Stadt die Grundstücke mit einem sechzigjährigen Erbbaurechtsvertrag an eine gemeinnützige Kulturstiftung – so blieben die Ateliermieten dauerhaft bezahlbar.',
                marks: [
                  ['Anstatt das Gelände rasch an den meistbietenden Investor zu verkaufen oder durch Luxuswohnungen querzufinanzieren', 'trap'],
                  ['übertrug die Stadt die Grundstücke mit einem sechzigjährigen Erbbaurechtsvertrag an eine gemeinnützige Kulturstiftung – so blieben die Ateliermieten dauerhaft bezahlbar', 'answer'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Ein häufiger Planungsfehler in vielen Kommunen liegt zudem im falschen Arbeitstempo. Zu oft entwickeln Verwaltungen über Jahre hinweg starre, fertige Großkonzepte am Schreibtisch, während die Gebäude ungenutzt verfallen. Viel klüger ist es, leerstehende Hallen und Höfe frühzeitig für schrittweise Zwischennutzungen – etwa Jugendwerkstätten oder Wochenmärkte – zu öffnen und aus echten Erfahrungen zu lernen.',
                marks: [
                  ['entwickeln Verwaltungen über Jahre hinweg starre, fertige Großkonzepte am Schreibtisch', 'answer'],
                  ['für schrittweise Zwischennutzungen – etwa Jugendwerkstätten oder Wochenmärkte – zu öffnen', 'clue'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Unterschätzt wird oft auch die Bedeutung der weitläufigen Außenflächen, also der ehemaligen Ladehöfe und stillgelegten Gleisstreifen. Statt diese Areale aus Bequemlichkeit in riesige asphaltierte Parkplätze zu verwandeln oder dauerhaft abzusperren, lassen sie sich entsiegeln und mit Bäumen sowie offenen Wasserflächen gestalten – das senkt die sommerliche Hitze in dicht bebauten Nachbarvierteln spürbar um mehrere Grad.',
                marks: [
                  ['in riesige asphaltierte Parkplätze zu verwandeln oder dauerhaft abzusperren', 'trap'],
                  ['entsiegeln und mit Bäumen sowie offenen Wasserflächen gestalten – das senkt die sommerliche Hitze in dicht bebauten Nachbarvierteln spürbar', 'answer'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Damit ein ehemaliges Fabrikgelände nicht zu einer Insel für wenige Szenegänger wird, zählt außerdem ein simples Detail im Alltag. Exklusive Lokale allein schaffen noch keinen echten öffentlichen Raum, und ein abendliches Abschließen der Tore sperrt Nachbarn aus. Entscheidend sind konsumfreie Sitzgelegenheiten, schattige Wege und offene Treffpunkte, an denen man verweilen darf, ohne einen einzigen Euro auszugeben.',
                marks: [
                  ['Exklusive Lokale allein schaffen noch keinen echten öffentlichen Raum', 'trap'],
                  ['ein abendliches Abschließen der Tore sperrt Nachbarn aus', 'trap'],
                  ['Entscheidend sind konsumfreie Sitzgelegenheiten, schattige Wege und offene Treffpunkte, an denen man verweilen darf, ohne einen einzigen Euro auszugeben', 'answer'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Schließlich verändert der behutsame Erhalt von Ziegelmauern, Kränen und Schriftzügen auch das Verhältnis der Menschen zu ihrer Stadt. Wer in einem Viertel aufgewachsen ist, in dem Generationen hart gearbeitet haben, erlebt eine respektvolle Weiterentwicklung ganz anders als einen kalten Kahlschlag, der die eigene Geschichte einfach ausradiert.',
                marks: [
                  ['erlebt eine respektvolle Weiterentwicklung ganz anders als einen kalten Kahlschlag', 'clue'],
                ],
              },
              {
                speaker: 'Professorin Eckert',
                gender: 'female',
                de: 'Lassen Sie mich kurz zusammenfassen: Weder müssen wir jede Fabrik als unberührtes Technikmuseum einfrieren, noch ist ein rascher Abriss zugunsten von Neubauten wirtschaftlich stets überlegen. Die Umnutzung gelingt dann wirklich nachhaltig, wenn wir historische Baukultur, ökologische Klimaanpassung und dauerhaft bezahlbaren Raum gemeinsam denken. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Weder müssen wir jede Fabrik als unberührtes Technikmuseum einfrieren', 'trap'],
                  ['noch ist ein rascher Abriss zugunsten von Neubauten wirtschaftlich stets überlegen', 'trap'],
                  ['Die Umnutzung gelingt dann wirklich nachhaltig, wenn wir historische Baukultur, ökologische Klimaanpassung und dauerhaft bezahlbaren Raum gemeinsam denken', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welches Vorurteil über alte Industrieanlagen korrigiert Professorin Eckert zu Beginn?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass stillgelegte Fabriken bloß kostspielige Ruinen ohne Nutzwert seien.' },
                  { key: 'b', label: 'b', text: 'Dass historische Fabriken meist weit außerhalb der Innenstädte lagen.' },
                  { key: 'c', label: 'c', text: 'Dass Ziegelbauten aus dem neunzehnten Jahrhundert nicht mehr stabil sind.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Einleitungs-Korrektur',
                  en: 'Opening myth-debunk check',
                  ne: 'सुरुको भ्रम खण्डन जाँच',
                },
                evidence: 'Wenn eine Gießerei oder Weberei schließt, bleibt keineswegs nur eine teure Bauruine ohne praktischen Nutzwert zurück.',
                explain: {
                  en: 'Right at the start, she pushes back against the stereotype that closed factories are merely costly ruins with no practical value.',
                  ne: 'भाषणको सुरुमै उनले बन्द भएका कारखानाहरू बेकामका महँगा भग्नावशेष मात्र हुन्छन् भन्ने भ्रमलाई खण्डन गर्छिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Worin liegt laut Referentin die besondere architektonische Stärke alter Fabrikhallen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie lassen sich ohne Umbau sofort in kleine Standardwohnungen aufteilen.' },
                  { key: 'b', label: 'b', text: 'Sie sind bereits mit besonders sparsamen Heizungsanlagen ausgestattet.' },
                  { key: 'c', label: 'c', text: 'Weite, stützenfreie Räume und hohe Decken ermöglichen flexible Nutzungen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwar-aber-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … aber” मोडको जाल',
                },
                evidence: 'ihre gewaltigen, stützenfreien Hallen und hohen Decken erlauben ausgesprochen flexible Umbauten für Ateliers, Theater, Büros oder Werkstätten.',
                explain: {
                  en: 'They lack modern heating and do not fit narrow flats unchanged (“Zwar …”), but their vast column-free spaces and high ceilings allow flexible conversions.',
                  ne: 'आधुनिक हिटर नहुने र सानो फ्ल्याटमा सिधै नबदलिने भए पनि पिलरबिनाको विशाल हल र अग्लो छतले गर्दा विभिन्न काममा ढाल्न सजिलो हुन्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welche negative Entwicklung beobachtet die Stadtplanerin häufig bei erfolgreichen Kulturquartieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Historische Hallen verlieren nach dem Umbau ihren Denkmalschutz.' },
                  { key: 'b', label: 'b', text: 'Steigende Mieten verdrängen genau die Kreativen, die das Areal aufgebaut haben.' },
                  { key: 'c', label: 'c', text: 'Die umliegenden Wohngebiete werden immer unbeliebter.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Folgen-Verlauf-Prüfung',
                  en: 'Long-term consequence check',
                  ne: 'दीर्घकालीन असर चिन्ने प्रश्न',
                },
                evidence: 'steigen die Bodenpreise und Mieten rundherum so stark an, dass genau diese Pioniere das Areal wieder verlassen müssen.',
                explain: {
                  en: 'Once young artists and small workshops make an abandoned factory lively and famous, rising land prices and rents push those very pioneers out.',
                  ne: 'सुरुमा कलाकार र साना कार्यशालाले सुनसान ठाउँलाई चल्तीको बनाएपछि जग्गा र भाडा यति बढ्छ कि तिनै सुरुवातकर्ताहरू त्यहाँबाट हट्न बाध्य हुन्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wie gelang es der süddeutschen Stadt beim ehemaligen Schlachthof, bezahlbare Ateliers zu sichern?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch einen langfristigen Erbbaurechtsvertrag mit einer gemeinnützigen Stiftung.' },
                  { key: 'b', label: 'b', text: 'Durch den zügigen Verkauf der Grundstücke an einen privaten Großinvestor.' },
                  { key: 'c', label: 'c', text: 'Durch den Bau teurer Luxuswohnungen zur Querfinanzierung der Werkstätten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Anstatt-Falle',
                  en: '“Instead of…” distractor trap',
                  ne: '“त्यसको सट्टा” संरचनाको जाल',
                },
                evidence: 'übertrug die Stadt die Grundstücke mit einem sechzigjährigen Erbbaurechtsvertrag an eine gemeinnützige Kulturstiftung – so blieben die Ateliermieten dauerhaft bezahlbar.',
                explain: {
                  en: 'Selling to the highest bidder and cross-funding via luxury flats are explicitly rejected (“Anstatt …”); a 60-year leasehold to a nonprofit foundation kept rents affordable.',
                  ne: 'निजी लगानीकर्तालाई बेच्ने वा लक्जरी फ्ल्याट बनाउने बाटो नलिई गैरनाफामूलक ट्रस्टलाई ६० वर्षे जग्गा करार दिएर सस्तो भाडा जोगाइयो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen Fehler kritisiert Professorin Eckert bei vielen kommunalen Planungsverfahren?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Städte öffnen alte Höfe zu früh für Märkte und Jugendprojekte.' },
                  { key: 'b', label: 'b', text: 'Die Verwaltungen verzichten vollständig auf langfristige Ziele.' },
                  { key: 'c', label: 'c', text: 'Sie erarbeiten jahrelang starre Großpläne, statt schrittweise Zwischennutzungen zu erlauben.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Empfehlung-vs.-Fehler-Falle',
                  en: 'Advice vs. criticism swap trap',
                  ne: 'सुझाव र आलोचना साट्ने जाल',
                },
                evidence: 'Zu oft entwickeln Verwaltungen über Jahre hinweg starre, fertige Großkonzepte am Schreibtisch, während die Gebäude ungenutzt verfallen.',
                explain: {
                  en: 'Early interim uses like youth workshops and markets are what she recommends (“Viel klüger …”). The error is spending years drafting rigid desk masterplans while buildings decay.',
                  ne: 'अस्थायी प्रयोग खोल्न त उनी आफैँ सुझाउँछिन्। गल्ती चाहिँ भवन सड्दै जाँदा पनि अफिसमै बसेर वर्षौँसम्म कठोर ठूला योजना मात्र बनाइरहनु हो।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welchen Nutzen hebt die Referentin bei umgestalteten ehemaligen Werkshöfen hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie schaffen dringend benötigte asphaltierte Parkflächen für Kulturbesucher.' },
                  { key: 'b', label: 'b', text: 'Entsiegelte Flächen mit Bäumen und Wasser mildern die Sommerhitze angrenzender Viertel.' },
                  { key: 'c', label: 'c', text: 'Sie bleiben aus Sicherheitsgründen rund um die Uhr für Fußgänger gesperrt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Kontrast-Falle',
                  en: '“Instead of…” contrast trap',
                  ne: 'विपरीत प्रस्तावको जाल',
                },
                evidence: 'lassen sie sich entsiegeln und mit Bäumen sowie offenen Wasserflächen gestalten – das senkt die sommerliche Hitze in dicht bebauten Nachbarvierteln spürbar',
                explain: {
                  en: 'She rejects turning yards into asphalt parking or fencing them off; unsealing them with trees and water noticeably cools nearby dense neighborhoods in summer.',
                  ne: 'पार्किङ बनाउनु वा बन्द गर्नुको सट्टा रूख र पानीको व्यवस्था गर्दा गर्मीमा नजिकका घना बस्तीहरूको तापक्रम उल्लेखनीय रूपमा घट्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Was ist laut Professorin Eckert entscheidend, damit wirklich alle Menschen ein Kulturquartier nutzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Frei zugängliche Sitzplätze und Treffpunkte ohne Pflicht zum Geldausgeben.' },
                  { key: 'b', label: 'b', text: 'Möglichst viele gehobene Restaurants mit abendlicher Zugangskontrolle.' },
                  { key: 'c', label: 'c', text: 'Das rechtzeitige Schließen der Eingangstore am frühen Abend.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Maßnahmen-Falle',
                  en: 'Rejected-measures trap',
                  ne: 'अस्वीकार गरिएका उपायको जाल',
                },
                evidence: 'Entscheidend sind konsumfreie Sitzgelegenheiten, schattige Wege und offene Treffpunkte, an denen man verweilen darf, ohne einen einzigen Euro auszugeben.',
                explain: {
                  en: 'Upscale restaurants alone do not create public space and locking gates excludes neighbors; non-commercial seating and shaded open meeting spots are key.',
                  ne: 'महँगा रेस्टुरेन्ट वा बेलुका गेट बन्द गर्ने कुराले आम मान्छेलाई टाढा राख्छ; एक पैसा पनि नतिरी बस्न पाइने खुला ठाउँ मुख्य कुरा हो।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches Fazit zieht Professorin Eckert am Ende ihres Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Jede historische Fabrik sollte unverändert als Technikmuseum erhalten bleiben.' },
                  { key: 'b', label: 'b', text: 'Ein schneller Abriss mit Neubau rechnet sich auf Dauer fast immer besser.' },
                  { key: 'c', label: 'c', text: 'Nachhaltige Umnutzung verbindet Baukultur, Klimaanpassung und bezahlbaren Raum.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Balance',
                  en: 'Neither-nor conclusion check',
                  ne: 'सन्तुलित निष्कर्ष पहिचान',
                },
                evidence: 'Die Umnutzung gelingt dann wirklich nachhaltig, wenn wir historische Baukultur, ökologische Klimaanpassung und dauerhaft bezahlbaren Raum gemeinsam denken.',
                explain: {
                  en: 'She rejects freezing every factory as a museum and assuming demolition is cheaper; sustainable reuse integrates heritage, climate adaptation, and affordable space.',
                  ne: 'हरेक कारखानालाई संग्रहालय बनाउनु र भत्काएर नयाँ बनाउनु दुवै अतिवाद अस्वीकार गर्दै उनले सम्पदा, जलवायु अनुकूलन र सस्तो ठाउँ सँगै सोच्नुपर्ने निष्कर्ष निकाल्छिन्।',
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
          'Sie lesen in einem Stadt-Blog vier Beiträge zum Thema „Street-Art in der Stadt: Kreative Bereicherung oder respektlose Sachbeschädigung?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat im Rahmen eines Projekts Wandkunst in der Schweiz untersucht?',
          options: [
            { key: 'a', label: 'a', text: 'Maren' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Nico' },
            { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Street-Art im öffentlichen Raum',
            cards: [
              {
                key: 'a',
                title: 'Maren (29, Hausverwalterin in Köln)',
                meta: 'Stadtforum · vor 4 Stunden',
                de: 'Ich liebe bunte Viertel, aber in der Debatte wird zu oft alles in einen Topf geworfen. Wenn bei uns nachts ungefragt Namen an frisch renovierte Erdgeschossfassaden geschmiert werden, hat das mit Kunst wenig zu tun. Viele vergessen, dass wir die teure Spezialreinigung über die Nebenkostenabrechnung teilweise auf die Mieterinnen und Mieter umlegen müssen. Trotzdem bin ich keine Gegnerin von Wandmalerei: Für unsere graue Hinterhofwand haben wir letztes Jahr bewusst ein lokales Künstlerkollektiv beauftragt, und das riesige Pflanzenmotiv begeistert heute das ganze Haus.',
                marks: [
                  ['die teure Spezialreinigung über die Nebenkostenabrechnung teilweise auf die Mieterinnen und Mieter umlegen müssen', 'answer'],
                  ['Für unsere graue Hinterhofwand haben wir letztes Jahr bewusst ein lokales Künstlerkollektiv beauftragt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Architekturstudentin)',
                meta: 'Stadtforum · gestern',
                de: 'Während eines Forschungsprojekts über urbane Wandbilder in Zürich habe ich erlebt, wie stark gute Street-Art graue Betonunterführungen belebt – ähnlich wie die farbenfrohen Wandgemälde, die ich aus Kathmandu kenne. Wirklich ärgerlich finde ich jedoch einen ganz anderen Trend: Immer öfter mieten große Konzerne Hauswände und lassen bezahlte Produktwerbung im Stil cooler Straßenkunst malen, sodass echte unabhängige Kunst verdrängt wird. Um Vorurteile abzubauen, leite ich seit dem Frühjahr am Wochenende kostenlose Stadtteilspaziergänge, bei denen Nachbarn die verschiedenen Maltechniken und Geschichten hinter unseren lokalen Murals kennenlernen.',
                marks: [
                  ['Forschungsprojekts über urbane Wandbilder in Zürich', 'clue'],
                  ['lassen bezahlte Produktwerbung im Stil cooler Straßenkunst malen, sodass echte unabhängige Kunst verdrängt wird', 'answer'],
                  ['leite ich seit dem Frühjahr am Wochenende kostenlose Stadtteilspaziergänge, bei denen Nachbarn die verschiedenen Maltechniken und Geschichten hinter unseren lokalen Murals kennenlernen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Nico (24, freier Wandmaler und Grafikdesigner)',
                meta: 'Stadtforum · vor 2 Tagen',
                de: 'Mit sechzehn habe ich selbst einmal unerlaubt eine Lagerhalle besprüht, wurde erwischt und musste die hohe Geldstrafe fast ein ganzes Jahr lang mit Nebenjobs abbezahlen – seitdem arbeite ich strikt legal. Wenn Städte sich aber über illegale Graffiti wundern, sollten sie erst einmal ihr eigenes Angebot prüfen: Oft liegen die wenigen offiziell freigegebenen Übungswände in abgelegenen Gewerbegebieten, wo kaum ein Mensch vorbeiläuft. Dabei zeigt die Praxis auf zentralen legalen Wänden, wie wertvoll sie sind: Dort erklären erfahrene Maler ganz selbstverständlich jüngeren Jugendlichen, wie sauberer Bildaufbau und Respekt vor anderer Arbeit funktionieren.',
                marks: [
                  ['musste die hohe Geldstrafe fast ein ganzes Jahr lang mit Nebenjobs abbezahlen', 'answer'],
                  ['liegen die wenigen offiziell freigegebenen Übungswände in abgelegenen Gewerbegebieten, wo kaum ein Mensch vorbeiläuft', 'answer'],
                  ['erklären erfahrene Maler ganz selbstverständlich jüngeren Jugendlichen, wie sauberer Bildaufbau und Respekt vor anderer Arbeit funktionieren', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Dr. Klaus-Dieter Wendt (61, Mitarbeiter im Denkmalamt)',
                meta: 'Stadtforum · vor 5 Tagen',
                de: 'Aus Sicht der Denkmalpflege verläuft die rote Linie ganz eindeutig an historischen Sandstein- und Kalkputzfassaden. Wer solche jahrhundertealten Oberflächen besprüht, löst oft einen irreparablen Schaden aus, denn die aggressiven chemischen Lösungsmittel bei der Entfernung greifen das poröse Gestein dauerhaft an. Ein pauschales Verbot jeder Straßenkunst lehne ich dennoch ab. Mein Vorschlag für jede größere Gemeinde ist eine leicht verständliche digitale Stadtkarte, auf der sämtliche erlaubten Betonpfeiler, Brückenwände und Stromkästen klar verzeichnet sind.',
                marks: [
                  ['die aggressiven chemischen Lösungsmittel bei der Entfernung greifen das poröse Gestein dauerhaft an', 'answer'],
                  ['Ein pauschales Verbot jeder Straßenkunst lehne ich dennoch ab', 'trap'],
                  ['eine leicht verständliche digitale Stadtkarte, auf der sämtliche erlaubten Betonpfeiler, Brückenwände und Stromkästen klar verzeichnet sind', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass die Entfernung unerlaubter Schmierereien finanziell auch die Mietparteien trifft?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Geld-Stichwort-Falle (a vs. c)',
              en: 'Money-keyword split (costs vs. fine)',
              ne: 'खर्च र जरिवाना बीचको जाल',
            },
            evidence: 'dass wir die teure Spezialreinigung über die Nebenkostenabrechnung teilweise auf die Mieterinnen und Mieter umlegen müssen.',
            explain: {
              en: 'Nico mentions his own personal fine, whereas property manager Maren explains that expensive facade-cleaning costs end up partly on tenants’ utility bills.',
              ne: 'Nico ले आफ्नो व्यक्तिगत जरिवानाको कुरा गर्छन्, तर भित्ता सफा गर्ने महँगो खर्च भाडावालहरूको बिलमा थपिन्छ भन्ने कुरा Maren ले उठाएकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer bemängelt, dass Kommunen legale Sprühflächen oft an wenig besuchten Randlagen einrichten?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ortswahl-Falle (c vs. d)',
              en: 'Location-angle split',
              ne: 'ठाउँ छनोटको प्रसंग छुट्याउने जाल',
            },
            evidence: 'Oft liegen die wenigen offiziell freigegebenen Übungswände in abgelegenen Gewerbegebieten, wo kaum ein Mensch vorbeiläuft.',
            explain: {
              en: 'Dr. Wendt proposes mapping allowed spots, while Nico criticizes cities for tucking legal practice walls away in remote industrial zones where nobody walks past.',
              ne: 'Dr. Wendt ले डिजिटल नक्सा सुझाउँछन्, तर कानुनी भित्ताहरू मान्छे नै नहिँड्ने टाढाको औद्योगिक क्षेत्रमा राखिन्छ भन्ने आलोचना Nico को हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer warnt davor, dass das Entfernen von Farbe an historischen Mauern die Bausubstanz bleibend zerstört?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Reinigungs-Stichwort-Falle (a vs. d)',
              en: 'Cleaning-keyword split',
              ne: 'सरसफाइ शब्दमा झुक्किने जाल',
            },
            evidence: 'denn die aggressiven chemischen Lösungsmittel bei der Entfernung greifen das poröse Gestein dauerhaft an.',
            explain: {
              en: 'Maren mentions cleaning costs on painted modern ground floors; heritage officer Dr. Wendt explains that harsh chemical removers permanently damage porous historic sandstone.',
              ne: 'Maren ले सफाइको खर्चको कुरा गर्छिन्, तर रसायनले ऐतिहासिक ढुङ्गाको संरचना नै सधैँका लागि बिगार्छ भन्ने चेतावनी Dr. Wendt को हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer kritisiert Unternehmen, die kommerzielle Werbung im Aussehen von Straßenkunst an Hauswänden platzieren?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'अर्थ-परिवर्तन पहिचान',
            },
            evidence: 'Immer öfter mieten große Konzerne Hauswände und lassen bezahlte Produktwerbung im Stil cooler Straßenkunst malen, sodass echte unabhängige Kunst verdrängt wird.',
            explain: {
              en: 'Lakshmi criticizes corporations renting building walls for paid product ads disguised as street art, crowding out independent artists.',
              ne: 'ठूला कम्पनीले स्ट्रिट-आर्टको शैलीमा उत्पादनको विज्ञापन बनाएर स्वतन्त्र कलालाई ओझेलमा पारेको कुरामा लक्ष्मी श्रेष्ठको आपत्ति छ।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer hat trotz Ärger über Schmierereien gezielt Kunstschaffende für eine triste Gebäudewand engagiert?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wende-im-Text-Falle',
              en: 'Second-half pivot check',
              ne: 'अनुच्छेदको दोस्रो भागको मोड',
            },
            evidence: 'Für unsere graue Hinterhofwand haben wir letztes Jahr bewusst ein lokales Künstlerkollektiv beauftragt, und das riesige Pflanzenmotiv begeistert heute das ganze Haus.',
            explain: {
              en: 'Despite complaining about illegal tags, Maren hired a local art collective to paint a large plant mural on her building’s gray courtyard wall.',
              ne: 'अवैध फोहोरप्रति रिसाए पनि Maren आफैँले घरको खाली पछाडिको भित्तामा स्थानीय कलाकार समूहलाई बोटबिरुवाको चित्र बनाउन लगाएकी थिइन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer berichtet aus eigener Erfahrung von schmerzhaften finanziellen Konsequenzen illegalen Sprühens?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Eigene-Erfahrung-Suche',
              en: 'Personal-consequence match',
              ne: 'आफ्नै भोगाइ पहिचान',
            },
            evidence: 'Mit sechzehn habe ich selbst einmal unerlaubt eine Lagerhalle besprüht, wurde erwischt und musste die hohe Geldstrafe fast ein ganzes Jahr lang mit Nebenjobs abbezahlen',
            explain: {
              en: 'Nico recounts getting caught spraying a warehouse at age 16 and working side jobs for nearly a full year to pay off the steep fine.',
              ne: 'सोह्र वर्षको उमेरमा अवैध स्प्रे गर्दा समातिएर झन्डै एक वर्षसम्म पार्ट-टाइम काम गरी जरिवाना तिरेको आफ्नै अनुभव Nico को हो।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer spricht sich für eine offizielle Übersichtskarte erlaubter Malflächen im Stadtgebiet aus?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Berufsbild-Falle',
              en: 'Role-assumption trap',
              ne: 'पेशा हेरेर अन्दाज गर्ने जाल',
            },
            evidence: 'Mein Vorschlag für jede größere Gemeinde ist eine leicht verständliche digitale Stadtkarte, auf der sämtliche erlaubten Betonpfeiler, Brückenwände und Stromkästen klar verzeichnet sind.',
            explain: {
              en: 'You might guess the muralist or architecture student, but heritage official Dr. Wendt proposes an official digital city map listing every permitted wall and pillar.',
              ne: 'यो सुझाव कलाकार वा विद्यार्थीको होला जस्तो लाग्न सक्छ, तर अनुमति भएका भित्ता देखाउने डिजिटल नक्सा Dr. Wendt ले प्रस्ताव गरेका हुन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer bietet Rundgänge an, um Anwohnerinnen und Anwohnern lokale Wandbilder näherzubringen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Aktivitäts-Zuordnung',
              en: 'Concrete-activity match',
              ne: 'व्यावहारिक पहल पहिचान',
            },
            evidence: 'leite ich seit dem Frühjahr am Wochenende kostenlose Stadtteilspaziergänge, bei denen Nachbarn die verschiedenen Maltechniken und Geschichten hinter unseren lokalen Murals kennenlernen.',
            explain: {
              en: 'Since spring, Lakshmi has guided free weekend neighborhood walks explaining the painting techniques and stories behind local murals.',
              ne: 'वसन्त ऋतुदेखि छिमेकीहरूलाई स्थानीय भित्तेचित्रका प्रविधि र कथा बुझाउन नि:शुल्क टोल भ्रमण गराउने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer sieht in legalen Übungswänden einen Ort, an dem Erfahrene ihr Wissen an Jugendliche weitergeben?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Nico' },
              { key: 'd', label: 'd', text: 'Dr. Klaus-Dieter Wendt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Lernen-vs.-Führung-Falle (b vs. c)',
              en: 'Teaching-angle split',
              ne: 'सिकाउने सन्दर्भ छुट्याउने जाल',
            },
            evidence: 'Dort erklären erfahrene Maler ganz selbstverständlich jüngeren Jugendlichen, wie sauberer Bildaufbau und Respekt vor anderer Arbeit funktionieren.',
            explain: {
              en: 'Lakshmi guides neighborhood walks for residents, while Nico highlights experienced painters mentoring teenagers directly at central legal walls.',
              ne: 'लक्ष्मीले स्थानीय बासिन्दालाई घुमाउँछिन्, तर अनुभवी कलाकारले किशोरकिशोरीलाई कानुनी भित्तामै चित्र र सम्मान सिकाउँछन् भन्ने कुरा Nico को हो।',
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
          'Sie lesen in einer Architekturzeitschrift einen Artikel über die Umnutzung alter Industriegebäude. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Über Jahrzehnte hinweg galten stillgelegte Fabriken am Stadtrand vor allem als ungeliebte Problemfälle.“ → passt vor den Kontrast „Heute jedoch …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Zweite Chance für Beton und Ziegel: Wie alte Industrieanlagen Städte verändern',
            subhead: 'Zwischen Kulturzentrum, Handwerkshof und bezahlbarem Wohnraum entdecken Architekten den verborgenen Wert industrieller Bauten neu',
            paragraphs: [
              {
                de: 'Über Jahrzehnte hinweg galten stillgelegte Fabriken am Stadtrand vor allem als ungeliebte Problemfälle. Heute jedoch reißen sich Stadtplanerinnen, Kulturinitiativen und Genossenschaften geradezu um alte Kesselhäuser, Mühlen und Lagerhallen. [10] Gleichzeitig verleihen die markanten Backsteinfassaden und Sheddächer rasch wachsenden Stadtvierteln eine unverwechselbare Identität, die gesichtslose Neubauten kaum nachbilden können.',
                marks: [
                  ['reißen sich Stadtplanerinnen, Kulturinitiativen und Genossenschaften geradezu um alte Kesselhäuser', 'clue'],
                  ['Gleichzeitig verleihen die markanten Backsteinfassaden und Sheddächer rasch wachsenden Stadtvierteln eine unverwechselbare Identität', 'clue'],
                ],
              },
              {
                de: 'Hinter diesem Sinneswandel steckt nicht allein Begeisterung für industriellen Charme, sondern handfeste Klimarechnung. Bei der Herstellung von Stahl, Glas und Zement für einen kompletten Neubau entstehen gewaltige Mengen Treibhausgase, noch bevor der erste Bewohner einzieht. [11] Jeder erhaltene Rohbau wirkt deshalb wie ein wertvoller Energiespeicher mitten in der Stadt.',
                marks: [
                  ['entstehen gewaltige Mengen Treibhausgase, noch bevor der erste Bewohner einzieht', 'clue'],
                  ['Jeder erhaltene Rohbau wirkt deshalb wie ein wertvoller Energiespeicher mitten in der Stadt', 'answer'],
                ],
              },
              {
                de: 'In der Praxis erweist sich der Umbau allerdings selten als Spaziergang. Oft fehlen historische Baupläne, verborgene Leitungen liegen an unerwarteten Stellen, und strenge Vorschriften zu Brandschutz und Schallschutz verlangen kreative Lösungen. [12] Gerade diese technischen Hürden zwingen Architekturbüros jedoch dazu, besonders genau hinzusehen und maßgeschneiderte statt standardisierte Konzepte zu entwickeln.',
                marks: [
                  ['strenge Vorschriften zu Brandschutz und Schallschutz verlangen kreative Lösungen', 'clue'],
                  ['Gerade diese technischen Hürden zwingen Architekturbüros jedoch dazu', 'answer'],
                ],
              },
              {
                de: 'Als besonders wirksames Werkzeug auf dem Weg zu einem lebendigen Quartier hat sich das sogenannte „Haus-im-Haus“-Prinzip bewährt. Dabei bleibt die ungeheizte, wettergeschützte Fabrikhalle als große Hülle erhalten, während in ihrem Inneren leichte, gut gedämmte Holzkisten für Büros, Werkstätten oder Seminarräume errichtet werden. [13] Zudem lassen sich solche modularen Einbauten Jahre später ohne schweren Abriss wieder verändern oder an neue Bedürfnisse anpassen.',
                marks: [
                  ['leichte, gut gedämmte Holzkisten für Büros, Werkstätten oder Seminarräume errichtet werden', 'clue'],
                  ['Zudem lassen sich solche modularen Einbauten Jahre später ohne schweren Abriss wieder verändern', 'clue'],
                ],
              },
              {
                de: 'Entscheidend für den langfristigen Erfolg ist jedoch nicht nur die Architektur, sondern auch die soziale Mischung auf dem Gelände. Wo ausschließlich teure Lofts und schicke Designbüros einziehen, verschwindet die Offenheit für das umliegende Viertel binnen kurzer Zeit. [14] Auf diese Weise begegnen sich im ehemaligen Werkshof tagsüber Handwerker, Studierende, Familien und ältere Nachbarn ganz selbstverständlich.',
                marks: [
                  ['verschwindet die Offenheit für das umliegende Viertel binnen kurzer Zeit', 'clue'],
                  ['begegnen sich im ehemaligen Werkshof tagsüber Handwerker, Studierende, Familien und ältere Nachbarn ganz selbstverständlich', 'answer'],
                ],
              },
              {
                de: 'Einige Städte gehen inzwischen noch einen Schritt weiter und verankern die Pflicht zur sorgfältigen Umbauprüfung direkt in ihren Bauordnungen. Wer künftig ein großes Bestandsgebäude abreißen möchte, muss nachweisen, dass eine wirtschaftliche Weiternutzung tatsächlich unmöglich ist. [15] So wandelt sich das industrielle Erbe Schritt für Schritt vom vermeintlichen Altlast-Problem zum wichtigsten Baustoff der klimagerechten Stadt.',
                marks: [
                  ['muss nachweisen, dass eine wirtschaftliche Weiternutzung tatsächlich unmöglich ist', 'clue'],
                  ['wandelt sich das industrielle Erbe Schritt für Schritt', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Wird ein intaktes Fabrikgebäude hingegen umgenutzt, bleiben die einst aufgewendeten Baustoffe und Energieressourcen erhalten.',
              },
              {
                key: 'b',
                de: 'Für private Einfamilienhäuser in ländlichen Neubaugebieten gelten inzwischen deutlich strengere Regeln zur Zaunhöhe.',
              },
              {
                key: 'c',
                de: 'Auf diese Weise sinkt der Heizenergiebedarf drastisch, ohne dass der großzügige Raumeindruck verloren geht.',
              },
              {
                key: 'd',
                de: 'Kein Wunder, denn in dichten Innenstädten bieten solche Bestandsbauten oft die letzten großen Freiräume für kreative Projekte.',
              },
              {
                key: 'e',
                de: 'Erst wenn alle sinnvollen Alternativen ausgeschlossen sind, erteilen die Behörden überhaupt noch eine Abrissgenehmigung.',
              },
              {
                key: 'f',
                de: 'Schon im siebzehnten Jahrhundert erhoben viele Handelsstädte an ihren steinernen Flussbrücken besondere Zölle für Fuhrwerke.',
              },
              {
                key: 'g',
                de: 'Daher dauert die Planungsphase im Bestand häufig länger als bei einem Neubau auf leerem Grundstück.',
              },
              {
                key: 'h',
                de: 'Erfolgreiche Projekte kombinieren daher bezahlbare Künstlerateliers gezielt mit kleinen Handwerksbetrieben, Cafés und öffentlichen Spielplätzen.',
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
              de: 'Begründungs-Brücke („Kein Wunder, denn …“)',
              en: 'Reason-bridge check',
              ne: 'कारण जोड्ने वाक्य जाँच',
            },
            evidence: 'reißen sich Stadtplanerinnen, Kulturinitiativen und Genossenschaften geradezu um alte Kesselhäuser, Mühlen und Lagerhallen. [10] Gleichzeitig verleihen die markanten Backsteinfassaden',
            explain: {
              en: 'Sentence d (“Kein Wunder, denn … solche Bestandsbauten”) explains why planners and cooperatives are eager for old factories before “Gleichzeitig” adds the identity benefit.',
              ne: 'वाक्य d (“Kein Wunder, denn …”) ले योजनाकारहरू किन पुराना कारखाना खोज्छन् भन्ने कारण दिँदै लगत्तैको “Gleichzeitig” सँग पुल जोड्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Kontrast-Brücke („hingegen / Baustoffe und Energieressourcen“)',
              en: 'Contrast & resource-link lock',
              ne: 'तुलना र स्रोत-संकेत मिलान',
            },
            evidence: 'entstehen gewaltige Mengen Treibhausgase, noch bevor der erste Bewohner einzieht. [11] Jeder erhaltene Rohbau wirkt deshalb wie ein wertvoller Energiespeicher',
            explain: {
              en: 'Sentence a contrasts new builds with reusing an intact factory (“hingegen”), keeping resources intact and directly motivating “deshalb wie ein wertvoller Energiespeicher”.',
              ne: 'वाक्य a ले नयाँ निर्माणको विपरीत (“hingegen”) पुरानो भवन जोगाउँदा स्रोत बच्ने बताउँछ, जसले लगत्तैको “deshalb” वाक्य खोल्छ।',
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
              de: 'Folge-Konnektor („Daher … Gerade diese technischen Hürden“)',
              en: 'Result-connector sequence',
              ne: 'परिणाम संयोजक क्रम जाँच',
            },
            evidence: 'strenge Vorschriften zu Brandschutz und Schallschutz verlangen kreative Lösungen. [12] Gerade diese technischen Hürden zwingen Architekturbüros jedoch dazu',
            explain: {
              en: 'Sentence g (“Daher dauert die Planungsphase … länger”) draws the direct consequence of missing blueprints and fire-safety demands before “Gerade diese technischen Hürden” pivots back positively.',
              ne: 'वाक्य g ले नक्सा अभाव र सुरक्षा नियमका कारण योजना चरण लामो हुने परिणाम दिन्छ, अनि लगत्तैको “jedoch” ले सकारात्मक पक्ष जोड्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Vorteils-Reihung („Auf diese Weise … Zudem“)',
              en: 'Paired-benefit sequence',
              ne: 'दुई फाइदा जोड्ने क्रम जाँच',
            },
            evidence: 'leichte, gut gedämmte Holzkisten für Büros, Werkstätten oder Seminarräume errichtet werden. [13] Zudem lassen sich solche modularen Einbauten',
            explain: {
              en: 'Sentence c states the first major advantage of the insulated timber boxes inside the unheated hall (drastically lower heating demand while preserving the spacious feel), setting up “Zudem” right after.',
              ne: 'वाक्य c ले भित्र काठका कोठा राख्दा ताप खर्च घट्ने र विशालता पनि जोगिने पहिलो फाइदा दिन्छ, जसपछि “Zudem” ले दोस्रो फाइदा थप्छ।',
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
              de: 'Gegenmodell-Brücke („kombinieren daher → Auf diese Weise“)',
              en: 'Counter-model bridge',
              ne: 'समाधान र परिणाम जोड्ने पुल',
            },
            evidence: 'verschwindet die Offenheit für das umliegende Viertel binnen kurzer Zeit. [14] Auf diese Weise begegnen sich im ehemaligen Werkshof tagsüber Handwerker, Studierende, Familien und ältere Nachbarn',
            explain: {
              en: 'Sentence h lists the mixed uses (studios, workshops, cafés, playgrounds) that directly produce “Auf diese Weise begegnen sich … Handwerker, Studierende, Familien und ältere Nachbarn”.',
              ne: 'वाक्य h ले कलाकार स्टुडियो, कार्यशाला, क्याफे र खेलमैदान मिसाउने कुरा बताउँछ, जसले लगत्तैको “Auf diese Weise” मा विभिन्न समूह भेटिने कारण स्पष्ट पार्छ।',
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
              de: 'Ablenker-Ausschluss (b & f)',
              en: 'Off-topic distractor elimination',
              ne: 'प्रसंगबाहिरका वाक्य हटाउने जाँच',
            },
            evidence: 'muss nachweisen, dass eine wirtschaftliche Weiternutzung tatsächlich unmöglich ist. [15] So wandelt sich das industrielle Erbe Schritt für Schritt',
            explain: {
              en: 'Sentence e completes the demolition-permit rule (“Erst wenn alle sinnvollen Alternativen ausgeschlossen sind …”). Sentences b (rural fence height) and f (17th-century bridge tolls) do not fit anywhere.',
              ne: 'वाक्य e ले सबै विकल्प सकिएपछि मात्र भत्काउने अनुमति मिल्ने नियम पूरा गर्छ। वाक्य b (गाउँको बार) र f (पुरानो पुलको कर) प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Konflikt zwischen Denkmalschutz und klimagerechter Sanierung in deutschen Altstädten. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Baukultur trifft Klimaziel: Der Streit um denkmalgeschützte Altstädte',
            subhead: 'Zwischen Wärmepumpen, historischen Holzfenstern und neuen Förderregeln suchen Eigentümer und Behörden nach tragfähigen Wegen',
            paragraphs: [
              {
                de: 'Wer durch eine historische Altstadt in Deutschland schlendert, bewundert liebevoll gepflegte Fachwerkhäuser und klassizistische Bürgerbauten. Hinter den schönen Fassaden wächst jedoch bei vielen Hausbesitzern der Frust. Dass energetische Modernisierungen dort jahrelang kaum vorankamen, lag seltener an mangelndem Klimabewusstsein der Eigentümer oder fehlender Handwerkskunst als vielmehr an widersprüchlichen Vorgaben: Was das städtische Denkmalamt zum Schutz der Fassade untersagte, verlangte gleichzeitig die Förderrichtlinie des Bundes als Bedingung für einen Zuschuss.',
                marks: [
                  ['seltener an mangelndem Klimabewusstsein der Eigentümer oder fehlender Handwerkskunst', 'trap'],
                  ['an widersprüchlichen Vorgaben: Was das städtische Denkmalamt zum Schutz der Fassade untersagte, verlangte gleichzeitig die Förderrichtlinie des Bundes', 'answer'],
                ],
              },
              {
                de: 'Inzwischen zeigen jedoch zahlreiche Modellprojekte, dass historische Bausubstanz durchaus energieeffizient werden kann, ohne ihr Gesicht zu verlieren. Der Bauphysiker Dr. Stefan Kowalski erforscht seit Jahren die sogenannte Innendämmung aus natürlichen Stoffen wie Holzfaserplatten oder Kalkputz. Nach seinen Messungen funktioniert dieses Verfahren sehr zuverlässig, vorausgesetzt, ein Fachbetrieb berechnet den Feuchtigkeitshaushalt der alten Wand exakt; wer hingegen blind wasserdichte Kunststofffolien anbringt, riskiert rasch Schimmel hinter dem Mauerwerk.',
                marks: [
                  ['funktioniert dieses Verfahren sehr zuverlässig, vorausgesetzt, ein Fachbetrieb berechnet den Feuchtigkeitshaushalt der alten Wand exakt', 'answer'],
                  ['wer hingegen blind wasserdichte Kunststofffolien anbringt, riskiert rasch Schimmel', 'clue'],
                ],
              },
              {
                de: 'Wie sich auch die lähmende Bürokratie abbauen lässt, demonstriert seit anderthalb Jahren eine mittelgroße Stadt in Thüringen mit ihrer neuen „Sanierungs-Lotsenstelle“. Dort beraten eine Denkmalpflegerin und ein Energieberater Eigentümer stets gemeinsam in einem einzigen Termin. Zwar blieben die Materialpreise für historische Sonderanfertigungen unverändert hoch, doch die durchschnittliche Dauer bis zur Baugenehmigung halbierte sich von acht auf vier Monate, und deutlich mehr Hausbesitzer wagten endlich den ersten Schritt.',
                marks: [
                  ['blieben die Materialpreise für historische Sonderanfertigungen unverändert hoch', 'trap'],
                  ['die durchschnittliche Dauer bis zur Baugenehmigung halbierte sich von acht auf vier Monate', 'answer'],
                ],
              },
              {
                de: 'Gleichwohl melden sich Heimatvereine und Architekturhistoriker mahnend zu Wort, sobald in manchen Bundesländern über pauschale Lockerungen des Denkmalschutzes diskutiert wird. Ihre Warnung zielt nicht gegen moderne Heiztechnik im Inneren der Häuser, sondern gegen billige Standardlösungen an der Außenseite: Wenn überall einheitliche Kunststofffenster und glatte Wärmedämmplatten montiert würden, verlören regionale Altstädte genau jene handwerkliche Vielfalt, die sie von austauschbaren Vororten unterscheidet.',
                marks: [
                  ['zielt nicht gegen moderne Heiztechnik im Inneren der Häuser', 'trap'],
                  ['verlören regionale Altstädte genau jene handwerkliche Vielfalt, die sie von austauschbaren Vororten unterscheidet', 'answer'],
                ],
              },
              {
                de: 'Eine besonders elegante Antwort auf das Fassadenproblem liefern neuerdings gemeinschaftliche Quartierswärmenetze. Statt an jedem einzelnen denkmalgeschützten Reihenhaus sichtbare Außengeräte für Wärmepumpen anzubringen, versorgt eine zentrale Anlage – etwa gespeist aus Erdwärme oder Abwärme eines nahegelegenen Gewerbebetriebs – über unterirdische Leitungen gleich dreißig bis fünfzig Altbauten zusammen. Die einzelnen Hauseigentümer sparen dadurch nicht nur knappen Platz im engen Hinterhof, sondern teilen sich auch die Investitions- und Wartungskosten.',
                marks: [
                  ['versorgt eine zentrale Anlage – etwa gespeist aus Erdwärme oder Abwärme eines nahegelegenen Gewerbebetriebs – über unterirdische Leitungen gleich dreißig bis fünfzig Altbauten zusammen', 'answer'],
                  ['teilen sich auch die Investitions- und Wartungskosten', 'clue'],
                ],
              },
              {
                de: 'Am Ende verliert der angebliche Kulturkampf viel von seiner Schärfe, wenn Pragmatismus und Sorgfalt zusammenkommen. Historische Innenstädte dürfen weder als leblose Freilichtmuseen eingefroren werden, in denen Wohnen unbezahlbar kalt bleibt, noch sollten sie vorschnellen Billigsanierungen geopfert werden. Nur mit handwerklich durchdachten Einzellösungen und verlässlicher Beratung gelingt es, sowohl das Klima zu schützen als auch das kulturelle Gedächtnis unserer Städte lebendig zu halten.',
                marks: [
                  ['weder als leblose Freilichtmuseen eingefroren werden, in denen Wohnen unbezahlbar kalt bleibt, noch sollten sie vorschnellen Billigsanierungen geopfert werden', 'clue'],
                  ['mit handwerklich durchdachten Einzellösungen und verlässlicher Beratung gelingt es, sowohl das Klima zu schützen als auch das kulturelle Gedächtnis unserer Städte lebendig zu halten', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Worauf führt der erste Absatz die jahrelange Stockung bei Altstadt-Sanierungen hauptsächlich zurück?',
            options: [
              { key: 'a', label: 'a', text: 'Auf mangelndes Interesse der Hausbesitzer am Klimaschutz.' },
              { key: 'b', label: 'b', text: 'Auf widersprüchliche Anforderungen zwischen Denkmalamt und Förderregeln.' },
              { key: 'c', label: 'c', text: 'Auf einen generellen Mangel an fähigen Handwerksbetrieben.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Seltener-als-vielmehr-Falle',
              en: '“Less due to X than to Y” trap',
              ne: 'मुख्य कारण छुट्याउने जाल',
            },
            evidence: 'an widersprüchlichen Vorgaben: Was das städtische Denkmalamt zum Schutz der Fassade untersagte, verlangte gleichzeitig die Förderrichtlinie des Bundes als Bedingung für einen Zuschuss.',
            explain: {
              en: 'Lack of climate awareness and craft skills are explicitly downplayed (“seltener an …”). The main bottleneck was conflicting rules between monument authorities and federal subsidy conditions.',
              ne: 'घरधनीको बेवास्ता वा कालिगडको अभाव मुख्य कारण थिएन; सम्पदा कार्यालयले निषेध गरेको काम नै संघीय अनुदान पाउन अनिवार्य तोकिँदा काम अड्किएको थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie bewertet der Bauphysiker Dr. Stefan Kowalski die Innendämmung mit Naturmaterialien?',
            options: [
              { key: 'a', label: 'a', text: 'Sie bewährt sich gut, wenn die Wandfeuchtigkeit vorher fachgerecht berechnet wird.' },
              { key: 'b', label: 'b', text: 'Sie führt bei historischen Mauern unvermeidlich zu Schimmelbildung.' },
              { key: 'c', label: 'c', text: 'Sie wirkt nur in Kombination mit wasserdichten Kunststofffolien zuverlässig.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Genauigkeit („vorausgesetzt“)',
              en: 'Conditional-clause precision',
              ne: 'सर्तसहितको वैज्ञानिक निष्कर्ष जाँच',
            },
            evidence: 'Nach seinen Messungen funktioniert dieses Verfahren sehr zuverlässig, vorausgesetzt, ein Fachbetrieb berechnet den Feuchtigkeitshaushalt der alten Wand exakt',
            explain: {
              en: 'Natural wood-fiber or lime internal insulation works reliably provided specialists calculate moisture balance; waterproof plastic foil is what causes mold.',
              ne: 'दक्ष प्राविधिकले भित्ताको चिस्यान सन्तुलन ठ्याक्कै हिसाब गरेमा प्राकृतिक भित्री इन्सुलेसन भरपर्दो हुन्छ; ढुसी त प्लास्टिक फोइल राख्दा मात्र आउँछ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welchen Erfolg erzielte die „Sanierungs-Lotsenstelle“ in Thüringen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Preise für historische Baumaterialien sanken um die Hälfte.' },
              { key: 'b', label: 'b', text: 'Eigentümer brauchen dort keine Baugenehmigung mehr einzuholen.' },
              { key: 'c', label: 'c', text: 'Die Wartezeit bis zur Genehmigung verkürzte sich auf die Hälfte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zahlen-Verwechslung-Falle',
              en: 'Metric-swap trap (prices vs. wait time)',
              ne: 'तथ्यांक साट्ने जाल (मूल्य बनाम समय)',
            },
            evidence: 'Zwar blieben die Materialpreise für historische Sonderanfertigungen unverändert hoch, doch die durchschnittliche Dauer bis zur Baugenehmigung halbierte sich von acht auf vier Monate',
            explain: {
              en: 'Material prices stayed unchanged (“unverändert hoch”); what dropped by half (from 8 to 4 months) was the waiting time for building permits.',
              ne: 'निर्माण सामग्रीको भाउ उस्तै महँगो रह्यो; आधा घटेको कुरा चाहिँ स्वीकृति पाउन लाग्ने समय हो (८ महिनाबाट ४ महिनामा झर्‍यो)।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Wovor warnen Heimatvereine und Architekturhistoriker bei pauschalen Lockerungen?',
            options: [
              { key: 'a', label: 'a', text: 'Vor dem Einbau moderner Heizungsanlagen im Inneren historischer Häuser.' },
              { key: 'b', label: 'b', text: 'Vor einförmigen Standardfassaden, die den regionalen Charakter zerstören.' },
              { key: 'c', label: 'c', text: 'Vor steigenden Touristenzahlen in kleineren Vororten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-gegen-sondern-Falle',
              en: '“Not against X, but against Y” trap',
              ne: '“यो होइन बरु त्यो” मोडको जाल',
            },
            evidence: 'Ihre Warnung zielt nicht gegen moderne Heiztechnik im Inneren der Häuser, sondern gegen billige Standardlösungen an der Außenseite: ... verlören regionale Altstädte genau jene handwerkliche Vielfalt, die sie von austauschbaren Vororten unterscheidet.',
            explain: {
              en: 'They do not oppose modern interior heating; they fear cheap uniform plastic windows and flat outer panels would wipe out regional craft identity.',
              ne: 'घरभित्र आधुनिक हिटर राख्ने कुराको विरोध होइन; बाहिर सस्तो एकैनासे प्लास्टिक झ्याल र पाता लगाउँदा पुराना सहरको मौलिक पहिचान हराउँछ भन्ने चिन्ता हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wie funktionieren die beschriebenen Quartierswärmenetze in historischen Vierteln?',
            options: [
              { key: 'a', label: 'a', text: 'Eine gemeinsame Heizanlage beliefert zahlreiche Altbauten über unterirdische Leitungen.' },
              { key: 'b', label: 'b', text: 'Jedes Reihenhaus erhält eine eigene kleine Wärmepumpe an der Straßenfassade.' },
              { key: 'c', label: 'c', text: 'Alle Hausbesitzer verzichten vollständig auf eine gemeinsame Wartung der Technik.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Statt-Gegenteil-Falle',
              en: '“Instead of…” opposite trap',
              ne: '“त्यसको सट्टा” उल्टो अर्थ जाल',
            },
            evidence: 'versorgt eine zentrale Anlage – etwa gespeist aus Erdwärme oder Abwärme eines nahegelegenen Gewerbebetriebs – über unterirdische Leitungen gleich dreißig bis fünfzig Altbauten zusammen.',
            explain: {
              en: 'Instead of mounting heat-pump boxes on individual facades, one central heating unit supplies 30–50 historic buildings via underground pipes while sharing costs.',
              ne: 'प्रत्येक घरको बाहिर मेसिन झुन्ड्याउनुको सट्टा एउटै केन्द्रीय प्रणालीले जमिनमुनिको पाइपमार्फत ३० देखि ५० पुराना घरमा ताप पुर्‍याउँछ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Schlussfolgerung zieht der Artikel für die Zukunft denkmalgeschützter Altstädte?',
            options: [
              { key: 'a', label: 'a', text: 'Altstädte sollten streng wie unberührte Freilichtmuseen erhalten bleiben.' },
              { key: 'b', label: 'b', text: 'Bei Klimazielen sollten rasche Billigsanierungen stets Vorrang haben.' },
              { key: 'c', label: 'c', text: 'Sorgfältige Einzellösungen und gute Beratung vereinen Klimaschutz und Baukultur.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced stance',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Nur mit handwerklich durchdachten Einzellösungen und verlässlicher Beratung gelingt es, sowohl das Klima zu schützen als auch das kulturelle Gedächtnis unserer Städte lebendig zu halten.',
            explain: {
              en: 'The closing rejects both frozen open-air museums and rushed cheap fixes, backing craft-based tailored solutions and reliable advice to achieve both goals.',
              ne: 'पुराना सहरलाई चिसो संग्रहालय बनाउनु र सस्तो हतारो मर्मत गर्नु दुवै अस्वीकार गर्दै लेखले सन्तुलित व्यक्तिगत समाधान र भरपर्दो सल्लाह सुझाउँछ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten Städte mehr öffentliche Plätze für kostenlose Kunst und Straßenmusik freigeben?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand befürchtet, dass zusätzliche Bühnen ruhige Grünanlagen in laute Festplätze verwandeln könnten.',
          options: [],
          answer: 'b (Rolf, 62)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Kunst und Musik auf öffentlichen Plätzen',
            cards: [
              {
                key: 'a',
                title: 'Tanja (34)',
                meta: 'Kommentar a',
                de: 'Ich arbeite in einer Bäckerei direkt am Marktplatz und freue mich mittags eigentlich sehr über echte Livemusik draußen. Das Problem beginnt erst, wenn ein einziger Musiker sechs Stunden am Stück direkt unter unserem Schaufenster exakt dieselben fünf Lieder abspult. Mit einer festen Wechselpflicht alle fünfundvierzig Minuten wäre allen wunderbar geholfen.',
                marks: [
                  ['freue mich mittags eigentlich sehr über echte Livemusik', 'clue'],
                  ['Mit einer festen Wechselpflicht alle fünfundvierzig Minuten wäre allen wunderbar geholfen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Rolf (62)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Unsere Parks und Sitzbänke sind an warmen Tagen ohnehin schon bis auf den letzten Platz belegt. Wenn die Stadt jetzt noch überall zusätzliche Kleinkunstbühnen aufstellt, verwandeln sich die letzten stillen Erholungsorte im Zentrum endgültig in überfüllte, laute Festplätze.',
                marks: [
                  ['verwandeln sich die letzten stillen Erholungsorte im Zentrum endgültig in überfüllte, laute Festplätze', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Samir (21)',
                meta: 'Kommentar c',
                de: 'Als Musikstudent mit Hauptfach Cello verdanke ich den offenen Plätzen in unserer Innenstadt unbezahlbare Bühnenerfahrung. Dort erreiche ich Menschen, die sich niemals eine teure Eintrittskarte für den großen Konzertsaal kaufen würden, und erhalte nach jedem Stück unmittelbare, ehrliche Rückmeldung vom Publikum.',
                marks: [
                  ['unbezahlbare Bühnenerfahrung', 'clue'],
                  ['erreiche ich Menschen, die sich niemals eine teure Eintrittskarte für den großen Konzertsaal kaufen würden, und erhalte nach jedem Stück unmittelbare, ehrliche Rückmeldung', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Beate (49)',
                meta: 'Kommentar d',
                de: 'Kostenlose Auftrittsflächen allein reichen mir nicht, denn von Applaus und ein paar Münzen im Hut kann niemand seine Miete bezahlen. Wenn eine Gemeinde ernsthaft Kultur auf öffentlichen Plätzen fördern will, sollte sie ausgewählten lokalen Künstlerinnen und Künstlern wenigstens ein bescheidenes festes Honorar zahlen.',
                marks: [
                  ['von Applaus und ein paar Münzen im Hut kann niemand seine Miete bezahlen', 'clue'],
                  ['ausgewählten lokalen Künstlerinnen und Künstlern wenigstens ein bescheidenes festes Honorar zahlen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Holger (57)',
                meta: 'Kommentar e',
                de: 'Ganz ehrlich, viel dringender als irgendwelche Plätze im Zentrum wäre eine bessere Busverbindung zum großen Einkaufszentrum am Stadtrand. Samstags zahlt man im Parkhaus inzwischen ein Vermögen, und die Linie zwölf fährt nach sechzehn Uhr nur noch jede halbe Stunde.',
                marks: [
                  ['bessere Busverbindung zum großen Einkaufszentrum am Stadtrand', 'trap'],
                  ['zahlt man im Parkhaus inzwischen ein Vermögen', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Leonie (28)',
                meta: 'Kommentar f',
                de: 'In meiner ziemlich anonymen Hochhaussiedlung stand im Sommer vier Wochen lang eine begehbare Klangskulptur aus Holz. Es war unglaublich schön zu beobachten, wie plötzlich ältere Nachbarn, Grundschulkinder und Berufstätige gemeinsam daran herumprobierten und zum ersten Mal wirklich miteinander ins Gespräch kamen.',
                marks: [
                  ['eine begehbare Klangskulptur aus Holz', 'clue'],
                  ['ältere Nachbarn, Grundschulkinder und Berufstätige gemeinsam daran herumprobierten und zum ersten Mal wirklich miteinander ins Gespräch kamen', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Yusuf (41)',
                meta: 'Kommentar g',
                de: 'Gegen unverstärkte Gitarren, Geigen oder Chöre auf dem Platz hat in unserem Wohnhaus kaum jemand etwas einzuwenden. Unerträglich wird es erst durch dröhnende Lautsprecherboxen und surrende Stromaggregate. Mein Vorschlag: Elektrische Verstärker auf Wohnplätzen klar verbieten, rein akustische Auftritte dafür komplett anmeldefrei erlauben.',
                marks: [
                  ['Elektrische Verstärker auf Wohnplätzen klar verbieten, rein akustische Auftritte dafür komplett anmeldefrei erlauben', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Ines (67)',
                meta: 'Kommentar h',
                de: 'Wer heute über Straßenmusik und Theater auf dem Marktplatz klagt, vergisst die Geschichte europäischer Städte. Jahrhundertelang waren öffentliche Plätze ganz selbstverständlich Bühnen für Musik, Debatten und Feste – erst die autogerechte Nachkriegsplanung hat unsere Straßen so steril und rein zweckmäßig gemacht.',
                marks: [
                  ['Jahrhundertelang waren öffentliche Plätze ganz selbstverständlich Bühnen für Musik, Debatten und Feste', 'answer'],
                  ['erst die autogerechte Nachkriegsplanung hat unsere Straßen so steril und rein zweckmäßig gemacht', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer schätzt Auftritte unter freiem Himmel, weil sie Praxis vor einem breiten Publikum ohne teure Tickets ermöglichen?',
            options: [
              { key: 'a', label: 'a', text: 'Tanja' },
              { key: 'b', label: 'b', text: 'Rolf' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Beate' },
              { key: 'e', label: 'e', text: 'Holger' },
              { key: 'f', label: 'f', text: 'Leonie' },
              { key: 'g', label: 'g', text: 'Yusuf' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Musiker-Perspektive (c vs. d)',
              en: 'Performer-angle split (practice vs. pay)',
              ne: 'कलाकारको अभ्यास र पारिश्रमिक छुट्याउने',
            },
            evidence: 'verdanke ich den offenen Plätzen in unserer Innenstadt unbezahlbare Bühnenerfahrung. Dort erreiche ich Menschen, die sich niemals eine teure Eintrittskarte für den großen Konzertsaal kaufen würden',
            explain: {
              en: 'Cello student Samir (c) values performing on open squares for live stage experience and reaching audiences who would never buy pricey concert-hall tickets.',
              ne: 'चेलो विद्यार्थी Samir (c) ले महँगो टिकट नकिन्ने दर्शकमाझ प्रत्यक्ष अभ्यास र प्रतिक्रिया पाउन खुला चोक अमूल्य रहेको बताउँछन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer schildert, wie ein Kunstwerk im Freien verschiedene Generationen in der Nachbarschaft zusammengebracht hat?',
            options: [
              { key: 'a', label: 'a', text: 'Tanja' },
              { key: 'b', label: 'b', text: 'Rolf' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Beate' },
              { key: 'e', label: 'e', text: 'Holger' },
              { key: 'f', label: 'f', text: 'Leonie' },
              { key: 'g', label: 'g', text: 'Yusuf' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Konkretes-Erlebnis-Suche',
              en: 'Neighborhood-anecdote match',
              ne: 'टोलको वास्तविक अनुभव पहिचान',
            },
            evidence: 'eine begehbare Klangskulptur aus Holz. ... wie plötzlich ältere Nachbarn, Grundschulkinder und Berufstätige gemeinsam daran herumprobierten und zum ersten Mal wirklich miteinander ins Gespräch kamen.',
            explain: {
              en: 'Leonie (f) describes an interactive wooden sound sculpture in her housing estate that brought seniors, school kids, and workers into conversation for the first time.',
              ne: 'आफ्नो हाउजिङमा राखिएको काठको ध्वनि मूर्तिले ज्येष्ठ नागरिक, बालबालिका र जागिरेहरूलाई पहिलो पटक आपसमा कुराकानी गराएको अनुभव Leonie (f) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer befürwortet regelmäßige Zeitfenster mit Standortwechsel, damit Anlieger nicht stundenlang dasselbe hören müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Tanja' },
              { key: 'b', label: 'b', text: 'Rolf' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Beate' },
              { key: 'e', label: 'e', text: 'Holger' },
              { key: 'f', label: 'f', text: 'Leonie' },
              { key: 'g', label: 'g', text: 'Yusuf' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Lärm-Regelung-Falle (a vs. g)',
              en: 'Rule-proposal split (rotation vs. amps)',
              ne: 'समय सीमा र स्पिकर नियम छुट्याउने जाल',
            },
            evidence: 'wenn ein einziger Musiker sechs Stunden am Stück direkt unter unserem Schaufenster exakt dieselben fünf Lieder abspult. Mit einer festen Wechselpflicht alle fünfundvierzig Minuten wäre allen wunderbar geholfen.',
            explain: {
              en: 'Yusuf (g) wants to ban amplifiers, whereas bakery worker Tanja (a) enjoys live music as long as performers rotate spots every 45 minutes instead of repeating five songs for six hours.',
              ne: 'Yusuf ले स्पिकर रोक्न भन्छन्, तर बेकरीमा काम गर्ने Tanja (a) ले एउटै गीत छ घण्टा नदोहोरियोस् भन्न हरेक ४५ मिनेटमा ठाउँ फेर्ने नियम सुझाउँछिन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer fordert, dass Kommunen Straßenkünstlerinnen und Straßenkünstler finanziell fair vergüten, statt nur Flächen freizugeben?',
            options: [
              { key: 'a', label: 'a', text: 'Tanja' },
              { key: 'b', label: 'b', text: 'Rolf' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Beate' },
              { key: 'e', label: 'e', text: 'Holger' },
              { key: 'f', label: 'f', text: 'Leonie' },
              { key: 'g', label: 'g', text: 'Yusuf' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Geld-Stichwort-Falle (c vs. d vs. e)',
              en: 'Money-angle split',
              ne: 'पैसा सम्बन्धी धारणा छुट्याउने जाल',
            },
            evidence: 'Wenn eine Gemeinde ernsthaft Kultur auf öffentlichen Plätzen fördern will, sollte sie ausgewählten lokalen Künstlerinnen und Künstlern wenigstens ein bescheidenes festes Honorar zahlen.',
            explain: {
              en: 'Beate (d) argues nobody can pay rent with coins in a hat, so cities should pay selected local performers a modest fixed fee rather than only offering free space.',
              ne: 'टोपीमा झरेको खुद्रा पैसाले भाडा तिर्न नपुग्ने भएकाले नगरपालिकाले स्थानीय कलाकारलाई निश्चित पारिश्रमिक दिनुपर्छ भन्ने माग Beate (d) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer unterscheidet streng zwischen rein akustischen Auftritten und elektronisch verstärkter Musik?',
            options: [
              { key: 'a', label: 'a', text: 'Tanja' },
              { key: 'b', label: 'b', text: 'Rolf' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Beate' },
              { key: 'e', label: 'e', text: 'Holger' },
              { key: 'f', label: 'f', text: 'Leonie' },
              { key: 'g', label: 'g', text: 'Yusuf' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Differenzierungs-Suche',
              en: 'Acoustic-vs.-amplified distinction',
              ne: 'प्राकृतिक र लाउडस्पिकर आवाज छुट्याउने',
            },
            evidence: 'Elektrische Verstärker auf Wohnplätzen klar verbieten, rein akustische Auftritte dafür komplett anmeldefrei erlauben.',
            explain: {
              en: 'Yusuf (g) welcomes unamplified guitars, violins, and choirs without registration, while proposing a clear ban on booming loudspeakers and generators in residential squares.',
              ne: 'Yusuf (g) ले आवासीय चोकमा लाउडस्पिकर र जेनेरेटर बन्द गरी बिना स्पिकरका प्राकृतिक प्रस्तुतिलाई दर्ताबिनै खुला गर्न सुझाउँछन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer blickt auf die historische Rolle europäischer Stadtplätze zurück und kritisiert die spätere Dominanz des Autoverkehrs?',
            options: [
              { key: 'a', label: 'a', text: 'Tanja' },
              { key: 'b', label: 'b', text: 'Rolf' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Beate' },
              { key: 'e', label: 'e', text: 'Holger' },
              { key: 'f', label: 'f', text: 'Leonie' },
              { key: 'g', label: 'g', text: 'Yusuf' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Verkehrs-Stichwort-Falle (e vs. h)',
              en: 'Traffic-keyword distractor trap',
              ne: 'यातायात शब्दको जाल (e बनाम h)',
            },
            evidence: 'Jahrhundertelang waren öffentliche Plätze ganz selbstverständlich Bühnen für Musik, Debatten und Feste – erst die autogerechte Nachkriegsplanung hat unsere Straßen so steril und rein zweckmäßig gemacht.',
            explain: {
              en: 'Holger (e) is the off-topic distractor complaining about mall buses and parking garages; Ines (h) cites centuries of lively European squares before car-centered postwar planning made streets sterile.',
              ne: 'Holger (e) बस र पार्किङको अप्रासंगिक गुनासो गर्ने जाल हो; युरोपेली चोकहरू शताब्दियौँदेखि कलाको मञ्च थिए र पछि गाडीकेन्द्रित योजनाले नीरस बनाएको कुरा Ines (h) ले लेखेकी छन्।',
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
          'Sie lesen Auszüge aus der Haus- und Nutzungsordnung des Städtischen Atelierhauses „Alte Werft“. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Haus- und Nutzungsordnung des Städtischen Atelierhauses „Alte Werft“ (Auszug)',
            subhead: 'Verbindliche Regelungen für bildende Künstlerinnen, bildende Künstler und Gastprojekte',
            paragraphs: [
              {
                de: '(28) · Die vergünstigten Arbeitsräume im Atelierhaus werden nach Auswahl durch eine unabhängige Fachjury zunächst für eine feste Dauer von drei Jahren vergeben. Auf begründeten Antrag und nach Vorlage aktueller Werkproben kann der Nutzungsvertrag einmalig um höchstens zwei weitere Jahre verlängert werden. Die Räume dienen ausschließlich der eigenen künstlerischen Arbeit; eine dauerhafte Nutzung als Wohnraum sowie jede entgeltliche oder unentgeltliche Untervermietung an Dritte ohne schriftliche Zustimmung des Kulturamts sind unzulässig und führen zur fristlosen Kündigung.',
                marks: [
                  ['zunächst für eine feste Dauer von drei Jahren vergeben', 'answer'],
                  ['einmalig um höchstens zwei weitere Jahre verlängert werden', 'answer'],
                  ['Nutzung als Wohnraum', 'trap'],
                  ['Untervermietung an Dritte ohne schriftliche Zustimmung des Kulturamts sind unzulässig', 'answer'],
                ],
              },
              {
                de: '(29) · Leicht entzündliche Materialien wie Ölfarben, Terpentin, Lacke und Sprühdosen dürfen ausschließlich in den feuerfesten Metallschränken innerhalb der Werkstätten aufbewahrt werden. Flüssige Farbreste, Säuren und Lösungsmittel gehören keinesfalls in die Waschbecken oder Abflüsse des Hauses, sondern sind in dicht verschlossenen, beschrifteten Behältern zu sammeln und jeden ersten Dienstag im Monat an der städtischen Schadstoffsammelstelle im Innenhof abzugeben. Im gesamten Gebäude gilt ein striktes Rauchverbot; offenes Feuer ist nur nach schriftlicher Sondergenehmigung gestattet.',
                marks: [
                  ['Leicht entzündliche Materialien wie Ölfarben, Terpentin, Lacke und Sprühdosen dürfen ausschließlich in den feuerfesten Metallschränken', 'answer'],
                  ['Flüssige Farbreste, Säuren und Lösungsmittel gehören keinesfalls in die Waschbecken', 'answer'],
                  ['an der städtischen Schadstoffsammelstelle im Innenhof abzugeben', 'clue'],
                ],
              },
              {
                de: '(30) · Der rund hundertzwanzig Quadratmeter große Ausstellungsraum im Erdgeschoss steht allen Mieterinnen und Mietern bis zu zweimal pro Kalenderjahr für jeweils höchstens vierzehn Tage mietfrei zur Verfügung; verbindliche Buchungen erfolgen mindestens sechs Wochen im Voraus über die Hausverwaltung. Während der angekündigten Öffnungszeiten stellen die Ausstellenden selbst eine durchgehende Aufsicht sicher und übergeben sämtliche Wände nach Abbau wieder sauber weiß gestrichen. Darüber hinaus verpflichten sich alle Atelierteams, ihre Arbeitsräume einmal jährlich am städtischen Tag der offenen Ateliers für die Öffentlichkeit zugänglich zu machen.',
                marks: [
                  ['Der rund hundertzwanzig Quadratmeter große Ausstellungsraum im Erdgeschoss steht allen Mieterinnen und Mietern bis zu zweimal pro Kalenderjahr für jeweils höchstens vierzehn Tage mietfrei zur Verfügung', 'answer'],
                  ['stellen die Ausstellenden selbst eine durchgehende Aufsicht sicher', 'clue'],
                  ['verpflichten sich alle Atelierteams, ihre Arbeitsräume einmal jährlich am städtischen Tag der offenen Ateliers für die Öffentlichkeit zugänglich zu machen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Gebühren für Pkw-Stellplätze im Innenhof und Fahrradständer' },
              { key: 'b', de: 'Lagerung und Entsorgung gefährlicher Arbeitsstoffe' },
              { key: 'c', de: 'Versicherungsschutz bei Diebstahl privater Werkzeuge' },
              { key: 'd', de: 'Kündigungsschutz und Mietpreisbremse für Wohnräume' },
              { key: 'e', de: 'Vergabedauer, Verlängerung und Verbot der Untervermietung' },
              { key: 'f', de: 'Ruhezeiten für Musikproben und Veranstaltungen im Dachgeschoss' },
              { key: 'g', de: 'Nutzung der Gemeinschaftsgalerie und Pflicht zur öffentlichen Öffnung' },
              { key: 'h', de: 'Antragsverfahren für städtische Reisestipendien ins Ausland' },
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
              de: 'Einzelwort-Falle („Wohnraum / Kündigung“)',
              en: 'Single-word trap (living space / notice)',
              ne: 'एउटा शब्दमा झुक्किने जाल (आवास / सम्झौता रद्द)',
            },
            evidence: 'für eine feste Dauer von drei Jahren vergeben. ... einmalig um höchstens zwei weitere Jahre verlängert werden. ... Untervermietung an Dritte ohne schriftliche Zustimmung des Kulturamts sind unzulässig',
            explain: {
              en: 'Section (28) covers all three parts of heading e: 3-year allocation, 2-year extension, and ban on subletting. Heading d is a trap latching onto “Wohnraum” and “Kündigung”.',
              ne: 'अनुच्छेद (28) ले शीर्षक e का तीनै कुरा समेट्छ: ३ वर्षको अवधि, २ वर्षको म्याद थप र अरूलाई सबलेट गर्न नपाइने नियम। शीर्षक d मा आवासको भाडा सीमाबारे लेखिएको छ जुन पाठमा छैन।',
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
              de: 'Orts-Stichwort-Falle („Innenhof“)',
              en: 'Location-word trap (courtyard)',
              ne: '“आँगन” शब्दमा झुक्किने जाल',
            },
            evidence: 'Leicht entzündliche Materialien wie Ölfarben, Terpentin, Lacke und Sprühdosen dürfen ausschließlich in den feuerfesten Metallschränken ... an der städtischen Schadstoffsammelstelle im Innenhof abzugeben.',
            explain: {
              en: 'Section (29) specifies storing flammable paints/solvents in fireproof cabinets and disposing of hazardous liquid waste safely (heading b). Heading a latches onto “Innenhof” to invent parking fees.',
              ne: 'अनुच्छेद (29) ले ज्वलनशील रङ र रसायन सुरक्षित राख्ने तथा हानिकारक फोहोर फाल्ने नियम (शीर्षक b) बताउँछ। शीर्षक a “आँगन” शब्द देखेर पार्किङ शुल्कमा झुक्याउने जाल हो।',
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
            evidence: 'Ausstellungsraum im Erdgeschoss steht allen Mieterinnen und Mietern bis zu zweimal pro Kalenderjahr ... verpflichten sich alle Atelierteams, ihre Arbeitsräume einmal jährlich am städtischen Tag der offenen Ateliers für die Öffentlichkeit zugänglich zu machen.',
            explain: {
              en: 'Section (30) covers both booking rules for the shared ground-floor gallery and the annual duty to open studios to the public, matching heading g completely.',
              ne: 'अनुच्छेद (30) ले साझा प्रदर्शनी कोठा चलाउने नियम र वर्षमा एक पटक सर्वसाधारणका लागि स्टुडियो खोल्नुपर्ने कर्तव्य दुवै समेट्छ, जुन शीर्षक g सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für eine Plattform für Stadtentwicklung zum Thema „Alte Industriegebäude umbauen statt abreißen – sinnvoller Weg für lebendige Städte?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zum Umbau alter Industriegebäude anstelle eines Abrisses.',
            en: 'State your own opinion on renovating old industrial buildings instead of demolishing them.',
            ne: 'पुराना औद्योगिक भवन भत्काउनुको सट्टा रूपान्तरण गर्ने विषयमा आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum Städte oder Investoren alte Fabrikhallen oft lieber abreißen lassen.',
            en: 'Give reasons why cities or investors often prefer demolishing old factory halls.',
            ne: 'सहर वा लगानीकर्ताहरू किन पुराना कारखाना भत्काउन नै रुचाउँछन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie verschiedene Nutzungsmöglichkeiten für umgebaute Industrieanlagen.',
            en: 'Mention several ways converted industrial sites can be used.',
            ne: 'रूपान्तरण गरिएका पुराना औद्योगिक भवनका विभिन्न प्रयोगका उपाय लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile einer solchen Umnutzung für die Stadt und ihre Bewohnerinnen und Bewohner.',
            en: 'Explain the benefits of such reuse for the city and its residents.',
            ne: 'यस्तो पुनःप्रयोगले सहर र स्थानीय बासिन्दालाई हुने फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points developed clearly with concrete urban examples. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस सहरी उदाहरणसहित स्पष्ट लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph layout with strong B2 connectors (“Meiner Überzeugung nach”, “Dennoch”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Meiner Überzeugung nach”, “Dennoch”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“weil”, “obwohl”, “sodass”), accurate passive forms, and clean noun-adjective endings.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कर्मवाच्य र सही कारक-विशेषण मिलाइ।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied B2 architecture and city vocabulary (“Baukultur”, “Umnutzung”, “Schadstoffsanierung”, “Kulturquartier”) instead of repeating “alt / gut / schön”.',
            ne: '“alt / gut / schön” नदोहोर्‍याई “Baukultur”, “Umnutzung”, “Kulturquartier” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über nachhaltige Stadtentwicklung spreche ich mich entschieden dafür aus, alte Industriegebäude behutsam umzubauen, statt sie voreilig abzureißen. Gut erhaltene Fabrikhallen aus dem letzten Jahrhundert sind ein unersetzliches Zeugnis lokaler Arbeitsgeschichte und verdienen eine zeitgemäße zweite Chance.

Dennoch entscheiden sich viele Städte und private Investoren häufig für den schnellen Abriss. Einerseits schrecken unklare Baukosten durch aufwendige Schadstoffsanierung, alte Leitungen oder strengen Brandschutz ab; andererseits lassen sich auf einem leeren Grundstück standardisierte Neubauten deutlich schneller planen und wirtschaftlich lukrativer vermarkten.

Dabei eröffnen umgebaute Industrieanlagen erstaunlich vielfältige Nutzungsmöglichkeiten für ganz verschiedene Gruppen. Großzügige, hohe Hallen eignen sich hervorragend als bezahlbare Künstlerateliers, offene Handwerkswerkstätten, Musikproberäume oder kulturelle Veranstaltungszentren. Darüber hinaus können kleinere Nebengebäude sinnvoll zu Stadtteilbibliotheken, Gemeinschaftscafés oder modernen Arbeitsräumen umgestaltet werden.

Eine solche Umnutzung bringt enorme Vorteile für die gesamte Stadtgesellschaft. Erstens spart der Erhalt bestehender Rohbauten gewaltige Mengen Energie und Baustoffe, was das Stadtklima unmittelbar schützt. Zweitens entstehen unverwechselbare Treffpunkte, die Nachbarn verschiedener Generationen zusammenbringen und dem Viertel Charakter verleihen. Zusammenfassend ist der Umbau alter Fabriken ökologisch wie kulturell der klügere Weg für lebendige Städte.`,
          marks: [
            ['spreche ich mich entschieden dafür aus, alte Industriegebäude behutsam umzubauen, statt sie voreilig abzureißen', 'answer'],
            ['Einerseits schrecken unklare Baukosten durch aufwendige Schadstoffsanierung, alte Leitungen oder strengen Brandschutz ab', 'answer'],
            ['andererseits lassen sich auf einem leeren Grundstück standardisierte Neubauten deutlich schneller planen', 'answer'],
            ['eröffnen umgebaute Industrieanlagen erstaunlich vielfältige Nutzungsmöglichkeiten', 'clue'],
            ['als bezahlbare Künstlerateliers, offene Handwerkswerkstätten, Musikproberäume oder kulturelle Veranstaltungszentren', 'answer'],
            ['spart der Erhalt bestehender Rohbauten gewaltige Mengen Energie und Baustoffe', 'answer'],
            ['unverwechselbare Treffpunkte, die Nachbarn verschiedener Generationen zusammenbringen', 'answer'],
            ['Zusammenfassend ist der Umbau alter Fabriken ökologisch wie kulturell der klügere Weg', 'clue'],
          ],
          why: {
            en: '177 words. Gives each of the 4 bullets its own focused paragraph, weaves natural B2 connectors (“Dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Erstens … Zweitens”, “Zusammenfassend”), and uses crisp urban-planning vocabulary (“Schadstoffsanierung”, “Rohbauten”, “Stadtgesellschaft”).',
            ne: '१७७ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits”, “Darüber hinaus” र “Zusammenfassend” जस्ता बलिया B2 संयोजक तथा सटीक वास्तुकला शब्दावली प्रयोग गरिएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn alte Fabriken nicht kaputt gemacht werden. Alte Häuser aus Stein sehen nämlich viel schöner aus als neue Gebäude aus Glas.

Viele Firmen wollen alte Fabriken abreißen, weil die Reparatur sehr teuer ist und lange dauert. Manchmal sind die Häuser auch zu alt und schmutzig.

Man kann dort viele schöne Sachen machen. Zum Beispiel kann man ein Museum, ein großes Café oder Wohnungen bauen. Das ist gut für die Stadt, weil junge Leute dann einen coolen Ort haben und Touristen gern Fotos machen. Deshalb sollte man alte Fabriken behalten.`,
          marks: [
            ['Ich finde es sehr gut, wenn alte Fabriken nicht kaputt gemacht werden', 'trap'],
            ['weil die Reparatur sehr teuer ist und lange dauert', 'clue'],
            ['Man kann dort viele schöne Sachen machen', 'trap'],
            ['Das ist gut für die Stadt, weil junge Leute dann einen coolen Ort haben', 'trap'],
          ],
          why: {
            en: 'Only 94 words (far below the 150-word B2 minimum), uses informal A2/B1 phrasing (“kaputt gemacht”, “schöne Sachen”, “coolen Ort”), repeats basic connectors (“weil”), and treats the city-wide ecological and social benefits very superficially.',
            ne: 'जम्मा ९४ शब्द मात्र छ (१५० को न्यूनतम लक्ष्यभन्दा धेरै कम), “kaputt gemacht / schöne Sachen / coolen Ort” जस्ता साधारण B1 शब्द दोहोरिएका छन्, र सहरका लागि हुने वातावरणीय तथा सामाजिक फाइदाहरू सतही छन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Budget 4 paragraphs', ne: '१. ४ अनुच्छेदको योजना बनाउनुहोस्' },
            en: 'Reserve ~42–45 words for each of the 4 bullets so you reach 170–185 words cleanly with zero skipped points.',
            ne: 'प्रत्येक बुँदालाई ~४२–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १७०–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade linking phrases', ne: '२. B2 संयोजक र शब्द थप्नुहोस्' },
            en: 'Swap flat “und / weil” chains for “Einerseits … andererseits”, “Darüber hinaus”, “Erstens … Zweitens”, and “Zusammenfassend”.',
            ne: 'साधारण “und / weil” को सट्टा “Einerseits … andererseits”, “Darüber hinaus”, “Erstens … Zweitens” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Final 5-min check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Count words (>150), verify verb-final order after “weil / sodass / während”, and check gender/plural noun endings.',
            ne: 'शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामका कारक-वचन जाँच्नुहोस्।',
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
          'Sie engagieren sich an Ihrer Hochschule in einer studentischen Fotogruppe. Das städtische Kulturamt verwaltet derzeit eine leerstehende ehemalige Buchhandlung in der Marktstraße 14 und vergibt diese Räume zeitweise für gemeinnützige Kulturprojekte. Sie möchten dort eine zweiwöchige Fotoausstellung über historische und moderne Architektur Ihrer Stadt organisieren. Schreiben Sie eine formelle Nachricht an Frau Dr. Sabine Hartmann, Leiterin des Kulturamts. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bedanken Sie sich im Voraus für die Prüfung Ihres Antrags und bitten Sie um einen kurzen Gesprächstermin.',
            en: 'Thank her in advance for reviewing your application and request a brief meeting. (Scrambled — place this 4th, just before signing off!)',
            ne: 'आवेदन जाँच गरिदिनेमा अग्रिम धन्यवाद दिँदै छोटो भेटघाट समय माग्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Beschreiben Sie kurz das Konzept Ihrer Fotoausstellung und warum gerade diese Ladenfläche dafür geeignet ist.',
            en: 'Briefly describe your photo exhibition concept and why this vacant shop fits well. (Place this 2nd, right after the occasion!)',
            ne: 'फोटो प्रदर्शनीको अवधारणा र यही खाली सटर किन उपयुक्त छ छोटकरीमा लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den gewünschten Zeitraum sowie Ihre organisatorischen Zusagen (Aufsicht, Reinigung, freier Eintritt).',
            en: 'State your requested dates plus organizational commitments (supervision, cleaning, free entry). (Place this 3rd!)',
            ne: 'चाहिएको अवधि तथा व्यवस्थापनका प्रतिबद्धता (रेखदेख, सरसफाइ, नि:शुल्क प्रवेश) उल्लेख गर्नुहोस्। (तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht und stellen Sie kurz Ihre studentische Fotogruppe vor.',
            en: 'State why you are writing and briefly introduce your student photo group. (Place this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण खुलाउँदै आफ्नो विद्यार्थी फोटो समूहको छोटो परिचय दिनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards addressed with clear project dates and practical details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (परिचय/उद्देश्य, अवधारणा, मिति/व्यवस्थापन, धन्यवाद/भेट) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass & Gruppe → Konzept & Ort → Zeitraum & Organisation → Dank & Termin → Grußformel) using polite Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → परिचय → अवधारणा → मिति/जिम्मेवारी → धन्यवाद/भेट → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and accurate word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal municipal application phrasing (“Zwischennutzung beantragen”, “Schaufensterfront”, “durchgehende Aufsicht übernehmen”, “kurzes Gespräch”).',
            ne: 'औपचारिक निवेदन शब्दावली (“Zwischennutzung beantragen”, “Schaufensterfront”, “durchgehende Aufsicht übernehmen”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Antrag auf Zwischennutzung – Ladenfläche Marktstraße 14 für studentische Fotoausstellung

Sehr geehrte Frau Dr. Hartmann,

im Namen unserer studentischen Fotogruppe „Blickwinkel“ an der hiesigen Hochschule möchte ich die zeitweise Nutzung der leerstehenden Ladenfläche in der Marktstraße 14 beantragen.

Unter dem Titel „Verborgene Architektur unserer Stadt“ zeigen zwölf Studierende Fotografien historischer Hinterhöfe und umgebauter Industriegebäude. Dank der zentralen Lage und der großen Schaufensterfront eignet sich das Ladenlokal ideal, um auch Passantinnen und Passanten spontan für Baukultur zu begeistern.

Wir würden die Räume gern vom 4. bis 18. Mai nutzen. Selbstverständlich organisieren wir eine durchgehende Aufsicht, bieten kostenlosen Eintritt und übergeben den Laden anschließend vollständig gereinigt.

Für die Prüfung unseres Antrags danke ich Ihnen im Voraus und würde mich sehr über einen kurzen Gesprächstermin freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Antrag auf Zwischennutzung – Ladenfläche Marktstraße 14 für studentische Fotoausstellung', 'clue'],
            ['im Namen unserer studentischen Fotogruppe „Blickwinkel“ an der hiesigen Hochschule möchte ich die zeitweise Nutzung der leerstehenden Ladenfläche in der Marktstraße 14 beantragen', 'answer'],
            ['Unter dem Titel „Verborgene Architektur unserer Stadt“ zeigen zwölf Studierende Fotografien', 'answer'],
            ['Dank der zentralen Lage und der großen Schaufensterfront eignet sich das Ladenlokal ideal', 'clue'],
            ['Wir würden die Räume gern vom 4. bis 18. Mai nutzen. Selbstverständlich organisieren wir eine durchgehende Aufsicht, bieten kostenlosen Eintritt und übergeben den Laden anschließend vollständig gereinigt', 'answer'],
            ['Für die Prüfung unseres Antrags danke ich Ihnen im Voraus und würde mich sehr über einen kurzen Gesprächstermin freuen', 'answer'],
          ],
          why: {
            en: '129 words. Cleanly unscrambles the 4 cards (Card 4 → Card 2 → Card 3 → Card 1), opens with a sharp subject line and proper title (“Sehr geehrte Frau Dr. Hartmann,”), uses polite Konjunktiv II (“würden … gern nutzen”, “würde mich … freuen”), and states concrete dates plus full operational assurances.',
            ne: '१२९ शब्द। छरिएका ४ कार्डलाई तर्कसंगत क्रममा (४ → २ → ३ → १) मिलाइएको छ, स्पष्ट विषय र सही पदवीसहितको औपचारिक सम्बोधन छ, शिष्ट Konjunktiv II तथा ठोस मिति र सरसफाइ-रेखदेखको स्पष्ट प्रतिबद्धता छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Hartmann,

vielen Dank schon mal und bitte geben Sie uns bald einen Termin. Wir wollen nämlich Fotos von Häusern zeigen, weil der Laden in der Marktstraße groß ist. Irgendwann im Frühling brauchen wir den Raum für zwei Wochen und wir passen auch auf. Ich bin Lakshmi von der Uni-Fotogruppe und schreibe wegen dem leeren Laden. Bitte antworten Sie schnell!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Hartmann', 'trap'],
            ['vielen Dank schon mal und bitte geben Sie uns bald einen Termin', 'trap'],
            ['Irgendwann im Frühling', 'trap'],
            ['schreibe wegen dem leeren Laden', 'trap'],
            ['Bitte antworten Sie schnell!', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 64 words, follows the scrambled card order blindly (thanking for a meeting before introducing who is writing or why), uses casual “Hallo / Liebe Grüße” without “Dr.”, sounds demanding (“Bitte antworten Sie schnell!”), uses “wegen + dative” error (“wegen dem”), and gives no concrete dates or cleaning commitment.',
            ne: 'जम्मा ६४ शब्द छ, छरिएकै क्रममा लेख्दा परिचय नदिई सुरुमै भेट मागिएको छ, औपचारिक कार्यालय प्रमुखलाई “Hallo / Liebe Grüße” र हतारको आदेशात्मक शैली प्रयोग गरिएको छ, मिति अस्पष्ट (“Irgendwann im Frühling”) छ, र व्याकरणमा “wegen dem” गल्ती छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Number the 4 cards first', ne: '१. पहिला ४ कार्डको क्रम मिलाउनुहोस्' },
            en: 'Before drafting, label the 4 scrambled cards (1 Occasion/Group → 2 Concept/Venue → 3 Dates/Assurances → 4 Thanks/Meeting).',
            ne: 'लेख्नुअघि छरिएका कार्डमा क्रम लेख्नुहोस् (१ परिचय/उद्देश्य → २ अवधारणा/ठाउँ → ३ मिति/जिम्मेवारी → ४ धन्यवाद/भेट)।',
          },
          {
            label: { en: '2. Keep formal municipal tone', ne: '२. औपचारिक कार्यालयीय शैली राख्नुहोस्' },
            en: 'Include “Betreff:”, exact title (“Sehr geehrte Frau Dr. Hartmann,”), lowercase opening word, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, सही पदवी (“Sehr geehrte Frau Dr. Hartmann,”), अल्पविरामपछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Give concrete commitments', ne: '३. ठोस मिति र प्रतिबद्धता लेख्नुहोस्' },
            en: 'City offices want reliability: name exact dates and reassure them about supervision, free entry, and leaving the shop spotless.',
            ne: 'सरकारी कार्यालयलाई भरोसा चाहिन्छ: ठोस मिति, रेखदेख, नि:शुल्क प्रवेश र सफा गरेर फिर्ता गर्ने प्रतिबद्धता स्पष्ट लेख्नुहोस्।',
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
        promptTitle: 'Thema: Kunst im öffentlichen Raum – legale Street-Art-Flächen, Skulpturenparks, Musik auf Plätzen oder offene Ateliers?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Formen, wie Kunst im öffentlichen Raum erlebbar werden kann.',
            cue: 'Legale Street-Art-Flächen · Skulpturenparks · Musik auf Plätzen · Offene Ateliers',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Organisation, Alltagswirkung, Zielgruppen und Kosten).',
            cue: 'Fokus: zum Beispiel legale Street-Art-Flächen in Wohn- und Bahnhofsvierteln',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen dieser gewählten Form sachlich gegeneinander ab.',
            cue: 'Einerseits (niedrige Kosten, Jugendförderung) … andererseits (schnelles Übermalen, Pflegebedarf)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – ich freue mich auf Ihre Fragen.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Wie verhindert man eigentlich, dass solche Kunstflächen am Ende doch wieder nur dieselbe kleine Kunstszene ansprechen statt die normale Nachbarschaft?',
            en: 'Thanks for your vivid talk! How do you actually prevent public art spaces from ending up attracting only the same small art scene instead of everyday neighbors?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! यस्ता सार्वजनिक कला क्षेत्र सामान्य छिमेकीभन्दा पनि उही सानो कलाकार समूहमा मात्र सीमित हुन नदिन के गर्न सकिन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Meissner)',
            gender: 'female',
            de: 'Viele Städte haben knappe Haushalte und marode Schulen. Sollte eine Gemeinde wirklich Steuergeld für Kunst im öffentlichen Raum ausgeben, solange dringende Bauarbeiten warten?',
            en: 'Many cities face tight budgets and run-down schools. Should a municipality really spend tax money on public art while urgent construction repairs are waiting?',
            ne: 'धेरै सहरमा बजेट कम छ र स्कुलका भवन जीर्ण छन्। अत्यावश्यक मर्मत बाँकी रहँदै करको पैसा सार्वजनिक कलामा खर्च गर्नु ठीक होला?',
          },
          {
            speaker: 'Prüfer (Herr Brandt)',
            gender: 'male',
            de: 'Wie erleben Sie Kunst im öffentlichen Raum in Ihrem Heimatland im Vergleich zu den Städten hier in Deutschland?',
            en: 'How do you experience art in public spaces in your home country compared to cities here in Germany?',
            ne: 'जर्मनीका सहरहरूको तुलनामा तपाईंको आफ्नै देशमा सार्वजनिक ठाउँको कलालाई कसरी अनुभव गर्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Kunst im öffentlichen Raum“ vorstellen. Wenn Kunst nicht nur hinter verschlossenen Museumstüren stattfindet, gibt es ganz verschiedene Wege, sie mitten in den Alltag zu bringen: Städte können legale Street-Art-Flächen an Unterführungen freigeben, zugängliche Skulpturenparks anlegen, öffentliche Plätze für kostenlose Straßenmusik öffnen oder einmal im Jahr zu Tagen der offenen Ateliers einladen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['legale Street-Art-Flächen an Unterführungen freigeben, zugängliche Skulpturenparks anlegen, öffentliche Plätze für kostenlose Straßenmusik öffnen oder einmal im Jahr zu Tagen der offenen Ateliers einladen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer beleuchten möchte ich die legalen Street-Art-Flächen, weil sie ohne großen finanziellen Aufwand ganze Straßenzüge verändern können. In der Praxis kennzeichnet die Gemeinde gut sichtbare Betonmauern, Brückenpfeiler oder graue Garagenwände mit klaren Hinweisschildern als offene Gestaltungsflächen. Dort malen sowohl professionelle Wandkünstlerinnen als auch Jugendliche aus dem Viertel, oft begleitet von kostenlosen Wochenend-Workshops, sodass sich die Motive über das Jahr hinweg immer wieder lebendig wandeln.',
            marks: [
              ['Genauer beleuchten möchte ich die legalen Street-Art-Flächen', 'clue'],
              ['kennzeichnet die Gemeinde gut sichtbare Betonmauern, Brückenpfeiler oder graue Garagenwände mit klaren Hinweisschildern als offene Gestaltungsflächen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit. Ein großer Vorteil liegt darin, dass graue, vernachlässigte Ecken spürbar freundlicher wirken, junge Menschen eine legale kreative Bühne bekommen und illegale Schmierereien an umliegenden Wohnhäusern häufig abnehmen. Auf der anderen Seite entstehen durchaus Grenzen: Besonders aufwendige Wandbilder werden an offenen Übungswänden manchmal schon nach wenigen Tagen wieder übermalt, und die Stadt muss regelmäßig leere Farbdosen entsorgen sowie klare Regeln für benachbarte Fassaden durchsetzen. Zusammenfassend sind legale Street-Art-Flächen eine preiswerte und demokratische Form öffentlicher Kunst, wenn sie gut betreut werden. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Rückfragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit', 'clue'],
              ['graue, vernachlässigte Ecken spürbar freundlicher wirken, junge Menschen eine legale kreative Bühne bekommen', 'answer'],
              ['Auf der anderen Seite entstehen durchaus Grenzen', 'answer'],
              ['ich freue mich jetzt auf Ihre Rückfragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Wie verhindert man eigentlich, dass solche Kunstflächen am Ende doch wieder nur dieselbe kleine Kunstszene ansprechen statt die normale Nachbarschaft?',
            marks: [
              ['nur dieselbe kleine Kunstszene ansprechen statt die normale Nachbarschaft', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein sehr wichtiger Einwand! Am besten klappt es, wenn die Nachbarschaft schon vor dem ersten Pinselstrich einbezogen wird – zum Beispiel über gemeinsame Entwurfstreffen mit lokalen Schulen, Vereinen oder Seniorenheimen. Außerdem helfen kleine Informationstafeln und kurze Stadtteilspaziergänge dabei, die Geschichten hinter den Bildern zu erklären, sodass sich wirklich alle im Viertel angesprochen fühlen.',
            marks: [
              ['Das ist ein sehr wichtiger Einwand', 'clue'],
              ['wenn die Nachbarschaft schon vor dem ersten Pinselstrich einbezogen wird', 'answer'],
              ['kleine Informationstafeln und kurze Stadtteilspaziergänge', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Meissner)',
            gender: 'female',
            de: 'Viele Städte haben knappe Haushalte und marode Schulen. Sollte eine Gemeinde wirklich Steuergeld für Kunst im öffentlichen Raum ausgeben, solange dringende Bauarbeiten warten?',
            marks: [
              ['Steuergeld für Kunst im öffentlichen Raum ausgeben, solange dringende Bauarbeiten warten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diese Frage verstehe ich sehr gut, und natürlich haben sichere Schulgebäude höchste Priorität. Ich sehe darin aber keinen echten Gegensatz: Erstens macht öffentliche Kunst nur einen winzigen Bruchteil eines städtischen Haushalts aus, und legale Wandflächen kosten fast gar nichts. Zweitens sparen freundliche, gepflegte Viertel langfristig sogar Geld für Vandalismus-Schäden und stärken das Zusammengehörigkeitsgefühl – genau das braucht eine lebenswerte Stadt ebenfalls.',
            marks: [
              ['Diese Frage verstehe ich sehr gut', 'clue'],
              ['macht öffentliche Kunst nur einen winzigen Bruchteil eines städtischen Haushalts aus', 'answer'],
              ['sparen freundliche, gepflegte Viertel langfristig sogar Geld für Vandalismus-Schäden und stärken das Zusammengehörigkeitsgefühl', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only keywords during your 15-minute prep — reading full sentences lowers your Delivery score quickly. Announce each structural shift clearly (“Genauer beleuchten möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer both partner and examiner follow-ups with concrete examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे प्रस्तुतिको अंक घट्छ। प्रत्येक भाग स्पष्ट संकेत शब्दले जोड्नुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep cleanly', ne: '१. १५ मिनेट तयारी बराबर बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 bullet keyword clusters for Teil 1 and keep 7 minutes for your Teil 2 debate arguments.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट र भाग २ को बहसका तर्क तयार गर्न ७ मिनेट छुट्याउनुहोस्।',
          },
          {
            label: { en: '2. Signpost every section', ne: '२. हरेक खण्ड स्पष्ट बोलेर जनाउनुहोस्' },
            en: 'Use crisp spoken transitions so the examiners can follow your intro, deep dive, pros/cons, and conclusion effortlessly.',
            ne: 'परिचय, विस्तृत वर्णन, फाइदा-बेफाइदा र निष्कर्ष छुट्याउने स्पष्ट संकेत वाक्य प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Build 2-point Q&A replies', ne: '३. प्रश्नोत्तरमा दुई ठोस बुँदा दिनुहोस्' },
            en: 'Acknowledge the question naturally (“Das ist ein sehr wichtiger Einwand!”) and give two concrete points instead of one vague sentence.',
            ne: 'प्रश्नलाई सहजै स्वीकारेर (“Das ist ein sehr wichtiger Einwand!”) एक अस्पष्ट वाक्यको सट्टा दुई ठोस बुँदामा उत्तर दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte kommerzielle Plakatwerbung in historischen Innenstädten vollständig verboten werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob ein vollständiges Werbeverbot in historischen Zentren sinnvoll ist oder zu weit geht.',
            cue: 'Aus meiner Sicht … / Ein komplettes Verbot halte ich für überzogen …',
          },
          {
            head: '2. Stadtbild & Entlastung (Pro Verbot)',
            prompt: 'Schutz historischer Fassaden · weniger visuelle Reizüberflutung · mehr Raum für Architektur und ruhiges Verweilen.',
            cue: 'Baukultur & werbefreier Raum',
          },
          {
            head: '3. Stadtkasse & lokale Betriebe (Kontra Verbot)',
            prompt: 'Wichtige Einnahmen für Wartehäuschen und öffentliche Toiletten · Sichtbarkeit kleiner Theater, Buchläden und Cafés.',
            cue: 'Finanzierung & lokale Kultur',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Argumente Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Regelung.',
            cue: 'Wie wäre folgender Mittelweg …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Aber hast du bedacht, wie viel Geld die Städte mit Außenwerbung verdienen? Oft finanzieren genau diese Verträge moderne Bushaltestellen und kostenlose öffentliche Toiletten mit!',
            en: 'But have you considered how much money cities earn from outdoor advertising? Often those very contracts help pay for modern bus shelters and free public restrooms!',
            ne: 'तर बाहिरी विज्ञापनबाट सहरले कति आम्दानी गर्छ भन्ने सोचेका छौ? धेरैजसो आधुनिक बस स्टप र नि:शुल्क सार्वजनिक शौचालय त्यही सम्झौताको पैसाले बन्छन् नि!',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Und was passiert mit kleinen Theatern, unabhängigen Buchläden oder dem Café um die Ecke? Ohne Plakate im Zentrum gehen sie gegen große Online-Konzerne völlig unter.',
            en: 'And what happens to small theaters, independent bookshops, or the corner café? Without posters downtown, they will disappear completely against big online corporations.',
            ne: 'अनि साना थिएटर, स्वतन्त्र किताब पसल र कुनाको क्याफेको के हालत हुन्छ नि? सहरमा पोस्टर राख्न नपाए ठूला अनलाइन कम्पनीसामु ती पूरै हराउँछन्।',
          },
          {
            speaker: 'Prüferin (Frau Meissner)',
            gender: 'female',
            de: 'Wenn Sie beide im Stadtrat säßen: Welche konkrete Regelung könnten Sie gemeinsam beschließen, die sowohl alte Fassaden schützt als auch kleine Kulturbetriebe nicht benachteiligt?',
            en: 'If you both sat on the city council, what concrete rule could you pass together that protects old facades without hurting small cultural venues?',
            ne: 'तपाईंहरू दुवै जना नगर परिषद्मा हुनुभएको भए पुराना भवन जोगाउने र साना सांस्कृतिक संस्थालाई मर्का नपार्ने कस्तो ठोस नियम बनाउनुहुन्थ्यो?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Wollen wir direkt starten? Ich befürworte es sehr, kommerzielle Plakatwerbung aus historischen Innenstädten weitgehend zu verbannen. Wer durch eine jahrhundertealte Altstadt geht, möchte die Architektur und die Atmosphäre erleben – stattdessen blinken überall grelle Bildschirme und riesige Werbewände für Großkonzerne. Ein werbefreies Zentrum schenkt den Menschen endlich wieder Ruhe für die Augen.',
            marks: [
              ['Ich befürworte es sehr, kommerzielle Plakatwerbung aus historischen Innenstädten weitgehend zu verbannen', 'answer'],
              ['schenkt den Menschen endlich wieder Ruhe für die Augen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Dass grelle Leuchttafeln vor alten Fachwerkhäusern furchtbar aussehen, sehe ich ganz genauso. Ein vollständiges Verbot geht mir aber deutlich zu weit. Erstens bringen Werbeverträge vielen Gemeinden dringend benötigte Einnahmen, mit denen unter anderem Bushaltestellen und öffentliche Toiletten bezahlt werden. Wie sollte die Stadt dieses Loch sonst kurzfristig stopfen?',
            marks: [
              ['Dass grelle Leuchttafeln vor alten Fachwerkhäusern furchtbar aussehen, sehe ich ganz genauso', 'clue'],
              ['bringen Werbeverträge vielen Gemeinden dringend benötigte Einnahmen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das finanzielle Argument nehme ich absolut ernst – niemand möchte plötzlich ungepflegte Haltestellen. Allerdings zeigen europäische Städte wie Grenoble, dass sich fehlende Werbeeinnahmen langfristig durchaus über andere Haushaltsposten ausgleichen lassen, wenn man den Umbau schrittweise über mehrere Jahre plant. Zudem gewinnt eine besonders schöne, ruhige Altstadt an Attraktivität für Gäste und Gastronomie.',
            marks: [
              ['Das finanzielle Argument nehme ich absolut ernst', 'clue'],
              ['wenn man den Umbau schrittweise über mehrere Jahre plant', 'answer'],
              ['gewinnt eine besonders schöne, ruhige Altstadt an Attraktivität', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Ein schrittweiser Übergang klingt vernünftiger als ein Verbot über Nacht. Trotzdem bleibt meine zweite Sorge: Ein kleines städtisches Theater, eine Musikschule oder ein unabhängiger Buchladen brauchen sichtbare Plakate auf den Straßen. Wenn wir jede Werbung streichen, überlassen wir das Feld komplett den großen Online-Plattformen.',
            marks: [
              ['Ein schrittweiser Übergang klingt vernünftiger', 'clue'],
              ['brauchen sichtbare Plakate auf den Straßen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da hast du völlig recht – kleine Kulturbetriebe und lokale Geschäfte dürfen wir keinesfalls unsichtbar machen. Wie wäre folgender Kompromiss: Wir verbieten in der denkmalgeschützten Kernzone konsequent riesige kommerzielle Werbewände und blinkende digitale Werbebildschirme. Gleichzeitig erhalten wir schlichte, einheitlich gestaltete Litfaßsäulen und Schaukästen, die ausschließlich für lokale Kulturveranstaltungen, Vereine und kleine Betriebe aus der Region reserviert sind.',
            marks: [
              ['Da hast du völlig recht', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['verbieten in der denkmalgeschützten Kernzone konsequent riesige kommerzielle Werbewände und blinkende digitale Werbebildschirme', 'answer'],
              ['erhalten wir schlichte, einheitlich gestaltete Litfaßsäulen und Schaukästen, die ausschließlich für lokale Kulturveranstaltungen, Vereine und kleine Betriebe aus der Region reserviert sind', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Mit diesem Mittelweg kann ich mich sofort anfreunden! Die historischen Fassaden bleiben frei von greller Konzernwerbung, lokale Kultur bleibt sichtbar, und durch eine dreijährige Übergangsfrist kann die Stadt ihre Verträge geordnet anpassen. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Mittelweg kann ich mich sofort anfreunden', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction marks when you directly react to your partner’s objection (“Das finanzielle Argument nehme ich absolut ernst …”, “Da hast du völlig recht …”) before proposing a realistic middle-ground solution.',
          ne: 'साथीको भर्खरैको तर्कलाई सिधै सम्बोधन गरेर (“Das finanzielle Argument nehme ich absolut ernst …”, “Da hast du völlig recht …”) जवाफ फर्काए र व्यावहारिक मध्यमार्गी समाधान निकाले B2 Interaction मा उच्च अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prepare both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong reasons for your stance, 2 objections your partner is likely to raise, and 1 balanced compromise.',
            ne: 'आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ सन्तुलित सम्झौता तयारीमै टिप्नुहोस्।',
          },
          {
            label: { en: '2. Keep turns interactive', ne: '२. पालैपालो जोडेर बोल्नुहोस्' },
            en: 'Speak 30–40 seconds per turn: validate one element of your partner’s point, then add your own counterpoint.',
            ne: 'हरेक पालो ३०–४० सेकेन्ड बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाएर मात्र आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Land a shared rule', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, open the compromise with “Wie wäre folgender Kompromiss …” so both speakers close decisively.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_25
