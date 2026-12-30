// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 11
// Theme: Demografie, Alter & Pflege (Fachkräftemangel in der Pflege, Assistenzrobotik im Seniorenheim, Flexibles Rentenalter, Mehrgenerationenwohnen, Pflegeheim-Besuchsordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_11 = {
  id: 'b2-11',
  level: 'b2',
  title: 'Übungssatz 11 · Demografie, Alter & Pflege',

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
            prompt: 'Die kommunale Pflegeberatungsstelle verlangt für das Erstgespräch eine Gebühr.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wann bietet die Beratungsstelle eine offene Sprechstunde ohne Termin an?',
            options: [
              { key: 'a', label: 'a', text: 'Montagmorgens ab acht Uhr.' },
              { key: 'b', label: 'b', text: 'Donnerstagnachmittags von vierzehn bis siebzehn Uhr.' },
              { key: 'c', label: 'c', text: 'Samstags am Vormittag.' },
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
                speaker: 'Tobias',
                gender: 'male',
                de: 'Sag mal, Lakshmi, wie kommst du eigentlich mit der neuen Spracherkennungs-App für unsere Pflegeberichte zurecht? Am Anfang warst du ja ziemlich skeptisch, ob das System unsere Fachbegriffe überhaupt richtig versteht.',
                marks: [
                  ['Am Anfang warst du ja ziemlich skeptisch', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Stimmt, die ersten drei Tage fand ich das Diktieren wirklich gewöhnungsbedürftig. Inzwischen möchte ich das Programm aber gar nicht mehr missen: Seit das Update läuft, spare ich pro Schicht locker eine halbe Stunde am Computer und habe mehr Ruhe für die Bewohnerinnen.',
                marks: [
                  ['die ersten drei Tage fand ich das Diktieren wirklich gewöhnungsbedürftig', 'trap'],
                  ['spare ich pro Schicht locker eine halbe Stunde am Computer und habe mehr Ruhe für die Bewohnerinnen', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Das klingt ermutigend, vielleicht probiere ich sie nächste Woche doch mal aus. Mich belastet im Moment allerdings etwas ganz anderes. Mit den Nachtschichten komme ich gut klar, und unsere Wochenendzulagen wurden ja kürzlich angehoben. Was mich wirklich fertig macht, ist das ständige kurzfristige Einspringen an eigentlich freien Tagen – ich kann mit meiner Familie kaum noch ein Wochenende sicher planen.',
                marks: [
                  ['Mit den Nachtschichten komme ich gut klar', 'trap'],
                  ['unsere Wochenendzulagen wurden ja kürzlich angehoben', 'trap'],
                  ['ist das ständige kurzfristige Einspringen an eigentlich freien Tagen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Lakshmi spart durch die neue Dokumentations-App inzwischen spürbar Zeit während ihrer Schicht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Anfangs-Skepsis-Falle',
                  en: 'Initial-doubt pivot trap',
                  ne: 'सुरुको शंका र पछिको बदलाव जाल',
                },
                evidence: 'spare ich pro Schicht locker eine halbe Stunde am Computer und habe mehr Ruhe für die Bewohnerinnen.',
                explain: {
                  en: 'Lakshmi was skeptical only during the first three days. Now (“Inzwischen”) she saves a solid half hour per shift.',
                  ne: 'Lakshmi सुरुका तीन दिन मात्र अलि असहज थिइन्। अहिले (“Inzwischen”) हरेक सिफ्टमा आधा घण्टा समय बच्ने बताउँछिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was belastet Tobias bei seiner Arbeit derzeit am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die körperliche Anstrengung während der Nachtschichten.' },
                  { key: 'b', label: 'b', text: 'Das häufige ungeplante Einspringen an freien Tagen.' },
                  { key: 'c', label: 'c', text: 'Zu niedrige Zuschläge für Arbeit am Wochenende.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out grievances trap',
                  ne: 'नकारिएका समस्याको जाल',
                },
                evidence: 'Was mich wirklich fertig macht, ist das ständige kurzfristige Einspringen an eigentlich freien Tagen',
                explain: {
                  en: 'Tobias handles night shifts fine and notes weekend bonuses were raised. His real exhaustion comes from being called in at short notice on days off.',
                  ne: 'Tobias लाई नाइट सिफ्ट ठीकै लाग्छ र शनिबार-आइतबारको भत्ता पनि बढिसकेको छ। उनलाई सबैभन्दा गाह्रो बिदाको दिन अचानक काममा बोलाइने बानीले पारेको छ।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Kowalski',
                gender: 'male',
                de: 'Guten Tag, Frau Sommer. Meine Mutter wird nächste Woche nach ihrer Hüftoperation aus dem Krankenhaus entlassen. Wir hoffen auf Pflegegrad drei, aber der Gutachter vom Medizinischen Dienst war noch gar nicht da – wir haben erst gestern den vorläufigen Antrag abgeschickt.',
                marks: [
                  ['Wir hoffen auf Pflegegrad drei', 'trap'],
                  ['der Gutachter vom Medizinischen Dienst war noch gar nicht da', 'answer'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Keine Sorge, Herr Kowalski, in genau solchen Fällen nach einer Operation gibt es eine beschleunigte Begutachtung innerhalb einer Woche. Sie müssen also nicht monatelang auf den Bescheid warten.',
                marks: [
                  ['eine beschleunigte Begutachtung innerhalb einer Woche', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kowalski',
                gender: 'male',
                de: 'Das beruhigt mich sehr! Soll ich denn jetzt sofort meine Stelle kündigen oder direkt ein privates Pflegeheim suchen, damit meine Mutter nach der Entlassung nicht allein in ihrer Wohnung sitzt?',
                marks: [
                  ['sofort meine Stelle kündigen', 'trap'],
                  ['direkt ein privates Pflegeheim suchen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Bitte treffen Sie jetzt keine überstürzte Entscheidung und kündigen Sie auf keinen Fall Ihren Beruf. Wenden Sie sich als Allererstes noch heute an den Sozialdienst im Krankenhaus. Die Kolleginnen dort organisieren nahtlos einen Platz für die Übergangs-Kurzzeitpflege und beantragen direkt ein Pflegebett sowie Haltegriffe fürs Bad.',
                marks: [
                  ['kündigen Sie auf keinen Fall Ihren Beruf', 'trap'],
                  ['Wenden Sie sich als Allererstes noch heute an den Sozialdienst im Krankenhaus. Die Kolleginnen dort organisieren nahtlos einen Platz für die Übergangs-Kurzzeitpflege', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die Mutter von Herrn Kowalski hat bereits eine verbindliche Einstufung in Pflegegrad drei erhalten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Wunsch-vs.-Tatsache-Falle',
                  en: 'Hope-vs.-fact trap',
                  ne: 'आशा र यथार्थ छुट्याउने जाल',
                },
                evidence: 'Wir hoffen auf Pflegegrad drei, aber der Gutachter vom Medizinischen Dienst war noch gar nicht da',
                explain: {
                  en: 'Care level 3 is only what they hope for (“hoffen auf”). The medical assessor has not visited yet and only a provisional application was sent yesterday.',
                  ne: 'केयर लेभल ३ त उनीहरूको आशा मात्र हो; जाँच गर्ने विज्ञ अझै आएका छैनन् र हिजो मात्र निवेदन पठाइएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was rät Frau Sommer Herrn Kowalski als ersten konkreten Schritt?',
                options: [
                  { key: 'a', label: 'a', text: 'Seine Arbeitsstelle vorübergehend selbst zu kündigen.' },
                  { key: 'b', label: 'b', text: 'Sofort einen dauerhaften Platz in einem privaten Pflegeheim zu mieten.' },
                  { key: 'c', label: 'c', text: 'Den Sozialdienst im Krankenhaus wegen Übergangspflege und Hilfsmitteln einzuschalten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-ideas trap',
                  ne: 'अस्वीकार गरिएका उपायको जाल',
                },
                evidence: 'Wenden Sie sich als Allererstes noch heute an den Sozialdienst im Krankenhaus. Die Kolleginnen dort organisieren nahtlos einen Platz für die Übergangs-Kurzzeitpflege',
                explain: {
                  en: 'She warns against quitting his job or rushing into a permanent home, telling him to contact the hospital social service first for short-term transitional care and home equipment.',
                  ne: 'उनले जागिर नछाड्न र हतारमा निर्णय नगर्न भन्दै सबैभन्दा पहिले अस्पतालको सोसल सर्भिसमा सम्पर्क गरेर अस्थायी केयर र आवश्यक सामान मिलाउन सुझाउँछिन्।',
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
                de: 'In Freiburg boomt das Projekt „Wohnen für Hilfe“: Studierende ziehen günstig bei älteren Hausbesitzerinnen ein und packen im Gegenzug im Alltag mit an. Unser Reporter Janek Brandt hat nachgefragt, wie das im Alltag funktioniert.',
                marks: [
                  ['Wohnen für Hilfe', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Die Faustregel ist verblüffend schlicht: Pro Quadratmeter Wohnfläche leisten die jungen Mitbewohner eine Stunde Alltagshilfe im Monat – also etwa Einkaufen, Gartenarbeit oder Hilfe beim Einrichten des Tablets. Medizinische Pflegeleistungen wie das Verabreichen von Spritzen oder die Körperpflege sind dabei jedoch ausdrücklich ausgeschlossen; dafür bleiben professionelle Dienste zuständig.',
                marks: [
                  ['Einkaufen, Gartenarbeit oder Hilfe beim Einrichten des Tablets', 'clue'],
                  ['Medizinische Pflegeleistungen wie das Verabreichen von Spritzen oder die Körperpflege sind dabei jedoch ausdrücklich ausgeschlossen', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Wie mir die Projektleiterin erzählte, scheitern Wohngemeinschaften zwischen Jung und Alt selten an unterschiedlichen Hobbys oder verschiedenen Essenszeiten. Entscheidend für ein harmonisches Miteinander sei vielmehr, gleich zu Beginn klare schriftliche Absprachen zu Ruhezeiten, Besuch und den gemeinsamen Räumen festzuhalten.',
                marks: [
                  ['selten an unterschiedlichen Hobbys oder verschiedenen Essenszeiten', 'trap'],
                  ['gleich zu Beginn klare schriftliche Absprachen zu Ruhezeiten, Besuch und den gemeinsamen Räumen festzuhalten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die teilnehmenden Studierenden übernehmen auch medizinische Pflegeaufgaben für die Seniorinnen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausschluss-Regel-Falle',
                  en: 'Explicit-exclusion trap',
                  ne: 'स्पष्ट निषेधको जाल',
                },
                evidence: 'Medizinische Pflegeleistungen wie das Verabreichen von Spritzen oder die Körperpflege sind dabei jedoch ausdrücklich ausgeschlossen',
                explain: {
                  en: 'Students only do everyday chores like shopping or tablet setup. Medical nursing tasks are explicitly excluded and left to professionals.',
                  ne: 'विद्यार्थीले किनमेल वा बगैँचाको काम मात्र सघाउँछन्। सुई लगाउने वा शरीर सफा गर्नेजस्ता मेडिकल हेरचाह पूरै निषेध गरिएको छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was ist laut der Projektleiterin am wichtigsten für ein gutes Zusammenleben?',
                options: [
                  { key: 'a', label: 'a', text: 'Klare schriftliche Vereinbarungen zu Alltagsregeln gleich am Anfang.' },
                  { key: 'b', label: 'b', text: 'Möglichst identische Freizeitinteressen von Jung und Alt.' },
                  { key: 'c', label: 'c', text: 'Täglich gemeinsame Mahlzeiten zu festen Uhrzeiten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Selten-vs.-Entscheidend-Falle',
                  en: 'Rarely-vs.-decisive trap',
                  ne: 'कम महत्त्व र मुख्य कारण छुट्याउने जाल',
                },
                evidence: 'Entscheidend für ein harmonisches Miteinander sei vielmehr, gleich zu Beginn klare schriftliche Absprachen zu Ruhezeiten, Besuch und den gemeinsamen Räumen festzuhalten.',
                explain: {
                  en: 'Different hobbies and mealtimes rarely cause trouble; clear written agreements on quiet hours, visitors, and shared rooms right at the start are decisive.',
                  ne: 'फरक सौख वा खाना खाने समयले समस्या ल्याउँदैन। सुरुमै शान्त समय, पाहुना र साझा कोठाबारे लिखित सहमति गर्नु नै मुख्य कुरा हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Miriam, im Büro heißt es, du willst schon mit dreiundsechzig komplett aufhören und dafür dauerhafte Rentenabschläge in Kauf nehmen. Stimmt das wirklich?',
                marks: [
                  ['schon mit dreiundsechzig komplett aufhören', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ach, da läuft wieder die Gerüchteküche, Stefan! Ein plötzlicher Ausstieg von hundert auf null wäre überhaupt nichts für mich. Ich habe stattdessen beantragt, meine Wochenarbeitszeit in den letzten drei Jahren vor der regulären Rente schrittweise auf sechzig Prozent zu reduzieren. So kann ich in Ruhe meine Nachfolgerin einarbeiten und habe gleichzeitig Zeit fürs Ehrenamt.',
                marks: [
                  ['Ein plötzlicher Ausstieg von hundert auf null wäre überhaupt nichts für mich', 'trap'],
                  ['meine Wochenarbeitszeit in den letzten drei Jahren vor der regulären Rente schrittweise auf sechzig Prozent zu reduzieren', 'answer'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Das klingt tatsächlich viel vernünftiger als das Gerücht. Meine Abteilungsleiterin wäre bei mir sicher auch offen dafür, und meine Arbeit macht mir nach wie vor Spaß. Leider zahlen meine Frau und ich aber noch vier Jahre lang unseren Hauskredit ab – da kann ich mir das geringere Nettogehalt in Teilzeit finanziell einfach noch nicht leisten.',
                marks: [
                  ['Meine Abteilungsleiterin wäre bei mir sicher auch offen dafür', 'trap'],
                  ['meine Arbeit macht mir nach wie vor Spaß', 'trap'],
                  ['zahlen meine Frau und ich aber noch vier Jahre lang unseren Hauskredit ab – da kann ich mir das geringere Nettogehalt in Teilzeit finanziell einfach noch nicht leisten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Miriam möchte ihre Arbeitszeit vor dem regulären Renteneintritt stufenweise verringern.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Gerücht-vs.-Plan-Falle',
                  en: 'Rumor-vs.-real-plan trap',
                  ne: 'हल्ला र वास्तविक योजना छुट्याउने जाल',
                },
                evidence: 'Ich habe stattdessen beantragt, meine Wochenarbeitszeit in den letzten drei Jahren vor der regulären Rente schrittweise auf sechzig Prozent zu reduzieren.',
                explain: {
                  en: 'Miriam debunks the rumor about quitting abruptly at 63 and confirms she applied to cut her hours step by step to 60% over her final three years.',
                  ne: '६३ वर्षमै पूरै काम छाड्ने हल्ला गलत हो; Miriam ले अवकाशअघिका तीन वर्षमा क्रमशः ६०% मा झार्ने निवेदन दिएकी छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum kommt dieses Teilzeitmodell für Stefan derzeit nicht infrage?',
                options: [
                  { key: 'a', label: 'a', text: 'Seine Abteilungsleiterin lehnt Teilzeit grundsätzlich ab.' },
                  { key: 'b', label: 'b', text: 'Er braucht wegen eines laufenden Hauskredits das volle Gehalt.' },
                  { key: 'c', label: 'c', text: 'Er möchte sich bald eine völlig neue Arbeitsstelle suchen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Leider zahlen meine Frau und ich aber noch vier Jahre lang unseren Hauskredit ab – da kann ich mir das geringere Nettogehalt in Teilzeit finanziell einfach noch nicht leisten.',
                explain: {
                  en: 'His boss would support it and he enjoys his job. The only blocker is his ongoing house loan, which requires his full net income for four more years.',
                  ne: 'उनकी म्यानेजर सहमत नै हुन्थिन् र काम पनि रमाइलो छ। तर घरको ऋण अझै ४ वर्ष तिर्न बाँकी भएकाले कम तलबमा चल्न गाह्रो हुने उनको कारण हो।',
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
                de: 'Zum Abschluss ein Hinweis aus der Stadtteilpolitik: Ab kommendem Samstag eröffnet im Bürgerhaus Nord ein monatliches Demenz-Café. Leiterin Petra Brenner erklärt, an wen sich das kostenlose Angebot richtet.',
                marks: [
                  ['ein monatliches Demenz-Café', 'clue'],
                ],
              },
              {
                speaker: 'Frau Brenner',
                gender: 'female',
                de: 'Viele denken bei dem Namen sofort an geschlossene Stationen in Pflegeheimen. Unser Treff richtet sich aber ausdrücklich an ältere Menschen mit beginnender Demenz, die noch zu Hause leben, sowie an ihre pflegenden Angehörigen. Niemand muss hier medizinische Befunde vorzeigen – im Mittelpunkt stehen Kaffee, vertraute Lieder und ein unkomplizierter Nachmittag ohne Scham.',
                marks: [
                  ['denken bei dem Namen sofort an geschlossene Stationen in Pflegeheimen', 'trap'],
                  ['richtet sich aber ausdrücklich an ältere Menschen mit beginnender Demenz, die noch zu Hause leben, sowie an ihre pflegenden Angehörigen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Brenner',
                gender: 'female',
                de: 'Während die Angehörigen sich in einer moderierten Gesprächsrunde über Alltagsfragen austauschen, machen wir übrigens keine Rechtsberatung und stellen auch keine ärztlichen Diagnosen. Stattdessen kümmern sich geschulte Fachkräfte im hellen Gartenzimmer liebevoll um die erkrankten Gäste – mit Musik, leichten Bewegungsübungen und gemeinsamen Fotobüchern, damit die Familien einmal neunzig Minuten tief durchatmen können.',
                marks: [
                  ['keine Rechtsberatung und stellen auch keine ärztlichen Diagnosen', 'trap'],
                  ['kümmern sich geschulte Fachkräfte im hellen Gartenzimmer liebevoll um die erkrankten Gäste – mit Musik, leichten Bewegungsübungen und gemeinsamen Fotobüchern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Das neue Demenz-Café steht ausschließlich Bewohnerinnen und Bewohnern von Pflegeheimen offen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Fehlannahme-Korrektur',
                  en: 'Misconception-correction trap',
                  ne: 'गलत अनुमान सच्याउने जाल',
                },
                evidence: 'Unser Treff richtet sich aber ausdrücklich an ältere Menschen mit beginnender Demenz, die noch zu Hause leben, sowie an ihre pflegenden Angehörigen.',
                explain: {
                  en: 'People assume nursing homes, but Frau Brenner states explicitly that the café is aimed at seniors with early dementia still living at home and their caregiving relatives.',
                  ne: 'नाम सुनेर वृद्धाश्रमका बासिन्दाका लागि मात्र होला भन्ने भ्रम पर्न सक्छ, तर यो घरमै बसिरहेका बिरामी र तिनका परिवारका लागि खुला छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Welches Angebot gibt es parallel zur Gesprächsrunde der Angehörigen?',
                options: [
                  { key: 'a', label: 'a', text: 'Kostenlose juristische Beratung zu Vorsorgevollmachten.' },
                  { key: 'b', label: 'b', text: 'Individuelle ärztliche Gedächtnistests durch Fachärzte.' },
                  { key: 'c', label: 'c', text: 'Begleitete Betreuung der erkrankten Gäste mit Musik und Bewegung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Leistungen-Falle',
                  en: 'Negated-services trap',
                  ne: 'नदिइने सेवाको जाल',
                },
                evidence: 'Stattdessen kümmern sich geschulte Fachkräfte im hellen Gartenzimmer liebevoll um die erkrankten Gäste – mit Musik, leichten Bewegungsübungen und gemeinsamen Fotobüchern',
                explain: {
                  en: 'Legal advice and medical diagnoses are explicitly ruled out (“keine Rechtsberatung … keine ärztlichen Diagnosen”). Trained staff look after the guests with music, gentle movement, and photo albums.',
                  ne: 'कानुनी सल्लाह र डाक्टरी जाँच हुँदैन भनेर स्पष्ट भनिएको छ। बरु तालिमप्राप्त कर्मचारीले संगीत, हल्का व्यायाम र फोटो एल्बममार्फत बिरामीको हेरचाह गर्छन्।',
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
          'Sie hören im Radio ein Interview mit der Pflegewissenschaftlerin Frau Dr. Hannah Richter über Assistenzrobotik im Seniorenheim. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange testet das Stuttgarter Seniorenheim die Assistenzroboter bereits?',
          options: [
            { key: 'a', label: 'a', text: 'Seit sechs Monaten.' },
            { key: 'b', label: 'b', text: 'Seit achtzehn Monaten.' },
            { key: 'c', label: 'c', text: 'Seit vier Jahren.' },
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
                de: 'Willkommen bei „Gesellschaft heute“. Mein Gast ist die Pflegewissenschaftlerin Frau Doktor Hannah Richter. Seit genau achtzehn Monaten begleiten Sie ein Modellprojekt in einem Stuttgarter Seniorenheim, in dem mehrere Assistenzroboter im Einsatz sind. Wenn Hörerinnen das Wort Pflegeroboter hören, denken viele sofort an Maschinen, die Menschen waschen oder Tabletten verteilen. Was machen die Geräte bei Ihnen tatsächlich?',
                marks: [
                  ['Seit genau achtzehn Monaten', 'clue'],
                  ['Maschinen, die Menschen waschen oder Tabletten verteilen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Richter',
                gender: 'female',
                de: 'Genau dieses Bild sorgt oft für unnötige Ängste. Weder die Körperpflege noch die Medikamentengabe wird bei uns jemals einer Maschine überlassen – beides verlangt menschliches Einfühlungsvermögen und medizinische Verantwortung. Unsere fahrbaren Assistenzsysteme übernehmen schlicht die ungeliebten Lauf- und Schleppwege: Sie transportieren schwere Wäschewagen zwischen den Etagen, liefern Getränkekisten auf die Station und holen Verbrauchsmaterial aus dem Lager im Keller.',
                marks: [
                  ['Weder die Körperpflege noch die Medikamentengabe wird bei uns jemals einer Maschine überlassen', 'trap'],
                  ['Sie transportieren schwere Wäschewagen zwischen den Etagen, liefern Getränkekisten auf die Station und holen Verbrauchsmaterial aus dem Lager im Keller', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und wie haben die hochbetagten Bewohnerinnen und Bewohner reagiert, als plötzlich ein sprechendes Gerät auf Rollen über den Flur fuhr? Gab es breite Ablehnung?',
                marks: [
                  ['Gab es breite Ablehnung', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Richter',
                gender: 'female',
                de: 'Ganz im Gegenteil – wir waren selbst überrascht, wie gelassen die über Achtzigjährigen damit umgingen. Natürlich ersetzt kein Gerät den Besuch der Enkel, das will auch niemand. Aber viele Bewohnerinnen schätzten es nach der ersten Neugier enorm, dass der kleine Serviceroboter sie freundlich ans Trinken erinnerte und auf Knopfdruck eine Flasche Wasser brachte, ohne dass sie ständig nach einer überlasteten Pflegekraft klingeln mussten. Das gab ihnen ein Stück Selbstständigkeit zurück.',
                marks: [
                  ['ersetzt kein Gerät den Besuch der Enkel', 'trap'],
                  ['freundlich ans Trinken erinnerte und auf Knopfdruck eine Flasche Wasser brachte, ohne dass sie ständig nach einer überlasteten Pflegekraft klingeln mussten. Das gab ihnen ein Stück Selbstständigkeit zurück', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Schauen wir auf das Pflegeteam selbst: Hat die Technik gehalten, was die Hersteller versprochen haben – etwa weniger Nachtdienstpersonal oder einen völlig störungsfreien Ablauf?',
                marks: [
                  ['weniger Nachtdienstpersonal oder einen völlig störungsfreien Ablauf', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Richter',
                gender: 'female',
                de: 'Also Störungen gab es anfangs durchaus, und wir haben keine einzige Nachtdienststelle abgebaut – das wäre völlig falsch. Die größte positive Überraschung für die Fachkräfte lag woanders: Laut unseren Schrittzählern sparten die Pflegerinnen im Schnitt fast zwei Kilometer Laufweg und dutzende schwere Hebevorgänge pro Dienst. Die körperliche Rückenschonung war spürbar, und plötzlich blieben zwischendurch wieder fünf ungeplante Minuten für ein echtes Gespräch am Bett.',
                marks: [
                  ['wir haben keine einzige Nachtdienststelle abgebaut', 'trap'],
                  ['sparten die Pflegerinnen im Schnitt fast zwei Kilometer Laufweg und dutzende schwere Hebevorgänge pro Dienst', 'answer'],
                  ['blieben zwischendurch wieder fünf ungeplante Minuten für ein echtes Gespräch am Bett', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Trotzdem lief das Projekt nicht ohne Hürden. Lag es vor allem an schwachen Akkus oder an explodierenden Stromkosten?',
                marks: [
                  ['schwachen Akkus oder an explodierenden Stromkosten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Richter',
                gender: 'female',
                de: 'Die Akkus halten inzwischen locker eine zwölfstündige Schicht durch, und der Stromverbrauch fällt kaum ins Gewicht. Das eigentliche Hindernis war ganz banal die Bausubstanz unseres fünfzig Jahre alten Hauses: Enge Flure, schwere selbstschließende Brandschutztüren und dicke Betonwände, hinter denen ständig das Funknetz abbrach, haben den Robotern im Alltag enorm zugesetzt.',
                marks: [
                  ['Die Akkus halten inzwischen locker eine zwölfstündige Schicht durch, und der Stromverbrauch fällt kaum ins Gewicht', 'trap'],
                  ['Enge Flure, schwere selbstschließende Brandschutztüren und dicke Betonwände, hinter denen ständig das Funknetz abbrach', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Neben den Transportrobotern testen manche Einrichtungen auch optische Sensoren und Kameras, die Stürze im Zimmer erkennen sollen. Da ziehen Sie aber eine sehr klare rote Linie – warum?',
                marks: [
                  ['eine sehr klare rote Linie', 'clue'],
                ],
              },
              {
                speaker: 'Frau Dr. Richter',
                gender: 'female',
                de: 'Nicht weil die Technik ungenau wäre oder die Pflegekassen sie verbieten würden – technisch funktioniert vieles bereits erstaunlich gut. Aber ein Pflegeheim ist kein Krankenhausflur, sondern das private Zuhause der Menschen. Eine lückenlose Überwachung im Schlaf- oder Badezimmer verletzt die Intimsphäre zutiefst, erst recht bei Bewohnern mit Demenz, die gar nicht mehr wirksam einwilligen können. Hier braucht es strikte ethische Grenzen.',
                marks: [
                  ['Nicht weil die Technik ungenau wäre oder die Pflegekassen sie verbieten würden', 'trap'],
                  ['Eine lückenlose Überwachung im Schlaf- oder Badezimmer verletzt die Intimsphäre zutiefst, erst recht bei Bewohnern mit Demenz, die gar nicht mehr wirksam einwilligen können', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wie lautet Ihr Fazit für die nächsten zehn Jahre: Steht uns die vollautomatisierte Pflege bevor, oder verabschieden wir uns aus Kostengründen wieder von der Robotik?',
                marks: [
                  ['vollautomatisierte Pflege', 'trap'],
                  ['aus Kostengründen wieder von der Robotik', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Richter',
                gender: 'female',
                de: 'Weder das eine noch das andere trifft die Wirklichkeit. Eine vollautomatisierte Pflege ist ethisch unerwünscht und fachlich unmöglich, aber die Technik komplett zu ignorieren können wir uns angesichts des Personalmangels ebenso wenig leisten. Sinnvoll eingesetzt bleiben Assistenzsysteme ein nützliches Werkzeug für schwere Routineaufgaben, während menschliche Nähe, Trost und klinisches Urteilsvermögen unersetzlich bleiben.',
                marks: [
                  ['Eine vollautomatisierte Pflege ist ethisch unerwünscht und fachlich unmöglich', 'trap'],
                  ['bleiben Assistenzsysteme ein nützliches Werkzeug für schwere Routineaufgaben, während menschliche Nähe, Trost und klinisches Urteilsvermögen unersetzlich bleiben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welche Aufgaben übernehmen die Assistenzroboter im Stuttgarter Modellprojekt tatsächlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Transportieren schwerer Wäsche, Getränke und Lagerwaren.' },
                  { key: 'b', label: 'b', text: 'Die selbstständige Körperpflege bettlägeriger Bewohner.' },
                  { key: 'c', label: 'c', text: 'Das Zusammenstellen und Ausgeben täglicher Medikamente.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Ausschluss',
                  en: 'Neither-nor exclusion trap',
                  ne: '“weder … noch” अस्वीकार जाल',
                },
                evidence: 'Sie transportieren schwere Wäschewagen zwischen den Etagen, liefern Getränkekisten auf die Station und holen Verbrauchsmaterial aus dem Lager im Keller.',
                explain: {
                  en: 'She explicitly rules out washing residents and giving medication (“Weder … noch”). The robots strictly handle heavy laundry carts, drinks, and basement supply runs.',
                  ne: 'शरीर सफा गर्ने र औषधि दिने काम मेसिनलाई दिइँदैन। रोबोटले त भारी लुगा, पानीका बाकस र गोदामका सामान ओसार्ने काम मात्र गर्छन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie reagierten viele ältere Bewohnerinnen und Bewohner nach der ersten Eingewöhnung auf das System?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Mehrheit lehnte die rollenden Geräte aus Angst entschieden ab.' },
                  { key: 'b', label: 'b', text: 'Sie erwarteten, dass die Roboter regelmäßige Familienbesuche ersetzen.' },
                  { key: 'c', label: 'c', text: 'Sie schätzten das Gefühl größerer Eigenständigkeit bei kleinen Wünschen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-der-Erwartung-Falle',
                  en: 'Opposite-expectation trap',
                  ne: 'अपेक्षाविपरीत प्रतिक्रियाको जाल',
                },
                evidence: 'freundlich ans Trinken erinnerte und auf Knopfdruck eine Flasche Wasser brachte, ohne dass sie ständig nach einer überlasteten Pflegekraft klingeln mussten. Das gab ihnen ein Stück Selbstständigkeit zurück.',
                explain: {
                  en: 'Rather than rejecting them, residents liked getting water or drink reminders at the push of a button without constantly ringing overworked nurses, restoring a sense of independence.',
                  ne: 'उनीहरूले रोबोटलाई विरोध गरेनन्, बरु थकित नर्सलाई बारम्बार घण्टी नबजाई आफैँ बटन थिचेर पानी मगाउन पाउँदा स्वतन्त्र महसुस गरे।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was war die größte positive Überraschung für das Pflegepersonal?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Nachtdienst konnten mehrere Personalstellen eingespart werden.' },
                  { key: 'b', label: 'b', text: 'Die körperliche Entlastung und gewonnene Zeit für persönliche Gespräche.' },
                  { key: 'c', label: 'c', text: 'Die Geräte funktionierten vom ersten Tag an völlig fehlerfrei.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Versprechen-Falle',
                  en: 'Debunked-claims trap',
                  ne: 'खण्डन गरिएका दाबीको जाल',
                },
                evidence: 'sparten die Pflegerinnen im Schnitt fast zwei Kilometer Laufweg und dutzende schwere Hebevorgänge pro Dienst ... blieben zwischendurch wieder fünf ungeplante Minuten für ein echtes Gespräch am Bett.',
                explain: {
                  en: 'There were initial glitches and zero night-shift cuts. The real surprise was saving nearly 2 km of walking and heavy lifting per shift, freeing minutes for bedside conversations.',
                  ne: 'सुरुमा प्राविधिक गडबडी भए र नाइट सिफ्टका कर्मचारी घटाइएन। मुख्य फाइदा चाहिँ हिँडाइ र भारी उचाल्ने काम घटेर बिरामीसँग कुरा गर्ने समय निस्किनु थियो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welches Hindernis bereitete den Robotern im Alltag besonders große Schwierigkeiten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die viel zu kurze Laufzeit der eingebauten Batterien.' },
                  { key: 'b', label: 'b', text: 'Bauliche Gegebenheiten wie schmale Gänge, schwere Türen und Funklöcher.' },
                  { key: 'c', label: 'c', text: 'Unerwartet hohe Stromrechnungen der Pflegeeinrichtung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Entkräftete-Vermutungen-Falle',
                  en: 'Dismissed-guesses trap',
                  ne: 'अस्वीकार गरिएका अनुमानको जाल',
                },
                evidence: 'Enge Flure, schwere selbstschließende Brandschutztüren und dicke Betonwände, hinter denen ständig das Funknetz abbrach, haben den Robotern im Alltag enorm zugesetzt.',
                explain: {
                  en: 'Batteries easily last a 12-hour shift and electricity costs are negligible; the real obstacle was the 50-year-old building’s narrow hallways, heavy fire doors, and Wi-Fi dead zones.',
                  ne: 'ब्याट्री १२ घण्टा टिक्छ र बिजुली खर्च पनि धेरै छैन। मुख्य समस्या ५० वर्ष पुरानो भवनका साँघुरा करिडोर, भारी ढोका र नेटवर्क नटिक्ने भित्ता थिए।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Warum fordert Frau Dr. Richter strenge Grenzen beim Einsatz von Kameras und Sensoren?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die bisherigen Sturzsensoren noch viel zu unzuverlässig arbeiten.' },
                  { key: 'b', label: 'b', text: 'Weil gesetzliche Pflegekassen optische Hilfsmittel grundsätzlich untersagen.' },
                  { key: 'c', label: 'c', text: 'Weil dauerhafte Überwachung die Privatsphäre Schutzbedürftiger verletzt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-weil-sondern-Falle',
                  en: 'Not-because-but-because trap',
                  ne: '“नकि … बरु” कारण जाल',
                },
                evidence: 'Eine lückenlose Überwachung im Schlaf- oder Badezimmer verletzt die Intimsphäre zutiefst, erst recht bei Bewohnern mit Demenz, die gar nicht mehr wirksam einwilligen können.',
                explain: {
                  en: 'She rules out poor accuracy and insurance bans; her objection is ethical — constant bedroom or bathroom surveillance violates the privacy of residents, especially those with dementia.',
                  ne: 'प्रविधि कमजोर भएर वा बिमाले रोकेर होइन; सुत्ने र नुहाउने कोठामा लगातार निगरानी गर्दा विशेषगरी डिमेन्सिया भएका वृद्धवृद्धाको गोपनीयता हनन हुने भएकाले उनले कडा सीमा मागेकी हुन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Wie bewertet die Wissenschaftlerin die Rolle der Robotik in den kommenden zehn Jahren?',
                options: [
                  { key: 'a', label: 'a', text: 'Technik bleibt eine Entlastung für Routinearbeit, ersetzt aber keine Menschen.' },
                  { key: 'b', label: 'b', text: 'Roboter werden menschliches Pflegepersonal fast vollständig ablösen.' },
                  { key: 'c', label: 'c', text: 'Wegen hoher Ausgaben werden Heime komplett auf Technik verzichten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'दुवै अतिवाद अस्वीकार गर्ने जाल',
                },
                evidence: 'Sinnvoll eingesetzt bleiben Assistenzsysteme ein nützliches Werkzeug für schwere Routineaufgaben, während menschliche Nähe, Trost und klinisches Urteilsvermögen unersetzlich bleiben.',
                explain: {
                  en: 'She rejects both full automation and ignoring care tech (“Weder das eine noch das andere”): robots assist with heavy routine tasks while human warmth and clinical judgment remain irreplaceable.',
                  ne: 'उनले पूरै अटोमेसन र प्रविधि पूरै छाड्ने दुवै अतिवाद अस्वीकार गर्दै रोबोट भारी काममा सघाउने साधन मात्र रहने र मानवीय संवेदना अपरिहार्य हुने बताउँछिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Demografischer Wandel und Fachkräftemangel: Wer pflegt uns morgen?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Albers (a), der Arbeitsmarktforscher Dr. Lukas Bergmann (b) oder die Pflegedienstleiterin Anja Lindner (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Gesprächsrunde zum Fachkräftemangel in der Pflege?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
            { key: 'b', label: 'b', text: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)' },
            { key: 'c', label: 'c', text: 'Anja Lindner (Pflegedienstleiterin)' },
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
                de: 'Guten Abend zu unserer Diskussionsrunde „Wer pflegt uns morgen?“. Immer mehr Menschen erreichen ein hohes Alter, während zehntausende Stellen in Heimen und Kliniken unbesetzt bleiben. Bei mir im Studio sind der Arbeitsmarktforscher Herr Doktor Lukas Bergmann und die Pflegedienstleiterin Anja Lindner. Frau Lindner, reicht es aus, einfach die Tariflöhne weiter anzuheben?',
                marks: [
                  ['einfach die Tariflöhne weiter anzuheben', 'trap'],
                ],
              },
              {
                speaker: 'Anja Lindner (Pflegedienstleiterin)',
                gender: 'female',
                de: 'Ein faires Gehalt ist natürlich die Basis, aber mehr Geld allein hält auf Dauer niemanden auf der Station. Wenn Pflegekräfte am Freitagabend nie sicher wissen, ob ihr freies Wochenende wirklich frei bleibt, brennen sie trotz guter Bezahlung aus. Ohne verlässliche und planbare Dienstpläne verlieren wir weiter unsere besten Leute.',
                marks: [
                  ['mehr Geld allein hält auf Dauer niemanden auf der Station', 'clue'],
                  ['Ohne verlässliche und planbare Dienstpläne verlieren wir weiter unsere besten Leute', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)',
                gender: 'male',
                de: 'Da zeigen unsere Beschäftigtenbefragungen exakt dasselbe Bild. Viele Kliniken hoffen deshalb stark auf die Anwerbung von Fachkräften aus dem Ausland. Doch da müssen wir sehr genau hinschauen: Wer einfach fertiges Personal aus Ländern wie Nepal oder den Philippinen abwirbt, verschärft dort den eigenen Notstand. Nachhaltig funktioniert das nur über faire gemeinsame Ausbildungsprogramme, von denen beide Gesundheitssysteme profitieren.',
                marks: [
                  ['Wer einfach fertiges Personal aus Ländern wie Nepal oder den Philippinen abwirbt, verschärft dort den eigenen Notstand', 'answer'],
                  ['über faire gemeinsame Ausbildungsprogramme', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Bei all den großen Zahlen vergisst man leicht die Millionen Familien zu Hause. Ich habe das selbst vor zwei Jahren erlebt, als mein Vater nach einem Schlaganfall plötzlich Hilfe brauchte: Eine Vollzeitstelle im Journalismus und die tägliche Organisation von Arztterminen, Pflegedienst und Medikamenten unter einen Hut zu bringen, hat mich damals körperlich fast an meine Grenzen gebracht.',
                marks: [
                  ['Ich habe das selbst vor zwei Jahren erlebt, als mein Vater nach einem Schlaganfall plötzlich Hilfe brauchte', 'answer'],
                  ['hat mich damals körperlich fast an meine Grenzen gebracht', 'clue'],
                ],
              },
              {
                speaker: 'Anja Lindner (Pflegedienstleiterin)',
                gender: 'female',
                de: 'Genau solche Überlastung in den Familien sehen wir jede Woche, Frau Albers. Deshalb versuchen wir in unserer Einrichtung auch neue Arbeitszeitmodelle, um ehemalige Pflegekräfte zurückzugewinnen. Vor einem Jahr haben wir für Vollzeitkräfte freiwillig die Vier-Tage-Woche mit längeren, aber dafür ruhiger geplanten Schichten eingeführt – seitdem bekommen wir plötzlich wieder Initiativbewerbungen von erfahrenen Rückkehrerinnen.',
                marks: [
                  ['Vor einem Jahr haben wir für Vollzeitkräfte freiwillig die Vier-Tage-Woche', 'answer'],
                  ['Initiativbewerbungen von erfahrenen Rückkehrerinnen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Herr Doktor Bergmann, lassen sich durch eine Vier-Tage-Woche denn wirklich genügend neue Kräfte gewinnen, oder übersehen wir eine ganz andere Zeitreserve?',
                marks: [
                  ['eine ganz andere Zeitreserve', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)',
                gender: 'male',
                de: 'Solche innovativen Arbeitszeiten sind großartig, aber ein riesiger Hebel steckt tatsächlich in der Verwaltung. Nach unseren Berechnungen könnten allein durch die konsequente Digitalisierung von Abrechnungen, Formularen und Routine-Dokumentation bundesweit tausende Arbeitsstunden pro Woche direkt für die Patienten freiwerden, ohne dass wir eine einzige neue Fachkraft einstellen müssten.',
                marks: [
                  ['Solche innovativen Arbeitszeiten sind großartig', 'trap'],
                  ['allein durch die konsequente Digitalisierung von Abrechnungen, Formularen und Routine-Dokumentation bundesweit tausende Arbeitsstunden pro Woche direkt für die Patienten freiwerden', 'answer'],
                ],
              },
              {
                speaker: 'Anja Lindner (Pflegedienstleiterin)',
                gender: 'female',
                de: 'Wenn die Kassen dafür erst einmal ihre zehn verschiedenen Papierformulare vereinheitlichen würden, wäre ich sofort dabei!',
                marks: [
                  ['ihre zehn verschiedenen Papierformulare vereinheitlichen', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Das stille Potenzial im Inland ist jedenfalls größer als viele denken. Ich habe vor der Sendung eine aktuelle Studie der Arbeitnehmerkammern gelesen: Fast die Hälfte aller ausgestiegenen Pflegekräfte gab darin an, dass sie sich eine Rückkehr in den Beruf ernsthaft vorstellen könnten, sobald sich die Arbeitsbedingungen und der Personalschlüssel spürbar bessern.',
                marks: [
                  ['Fast die Hälfte aller ausgestiegenen Pflegekräfte gab darin an, dass sie sich eine Rückkehr in den Beruf ernsthaft vorstellen könnten, sobald sich die Arbeitsbedingungen und der Personalschlüssel spürbar bessern', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)',
                gender: 'male',
                de: 'Und genau diese Zahl sollte der Politik Mut machen: Wir müssen die Pflege nicht neu erfinden, sondern die Menschen, die diesen Beruf eigentlich lieben, endlich anständig unterstützen.',
                marks: [
                  ['die Menschen, die diesen Beruf eigentlich lieben, endlich anständig unterstützen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer betont, dass höhere Löhne ohne verlässliche Dienstpläne die Abwanderung nicht stoppen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Lindner (Pflegedienstleiterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'मूल तर्क र समर्थन छुट्याउने जाल',
                },
                evidence: 'mehr Geld allein hält auf Dauer niemanden auf der Station ... Ohne verlässliche und planbare Dienstpläne verlieren wir weiter unsere besten Leute.',
                explain: {
                  en: 'Dr. Bergmann briefly agrees with her survey point, but Anja Lindner is the speaker arguing that higher wages alone cannot keep staff without predictable rosters.',
                  ne: 'Dr. Bergmann ले सहमति मात्र जनाउँछन्; राम्रो तलबले मात्र पुग्दैन, भरपर्दो ड्युटी तालिका चाहिन्छ भन्ने मुख्य तर्क Anja Lindner को हो।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer warnt davor, durch einseitige Personalabwerbung Engpässe in den Herkunftsländern zu verstärken?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Lindner (Pflegedienstleiterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Experten-Zuordnung',
                  en: 'Policy-warning attribution',
                  ne: 'नीतिगत चेतावनी चिन्ने प्रश्न',
                },
                evidence: 'Wer einfach fertiges Personal aus Ländern wie Nepal oder den Philippinen abwirbt, verschärft dort den eigenen Notstand. Nachhaltig funktioniert das nur über faire gemeinsame Ausbildungsprogramme',
                explain: {
                  en: 'Labor researcher Dr. Bergmann cautions that simply poaching trained nurses from Nepal or the Philippines worsens shortages there unless paired with fair joint training programs.',
                  ne: 'श्रम अनुसन्धानकर्ता Dr. Bergmann ले नेपाल वा फिलिपिन्सबाट सिधै तयार नर्स तान्दा उता अभाव बढ्ने भन्दै साझा तालिम कार्यक्रमको आवश्यकता औँल्याउँछन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer schildert aus eigener familiärer Erfahrung, wie schwer Beruf und Pflege vereinbar sind?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Lindner (Pflegedienstleiterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको व्यक्तिगत अनुभव जाल',
                },
                evidence: 'Ich habe das selbst vor zwei Jahren erlebt, als mein Vater nach einem Schlaganfall plötzlich Hilfe brauchte: Eine Vollzeitstelle im Journalismus und die tägliche Organisation ... hat mich damals körperlich fast an meine Grenzen gebracht.',
                explain: {
                  en: 'Surprisingly, the moderator Frau Albers shares her own personal story of caring for her father after a stroke while working full-time in journalism.',
                  ne: 'प्रस्तोता Frau Albers आफैँले दुई वर्षअघि बुबालाई स्ट्रोक हुँदा पूर्णकालीन पत्रकारिता र हेरचाह मिलाउन कति गाह्रो भयो भनेर अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer sieht in digitalisierter Verwaltung eine große ungenutzte Zeitreserve für die Patientenbetreuung?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Lindner (Pflegedienstleiterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Nachsatz-Verwechslung',
                  en: 'Follow-up remark confusion trap',
                  ne: 'पछिल्लो टिप्पणीमा झुक्किने जाल',
                },
                evidence: 'allein durch die konsequente Digitalisierung von Abrechnungen, Formularen und Routine-Dokumentation bundesweit tausende Arbeitsstunden pro Woche direkt für die Patienten freiwerden',
                explain: {
                  en: 'Anja Lindner jokes briefly about paper forms afterward, but Dr. Bergmann presents the calculation that digitizing billing and routine paperwork would free thousands of weekly care hours.',
                  ne: 'Anja Lindner ले पछि कागजी फारमबारे छोटो टिप्पणी गर्छिन्, तर बिलिङ र कागजपत्र डिजिटल बनाए हजारौँ घण्टा बच्ने तथ्यांक Dr. Bergmann ले राख्छन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer hat im eigenen Haus eine Vier-Tage-Woche getestet, um ehemalige Fachkräfte zurückzugewinnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Lindner (Pflegedienstleiterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Praxis-Beispiel-Zuordnung',
                  en: 'Workplace-practice attribution',
                  ne: 'कार्यस्थलको व्यावहारिक अभ्यास चिन्ने',
                },
                evidence: 'Vor einem Jahr haben wir für Vollzeitkräfte freiwillig die Vier-Tage-Woche ... eingeführt – seitdem bekommen wir plötzlich wieder Initiativbewerbungen von erfahrenen Rückkehrerinnen.',
                explain: {
                  en: 'Nursing director Anja Lindner introduced a voluntary four-day week for full-time staff a year ago and started receiving unsolicited applications from returning nurses.',
                  ne: 'नर्सिङ प्रमुख Anja Lindner ले आफ्नै संस्थामा चार-दिने कार्यहप्ता सुरु गरेपछि पहिले काम छाडेका अनुभवी नर्सहरू फर्कन थालेको बताउँछिन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer zitiert Umfragewerte zur hohen Rückkehrbereitschaft ausgestiegener Pflegekräfte?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Lukas Bergmann (Arbeitsmarktforscher)' },
                  { key: 'c', label: 'c', text: 'Anja Lindner (Pflegedienstleiterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Studien-Rollenwechsel-Falle',
                  en: 'Expected-researcher swap trap',
                  ne: 'अनुसन्धानकर्ताले भन्यो होला भन्ने जाल',
                },
                evidence: 'Fast die Hälfte aller ausgestiegenen Pflegekräfte gab darin an, dass sie sich eine Rückkehr in den Beruf ernsthaft vorstellen könnten, sobald sich die Arbeitsbedingungen und der Personalschlüssel spürbar bessern.',
                explain: {
                  en: 'You might expect the labor researcher to cite study figures, yet the moderator Frau Albers introduces this survey finding near the end of the talk.',
                  ne: 'सर्वेक्षणको तथ्यांक अनुसन्धानकर्ताले दिए होलान् भन्ने लाग्न सक्छ, तर अन्त्यतिर यो आँकडा प्रस्तोता Frau Albers ले सुनाउँछिन्।',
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
          'Sie hören einen Vortrag des Altersforschers Prof. Dr. Martin Falk über den demografischen Wandel, gesundes Altern und altersgerechte Städte. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Falk diesen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Fachmesse für medizinische Geräte.' },
            { key: 'b', label: 'b', text: 'Bei einem kommunalen Kongress zu Demografie und Stadtentwicklung.' },
            { key: 'c', label: 'c', text: 'Bei einer Fortbildung ausschließlich für Krankenhausärzte.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu diesem kommunalen Kongress zu Demografie und Stadtentwicklung. Gleich zu Beginn möchte ich ein hartnäckiges Missverständnis ausräumen: Wenn über unsere steigende Lebenserwartung berichtet wird, malen viele sofort das Bild von Jahrzehnten voller Krankheit und Pflegebedürftigkeit. Tatsächlich zeigen Daten aus ganz Europa jedoch, dass der größte Teil der gewonnenen Lebensjahre heute bei guter Gesundheit und hoher geistiger Fitness verbracht wird.',
                marks: [
                  ['kommunalen Kongress zu Demografie und Stadtentwicklung', 'clue'],
                  ['Bild von Jahrzehnten voller Krankheit und Pflegebedürftigkeit', 'trap'],
                  ['dass der größte Teil der gewonnenen Lebensjahre heute bei guter Gesundheit und hoher geistiger Fitness verbracht wird', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Genau deshalb führt auch die hitzige Debatte um eine starre, für alle einheitliche Rentengrenze in die Sackgasse. Während eine Architektin oder ein Dozent mit siebenundsechzig Jahren oft noch voller Tatendrang Projekte leitet, sind die Gelenke eines Dachdeckers oder einer Altenpflegerin nach vierzig Jahren Schichtarbeit häufig schlicht verbraucht. Eine gerechte Alterspolitik muss diese enormen Belastungsunterschiede zwischen den Berufen endlich berücksichtigen.',
                marks: [
                  ['eine starre, für alle einheitliche Rentengrenze in die Sackgasse', 'clue'],
                  ['muss diese enormen Belastungsunterschiede zwischen den Berufen endlich berücksichtigen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Ein weit unterschätztes Gesundheitsrisiko jenseits des siebzigsten Lebensjahres ist zudem die unfreiwillige Einsamkeit. Lange galt sie eher als privates Gefühlsproblem, doch medizinische Langzeitstudien sprechen eine deutliche Sprache: Chronische soziale Isolation erhöht das Risiko für Herz-Kreislauf-Erkrankungen und geistigen Abbau beinahe ebenso stark wie starkes Rauchen oder jahrelanger Bewegungsmangel.',
                marks: [
                  ['galt sie eher als privates Gefühlsproblem', 'trap'],
                  ['Chronische soziale Isolation erhöht das Risiko für Herz-Kreislauf-Erkrankungen und geistigen Abbau beinahe ebenso stark wie starkes Rauchen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Wie aber begegnen Städte diesem Wandel ganz praktisch? Oft denken Politikerinnen bei altersgerechter Stadtplanung sofort an teure Sonderbauten nur für Senioren. Dabei wirken unscheinbare Eingriffe im öffentlichen Raum viel breiter: Mehr Sitzbänke alle dreihundert Meter, längere Grünphasen an Fußgängerampeln und stufenlose Bushaltestellen helfen hochbetagten Menschen mit Rollator genauso wie jungen Eltern mit Kinderwagen oder Reisenden mit schweren Koffern.',
                marks: [
                  ['teure Sonderbauten nur für Senioren', 'trap'],
                  ['Mehr Sitzbänke alle dreihundert Meter, längere Grünphasen an Fußgängerampeln und stufenlose Bushaltestellen helfen hochbetagten Menschen mit Rollator genauso wie jungen Eltern mit Kinderwagen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Mindestens ebenso entscheidend für die Lebensqualität im Ruhestand ist das Gefühl, weiterhin gebraucht zu werden. Unsere Erhebungen belegen eindrucksvoll, dass Seniorinnen und Senioren, die sich ehrenamtlich engagieren – etwa als Lesepaten in Grundschulen, im Reparatur-Café oder in der Begleitung neuer Nachbarn –, geistig deutlich länger beweglich bleiben als Altersgenossen, die sich völlig ins Private zurückziehen.',
                marks: [
                  ['dass Seniorinnen und Senioren, die sich ehrenamtlich engagieren', 'clue'],
                  ['geistig deutlich länger beweglich bleiben als Altersgenossen, die sich völlig ins Private zurückziehen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Besonders scharf zeigen sich die Folgen des demografischen Wandels allerdings abseits der Großstädte in vielen ländlichen Gemeinden. Zwar sind die Mieten dort oft noch bezahlbar und die Luft ist gut, doch wenn der letzte Dorfladen, die Postfiliale und die Hausarztpraxis schließen, verlieren ältere Bewohner ohne eigenes Auto von einem Tag auf den anderen ihre gewohnte Selbstständigkeit.',
                marks: [
                  ['Zwar sind die Mieten dort oft noch bezahlbar und die Luft ist gut', 'trap'],
                  ['wenn der letzte Dorfladen, die Postfiliale und die Hausarztpraxis schließen, verlieren ältere Bewohner ohne eigenes Auto von einem Tag auf den anderen ihre gewohnte Selbstständigkeit', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Dass es durchaus kluge Antworten gibt, beweist ein Modellprojekt in einem hessischen Landkreis, das mich sehr beeindruckt hat. Dort finanzieren die Gemeinden sogenannte Gemeindepflegerinnen, die ältere Menschen ab achtzig Jahren ganz ohne akuten Notfall einmal im Quartal zu Hause besuchen. Sie erkennen frühzeitig Stolperfallen, vermitteln Einkaufshilfen oder Nachbarschaftskontakte und verhindern so oft über Jahre hinweg einen verfrühten Umzug ins Pflegeheim.',
                marks: [
                  ['finanzieren die Gemeinden sogenannte Gemeindepflegerinnen, die ältere Menschen ab achtzig Jahren ganz ohne akuten Notfall einmal im Quartal zu Hause besuchen', 'answer'],
                  ['verhindern so oft über Jahre hinweg einen verfrühten Umzug ins Pflegeheim', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Denn am Ende entscheiden nicht allein Budgets über das Gelingen unserer alternden Gesellschaft, sondern unser gesellschaftliches Bild vom Alter. Solange wir ältere Bürgerinnen reflexartig nur als Kostenfaktor in den Sozialkassen betrachten, verschenken wir ein riesiges Maß an Erfahrung und Solidarität.',
                marks: [
                  ['nicht allein Budgets', 'trap'],
                  ['nur als Kostenfaktor in den Sozialkassen betrachten', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Falk',
                gender: 'male',
                de: 'Meine zentrale Bitte an Städte, Betriebe und Vereine lautet daher: Hören wir auf, das Altern bloß als Problem zu verwalten, und gestalten wir Arbeitswelt, Wohnquartiere und Mobilität konsequent so, dass alle Generationen darin gut zusammenleben können. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Hören wir auf, das Altern bloß als Problem zu verwalten, und gestalten wir Arbeitswelt, Wohnquartiere und Mobilität konsequent so, dass alle Generationen darin gut zusammenleben können', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welches verbreitete Bild vom Älterwerden korrigiert Prof. Dr. Falk zu Beginn?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass die Lebenserwartung in Europa inzwischen wieder deutlich sinkt.' },
                  { key: 'b', label: 'b', text: 'Dass längeres Leben hauptsächlich zusätzliche Jahre in Gebrechlichkeit bedeutet.' },
                  { key: 'c', label: 'c', text: 'Dass heute deutlich weniger Menschen ein hohes Alter erreichen als früher.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Klischee-Korrektur-Falle',
                  en: 'Stereotype-correction trap',
                  ne: 'भ्रम सच्याउने जाल',
                },
                evidence: 'dass der größte Teil der gewonnenen Lebensjahre heute bei guter Gesundheit und hoher geistiger Fitness verbracht wird.',
                explain: {
                  en: 'People picture extra years as decades of illness and frailty, but European data show most added years are spent in good health and mental fitness.',
                  ne: 'बढेको आयु रोग र अशक्ततामा मात्र बित्छ भन्ने भ्रमलाई उनले काटे — युरोपको तथ्यांकअनुसार थपिएका धेरैजसो वर्ष स्वस्थ र सक्रिय रूपमा बित्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum hält der Forscher eine starre einheitliche Altersgrenze für den Ruhestand für verfehlt?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sich die körperliche Belastung je nach Berufsgruppe stark unterscheidet.' },
                  { key: 'b', label: 'b', text: 'Weil kaum jemand nach dem fünfundsechzigsten Lebensjahr noch arbeiten möchte.' },
                  { key: 'c', label: 'c', text: 'Weil Hochschuldozenten früher erschöpft sind als Handwerker.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Rollen-Vertauschung-Falle',
                  en: 'Role-reversal trap',
                  ne: 'पेशा उल्ट्याउने जाल',
                },
                evidence: 'Eine gerechte Alterspolitik muss diese enormen Belastungsunterschiede zwischen den Berufen endlich berücksichtigen.',
                explain: {
                  en: 'He contrasts office/academic roles where people stay energetic at 67 against roofers and nurses worn down after 40 years of physical shifts.',
                  ne: 'अफिस वा पढाउने काम र छत बनाउने वा नर्सिङजस्ता भारी शारीरिक श्रम हुने पेशाको थकानमा ठूलो फरक हुने भएकाले एउटै उमेर सीमा अन्यायपूर्ण हुने उनको तर्क छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was belegen Langzeitstudien über anhaltende Einsamkeit im höheren Alter?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie betrifft fast ausschließlich die seelische Stimmung ohne körperliche Folgen.' },
                  { key: 'b', label: 'b', text: 'Sie tritt in modernen Großstädten deutlich seltener auf als früher.' },
                  { key: 'c', label: 'c', text: 'Sie schadet der Herz- und Gehirngesundheit ähnlich stark wie Rauchen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Frühere-Ansicht-Falle',
                  en: 'Outdated-view trap',
                  ne: 'पुरानो धारणाको जाल',
                },
                evidence: 'Chronische soziale Isolation erhöht das Risiko für Herz-Kreislauf-Erkrankungen und geistigen Abbau beinahe ebenso stark wie starkes Rauchen',
                explain: {
                  en: 'Calling loneliness purely emotional was the old view (“Lange galt sie…”). Long-term studies show chronic isolation harms heart and brain health nearly as much as heavy smoking.',
                  ne: 'एक्लोपना भावनात्मक कुरा मात्र हो भन्ने पुरानो सोच गलत हो; दीर्घकालीन एक्लोपनाले मुटु र दिमागमा चुरोट सेवनजत्तिकै हानि पुर्‍याउँछ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was hebt Prof. Dr. Falk bei altersgerechter Stadtplanung besonders hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Städte sollten vor allem abgetrennte Wohnanlagen nur für Senioren bauen.' },
                  { key: 'b', label: 'b', text: 'Einfache Verbesserungen im Straßenraum nutzen zugleich jungen Familien und Älteren.' },
                  { key: 'c', label: 'c', text: 'Bauliche Änderungen im öffentlichen Raum sind für Gemeinden meist unbezahlbar.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sonderbau-vs.-Alltag-Falle',
                  en: 'Special-facility vs. universal-design trap',
                  ne: 'छुट्टै संरचना बनाम साझा सुविधाको जाल',
                },
                evidence: 'Mehr Sitzbänke alle dreihundert Meter, längere Grünphasen an Fußgängerampeln und stufenlose Bushaltestellen helfen hochbetagten Menschen mit Rollator genauso wie jungen Eltern mit Kinderwagen',
                explain: {
                  en: 'Instead of pricey senior-only buildings, simple universal measures (benches, longer crossing lights, step-free bus stops) help seniors, parents with strollers, and travelers alike.',
                  ne: 'वृद्धवृद्धाका लागि मात्र महँगा छुट्टै भवन बनाउनुभन्दा बाटोमा बेन्च, लामो जेब्राक्रसिङ सिग्नल र सहज बस स्टपले वृद्ध र बच्चा बोकेका आमाबाबु दुवैलाई सजिलो पार्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen Effekt hat ehrenamtliches Engagement laut den Erhebungen des Referenten?',
                options: [
                  { key: 'a', label: 'a', text: 'Es überfordert Ruheständler häufig schon nach wenigen Monaten.' },
                  { key: 'b', label: 'b', text: 'Es hält ältere Menschen nachweislich länger geistig aktiv und beweglich.' },
                  { key: 'c', label: 'c', text: 'Es ersetzt fehlende staatliche Rentenzahlungen auf Dauer.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Unstated-claim trap',
                  ne: 'भाषणमा नभएको अनुमानित जाल',
                },
                evidence: 'dass Seniorinnen und Senioren, die sich ehrenamtlich engagieren ... geistig deutlich länger beweglich bleiben als Altersgenossen, die sich völlig ins Private zurückziehen.',
                explain: {
                  en: 'His research shows retirees who volunteer (as reading mentors or at repair cafés) stay mentally agile much longer than peers who withdraw completely.',
                  ne: 'स्वयंसेवा वा सामाजिक काममा सक्रिय रहने ज्येष्ठ नागरिकहरू घरभित्रै सीमित हुनेहरूको तुलनामा लामो समयसम्म मानसिक रूपमा फुर्तिलो रहन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welches Hauptproblem beschreibt Prof. Dr. Falk für ältere Menschen auf dem Land?',
                options: [
                  { key: 'a', label: 'a', text: 'Stark steigende Wohnungsmieten verdrängen dort fast alle Rentner.' },
                  { key: 'b', label: 'b', text: 'Die Luftverschmutzung belastet besonders Menschen über siebzig.' },
                  { key: 'c', label: 'c', text: 'Das Verschwinden von Läden und Arztpraxen gefährdet die Selbstständigkeit ohne Auto.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwar-doch-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … doch” मोडको जाल',
                },
                evidence: 'wenn der letzte Dorfladen, die Postfiliale und die Hausarztpraxis schließen, verlieren ältere Bewohner ohne eigenes Auto von einem Tag auf den anderen ihre gewohnte Selbstständigkeit.',
                explain: {
                  en: 'Rents are still affordable and air quality is good (“Zwar …”), but closing village shops, post offices, and doctors strips non-driving seniors of independence.',
                  ne: 'गाउँमा भाडा सस्तो र हावा सफा त छ, तर पसल, हुलाक र क्लिनिक बन्द हुँदा आफ्नै गाडी नभएका वृद्धवृद्धाले स्वावलम्बन गुमाउँछन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Was zeichnet das gelobte Modellprojekt der Gemeindepflegerinnen in Hessen aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie besuchen Hochbetagte vorbeugend, um einen frühen Heimzug zu vermeiden.' },
                  { key: 'b', label: 'b', text: 'Sie leisten ausschließlich nächtliche Notfallversorgung nach Stürzen.' },
                  { key: 'c', label: 'c', text: 'Sie organisieren den schnellen Umzug Alleinlebender in große Pflegeheime.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorbeugung-vs.-Notfall-Falle',
                  en: 'Prevention-vs.-emergency trap',
                  ne: 'पूर्वतयारी र आपत्कालीन सेवा बीचको जाल',
                },
                evidence: 'finanzieren die Gemeinden sogenannte Gemeindepflegerinnen, die ältere Menschen ab achtzig Jahren ganz ohne akuten Notfall einmal im Quartal zu Hause besuchen ... verhindern so oft über Jahre hinweg einen verfrühten Umzug ins Pflegeheim.',
                explain: {
                  en: 'They visit over-80s quarterly with no acute emergency to spot tripping hazards and connect local help, preventing premature moves into nursing homes.',
                  ne: 'ती सामुदायिक नर्सहरूले कुनै आपत् नपर्दै ८० कटेका वृद्धवृद्धालाई हरेक तीन महिनामा घरमै भेटेर जोखिम हटाउँछन् र छिटै वृद्धाश्रम जानुपर्ने अवस्था टार्छन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches zentrale Fazit zieht Prof. Dr. Falk am Ende seines Vortrags zur alternden Gesellschaft?',
                options: [
                  { key: 'a', label: 'a', text: 'Arbeit, Wohnen und Mobilität sollten aktiv für alle Generationen umgestaltet werden.' },
                  { key: 'b', label: 'b', text: 'Die Politik sollte ältere Menschen vor allem als finanzielles Kostenproblem begrenzen.' },
                  { key: 'c', label: 'c', text: 'Ohne drastisch höhere Budgets lassen sich keine Verbesserungen erreichen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kritik-vs.-Forderung-Falle',
                  en: 'Criticized-attitude vs. goal trap',
                  ne: 'आलोचित सोच र मुख्य सन्देश छुट्याउने जाल',
                },
                evidence: 'Hören wir auf, das Altern bloß als Problem zu verwalten, und gestalten wir Arbeitswelt, Wohnquartiere und Mobilität konsequent so, dass alle Generationen darin gut zusammenleben können.',
                explain: {
                  en: 'He rejects viewing seniors merely as a cost burden and urges cities, employers, and clubs to redesign work, neighborhoods, and mobility so all generations thrive together.',
                  ne: 'वृद्धवृद्धालाई केवल आर्थिक बोझका रूपमा हेर्ने सोच छाडेर काम, बस्ती र यातायातलाई सबै पुस्ता मिलेर बस्न मिल्ने गरी बदल्नुपर्छ भन्ने उनको मुख्य निष्कर्ष हो।',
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
          'Sie lesen in einem Gesundheits- und Sozialblog vier Beiträge zum Thema „Fachkräftemangel in der Pflege: Wie lässt sich der Beruf wieder attraktiver machen?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat ihre Pflegeausbildung ursprünglich außerhalb Deutschlands absolviert?',
          options: [
            { key: 'a', label: 'a', text: 'Sabine' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
            { key: 'd', label: 'd', text: 'Jonas' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Fachkräftemangel in der Pflege',
            cards: [
              {
                key: 'a',
                title: 'Sabine (49, Stationsleitung in einem Seniorenheim)',
                meta: 'Pflegeforum · vor 4 Stunden',
                de: 'In der politischen Debatte wird oft so getan, als ließe sich die Pflegekrise allein über höhere Monatsgehälter lösen. Tatsächlich wurden unsere Tarife in den letzten Jahren spürbar angehoben, und trotzdem kündigen erfahrene Kolleginnen. Der Hauptgrund sind fehlende verlässliche Freizeitphasen: Wer jedes zweite freie Wochenende wegen Krankheitsausfällen kurzfristig einspringen muss und im strengen Minutentakt arbeitet, hält das irgendwann nicht mehr durch. Eine echte Entlastung hat bei uns erst ein hauseigener Springerpool gebracht – eine feste Reservegruppe mit klaren Zulagen, die ungeplante Lücken abdeckt, sodass der reguläre Dienstplan endlich stabil bleibt.',
                marks: [
                  ['als ließe sich die Pflegekrise allein über höhere Monatsgehälter lösen', 'trap'],
                  ['Der Hauptgrund sind fehlende verlässliche Freizeitphasen', 'answer'],
                  ['erst ein hauseigener Springerpool gebracht – eine feste Reservegruppe mit klaren Zulagen, die ungeplante Lücken abdeckt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (27, Pflegefachkraft aus Nepal, seit drei Jahren in Deutschland)',
                meta: 'Pflegeforum · gestern',
                de: 'Ich habe meinen Bachelor in Pflegewissenschaft in Kathmandu abgeschlossen und arbeite inzwischen sehr gern auf einer geriatrischen Station in München. Der Start war jedoch unnötig zäh: Obwohl überall händeringend Personal gesucht wird, dauerte die bürokratische Anerkennung meiner Zeugnisse und Übersetzungen mehr als vierzehn Monate. Ebenso wichtig wie schnelle Behördenwege ist eine herzliche Einarbeitung im Team, denn Sprachzertifikate allein ersetzen keine geduldige Praxisanleitung im hektischen Alltag. Enorm geholfen hat mir dagegen die bezahlbare Personalwohnung meiner Klinik – ohne diese Unterstützung hätte ich mir das Leben in einer teuren Großstadt am Anfang kaum leisten können.',
                marks: [
                  ['meinen Bachelor in Pflegewissenschaft in Kathmandu abgeschlossen', 'clue'],
                  ['dauerte die bürokratische Anerkennung meiner Zeugnisse und Übersetzungen mehr als vierzehn Monate', 'answer'],
                  ['Enorm geholfen hat mir dagegen die bezahlbare Personalwohnung meiner Klinik', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Dr. Matthias Brandt (56, Geschäftsführer eines gemeinnützigen Pflegeverbands)',
                meta: 'Pflegeforum · vor 2 Tagen',
                de: 'Wenn wir über Personalmangel sprechen, müssen wir ehrlich über hausgemachte Zeitfresser reden. In vielen Häusern verschlingen übertriebene schriftliche Dokumentationspflichten fast ein Viertel der täglichen Arbeitszeit, ohne dass die Sicherheit der Bewohner davon spürbar profitiert. Noch problematischer finde ich den wachsenden Einsatz teurer Zeitarbeitsfirmen: Externe Leihkräfte kosten ein Vermögen, bekommen oft die attraktiveren Schichten und erzeugen dadurch erheblichen Unmut im festen Stammpersonal. Langfristig sollten wir qualifizierten Pflegekräften zudem nach skandinavischem Vorbild mehr eigenständige medizinische Befugnisse übertragen, statt sie bei jeder Kleinigkeit auf ärztliche Unterschriften warten zu lassen.',
                marks: [
                  ['verschlingen übertriebene schriftliche Dokumentationspflichten fast ein Viertel der täglichen Arbeitszeit', 'answer'],
                  ['den wachsenden Einsatz teurer Zeitarbeitsfirmen: Externe Leihkräfte kosten ein Vermögen, bekommen oft die attraktiveren Schichten und erzeugen dadurch erheblichen Unmut im festen Stammpersonal', 'answer'],
                  ['nach skandinavischem Vorbild mehr eigenständige medizinische Befugnisse übertragen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Jonas (22, Auszubildender zum Pflegefachmann im zweiten Lehrjahr)',
                meta: 'Pflegeforum · vor 5 Tagen',
                de: 'Nach einer abgebrochenen Bürolehre war der Wechsel in die Pflege für mich die richtige Entscheidung. Gerade die abwechslungsreiche Ausbildung mit Einsätzen in der Klinik, bei Kindern und in der Altenpflege macht mir viel Freude. Enttäuschend finde ich allerdings, dass die erfahrenen Fachkräfte auf stark belasteten Stationen oft viel zu wenig Zeit haben, uns Auszubildenden komplizierte Handgriffe in Ruhe zu erklären. Außerdem ärgert mich das verzerrte Bild in den Medien: Wenn in Talkshows pausenlos nur von katastrophalen Zuständen und Überforderung geredet wird, schreckt das viele interessierte Schulabgänger ab, obwohl der Beruf unglaublich sinnstiftend sein kann.',
                marks: [
                  ['viel zu wenig Zeit haben, uns Auszubildenden komplizierte Handgriffe in Ruhe zu erklären', 'answer'],
                  ['Wenn in Talkshows pausenlos nur von katastrophalen Zuständen und Überforderung geredet wird, schreckt das viele interessierte Schulabgänger ab', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer kritisiert die Beschäftigung teurer Leiharbeitskräfte, weil sie Konflikte im festen Team hervorruft?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Personal-Stichwort-Falle (a vs. c)',
              en: 'Reserve-pool vs. temp-agency trap',
              ne: 'आन्तरिक रिजर्भ र बाहिरी एजेन्सी छुट्याउने जाल',
            },
            evidence: 'den wachsenden Einsatz teurer Zeitarbeitsfirmen: Externe Leihkräfte kosten ein Vermögen, bekommen oft die attraktiveren Schichten und erzeugen dadurch erheblichen Unmut im festen Stammpersonal.',
            explain: {
              en: 'Sabine praises an in-house float pool, whereas Dr. Brandt criticizes external temp agencies (“Zeitarbeitsfirmen”) for being costly and creating resentment among permanent staff.',
              ne: 'Sabine ले संस्थाभित्रकै रिजर्भ टिमको तारिफ गर्छिन्; महँगा बाहिरी एजेन्सी (“Zeitarbeitsfirmen”) ले स्थायी टिममा असन्तुष्टि बढाएको आलोचना Dr. Brandt को हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Für wen sind verlässlich planbare freie Tage wichtiger gegen Kündigungen als bloße Gehaltssteigerungen?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Geld-vs.-Freizeit-Falle',
              en: 'Pay-vs.-schedule trap',
              ne: 'तलब र बिदा तालिका बीचको जाल',
            },
            evidence: 'Tatsächlich wurden unsere Tarife in den letzten Jahren spürbar angehoben, und trotzdem kündigen erfahrene Kolleginnen. Der Hauptgrund sind fehlende verlässliche Freizeitphasen',
            explain: {
              en: 'Sabine notes that wages rose noticeably, yet experienced staff still quit mainly because they lack reliable days off.',
              ne: 'तलब बढे पनि अनुभवी सहकर्मीहरूले काम छाड्ने मुख्य कारण भरपर्दो बिदा नहुनु हो भनेर Sabine ले लेखेकी छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer bedauert, dass einseitig düstere Medienberichte junge Menschen von einer Pflegeausbildung abhalten?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Öffentliche-Debatte-Falle (a vs. d)',
              en: 'Political-debate vs. media-image trap',
              ne: 'राजनीतिक बहस र मिडिया छवि छुट्याउने जाल',
            },
            evidence: 'Wenn in Talkshows pausenlos nur von katastrophalen Zuständen und Überforderung geredet wird, schreckt das viele interessierte Schulabgänger ab',
            explain: {
              en: 'Sabine briefly mentions political debate, but trainee Jonas explicitly blames nonstop bleak media and talk-show reports for scaring away interested school leavers.',
              ne: 'टक्-सो र मिडियामा सधैँ खराब अवस्थाको मात्र चर्चा गर्दा चासो राख्ने युवाहरू नै डराएर पछि हट्छन् भन्ने गुनासो Jonas को हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer ärgert sich über die langwierige behördliche Prüfung ausländischer Berufsabschlüsse?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bürokratie-Unterschied (b vs. c)',
              en: 'Licensing-vs.-ward paperwork split',
              ne: 'कागजी प्रक्रियाको फरक प्रसंग (b बनाम c)',
            },
            evidence: 'Obwohl überall händeringend Personal gesucht wird, dauerte die bürokratische Anerkennung meiner Zeugnisse und Übersetzungen mehr als vierzehn Monate.',
            explain: {
              en: 'Dr. Brandt criticizes daily nursing paperwork, whereas Lakshmi Shrestha waited over fourteen months for official recognition of her Kathmandu nursing degree.',
              ne: 'Dr. Brandt ले दैनिक रिपोर्टिङको आलोचना गर्छन्; विदेशको डिग्री र प्रमाणपत्र मान्यता पाउन १४ महिनाभन्दा बढी कुर्नुपरेको अनुभव लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer plädiert dafür, geschultem Pflegepersonal mehr eigene medizinische Entscheidungsrechte einzuräumen?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'Langfristig sollten wir qualifizierten Pflegekräften zudem nach skandinavischem Vorbild mehr eigenständige medizinische Befugnisse übertragen',
            explain: {
              en: 'Dr. Brandt calls for granting qualified nurses broader independent medical authority like in Scandinavia instead of waiting on doctors’ signatures for every small step.',
              ne: 'स्क्यान्डिनेभियाको मोडलअनुसार दक्ष नर्सलाई आफैँ मेडिकल निर्णय गर्ने अधिकार बढाउनुपर्छ भन्ने प्रस्ताव Dr. Brandt को हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer vermisst im Stationsalltag genügend Ruhe für die praktische Anleitung von Nachwuchskräften?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Einarbeitung-vs.-Ausbildung-Falle (b vs. d)',
              en: 'Onboarding-vs.-apprenticeship trap',
              ne: 'नयाँ कर्मचारी र प्रशिक्षार्थी छुट्याउने जाल',
            },
            evidence: 'Enttäuschend finde ich allerdings, dass die erfahrenen Fachkräfte auf stark belasteten Stationen oft viel zu wenig Zeit haben, uns Auszubildenden komplizierte Handgriffe in Ruhe zu erklären.',
            explain: {
              en: 'Lakshmi mentions mentoring for international recruits in general, while trainee Jonas specifically reports being disappointed that busy nurses lack calm time to teach trainees (“uns Auszubildenden”).',
              ne: 'लक्ष्मीले सामान्य मार्गदर्शनको कुरा गर्छिन्, तर व्यस्त वार्डमा प्रशिक्षार्थीलाई (“uns Auszubildenden”) राम्ररी सिकाउने समय नपुगेको निराशा Jonas ले पोखेका छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer schildert gute Erfahrungen mit einer internen Ersatzgruppe für plötzliche Personalausfälle?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wort-Umschreibung („Springerpool“)',
              en: 'Term-paraphrase match (float pool)',
              ne: '“Springerpool” शब्दको व्याख्या मिलान',
            },
            evidence: 'Eine echte Entlastung hat bei uns erst ein hauseigener Springerpool gebracht – eine feste Reservegruppe mit klaren Zulagen, die ungeplante Lücken abdeckt',
            explain: {
              en: 'Sabine explains how an internal float team (“hauseigener Springerpool”) finally stabilized regular ward schedules by covering sudden absences.',
              ne: 'अचानक कर्मचारी बिदा बस्दा भरिने आन्तरिक रिजर्भ टिम (“Springerpool”) ले ठूलो राहत दिएको अनुभव Sabine को हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer hebt günstigen Wohnraum durch den Arbeitgeber als zentrale Hilfe beim Start in der Großstadt hervor?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Konkretes-Detail-Suche',
              en: 'Specific-benefit match',
              ne: 'ठोस सुविधा पहिचान गर्ने प्रश्न',
            },
            evidence: 'Enorm geholfen hat mir dagegen die bezahlbare Personalwohnung meiner Klinik – ohne diese Unterstützung hätte ich mir das Leben in einer teuren Großstadt am Anfang kaum leisten können.',
            explain: {
              en: 'Lakshmi highlights her hospital’s affordable staff apartment as decisive help for getting started in an expensive major city like Munich.',
              ne: 'महँगो सहरमा सुरुमा टिक्न क्लिनिकले दिएको सस्तो कर्मचारी आवास (“Personalwohnung”) ले धेरै मद्दत गरेको कुरा लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer beklagt, dass ein großer Anteil der täglichen Dienstzeit für ausufernde schriftliche Nachweise draufgeht?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Matthias Brandt' },
              { key: 'd', label: 'd', text: 'Jonas' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zeitdruck-Verwechslung (a vs. c)',
              en: 'Time-pressure source split',
              ne: 'समयको चापको फरक कारण (a बनाम c)',
            },
            evidence: 'In vielen Häusern verschlingen übertriebene schriftliche Dokumentationspflichten fast ein Viertel der täglichen Arbeitszeit, ohne dass die Sicherheit der Bewohner davon spürbar profitiert.',
            explain: {
              en: 'Sabine mentions minute-by-minute pacing, but Dr. Brandt specifically points to excessive written documentation consuming nearly a quarter of daily working hours.',
              ne: 'दैनिक कामको झन्डै एक चौथाइ समय अनावश्यक कागजी रिपोर्टिङ (“Dokumentationspflichten”) मै खेर गइरहेको गुनासो Dr. Brandt को हो।',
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
          'Sie lesen in einer Wohn- und Gesellschaftszeitschrift einen Artikel über Mehrgenerationenwohnen. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Noch vor wenigen Jahrzehnten lebten Großeltern, Eltern und Kinder ganz selbstverständlich unter einem Dach.“ → leitet den Wandel zu kleinen Haushalten ein.',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Zusammen unter einem Dach: Das Comeback des Mehrgenerationenwohnens',
            subhead: 'Angesichts steigender Mieten und wachsender Einsamkeit entdecken junge Familien und ältere Menschen gemeinschaftliche Wohnformen neu',
            paragraphs: [
              {
                de: 'Noch vor wenigen Jahrzehnten lebten Großeltern, Eltern und Kinder ganz selbstverständlich unter einem Dach. Inzwischen dominiert in vielen deutschen Städten jedoch ein völlig anderes Bild: Fast die Hälfte aller Haushalte besteht nur noch aus einer einzigen Person, und ältere Menschen wohnen häufig allein in viel zu großen Familienwohnungen. [10] Genau an dieser Schnittstelle setzen moderne Mehrgenerationen-Wohnprojekte an, die beide Gruppen bewusst wieder in unmittelbare Nachbarschaft bringen.',
                marks: [
                  ['ältere Menschen wohnen häufig allein in viel zu großen Familienwohnungen', 'clue'],
                  ['Genau an dieser Schnittstelle setzen moderne Mehrgenerationen-Wohnprojekte an, die beide Gruppen bewusst wieder in unmittelbare Nachbarschaft bringen', 'answer'],
                ],
              },
              {
                de: 'Anders als viele vermuten, bedeutet ein solches Wohnprojekt keineswegs, dass alle Bewohner ständig gemeinsam am Küchentisch sitzen müssen. Jede Partei verfügt über eine eigene, abgeschlossene Wohnung mit separatem Eingang und voller Privatsphäre. [11] Wer am Nachmittag Gesellschaft sucht, trifft sich im begrünten Innenhof oder im Gemeinschaftsraum; wer seine Ruhe braucht, schließt einfach die eigene Wohnungstür.',
                marks: [
                  ['eine eigene, abgeschlossene Wohnung mit separatem Eingang und voller Privatsphäre', 'clue'],
                  ['Wer am Nachmittag Gesellschaft sucht, trifft sich im begrünten Innenhof', 'clue'],
                ],
              },
              {
                de: 'Der eigentliche Zauber entsteht im unkomplizierten Geben und Nehmen des Alltags. Berufstätige Eltern stehen oft vor dem Problem, wie sie die Kinderbetreuung abdecken sollen, wenn die Kita unerwartet wegen Personalmangels schließt. [12] Im Gegenzug tragen die Jüngeren schwere Einkaufskisten in den dritten Stock, wechseln defekte Glühbirnen oder helfen geduldig beim Ausfüllen digitaler Behördenformulare.',
                marks: [
                  ['wenn die Kita unerwartet wegen Personalmangels schließt', 'clue'],
                  ['Im Gegenzug tragen die Jüngeren schwere Einkaufskisten in den dritten Stock', 'answer'],
                ],
              },
              {
                de: 'So harmonisch das Modell klingt, erfordert es im täglichen Miteinander doch ein hohes Maß an Kommunikationsbereitschaft. Unterschiedliche Vorstellungen von Ordnung im Treppenhaus, Kinderlärm am Sonntagmorgen oder die Nutzung des gemeinschaftlichen Gartens bieten reichlich Konfliktstoff. [13] Viele erfolgreiche Hausgemeinschaften richten daher feste monatliche Haustreffen ein, bei denen Ärger frühzeitig und respektvoll angesprochen wird.',
                marks: [
                  ['bieten reichlich Konfliktstoff', 'clue'],
                  ['richten daher feste monatliche Haustreffen ein', 'answer'],
                ],
              },
              {
                de: 'Ein weiteres häufiges Missverständnis betrifft das Thema Pflegebedürftigkeit im sehr hohen Alter. Zwar entlastet eine aufmerksame Hausgemeinschaft erheblich und verhindert, dass ein Sturz tagelang unbemerkt bleibt. [14] Sobald aber rund um die Uhr medizinische Versorgung oder intensive Demenzbetreuung nötig wird, müssen professionelle ambulante Pflegedienste eingebunden werden.',
                marks: [
                  ['Zwar entlastet eine aufmerksame Hausgemeinschaft erheblich', 'clue'],
                  ['Sobald aber rund um die Uhr medizinische Versorgung oder intensive Demenzbetreuung nötig wird', 'answer'],
                ],
              },
              {
                de: 'Trotz langer Wartelisten wächst das Angebot in den Kommunen bislang nur langsam. Hohe Grundstückspreise und komplizierte Bauvorschriften machen es privaten Initiativen schwer, geeignete Flächen zu finanzieren. [15] Gelingt es Städten und Genossenschaften, diese Hürden abzubauen, könnte das Mehrgenerationenhaus weit mehr sein als eine Nische – nämlich ein tragfähiger Baustein für den gesellschaftlichen Zusammenhalt.',
                marks: [
                  ['Hohe Grundstückspreise und komplizierte Bauvorschriften', 'clue'],
                  ['diese Hürden abzubauen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'In solchen Notfällen springen rüstige Nachbarinnen im Ruhestand gern spontan für zwei Stunden ein und lesen eine Geschichte vor.',
              },
              {
                key: 'b',
                de: 'Auch leerstehende Bürogebäude in Gewerbegebieten lassen sich wegen fehlender Schalldämmung kaum in Hotels umbauen.',
              },
              {
                key: 'c',
                de: 'Nachbarn können und dürfen jedoch eine fachgerechte Krankenpflege auf Dauer nicht vollständig ersetzen.',
              },
              {
                key: 'd',
                de: 'Gleichzeitig verzweifeln junge Familien und Studierende an der Suche nach bezahlbarem Wohnraum und fehlender Unterstützung im Alltag.',
              },
              {
                key: 'e',
                de: 'Städtische Förderprogramme und die Vergabe kommunaler Grundstücke nach Konzeptqualität statt nach Höchstgebot schaffen hier erste Abhilfe.',
              },
              {
                key: 'f',
                de: 'Bereits im späten Mittelalter errichteten reiche Kaufmannsfamilien repräsentative Lagerhäuser entlang großer Handelsflüsse.',
              },
              {
                key: 'g',
                de: 'Erst die klare Trennung zwischen eigenem Rückzugsort und freiwilligen Begegnungsflächen sorgt dafür, dass sich alle Altersgruppen wohlfühlen.',
              },
              {
                key: 'h',
                de: 'Bleiben solche Reibereien monatelang unausgesprochen, kippt die anfängliche Begeisterung rasch in gegenseitigen Frust.',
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
              de: 'Gruppen-Brücke („beide Gruppen“)',
              en: 'Dual-group reference check',
              ne: '“दुवै समूह” जोड्ने संकेत जाँच',
            },
            evidence: 'ältere Menschen wohnen häufig allein in viel zu großen Familienwohnungen. [10] Genau an dieser Schnittstelle setzen moderne Mehrgenerationen-Wohnprojekte an, die beide Gruppen bewusst wieder in unmittelbare Nachbarschaft bringen.',
            explain: {
              en: 'Before [10] only older people are mentioned, while right after [10] it says “beide Gruppen”. Sentence d (“Gleichzeitig … junge Familien und Studierende …”) introduces the second group.',
              ne: '[10] अघि वृद्धवृद्धाको मात्र कुरा छ र लगत्तै “beide Gruppen” (दुवै समूह) आउँछ। वाक्य d ले युवा परिवार र विद्यार्थीको दोस्रो समूह जोड्छ।',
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
            answer: 'g',
            trapTag: {
              de: 'Themenbrücke (Privatsphäre ↔ Gemeinschaft)',
              en: 'Privacy-to-community bridge',
              ne: 'निजी र साझा ठाउँ जोड्ने पुल',
            },
            evidence: 'abgeschlossene Wohnung mit separatem Eingang und voller Privatsphäre. [11] Wer am Nachmittag Gesellschaft sucht, trifft sich im begrünten Innenhof',
            explain: {
              en: 'Sentence g links private apartments (“eigenem Rückzugsort”) to voluntary shared areas (“freiwilligen Begegnungsflächen”), leading smoothly into the courtyard vs. closed door contrast.',
              ne: 'वाक्य g ले निजी कोठा र साझा भेटघाट ठाउँबीचको स्पष्ट सन्तुलनलाई लगत्तै आउने आँगन र बन्द ढोकाको उदाहरणसँग जोड्छ।',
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
              de: 'Referenz-Anker („In solchen Notfällen“ → „Im Gegenzug“)',
              en: 'Give-and-take anchor check',
              ne: '“त्यस्तो बेला” र “बदलामा” क्रम जाँच',
            },
            evidence: 'wenn die Kita unerwartet wegen Personalmangels schließt. [12] Im Gegenzug tragen die Jüngeren schwere Einkaufskisten',
            explain: {
              en: 'Sentence a (“In solchen Notfällen…”) answers the closed-daycare problem with retirees stepping in to read to kids, which unlocks “Im Gegenzug” (in return) right after.',
              ne: 'वाक्य a ले डेकेयर बन्द भएको आपत्‌मा वृद्ध छिमेकीले बच्चा हेरेर सघाउने बताउँछ, जसले लगत्तैको “Im Gegenzug” (बदलामा) लाई अर्थ दिन्छ।',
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
              de: 'Ursache-Folge-Kette („solche Reibereien“ → „daher“)',
              en: 'Conflict-to-solution chain',
              ne: 'विवाद र समाधान शृंखला जाँच',
            },
            evidence: 'bieten reichlich Konfliktstoff. [13] Viele erfolgreiche Hausgemeinschaften richten daher feste monatliche Haustreffen ein',
            explain: {
              en: 'Sentence h (“solche Reibereien”) refers directly back to “Konfliktstoff” and warns what happens if conflicts go unspoken, motivating “daher … Haustreffen” right after.',
              ne: 'वाक्य h को “solche Reibereien” अघिल्लो विवादको कारणसँग जोडिन्छ र कुरा नराख्दा दिक्दारी बढ्छ भन्दै लगत्तैको मासिक बैठकको कारण खोल्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Konnektor-Brücke („Zwar … jedoch“)',
              en: 'Concession-contrast bridge',
              ne: '“Zwar … jedoch” विपरीत जोड जाँच',
            },
            evidence: 'Zwar entlastet eine aufmerksame Hausgemeinschaft erheblich ... [14] Sobald aber rund um die Uhr medizinische Versorgung',
            explain: {
              en: 'Sentence c completes the “Zwar … jedoch” contrast: neighbors help a lot, yet cannot replace professional medical nursing in the long run.',
              ne: 'वाक्य c ले “Zwar … jedoch” को सन्तुलन पूरा गर्छ: छिमेकीले धेरै राहत दिए पनि दक्ष नर्सिङको ठाउँ पूरै लिन सक्दैनन्।',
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
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरका वाक्य (b र f) हटाउने जाँच',
            },
            evidence: 'Hohe Grundstückspreise und komplizierte Bauvorschriften machen es privaten Initiativen schwer, geeignete Flächen zu finanzieren. [15] Gelingt es Städten und Genossenschaften, diese Hürden abzubauen',
            explain: {
              en: 'Sentence e (“hier erste Abhilfe”) directly addresses land prices and financing via city grants and concept-based plots. Sentences b (office-to-hotel conversions) and f (medieval warehouses) are unused distractors.',
              ne: 'वाक्य e ले जग्गाको भाउ र बजेट समस्यामा नगर अनुदान र अवधारणामा आधारित जग्गा वितरणको उपाय दिन्छ। वाक्य b र f प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Einsatz digitaler Technik und Assistenzrobotik in Seniorenheimen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Blecherne Helfer am Pflegebett? Was Assistenzrobotik im Seniorenheim wirklich leistet',
            subhead: 'Transportroboter, intelligente Bodenmatten und Therapieroboter halten Einzug in deutsche Pflegeheime – doch die Fachwelt streitet über Grenzen und Finanzierung',
            paragraphs: [
              {
                de: 'Wenn über Robotik in der Altenpflege diskutiert wird, tauchen oft rasch extreme Vorstellungen auf: Die einen versprechen sich gewaltige Einsparungen beim Personalbudget, die anderen fürchten kalte Maschinenhallen ohne menschliche Berührung. In der Praxis der ersten Modellheime sieht die Motivation weit bodenständiger aus. Nicht der Abbau von Stellen treibt die Heimleitungen an, sondern die schlichte Not: Weil vor allem im Spät- und Nachtdienst kaum noch genügend Fachkräfte gefunden werden, sollen technische Helfer schwere körperliche Routinearbeiten abfedern und die verbliebenen Teams vor gesundheitlicher Erschöpfung schützen.',
                marks: [
                  ['Nicht der Abbau von Stellen treibt die Heimleitungen an', 'trap'],
                  ['sollen technische Helfer schwere körperliche Routinearbeiten abfedern und die verbliebenen Teams vor gesundheitlicher Erschöpfung schützen', 'answer'],
                ],
              },
              {
                de: 'Wie das konkret aussieht, zeigt ein Besuch in einem Bremer Seniorenzentrum. Dort rollt der kleine Transportroboter „Lina“ lautlos durch die Gänge, während in den Zimmern druckempfindliche Sensormatten unter dem Fußbodenbelag liegen. Steht eine sturzgefährdete Bewohnerin nachts auf und kehrt nicht binnen weniger Minuten ins Bett zurück, schickt das System ein stilles Signal ans Diensttelefon der Nachtwache. Anders als Kameras zeichnet die Matte keinerlei Bilder auf, hat aber nach Angaben der Einrichtung die Zahl unbemerkter Stürze innerhalb eines Jahres fast halbiert.',
                marks: [
                  ['Anders als Kameras zeichnet die Matte keinerlei Bilder auf', 'answer'],
                  ['die Zahl unbemerkter Stürze innerhalb eines Jahres fast halbiert', 'answer'],
                ],
              },
              {
                de: 'Dennoch mahnt die Pflegeethikerin Prof. Dr. Clara Seifert zur Wachsamkeit. Gegen logistische Entlastung oder diskrete Sturzsensoren habe sie keinerlei Einwände, betont sie in einem aktuellen Gutachten. Ihre eigentliche Sorge gelte den wirtschaftlichen Anreizen: Wenn Träger oder Politiker den Eindruck gewinnen, digitale Systeme könnten fehlende Menschen auf dem Papier ausgleichen, drohe schleichend eine Absenkung des gesetzlichen Personalschlüssels – mit fatalen Folgen für die emotionale Betreuung der Ältesten.',
                marks: [
                  ['Gegen logistische Entlastung oder diskrete Sturzsensoren habe sie keinerlei Einwände', 'trap'],
                  ['drohe schleichend eine Absenkung des gesetzlichen Personalschlüssels – mit fatalen Folgen für die emotionale Betreuung', 'answer'],
                ],
              },
              {
                de: 'Besonders emotional wird die Debatte bei sogenannten sozialen Therapierobotern – etwa flauschigen Roboter-Robben oder elektronischen Katzen, die auf Streicheln mit leisen Lauten und Bewegungen reagieren. Auf vielen Demenzstationen beobachten Pflegekräfte, dass stark unruhige Bewohner abends durch diese Figuren deutlich schneller zur Ruhe finden und weniger Beruhigungsmittel benötigen. Angehörige reagieren beim ersten Anblick zwar oft befremdet und halten das Spielzeug zunächst für unwürdig; erleben sie jedoch, wie entspannt ihre Mutter lächelt, schlägt die Skepsis meist rasch in Dankbarkeit um.',
                marks: [
                  ['Angehörige reagieren beim ersten Anblick zwar oft befremdet', 'trap'],
                  ['erleben sie jedoch, wie entspannt ihre Mutter lächelt, schlägt die Skepsis meist rasch in Dankbarkeit um', 'answer'],
                ],
              },
              {
                de: 'Warum aber bleiben moderne Assistenzsysteme bislang auf wenige Leuchtturmprojekte beschränkt? Der Blick in die Bilanzen kleinerer gemeinnütziger Heime liefert eine nüchterne Erklärung. Neben den hohen Anschaffungs- und Wartungskosten schlagen vor allem die notwendigen Schulungsstunden für das ohnehin knappe Personal zu Buche. Ohne langfristige staatliche Förderprogramme, die ausdrücklich auch laufende Wartung und Fortbildung abdecken, können sich viele kommunale Einrichtungen den Einstieg schlicht nicht leisten.',
                marks: [
                  ['Neben den hohen Anschaffungs- und Wartungskosten schlagen vor allem die notwendigen Schulungsstunden für das ohnehin knappe Personal zu Buche', 'clue'],
                  ['Ohne langfristige staatliche Förderprogramme, die ausdrücklich auch laufende Wartung und Fortbildung abdecken, können sich viele kommunale Einrichtungen den Einstieg schlicht nicht leisten', 'answer'],
                ],
              },
              {
                de: 'Am Ende zeigt die Bestandsaufnahme, dass weder blinde Technikbegeisterung noch pauschale Ablehnung weiterhelfen. Digitale Assistenz löst den Fachkräftemangel nicht im Alleingang, doch sie kann den Pflegealltag spürbar menschlicher machen – vorausgesetzt, die Pflegekräfte selbst entscheiden mit, welche Geräte angeschafft werden, und jede eingesparte Minute kommt direkt dem persönlichen Gespräch zugute.',
                marks: [
                  ['weder blinde Technikbegeisterung noch pauschale Ablehnung', 'clue'],
                  ['die Pflegekräfte selbst entscheiden mit, welche Geräte angeschafft werden, und jede eingesparte Minute kommt direkt dem persönlichen Gespräch zugute', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was ist laut dem ersten Absatz das Hauptmotiv vieler Modellheime für den Einsatz technischer Helfer?',
            options: [
              { key: 'a', label: 'a', text: 'Sie wollen rasch einen großen Teil der Stellen im Nachtdienst einsparen.' },
              { key: 'b', label: 'b', text: 'Sie möchten das knappe Personal bei schweren Routineaufgaben körperlich entlasten.' },
              { key: 'c', label: 'c', text: 'Sie versuchen, menschliche Berührung im Pflegealltag weitgehend zu ersetzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vorurteil-vs.-Praxis-Falle',
              en: 'Extreme-myth vs. reality trap',
              ne: 'अतिवादी धारणा र वास्तविकता बीचको जाल',
            },
            evidence: 'Nicht der Abbau von Stellen treibt die Heimleitungen an ... sollen technische Helfer schwere körperliche Routinearbeiten abfedern und die verbliebenen Teams vor gesundheitlicher Erschöpfung schützen.',
            explain: {
              en: 'Cutting staff and cold machine halls are extreme fears; real care-home managers adopt assistive tech to protect scarce teams from physical exhaustion during heavy routines.',
              ne: 'कर्मचारी कटौती मुख्य उद्देश्य होइन; कम जनशक्ति भएको बेला भारी शारीरिक काममा सहयोग गरेर कर्मचारीलाई थकानबाट जोगाउनु नै वास्तविक कारण हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Welchen Vorteil haben die druckempfindlichen Bodenmatten im Bremer Seniorenzentrum?',
            options: [
              { key: 'a', label: 'a', text: 'Sie senken die Zahl unbemerkter Stürze, ohne Bildaufnahmen zu speichern.' },
              { key: 'b', label: 'b', text: 'Sie lösen bei jedem Aufstehen einen lauten Alarm auf dem gesamten Flur aus.' },
              { key: 'c', label: 'c', text: 'Sie filmen die Zimmer der Bewohnerinnen rund um die Uhr für die Nachtwache.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kontrast-Detail-Falle („stilles Signal / keinerlei Bilder“)',
              en: 'Opposite-detail trap',
              ne: 'विपरीत विवरणको जाल',
            },
            evidence: 'Anders als Kameras zeichnet die Matte keinerlei Bilder auf, hat aber nach Angaben der Einrichtung die Zahl unbemerkter Stürze innerhalb eines Jahres fast halbiert.',
            explain: {
              en: 'The floor mats send a silent alert to the nurse’s phone, record zero images (ruling out c), and nearly cut unnoticed falls in half.',
              ne: 'यी म्याटले क्यामेराजस्तो तस्बिर खिच्दैनन् र हल्ला नगरी नर्सको फोनमा संकेत पठाएर थाहा नपाइने लड्ने घटना झन्डै आधाले घटाएका छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Worin besteht die eigentliche Sorge der Pflegeethikerin Prof. Dr. Clara Seifert?',
            options: [
              { key: 'a', label: 'a', text: 'Sie lehnt Transportroboter und Sturzsensoren grundsätzlich ab.' },
              { key: 'b', label: 'b', text: 'Sie hält digitale Hilfsmittel technisch noch für völlig unausgereift.' },
              { key: 'c', label: 'c', text: 'Sie befürchtet, dass Technik als Vorwand dient, weniger Pflegekräfte vorzuschreiben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Einräumung-dann-Kernkritik',
              en: 'Concession-then-core-worry trap',
              ne: 'सुरुमा सहमति र पछि मुख्य चिन्ताको जाल',
            },
            evidence: 'drohe schleichend eine Absenkung des gesetzlichen Personalschlüssels – mit fatalen Folgen für die emotionale Betreuung der Ältesten.',
            explain: {
              en: 'She has no objection to logistics robots or discreet sensors. Her true concern is that institutions might use tech as an excuse to lower legal staffing ratios.',
              ne: 'उनी सामान बोक्ने रोबोट वा सेन्सरको विरोधी होइनन्; प्रविधिको बहानामा कानुनी कर्मचारी संख्या घटाउने जोखिम उनको मुख्य चिन्ता हो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Wie verändert sich häufig die Haltung von Angehörigen gegenüber Therapierobotern auf Demenzstationen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sind zunächst begeistert, verlangen später aber deren Abschaffung.' },
              { key: 'b', label: 'b', text: 'Anfängliche Befremdung weicht oft Dankbarkeit, sobald sie die beruhigende Wirkung sehen.' },
              { key: 'c', label: 'c', text: 'Sie lehnen die Figuren dauerhaft ab, weil der Bedarf an Medikamenten dadurch steigt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Richtungs-Umkehr-Falle',
              en: 'Direction-reversal trap',
              ne: 'दिशा उल्ट्याउने जाल',
            },
            evidence: 'Angehörige reagieren beim ersten Anblick zwar oft befremdet ... erleben sie jedoch, wie entspannt ihre Mutter lächelt, schlägt die Skepsis meist rasch in Dankbarkeit um.',
            explain: {
              en: 'Relatives often feel uneasy at first sight, yet once they see how calm and smiling their relative becomes (needing fewer sedatives), skepticism quickly turns into gratitude.',
              ne: 'सुरुमा परिवारलाई ती रोबोट अलि अनौठो लाग्छन्, तर आमा शान्त भएर मुस्कुराएको देखेपछि त्यो शंका छिटै कृतज्ञतामा बदलिन्छ।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Warum nutzen bislang nur wenige kleinere Pflegeheime moderne Assistenzsysteme?',
            options: [
              { key: 'a', label: 'a', text: 'Weil das Personal in kleineren Häusern Technik grundsätzlich boykottiert.' },
              { key: 'b', label: 'b', text: 'Weil Hersteller kleine kommunale Pflegeheime derzeit gar nicht beliefern.' },
              { key: 'c', label: 'c', text: 'Weil ohne gezielte Förderung Kauf-, Wartungs- und Schulungskosten zu hoch sind.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vollständigkeits-Prüfung',
              en: 'Full-cause accuracy check',
              ne: 'पूरा कारण जाँच गर्ने प्रश्न',
            },
            evidence: 'Ohne langfristige staatliche Förderprogramme, die ausdrücklich auch laufende Wartung und Fortbildung abdecken, können sich viele kommunale Einrichtungen den Einstieg schlicht nicht leisten.',
            explain: {
              en: 'High upfront prices, ongoing maintenance, and staff training hours exceed smaller homes’ budgets unless long-term public grants cover all of them.',
              ne: 'किन्ने, मर्मत गर्ने र कर्मचारीलाई तालिम दिने खर्च महँगो भएकाले सरकारी अनुदानबिना साना वृद्धाश्रमले यी प्रणाली अपनाउन सक्दैनन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Unter welcher Bedingung bewertet der Artikel digitale Assistenz im Schlussabsatz positiv?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn Pflegekräfte mitentscheiden und die gesparte Zeit den Bewohnern zugutekommt.' },
              { key: 'b', label: 'b', text: 'Wenn Heime möglichst schnell sämtliche Abläufe ohne Mitsprache automatisieren.' },
              { key: 'c', label: 'c', text: 'Wenn moderne Technik den Fachkräftemangel künftig ganz allein beseitigt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Voraussetzungs-Genauigkeit',
              en: 'Condition-precision check',
              ne: 'सर्तको सटीकता जाँच',
            },
            evidence: 'vorausgesetzt, die Pflegekräfte selbst entscheiden mit, welche Geräte angeschafft werden, und jede eingesparte Minute kommt direkt dem persönlichen Gespräch zugute.',
            explain: {
              en: 'The article rejects blind hype and notes tech won’t solve shortages alone; it helps only if nurses co-decide on devices and every saved minute goes straight back to personal conversation.',
              ne: 'कुन उपकरण किन्ने भन्नेमा नर्सहरूकै सहभागिता भए र बचेको हरेक मिनेट बिरामीसँग कुराकानीमा खर्च भए मात्र प्रविधिले हेरचाहलाई अझ मानवीय बनाउँछ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte das Renteneintrittsalter künftig flexibler gestaltet werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag e).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand betont, dass eine pauschale Anhebung des Rentenalters gegenüber körperlich hart Arbeitenden ungerecht ist.',
          options: [],
          answer: 'e (Rainer, 61)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Flexibles Rentenalter',
            cards: [
              {
                key: 'a',
                title: 'Katja (38)',
                meta: 'Kommentar a',
                de: 'Ich finde ein flexibles Modell mit gestufter Teilrente richtig stark. Wenn erfahrene Fachkräfte in den letzten Berufsjahren zwei oder drei Tage pro Woche weiterarbeiten, statt abrupt auszusteigen, können sie ihr wertvolles Praxiswissen in Ruhe an jüngere Kolleginnen und Kollegen im Betrieb weitergeben.',
                marks: [
                  ['ein flexibles Modell mit gestufter Teilrente', 'clue'],
                  ['ihr wertvolles Praxiswissen in Ruhe an jüngere Kolleginnen und Kollegen im Betrieb weitergeben', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Holger (52)',
                meta: 'Kommentar b',
                de: 'Mir persönlich ist es viel wichtiger, wie ich meine privaten Ersparnisse sinnvoll anlege. Seit fünf Jahren lese ich abends Finanzblogs und stecke jeden Monat einen festen Betrag in breit gestreute Aktienfonds, weil klassische Sparbücher kaum noch Zinsen abwerfen.',
                marks: [
                  ['meine privaten Ersparnisse sinnvoll anlege', 'trap'],
                  ['breit gestreute Aktienfonds', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Dr. Ingrid Mai (66)',
                meta: 'Kommentar c',
                de: 'Ich hätte voriges Jahr eigentlich regulär in den Ruhestand gehen können, arbeite aber aus voller Überzeugung noch zwei Tage pro Woche als Kinderärztin weiter. Die Aufgabe gibt meiner Woche Struktur, hält mich geistig fit, und meine kleine Praxis freut sich über die spürbare Entlastung.',
                marks: [
                  ['arbeite aber aus voller Überzeugung noch zwei Tage pro Woche als Kinderärztin weiter', 'answer'],
                  ['Die Aufgabe gibt meiner Woche Struktur, hält mich geistig fit', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Tarek (29)',
                meta: 'Kommentar d',
                de: 'Klingt in der Theorie nett, aber denkt eigentlich jemand an meine Generation? Wenn leitende Angestellte künftig freiwillig bis siebzig auf gut bezahlten Schlüsselpositionen bleiben, verstopfen sie die wenigen Aufstiegschancen für jüngere Fachkräfte, die endlich eigene Verantwortung übernehmen wollen.',
                marks: [
                  ['freiwillig bis siebzig auf gut bezahlten Schlüsselpositionen bleiben', 'clue'],
                  ['verstopfen sie die wenigen Aufstiegschancen für jüngere Fachkräfte', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Rainer (61)',
                meta: 'Kommentar e · Beispiel (0)',
                de: 'Über ein höheres Rentenalter reden immer Leute, die ihr Leben lang im klimatisierten Büro saßen. Wer wie ich seit vierzig Jahren bei Wind und Wetter auf Baustellen schwere Balken schleppt, schafft es mit kaputten Knien schlicht nicht bis achtundsechzig – eine pauschale Anhebung wäre zutiefst ungerecht.',
                marks: [
                  ['eine pauschale Anhebung wäre zutiefst ungerecht', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'Monika (58)',
                meta: 'Kommentar f',
                de: '„Freiwillig länger arbeiten“ klingt erst einmal nach großer Freiheit. In Wirklichkeit haben viele Menschen mit kleinen Löhnen gar keine echte Wahl: Weil ihre reguläre Rente kaum für Miete und Heizkosten reicht, zwingt sie die Angst vor Altersarmut indirekt dazu, trotz Erschöpfung weiterzuschuften.',
                marks: [
                  ['haben viele Menschen mit kleinen Löhnen gar keine echte Wahl', 'clue'],
                  ['zwingt sie die Angst vor Altersarmut indirekt dazu, trotz Erschöpfung weiterzuschuften', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Sven (44)',
                meta: 'Kommentar g',
                de: 'Neue Rentengesetze bringen überhaupt nichts, solange sich die Haltung in vielen Unternehmen nicht grundlegend ändert. In unzähligen Betrieben erhalten Mitarbeitende ab fünfundfünfzig kaum noch Fortbildungen und werden bei Umstrukturierungen als Erste aussortiert. Bevor der Staat längeres Arbeiten fordert, müssen Arbeitgeber ältere Beschäftigte endlich wertschätzen und weiterqualifizieren.',
                marks: [
                  ['erhalten Mitarbeitende ab fünfundfünfzig kaum noch Fortbildungen', 'clue'],
                  ['müssen Arbeitgeber ältere Beschäftigte endlich wertschätzen und weiterqualifizieren', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Hannelore (71)',
                meta: 'Kommentar h',
                de: 'In dieser ganzen Debatte wird völlig ausgeblendet, wie viel unbezahlte Arbeit rüstige Ruheständler täglich für die Gesellschaft leisten. Ohne Großeltern, die kranke Enkel betreuen, oder fitte Rentner, die ihre neunzigjährigen Eltern pflegen, würden zehntausende junge Familien im Alltag völlig zusammenbrechen.',
                marks: [
                  ['wie viel unbezahlte Arbeit rüstige Ruheständler täglich für die Gesellschaft leisten', 'answer'],
                  ['Ohne Großeltern, die kranke Enkel betreuen', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer befürchtet, dass längeres Arbeiten wegen knapper Renten für viele faktisch zur Pflicht wird?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Dr. Ingrid Mai' },
              { key: 'd', label: 'd', text: 'Tarek' },
              { key: 'e', label: 'e', text: 'Rainer' },
              { key: 'f', label: 'f', text: 'Monika' },
              { key: 'g', label: 'g', text: 'Sven' },
              { key: 'h', label: 'h', text: 'Hannelore' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Freiwilligkeit-vs.-Zwang-Falle',
              en: 'Choice-vs.-financial-pressure trap',
              ne: 'स्वैच्छिकता र बाध्यता छुट्याउने जाल',
            },
            evidence: 'Weil ihre reguläre Rente kaum für Miete und Heizkosten reicht, zwingt sie die Angst vor Altersarmut indirekt dazu, trotz Erschöpfung weiterzuschuften.',
            explain: {
              en: 'Monika (f) warns that “working longer voluntarily” is no real choice when low pensions force people to keep working out of fear of old-age poverty.',
              ne: 'पेन्सनले कोठाभाडा र खर्च नपुग्ने भएकाले गरिबीको डरले थकित हुँदाहुँदै काम गरिरहनुपर्ने बाध्यता बन्छ भन्ने चिन्ता Monika (f) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer arbeitet aus eigener Freude an einer klaren Tagesstruktur bewusst über das Rentenalter hinaus in Teilzeit?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Dr. Ingrid Mai' },
              { key: 'd', label: 'd', text: 'Tarek' },
              { key: 'e', label: 'e', text: 'Rainer' },
              { key: 'f', label: 'f', text: 'Monika' },
              { key: 'g', label: 'g', text: 'Sven' },
              { key: 'h', label: 'h', text: 'Hannelore' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Teilzeit-Doppelung (a vs. c)',
              en: 'Part-time overlap split',
              ne: 'पार्ट-टाइम कुरा दुई ठाउँमा आउने जाल',
            },
            evidence: 'arbeite aber aus voller Überzeugung noch zwei Tage pro Woche als Kinderärztin weiter. Die Aufgabe gibt meiner Woche Struktur, hält mich geistig fit',
            explain: {
              en: 'Katja (a) supports part-time pensions in general, whereas 66-year-old pediatrician Dr. Ingrid Mai (c) personally works two days a week past retirement age for structure and mental fitness.',
              ne: 'Katja ले सामान्य समर्थन मात्र गर्छिन्; ६६ वर्षकी डा. Ingrid Mai (c) आफैँ नियमित तालिका र फुर्तिलो रहन हप्तामा दुई दिन काम गरिरहेकी छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer fordert zunächst bessere Weiterbildung und Wertschätzung Älterer in Betrieben, bevor Gesetze greifen können?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Dr. Ingrid Mai' },
              { key: 'd', label: 'd', text: 'Tarek' },
              { key: 'e', label: 'e', text: 'Rainer' },
              { key: 'f', label: 'f', text: 'Monika' },
              { key: 'g', label: 'g', text: 'Sven' },
              { key: 'h', label: 'h', text: 'Hannelore' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Arbeitgeber-Verantwortung',
              en: 'Employer-first precondition match',
              ne: 'रोजगारदाताको जिम्मेवारी पहिचान',
            },
            evidence: 'Bevor der Staat längeres Arbeiten fordert, müssen Arbeitgeber ältere Beschäftigte endlich wertschätzen und weiterqualifizieren.',
            explain: {
              en: 'Sven (g) argues that pension laws fail while companies stop training staff over 55 and push them out during restructuring.',
              ne: 'कम्पनीहरूले ५५ कटेकालाई तालिम नदिने र पहिले हटाउने प्रवृत्ति नबदलेसम्म कानुनले काम गर्दैन भन्ने भनाइ Sven (g) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer befürchtet schlechtere Karrierechancen für Jüngere, wenn Ältere länger in Führungsrollen bleiben?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Dr. Ingrid Mai' },
              { key: 'd', label: 'd', text: 'Tarek' },
              { key: 'e', label: 'e', text: 'Rainer' },
              { key: 'f', label: 'f', text: 'Monika' },
              { key: 'g', label: 'g', text: 'Sven' },
              { key: 'h', label: 'h', text: 'Hannelore' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Generationen-Blick (a vs. d)',
              en: 'Mentoring vs. blocked-promotion split',
              ne: 'ज्ञान हस्तान्तरण र पदोन्नति अवरोध छुट्याउने',
            },
            evidence: 'Wenn leitende Angestellte künftig freiwillig bis siebzig auf gut bezahlten Schlüsselpositionen bleiben, verstopfen sie die wenigen Aufstiegschancen für jüngere Fachkräfte',
            explain: {
              en: 'Tarek (d) worries that senior managers staying in top roles until 70 will block promotion paths for younger professionals.',
              ne: 'वरिष्ठ कर्मचारी ७० वर्षसम्म मुख्य पदमै बसिरहँदा युवा पुस्ताको पदोन्नतिको बाटो थुनिन्छ भन्ने चिन्ता Tarek (d) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer weist auf die große Bedeutung unbezahlter familiärer Hilfsleistungen durch aktive Rentnerinnen hin?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Dr. Ingrid Mai' },
              { key: 'd', label: 'd', text: 'Tarek' },
              { key: 'e', label: 'e', text: 'Rainer' },
              { key: 'f', label: 'f', text: 'Monika' },
              { key: 'g', label: 'g', text: 'Sven' },
              { key: 'h', label: 'h', text: 'Hannelore' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Holger b)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरको कमेन्ट (b) बाट जोगिने',
            },
            evidence: 'wie viel unbezahlte Arbeit rüstige Ruheständler täglich für die Gesellschaft leisten. Ohne Großeltern, die kranke Enkel betreuen',
            explain: {
              en: 'Hannelore (h) highlights unpaid care work by fit retirees looking after sick grandchildren or very old parents. (Holger b is the unused distractor about investing in stock funds.)',
              ne: 'सक्रिय वृद्धवृद्धाले नातिनातिना र अझ वृद्ध आमाबाबु स्याहारेर समाजलाई दिने निःशुल्क सहयोग नबिर्सन Hannelore (h) ले औँल्याएकी छन्। (Holger b सेयर लगानीबारे भएकाले बाँकी रहने जाल हो।)',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer sieht im schrittweisen Ausstieg eine wertvolle Chance für die Weitergabe von Berufserfahrung?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Dr. Ingrid Mai' },
              { key: 'd', label: 'd', text: 'Tarek' },
              { key: 'e', label: 'e', text: 'Rainer' },
              { key: 'f', label: 'f', text: 'Monika' },
              { key: 'g', label: 'g', text: 'Sven' },
              { key: 'h', label: 'h', text: 'Hannelore' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wissenstransfer-Match',
              en: 'Knowledge-transfer match',
              ne: 'अनुभव हस्तान्तरण मिलान',
            },
            evidence: 'Wenn erfahrene Fachkräfte in den letzten Berufsjahren zwei oder drei Tage pro Woche weiterarbeiten ... können sie ihr wertvolles Praxiswissen in Ruhe an jüngere Kolleginnen und Kollegen im Betrieb weitergeben.',
            explain: {
              en: 'Katja (a) favors phased partial retirement because experienced staff can pass on practical knowledge calmly to younger colleagues instead of leaving overnight.',
              ne: 'अन्तिम वर्षहरूमा हप्तामा २–३ दिन काम गर्दा अनुभवी कर्मचारीले आफ्नो व्यावहारिक ज्ञान नयाँ पुस्तालाई सजिलै सिकाउन पाउँछन् भन्ने तर्क Katja (a) को हो।',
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
          'Sie lesen Auszüge aus der Haus- und Besuchsordnung einer Seniorenresidenz. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Haus- und Besuchsordnung der Seniorenresidenz Lindenhof (Auszug)',
            subhead: 'Verbindliche Hinweise für Bewohnerinnen, Bewohner und ihre Angehörigen',
            paragraphs: [
              {
                de: '(28) · Angehörige und Freunde sind in unserem Haus täglich zwischen neun und zwanzig Uhr ohne vorherige Anmeldung herzlich willkommen; wir bitten lediglich darum, zwischen dreizehn und vierzehn Uhr dreißig auf die Mittagsruhe in den Wohnbereichen Rücksicht zu nehmen. Aus Sicherheitsgründen wird der Haupteingang ab zwanzig Uhr verschlossen, sodass spätere Besuche über die Nachtklingel beim Pflegedienst angekündigt werden müssen. Für weit angereiste Familienmitglieder stehen im Erdgeschoss zudem zwei kostengünstige Gästezimmer zur Verfügung, die über die Verwaltung vorab reserviert werden können.',
                marks: [
                  ['täglich zwischen neun und zwanzig Uhr ohne vorherige Anmeldung', 'answer'],
                  ['auf die Mittagsruhe in den Wohnbereichen Rücksicht zu nehmen', 'answer'],
                  ['ab zwanzig Uhr verschlossen', 'clue'],
                  ['zwei kostengünstige Gästezimmer zur Verfügung, die über die Verwaltung vorab reserviert werden können', 'answer'],
                ],
              },
              {
                de: '(29) · Zum Schutz unserer gesundheitlich besonders empfindlichen Bewohnerinnen und Bewohner bitten wir alle Gäste, sich beim Betreten des Hauses gründlich die Hände an den Spendern im Eingangsbereich zu desinfizieren. Bei akuten Erkältungsbeschwerden, Fieber oder Magen-Darm-Infekten muss ein Besuch im Interesse aller Beteiligten verschoben werden; in dringenden Ausnahmefällen stellt die Station geeignete medizinische Schutzmasken bereit. Selbst zubereitete leicht verderbliche Speisen dürfen nur nach kurzer Rücksprache mit der Stationsleitung in den gekühlten Teeküchen zwischengelagert werden.',
                marks: [
                  ['Zum Schutz unserer gesundheitlich besonders empfindlichen Bewohnerinnen und Bewohner', 'clue'],
                  ['gründlich die Hände an den Spendern im Eingangsbereich zu desinfizieren', 'answer'],
                  ['Bei akuten Erkältungsbeschwerden, Fieber oder Magen-Darm-Infekten muss ein Besuch im Interesse aller Beteiligten verschoben werden', 'answer'],
                  ['Selbst zubereitete leicht verderbliche Speisen', 'trap'],
                ],
              },
              {
                de: '(30) · Damit das eigene Zimmer schnell vertraut wirkt, dürfen Bewohnerinnen und Bewohner neben dem vorhandenen Pflegebett gern eigene Kleinmöbel, Bilder und Erinnerungsstücke mitbringen, sofern sämtliche Flucht- und Bewegungswege für Rollstühle frei bleiben. Alle privat mitgebrachten elektrischen Geräte wie Nachttischlampen, Radios oder Fernseher müssen vor der ersten Inbetriebnahme aus Brandschutzgründen von unserer Haustechnik kostenlos sicherheitsgeprüft und mit einem aktuellen Prüfsiegel versehen werden. Heizlüfter und offene Kerzen sind im gesamten Gebäude nicht gestattet.',
                marks: [
                  ['eigene Kleinmöbel, Bilder und Erinnerungsstücke mitbringen', 'answer'],
                  ['Alle privat mitgebrachten elektrischen Geräte wie Nachttischlampen, Radios oder Fernseher müssen vor der ersten Inbetriebnahme aus Brandschutzgründen von unserer Haustechnik kostenlos sicherheitsgeprüft und mit einem aktuellen Prüfsiegel versehen werden', 'answer'],
                  ['Heizlüfter und offene Kerzen sind im gesamten Gebäude nicht gestattet', 'trap'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Kostenabrechnung und monatliche Eigenanteile für Pflegeleistungen' },
              { key: 'b', de: 'Infektionsschutz und Hygienevorschriften für Gäste' },
              { key: 'c', de: 'Wöchentlicher Speiseplan und Öffnungszeiten der Cafeteria' },
              { key: 'd', de: 'Besuchszeiten, Ruhephasen und Gästezimmer für Angehörige' },
              { key: 'e', de: 'Bedingungen für die Haltung eigener Haustiere im Zimmer' },
              { key: 'f', de: 'Mitbringen eigener Möbel und Prüfung privater Elektrogeräte' },
              { key: 'g', de: 'Verhalten bei Feueralarm und Sammelplätze im Garten' },
              { key: 'h', de: 'Datenschutz bei Fotoaufnahmen und Zugang zum Gäste-WLAN' },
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
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'täglich zwischen neun und zwanzig Uhr ... auf die Mittagsruhe in den Wohnbereichen Rücksicht zu nehmen ... zwei kostengünstige Gästezimmer zur Verfügung',
            explain: {
              en: 'Section (28) covers all three parts of heading d: daily visiting hours (9:00–20:00), quiet period rules, and reservable guest rooms for relatives from afar.',
              ne: 'अनुच्छेद (28) ले शीर्षक d का तीनै पक्ष समेट्छ: भेट्ने समय (९–२० बजे), दिउँसोको शान्त समय र टाढाबाट आउने परिवारका लागि गेस्ट रुम।',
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
              de: 'Nebendetail-Falle („Speisen“)',
              en: 'Side-detail trap (food vs. hygiene)',
              ne: 'सानो विवरणमा झुक्किने जाल (खाना बनाम सरसफाइ)',
            },
            evidence: 'gründlich die Hände an den Spendern im Eingangsbereich zu desinfizieren. Bei akuten Erkältungsbeschwerden, Fieber oder Magen-Darm-Infekten muss ein Besuch ... verschoben werden',
            explain: {
              en: 'Section (29) focuses on hand disinfection, staying home when sick, and protective masks — matching heading b. Heading c is a distractor latching onto the side note about storing homemade food.',
              ne: 'अनुच्छेद (29) हात सफा गर्ने, बिरामी हुँदा भेट सार्ने र मास्क लगाउने संक्रमण रोकथामबारे छ, जुन शीर्षक b सँग मिल्छ। शीर्षक c खानाको सानो प्रसंगमा झुक्याउने जाल हो।',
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
            answer: 'f',
            trapTag: {
              de: 'Einzelwort-Falle („Brandschutzgründen“)',
              en: 'Single-word trap (fire safety)',
              ne: 'एउटा शब्दमा झुक्किने जाल (आगलागी सुरक्षा)',
            },
            evidence: 'eigene Kleinmöbel, Bilder und Erinnerungsstücke mitbringen ... Alle privat mitgebrachten elektrischen Geräte ... sicherheitsgeprüft und mit einem aktuellen Prüfsiegel versehen werden.',
            explain: {
              en: 'Section (30) regulates bringing small personal furniture and mandatory safety inspection of private electrical devices (heading f). Heading g latches onto “Brandschutzgründen” and invents fire-alarm drills.',
              ne: 'अनुच्छेद (30) निजी फर्निचर ल्याउने र व्यक्तिगत विद्युतीय उपकरण जाँच गर्ने नियमबारे छ (शीर्षक f)। शीर्षक g आगलागी शब्द देखेर झुक्याउने जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein Gesundheitsportal zum Thema „Technische Hilfsmittel und Robotik in der Altenpflege – Entlastung oder Verlust an Menschlichkeit?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zum Einsatz technischer Hilfsmittel und Robotik in der Altenpflege.',
            en: 'State your opinion on using technical aids and robotics in elder care.',
            ne: 'वृद्धवृद्धाको हेरचाहमा प्राविधिक उपकरण र रोबोटिक्सको प्रयोगबारे आफ्नो धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum immer mehr Pflegeeinrichtungen über solche Technologien nachdenken.',
            en: 'Give reasons why more and more care facilities are considering such technologies.',
            ne: 'अहिले धेरै वृद्धाश्रम र केयर सेन्टरहरूले यस्ता प्रविधिबारे किन सोचिरहेका छन्, कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, die Arbeitsbedingungen in der Altenpflege zu verbessern.',
            en: 'Name other ways to improve working conditions in elder care.',
            ne: 'वृद्धवृद्धाको हेरचाह क्षेत्रमा काम गर्ने वातावरण सुधार्ने अरू उपायहरू लेख्नुहोस्।',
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
            en: 'All 4 prompt points developed with clear examples and nuanced reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा स्पष्ट उदाहरण र सन्तुलित तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Cohesive 4-paragraph layout with strong B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको संरचना र “Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“weil”, “obwohl”, “sodass”), accurate passive forms, and clean noun-article cases.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कर्मवाच्य र सही कारक प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Rich B2 care and aging vocabulary (“Fachkräftemangel”, “körperliche Entlastung”, “würdevolle Betreuung”, “verlässliche Dienstpläne”) instead of repeating “gut / schwer / helfen”.',
            ne: '“gut / schwer / helfen” नदोहोर्‍याई “Fachkräftemangel”, “körperliche Entlastung”, “würdevolle Betreuung” जस्ता B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Debatte über technische Hilfsmittel und Robotik in der Altenpflege halte ich einen gezielten, verantwortungsvollen Einsatz für sinnvoll. Solange Maschinen lediglich unterstützend arbeiten und niemals menschliche Zuwendung ersetzen, überwiegt aus meiner Sicht eindeutig die Entlastung gegenüber der Sorge vor mangelnder Menschlichkeit.

Dass immer mehr Seniorenheime über solche Lösungen nachdenken, hat nachvollziehbare Gründe. Angesichts des demografischen Wandels steigt die Zahl pflegebedürftiger Menschen stetig, während zehntausende Fachkräfte fehlen. Transportroboter, Hebehilfen oder diskrete Sturzsensoren reduzieren schwere körperliche Belastungen und schaffen dringend benötigte Zeitreserven im hektischen Schichtalltag.

Dennoch reicht Technik allein nicht aus, weshalb weitere Reformen unverzichtbar sind. Pflegeeinrichtungen sollten vor allem verlässliche Dienstpläne garantieren, überflüssige Bürokratie abbauen sowie feste Reservegruppen für plötzliche Krankheitsausfälle finanzieren. Zudem erleichtern bezahlbare Personalwohnungen und bezahlte Fortbildungen den Berufseinstieg erheblich.

Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie die Arbeitszufriedenheit nachhaltig steigern und erfahrene Pflegekräfte im Beruf halten. Wenn Teams ohne ständige Überlastung arbeiten, profitieren letztlich die Bewohnerinnen und Bewohner durch eine ruhige, würdevolle Betreuung. Zusammenfassend sollten moderne Technik und bessere Arbeitsbedingungen unbedingt Hand in Hand gehen.`,
          marks: [
            ['halte ich einen gezielten, verantwortungsvollen Einsatz für sinnvoll', 'answer'],
            ['Angesichts des demografischen Wandels steigt die Zahl pflegebedürftiger Menschen stetig, während zehntausende Fachkräfte fehlen', 'answer'],
            ['Transportroboter, Hebehilfen oder diskrete Sturzsensoren reduzieren schwere körperliche Belastungen', 'clue'],
            ['verlässliche Dienstpläne garantieren, überflüssige Bürokratie abbauen sowie feste Reservegruppen für plötzliche Krankheitsausfälle finanzieren', 'answer'],
            ['Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie die Arbeitszufriedenheit nachhaltig steigern', 'answer'],
            ['Zusammenfassend sollten moderne Technik und bessere Arbeitsbedingungen unbedingt Hand in Hand gehen', 'clue'],
          ],
          why: {
            en: '170 words. Gives each of the 4 bullets its own focused paragraph, weaves smooth B2 transitions (“Angesichts …”, “Dennoch … weshalb”, “Der entscheidende Vorteil …”, “Zusammenfassend”) with precise topic vocabulary (“demografischer Wandel”, “würdevolle Betreuung”, “Zeitreserven”), and balances pros with clear human boundaries.',
            ne: '१७० शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Angesichts …”, “Dennoch … weshalb”, “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले तर्कलाई प्रभावकारी बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde Roboter in der Altenpflege nicht so gut, weil alte Menschen echte Personen brauchen und keine kalten Maschinen. Ein bisschen Technik für schwere Sachen ist aber manchmal okay.

Viele Heime denken an Roboter, weil es heute nicht genug Pfleger gibt und die Arbeit sehr schwer für den Rücken ist.

Man kann auch andere Sachen besser machen. Zum Beispiel sollten Pfleger mehr Geld bekommen und weniger Stunden pro Woche arbeiten. Das ist sehr gut, weil dann mehr junge Leute diesen Beruf lernen wollen und die alten Menschen glücklicher sind.`,
          marks: [
            ['Ich finde Roboter in der Altenpflege nicht so gut', 'trap'],
            ['weil es heute nicht genug Pfleger gibt und die Arbeit sehr schwer für den Rücken ist', 'clue'],
            ['Man kann auch andere Sachen besser machen', 'trap'],
            ['Das ist sehr gut, weil dann mehr junge Leute diesen Beruf lernen wollen', 'trap'],
          ],
          why: {
            en: 'Only 89 words (well below the 150-word B2 target), repeats basic words (“gut”, “sehr”, “Sachen”, “Leute”), treats bullets 3 and 4 superficially without concrete workplace solutions, and relies almost exclusively on repetitive “weil”-clauses.',
            ne: 'जम्मा ८९ शब्द मात्र छ (१५० शब्दको B2 लक्ष्यभन्दा निकै कम), “gut / Sachen / Leute” दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य संरचना साधारण “weil” मै अड्किएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 balanced blocks', ne: '१. ४ सन्तुलित अनुच्छेद बनाउनुहोस्' },
            en: 'Spend 4 minutes outlining ~40–45 words per bullet so you comfortably reach 165–185 words with all four points complete.',
            ne: 'सुरुका ४ मिनेटमा प्रत्येक बुँदाका लागि ~४०–४५ शब्दको खाका बनाउनुहोस् ताकि चारै बुँदा समेटेर १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Use B2 discourse links', ne: '२. B2 संयोजक प्रयोग गर्नुहोस्' },
            en: 'Swap repetitive “und / aber / weil” sentences for “Angesichts …”, “Einerseits … andererseits”, “Dennoch”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Angesichts …”, “Einerseits … andererseits”, “Dennoch” र “Zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Final 5-minute check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Count your words (>150), check verb-final placement in every “dass / weil / während” clause, and verify noun capitalization.',
            ne: 'शब्द संख्या (>१५०), सहायक वाक्यमा अन्तिम क्रिया र नामको ठूलो अक्षर राम्ररी जाँच्नुहोस्।',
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
          'Sie arbeiten in Vollzeit bei der Firma „Nordwind Medizintechnik GmbH“. Vor wenigen Tagen hatte Ihre Mutter einen schweren Sturz mit kompliziertem Oberschenkelbruch und benötigt nach der Entlassung aus dem Krankenhaus vorübergehend Unterstützung im Alltag, bis ein ambulanter Pflegedienst die Betreuung zuverlässig übernimmt. Schreiben Sie eine formelle E-Mail an Frau Sabine Bergmann in der Personalabteilung und bitten Sie um eine zeitlich begrenzte Reduzierung Ihrer Arbeitszeit. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis sowie um ein kurzes persönliches Gespräch zur Abstimmung.',
            en: 'Politely ask for understanding and a brief personal meeting to finalize details. (Scrambled — place this 4th before signing off!)',
            ne: 'शिष्टतापूर्वक समझदारी र विवरण मिलाउन छोटो भेटको समय माग्नुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für die vorübergehende Arbeitszeitreduzierung und die Übergabe laufender Aufgaben.',
            en: 'Propose a concrete plan for reduced hours and handing over ongoing tasks. (Place this 3rd after giving the reason!)',
            ne: 'अस्थायी रूपमा कामको घण्टा घटाउने र चलिरहेका काम हस्तान्तरण गर्ने ठोस प्रस्ताव लेख्नुहोस्। (कारणपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (Wunsch nach vorübergehender Teilzeit).',
            en: 'State the reason you are writing (request for temporary part-time hours). (Place this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य विषय (अस्थायी पार्ट-टाइमको अनुरोध) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie den familiären Grund für Ihre Anfrage.',
            en: 'Explain the family reason behind your request. (Place this 2nd right after the occasion!)',
            ne: 'यो अनुरोध गर्नुपरेको पारिवारिक कारण स्पष्ट लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed with realistic workplace details (exact hours, duration, handover). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, कारण, ठोस कार्ययोजना, समझदारी) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logical formal email sequence (Betreff → Anrede → Anlass → Grund → konkreter Vorschlag → Verständnis & Gespräch → Grußformel) using diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने र शिष्ट Konjunktiv II प्रयोग गर्ने।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean sentence word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, अल्पविरामपछि सानो अक्षर र शुद्ध वाक्य क्रम।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal HR email phrasing (“vorübergehende Arbeitszeitreduzierung”, “ambulante Pflege”, “reibungslose Übergabe”, “für ein persönliches Gespräch zur Verfügung stehen”).',
            ne: 'औपचारिक HR शब्दावली (“Arbeitszeitreduzierung”, “ambulante Pflege”, “reibungslose Übergabe”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um vorübergehende Reduzierung der Arbeitszeit aus familiären Gründen

Sehr geehrte Frau Bergmann,

ich wende mich heute mit der Bitte an Sie, meine wöchentliche Arbeitszeit ab dem kommenden Monat vorübergehend für drei Monate reduzieren zu dürfen.

Der Grund dafür ist ein schwerer Sturz meiner Mutter: Aufgrund eines Oberschenkelbruchs ist sie nach ihrer Krankenhausentlassung vorerst auf tägliche Unterstützung zu Hause angewiesen, bis ein ambulanter Pflegedienst die Betreuung vollständig übernimmt.

Daher würde ich Ihnen vorschlagen, meine Arbeitszeit in diesem Zeitraum von vierzig auf vierundzwanzig Stunden zu verringern und jeweils vormittags verlässlich erreichbar zu sein. Für eine reibungslose Übergabe der laufenden Kundenberichte habe ich bereits mit Herrn Wagner gesprochen, der mich nachmittags vertreten könnte.

Für Ihre Unterstützung danke ich Ihnen herzlich und bitte um Ihr Verständnis sowie um einen kurzen Gesprächstermin.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um vorübergehende Reduzierung der Arbeitszeit aus familiären Gründen', 'clue'],
            ['meine wöchentliche Arbeitszeit ab dem kommenden Monat vorübergehend für drei Monate reduzieren zu dürfen', 'answer'],
            ['Der Grund dafür ist ein schwerer Sturz meiner Mutter', 'answer'],
            ['Daher würde ich Ihnen vorschlagen, meine Arbeitszeit in diesem Zeitraum von vierzig auf vierundzwanzig Stunden zu verringern', 'answer'],
            ['Für eine reibungslose Übergabe der laufenden Kundenberichte habe ich bereits mit Herrn Wagner gesprochen', 'clue'],
            ['bitte um Ihr Verständnis sowie um einen kurzen Gesprächstermin', 'answer'],
          ],
          why: {
            en: '134 words. Unscrambles all 4 cards into seamless HR order (Card 3 → Card 4 → Card 2 → Card 1), opens with a crisp Betreff and formal greeting, proposes exact hours (40 → 24h for 3 months) plus colleague handover using polite Konjunktiv II, and closes warmly and professionally.',
            ne: '१३४ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र सम्बोधन छ, ४० बाट २४ घण्टा र सहकर्मीलाई काम हस्तान्तरण गर्ने ठोस योजना शिष्ट Konjunktiv II मा लेखिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Bergmann,

bitte haben Sie Verständnis und geben Sie mir bald einen Termin. Ich möchte weniger arbeiten, vielleicht nur halbtags. Ich schreibe Ihnen wegen Teilzeit ab nächsten Monat. Meine Mutter ist gefallen und hat sich das Bein gebrochen, deshalb muss ich ihr helfen. Deshalb müssen Sie mir bitte weniger Stunden geben, die Kollegen können meine Arbeit machen.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Bergmann', 'trap'],
            ['bitte haben Sie Verständnis und geben Sie mir bald einen Termin', 'trap'],
            ['vielleicht nur halbtags', 'trap'],
            ['Ich schreibe Ihnen wegen Teilzeit', 'clue'],
            ['Deshalb müssen Sie mir bitte weniger Stunden geben', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 61 words. Follows the scrambled card order blindly (asking for understanding before mentioning the request), uses overly casual “Hallo / Liebe Grüße” with HR, sounds demanding (“müssen Sie mir …”), and leaves hours, duration, and task handover vague.',
            ne: 'जम्मा ६१ शब्द। छरिएकै क्रममा लेख्दा के अनुरोध हो नबताउँदै समझदारी मागिएको छ, HR लाई अनौपचारिक “Hallo / Liebe Grüße” चलाइएको छ, “müssen Sie mir” आदेशात्मक सुनिन्छ, र समय अनि काम हस्तान्तरण अस्पष्ट छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble cards first', ne: '१. पहिले कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 note cards before writing: 1 Occasion → 2 Family reason → 3 Concrete schedule & handover → 4 Understanding & meeting.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम लेख्नुहोस्: १ विषय → २ पारिवारिक कारण → ३ ठोस समय र हस्तान्तरण → ४ समझदारी र भेट।',
          },
          {
            label: { en: '2. Keep HR register crisp', ne: '२. औपचारिक HR शैली जोगाउनुहोस्' },
            en: 'Include “Betreff:”, “Sehr geehrte Frau …,”, lowercase first word after the comma, polite “würde ich Ihnen vorschlagen”, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,”, अल्पविरामपछि सानो अक्षर, शिष्ट Konjunktiv II र “Mit freundlichen Grüßen” + पूरा नाम अनिवार्य राख्नुहोस्।',
          },
          {
            label: { en: '3. Show team responsibility', ne: '३. टिमप्रतिको जिम्मेवारी देखाउनुहोस्' },
            en: 'HR expects exact numbers (e.g., 40 → 24 hours for 3 months) and a concrete coverage plan so your absence feels well-organized.',
            ne: 'अस्पष्ट “weniger arbeiten” नलेखेर ठोस घण्टा, अवधि र सहकर्मीलाई काम बुझाउने योजना उल्लेख गर्नुहोस्।',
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
        promptTitle: 'Thema: Würdevolles Leben im hohen Alter – ambulante Pflege zu Hause, Senioren-WG, Mehrgenerationenhaus oder Pflegeheim?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Wohn- und Pflegeformen für ein würdevolles Leben im Alter.',
            cue: 'ambulante Pflege zu Hause · Senioren-WG · Mehrgenerationenhaus · Pflegeheim',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Wohnformen ausführlicher (Alltag, Organisation, gemeinschaftliche Unterstützung und Kosten).',
            cue: 'Fokus: zum Beispiel das Mehrgenerationenhaus',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (weniger Einsamkeit, Autonomie) … andererseits (Konfliktpotenzial, Grenzen bei schwerer Pflege)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen klar strukturierten Vortrag! Entstehen in einem Mehrgenerationenhaus nicht ständig Konflikte, wenn junge Familien spielende Kinder haben und ältere Bewohner ihre Ruhe suchen?',
            en: 'Thanks for your clearly structured talk! Don’t constant conflicts arise in a multigenerational house when young families have noisy kids and older residents want peace and quiet?',
            ne: 'स्पष्ट प्रस्तुतिको लागि धन्यवाद! बहुपुस्ता घरमा साना बच्चाहरूको हल्ला र वृद्धवृद्धाको शान्तिको चाहनाबीच सधैँ विवाद हुँदैन र?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Hoffmann)',
            gender: 'female',
            de: 'Wie wird die Begleitung älterer Menschen traditionell in Ihrem Heimatland organisiert, und verändert sich dieses Modell derzeit?',
            en: 'How is caring for older people traditionally organized in your home country, and is that model changing today?',
            ne: 'तपाईंको देशमा वृद्धवृद्धाको हेरचाह परम्परागत रूपमा कसरी गरिन्छ, र अहिले त्यसमा कस्तो परिवर्तन आइरहेको छ?',
          },
          {
            speaker: 'Prüfer (Herr Krause)',
            gender: 'male',
            de: 'Sollte der Staat Ihrer Meinung nach eher den barrierefreien Umbau privater Wohnungen fördern oder gezielt mehr Plätze in stationären Pflegeheimen schaffen?',
            en: 'In your opinion, should the state subsidize accessible renovations of private apartments more strongly or focus on creating more nursing-home spots?',
            ne: 'तपाईंको विचारमा सरकारले निजी घरलाई वृद्धमैत्री बनाउन अनुदान दिनुपर्छ कि वृद्धाश्रममा थप सिट बढाउन प्राथमिकता दिनुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute der Frage nachgehen, wie ein würdevolles Leben im hohen Alter gelingen kann. Da die Menschen heute deutlich länger leben als früher, gibt es glücklicherweise ganz unterschiedliche Wohn- und Betreuungsformen: Viele Seniorinnen bleiben mithilfe eines ambulanten Pflegedienstes in ihrer vertrauten Wohnung, andere ziehen in eine selbstorganisierte Senioren-Wohngemeinschaft, in ein modernes Mehrgenerationenhaus oder bei hohem Pflegebedarf in ein stationäres Pflegeheim.',
            marks: [
              ['In meinem Vortrag möchte ich heute der Frage nachgehen', 'clue'],
              ['mithilfe eines ambulanten Pflegedienstes in ihrer vertrauten Wohnung, andere ziehen in eine selbstorganisierte Senioren-Wohngemeinschaft, in ein modernes Mehrgenerationenhaus oder bei hohem Pflegebedarf in ein stationäres Pflegeheim', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich das Mehrgenerationenhaus, weil es einen besonders spannenden Mittelweg bietet. In solchen Projekten hat jede Familie und jede ältere Person eine eigene abgeschlossene Wohnung, teilt sich aber einen Innenhof oder einen großen Gemeinschaftsraum. Im Alltag entsteht ein natürlicher Austausch: Ältere Bewohner hüten gelegentlich nachmittags die Nachbarskinder, während Jüngere schwere Einkäufe hochtragen oder bei Computerfragen helfen.',
            marks: [
              ['Genauer vorstellen möchte ich das Mehrgenerationenhaus', 'clue'],
              ['jede Familie und jede ältere Person eine eigene abgeschlossene Wohnung, teilt sich aber einen Innenhof oder einen großen Gemeinschaftsraum', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Wohnform. Ein enormer Vorteil liegt darin, dass ältere Menschen aktiv gegen Einsamkeit geschützt bleiben, sich gebraucht fühlen und lange selbstbestimmt leben können. Auf der anderen Seite verlangt das Modell viel gegenseitige Toleranz und stößt an klare Grenzen, sobald jemand rund um die Uhr medizinische Pflege oder intensive Demenzbetreuung braucht; außerdem gibt es in vielen Städten bislang viel zu wenige solcher Häuser. Zusammenfassend gibt es nicht die eine perfekte Lösung für alle, sondern es braucht vielfältige Angebote für jede Lebensphase. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Wohnform', 'clue'],
              ['dass ältere Menschen aktiv gegen Einsamkeit geschützt bleiben, sich gebraucht fühlen und lange selbstbestimmt leben können', 'answer'],
              ['stößt an klare Grenzen, sobald jemand rund um die Uhr medizinische Pflege oder intensive Demenzbetreuung braucht', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen klar strukturierten Vortrag! Entstehen in einem Mehrgenerationenhaus nicht ständig Konflikte, wenn junge Familien spielende Kinder haben und ältere Bewohner ihre Ruhe suchen?',
            marks: [
              ['Entstehen in einem Mehrgenerationenhaus nicht ständig Konflikte', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein sehr berechtigter Einwand, Lukas. Tatsächlich funktioniert so ein Haus nur, wenn die Rückzugsräume gut schallisoliert sind und man schon beim Einzug gemeinsam klare Ruhezeiten vereinbart. Viele erfolgreiche Projekte halten außerdem einmal im Monat ein kurzes Haustreffen ab, damit kleine Reibereien sofort offen und freundlich geklärt werden, bevor echter Streit entsteht.',
            marks: [
              ['Das ist ein sehr berechtigter Einwand', 'clue'],
              ['gut schallisoliert sind und man schon beim Einzug gemeinsam klare Ruhezeiten vereinbart', 'answer'],
              ['einmal im Monat ein kurzes Haustreffen', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Dr. Hoffmann)',
            gender: 'female',
            de: 'Wie wird die Begleitung älterer Menschen traditionell in Ihrem Heimatland organisiert, und verändert sich dieses Modell derzeit?',
            marks: [
              ['traditionell in Ihrem Heimatland organisiert', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In Nepal leben Großeltern traditionell fest im Haushalt ihrer Kinder, und familiärer Zusammenhalt genießt einen sehr hohen Stellenwert. Gleichzeitig erleben wir heute einen deutlichen Wandel: Weil viele junge Erwachsene zum Studieren oder Arbeiten ins Ausland ziehen, bleiben immer mehr ältere Eltern in Kathmandu oder auf dem Land allein zurück. Deshalb entstehen dort neuerdings erste Tageszentren und professionelle ambulante Besuchsdienste, die den Familien ergänzend unter die Arme greifen.',
            marks: [
              ['In Nepal leben Großeltern traditionell fest im Haushalt ihrer Kinder', 'answer'],
              ['Weil viele junge Erwachsene zum Studieren oder Arbeiten ins Ausland ziehen', 'clue'],
              ['entstehen dort neuerdings erste Tageszentren und professionelle ambulante Besuchsdienste', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Use short keyword notes during your 15-minute prep instead of full scripts. Signal every section smoothly (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”), and answer both partner and examiner questions with concrete, grounded examples.',
          ne: '१५ मिनेटको तयारीमा पूरै वाक्य नलेखेर मुख्य शब्द मात्र टिप्नुहोस्। हरेक खण्ड स्पष्ट संकेत शब्दले जोड्नुहोस् र साथी अनि परीक्षक दुवैको प्रश्नमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep smartly', ne: '१. १५ मिनेट तयारी सही बाँड्नुहोस्' },
            en: 'Take 8 minutes to sketch 4 concise bullet lists for Teil 1, leaving 7 minutes to prepare your Teil 2 debate arguments.',
            ne: 'भाग १ का ४ बुँदा टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहसका लागि जोगाउनुहोस्।',
          },
          {
            label: { en: '2. Guide the listener', ne: '२. श्रोतालाई स्पष्ट डोर्‍याउनुहोस्' },
            en: 'Announce transitions aloud (“Einerseits … auf der anderen Seite … Zusammenfassend …”) so examiners can score your coherence easily.',
            ne: '“Einerseits … auf der anderen Seite … Zusammenfassend …” जस्ता शब्दले हरेक खण्ड छुट्याएर बोल्नुहोस्।',
          },
          {
            label: { en: '3. Answer Q&A in depth', ne: '३. प्रश्नोत्तर विस्तारमा दिनुहोस्' },
            en: 'Acknowledge each question naturally (“Das ist ein sehr berechtigter Einwand …”) and deliver 2–3 clear sentences with a concrete example.',
            ne: 'प्रश्नको सहज स्वागत गरेर (“Das ist ein sehr berechtigter Einwand …”) ठोस उदाहरणसहित २–३ वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte das gesetzliche Renteneintrittsalter flexibel an die steigende Lebenserwartung angepasst werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob das Rentenalter flexibel an die Lebenserwartung gekoppelt werden sollte.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer automatischen Anhebung kritisch gegenüber …',
          },
          {
            head: '2. Demografie & Rentenkasse (Pro)',
            prompt: 'Steigende Lebenserwartung · weniger Beitragszahler pro Rentner · viele gesunde Ältere möchten länger aktiv bleiben.',
            cue: 'Finanzierbarkeit & individuelle Wahlfreiheit',
          },
          {
            head: '3. Gesundheit & Arbeitsmarkt (Kontra)',
            prompt: 'Körperlich schwere Berufe (Pflege, Bau) · Risiko versteckter Rentenkürzungen · fehlende Weiterbildung für Beschäftigte über sechzig.',
            cue: 'Belastungsgrenzen & Altersdiskriminierung',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine faire Lösung.',
            cue: 'Wie wäre folgender Kompromiss …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Aber schau dir doch mal eine Pflegekraft oder einen Dachdecker mit siebenundsechzig Jahren an! Wer vierzig Jahre schwer geschuftet hat, schafft es gesundheitlich einfach nicht bis siebzig.',
            en: 'Just look at a nurse or roofer at age 67! Anyone who has done heavy physical work for forty years simply cannot keep going until 70.',
            ne: 'तर ६७ वर्षको नर्स वा निर्माण मजदुरलाई हेर न! ४० वर्ष भारी श्रम गरेको मान्छेले स्वास्थ्यका कारण ७० वर्षसम्म काम गर्न सक्दैन।',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Und selbst wenn jemand länger arbeiten will: Viele Firmen stellen doch niemanden über sechzig mehr ein oder sparen sich ab fünfundfünfzig jede Weiterbildung!',
            en: 'And even if someone wants to work longer, many companies stop hiring anyone over 60 and cut all training after 55!',
            ne: 'मान्छे आफैँ लामो समय काम गर्न चाहे पनि धेरै कम्पनीले ६० कटेकालाई जागिर दिँदैनन् र ५५ पछि तालिम पनि रोक्छन् नि!',
          },
          {
            speaker: 'Prüfer (Herr Krause)',
            gender: 'male',
            de: 'Wie sollen denn künftig immer weniger junge Beitragszahler eine deutlich längere Rentenbezugsdauer finanzieren, wenn das Renteneintrittsalter gar nicht angepasst wird?',
            en: 'How are fewer and fewer young taxpayers supposed to finance a much longer retirement period if the retirement age is never adjusted?',
            ne: 'अवकाशको उमेर पटक्कै नबढाउने हो भने घट्दै गएका युवा करदाताले यति लामो पेन्सन अवधि कसरी धान्न सक्छन् त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich befürworte grundsätzlich eine flexible Anpassung des Renteneintrittsalters, solange sie nicht starr für alle erzwungen wird. Da die Menschen heute im Durchschnitt zwanzig Jahre und länger Rente beziehen und immer weniger junge Erwerbstätige nachrücken, gerät unsere Rentenkasse sonst massiv unter Druck. Gleichzeitig sind viele Menschen mit siebenundsechzig noch topfit und möchten ihr Erfahrungswissen gern weiter einbringen.',
            marks: [
              ['Ich befürworte grundsätzlich eine flexible Anpassung des Renteneintrittsalters, solange sie nicht starr für alle erzwungen wird', 'answer'],
              ['gerät unsere Rentenkasse sonst massiv unter Druck', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Die finanziellen Sorgen der Rentenkasse sehe ich natürlich auch, aber bei einer Kopplung an die Lebenserwartung bin ich sehr skeptisch. Schau dir doch mal eine Altenpflegerin oder einen Dachdecker nach vierzig Jahren Schichtarbeit an: Für körperlich hart arbeitende Menschen wird eine Anhebung schlicht zu einer versteckten Rentenkürzung, weil sie aus gesundheitlichen Gründen früher aufhören müssen.',
            marks: [
              ['Die finanziellen Sorgen der Rentenkasse sehe ich natürlich auch, aber', 'clue'],
              ['zu einer versteckten Rentenkürzung', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen absolut berechtigten Punkt an – niemand sollte mit kaputtem Rücken bis siebzig auf einer Baustelle oder Station stehen müssen. Genau deshalb halte ich nichts von einer starren Zahl, sondern von einer Orientierung an den Beitragsjahren und der beruflichen Belastung. Wer vierzig Jahre körperlich schwer gearbeitet hat, sollte abschlagsfrei früher gehen dürfen, während gesunde Bürokräfte freiwillig länger bleiben können.',
            marks: [
              ['Da sprichst du einen absolut berechtigten Punkt an', 'clue'],
              ['Orientierung an den Beitragsjahren und der beruflichen Belastung', 'answer'],
              ['abschlagsfrei früher gehen dürfen, während gesunde Bürokräfte freiwillig länger bleiben können', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Nach Berufen zu unterscheiden klingt schon deutlich fairer. Trotzdem bleibt ein großes Problem auf dem Arbeitsmarkt: Selbst wenn ältere Beschäftigte gern bis achtundsechzig in Teilzeit weiterarbeiten möchten, geben viele Unternehmen Mitarbeitenden ab fünfundfünfzig kaum noch Fortbildungen und drängen sie eher frühzeitig aus dem Betrieb.',
            marks: [
              ['Nach Berufen zu unterscheiden klingt schon deutlich fairer', 'clue'],
              ['geben viele Unternehmen Mitarbeitenden ab fünfundfünfzig kaum noch Fortbildungen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da gebe ich dir völlig recht – Gesetze allein helfen nichts, wenn die Betriebe nicht mitziehen. Wie wäre folgender Kompromiss: Wir führen einen flexiblen Rentenkorridor zwischen dreiundsechzig und siebzig Jahren ein. Beschäftigte in besonders belastenden Berufen können nach vierzig Beitragsjahren ohne Abzüge aussteigen, wer freiwillig in Teilzeit länger arbeitet, erhält spürbare steuerliche Anreize, und Unternehmen werden gleichzeitig verpflichtet, ab dem fünfzigsten Lebensjahr gezielte Weiterbildung und Gesundheitsprogramme anzubieten.',
            marks: [
              ['Da gebe ich dir völlig recht', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['einen flexiblen Rentenkorridor zwischen dreiundsechzig und siebzig Jahren', 'answer'],
              ['spürbare steuerliche Anreize, und Unternehmen werden gleichzeitig verpflichtet, ab dem fünfzigsten Lebensjahr gezielte Weiterbildung und Gesundheitsprogramme anzubieten', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Mit diesem Mittelweg bin ich vollkommen einverstanden! So schützen wir körperlich stark belastete Berufsgruppen vor Altersarmut, entlasten die Rentenkasse durch freiwillige Teilzeitmodelle und nehmen endlich auch die Arbeitgeber in die Pflicht. Das halten wir gern als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Mittelweg bin ich vollkommen einverstanden', 'clue'],
              ['Das halten wir gern als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction marks come from directly echoing your partner’s objection (“Da sprichst du einen absolut berechtigten Punkt an …”, “Da gebe ich dir völlig recht …”) before refining your stance and building a fair middle ground together.',
          ne: 'साथीको आपत्तिलाई सीधै स्वीकार गरेर (“Da sprichst du einen absolut berechtigten Punkt an …”) तर्क अघि बढाए र अन्त्यमा व्यावहारिक बीचको बाटो निकाले B2 Interaction मा पूरा अंक मिल्छ।',
        },
        protocol: [
          {
            label: { en: '1. Prepare both sides', ne: '१. दुवै पक्षको तर्क तयार राख्नुहोस्' },
            en: 'Write down 2 solid arguments for your side, 2 objections your partner is likely to raise, and 1 workable compromise during prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. Keep turns interactive', ne: '२. पालोमा सक्रिय संवाद गर्नुहोस्' },
            en: 'Aim for 30–40 seconds per turn: acknowledge your partner’s point first, then counter or build on it smoothly.',
            ne: 'हरेक पालो ३०–४० सेकेन्ड बोल्नुहोस्: पहिले साथीको कुरा बुझेको जनाएर अनि आफ्नो तर्क जोड्नुहोस्।',
          },
          {
            label: { en: '3. Land a shared deal', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, open the compromise with “Wie wäre folgender Kompromiss …” so you finish as a team.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” बाट सुरु गरेर दुवैजना स्पष्ट सहमतिमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_11
