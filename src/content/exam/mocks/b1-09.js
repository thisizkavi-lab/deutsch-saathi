// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 09 · Ernährung & Kochen).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_09 = {
  id: 'b1-09',
  level: 'b1',
  title: 'Übungssatz 09 · Ernährung & Kochen',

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
            prompt: 'Die Bäckerei am Marktplatz hat heute bis zwanzig Uhr geöffnet.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Warum schließt die Bäckerei heute früher?',
            options: [
              { key: 'a', text: 'Weil ein neuer Backofen geliefert wird.' },
              { key: 'b', text: 'Weil alle Brötchen ausverkauft sind.' },
              { key: 'c', text: 'Weil das Team einen Betriebsausflug macht.' },
            ],
            answer: 'a',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Kästner (Bio-Hofladen)',
                gender: 'female',
                de: 'Guten Tag, Herr Bergmann, hier spricht Petra Kästner vom Bio-Hofladen Sonnenacker in Würzburg. Sie holen ja normalerweise jeden Mittwochnachmittag Ihre bestellte Gemüsekiste bei uns ab.',
                marks: [
                  ['normalerweise jeden Mittwochnachmittag', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kästner (Bio-Hofladen)',
                gender: 'female',
                de: 'Wegen des starken Regens gestern konnten wir die Kartoffeln leider erst heute Morgen ernten. Deshalb verschieben wir die Abholung diese Woche auf Donnerstag zwischen vierzehn und achtzehn Uhr. Sie müssen keine Kartons mitbringen – packen Sie einfach zwei eigene Stofftaschen ein.',
                marks: [
                  ['verschieben wir die Abholung diese Woche auf Donnerstag zwischen vierzehn und achtzehn Uhr', 'answer'],
                  ['keine Kartons mitbringen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Kästner (Bio-Hofladen)',
                gender: 'female',
                de: 'Noch eine kleine Änderung beim Inhalt: Unsere letzten Erdbeeren waren heute früh leider schon vergriffen, und Birnen ernten wir erst nächste Woche. Dafür haben wir Ihnen knackige Äpfel aus unserer eigenen Obstanlage hineingelegt. Bis Donnerstag!',
                marks: [
                  ['Erdbeeren waren heute früh leider schon vergriffen', 'trap'],
                  ['Birnen ernten wir erst nächste Woche', 'trap'],
                  ['knackige Äpfel aus unserer eigenen Obstanlage hineingelegt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Herr Bergmann kann seine Gemüsekiste diese Woche am Mittwoch abholen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Terminverschiebungs-Falle',
                  en: 'Rescheduled-Day Trap',
                  ne: 'बार सरेको जाल',
                },
                evidence: 'verschieben wir die Abholung diese Woche auf Donnerstag zwischen vierzehn und achtzehn Uhr',
                explain: {
                  en: 'Wednesday is only his usual day ("normalerweise"). Because rain delayed the potato harvest, pickup is moved to Thursday this week.',
                  ne: 'बुधबार त सधैँको सामान्य दिन मात्र हो ("normalerweise")। पानी परेकाले आलु खन्न ढिलो भयो, त्यसैले यो हप्ता बिहीबार सरेको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was ist diese Woche statt Erdbeeren in der Kiste?',
                options: [
                  { key: 'a', label: 'a', text: 'Frische Birnen aus dem Nachbardorf.' },
                  { key: 'b', label: 'b', text: 'Knackige Äpfel vom eigenen Hof.' },
                  { key: 'c', label: 'c', text: 'Zusätzliche Kartoffeln aus dem Gewächshaus.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Obst-Verwechslungs-Falle',
                  en: 'Fruit-Swap Trap',
                  ne: 'फलफूल साट्ने जाल',
                },
                evidence: 'Dafür haben wir Ihnen knackige Äpfel aus unserer eigenen Obstanlage hineingelegt',
                explain: {
                  en: 'Option b matches: crisp apples from the farm’s own orchard replace the sold-out strawberries. Pears will not be harvested until next week.',
                  ne: 'विकल्प b सही छ: स्ट्रबेरी सकिएकाले आफ्नै बगैँचाका ताजा स्याउ राखिएको छ। नासपाती त अर्को हप्ता मात्र टिपिन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderator (Lukas)',
                gender: 'male',
                de: 'Und jetzt ein praktischer Spartipp für alle in Regensburg, die ungern gutes Essen wegwerfen: Seit diesem Monat machen über dreißig lokale Bäckereien, Gemüseläden und kleine Supermärkte bei der neuen Lebensmittelrettungs-App „Restlos“ mit.',
                marks: [
                  ['Lebensmittelrettungs-App „Restlos“', 'clue'],
                ],
              },
              {
                speaker: 'Reporterin (Hanna)',
                gender: 'female',
                de: 'Genau, abends ab neunzehn Uhr dreißig kann man dort sogenannte Überraschungstüten für drei Euro fünfzig reservieren, die sonst mindestens zwölf Euro kosten würden. Man kann vorher allerdings nicht selbst bestimmen, was genau in der Tüte steckt – es kommt darauf an, was am Ende des Tages im Regal übrig bleibt.',
                marks: [
                  ['Überraschungstüten für drei Euro fünfzig', 'clue'],
                  ['Man kann vorher allerdings nicht selbst bestimmen, was genau in der Tüte steckt', 'answer'],
                ],
              },
              {
                speaker: 'Radiomoderator (Lukas)',
                gender: 'male',
                de: 'Wichtig noch für den ersten Versuch: Bezahlt wird ausschließlich vorab über die App. Bargeld an der Ladentheke oder eine Monatsrechnung bieten die Partnerbetriebe nicht an – man zeigt im Geschäft einfach kurz den digitalen Abholcode auf dem Handy.',
                marks: [
                  ['Bezahlt wird ausschließlich vorab über die App', 'answer'],
                  ['Bargeld an der Ladentheke oder eine Monatsrechnung bieten die Partnerbetriebe nicht an', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Bei der App „Restlos“ können Nutzer vorher genau auswählen, welche Produkte in ihrer Tüte sind.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Überraschungs-Bedingung',
                  en: 'Surprise-Bag Rule Trap',
                  ne: 'छान्न नपाइने शर्तको जाल',
                },
                evidence: 'Man kann vorher allerdings nicht selbst bestimmen, was genau in der Tüte steckt',
                explain: {
                  en: 'Users cannot pick the exact contents ahead of time ("nicht selbst bestimmen"); each surprise bag simply contains whatever is left unsold at closing.',
                  ne: 'झोलामा ठ्याक्कै के हुन्छ भनेर पहिल्यै छान्न मिल्दैन ("nicht selbst bestimmen"); पसल बन्द हुँदा बचेका सामान नै दिइन्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie bezahlt man die gerettete Lebensmitteltüte?',
                options: [
                  { key: 'a', label: 'a', text: 'In bar direkt an der Theke im Geschäft.' },
                  { key: 'b', label: 'b', text: 'Per Monatsrechnung am Monatsende.' },
                  { key: 'c', label: 'c', text: 'Schon vor dem Abholen direkt in der App.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zahlungsart-Falle',
                  en: 'Payment-Method Trap',
                  ne: 'भुक्तानी तरिकाको जाल',
                },
                evidence: 'Bezahlt wird ausschließlich vorab über die App',
                explain: {
                  en: 'Payment is strictly in advance inside the app ("ausschließlich vorab über die App"); both cash at the counter and monthly billing are ruled out.',
                  ne: 'पैसा पहिले नै एपबाट मात्र तिर्नुपर्छ ("ausschließlich vorab über die App"); पसलमा नगद वा मासिक बिल चल्दैन।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Na Bastian, du hast dich doch neulich so über den neuen vegetarischen Donnerstag in unserer Firmenkantine beschwert. Hast du dir gestern wirklich wieder ein Brötchen von draußen geholt?',
                marks: [
                  ['vegetarischen Donnerstag', 'clue'],
                  ['Brötchen von draußen geholt', 'trap'],
                ],
              },
              {
                speaker: 'Bastian',
                gender: 'male',
                de: 'Ehrlich gesagt nein! Weil es in Strömen geregnet hat, bin ich doch mit den Kollegen runtergegangen. Gestern habe ich das scharfe Linsencurry probiert und war wirklich positiv überrascht – das war viel würziger als die alten Kantinengerichte.',
                marks: [
                  ['Gestern habe ich das scharfe Linsencurry probiert und war wirklich positiv überrascht', 'answer'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Siehst du, ich wusste doch, dass es dir schmeckt! Gehen wir heute wieder wie üblich um dreizehn Uhr zusammen essen? Heute gibt es ja Gemüselasagne und Fisch.',
                marks: [
                  ['wie üblich um dreizehn Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Bastian',
                gender: 'male',
                de: 'Gern, aber denk an den Aushang am Aufzug: Wegen einer Grundreinigung schließt die Essensausgabe heute schon um dreizehn Uhr dreißig. Lass uns heute lieber schon um Viertel nach zwölf runtergehen, sonst bekommen wir nur noch Reste.',
                marks: [
                  ['schließt die Essensausgabe heute schon um dreizehn Uhr dreißig', 'trap'],
                  ['Lass uns heute lieber schon um Viertel nach zwölf runtergehen', 'answer'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Gute Idee, dann treffen wir uns um Viertel nach zwölf am Aufzug!',
                marks: [
                  ['treffen wir uns um Viertel nach zwölf', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Bastian war von dem vegetarischen Mittagessen in der Kantine angenehm überrascht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Meinungswechsel-Prüfung',
                  en: 'Changed-Mind Confirmation',
                  ne: 'विचार बदलिएको पुष्टि',
                },
                evidence: 'Gestern habe ich das scharfe Linsencurry probiert und war wirklich positiv überrascht',
                explain: {
                  en: 'Although Bastian complained earlier, he tried the spicy lentil curry yesterday and was genuinely pleasantly surprised ("wirklich positiv überrascht").',
                  ne: 'पहिले गुनासो गरे पनि हिजो दालको करी चाख्दा बास्टियन साँच्चै खुसी भए ("wirklich positiv überrascht")।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wann wollen Katja und Bastian heute in die Kantine gehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Schon um 12:15 Uhr.' },
                  { key: 'b', label: 'b', text: 'Wie gewohnt um 13:00 Uhr.' },
                  { key: 'c', label: 'c', text: 'Erst um 13:30 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Uhrzeit-Ausdrucks-Falle',
                  en: 'Clock-Phrase Trap (Viertel nach zwölf = 12:15)',
                  ne: 'समयको शब्द बुझ्ने जाल (Viertel nach zwölf = १२:१५)',
                },
                evidence: 'Lass uns heute lieber schon um Viertel nach zwölf runtergehen',
                explain: {
                  en: 'Because the counter closes early at 13:30 for cleaning, Bastian suggests going down at "Viertel nach zwölf" (12:15) instead of their usual 13:00.',
                  ne: 'सरसफाइका कारण क्यान्टिन १:३० मै बन्द हुने भएकाले बास्टियनले सधैँको १ बजेको सट्टा १२:१५ ("Viertel nach zwölf") मै जाने प्रस्ताव गर्छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage (Kochschule)',
                gender: 'female',
                de: 'Sie sind verbunden mit der Kochschule Pfanne und Kräuter in Mainz. Vielen Dank für Ihr Interesse an unserem Kurs „Vegetarische Mittelmeerküche“. Unser Kochkurs am Samstag ist bereits restlos ausgebucht – Sie können sich auf unserer Internetseite aber gern für den nächsten Termin im November auf die Warteliste setzen lassen.',
                marks: [
                  ['Unser Kochkurs am Samstag ist bereits restlos ausgebucht', 'answer'],
                  ['auf die Warteliste setzen lassen', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Kochschule)',
                gender: 'female',
                de: 'Für alle Teilnehmenden mit bestätigter Anmeldung noch ein kurzer Hinweis: Kochmesser, Schürzen und sämtliche frischen Kräuter stellen wir vor Ort bereit. Bitte denken Sie lediglich daran, zwei saubere Frischhaltedosen für mögliche Reste einzupacken.',
                marks: [
                  ['Kochmesser, Schürzen und sämtliche frischen Kräuter stellen wir vor Ort bereit', 'trap'],
                  ['zwei saubere Frischhaltedosen für mögliche Reste einzupacken', 'answer'],
                ],
              },
              {
                speaker: 'Ansage (Kochschule)',
                gender: 'female',
                de: 'Außerdem ist unser Innenhof am Samstag wegen Bauarbeiten für Autos gesperrt. Wir empfehlen Ihnen deshalb die Anreise mit der Straßenbahnlinie zweiundfünfzig bis zur Haltestelle Schillerplatz. Wir freuen uns auf einen duftenden Kochabend!',
                marks: [
                  ['Innenhof am Samstag wegen Bauarbeiten für Autos gesperrt', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Für den Kochkurs an diesem Samstag kann man noch direkt einen freien Platz buchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Wartelisten-Falle',
                  en: 'Waitlist vs. Open-Spot Trap',
                  ne: 'वेटिङ लिस्ट र खाली सिटको जाल',
                },
                evidence: 'Unser Kochkurs am Samstag ist bereits restlos ausgebucht',
                explain: {
                  en: 'Saturday’s class is completely sold out ("restlos ausgebucht"); callers can only join the waitlist for next month.',
                  ne: 'शनिबारको कक्षा पूरै भरिसकेको छ ("restlos ausgebucht"); अर्को महिनाका लागि मात्र वेटिङ लिस्टमा नाम टिपाउन मिल्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was sollen angemeldete Teilnehmende selbst mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein eigenes Messer und eine Kochschürze.' },
                  { key: 'b', label: 'b', text: 'Zwei saubere Behälter für übrig gebliebenes Essen.' },
                  { key: 'c', label: 'c', text: 'Frische Kräuter aus dem Supermarkt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Bereitgestellt-vs.-Mitbringen-Falle',
                  en: 'Provided vs. Bring-Your-Own Trap',
                  ne: 'उतै पाइने र आफैँ ल्याउनुपर्ने जाल',
                },
                evidence: 'Bitte denken Sie lediglich daran, zwei saubere Frischhaltedosen für mögliche Reste einzupacken',
                explain: {
                  en: 'Knives, aprons, and herbs are all provided on site. Guests only ("lediglich") need to bring two clean food containers ("Frischhaltedosen") for leftovers.',
                  ne: 'चक्कु, एप्रोन र ताजा हरियो मसला सबै उतै दिइन्छ। सहभागीले त बचेको खाना लैजान दुईवटा सफा बट्टा ("Frischhaltedosen") मात्र ल्याउनुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Marktleiter (Herr Vogt)',
                gender: 'male',
                de: 'Liebe Besucherinnen und Besucher des Ulmer Wochenmarkts, herzlich willkommen! Pünktlich um elf Uhr findet am Stand vierzehn direkt am Brunnen eine kostenlose Verkostung von regionalem Sauerteigbrot und Ziegenkäse statt – kommen Sie gern vorbei und probieren Sie!',
                marks: [
                  ['eine kostenlose Verkostung von regionalem Sauerteigbrot und Ziegenkäse statt', 'answer'],
                ],
              },
              {
                speaker: 'Marktleiter (Herr Vogt)',
                gender: 'male',
                de: 'Für alle Stammkunden der Imkerei Brandner noch eine Information: Herr Brandner liegt leider mit einer Erkältung im Bett. Seinen Blüten- und Waldhonig bekommen Sie heute aber trotzdem nebenan am Stand sieben beim Obsthof Weber.',
                marks: [
                  ['Herr Brandner liegt leider mit einer Erkältung im Bett', 'trap'],
                  ['am Stand sieben beim Obsthof Weber', 'clue'],
                ],
              },
              {
                speaker: 'Marktleiter (Herr Vogt)',
                gender: 'male',
                de: 'Und bitte beachten Sie unsere geänderte Marktzeit: Das Wetter bleibt zwar trocken und sonnig, aber da auf dem Münsterplatz am Nachmittag das jährliche Straßenfest aufgebaut wird, schließen heute alle Marktstände bereits um dreizehn Uhr statt wie sonst um vierzehn Uhr dreißig. Vielen Dank für Ihr Verständnis!',
                marks: [
                  ['Das Wetter bleibt zwar trocken und sonnig', 'trap'],
                  ['da auf dem Münsterplatz am Nachmittag das jährliche Straßenfest aufgebaut wird, schließen heute alle Marktstände bereits um dreizehn Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Die Besucher können am Stand 14 gratis regionales Brot und Käse probieren.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Bestätigung',
                  en: 'Synonym Match (kostenlose Verkostung = gratis probieren)',
                  ne: 'समानार्थी मिलान (kostenlose Verkostung = निःशुल्क चाख्ने)',
                },
                evidence: 'eine kostenlose Verkostung von regionalem Sauerteigbrot und Ziegenkäse statt',
                explain: {
                  en: 'Stand 14 next to the fountain offers a free tasting ("kostenlose Verkostung") of local sourdough bread and goat cheese at 11:00.',
                  ne: 'स्टल १४ मा ११ बजे स्थानीय रोटी र चिज निःशुल्क चाख्ने कार्यक्रम ("kostenlose Verkostung") छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Warum schließen die Marktstände heute früher als üblich?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil für den Nachmittag starker Regen angesagt ist.' },
                  { key: 'b', label: 'b', text: 'Weil mehrere Händler heute krank geworden sind.' },
                  { key: 'c', label: 'c', text: 'Weil später auf dem Platz ein Straßenfest aufgebaut wird.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Grund-Verwechslungs-Falle',
                  en: 'Wrong-Reason Trap',
                  ne: 'कारण साट्ने जाल',
                },
                evidence: 'da auf dem Münsterplatz am Nachmittag das jährliche Straßenfest aufgebaut wird, schließen heute alle Marktstände bereits um dreizehn Uhr',
                explain: {
                  en: 'Option c is the actual reason: the annual street festival is being set up in the square. The weather stays sunny, and only one beekeeper is sick.',
                  ne: 'विकल्प c सही कारण हो: दिउँसो त्यहाँ वार्षिक सडक महोत्सवको तयारी हुँदै छ। मौसम घमाइलो नै छ र एकजना मह बेच्ने मान्छे मात्र बिरामी परेका हुन्।',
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
          'Sie hören nun eine Begrüßung und Einführung auf einem Bio-Bauernhof mit Hofladen. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert der Rundgang über den Lindenhof?',
          options: [
            { key: 'a', text: 'Etwa eine halbe Stunde.' },
            { key: 'b', text: 'Etwa fünfzig Minuten.' },
            { key: 'c', text: 'Fast zwei Stunden.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung auf dem Bio-Hof',
            turns: [
              {
                speaker: 'Frau Berger (Hofleiterin)',
                gender: 'female',
                de: 'Schönen guten Tag und herzlich willkommen auf dem Bio-Bauernhof Lindenhof hier vor den Toren Tübingens! Ich bin Clara Berger und nehme Sie in den nächsten fünfzig Minuten mit durch unser Gewächshaus, unseren Kräutergarten und unseren Hofladen.',
                marks: [
                  ['Bio-Bauernhof Lindenhof', 'clue'],
                  ['fünfzig Minuten', 'clue'],
                ],
              },
              {
                speaker: 'Frau Berger (Hofleiterin)',
                gender: 'female',
                de: 'Wir starten gleich rechts im großen Gewächshaus, wo wir Tomaten, Paprika und Salate ganz ohne chemische Spritzmittel und mit gesammeltem Regenwasser anbauen. Fotos für den privaten Gebrauch sind dort natürlich erlaubt, und spezielle Schuhe brauchen Sie nicht. Eine wichtige Bitte habe ich aber: Pflücken Sie während des Rundgangs bitte kein Gemüse selbst von den Pflanzen – probieren dürfen Sie später reichlich im Laden.',
                marks: [
                  ['Fotos für den privaten Gebrauch sind dort natürlich erlaubt', 'trap'],
                  ['spezielle Schuhe brauchen Sie nicht', 'trap'],
                  ['Pflücken Sie während des Rundgangs bitte kein Gemüse selbst von den Pflanzen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Berger (Hofleiterin)',
                gender: 'female',
                de: 'Unser Herzstück ist der Hofladen im umgebauten Stall. Achtung, in einem älteren Flyer stand noch sonntags – tatsächlich haben wir dienstags bis samstags geöffnet. Dort verkaufen wir nicht nur unser eigenes Gemüse, sondern auch Bauernbrot, Joghurt und Bergkäse. Weil wir selbst keine eigene Käserei oder Großbäckerei betreiben, beziehen wir Brot und Käse direkt von benachbarten Familienbetrieben im Umkreis von höchstens dreißig Kilometern.',
                marks: [
                  ['dienstags bis samstags geöffnet', 'clue'],
                  ['keine eigene Käserei oder Großbäckerei betreiben', 'trap'],
                  ['beziehen wir Brot und Käse direkt von benachbarten Familienbetrieben im Umkreis von höchstens dreißig Kilometern', 'answer'],
                ],
              },
              {
                speaker: 'Frau Berger (Hofleiterin)',
                gender: 'female',
                de: 'Besonders stolz sind wir auf unsere neue „Retter-Kiste“, mit der wir Lebensmittelverschwendung stoppen. Jeden Freitagnachmittag ab sechzehn Uhr bieten wir dort krumme Möhren, kleine Äpfel oder besonders reife Tomaten mit leichten Schönheitsfehlern zum halben Preis an. Sie müssen dafür keine App herunterladen und nichts reservieren – kommen Sie einfach vorbei, solange der Vorrat reicht.',
                marks: [
                  ['Retter-Kiste', 'clue'],
                  ['krumme Möhren, kleine Äpfel oder besonders reife Tomaten mit leichten Schönheitsfehlern zum halben Preis an', 'answer'],
                  ['keine App herunterladen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Berger (Hofleiterin)',
                gender: 'female',
                de: 'Viele von Ihnen haben auch nach unserem Nachmittagsprogramm gefragt. Eigentlich wollten wir heute in der alten Scheune einen Kurs zum Backen von Sauerteigbrot anbieten. Weil unser Holzbackofen gestern jedoch einen Riss bekommen hat und gerade repariert wird, machen wir heute stattdessen im Gartenpavillon einen praxisnahen Kurs für frisches Basilikum-Pesto und Kräuterbutter.',
                marks: [
                  ['Kurs zum Backen von Sauerteigbrot', 'trap'],
                  ['Holzbackofen gestern jedoch einen Riss bekommen hat', 'clue'],
                  ['heute stattdessen im Gartenpavillon einen praxisnahen Kurs für frisches Basilikum-Pesto und Kräuterbutter', 'answer'],
                ],
              },
              {
                speaker: 'Frau Berger (Hofleiterin)',
                gender: 'female',
                de: 'Nach dem Rundgang laden wir Sie noch auf ein kostenloses Glas frisch gepressten Apfelsaft in unserem kleinen Hofcafé unter dem Nussbaum ein. Wer dazu ein Stück hausgemachten Zwetschgenkuchen möchte, zahlt dafür drei Euro fünfzig. Noch ein praktischer Hinweis zur Bezahlung: Im Hauptgebäude im Hofladen akzeptieren wir selbstverständlich Bankkarten, aber draußen am Stand des Hofcafés ist wegen des schwachen Mobilfunknetzes ausschließlich Barzahlung möglich.',
                marks: [
                  ['Im Hauptgebäude im Hofladen akzeptieren wir selbstverständlich Bankkarten', 'trap'],
                  ['draußen am Stand des Hofcafés ist wegen des schwachen Mobilfunknetzes ausschließlich Barzahlung möglich', 'answer'],
                ],
              },
              {
                speaker: 'Frau Berger (Hofleiterin)',
                gender: 'female',
                de: 'Wenn es jetzt keine Fragen mehr gibt, folgen Sie mir bitte einmal rechts am Kräuterbeet vorbei ins Gewächshaus!',
                marks: [
                  ['Kräuterbeet vorbei ins Gewächshaus', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worum bittet Frau Berger die Gäste vor dem Besuch des Gewächshauses?',
                options: [
                  { key: 'a', label: 'a', text: 'Während der Führung kein Gemüse selbst zu pflücken.' },
                  { key: 'b', label: 'b', text: 'Dort keine privaten Fotos zu machen.' },
                  { key: 'c', label: 'c', text: 'Vor dem Eintreten andere Schuhe anzuziehen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erlaubt-vs.-Verboten-Falle',
                  en: 'Allowed vs. Forbidden Trap',
                  ne: 'अनुमति र निषेध साट्ने जाल',
                },
                evidence: 'Pflücken Sie während des Rundgangs bitte kein Gemüse selbst von den Pflanzen',
                explain: {
                  en: 'Private photos are allowed and special shoes are not needed. The one rule is not to pick vegetables off the plants yourself during the tour.',
                  ne: 'निजी फोटो खिच्न पाइन्छ र छुट्टै जुत्ता पनि चाहिँदैन। मुख्य अनुरोधचाहिँ भ्रमणका बेला आफैँ तरकारी नटिप्नुहोस् भन्ने हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Woher kommen das Brot und der Käse im Hofladen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie werden in der eigenen Käserei und Bäckerei des Lindenhofs hergestellt.' },
                  { key: 'b', label: 'b', text: 'Sie werden aus einem überregionalen Bio-Großlager geliefert.' },
                  { key: 'c', label: 'c', text: 'Sie stammen von benachbarten Familienbetrieben aus der Umgebung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Eigenproduktion-vs.-Partner-Falle',
                  en: 'Own-Made vs. Partner-Farm Trap',
                  ne: 'आफ्नै उत्पादन र छिमेकी फार्मको जाल',
                },
                evidence: 'beziehen wir Brot und Käse direkt von benachbarten Familienbetrieben im Umkreis von höchstens dreißig Kilometern',
                explain: {
                  en: 'Lindenhof does not have its own cheese dairy or bakery; instead they source bread and cheese from neighboring family farms within 30 km.',
                  ne: 'लिन्डेनहोफको आफ्नै डेरी वा बेकरी छैन; बरु ३० किमि भित्रका छिमेकी पारिवारिक फार्मबाट रोटी र चिज ल्याइन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was ist das Besondere an der „Retter-Kiste“ am Freitagnachmittag?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie muss einen Tag vorher über eine Smartphone-App bestellt werden.' },
                  { key: 'b', label: 'b', text: 'Gemüse mit kleinen Schönheitsfehlern kostet dort nur die Hälfte.' },
                  { key: 'c', label: 'c', text: 'Sie wird am Freitag kostenlos an alle Besucher verteilt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Preis-und-App-Falle',
                  en: 'Discount vs. App Trap',
                  ne: 'छुट र एपको जाल',
                },
                evidence: 'krumme Möhren, kleine Äpfel oder besonders reife Tomaten mit leichten Schönheitsfehlern zum halben Preis an',
                explain: {
                  en: 'Misshapen or extra-ripe produce is sold at half price ("zum halben Preis"), and no app or pre-order is needed.',
                  ne: 'बाङ्गो-टिङ्गो वा अलि बढी पाकेको तरकारी-फलफूल आधा दाममा ("zum halben Preis") बेचिन्छ र यसको लागि कुनै एप चाहिँदैन।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welcher Workshop findet heute Nachmittag anstelle des Brotbackens statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Kurs für frisches Pesto und Kräuterbutter.' },
                  { key: 'b', label: 'b', text: 'Ein Kurs zum Backen von Zwetschgenkuchen.' },
                  { key: 'c', label: 'c', text: 'Ein Vortrag über den Bau von Holzbacköfen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ersatzprogramm-Falle',
                  en: 'Replacement-Event Trap',
                  ne: 'वैकल्पिक कार्यक्रमको जाल',
                },
                evidence: 'machen wir heute stattdessen im Gartenpavillon einen praxisnahen Kurs für frisches Basilikum-Pesto und Kräuterbutter',
                explain: {
                  en: 'Because the wood-fired bread oven cracked, the sourdough class is replaced today ("stattdessen") by a hands-on basil pesto and herb butter workshop.',
                  ne: 'रोटी पोल्ने ओभन चर्किएकाले आज त्यसको सट्टा ("stattdessen") ताजा पेस्टो र हर्ब बटर बनाउने कार्यशाला हुन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie kann man draußen am Stand des Hofcafés bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Bequem mit Bankkarte oder Smartphone.' },
                  { key: 'b', label: 'b', text: 'Gar nicht, da Kaffee und Kuchen heute gratis sind.' },
                  { key: 'c', label: 'c', text: 'Ausschließlich mit Bargeld.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ort-Verwechslungs-Falle',
                  en: 'Shop vs. Outdoor-Stand Trap',
                  ne: 'मुख्य पसल र बाहिरी स्टल साट्ने जाल',
                },
                evidence: 'draußen am Stand des Hofcafés ist wegen des schwachen Mobilfunknetzes ausschließlich Barzahlung möglich',
                explain: {
                  en: 'Bank cards work inside the main farm shop, NOT at the outdoor café stand, where weak mobile signal means cash only ("ausschließlich Barzahlung"). Only apple juice is free, while cake costs 3.50 €.',
                  ne: 'कार्ड त मुख्य पसलभित्र मात्र चल्छ; बाहिर क्याफे स्टलमा नेटवर्क कमजोर भएकाले नगद मात्र ("ausschließlich Barzahlung") चल्छ।',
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
          'Sie hören ein Gespräch zwischen zwei Bekannten, die sich am Rand eines Wochenmarkts begegnen und über ihre Essgewohnheiten sprechen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi und Philipp treffen sich zufällig nach dem Einkaufen am Wochenmarkt.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Hallo Lakshmi! Was für ein riesiger Korb voller Gemüse – kaufst du auf dem Wochenmarkt heute gleich für ein ganzes Restaurant ein?',
                marks: [
                  ['auf dem Wochenmarkt', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hi Philipp! Haha, schön wär’s – das reicht einfach für meine ganze Woche. Ich koche jetzt wieder fast alles selbst. Im letzten Semester hatte ich wegen der Prüfungen so viel Stress, dass ich drei- bis viermal pro Woche beim Lieferdienst bestellt habe. Das war am Ende schweineteuer und richtig ungesund.',
                marks: [
                  ['koche jetzt wieder fast alles selbst', 'trap'],
                  ['Im letzten Semester hatte ich wegen der Prüfungen so viel Stress, dass ich drei- bis viermal pro Woche beim Lieferdienst bestellt habe', 'answer'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Oh, das kenne ich leider nur zu gut! Wenn ich abends erst nach neunzehn Uhr aus der Agentur komme, habe ich meistens null Lust, noch Zwiebeln zu schneiden und danach die ganze Küche aufzuräumen. Wie schaffst du das neben dem Studium?',
                marks: [
                  ['abends erst nach neunzehn Uhr', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Mein Trick ist einfaches Vorkochen am Sonntagnachmittag! Ich mache einen großen Topf nepalesische Linsensuppe und ofengeröstetes Gemüse für drei Tage auf einmal. Unter der Woche muss ich abends dann nur noch kurz Reis kochen und alles fünf Minuten aufwärmen.',
                marks: [
                  ['einfaches Vorkochen am Sonntagnachmittag', 'answer'],
                  ['für drei Tage auf einmal', 'answer'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Das klingt total vernünftig! Sag mal, in deinem Korb sehe ich gar kein Fleisch – lebst du inzwischen komplett vegan?',
                marks: [
                  ['komplett vegan', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, ganz vegan nicht. Ich esse meistens vegetarisch, auch in der Uni-Mensa, weil die Gemüsegerichte dort wirklich lecker sind. Aber auf Joghurt, Käse und gelegentlich ein Frühstücksei möchte ich ehrlich gesagt nicht verzichten.',
                marks: [
                  ['Nein, ganz vegan nicht.', 'answer'],
                  ['auf Joghurt, Käse und gelegentlich ein Frühstücksei möchte ich ehrlich gesagt nicht verzichten', 'answer'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Verstehe! Übrigens, kennst du schon den neuen Fairteiler-Schrank drüben beim Stadtteilzentrum? Ich engagiere mich dort seit letztem Monat bei einer Foodsharing-Gruppe, die abends übrig gebliebenes Brot und Obst von Bäckereien einsammelt.',
                marks: [
                  ['Fairteiler-Schrank', 'clue'],
                  ['Foodsharing-Gruppe', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Wie toll ist das denn! Aber muss man dafür Mitglied in eurem Verein sein oder einen Studierendenausweis zeigen, wenn man dort etwas mitnehmen möchte?',
                marks: [
                  ['Mitglied in eurem Verein', 'trap'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Überhaupt nicht! Aus dem öffentlichen Schrank darf wirklich jede Person kostenlos Lebensmittel mitnehmen, ganz ohne Anmeldung oder Ausweis. Nur wer selbst bei Supermärkten Kisten abholen will, macht vorher ein kurzes Online-Quiz zu den Hygieneregeln.',
                marks: [
                  ['Aus dem öffentlichen Schrank darf wirklich jede Person kostenlos Lebensmittel mitnehmen, ganz ohne Anmeldung oder Ausweis', 'answer'],
                  ['kurzes Online-Quiz', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Super, da schaue ich nächste Woche auf jeden Fall mal vorbei! Und willst du eigentlich selbst auch wieder öfter am Herd stehen, statt ständig Pizza zu bestellen?',
                marks: [
                  ['öfter am Herd stehen', 'clue'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Auf jeden Fall! Ich habe mich sogar für nächsten Monat bei der Volkshochschule zu einem Kochkurs angemeldet. Ich will gar kein Spitzenkoch werden, sondern einfach fünf schnelle Gerichte lernen, die nach Feierabend in zwanzig Minuten fertig sind.',
                marks: [
                  ['bei der Volkshochschule zu einem Kochkurs angemeldet', 'clue'],
                  ['fünf schnelle Gerichte lernen, die nach Feierabend in zwanzig Minuten fertig sind', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Richtig gute Idee! Ich koche zwar gern, aber in meiner WG treffen wir uns leider fast nie gemeinsam zum Kochen, weil meine beiden Mitbewohner ganz andere Arbeitszeiten haben als ich. Da fehlt mir manchmal das gemeinsame Abendessen mit meiner Familie in Kathmandu.',
                marks: [
                  ['in meiner WG treffen wir uns leider fast nie gemeinsam zum Kochen', 'answer'],
                  ['gemeinsame Abendessen mit meiner Familie in Kathmandu', 'trap'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Weißt du was? Lass uns das doch sofort ändern! Kommst du am kommenden Sonntag um fünfzehn Uhr zu mir? Meine Küche ist ziemlich groß: Du zeigst mir, wie man nepalesische Gemüsemomos faltet, ich besorge vorher frische Zutaten und kümmere mich um den Nachtisch.',
                marks: [
                  ['am kommenden Sonntag um fünfzehn Uhr zu mir', 'answer'],
                  ['Meine Küche ist ziemlich groß: Du zeigst mir, wie man nepalesische Gemüsemomos faltet', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh ja, sehr gern! Ich bringe meine eigenen Gewürze mit. Dann bis Sonntag bei dir, Philipp!',
                marks: [
                  ['bis Sonntag bei dir', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Im letzten Semester hat Lakshmi fast jeden Tag selbst frisch gekocht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Falle',
                  en: 'Now vs. Last-Semester Trap',
                  ne: 'अहिले र अघिल्लो सेमेस्टर साट्ने जाल',
                },
                evidence: 'Im letzten Semester hatte ich wegen der Prüfungen so viel Stress, dass ich drei- bis viermal pro Woche beim Lieferdienst bestellt habe',
                explain: {
                  en: 'She cooks almost everything herself NOW, not last semester — during last semester’s exams she ordered delivery three to four times a week.',
                  ne: 'अहिले पो उनी आफैँ पकाउँछिन्; अघिल्लो सेमेस्टरमा त परीक्षाको चापले हप्तामा ३–४ पटक डेलिभरी अर्डर गर्थिन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Lakshmi bereitet am Sonntag oft größere Portionen vor, um unter der Woche Zeit zu sparen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Alltags-Paraphrase',
                  en: 'Paraphrase Match (Vorkochen)',
                  ne: 'समानार्थी मिलान (Vorkochen)',
                },
                evidence: 'Mein Trick ist einfaches Vorkochen am Sonntagnachmittag! Ich mache einen großen Topf nepalesische Linsensuppe und ofengeröstetes Gemüse für drei Tage auf einmal.',
                explain: {
                  en: 'Lakshmi meal-preps ("Vorkochen") a big pot of lentil soup and roasted vegetables on Sunday afternoon for three days so weekday dinners take five minutes.',
                  ne: 'लक्ष्मी आइतबार दिउँसो नै तीन दिनलाई पुग्ने दाल र तरकारी पकाएर राख्छिन् ताकि हप्ताको बीचमा समय बचोस्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Lakshmi ernährt sich zurzeit streng vegan.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vegetarisch-vs.-Vegan-Falle',
                  en: 'Vegetarian vs. Vegan Trap',
                  ne: 'शाकाहारी र भिगनबीचको जाल',
                },
                evidence: 'Nein, ganz vegan nicht. Ich esse meistens vegetarisch',
                explain: {
                  en: 'She eats mostly vegetarian, not strictly vegan — she still enjoys yogurt, cheese, and occasional eggs.',
                  ne: 'उनी पूरै भिगन होइनन् ("ganz vegan nicht"); प्रायः शाकाहारी खान्छिन् र दही, चिज तथा कहिलेकाहीँ अन्डा पनि खान्छिन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Jeder darf sich ohne vorherige Anmeldung kostenlos Essen aus dem Fairteiler-Schrank nehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Regel-Bestätigung',
                  en: 'Open-Access Rule Check',
                  ne: 'खुला नियम पुष्टि',
                },
                evidence: 'Aus dem öffentlichen Schrank darf wirklich jede Person kostenlos Lebensmittel mitnehmen, ganz ohne Anmeldung oder Ausweis.',
                explain: {
                  en: 'Philipp confirms anyone can take food for free with no registration or ID; the online quiz is only for volunteers collecting directly from supermarkets.',
                  ne: 'फिलिपले दर्ता वा परिचयपत्रबिनै जोकोहीले निःशुल्क खाना लिन पाउँछ भनी स्पष्ट पारेका छन्; अनलाइन क्विज त पसलबाट सामान उठाउने स्वयंसेवकका लागि मात्र हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Philipp möchte in einem Kochkurs lernen, wie man abends schnell etwas kocht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ziel-Übereinstimmung',
                  en: 'Goal Match',
                  ne: 'उद्देश्य मिलान',
                },
                evidence: 'fünf schnelle Gerichte lernen, die nach Feierabend in zwanzig Minuten fertig sind',
                explain: {
                  en: 'Philipp signed up for a VHS cooking course specifically to learn five quick 20-minute weeknight meals after work ("nach Feierabend").',
                  ne: 'फिलिपले काम सकिएपछि २० मिनेटमै पाक्ने पाँचवटा छिटो परिकार सिक्न VHS मा कक्षामै नाम लेखाएका छन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Lakshmi kocht in ihrer Wohngemeinschaft fast jeden Abend mit ihren Mitbewohnern zusammen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Häufigkeits-Gegenteil-Falle',
                  en: 'Almost-Never vs. Almost-Daily Trap',
                  ne: 'प्रायः सधैँ र कहिल्यै नहुने उल्टो जाल',
                },
                evidence: 'in meiner WG treffen wir uns leider fast nie gemeinsam zum Kochen, weil meine beiden Mitbewohner ganz andere Arbeitszeiten haben als ich',
                explain: {
                  en: 'She says the exact opposite: because of conflicting work schedules, they almost never ("fast nie") cook together in her shared flat.',
                  ne: 'ठिक उल्टो कुरा छ: कामको समय नमिल्ने भएकाले फ्ल्याटका साथीहरूसँग उनी प्रायः कहिल्यै ("fast nie") सँगै पकाउँदिनन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Am kommenden Sonntag wollen die beiden zusammen in Philipps Wohnung kochen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Verabredungs-Prüfung',
                  en: 'Plan Confirmation',
                  ne: 'योजना पुष्टि',
                },
                evidence: 'Kommst du am kommenden Sonntag um fünfzehn Uhr zu mir? Meine Küche ist ziemlich groß: Du zeigst mir, wie man nepalesische Gemüsemomos faltet',
                explain: {
                  en: 'They agree to meet next Sunday at 15:00 in Philipp’s larger kitchen to make vegetable momos together.',
                  ne: 'अर्को आइतबार दिउँसो ३ बजे फिलिपको ठूलो भान्सामा भेटेर सँगै भेजिटेबल मोमो बनाउने पक्का हुन्छ।',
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
          'Sie hören nun eine Gesprächsrunde im Radio zum Thema „Vegetarische Kantinen – sinnvoller Wandel oder Bevormundung?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Herr Wendt (b) oder Frau Dr. Al-Mansoor (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In immer mehr deutschen Kantinen stehen fleischlose Gerichte inzwischen an erster Stelle.',
          options: [
            { key: 'a', text: 'Moderatorin Kerstin Mai' },
            { key: 'b', text: 'Tobias Wendt' },
            { key: 'c', text: 'Dr. Amira Al-Mansoor' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Kerstin Mai)',
                gender: 'female',
                de: 'Willkommen bei „Mahlzeit und Gesellschaft“ auf Radio Südwest! In immer mehr deutschen Kantinen und Mensen stehen fleischlose Gerichte inzwischen an erster Stelle auf dem Speiseplan. Ist das ein vernünftiger Schritt für Gesundheit und Klima oder bevormundet man damit die Gäste? Darüber diskutiere ich heute mit Tobias Wendt, dem Leiter einer großen Betriebskantine, und mit der Ernährungswissenschaftlerin Dr. Amira Al-Mansoor. Herzlich willkommen!',
                marks: [
                  ['stehen fleischlose Gerichte inzwischen an erster Stelle auf dem Speiseplan', 'clue'],
                ],
              },
              {
                speaker: 'Tobias Wendt',
                gender: 'male',
                de: 'Guten Tag! Ich sehe den Wandel bei uns täglich an der Essensausgabe. Vor zwei Jahren haben wir das Angebot umgestellt: Statt drei Fleischgerichten gibt es nur noch eines, dafür drei abwechslungsreiche vegetarische Menüs zu einem günstigeren Preis. Und wissen Sie was? Rund siebzig Prozent unserer Belegschaft wählen die fleischlosen Gerichte heute ganz freiwillig, sobald sie gut gewürzt und günstiger sind.',
                marks: [
                  ['Rund siebzig Prozent unserer Belegschaft wählen die fleischlosen Gerichte heute ganz freiwillig, sobald sie gut gewürzt und günstiger sind', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Al-Mansoor',
                gender: 'female',
                de: 'Das freut mich als Wissenschaftlerin enorm, Herr Wendt! Denn die Zahlen sind eindeutig: Im Durchschnitt wird in Deutschland immer noch fast doppelt so viel Fleisch gegessen, wie medizinische Fachgesellschaften für eine gesunde Ernährung empfehlen. Gemeinschaftsküchen erreichen täglich Millionen Menschen und tragen deshalb eine echte Verantwortung.',
                marks: [
                  ['Im Durchschnitt wird in Deutschland immer noch fast doppelt so viel Fleisch gegessen, wie medizinische Fachgesellschaften für eine gesunde Ernährung empfehlen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Mai)',
                gender: 'female',
                de: 'Aber genau da haken unsere Hörerinnen und Hörer ein. In den Mails vor der Sendung haben viele geschrieben, dass sie in ihrer kurzen Mittagspause selbst über ihren Teller entscheiden möchten und strikte Fleischverbote als Bevormundung empfinden.',
                marks: [
                  ['viele geschrieben, dass sie in ihrer kurzen Mittagspause selbst über ihren Teller entscheiden möchten und strikte Fleischverbote als Bevormundung empfinden', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Wendt',
                gender: 'male',
                de: 'Diesen Ärger verstehe ich sogar sehr gut! Zwang sorgt in einer Kantine nur für schlechte Laune. Das eigentliche Problem liegt meiner Erfahrung nach woanders: Viele Großküchen kochen vegetarisch noch viel zu langweilig. Köchinnen und Köche in Betriebsküchen brauchen dringend bessere Weiterbildungen, wie man Gemüse, Hülsenfrüchte und Kräuter richtig schmackhaft zubereitet.',
                marks: [
                  ['Köchinnen und Köche in Betriebsküchen brauchen dringend bessere Weiterbildungen, wie man Gemüse, Hülsenfrüchte und Kräuter richtig schmackhaft zubereitet', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Al-Mansoor',
                gender: 'female',
                de: 'Absolut, der Geschmack entscheidet! Und es gibt noch einen praktischen Vorteil, der besonders für Schulen und Kitas zählt: Wenn Küchen weniger teures Fleisch einkaufen und stattdessen öfter regionale Linsen, Bohnen und saisonales Gemüse kochen, sparen sie spürbar Geld – und können davon hochwertigere Bio-Zutaten finanzieren.',
                marks: [
                  ['Wenn Küchen weniger teures Fleisch einkaufen', 'clue'],
                  ['sparen sie spürbar Geld – und können davon hochwertigere Bio-Zutaten finanzieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Mai)',
                gender: 'female',
                de: 'Stichwort Schule, Frau Dr. Al-Mansoor: Gerade bei älteren Schülerinnen und Schülern hört man oft die Sorge, dass Jugendliche bei einer rein vegetarischen Schulmensa einfach die Straße überqueren und sich in der Pause Fast Food oder eine Currywurst beim Imbiss holen.',
                marks: [
                  ['dass Jugendliche bei einer rein vegetarischen Schulmensa einfach die Straße überqueren und sich in der Pause Fast Food oder eine Currywurst beim Imbiss holen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Al-Mansoor',
                gender: 'female',
                de: 'Die Gefahr gibt es tatsächlich, wenn man über die Köpfe der Jugendlichen hinweg entscheidet. Unsere Projekte zeigen aber das genaue Gegenteil, sobald man sie einbezieht: Kinder und Jugendliche probieren unbekannte gesunde Gerichte viel lieber, wenn sie in einem kleinen Mensa-Rat beim Speiseplan mitreden und Rezepte vorher testen dürfen.',
                marks: [
                  ['Kinder und Jugendliche probieren unbekannte gesunde Gerichte viel lieber, wenn sie in einem kleinen Mensa-Rat beim Speiseplan mitreden', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Wendt',
                gender: 'male',
                de: 'Das deckt sich eins zu eins mit unseren Erfahrungen bei Erwachsenen! Als wir einmal ohne Vorankündigung einen komplett fleischfreien Tag eingeführt haben, gab es sofort Beschwerden. Seit wir neue Gerichte offen ankündigen und am Eingang kleine Probierlöffel anbieten, sind die Gäste richtig neugierig geworden.',
                marks: [
                  ['kleine Probierlöffel anbieten', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Mai)',
                gender: 'female',
                de: 'Noch ein riesiges Thema in jeder Kantine ist der volle Mülleimer am Ende der Mittagszeit. Wie gehen Sie damit um, Herr Wendt?',
                marks: [
                  ['volle Mülleimer am Ende der Mittagszeit', 'clue'],
                ],
              },
              {
                speaker: 'Tobias Wendt',
                gender: 'male',
                de: 'Das ist für mich sogar die größte tägliche Aufgabe! Gerade weil viele Mitarbeitende heute im Homeoffice arbeiten, schwanken die Gästezahlen extrem. Seit wir eine einfache Vorbestell-App nutzen, über die man morgens sein Mittagessen anklickt, haben wir die Lebensmittelabfälle in unserer Küche fast halbiert.',
                marks: [
                  ['Seit wir eine einfache Vorbestell-App nutzen, über die man morgens sein Mittagessen anklickt, haben wir die Lebensmittelabfälle in unserer Küche fast halbiert', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Al-Mansoor',
                gender: 'female',
                de: 'Genau solche klugen Systeme brauchen wir überall! Denn jedes gerettete Essen spart Energie, Wasser und Geld – ganz unabhängig davon, ob es vegetarisch ist oder nicht.',
                marks: [
                  ['jedes gerettete Essen spart Energie, Wasser und Geld', 'clue'],
                ],
              },
              {
                speaker: 'Tobias Wendt',
                gender: 'male',
                de: 'Dem schließe ich mich komplett an: Mit gutem Geschmack und cleverer Planung überzeugt man viel mehr Menschen als mit strengen Verboten.',
                marks: [
                  ['Mit gutem Geschmack und cleverer Planung', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Mai)',
                gender: 'female',
                de: 'Ein wunderbares Fazit! Vielen Dank an Frau Dr. Al-Mansoor und Herrn Wendt für diese lebhafte Runde. Alle Rezeptideen und Tipps aus der Sendung finden Sie wie immer online.',
                marks: [
                  ['Alle Rezeptideen und Tipps aus der Sendung', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Wenn fleischlose Gerichte lecker gewürzt und preiswerter sind, greifen viele Kantinengäste von selbst dazu.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'Rund siebzig Prozent unserer Belegschaft wählen die fleischlosen Gerichte heute ganz freiwillig, sobald sie gut gewürzt und günstiger sind',
                explain: {
                  en: 'Canteen director Tobias Wendt reports that roughly 70% of staff freely pick vegetarian meals once they taste great and cost less.',
                  ne: 'क्यान्टिन प्रमुख टोबियास वेन्टले स्वादिलो र सस्तो भएपछि करिब ७०% कर्मचारीले आफैँ शाकाहारी खाना रोज्ने गरेको बताउँछन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Menschen in Deutschland essen im Schnitt wesentlich mehr Fleisch, als aus medizinischer Sicht ratsam ist.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Experten-Aussage',
                  en: 'Researcher Attribution',
                  ne: 'विज्ञको भनाइ पहिचान',
                },
                evidence: 'Im Durchschnitt wird in Deutschland immer noch fast doppelt so viel Fleisch gegessen, wie medizinische Fachgesellschaften für eine gesunde Ernährung empfehlen',
                explain: {
                  en: 'Nutrition researcher Dr. Amira Al-Mansoor cites the figure that Germans still eat nearly twice the medically recommended amount of meat.',
                  ne: 'पोषणविद् डा. अमिरा अल-मन्सुरले जर्मनीमा चिकित्सकले सुझाएभन्दा झन्डै दोब्बर मासु खाइने तथ्याङ्क बताउँछिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Viele Menschen lehnen strenge Fleischverbote ab, weil sie beim Mittagessen frei wählen möchten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Einwand',
                  en: 'Host-Cited Listener View',
                  ne: 'प्रस्तोताले सुनाएको श्रोताको विचार',
                },
                evidence: 'dass sie in ihrer kurzen Mittagspause selbst über ihren Teller entscheiden möchten und strikte Fleischverbote als Bevormundung empfinden',
                explain: {
                  en: 'Host Kerstin Mai brings in the listener emails stating that workers want to choose freely during lunch and dislike strict bans.',
                  ne: 'प्रस्तोता केर्स्टिन माईले श्रोताहरूका इमेल उद्धृत गर्दै दिउँसोको खाजामा आफैँ रोज्न पाउनुपर्छ र कडा प्रतिबन्ध ठीक होइन भन्ने विचार राख्छिन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Das Küchenpersonal in Kantinen sollte gezielt geschult werden, um Gemüsegerichte köstlicher zu kochen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Forderung',
                  en: 'Chef-Training Point',
                  ne: 'भान्से तालिमको सुझाव',
                },
                evidence: 'Köchinnen und Köche in Betriebsküchen brauchen dringend bessere Weiterbildungen, wie man Gemüse, Hülsenfrüchte und Kräuter richtig schmackhaft zubereitet',
                explain: {
                  en: 'Tobias Wendt argues that boring canteen cooking is the real issue and calls for better training in cooking vegetables, legumes, and herbs.',
                  ne: 'टोबियास वेन्टले निरस पाककलालाई खास समस्या भन्दै तरकारी र गेडागुडी स्वादिलो बनाउने तालिम दिनुपर्ने बताउँछन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wer in der Küche weniger Fleisch kauft, hat mehr Geld für bessere Bio-Produkte übrig.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Budget-Argument',
                  en: 'Budget-Reallocation Point',
                  ne: 'बजेट बचतको तर्क',
                },
                evidence: 'sparen sie spürbar Geld – und können davon hochwertigere Bio-Zutaten finanzieren',
                explain: {
                  en: 'Dr. Al-Mansoor points out that schools and daycares save real money by buying less meat and can invest those savings into higher-quality organic ingredients.',
                  ne: 'डा. अल-मन्सुरले मासु कम किन्दा बचत हुने पैसाले स्कुलको भान्सामा अझ गुणस्तरीय अर्गानिक सामग्री किन्न सकिने बताउँछिन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wenn Schulmensen gar kein Fleisch mehr servieren, könnten Jugendliche stattdessen am Imbiss Fast Food kaufen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kritische-Rückfrage',
                  en: 'Host Counter-Question',
                  ne: 'प्रस्तोताको प्रतिप्रश्न',
                },
                evidence: 'dass Jugendliche bei einer rein vegetarischen Schulmensa einfach die Straße überqueren und sich in der Pause Fast Food oder eine Currywurst beim Imbiss holen',
                explain: {
                  en: 'Host Kerstin Mai raises this common worry directly to Dr. Al-Mansoor about teenagers leaving the school canteen for nearby fast food.',
                  ne: 'प्रस्तोता केर्स्टिन माईले पूरै शाकाहारी मेनु भएमा किशोरकिशोरी बाहिर गएर फास्ट फुड खान सक्छन् भन्ने चिन्ता उठाउँछिन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Jugendliche testen neue gesunde Speisen eher, wenn sie den Speiseplan mitgestalten können.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Mitbestimmungs-Argument',
                  en: 'Student-Voice Point',
                  ne: 'विद्यार्थी सहभागिताको तर्क',
                },
                evidence: 'Kinder und Jugendliche probieren unbekannte gesunde Gerichte viel lieber, wenn sie in einem kleinen Mensa-Rat beim Speiseplan mitreden',
                explain: {
                  en: 'Dr. Al-Mansoor explains from her projects that letting pupils join a canteen council ("Mensa-Rat") makes them much more open to trying new healthy dishes.',
                  ne: 'डा. अल-मन्सुरले मेनु बनाउने समितिमा सहभागी गराएपछि विद्यार्थीहरू नयाँ स्वस्थ परिकार चाख्न बढी उत्सुक हुन्छन् भनी बताउँछिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Durch eine digitale Vorbestellung am Morgen muss in der Kantine viel weniger Essen weggeworfen werden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Mai' },
                  { key: 'b', label: 'b', text: 'Tobias Wendt' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Lösung',
                  en: 'Kitchen-Waste Solution',
                  ne: 'खाना खेर फाल्न रोक्ने उपाय',
                },
                evidence: 'Seit wir eine einfache Vorbestell-App nutzen, über die man morgens sein Mittagessen anklickt, haben wir die Lebensmittelabfälle in unserer Küche fast halbiert',
                explain: {
                  en: 'Tobias Wendt explains that a simple morning pre-order app helped his canteen cut food waste nearly in half despite unpredictable home-office attendance.',
                  ne: 'टोबियास वेन्टले बिहानै एपमार्फत खाना प्रि-अर्डर गर्ने व्यवस्था गरेपछि भान्सामा खेर जाने खाना झन्डै आधा घटेको अनुभव सुनाउँछन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über einen einmonatigen Selbstversuch ohne Essenslieferdienste. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Miriam hat vier Wochen lang getestet, wie der Alltag ohne Lieferdienste funktioniert.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'kuechen-tagebuch.de/vier-wochen-ohne-lieferdienst',
            subhead: 'Von Miriam Hofstetter · 12. Oktober · Kategorie: Alltag & Ernährung',
            paragraphs: [
              {
                de: 'Hallo zusammen! Gestern ist mein kleiner Selbstversuch zu Ende gegangen: Vier Wochen lang wollte ich komplett auf Essenslieferdienste und fertige Tiefkühlgerichte verzichten. Einige Kollegen im Büro vermuteten sofort, dass ich vor dem Urlaub unbedingt abnehmen wollte. Tatsächlich war der Auslöser viel profaner: Als ich Ende August meine Kontoauszüge prüfte, war ich völlig schockiert, weil allein für gelieferte Pizza, Burger und Nudeln über dreihundertzwanzig Euro weg waren.',
                marks: [
                  ['dass ich vor dem Urlaub unbedingt abnehmen wollte', 'trap'],
                  ['war ich völlig schockiert, weil allein für gelieferte Pizza, Burger und Nudeln über dreihundertzwanzig Euro weg waren', 'answer'],
                ],
              },
              {
                de: 'Die erste Woche war ehrlich gesagt ziemlich holprig. Am Dienstagabend stand ich um neunzehn Uhr hungrig vor einem fast leeren Kühlschrank, weil ich einfach ohne festen Plan losgelegt hatte. Die Rettung fand ich am nächsten Tag auf dem Rückweg von der Arbeit: Nur zwei Fahrradminuten abseits meiner Strecke liegt ein kleiner Familien-Hofladen, in dem saisonale Möhren, Kartoffeln und frischer Spinat sogar günstiger sind als im großen Stadtsupermarkt.',
                marks: [
                  ['Die erste Woche war ehrlich gesagt ziemlich holprig.', 'answer'],
                  ['weil ich einfach ohne festen Plan losgelegt hatte', 'answer'],
                  ['ein kleiner Familien-Hofladen', 'clue'],
                ],
              },
              {
                de: 'Damit mir das abendliche Chaos nicht noch einmal passiert, habe ich mir eine einfache Routine angewöhnt. Jeden Sonntag schreibe ich in zehn Minuten auf, was es an den nächsten vier Tagen gibt, und koche abends bewusst doppelte Portionen. Was im Topf übrig bleibt, packe ich direkt in eine Glasdose und nehme es am nächsten Mittag mit ins Büro – dort schmeckt es viel besser als die trockenen Brötchen vom Bäcker nebenan.',
                marks: [
                  ['koche abends bewusst doppelte Portionen', 'clue'],
                  ['packe ich direkt in eine Glasdose und nehme es am nächsten Mittag mit ins Büro', 'answer'],
                ],
              },
              {
                de: 'Überrascht hat mich noch ein ganz anderer Effekt: Früher habe ich mein bestelltes Essen fast immer allein vor dem Laptop gegessen und dabei nebenher Mails gelesen. In den letzten vier Wochen habe ich den Computer beim Essen komplett ausgeschaltet, lieber in Ruhe am Küchentisch gegessen und sogar zweimal meine Nachbarn eingeladen, um zusammen einen großen Topf Kürbissuppe und frisch gebackenes Fladenbrot zu teilen. Dabei haben wir nicht nur gelacht, sondern auch gleich tolle Rezepte ausgetauscht.',
                marks: [
                  ['Früher habe ich mein bestelltes Essen fast immer allein vor dem Laptop gegessen', 'trap'],
                  ['habe ich den Computer beim Essen komplett ausgeschaltet, lieber in Ruhe am Küchentisch gegessen und sogar zweimal meine Nachbarn eingeladen', 'answer'],
                ],
              },
              {
                de: 'Und jetzt Hand aufs Herz: Habe ich den ganzen Monat eisern durchgehalten? Fast! Am neunzehnten Tag fiel meine S-Bahn aus, ich kam völlig erschöpft erst um halb elf nach Hause und bin dann tatsächlich einmal schwach geworden und habe mir eine warme Nudelsuppe bestellt. Darüber habe ich mich aber nicht geärgert – ein kleiner Ausrutscher macht ein gutes Experiment schließlich nicht kaputt.',
                marks: [
                  ['Habe ich den ganzen Monat eisern durchgehalten? Fast!', 'clue'],
                  ['bin dann tatsächlich einmal schwach geworden und habe mir eine warme Nudelsuppe bestellt', 'answer'],
                ],
              },
              {
                de: 'Mein Fazit nach achtundzwanzig Tagen fällt eindeutig positiv aus: Obwohl ich beim Hofladen und auf dem Markt sehr hochwertig eingekauft habe, lagen meine gesamten Essensausgaben am Monatsende fast einhundertneunzig Euro niedriger als im Monat davor. Außerdem musste ich kaum verdorbenes Gemüse wegwerfen. Löschen werde ich die Liefer-App trotzdem nicht – aber statt viermal pro Woche bestelle ich jetzt höchstens noch an einem verregneten Freitagabend im Monat.',
                marks: [
                  ['lagen meine gesamten Essensausgaben am Monatsende fast einhundertneunzig Euro niedriger als im Monat davor', 'answer'],
                  ['Löschen werde ich die Liefer-App trotzdem nicht', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Miriam hat den Selbstversuch gestartet, um vor ihrem Urlaub Gewicht zu verlieren.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Fremdvermutungs-Falle',
              en: 'Others’-Guess vs. Real-Reason Trap',
              ne: 'अरूको अनुमान र असली कारणको जाल',
            },
            evidence: 'war ich völlig schockiert, weil allein für gelieferte Pizza, Burger und Nudeln über dreihundertzwanzig Euro weg waren',
            explain: {
              en: 'Losing weight was only what her coworkers guessed ("vermuteten"). Her real reason was shock over spending more than 320 € on delivery food in one month.',
              ne: 'तौल घटाउने कुरा त अफिसका साथीहरूको अनुमान मात्र थियो ("vermuteten")। खास कारणचाहिँ एकै महिनामा डेलिभरीमा ३२० युरोभन्दा बढी खर्च भएको देखेर अचम्म लाग्नु थियो।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Zu Beginn des Experiments hatte Miriam Schwierigkeiten, weil sie nicht genug vorgeplant hatte.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Sinngemäße-Bestätigung',
              en: 'Paraphrase Match (holprig = Schwierigkeiten)',
              ne: 'समानार्थी मिलान (holprig = कठिनाइ)',
            },
            evidence: 'Die erste Woche war ehrlich gesagt ziemlich holprig. Am Dienstagabend stand ich um neunzehn Uhr hungrig vor einem fast leeren Kühlschrank, weil ich einfach ohne festen Plan losgelegt hatte.',
            explain: {
              en: 'Her first week was bumpy ("holprig") and she ended up in front of an empty fridge on Tuesday because she started without a concrete plan.',
              ne: 'कुनै योजनाबिना सुरु गरेकाले पहिलो हप्ता निकै अलमल ("holprig") भयो र मङ्गलबार साँझ खाली फ्रिजअगाडि उभिनुपर्‍यो।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Miriam nimmt Reste ihres selbst gekochten Abendessens mit zur Arbeit.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Alltags-Übereinstimmung',
              en: 'Direct-Routine Match',
              ne: 'दैनिक बानी मिलान',
            },
            evidence: 'packe ich direkt in eine Glasdose und nehme es am nächsten Mittag mit ins Büro',
            explain: {
              en: 'She cooks double portions in the evening, puts the leftovers in a glass container, and brings them to her office for lunch the next day.',
              ne: 'उनी बेलुका दोब्बर खाना पकाउँछिन् र बाँकी रहेको खाना बट्टामा हालेर भोलिपल्ट दिउँसो अफिस लैजान्छिन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Während der vier Wochen hat Miriam ihr Essen meistens allein am Computer gegessen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Früher-vs.-Jetzt-Falle',
              en: 'Before vs. During-Experiment Trap',
              ne: 'पहिले र प्रयोगका बेलाको समय साट्ने जाल',
            },
            evidence: 'In den letzten vier Wochen habe ich den Computer beim Essen komplett ausgeschaltet, lieber in Ruhe am Küchentisch gegessen',
            explain: {
              en: 'Eating alone in front of her laptop was what she did BEFORE ("Früher"). During the four weeks she kept the computer completely off while eating at the kitchen table and even invited neighbors over twice.',
              ne: 'ल्यापटपअगाडि एक्लै खाने बानी त पहिलेको ("Früher") थियो। यो चार हप्तामा उनले खाना खाँदा कम्प्युटर पूरै बन्द राखिन् र छिमेकीहरूलाई समेत बोलाएर सँगै खाइन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Miriam hat es geschafft, vier Wochen lang kein einziges Mal Essen zu bestellen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Ausnahme-Falle',
              en: 'Single-Exception Trap',
              ne: 'एउटा अपवादको जाल',
            },
            evidence: 'bin dann tatsächlich einmal schwach geworden und habe mir eine warme Nudelsuppe bestellt',
            explain: {
              en: 'Almost, but not without exception: on day 19 after a train cancellation, she got home at 22:30 exhausted and ordered a warm noodle soup once.',
              ne: 'झन्डै पूरा गरे पनि एकपटक नियम तोडियो: १९औँ दिन रेल रद्द भएर राति अबेर फर्किँदा उनले एकपटक नुडल सुप अर्डर गरिन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Durch das Selbstkochen hat Miriam am Monatsende spürbar Geld gespart.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zahlen-Bestätigung',
              en: 'Savings-Fact Match',
              ne: 'बचत तथ्य पुष्टि',
            },
            evidence: 'lagen meine gesamten Essensausgaben am Monatsende fast einhundertneunzig Euro niedriger als im Monat davor',
            explain: {
              en: 'Even while buying fresh farm-shop produce, her total monthly food spending was almost 190 € lower than the month before.',
              ne: 'ताजा फार्म पसलबाट सामान किन्दा पनि महिनाको अन्त्यमा उनको खाना खर्च अघिल्लो महिनाभन्दा झन्डै १९० युरो कम आयो।',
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
          prompt: 'Wie viele Tonnen Lebensmittel landen in deutschen Privathaushalten jährlich im Müll?',
          options: [
            { key: 'a', text: 'Knapp zwei Millionen Tonnen.' },
            { key: 'b', text: 'Über sechs Millionen Tonnen.' },
            { key: 'c', text: 'Rund fünfzehn Millionen Tonnen.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Zu gut für die Tonne – Wie Apps und Läden Lebensmittel retten',
            subhead: 'Norddeutsche Tagespost · Verbraucher & Umwelt',
            paragraphs: [
              {
                de: 'Über sechs Millionen Tonnen essbare Lebensmittel landen jedes Jahr allein in den Mülltonnen deutscher Privathaushalte – dazu kommen riesige Mengen aus Bäckereien, Hotels und Supermärkten. Häufig werfen Geschäfte einwandfreie Ware weg, weil Brötchen abends nicht mehr ofenwarm sind oder Joghurtbecher nur noch zwei Tage bis zum aufgedruckten Datum haben.',
                marks: [
                  ['Über sechs Millionen Tonnen essbare Lebensmittel', 'clue'],
                  ['weil Brötchen abends nicht mehr ofenwarm sind oder Joghurtbecher nur noch zwei Tage bis zum aufgedruckten Datum haben', 'clue'],
                ],
              },
              {
                de: 'Dabei sorgt gerade das Mindesthaltbarkeitsdatum bei vielen Verbraucherinnen und Verbrauchern für Missverständnisse. Anders als beim strengen Verbrauchsdatum auf rohem Fleisch oder Fisch bedeutet es keineswegs, dass ein Produkt am nächsten Tag verdorben oder gefährlich ist. Ungeöffnete Milchprodukte, Nudeln oder Haferflocken lassen sich oft noch Tage oder Wochen danach problemlos genießen, wenn Aussehen, Geruch und Geschmack stimmen.',
                marks: [
                  ['keineswegs, dass ein Produkt am nächsten Tag verdorben oder gefährlich ist', 'trap'],
                  ['Ungeöffnete Milchprodukte, Nudeln oder Haferflocken lassen sich oft noch Tage oder Wochen danach problemlos genießen, wenn Aussehen, Geruch und Geschmack stimmen', 'answer'],
                ],
              },
              {
                de: 'Um diese Verschwendung zu bremsen, boomen in immer mehr Städten Lebensmittelrettungs-Apps und spezielle Retter-Supermärkte. Von dem Modell profitieren längst nicht nur preisbewusste Käufer: Auch Bäckereien und kleine Märkte machen gern mit, weil sie so hohe Entsorgungskosten einsparen, zumindest einen Teil ihres Einkaufspreises zurückbekommen und nebenbei neue Stammkundschaft in ihren Laden locken.',
                marks: [
                  ['weil sie so hohe Entsorgungskosten einsparen, zumindest einen Teil ihres Einkaufspreises zurückbekommen und nebenbei neue Stammkundschaft in ihren Laden locken', 'answer'],
                ],
              },
              {
                de: 'Verbraucherschützer loben zwar den Erfolg solcher Initiativen, warnen aber vor falscher Bequemlichkeit. Eine App könne überschüssiges Brot aus der Bäckerei retten, ändere jedoch nichts an dem größten Problem im eigenen Haushalt: Viele Menschen kaufen im Sonderangebot übergroße Packungen ohne Einkaufszettel – und vergessen sie dann ganz hinten im Kühlschrank.',
                marks: [
                  ['kaufen im Sonderangebot übergroße Packungen ohne Einkaufszettel', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Direkt vom Feld auf den Tisch – Warum Hofläden wieder im Trend liegen',
            subhead: 'Südwest-Journal · Region & Genuss',
            paragraphs: [
              {
                de: 'Lange Zeit galten kleine Bauernläden auf dem Dorf als altmodisch und umständlich, denn riesige Supermärkte lockten mit zwanzigtausend Produkten unter einem Dach. In den vergangenen Jahren hat sich das Blatt jedoch gewendet: Immer mehr junge Familien und Stadtbewohner fahren am Wochenende gezielt mit dem Fahrrad oder der Bahn aufs Land, um frisch geerntete Kartoffeln, Beeren und Eier direkt beim Erzeuger einzukaufen.',
                marks: [
                  ['direkt beim Erzeuger einzukaufen', 'clue'],
                ],
              },
              {
                de: 'Ein wichtiger Grund für den neuen Erfolg ist moderne Technik auf dem Bauernhof. Zahlreiche Betriebe stellen heute kleine Selbstbedienungshütten oder gekühlte Automaten, sogenannte Regiomaten, direkt an die Hofeinfahrt. Dort können Kundinnen und Kunden rund um die Uhr frische Milch, Käse, Honig oder Suppen im Glas kaufen – selbst spät abends oder am Sonntag, wenn die Landwirte auf dem Feld stehen und niemand im Laden bedient.',
                marks: [
                  ['sogenannte Regiomaten', 'clue'],
                  ['rund um die Uhr frische Milch, Käse, Honig oder Suppen im Glas kaufen – selbst spät abends oder am Sonntag, wenn die Landwirte auf dem Feld stehen und niemand im Laden bedient', 'answer'],
                ],
              },
              {
                de: 'Für kleinere landwirtschaftliche Betriebe ist dieser Direktverkauf oft überlebenswichtig. Wenn sie ihre Ernte an große Handelsketten liefern, drücken Zwischenhändler die Preise häufig so stark, dass kaum Gewinn bleibt. Über den eigenen Hofladen fließt dagegen ein deutlich größerer Anteil jedes bezahlten Euros unmittelbar an den Hof selbst, was faire Löhne und eine bessere Tierhaltung ermöglicht.',
                marks: [
                  ['Über den eigenen Hofladen fließt dagegen ein deutlich größerer Anteil jedes bezahlten Euros unmittelbar an den Hof selbst', 'answer'],
                ],
              },
              {
                de: 'Wer regelmäßig im Hofladen einkauft, muss seine Gewohnheiten allerdings ein wenig umstellen: Exotisches Obst aus Übersee oder frische Erdbeeren mitten im Dezember sucht man dort vergeblich, und manche Artikel kosten etwas mehr als beim Discounter. Für Stammkunden überwiegt dennoch ein klarer Pluspunkt – sonnengereiftes Gemüse aus der Nachbarschaft schmeckt schlicht intensiver und man weiß genau, wer es angebaut hat.',
                marks: [
                  ['Exotisches Obst aus Übersee oder frische Erdbeeren mitten im Dezember sucht man dort vergeblich', 'answer'],
                  ['manche Artikel kosten etwas mehr als beim Discounter', 'trap'],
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
              { key: 'a', label: 'a', text: 'Um neue Geldstrafen für Bäckereien, die altes Brot entsorgen.' },
              { key: 'b', label: 'b', text: 'Um Ursachen für Lebensmittelabfall und praktische Wege, gutes Essen zu retten.' },
              { key: 'c', label: 'c', text: 'Um steigende Preise für frisches Obst und Gemüse in Großstädten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'Um diese Verschwendung zu bremsen, boomen in immer mehr Städten Lebensmittelrettungs-Apps und spezielle Retter-Supermärkte.',
            explain: {
              en: 'Text 1 explains why edible food gets thrown away (best-before misunderstandings, overbuying) and how rescue apps and surplus shops help reduce waste.',
              ne: 'पाठ १ को मुख्य विषय खान मिल्ने खाना किन फालिन्छ र एप तथा पसलमार्फत यसलाई कसरी जोगाउन सकिन्छ भन्ने हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was betont der Artikel über das Mindesthaltbarkeitsdatum?',
            options: [
              { key: 'a', label: 'a', text: 'Viele ungeöffnete Produkte sind auch danach oft noch genießbar, wenn sie normal riechen und schmecken.' },
              { key: 'b', label: 'b', text: 'Nach Ablauf dieses Datums werden Joghurt und Nudeln sofort gesundheitsschädlich.' },
              { key: 'c', label: 'c', text: 'Es wird in Deutschland ausschließlich auf rohem Fisch und frischem Fleisch abgedruckt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'MHD-vs.-Verbrauchsdatum-Falle',
              en: 'Best-Before vs. Use-By Trap',
              ne: 'MHD र Verbrauchsdatum बीचको जाल',
            },
            evidence: 'Ungeöffnete Milchprodukte, Nudeln oder Haferflocken lassen sich oft noch Tage oder Wochen danach problemlos genießen, wenn Aussehen, Geruch und Geschmack stimmen',
            explain: {
              en: 'Unlike the strict use-by date on raw meat/fish, unopened foods past their best-before date are often still safe to eat if they look, smell, and taste fine.',
              ne: 'काँचो मासु-माछाको कडा मितिभन्दा फरक, सिल नखोलिएका धेरै खानेकुरा बास्ना र स्वाद ठीक भए मिति नाघेपछि पनि मजाले खान मिल्छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Welchen Vorteil haben Bäckereien und kleine Läden durch Lebensmittelrettungs-Apps?',
            options: [
              { key: 'a', label: 'a', text: 'Sie erhalten für jede verkaufte Tüte eine staatliche Prämie.' },
              { key: 'b', label: 'b', text: 'Sie müssen ihre Geschäfte abends nicht mehr sauber machen.' },
              { key: 'c', label: 'c', text: 'Sie sparen Entsorgungskosten und gewinnen gleichzeitig neue Kundschaft.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Detail-Übereinstimmung',
              en: 'Exact-Benefit Match',
              ne: 'सटीक फाइदा मिलान',
            },
            evidence: 'weil sie so hohe Entsorgungskosten einsparen, zumindest einen Teil ihres Einkaufspreises zurückbekommen und nebenbei neue Stammkundschaft in ihren Laden locken',
            explain: {
              en: 'Shops avoid high disposal fees, recover part of their purchase cost, and attract new regular customers into the store.',
              ne: 'पसलहरूले फोहोर व्यवस्थापनको खर्च जोगाउँछन्, लागतको केही अंश उठाउँछन् र नयाँ नियमित ग्राहक पनि तान्छन्।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Welcher Vorteil von „Regiomaten“ wird in Text 2 hervorgehoben?',
            options: [
              { key: 'a', label: 'a', text: 'Man kann dort zu jeder Tages- und Nachtzeit Hofprodukte kaufen, auch ohne Verkaufspersonal.' },
              { key: 'b', label: 'b', text: 'Die Lebensmittel dort sind immer billiger als in jedem Discounter.' },
              { key: 'c', label: 'c', text: 'Die Automaten liefern die Einkäufe direkt vor die Wohnungstür.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Öffnungszeiten-Match',
              en: '24/7 Self-Service Match',
              ne: '२४ घण्टे स्व-सेवा मिलान',
            },
            evidence: 'rund um die Uhr frische Milch, Käse, Honig oder Suppen im Glas kaufen – selbst spät abends oder am Sonntag, wenn die Landwirte auf dem Feld stehen und niemand im Laden bedient',
            explain: {
              en: 'Refrigerated self-service vending machines ("Regiomaten") stay open 24/7 ("rund um die Uhr"), even late at night or on Sundays when no staff are in the shop.',
              ne: 'Regiomat मेसिनबाट राति अबेर वा आइतबार पसलमा कोही नहुँदा पनि २४सै घण्टा ("rund um die Uhr") ताजा फार्म उत्पादन किन्न पाइन्छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum ist der eigene Hofladen für kleine Betriebe wirtschaftlich so wichtig?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Supermärkte grundsätzlich keine regionalen Kartoffeln mehr annehmen.' },
              { key: 'b', label: 'b', text: 'Weil durch den Direktverkauf ein größerer Teil des Preises beim Hof bleibt.' },
              { key: 'c', label: 'c', text: 'Weil Landwirte im Hofladen keine Löhne an Helfer zahlen müssen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zwischenhandel-Kontrast',
              en: 'Middlemen vs. Direct-Sale Contrast',
              ne: 'बिचौलिया र सीधा बिक्रीको फरक',
            },
            evidence: 'Über den eigenen Hofladen fließt dagegen ein deutlich größerer Anteil jedes bezahlten Euros unmittelbar an den Hof selbst',
            explain: {
              en: 'Without supermarket middlemen squeezing margins, a much larger share of every euro paid goes directly to the farm itself.',
              ne: 'बिचौलियाले मूल्य नदबाउने भएकाले ग्राहकले तिरेको पैसाको ठूलो हिस्सा सिधै किसानको फार्ममा पुग्छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Worauf müssen Käuferinnen und Käufer bei einem Hofladen achten?',
            options: [
              { key: 'a', label: 'a', text: 'Dass man dort nur mit einem eigenen Auto hinfahren darf.' },
              { key: 'b', label: 'b', text: 'Dass dort überhaupt kein Obst, sondern nur Gemüse verkauft wird.' },
              { key: 'c', label: 'c', text: 'Dass es nur saisonale Produkte aus der Region gibt und keine exotischen Früchte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Saison-Einschränkung',
              en: 'Seasonal-Selection Match',
              ne: 'मौसमी छनोटको शर्त',
            },
            evidence: 'Exotisches Obst aus Übersee oder frische Erdbeeren mitten im Dezember sucht man dort vergeblich',
            explain: {
              en: 'Shoppers have to adapt to a seasonal local range — you will not find tropical overseas fruit or December strawberries in a regional farm shop.',
              ne: 'फार्म पसलमा स्थानीय र मौसमी सामान मात्र पाइन्छ — डिसेम्बरमा स्ट्रबेरी वा विदेशी फलफूल त्यहाँ पाइँदैन।',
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
          prompt: 'Ihre Nachbarin sucht für die Schulferien einen günstigen Kochkurs für ihre neunjährige Tochter.',
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Kochen, Märkte & Ernährung',
            cards: [
              {
                key: 'a',
                title: 'Kochschule „Feierabend-Küche“ – Frisch kochen in 20 Minuten',
                de: 'Wenig Zeit nach dem Büro, aber keine Lust auf Fertigpizza? In unserem Abendkurs (montags oder mittwochs, 18:30–20:30 Uhr) lernen Berufstätige sechs unkomplizierte, frische Alltagsgerichte. Gebühr 65 € inklusive Zutaten und Rezeptheft.',
                marks: [
                  ['Abendkurs (montags oder mittwochs, 18:30–20:30 Uhr)', 'answer'],
                  ['sechs unkomplizierte, frische Alltagsgerichte', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Bio-Hofkiste „Grüne Ernte“ – Lieferung direkt vor die Tür',
                de: 'Frisches, saisonales Bio-Gemüse und Obst von regionalen Bauernhöfen – jeden Dienstagmorgen bequem direkt an Ihre Wohnungstür geliefert! Kein Auto nötig, jederzeit im Urlaub pausierbar. Ab 22 € pro Kiste.',
                marks: [
                  ['Frisches, saisonales Bio-Gemüse und Obst von regionalen Bauernhöfen', 'answer'],
                  ['bequem direkt an Ihre Wohnungstür geliefert! Kein Auto nötig', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Kinder-Kochwerkstatt „Kleine Löffel“',
                de: 'Ferienspaß am Herd für Kinder von 8 bis 12 Jahren! Gemeinsam backen wir bunte Gemüsepizza und Obst-Muffins und lernen spielerisch regionale Zutaten kennen. Nur 18 € pro Vormittag inklusive Schürze.',
                marks: [
                  ['Ferienspaß am Herd für Kinder von 8 bis 12 Jahren', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Praxis „Klare Linie“ – Zertifizierte Ernährungsberatung',
                de: 'Bauchschmerzen nach Milchprodukten, Weizen oder Nüssen? Unsere erfahrenen Ernährungsberaterinnen erstellen individuelle Essenspläne bei Laktose-, Gluten- oder anderen Unverträglichkeiten. Krankenkassen erstatten oft bis zu 80 %. Termine vor Ort oder per Video.',
                marks: [
                  ['erfahrenen Ernährungsberaterinnen', 'clue'],
                  ['individuelle Essenspläne bei Laktose-, Gluten- oder anderen Unverträglichkeiten', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Mühle & Backakademie Lindner – Profi-Seminar Sauerteig',
                de: 'Ganztägiger Intensivkurs am Samstag (8:00–17:00 Uhr) rund um Langzeitführung und Holzofen-Sauerteigbrote. Achtung: Nur für gelernte Bäckerinnen und Gastronomie-Profis mit Berufserfahrung! Seminargebühr 240 €.',
                marks: [
                  ['Sauerteigbrote', 'trap'],
                  ['Nur für gelernte Bäckerinnen und Gastronomie-Profis mit Berufserfahrung!', 'trap'],
                  ['Seminargebühr 240 €.', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Initiative „TellerTeilen“ – Kostenlos Lebensmittel retten',
                de: 'Unser Ehrenamtsteam holt täglich einwandfreies Brot, Obst und Gemüse ab, das in Bäckereien und Läden übrig bleibt. Alle Menschen im Stadtteil können sich montags bis samstags (10:00–20:00 Uhr) kostenlos am offenen Kühlschrank im Kulturhaus bedienen.',
                marks: [
                  ['übrig bleibt', 'clue'],
                  ['kostenlos am offenen Kühlschrank im Kulturhaus bedienen', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'VHS Kochabend – Asiatische Küche rein vegetarisch',
                de: 'Duftende Currys, knusprige Gemüserollen und hausgemachte Teigtaschen ganz ohne Fleisch! Unser beliebter Freitagabend-Kurs (18:00–21:30 Uhr) eignet sich perfekt für Einsteiger. 42 € inklusive exotischer Gewürze und aller Zutaten.',
                marks: [
                  ['ganz ohne Fleisch', 'answer'],
                  ['Freitagabend-Kurs (18:00–21:30 Uhr)', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Backstube „Süßes Handwerk“ – Festtagstorten am Vormittag',
                de: 'Sie möchten lernen, elegante Sahnetorten und französische Obstküchlein zu verzieren? Jeden Dienstagvormittag von 9:30 bis 12:30 Uhr in kleiner Runde. Preis 89 € pro Kurs. Kein Brotbacken im Programm.',
                marks: [
                  ['Dienstagvormittag', 'trap'],
                  ['Kein Brotbacken im Programm.', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Mietküche „Topf & Tafel“ – Gemeinsam kochen & feiern',
                de: 'Ihre eigene Küche ist zu eng für Gäste? Mieten Sie unsere voll ausgestattete Eventküche mit vier Herden, großem Ofen und langer Holztafel für bis zu 16 Personen – ideal für Geburtstage oder Teamabende. Zutaten bringen Sie selbst mit!',
                marks: [
                  ['Mieten Sie unsere voll ausgestattete Eventküche mit vier Herden', 'answer'],
                  ['für bis zu 16 Personen – ideal für Geburtstage', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Spezialhandel „Klinge & Stein“ – Küchenmesser im Versand',
                de: 'Hochwertige japanische Kochmesser, Schneidebretter aus Walnussholz und Schleifsteine direkt per Paketdienst. Auf Wunsch schleifen wir auch Ihre stumpfen Messer per Posteinsendung. Kein Ladenverkauf und keine Kochkurse.',
                marks: [
                  ['keine Kochkurse.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr Kollege arbeitet oft bis abends im Büro und sucht einen Kurs nach Feierabend, um schnelle frische Gerichte kochen zu lernen.',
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
              de: 'Zeit-und-Themen-Match',
              en: 'Evening & Quick-Meals Match',
              ne: 'साँझ र छिटो परिकार मिलान',
            },
            evidence: 'In unserem Abendkurs (montags oder mittwochs, 18:30–20:30 Uhr) lernen Berufstätige sechs unkomplizierte, frische Alltagsgerichte.',
            explain: {
              en: 'Ad a runs on weekday evenings specifically for working adults who want to learn quick, fresh 20-minute everyday dishes.',
              ne: 'विज्ञापन a जागिर खानेहरूका लागि बेलुका चल्ने कोर्स हो जहाँ २० मिनेटमै बन्ने ताजा दैनिक परिकार सिकाइन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Eine Studentin mit wenig Geld möchte sich im Viertel kostenlos gerettete Lebensmittel abholen.',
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
              de: 'Kostenlos-Match',
              en: 'Free-Foodsharing Match',
              ne: 'निःशुल्क खाना बचाउ मिलान',
            },
            evidence: 'Alle Menschen im Stadtteil können sich montags bis samstags (10:00–20:00 Uhr) kostenlos am offenen Kühlschrank im Kulturhaus bedienen.',
            explain: {
              en: 'Ad f ("TellerTeilen") lets anyone in the neighborhood pick up surplus bread, fruit, and vegetables completely free at the open fridge.',
              ne: 'विज्ञापन f ("TellerTeilen") मा टोलका जोकोहीले खुला फ्रिजबाट बचेका रोटी र फलफूल निःशुल्क लैजान पाउँछन्।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihre Großeltern haben kein Auto und möchten sich wöchentlich frisches regionales Bio-Gemüse nach Hause bringen lassen.',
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
              de: 'Lieferservice-Match',
              en: 'Home-Delivery Box Match',
              ne: 'घरदैलो डेलिभरी मिलान',
            },
            evidence: 'Frisches, saisonales Bio-Gemüse und Obst von regionalen Bauernhöfen – jeden Dienstagmorgen bequem direkt an Ihre Wohnungstür geliefert! Kein Auto nötig',
            explain: {
              en: 'Ad b delivers seasonal regional organic produce right to the front door every Tuesday morning — no car needed.',
              ne: 'विज्ञापन b ले हरेक मङ्गलबार बिहान स्थानीय अर्गानिक तरकारी सिधै घरको ढोकामा ल्याइदिन्छ र गाडी चाहिँदैन।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihr Bruder ist absoluter Anfänger und sucht am Wochenende einen kostenlosen Kurs zum Backen von Sauerteigbrot.',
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
              en: 'Zero-Match Trap (Ads e & h both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Nur für gelernte Bäckerinnen und Gastronomie-Profis mit Berufserfahrung! Seminargebühr 240 €.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad e teaches sourdough on Saturday, but costs 240 € and is strictly for trained professionals; ad h is on Tuesday morning, costs 89 €, and does no bread baking.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन e शनिबार भए पनि २४० युरो लाग्छ र अनुभवी पेसाकर्मीका लागि मात्र हो; अनि h मङ्गलबार बिहान हो र रोटी सिकाइँदैन।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihre Freundin verträgt plötzlich keine Milchprodukte mehr und sucht professionelle Beratung für ihre tägliche Ernährung.',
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
            answer: 'd',
            trapTag: {
              de: 'Fachbegriffs-Match',
              en: 'Intolerance-Advice Match',
              ne: 'पोषण परामर्श मिलान',
            },
            evidence: 'Bauchschmerzen nach Milchprodukten, Weizen oder Nüssen? Unsere erfahrenen Ernährungsberaterinnen erstellen individuelle Essenspläne bei Laktose-, Gluten- oder anderen Unverträglichkeiten.',
            explain: {
              en: 'Ad d offers certified nutrition counseling specifically for dairy/lactose and other food intolerances.',
              ne: 'विज्ञापन d मा दूधजन्य पदार्थ वा ल्याक्टोज नपच्ने समस्याका लागि प्रमाणित पोषणविद्बाट सल्लाह पाइन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ein Bekannter isst kein Fleisch und möchte am Freitagabend asiatische Gerichte kochen lernen.',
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
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match (Asian + Vegetarian + Friday)',
              ne: 'सबै शर्त मिलान (एसियाली + शाकाहारी + शुक्रबार)',
            },
            evidence: 'Duftende Currys, knusprige Gemüserollen und hausgemachte Teigtaschen ganz ohne Fleisch! Unser beliebter Freitagabend-Kurs (18:00–21:30 Uhr) eignet sich perfekt für Einsteiger.',
            explain: {
              en: 'Ad g checks every box: strictly meat-free Asian dishes ("ganz ohne Fleisch") taught on Friday evening.',
              ne: 'विज्ञापन g मा सबै शर्त मिल्छ: शुक्रबार साँझ मासुबिनाका एसियाली परिकार पकाउन सिकाइन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Sie möchten Ihren Geburtstag mit zwölf Freunden feiern und dafür eine große, gut ausgestattete Küche zum Selbstkochen mieten.',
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
              de: 'Gruppengrößen-Match',
              en: 'Venue & Capacity Match',
              ne: 'ठाउँ र संख्या मिलान',
            },
            evidence: 'Mieten Sie unsere voll ausgestattete Eventküche mit vier Herden, großem Ofen und langer Holztafel für bis zu 16 Personen – ideal für Geburtstage',
            explain: {
              en: 'Ad i rents out a fully equipped event kitchen for up to 16 guests — ideal for a 12-friend birthday cooking night.',
              ne: 'विज्ञापन i मा १६ जनासम्म अटाउने पूरा सामान भएको भान्सा जन्मदिनको पार्टीमा आफैँ पकाउन भाडामा लिन मिल्छ।',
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
          'In einer Zeitschrift für Gesundheit und Alltag wird die Frage diskutiert: „Sollte es in Deutschland eine besondere Zuckersteuer auf sehr süße Getränke und Fertigprodukte geben?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person für eine solche Zuckersteuer? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Renate für eine besondere Zuckersteuer auf süße Getränke und Fertigprodukte?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Brauchen wir eine Zuckersteuer?',
            cards: [
              {
                key: '20',
                title: 'Janina, 26, Bremen',
                de: 'Ich trinke im Sommer selbst ab und zu gern einen gekühlten Eistee. Trotzdem bin ich überzeugt, dass eine Zuckersteuer endlich eingeführt werden sollte. In Großbritannien hat man klar gesehen, was passiert: Viele Hersteller haben den Zuckergehalt in ihren Limonaden freiwillig gesenkt, damit die Flaschen nicht teurer werden. Genau so einen Anreiz brauchen wir auch hier.',
                marks: [
                  ['trinke im Sommer selbst ab und zu gern einen gekühlten Eistee', 'trap'],
                  ['Trotzdem bin ich überzeugt, dass eine Zuckersteuer endlich eingeführt werden sollte.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Wolfgang, 54, Passau',
                de: 'Natürlich nehmen viele Menschen in unserem Land viel zu viel Zucker zu sich – das bestreitet kaum jemand. Eine zusätzliche Steuer halte ich aber für den falschen Weg, denn sie trifft vor allem Familien mit kleinem Einkommen beim Wocheneinkauf. Viel wirksamer wäre es, endlich praktischen Koch- und Ernährungsunterricht an jeder Schule anzubieten.',
                marks: [
                  ['viel zu viel Zucker zu sich', 'trap'],
                  ['Eine zusätzliche Steuer halte ich aber für den falschen Weg', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Carsten, 38, Magdeburg',
                de: 'In meinem kleinen Getränkemarkt erlebe ich jeden Tag, wie aufmerksam viele Kundinnen und Kunden längst auf die Zutatenliste schauen. Erwachsene Menschen sind mündig genug, selbst zu entscheiden, ob sie Mineralwasser oder Cola kaufen möchten. Der Staat sollte nicht an der Supermarktkasse mit höheren Preisen erziehen.',
                marks: [
                  ['selbst zu entscheiden, ob sie Mineralwasser oder Cola kaufen möchten', 'clue'],
                  ['Der Staat sollte nicht an der Supermarktkasse mit höheren Preisen erziehen.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Lakshmi Shrestha, 20, München',
                de: 'Als ich vor einem Jahr aus Kathmandu nach Deutschland kam, war ich wirklich erstaunt, wie viel versteckter Zucker hier sogar in fertiger Tomatensoße, Müsli oder Fruchtjoghurt steckt. Wenn eine Zuckersteuer die Firmen dazu bewegt, gesündere Rezepte zu entwickeln, und die Einnahmen für günstiges Obst in Kantinen genutzt werden, unterstütze ich diese Maßnahme voll und ganz.',
                marks: [
                  ['versteckter Zucker', 'clue'],
                  ['unterstütze ich diese Maßnahme voll und ganz.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Maren, 45, Lübeck',
                de: 'In der Zahnarztpraxis, in der ich arbeite, sehen wir leider schon bei Grundschulkindern schwere Zahnschäden durch süße Saftschorlen und Snacks. Seit zehn Jahren versprechen die großen Lebensmittelkonzerne, freiwillig weniger Zucker zu verwenden – passiert ist fast nichts. Deshalb ist eine verbindliche Steuer längst überfällig.',
                marks: [
                  ['freiwillig weniger Zucker zu verwenden – passiert ist fast nichts', 'clue'],
                  ['Deshalb ist eine verbindliche Steuer längst überfällig.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Deniz, 31, Bochum',
                de: 'Auf den ersten Blick klingt die Idee vernünftig, aber ich befürchte einen unangenehmen Nebeneffekt: Um die Abgabe zu umgehen, ersetzen viele Konzerne den Zucker einfach durch künstliche Süßstoffe, sodass sich die Menschen weiter an extrem süßen Geschmack gewöhnen. Statt einer neuen Steuer brauchen wir eine klare, gut sichtbare Farb-Ampel vorn auf jeder Packung.',
                marks: [
                  ['Auf den ersten Blick klingt die Idee vernünftig', 'trap'],
                  ['Statt einer neuen Steuer brauchen wir eine klare, gut sichtbare Farb-Ampel vorn auf jeder Packung.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Sabine, 62, Trier',
                de: 'Verstehen Sie mich nicht falsch – am Sonntagnachmittag backe ich meiner Familie noch immer gern einen Apfelkuchen! Aber in einer einzigen Flasche Limonade stecken oft zehn Stück Würfelzucker, und am Ende zahlen wir alle über höhere Krankenkassenbeiträge für die Folgen von Diabetes. Eine Extra-Steuer auf solche Zuckerbomben finde ich daher absolut richtig.',
                marks: [
                  ['backe ich meiner Familie noch immer gern einen Apfelkuchen', 'trap'],
                  ['Eine Extra-Steuer auf solche Zuckerbomben finde ich daher absolut richtig.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Janina für eine besondere Zuckersteuer?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Persönliche-Gewohnheit-vs.-Meinung',
              en: 'Personal-Habit vs. Policy Stance',
              ne: 'आफ्नो बानी र नीतिगत समर्थनबीचको फरक',
            },
            evidence: 'Trotzdem bin ich überzeugt, dass eine Zuckersteuer endlich eingeführt werden sollte.',
            explain: {
              en: 'Even though Janina occasionally drinks iced tea, she clearly favors introducing a sugar tax because it pushed companies in Britain to cut sugar.',
              ne: 'कहिलेकाहीँ आफैँ आइस-टी खाए पनि बेलायतमा जस्तै कम्पनीलाई चिनी घटाउन प्रेरित गर्न चिनी कर लगाउनैपर्छ भनेर यानिना समर्थन गर्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Wolfgang für eine besondere Zuckersteuer?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Einräumungs-Pivot-Falle',
              en: 'Concession-Pivot Trap ("aber")',
              ne: 'सुरुमा सहमत भएर "aber" पछि उल्टिने जाल',
            },
            evidence: 'Eine zusätzliche Steuer halte ich aber für den falschen Weg',
            explain: {
              en: 'Wolfgang admits people eat too much sugar, then pivots with "aber": he calls an extra tax the wrong approach ("den falschen Weg") and favors cooking classes in schools instead.',
              ne: 'वोल्फगाङ धेरै चिनी खाइन्छ भन्ने मान्छन्, तर "aber" पछि करलाई गलत बाटो ("den falschen Weg") भन्दै स्कुलमा पाक शिक्षा दिनुपर्छ भन्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Carsten für eine besondere Zuckersteuer?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Klare-Ablehnung',
              en: 'Clear-No Stance',
              ne: 'स्पष्ट असहमति',
            },
            evidence: 'Der Staat sollte nicht an der Supermarktkasse mit höheren Preisen erziehen.',
            explain: {
              en: 'Carsten believes adult shoppers can read labels themselves and opposes the state using higher checkout prices to educate people.',
              ne: 'कार्स्टेन वयस्क ग्राहक आफैँ निर्णय गर्न सक्षम छन् र सरकारले महँगो कर लगाएर सिकाउनुहुँदैन भनी विरोध गर्छन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Lakshmi für eine besondere Zuckersteuer?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Clear-Yes Stance',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'unterstütze ich diese Maßnahme voll und ganz.',
            explain: {
              en: 'Lakshmi was shocked by hidden sugar in ready-made sauces and yogurts and fully supports ("voll und ganz") the sugar tax.',
              ne: 'तयारी सस र दहीमा लुकेको चिनी देखेर छक्क परेकी लक्ष्मी यो करको पूरै समर्थन ("voll und ganz") गर्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Maren für eine besondere Zuckersteuer?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Forderungs-Aussage',
              en: 'Overdue-Measure Support',
              ne: 'ढिलो भइसकेको समर्थन',
            },
            evidence: 'Deshalb ist eine verbindliche Steuer längst überfällig.',
            explain: {
              en: 'Because voluntary promises failed and kids show tooth decay early, Maren says a binding tax is long overdue ("längst überfällig").',
              ne: 'कम्पनीको स्वेच्छिक वाचा काम नलागेकाले अनिवार्य कर लगाउन ढिलो भइसक्यो ("längst überfällig") भनेर मारेन समर्थन गर्छिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Deniz für eine besondere Zuckersteuer?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Statt-Alternative-Falle',
              en: 'Instead-Of-Tax Trap',
              ne: 'करको सट्टा अर्को विकल्पको जाल',
            },
            evidence: 'Statt einer neuen Steuer brauchen wir eine klare, gut sichtbare Farb-Ampel vorn auf jeder Packung.',
            explain: {
              en: 'Deniz fears companies will switch to artificial sweeteners and explicitly prefers a front-of-pack traffic-light label instead of a new tax ("Statt einer neuen Steuer").',
              ne: 'डेनिजले कृत्रिम मिठासको जोखिम देखाउँदै नयाँ करको सट्टा ("Statt einer neuen Steuer") प्याकेटमा स्पष्ट रङ-संकेत राख्नुपर्छ भन्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Sabine für eine besondere Zuckersteuer?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Ausnahme-vs.-Regel-Falle',
              en: 'Home-Cake vs. Soft-Drink Stance',
              ne: 'घरको केक र सोडाबीचको फरक',
            },
            evidence: 'Eine Extra-Steuer auf solche Zuckerbomben finde ich daher absolut richtig.',
            explain: {
              en: 'She still enjoys baking Sunday cake, yet firmly agrees ("absolut richtig") that taxing heavily sweetened soft drinks makes sense for public health.',
              ne: 'आइतबार घरमा केक बनाए पनि धेरै चिनी भएका पेयपदार्थमा अतिरिक्त कर लगाउनु पूरै सही ("absolut richtig") छ भन्छिन्।',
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
          'Lesen Sie die folgende Nutzungsordnung einer öffentlichen Gemeinschaftsküche. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung & Hygieneregeln',
            subhead: 'Gemeinschaftsküche & Kochstudio „Stadtgarten“ · Gültig ab November',
            paragraphs: [
              {
                de: '1. Buchung und Stornierung: Gruppen und Privatpersonen können die Gemeinschaftsküche über unseren Online-Kalender für mindestens drei Stunden reservieren. Eine kostenfreie Stornierung ist bis spätestens fünf Tage vor dem gebuchten Termin per E-Mail möglich. Bei einer Absage vier bis zwei Tage vorher berechnen wir die Hälfte der Miete; danach wird der volle Betrag fällig. Sie dürfen Ihren gebuchten Termin jedoch jederzeit kostenlos auf eine andere volljährige Person übertragen.',
                marks: [
                  ['Eine kostenfreie Stornierung ist bis spätestens fünf Tage vor dem gebuchten Termin per E-Mail möglich.', 'answer'],
                  ['vier bis zwei Tage vorher berechnen wir die Hälfte der Miete', 'trap'],
                ],
              },
              {
                de: '2. Mitgebrachte Zutaten und Allergene: Alle Gruppen bringen ihre Lebensmittel selbst mit; Salz, Pfeffer und Basiskräuter stehen frei zur Verfügung. Da unsere Küche von vielen unterschiedlichen Menschen genutzt wird, sind Nüsse, Milchprodukte oder Weizen zwar nicht generell verboten, aber Zutaten mit häufigen Allergenen müssen beim Kochen deutlich beschriftet und auf separaten Schneidebrettern getrennt zubereitet werden. Eigenes Geschirr braucht niemand mitzubringen.',
                marks: [
                  ['Nüsse, Milchprodukte oder Weizen zwar nicht generell verboten', 'trap'],
                  ['Zutaten mit häufigen Allergenen müssen beim Kochen deutlich beschriftet und auf separaten Schneidebrettern getrennt zubereitet werden', 'answer'],
                  ['Eigenes Geschirr braucht niemand mitzubringen.', 'trap'],
                ],
              },
              {
                de: '3. Sicherheit am Herd: Kinder unter zwölf Jahren dürfen sich nur in direkter Begleitung einer erwachsenen Aufsichtsperson im Kochbereich aufhalten. Offenes Feuer wie Kerzen auf den Arbeitsflächen ist untersagt. Vor dem Verlassen des Raums kontrolliert die verantwortliche Gruppenleitung, dass sämtliche Herdplatten, Backöfen und der Wasserkocher vollständig ausgeschaltet sind.',
                marks: [
                  ['sämtliche Herdplatten, Backöfen und der Wasserkocher vollständig ausgeschaltet sind', 'clue'],
                ],
              },
              {
                de: '4. Reinigung und Rückgabe: Das gründliche Wischen des Bodens und das Fensterputzen übernimmt am nächsten Morgen unser Reinigungsteam. Alle Gruppen sind jedoch verpflichtet, vor der Schlüsselrückgabe sämtliches benutztes Geschirr und Töpfe abzuspülen, die Arbeitsflächen feucht abzuwischen und den Abfall sauber nach Bio, Papier und Verpackungen zu trennen. Wird die Küche unaufgeräumt hinterlassen, fällt eine zusätzliche Reinigungspauschale von 40 Euro an.',
                marks: [
                  ['Das gründliche Wischen des Bodens und das Fensterputzen übernimmt am nächsten Morgen unser Reinigungsteam.', 'trap'],
                  ['vor der Schlüsselrückgabe sämtliches benutztes Geschirr und Töpfe abzuspülen, die Arbeitsflächen feucht abzuwischen und den Abfall sauber nach Bio, Papier und Verpackungen zu trennen', 'answer'],
                ],
              },
              {
                de: '5. Lebensmittelreste und Retter-Regal: Bitte planen Sie Ihre Einkaufsmengen bewusst, damit möglichst wenig Essen weggeworfen wird. Gekochte Speisereste nehmen Sie am Abend in eigenen Behältern mit nach Hause; im Studiokühlschrank dürfen über Nacht keine offenen Speisen gelagert werden, da dieser jeden Sonntag vollständig geleert wird. Ungeöffnete, noch haltbare Lebensmittel dürfen Sie hingegen gern im öffentlichen „Retter-Regal“ im Eingangsbereich für andere Nachbarn ablegen.',
                marks: [
                  ['im Studiokühlschrank dürfen über Nacht keine offenen Speisen gelagert werden', 'trap'],
                  ['Ungeöffnete, noch haltbare Lebensmittel dürfen Sie hingegen gern im öffentlichen „Retter-Regal“ im Eingangsbereich für andere Nachbarn ablegen.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Bis wann kann man eine Reservierung der Gemeinschaftsküche ohne Kosten absagen?',
            options: [
              { key: 'a', label: 'a', text: 'Noch zwei Tage vor dem gebuchten Abend.' },
              { key: 'b', label: 'b', text: 'Bis spätestens fünf Tage vor dem reservierten Termin.' },
              { key: 'c', label: 'c', text: 'Gar nicht, weil jede Stornierung sofort die volle Miete kostet.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Fristen-Staffel-Falle',
              en: 'Tiered-Deadline Trap',
              ne: 'समयसीमाको तह झुक्क्याउने जाल',
            },
            evidence: 'Eine kostenfreie Stornierung ist bis spätestens fünf Tage vor dem gebuchten Termin per E-Mail möglich.',
            explain: {
              en: 'Free cancellation ends five days before the booked date. Between four and two days prior, half the fee is charged.',
              ne: 'बुक गरेको मितिभन्दा कम्तीमा पाँच दिनअगाडिसम्म निःशुल्क रद्द गर्न मिल्छ; चारदेखि दुई दिनअगाडि भए आधा भाडा लाग्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Welche Regel gilt in der Gemeinschaftsküche für Zutaten mit Allergenen?',
            options: [
              { key: 'a', label: 'a', text: 'Nüsse, Milch und Weizen dürfen im gesamten Gebäude nicht verwendet werden.' },
              { key: 'b', label: 'b', text: 'Personen mit Allergien müssen ihre eigenen Töpfe und Teller mitbringen.' },
              { key: 'c', label: 'c', text: 'Solche Zutaten müssen klar beschriftet und getrennt vorbereitet werden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verbot-vs.-Auflage-Falle',
              en: 'Total-Ban vs. Safety-Rule Trap',
              ne: 'पूरै निषेध र सावधानी नियमबीचको जाल',
            },
            evidence: 'Zutaten mit häufigen Allergenen müssen beim Kochen deutlich beschriftet und auf separaten Schneidebrettern getrennt zubereitet werden',
            explain: {
              en: 'Nuts, dairy, and wheat are NOT banned outright, and nobody needs to bring dishes; instead, allergen ingredients must be clearly labeled and prepped separately.',
              ne: 'बदाम वा दूध पूरै निषेध छैन र आफ्नै भाँडा ल्याउनु पर्दैन; बरु एलर्जी हुने सामग्री स्पष्ट लेखेर छुट्टै काट्न र पकाउनुपर्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was müssen Gruppen vor der Schlüsselrückgabe selbst erledigen?',
            options: [
              { key: 'a', label: 'a', text: 'Geschirr spülen, Arbeitsflächen säubern und den Müll trennen.' },
              { key: 'b', label: 'b', text: 'Den Boden nass wischen und die Fenster putzen.' },
              { key: 'c', label: 'c', text: 'Gar nichts, weil eine Reinigungsfirma alles übernimmt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Aufgaben-Aufteilungs-Falle',
              en: 'Staff vs. Guest-Cleaning Trap',
              ne: 'कर्मचारी र पाहुनाको सफाइ जिम्मेवारी साट्ने जाल',
            },
            evidence: 'vor der Schlüsselrückgabe sämtliches benutztes Geschirr und Töpfe abzuspülen, die Arbeitsflächen feucht abzuwischen und den Abfall sauber nach Bio, Papier und Verpackungen zu trennen',
            explain: {
              en: 'Staff handle mopping floors and cleaning windows the next morning, but every group must wash pots/dishes, wipe counters, and sort trash before handing back the keys.',
              ne: 'भुइँ र झ्याल सफाइ कर्मचारीले गर्छन्, तर साँचो बुझाउनुअगाडि भाँडा माझ्ने, काउन्टर पुछ्ने र फोहोर छुट्याउने काम समूहले नै गर्नुपर्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was darf man nach dem Kochen mit ungeöffneten, noch haltbaren Zutaten tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen grundsätzlich in der Biotonne entsorgt werden.' },
              { key: 'b', label: 'b', text: 'Man darf sie im öffentlichen „Retter-Regal“ im Eingang für andere hinterlassen.' },
              { key: 'c', label: 'c', text: 'Man kann sie einfach für den nächsten Monat im Studiokühlschrank lagern.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Offen-vs.-Ungeöffnet-Falle',
              en: 'Open-Leftovers vs. Sealed-Shelf Trap',
              ne: 'खुला खाना र सिलबन्दी सामानको जाल',
            },
            evidence: 'Ungeöffnete, noch haltbare Lebensmittel dürfen Sie hingegen gern im öffentlichen „Retter-Regal“ im Eingangsbereich für andere Nachbarn ablegen.',
            explain: {
              en: 'Open cooked food cannot stay in the studio fridge overnight, whereas unopened shelf-stable items may be left in the public "Retter-Regal" at the entrance for neighbors.',
              ne: 'पकाएको खुला खाना फ्रिजमा राख्न पाइँदैन, तर सिल नखोलिएका सुरक्षित खानेकुरा अरू छिमेकीका लागि प्रवेशद्वारको "Retter-Regal" मा राख्न पाइन्छ।',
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
          'Sie haben am letzten Wochenende einen Kochkurs für schnelle vegetarische Alltagsküche besucht. Schreiben Sie Ihrem Freund Tobias eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, welche Gerichte Sie gekocht haben und wie die Stimmung im Kurs war.',
            en: 'Describe what dishes you cooked and what the atmosphere in the class was like.',
            ne: 'कोर्समा के-के परिकार पकाउनुभयो र त्यहाँको वातावरण कस्तो थियो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum Sie ab jetzt öfter selbst kochen möchten, statt Essen zu bestellen.',
            en: 'Explain why you want to cook at home more often from now on instead of ordering delivery.',
            ne: 'अबदेखि अर्डर गर्नुको सट्टा किन आफैँ बढी पकाउन चाहनुहुन्छ कारण लेख्नुहोस्।',
          },
          {
            de: 'Laden Sie Tobias ein, nächstes Wochenende eines der neuen Rezepte zusammen auszuprobieren.',
            en: 'Invite Tobias to try cooking one of the new recipes together next weekend.',
            ne: 'अर्को शनिबार-आइतबार नयाँ परिकारमध्ये एउटा सँगै बनाएर खान टोबियासलाई निम्तो दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered with real details, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट विवरणसहित पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० भन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear paragraph breaks and natural B1 links (weil, außerdem, deshalb, statt … zu).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (weil, außerdem, deshalb) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Concrete cooking words (Kräutersoße, Gemüsepfanne, frische Zutaten, sparen) instead of repeating "gut/lecker".',
            ne: '"gut/lecker" मात्र दोहोर्‍याउनुको सट्टा ठोस भान्सा शब्द (Kräutersoße, Gemüsepfanne, frische Zutaten)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate Perfekt forms, clean verb-final Nebensätze, and friendly Konjunktiv II ("hättest du Lust").',
            ne: 'सही Perfekt रूप, अन्त्यमा क्रिया जाने सहायक वाक्य र शिष्ट Konjunktiv II ("hättest du Lust")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Tobias,

ich muss dir unbedingt von meinem vegetarischen Kochkurs am Samstag erzählen! Wir haben gemeinsam eine bunte Gemüsepfanne mit frischen Kräutern, ein cremiges Linsencurry und warmes Fladenbrot zubereitet. Die Stimmung in unserer kleinen Gruppe war total entspannt und wir haben beim Schnippeln viel gelacht.

Ab jetzt möchte ich viel öfter selbst kochen, weil ich dann genau weiß, welche Zutaten im Essen stecken. Außerdem spare ich damit jeden Monat eine Menge Geld im Vergleich zu Lieferdiensten.

Hättest du nächsten Sonntag um siebzehn Uhr Lust, das Linsencurry bei mir zusammen auszuprobieren?

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Tobias,', 'clue'],
            ['eine bunte Gemüsepfanne mit frischen Kräutern, ein cremiges Linsencurry und warmes Fladenbrot zubereitet. Die Stimmung in unserer kleinen Gruppe war total entspannt', 'answer'],
            ['weil ich dann genau weiß, welche Zutaten im Essen stecken. Außerdem spare ich damit jeden Monat eine Menge Geld', 'answer'],
            ['Hättest du nächsten Sonntag um siebzehn Uhr Lust, das Linsencurry bei mir zusammen auszuprobieren?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 93 words: covers every bullet with vivid dishes and two clear reasons, keeps friendly du-register, nails verb-final clauses ("weil ich dann genau weiß"), and proposes a concrete day and time.',
            ne: '९३ शब्दमा पूरा ४०/४० अंक: पकाएका परिकार र वातावरण स्पष्ट छ, दुईवटा बलिया कारण दिइएको छ, "weil" पछि क्रिया ठ्याक्कै अन्त्यमा छ र दिन-समय तोकेर निम्तो दिइएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Tobias,

wie geht es dir? Am Samstag war ich in einem Kochkurs in der Stadt. Es war sehr gut und das Essen war wirklich sehr lecker. Die anderen Leute im Kurs waren auch sehr nett. Ich will jetzt mehr selbst kochen, weil bestellen kostet immer so viel Geld und ist nicht gesund.

Willst du am Wochenende mal zu mir kommen und wir kochen zusammen etwas? Schreib mir bitte bald.

Tschüss
Lakshmi`,
          marks: [
            ['Es war sehr gut und das Essen war wirklich sehr lecker.', 'trap'],
            ['weil bestellen kostet immer so viel Geld', 'trap'],
            ['am Wochenende mal zu mir kommen', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40 (72 words): never names any dishes cooked in the course (bullet 1 half-missing), repeats basic A1 adjectives ("sehr gut", "sehr lecker", "sehr nett"), puts the verb in position 2 after "weil", and leaves the weekend plan vague.',
            ne: 'कोर्समा कुन-कुन परिकार पकाइयो भन्ने नै छुटेको छ, A1 स्तरका सामान्य शब्द दोहोरिएका छन्, "weil bestellen kostet" मा क्रिया अन्त्यमा नगएको गल्ती छ र भेट्ने समय स्पष्ट छैन।',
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
          'In einem Online-Forum diskutieren Nutzerinnen und Nutzer über das Thema „Selberkochen oder Lieferdienst – wie ernähren wir uns im Alltag?“. Sie lesen folgenden Beitrag von Jonas: „Nach einem langen Arbeitstag habe ich abends keine Energie mehr zum Kochen. Lieferdienste sparen mir jeden Abend mindestens eine Stunde Zeit.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Jonas’ Beitrag ein.',
            en: 'Briefly respond to Jonas’s comment.',
            ne: 'योनासको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Äußern Sie klar Ihre eigene Meinung zum Thema Selberkochen und Lieferdienst.',
            en: 'Clearly state your own view on cooking at home vs. using delivery services.',
            ne: 'आफैँ पकाउने र डेलिभरी मगाउने विषयमा आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Ansicht mit einem konkreten Beispiel aus Ihrem Alltag.',
            en: 'Support your opinion with a concrete everyday example.',
            ne: 'दैनिक जीवनको ठोस उदाहरणसहित आफ्नो तर्क पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reply to Jonas, clear personal stance, concrete example, ~80 words, no letter greeting or signature needed.',
            ne: 'योनासको विचारमा प्रतिक्रिया, स्पष्ट मत, ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात-अन्त्य चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Logical flow from concession ("Ich kann … gut verstehen, aber …") to personal position and practical example.',
            ne: 'तर्कसङ्गत प्रवाह: पहिले सहमति/बुझाइ अनि आफ्नो धारणा र उदाहरण।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Food & lifestyle terms (Verpackungsmüll, vorkochen, Zutaten, Ausgaben) at solid B1 range.',
            ne: 'B1 स्तरका सान्दर्भिक शब्द (Verpackungsmüll, vorkochen, Zutaten, Ausgaben) को प्रयोग।',
          },
          {
            criterion: 'Strukturen',
            en: 'Subordinate clauses (obwohl, dass, wenn), varied sentence openings, and accurate word order.',
            ne: 'सहायक वाक्य (obwohl, dass, wenn), विविध वाक्य सुरुवात र शुद्ध पदक्रम।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Ich kann Jonas’ Meinung gut verstehen, weil man nach einem anstrengenden Arbeitstag oft erschöpft ist. Trotzdem finde ich, dass regelmäßiges Selberkochen im Alltag deutlich besser ist als ständiges Bestellen.

Geliefertes Essen ist auf Dauer nicht nur teuer, sondern verursacht auch viel Verpackungsmüll und enthält häufig zu viel Salz oder Fett. In meinem eigenen Alltag hilft mir ein einfacher Trick: Am Sonntag koche ich eine große Portion Gemüsesuppe oder Reis mit Linsen vor. Unter der Woche brauche ich abends dann nur zehn Minuten, esse gesund und bestelle höchstens noch an besonderen Tagen.`,
          marks: [
            ['Ich kann Jonas’ Meinung gut verstehen, weil man nach einem anstrengenden Arbeitstag oft erschöpft ist.', 'answer'],
            ['Trotzdem finde ich, dass regelmäßiges Selberkochen im Alltag deutlich besser ist', 'answer'],
            ['Am Sonntag koche ich eine große Portion Gemüsesuppe oder Reis mit Linsen vor.', 'answer'],
            ['brauche ich abends dann nur zehn Minuten, esse gesund', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 91 words: responds directly to Jonas, gives a sharp personal opinion with real reasons ("Verpackungsmüll", cost, salt/fat), backs it up with a Sunday meal-prep example, and uses clean forum style without email headers.',
            ne: '९१ शब्दमा पूरा ४०/४० अंक: योनासको कुरामा सीधा प्रतिक्रिया, स्पष्ट मत, प्याकेजिङ फोहोर र खर्चको तर्क तथा आइतबार नै पकाएर राख्ने व्यावहारिक उदाहरण छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen,

ich habe das Thema hier im Forum gelesen und ich finde es sehr wichtig für alle. Kochen ist gut und gesund, aber ein Lieferdienst ist auch praktisch, wenn man abends müde ist. Ich koche manchmal selbst, weil es macht mir Spaß und es ist billiger. Aber manchmal bestelle ich Pizza mit Freunden. Jeder muss am Ende selbst entscheiden, was er essen will.

Viele Grüße`,
          marks: [
            ['Hallo zusammen,', 'trap'],
            ['Kochen ist gut und gesund, aber ein Lieferdienst ist auch praktisch', 'trap'],
            ['weil es macht mir Spaß', 'trap'],
            ['Jeder muss am Ende selbst entscheiden', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (66 words): ignores Jonas completely, uses an unnecessary email greeting and closing, stays fence-sitting with generic lines instead of a real everyday example, and gets verb position wrong after "weil".',
            ne: 'योनासको भनाइ छुटेको छ, फोरममा अनावश्यक चिठीको सुरुवात-अन्त्य राखिएको छ, ठोस उदाहरण छैन र "weil es macht" मा क्रियाको स्थान गलत छ।',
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
          'Sie haben sich im Kochstudio „Kraut & Rübe“ bei Frau Becker für den Kochkurs „Saisonale Küche vom Hof“ an diesem Samstag angemeldet. Wegen einer kurzfristigen Dienstplanänderung in Ihrem Nebenjob können Sie leider nicht teilnehmen. Schreiben Sie eine kurze formelle E-Mail an Frau Becker (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie kurz den Grund für Ihre Absage.',
            en: 'Apologize politely and briefly give the reason for cancelling.',
            ne: 'शिष्ट माफी मागेर आउन नसक्ने कारण छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Sie Ihren Platz auf einen Termin im nächsten Monat umbuchen können.',
            en: 'Ask whether you can move your spot to a date next month.',
            ne: 'आफ्नो सिट अर्को महिनाको मितिमा सार्न मिल्छ कि मिल्दैन भनेर सोध्नुहोस्।',
          },
          {
            de: 'Bedanken Sie sich im Voraus und bitten Sie um eine kurze Rückmeldung.',
            en: 'Thank her in advance and ask for a brief reply.',
            ne: 'अग्रिम धन्यवाद दिएर छोटो जवाफका लागि अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets included cleanly with formal greeting ("Sehr geehrte Frau Becker,") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा स्पष्ट पूरा र सही औपचारिक सुरुवात-अन्त्य तथा पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Concise, polite two-paragraph message around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र स्पष्ट दुई अनुच्छेदको प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal wording (kurzfristige Absage, umbuchen, Verständnis, Rückmeldung) with no casual slang.',
            ne: 'उपयुक्त औपचारिक शब्द (kurzfristige Absage, umbuchen, Rückmeldung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct "da/weil" clause, indirect "ob"-question with verb at the end, and capitalized "Sie / Ihnen".',
            ne: 'सही "da/weil" वाक्य, अन्त्यमा क्रिया भएको "ob"-प्रश्न र ठूलो अक्षरको "Sie / Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Becker,

leider muss ich den Kochkurs am Samstag absagen, da sich mein Dienstplan im Nebenjob kurzfristig geändert hat. Dafür bitte ich herzlich um Entschuldigung.

Könnten Sie meinen Platz auf einen Termin im nächsten Monat umbuchen? Vielen Dank im Voraus für eine kurze Rückmeldung.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Becker,', 'clue'],
            ['da sich mein Dienstplan im Nebenjob kurzfristig geändert hat.', 'answer'],
            ['bitte ich herzlich um Entschuldigung.', 'answer'],
            ['Könnten Sie meinen Platz auf einen Termin im nächsten Monat umbuchen?', 'answer'],
            ['Vielen Dank im Voraus für eine kurze Rückmeldung.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (51 words): exact formal greeting and closing with full name, clean "da"-clause for the shift change, sincere apology, polite Konjunktiv II rebooking request, and warm thank-you.',
            ne: '५१ शब्दमा पूरा २०/२० अंक: सही औपचारिक सुरुवात र पूरा नामसहितको अन्त्य, "da" प्रयोग गरेर स्पष्ट कारण, विनम्र माफी र Konjunktiv II मा सिट सार्ने अनुरोध छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Becker,

ich kann am Samstag nicht zum Kochkurs kommen, weil ich muss plötzlich arbeiten. Geben Sie mir bitte einen neuen Termin nächsten Monat und antworten Sie mir schnell!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Becker,', 'trap'],
            ['weil ich muss plötzlich arbeiten.', 'trap'],
            ['Geben Sie mir bitte einen neuen Termin', 'trap'],
            ['antworten Sie mir schnell!', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (33 words): "Hallo" and "Viele Grüße" break formal Sie-register, misses both the apology and thank-you, uses demanding imperatives, and puts the verb in position 2 after "weil".',
            ne: '"Hallo" र "Viele Grüße" औपचारिक इमेलमा मिल्दैन, माफी र धन्यवाद छुटेको छ, आदेशजस्तो शैली छ र "weil ich muss" मा क्रियाको क्रम गलत छ।',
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
        promptTitle: 'Einen internationalen Kochabend für den Deutschkurs organisieren',
        directionsDe:
          'Am Ende Ihres B1-Deutschkurses möchten Sie gemeinsam mit Ihrem Kurspartner / Ihrer Kurspartnerin einen Kochabend für zwölf Leute aus Ihrer Klasse organisieren. Planen Sie alle vier Punkte zusammen und treffen Sie konkrete Absprachen:',
        cards: [
          {
            head: 'Wann & wo?',
            prompt: 'An welchem Abend und in welcher Küche können alle zwölf Personen bequem kochen?',
            cue: 'Stichwort: Samstag 17:30 Uhr · Gemeinschaftsküche Bürgerhaus',
          },
          {
            head: 'Welche Gerichte?',
            prompt: 'Was soll gekocht werden, damit auch Vegetarier und Allergiker satt werden?',
            cue: 'Stichwort: vegetarisches Buffet (Linsencurry, Gemüsemomos, Salat, Brot)',
          },
          {
            head: 'Einkauf & Kosten?',
            prompt: 'Wo kaufen Sie frische Zutaten ein und wie teilen Sie das Budget fair auf?',
            cue: 'Stichwort: Wochenmarkt / Hofladen · max. 8 € pro Person',
          },
          {
            head: 'Aufgaben & Reste?',
            prompt: 'Wer kocht was, wer räumt auf und was passiert mit übrig gebliebenem Essen?',
            cue: 'Stichwort: 3 kleine Teams · Dosen für Reste mitbringen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich total auf unseren Abschluss-Kochabend! Wollen wir das einfach am Donnerstag nach dem Kurs bei mir in der WG-Küche machen?',
            en: 'Hi Lakshmi! I’m really excited about our end-of-course cooking night! Should we just do it Thursday after class in my shared flat’s kitchen?',
            ne: 'हाई लक्ष्मी! कोर्स सकिएको खुसीमा कुकिङ नाइट गर्ने कुरा मलाई गजब लाग्यो! बिहीबार कक्षापछि मेरै फ्ल्याटको भान्सामा गरौँ कि?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Stimmt, für zwölf Leute ist meine WG viel zu eng! Und was sollen wir kochen? Ich dachte an klassische Schnitzel mit Pommes – das mögen doch fast alle.',
            en: 'True, my flat is way too cramped for twelve people! And what should we cook? I thought of classic schnitzel with fries — almost everyone likes that.',
            ne: 'हो त, १२ जनाका लागि मेरो फ्ल्याट धेरै सानो हुन्छ! अनि के पकाउने त? मैले त स्निट्जेल र फ्राइज सोचेको थिएँ — लगभग सबैलाई मन पर्छ नि।',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Super, vegetarisches Buffet klingt viel fairer! Wo kaufen wir die ganzen Sachen ein und wie teilen wir Einkauf und Aufräumen am besten auf?',
            en: 'Great, a vegetarian buffet sounds much fairer! Where should we buy everything and how should we split up shopping and cleanup?',
            ne: 'गजब, शाकाहारी बफे अझ निष्पक्ष सुनिन्छ! सामान कहाँ किन्ने अनि किनमेल र सरसफाइ कसरी बाँड्ने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich total auf unseren Abschluss-Kochabend! Wollen wir das einfach am Donnerstag nach dem Kurs bei mir in der WG-Küche machen?',
            marks: [
              ['am Donnerstag nach dem Kurs', 'trap'],
              ['bei mir in der WG-Küche', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Moritz! Ich finde die Idee toll, aber Donnerstagabend müssen einige aus dem Kurs früh schlafen, weil sie am Freitag arbeiten. Außerdem wird eine WG-Küche mit zwölf Personen viel zu eng! Wie wäre es mit Samstag um halb sechs in der Gemeinschaftsküche im Bürgerhaus? Dort gibt es zwei große Herde und die Miete ist für Gruppen sehr günstig.',
            marks: [
              ['Wie wäre es mit Samstag um halb sechs', 'clue'],
              ['in der Gemeinschaftsküche im Bürgerhaus', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Guter Einwand, Samstag im Bürgerhaus passt viel besser! Und was meinst du zum Essen? Sollen wir einfach Schnitzel mit Bratkartoffeln machen?',
            marks: [
              ['Schnitzel mit Bratkartoffeln', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Drei Leute aus unserem Kurs essen gar kein Fleisch, und ein paar verzichten auf Schweinefleisch. Deshalb fände ich ein buntes vegetarisches Buffet viel besser: Wir könnten mein nepalesisches Linsencurry, gedämpfte Gemüsemomos, einen frischen Kartoffelsalat und Bauernbrot machen. Dann kann wirklich jeder alles probieren!',
            marks: [
              ['Deshalb fände ich ein buntes vegetarisches Buffet viel besser', 'clue'],
              ['nepalesisches Linsencurry, gedämpfte Gemüsemomos, einen frischen Kartoffelsalat und Bauernbrot', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Mega Idee, auf die Momos freue ich mich jetzt schon! Wie regeln wir den Einkauf, das Geld und am Ende das Aufräumen?',
            marks: [
              ['Einkauf, das Geld und am Ende das Aufräumen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Am Samstagmorgen könnten wir das Gemüse frisch auf dem Wochenmarkt oder im Hofladen holen, dann bleiben die Kosten sicher unter acht Euro pro Person. Ich reserviere morgen die Küche und schreibe die Einkaufsliste. Könntest du im Kurs das Geld einsammeln und alle bitten, leere Dosen mitzubringen, damit wir Reste mitnehmen und nichts wegwerfen? Am Ende spülen einfach alle zusammen zwanzig Minuten ab – abgemacht?',
            marks: [
              ['auf dem Wochenmarkt oder im Hofladen holen', 'answer'],
              ['unter acht Euro pro Person', 'answer'],
              ['Ich reserviere morgen die Küche und schreibe die Einkaufsliste.', 'answer'],
              ['leere Dosen mitzubringen, damit wir Reste mitnehmen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Strong B1 pairs negotiate naturally instead of saying "Ja, super" to everything: politely explain why the partner’s first venue and menu won’t fit the whole group, suggest practical alternatives, and divide clear tasks at the end.',
          ne: 'सबै कुरामा "Ja, super" भन्नुको सट्टा तर्कसहित विकल्प दिनुहोस्: साथीको पहिलो ठाउँ र मेनु किन सबैलाई मिल्दैन भनेर शिष्ट भाषामा सम्झाउनुहोस् र अन्त्यमा काम स्पष्ट बाँड्नुहोस्।',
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
        promptTitle: 'Selberkochen oder Essen bestellen – was passt besser in den Alltag?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und erklären Sie kurz den Aufbau Ihrer Präsentation.',
            cue: 'Begrüßung · Selberkochen vs. Lieferdienst · 4 Punkte',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Wie organisieren Sie Ihr eigenes Essen im Alltag zwischen Kurs, Arbeit oder Studium?',
            cue: 'Sonntags vorkochen · frisches Marktgemüse · bestellen nur im Prüfungsstress',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie ernähren sich Familien und junge Menschen typischerweise in Nepal?',
            cue: 'Täglich frisches Dal Bhat & Marktgemüse · in Kathmandu auch Liefer-Apps bei Jungen',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vor- und Nachteile haben Selberkochen und Essenslieferdienste?',
            cue: 'Kochen: gesund, günstig, wenig Müll · Bestellen: spart Zeit, aber teuer & viel Verpackung',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre eigene Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Einfach selber kochen als Basis · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir kommen nun zu Teil zwei. Bitte halten Sie Ihre Präsentation. Sie haben etwa drei Minuten Zeit.',
            en: 'Now we move to Part 2. Please give your presentation. You have about three minutes.',
            ne: 'अब हामी भाग २ मा पुग्यौँ। कृपया आफ्नो प्रस्तुति दिनुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Nutzen Sie Ihre Notizen gern als Stütze, aber sprechen Sie bitte möglichst frei. Bitte schön!',
            en: 'Feel free to glance at your notes for support, but please speak as freely as possible. Go ahead!',
            ne: 'आफ्नो नोटलाई सहारा बनाउन सक्नुहुन्छ, तर सकेसम्म खुलेर बोल्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Selberkochen oder Essen bestellen – was passt besser in den Alltag?“ sprechen. Zuerst erzähle ich kurz von meinen eigenen Erfahrungen. Danach schildere ich die Situation in meinem Heimatland Nepal, vergleiche die wichtigsten Vor- und Nachteile und nenne zum Schluss meine persönliche Meinung.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss meine persönliche Meinung.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine eigenen Erfahrungen betrifft, habe ich in meinem ersten Semester in Deutschland oft abends Essen bestellt, weil ich nach dem Deutschkurs müde war. Schnell habe ich aber gemerkt, wie stark das mein Budget belastet. Heute gehe ich samstags auf den Markt oder in einen kleinen Hofladen und koche am Sonntag für mehrere Tage vor – nur in stressigen Prüfungswochen bestelle ich mir ausnahmsweise noch eine Pizza.',
            marks: [
              ['Was meine eigenen Erfahrungen betrifft,', 'clue'],
              ['koche am Sonntag für mehrere Tage vor', 'answer'],
              ['nur in stressigen Prüfungswochen bestelle ich mir ausnahmsweise', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal spielt das tägliche Frischkochen traditionell eine sehr große Rolle. In fast allen Familien gibt es zweimal am Tag frisch gekochtes Dal Bhat mit Linsen, Reis und saisonalem Gemüse, das morgens auf dem lokalen Markt gekauft wird. In großen Städten wie Kathmandu nutzen Studierende und junge Berufstätige inzwischen aber auch immer öfter Liefer-Apps, besonders am Wochenende oder nach langen Arbeitstagen im Büro.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['zweimal am Tag frisch gekochtes Dal Bhat mit Linsen, Reis und saisonalem Gemüse', 'answer'],
              ['In großen Städten wie Kathmandu nutzen Studierende und junge Berufstätige inzwischen aber auch immer öfter Liefer-Apps', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Beide Möglichkeiten haben natürlich Vor- und Nachteile. Ein klarer Vorteil von Lieferdiensten ist die große Zeitersparnis: Man muss weder einkaufen noch abwaschen und kann aus vielen Küchen weltweit wählen. Andererseits sind gelieferte Mahlzeiten ziemlich teuer, erzeugen enorme Mengen Verpackungsmüll und enthalten oft viel Salz oder Fett. Wer selbst kocht, isst gesünder, spart Geld und kontrolliert alle Zutaten – braucht dafür aber etwas Planung und Energie am Abend.',
            marks: [
              ['Ein klarer Vorteil von Lieferdiensten ist die große Zeitersparnis', 'answer'],
              ['erzeugen enorme Mengen Verpackungsmüll', 'answer'],
              ['Wer selbst kocht, isst gesünder, spart Geld und kontrolliert alle Zutaten', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach sollte einfaches Selberkochen die normale Basis für unseren Alltag bleiben. Man muss ja keine komplizierten Menüs kochen – schon schnelle Gerichte in zwanzig Minuten oder Vorkochen machen einen riesigen Unterschied für Gesundheit und Geldbeutel. Ein Lieferdienst ist für mich eine nette Ausnahme, aber kein täglicher Ersatz. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['sollte einfaches Selberkochen die normale Basis für unseren Alltag bleiben.', 'answer'],
              ['Ein Lieferdienst ist für mich eine nette Ausnahme, aber kein täglicher Ersatz.', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Aim for ~35 seconds per slide so you finish calmly within 3 minutes. Link each slide cleanly ("Was meine eigenen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Andererseits…") and end by explicitly inviting questions.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्डको सन्तुलन राख्नुहोस् ताकि ३ मिनेटभित्र सहजै सकियोस्। स्लाइड बदल्दा स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस् र अन्त्यमा प्रश्न सोध्न निमन्त्रणा दिनुहोस्।',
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
        promptTitle: 'Rückmeldung geben, nachfragen und spontan antworten',
        directionsDe:
          'Nach Ihrer Präsentation beantworten Sie spontan die Rückfragen Ihres Partners und der Prüfenden. Anschließend geben Sie eine kurze, konkrete Rückmeldung zum Vortrag Ihres Partners (Thema: „Vegetarische Kantinen in Schulen und Betrieben“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Fragen antworten',
            prompt: 'Reagieren Sie freundlich auf Rückfragen und stützen Sie Ihre Antwort mit einem kurzen Beispiel.',
            cue: '„Vielen Dank für deine Frage! Bei mir klappt … am besten.“',
          },
          {
            head: '2. Feedback & Rückfrage geben',
            prompt: 'Heben Sie einen konkreten Punkt aus dem Partnervortrag positiv hervor und stellen Sie eine offene Frage.',
            cue: '„Dein Vortrag war sehr anschaulich, besonders … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag, Lakshmi! Besonders spannend fand ich deinen Bericht über das frische Dal Bhat in Nepal. Welches schnelle Gericht kochst du unter der Woche am liebsten, wenn du nur zwanzig Minuten Zeit hast?',
            en: 'Thanks for your great talk, Lakshmi! I found your description of fresh Dal Bhat in Nepal really interesting. What quick dish do you like cooking most on weekdays when you only have twenty minutes?',
            ne: 'राम्रो प्रस्तुतिको लागि धन्यवाद लक्ष्मी! नेपालमा ताजा दालभात पकाउने कुरा एकदम रोचक लाग्यो। हप्ताको बीचमा जम्मा २० मिनेट मात्र समय हुँदा तिमी कुन छिटो परिकार पकाउन मन पराउँछ्यौ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Frau Shrestha, glauben Sie, dass junge Menschen heute noch zu Hause in der Familie kochen lernen oder eher durch Kochvideos im Internet?',
            en: 'Thank you! Ms. Shrestha, do you think young people today still learn to cook at home with their families, or mostly from online cooking videos?',
            ne: 'धन्यवाद! सुश्री श्रेष्ठ, के तपाईंलाई लाग्छ कि आजभोलिका युवाहरूले घरपरिवारमै पकाउन सिक्छन् कि इन्टरनेटका कुकिङ भिडियोबाट बढी सिक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag, Lakshmi! Besonders spannend fand ich deinen Bericht über das frische Dal Bhat in Nepal. Welches schnelle Gericht kochst du unter der Woche am liebsten, wenn du nur zwanzig Minuten Zeit hast?',
            marks: [
              ['wenn du nur zwanzig Minuten Zeit hast?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Moritz! Wenn ich wenig Zeit habe, koche ich am liebsten rote Linsen mit Kurkuma, Tomaten und Spinat – rote Linsen müssen nämlich nicht eingeweicht werden und sind in fünfzehn Minuten weich. Dazu mache ich schnell Reis oder esse warmes Vollkornbrot, das macht richtig satt und schmeckt super.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['rote Linsen mit Kurkuma, Tomaten und Spinat', 'answer'],
              ['sind in fünfzehn Minuten weich', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage, Frau Prüferin: Ich denke, dass heute beides zusammenkommt. Die Grundkenntnisse – zum Beispiel, wie man Zwiebeln schneidet oder Gewürze richtig anröstet – lernt man oft noch von den Eltern oder Großeltern. Sobald junge Leute aber in ihre erste eigene Wohnung ziehen, schauen fast alle zusätzlich kurze Videos im Internet, um neue vegetarische oder internationale Rezepte auszuprobieren.',
            marks: [
              ['Ich denke, dass heute beides zusammenkommt.', 'answer'],
              ['lernt man oft noch von den Eltern oder Großeltern', 'answer'],
              ['schauen fast alle zusätzlich kurze Videos im Internet', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Moritz, dein Vortrag über vegetarische Kantinen hat mir übrigens sehr gut gefallen! Besonders überzeugend fand ich dein Beispiel aus deiner eigenen Firma, dass gute Gewürze wichtiger sind als strenge Verbote. Mich würde noch interessieren: Glaubst du, dass Schulen den Schülerinnen und Schülern auch selbst Kochkurse anbieten sollten?',
            marks: [
              ['Besonders überzeugend fand ich dein Beispiel aus deiner eigenen Firma', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['Schulen den Schülerinnen und Schülern auch selbst Kochkurse anbieten sollten?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never settle for "Danke, war gut!" Praise one specific detail from your partner’s talk ("dein Beispiel aus deiner eigenen Firma"), then ask a thoughtful follow-up question that invites a real answer.',
          ne: '"Danke, war gut!" मात्र भनेर नछोड्नुहोस्। साथीको प्रस्तुतिबाट मन परेको एउटा ठोस बुँदा खुलाएर प्रशंसा गर्नुहोस् र लगत्तै सार्थक खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_09
