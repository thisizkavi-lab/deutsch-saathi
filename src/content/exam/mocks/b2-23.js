// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 23
// Theme: Wissenschaft, Forschung & Ethik (Open-Access-Forschung, Citizen Science / Bürgerforschung, Moderne Pflanzenzüchtung, Wissenschaftspodcasts, Labor-Sicherheitsordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_23 = {
  id: 'b2-23',
  level: 'b2',
  title: 'Übungssatz 23 · Wissenschaft, Forschung & Ethik',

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
            prompt: 'Das Forschungsdaten-Archiv der Hochschule steht nur fest angestellten Professoren offen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wann bietet das Daten-Team eine offene Sprechstunde für Studierende an?',
            options: [
              { key: 'a', label: 'a', text: 'Jeden Montagvormittag vor den Vorlesungen.' },
              { key: 'b', label: 'b', text: 'Nur am Ende der Semesterferien nach Voranmeldung.' },
              { key: 'c', label: 'c', text: 'Immer donnerstags am frühen Nachmittag.' },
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
                speaker: 'Stefan',
                gender: 'male',
                de: 'Hast du das neue Rundschreiben der Institutsleitung gesehen, Miriam? Ab nächstem Jahr sollen möglichst alle unsere Fachartikel frei zugänglich als Open Access erscheinen.',
                marks: [
                  ['möglichst alle unsere Fachartikel frei zugänglich als Open Access erscheinen', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ja, ich habe die Nachricht vorhin im Labor gelesen. Dass endlich alle Menschen weltweit unsere Ergebnisse ohne Bezahlschranke lesen können, finde ich grundsätzlich großartig. Allerdings sehe ich für kleinere Arbeitsgruppen ein echtes Problem: Viele bekannte Verlage verlangen inzwischen über dreitausend Euro Gebühr pro Artikel, und dieses Geld fehlt uns dann direkt bei den Laborverbrauchsmaterialien.',
                marks: [
                  ['finde ich grundsätzlich großartig', 'trap'],
                  ['Allerdings sehe ich für kleinere Arbeitsgruppen ein echtes Problem: Viele bekannte Verlage verlangen inzwischen über dreitausend Euro Gebühr pro Artikel', 'answer'],
                  ['fehlt uns dann direkt bei den Laborverbrauchsmaterialien', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Das stimmt leider. Mich ärgert am heutigen System aber noch ein anderer Punkt viel stärker. Dass die fachliche Prüfung eines Manuskripts manchmal mehrere Monate dauert, nehme ich in Kauf, und auf Englisch zu schreiben ist in unserem Fach ohnehin Alltag. Wirklich frustrierend finde ich dagegen, dass Berufungskommissionen junge Forschende noch immer fast nur am berühmten Namen teurer Traditionszeitschriften messen statt an der eigentlichen Qualität einer Studie.',
                marks: [
                  ['manchmal mehrere Monate dauert, nehme ich in Kauf', 'trap'],
                  ['auf Englisch zu schreiben ist in unserem Fach ohnehin Alltag', 'trap'],
                  ['dass Berufungskommissionen junge Forschende noch immer fast nur am berühmten Namen teurer Traditionszeitschriften messen statt an der eigentlichen Qualität einer Studie', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam hält die geplante Open-Access-Umstellung für kleine Forschungsgruppen für finanziell unproblematisch.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Lob-dann-Einwand-Falle',
                  en: 'Praise-then-objection trap',
                  ne: 'सुरुमा तारिफ गरेर आपत्ति जनाउने जाल',
                },
                evidence: 'Allerdings sehe ich für kleinere Arbeitsgruppen ein echtes Problem: Viele bekannte Verlage verlangen inzwischen über dreitausend Euro Gebühr pro Artikel',
                explain: {
                  en: 'Miriam likes free reading in principle, but right after “Allerdings” she warns that publication fees over €3,000 drain lab budgets of small groups.',
                  ne: 'Miriam लाई सबैले नि:शुल्क पढ्न पाउने कुरा त मन पर्छ, तर “Allerdings” पछि ३,००० युरोभन्दा बढी शुल्कले साना समूहको ल्याब बजेटमै असर पार्छ भन्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was kritisiert Stefan am aktuellen wissenschaftlichen Publikationssystem am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die mehrmonatige Wartezeit während der fachlichen Prüfung.' },
                  { key: 'b', label: 'b', text: 'Die einseitige Bewertung nach dem Prestige teurer Fachzeitschriften.' },
                  { key: 'c', label: 'c', text: 'Die Pflicht, Forschungsergebnisse auf Englisch zu verfassen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Akzeptierte-Punkte-Falle',
                  en: 'Accepted-factors trap',
                  ne: 'स्वीकार गरिएका कुराको जाल',
                },
                evidence: 'Wirklich frustrierend finde ich dagegen, dass Berufungskommissionen junge Forschende noch immer fast nur am berühmten Namen teurer Traditionszeitschriften messen statt an der eigentlichen Qualität einer Studie.',
                explain: {
                  en: 'Stefan accepts slow review times and writing in English. His main complaint is that hiring panels judge researchers by journal prestige instead of study quality.',
                  ne: 'Stefan ले लामो परीक्षण समय र अङ्ग्रेजीमा लेख्ने कुरालाई सामान्य मान्छन्; उनको मुख्य गुनासो गुणस्तरभन्दा महँगो जर्नलको नाम हेरेर मूल्यांकन गरिने चलनप्रति हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Kaya',
                gender: 'male',
                de: 'Guten Tag, ich rufe wegen Ihres Bürgerforschungsprojekts zum Stadtklima an. Ich würde gerne Messwerte auf meinem Balkon erfassen, bin aber unsicher, ob ich mir die teure Wetterstation vorher selbst anschaffen muss.',
                marks: [
                  ['ob ich mir die teure Wetterstation vorher selbst anschaffen muss', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Lindholm',
                gender: 'female',
                de: 'Da kann ich Sie sofort beruhigen, Herr Kaya. Niemand muss eigene Technik kaufen: Wir verleihen unseren kompakten Klimasensor für die gesamte Laufzeit von sechs Monaten völlig kostenlos. Lediglich bei der Abholung hinterlegen Sie ein Pfand von dreißig Euro, das Sie nach der Rückgabe vollständig zurückbekommen.',
                marks: [
                  ['Wir verleihen unseren kompakten Klimasensor für die gesamte Laufzeit von sechs Monaten völlig kostenlos', 'answer'],
                  ['hinterlegen Sie ein Pfand von dreißig Euro, das Sie nach der Rückgabe vollständig zurückbekommen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kaya',
                gender: 'male',
                de: 'Das klingt wirklich fair! Und wie gelangen meine gesammelten Temperatur- und Luftfeuchtigkeitswerte zu Ihrem Institut? Schicke ich Ihnen monatlich eine ausgefüllte Tabelle per Post oder rufe ich wöchentlich Ihre Telefonhotline an?',
                marks: [
                  ['monatlich eine ausgefüllte Tabelle per Post', 'trap'],
                  ['wöchentlich Ihre Telefonhotline an', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Lindholm',
                gender: 'female',
                de: 'Papierlisten nutzen wir nicht mehr, weil beim Abtippen zu viele Übertragungsfehler passieren, und unsere Hotline ist ausschließlich für technische Störungen am Gerät gedacht. Stattdessen laden Sie die Daten jeden Sonntagabend in zwei Minuten über unser offenes Webportal hoch – wie das genau funktioniert, zeigen wir Ihnen nächste Woche beim kurzen Einführungsabend.',
                marks: [
                  ['Papierlisten nutzen wir nicht mehr', 'trap'],
                  ['unsere Hotline ist ausschließlich für technische Störungen am Gerät gedacht', 'trap'],
                  ['laden Sie die Daten jeden Sonntagabend in zwei Minuten über unser offenes Webportal hoch', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Freiwillige des Stadtklima-Projekts erhalten den benötigten Sensor für ein halbes Jahr kostenlos leihweise.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Pfand-vs.-Kaufpreis-Falle',
                  en: 'Deposit-vs.-fee trap',
                  ne: 'धरौटी र शुल्क छुट्याउने जाल',
                },
                evidence: 'Wir verleihen unseren kompakten Klimasensor für die gesamte Laufzeit von sechs Monaten völlig kostenlos.',
                explain: {
                  en: 'Volunteers do not buy the sensor; the institute lends it free for six months (the €30 is only a refundable deposit).',
                  ne: 'स्वयंसेवकले सेन्सर किन्नुपर्दैन; संस्थाले ६ महिनाका लागि पूरै नि:शुल्क चलाउन दिन्छ (३० युरो पछि फिर्ता पाइने धरौटी मात्र हो)।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Auf welchem Weg sollen die Teilnehmenden ihre Messdaten ans Institut weitergeben?',
                options: [
                  { key: 'a', label: 'a', text: 'Per monatlicher Papierliste auf dem Postweg.' },
                  { key: 'b', label: 'b', text: 'Durch einen wöchentlichen Anruf bei der Projekthotline.' },
                  { key: 'c', label: 'c', text: 'Durch wöchentliches Hochladen über das Webportal des Instituts.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Wege-Falle',
                  en: 'Ruled-out channels trap',
                  ne: 'अस्वीकार गरिएका माध्यमको जाल',
                },
                evidence: 'Stattdessen laden Sie die Daten jeden Sonntagabend in zwei Minuten über unser offenes Webportal hoch',
                explain: {
                  en: 'Paper lists are no longer used and the hotline is only for device faults. Volunteers upload their readings every Sunday evening via the open web portal.',
                  ne: 'कागजी सूची हटाइसकियो र हटलाइन केवल मेसिन बिग्रिँदाको लागि हो। सहभागीले हरेक आइतबार बेलुका वेब पोर्टलबाट डाटा अपलोड गर्नुपर्छ।',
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
                de: 'In Göttingen war der große Theatersaal gestern Abend bis auf den letzten Platz ausverkauft – nicht für ein Konzert, sondern für den städtischen Science Slam. Unser Reporter Timo Albrecht war vor Ort.',
                marks: [
                  ['für den städtischen Science Slam', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als die Reihe vor fünf Jahren in einer kleinen Kneipe startete, wagten sich tatsächlich fast nur Doktoranden aus der Physik auf die Bühne. Inzwischen jedoch hat sich das Bild komplett gewandelt: Gestern Abend wetteiferten eine Molekularbiologin, ein Sprachforscher, eine Medizinethikerin und eine Stadtplanerin um den Applaus des Publikums. Niemand musste dabei fachliche Genauigkeit für flache Witze opfern.',
                marks: [
                  ['wagten sich tatsächlich fast nur Doktoranden aus der Physik auf die Bühne', 'trap'],
                  ['Inzwischen jedoch hat sich das Bild komplett gewandelt: Gestern Abend wetteiferten eine Molekularbiologin, ein Sprachforscher, eine Medizinethikerin und eine Stadtplanerin', 'answer'],
                  ['Niemand musste dabei fachliche Genauigkeit für flache Witze opfern', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Am meisten überrascht hat die Veranstalterin aber etwas, das erst nach der Preisverleihung geschah: Während die Eintrittskarten ohnehin seit Jahren schnell vergriffen sind, blieb gestern fast ein Drittel der Gäste noch über eine Stunde im Foyer stehen, um an Stehtischen ganz direkt mit den Forschenden über Labormethoden und eigene Studienfragen zu diskutieren.',
                marks: [
                  ['Am meisten überrascht hat die Veranstalterin', 'clue'],
                  ['Eintrittskarten ohnehin seit Jahren schnell vergriffen sind', 'trap'],
                  ['blieb gestern fast ein Drittel der Gäste noch über eine Stunde im Foyer stehen, um an Stehtischen ganz direkt mit den Forschenden über Labormethoden und eigene Studienfragen zu diskutieren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Auf der Bühne des Göttinger Science Slams stehen bis heute beinahe ausschließlich junge Physiker.',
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
                evidence: 'Inzwischen jedoch hat sich das Bild komplett gewandelt: Gestern Abend wetteiferten eine Molekularbiologin, ein Sprachforscher, eine Medizinethikerin und eine Stadtplanerin',
                explain: {
                  en: 'Physics PhD students dominated only five years ago at the start. Now (“Inzwischen”) speakers come from biology, linguistics, medical ethics, and urban planning.',
                  ne: 'भौतिकशास्त्रका विद्यार्थी मात्र हुनु ५ वर्षअघिको कुरा थियो। अहिले (“Inzwischen”) जीवविज्ञान, भाषा, चिकित्सा नैतिकता र सहरी योजनाका विज्ञसमेत सहभागी हुन्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Organisatorin der Veranstaltung am stärksten beeindruckt?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele Besucher blieben nach dem Ende lange für direkte Gespräche mit den Vortragenden.' },
                  { key: 'b', label: 'b', text: 'Die Eintrittskarten waren in diesem Jahr erstmals restlos ausverkauft.' },
                  { key: 'c', label: 'c', text: 'Die Vortragenden verzichteten wegen des Humors auf wissenschaftliche Genauigkeit.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ohnehin-vs.-Überraschung-Falle',
                  en: 'Expected-vs.-surprise trap',
                  ne: 'सामान्य कुरा र अचम्मको कुरा छुट्याउने जाल',
                },
                evidence: 'blieb gestern fast ein Drittel der Gäste noch über eine Stunde im Foyer stehen, um an Stehtischen ganz direkt mit den Forschenden über Labormethoden und eigene Studienfragen zu diskutieren.',
                explain: {
                  en: 'Sold-out tickets were already normal for years and accuracy was not sacrificed. What surprised her was nearly a third of the audience staying over an hour afterward to talk with the researchers.',
                  ne: 'टिकट त वर्षौँदेखि छिट्टै सकिन्थ्यो र वैज्ञानिक शुद्धता पनि घटेन। कार्यक्रम सकिएपछि एक तिहाइ दर्शक एक घण्टाभन्दा बढी बसेर वैज्ञानिकसँग प्रत्यक्ष गफिएको देखेर उनी छक्क परिन्।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'David',
                gender: 'male',
                de: 'Sag mal, Lakshmi, sitzt du schon wieder mit einem riesigen Stapel ausgedruckter Fachartikel in der Cafeteria? Ich dachte, du hörst für deine Forschung nur noch Wissenschaftspodcasts.',
                marks: [
                  ['nur noch Wissenschaftspodcasts', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Auf dem Fahrrad oder beim Kochen höre ich tatsächlich super gern gute Wissenschaftspodcasts, um auf spannende neue Fragestellungen zu stoßen. Aber für meine Masterarbeit lese ich die begutachteten Originalstudien natürlich weiterhin gründlich von vorne bis hinten und prüfe jede Tabelle genau. Übrigens: Warum kam von deinem eigenen Chemie-Podcast schon seit zwei Monaten keine neue Folge mehr?',
                marks: [
                  ['Auf dem Fahrrad oder beim Kochen höre ich tatsächlich super gern gute Wissenschaftspodcasts', 'clue'],
                  ['Aber für meine Masterarbeit lese ich die begutachteten Originalstudien natürlich weiterhin gründlich von vorne bis hinten', 'answer'],
                ],
              },
              {
                speaker: 'David',
                gender: 'male',
                de: 'Ich habe das Projekt leider auf Eis gelegt. Mein Aufnahmegerät funktionierte bestens, und die Hörerzahlen stiegen sogar Monat für Monat weiter an. Aber die gewissenhafte Faktenprüfung für jede einzelne fünfzehnminütige Folge hat mich jede Woche fast zwei volle Abende gekostet – das ließ sich neben meinen Prüfungen einfach nicht mehr seriös durchhalten.',
                marks: [
                  ['Mein Aufnahmegerät funktionierte bestens', 'trap'],
                  ['die Hörerzahlen stiegen sogar Monat für Monat weiter an', 'trap'],
                  ['die gewissenhafte Faktenprüfung für jede einzelne fünfzehnminütige Folge hat mich jede Woche fast zwei volle Abende gekostet', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Bei ihrer Masterarbeit verlässt sich Lakshmi nach wie vor auf das gründliche Studium wissenschaftlicher Originalartikel.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Alltag-vs.-Facharbeit-Trennung',
                  en: 'Casual listening vs. thesis work split',
                  ne: 'दैनिक सुन्ने र थेसिस पढाइ छुट्याउने',
                },
                evidence: 'Aber für meine Masterarbeit lese ich die begutachteten Originalstudien natürlich weiterhin gründlich von vorne bis hinten',
                explain: {
                  en: 'Lakshmi uses podcasts while cycling or cooking to find ideas, but clearly reads full peer-reviewed primary studies for her master’s thesis.',
                  ne: 'Lakshmi ले साइकल चलाउँदा वा खाना पकाउँदा मात्र पडकास्ट सुन्छिन्, तर मास्टर्स थेसिसका लागि अझै पनि मूल वैज्ञानिक लेख नै गहिरिएर पढ्छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat David seinen eigenen Chemie-Podcast vorerst beendet?',
                options: [
                  { key: 'a', label: 'a', text: 'Wegen anhaltender technischer Probleme mit dem Mikrofon.' },
                  { key: 'b', label: 'b', text: 'Weil die sorgfältige Faktenprüfung neben den Prüfungen zu viel Zeit beanspruchte.' },
                  { key: 'c', label: 'c', text: 'Weil das Interesse der Zuhörerinnen und Zuhörer stark nachließ.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Cleared-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'die gewissenhafte Faktenprüfung für jede einzelne fünfzehnminütige Folge hat mich jede Woche fast zwei volle Abende gekostet – das ließ sich neben meinen Prüfungen einfach nicht mehr seriös durchhalten.',
                explain: {
                  en: 'David confirms his gear worked fine and listener numbers kept growing. Checking facts thoroughly took almost two evenings a week, clashing with his exams.',
                  ne: 'David को उपकरण ठीक थियो र श्रोता पनि बढिरहेका थिए। हरेक भागको तथ्य जाँच्न हप्तामा झन्डै दुई साँझ लाग्ने भएकाले परीक्षासँग समय मिलेन।',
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
                de: 'Zum Schluss noch ein Veranstaltungshinweis für den kommenden Freitagabend: Der Forschungscampus öffnet ab achtzehn Uhr wieder seine Türen zur „Langen Nacht der Labore“. Pressesprecherin Dr. Anja Breuer verrät, was die Gäste erwartet.',
                marks: [
                  ['Langen Nacht der Labore', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Anja Breuer',
                gender: 'female',
                de: 'Viele Bürgerinnen und Bürger glauben leider noch immer, dass unsere Forschungsgebäude bei solchen Abenden nur erwachsenen Fachleuten oder Studierenden offenstehen. Das ist ein großes Missverständnis: In unseren eigens gesicherten Vorführlaboren sind ausdrücklich auch Familien und neugierige Schülerinnen ab zehn Jahren herzlich willkommen.',
                marks: [
                  ['nur erwachsenen Fachleuten oder Studierenden offenstehen', 'trap'],
                  ['In unseren eigens gesicherten Vorführlaboren sind ausdrücklich auch Familien und neugierige Schülerinnen ab zehn Jahren herzlich willkommen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Anja Breuer',
                gender: 'female',
                de: 'Während im vergangenen Jahr noch eine spektakuläre Lasershow im Innenhof das Hauptprogramm bildete, rücken wir diesmal das eigene Mitmachen in den Vordergrund. Statt langer Vorträge mit trockenen Folien stellen die Besucherinnen unter Anleitung selbst einfache Wasserteststreifen her und prüfen echte Proben aus unserem Stadtfluss direkt unter dem Mikroskop.',
                marks: [
                  ['im vergangenen Jahr noch eine spektakuläre Lasershow im Innenhof', 'trap'],
                  ['Statt langer Vorträge mit trockenen Folien', 'trap'],
                  ['stellen die Besucherinnen unter Anleitung selbst einfache Wasserteststreifen her und prüfen echte Proben aus unserem Stadtfluss direkt unter dem Mikroskop', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Zu den Vorführlaboren bei der Langen Nacht haben nur erwachsene Besucherinnen und Fachstudierende Zutritt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Irrtum-Richtigstellung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'In unseren eigens gesicherten Vorführlaboren sind ausdrücklich auch Familien und neugierige Schülerinnen ab zehn Jahren herzlich willkommen.',
                explain: {
                  en: 'Dr. Breuer calls the adults-only belief a big misunderstanding: families and school kids aged ten and up are explicitly welcome in the secured demo labs.',
                  ne: 'ठूला मान्छे र विशेषज्ञ मात्र छिर्न पाउँछन् भन्ने कुरा भ्रम हो भनेर Dr. Breuer ले काटेकी छन् — परिवार र १० वर्षमाथिका बालबालिका पनि स्वागत छन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was bildet in diesem Jahr den Schwerpunkt der Langen Nacht der Labore?',
                options: [
                  { key: 'a', label: 'a', text: 'Eigene praktische Wasseruntersuchungen mit Teststreifen und Mikroskop.' },
                  { key: 'b', label: 'b', text: 'Eine große Lasershow im Innenhof des Forschungscampus.' },
                  { key: 'c', label: 'c', text: 'Ausführliche Fachvorträge mit wissenschaftlichen Präsentationsfolien.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & “statt”-contrast trap',
                  ne: 'पोहोरको कार्यक्रम र “statt” विपरीत जाल',
                },
                evidence: 'stellen die Besucherinnen unter Anleitung selbst einfache Wasserteststreifen her und prüfen echte Proben aus unserem Stadtfluss direkt unter dem Mikroskop.',
                explain: {
                  en: 'The laser show was last year (“im vergangenen Jahr”) and long slide talks are ruled out (“Statt langer Vorträge”). This year visitors make water test strips and check river samples under microscopes.',
                  ne: 'लेजर शो पोहोर थियो र लामा भाषणहरू यसपालि हुँदैनन् (“Statt”)। यस वर्ष दर्शक आफैँले पानी जाँच्ने स्ट्रिप बनाएर नदीको नमुना माइक्रोस्कोपमा हेर्छन्।',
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
          'Sie hören im Radio ein Interview mit dem Agrarbiologen Prof. Dr. Christoph Brenner über moderne Pflanzenzüchtung und Forschungsethik. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann leitet Prof. Dr. Brenner das Forschungsfeld für klimaresistente Getreidesorten?',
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
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Willkommen zu „Wissenschaft im Gespräch“. Mein Gast ist Prof. Dr. Christoph Brenner, der seit sechs Jahren das Forschungsfeld für klimaresistente Getreidesorten leitet. Herr Professor Brenner, Ihr Institut hat vor Kurzem ein großes Programm für neuen Sommerweizen gestartet. Kam der Anstoß dazu von großen Saatgutkonzernen oder durch ein neues Förderprogramm aus Brüssel?',
                marks: [
                  ['seit sechs Jahren', 'clue'],
                  ['großen Saatgutkonzernen oder durch ein neues Förderprogramm aus Brüssel', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brenner',
                gender: 'male',
                de: 'Weder noch, tatsächlich arbeiten wir komplett unabhängig von privaten Konzernen, und eine neue EU-Förderrichtlinie gab es damals gar nicht. Den eigentlichen Auslöser lieferten die wiederholten extremen Dürresommer in unserer Region: Auf den leichten Sandböden hier brachen die Ernten heimischer Betriebe zeitweise um fast ein Drittel ein. Uns war sofort klar, dass wir hitzetolerantere Sorten entwickeln müssen.',
                marks: [
                  ['komplett unabhängig von privaten Konzernen', 'trap'],
                  ['eine neue EU-Förderrichtlinie gab es damals gar nicht', 'trap'],
                  ['Den eigentlichen Auslöser lieferten die wiederholten extremen Dürresommer in unserer Region: Auf den leichten Sandböden hier brachen die Ernten heimischer Betriebe zeitweise um fast ein Drittel ein', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Bei Ihrer Arbeit nutzen Sie moderne Werkzeuge der gezielten Genom-Bearbeitung. Viele Hörerinnen und Hörer denken dabei sofort an die klassische Gentechnik der neunziger Jahre. Worin liegt denn eigentlich der genaue Unterschied?',
                marks: [
                  ['klassische Gentechnik der neunziger Jahre', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brenner',
                gender: 'male',
                de: 'Der Unterschied ist technisch und biologisch enorm. Bei älteren Verfahren wurden oft artfremde Gene aus Bakterien oder ganz anderen Organismen in eine Nutzpflanze eingeschleust. Heute hingegen schalten wir mit einer molekularen Schere ganz präzise eine winzige Stelle im eigenen Erbgut des Weizens ab oder passen sie an – eine Veränderung, die grundsätzlich genauso durch eine zufällige natürliche Mutation entstehen könnte, nur eben deutlich schneller.',
                marks: [
                  ['Bei älteren Verfahren wurden oft artfremde Gene aus Bakterien oder ganz anderen Organismen in eine Nutzpflanze eingeschleust', 'trap'],
                  ['schalten wir mit einer molekularen Schere ganz präzise eine winzige Stelle im eigenen Erbgut des Weizens ab oder passen sie an', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Trotzdem stößt die Technik auf deutliche Kritik. Manche befürchten unbekannte Gesundheitsrisiken beim Verzehr, andere meinen, der ökologische Landbau würde dadurch über Nacht verschwinden. Teilen Sie eine dieser Befürchtungen?',
                marks: [
                  ['unbekannte Gesundheitsrisiken beim Verzehr', 'trap'],
                  ['der ökologische Landbau würde dadurch über Nacht verschwinden', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brenner',
                gender: 'male',
                de: 'Für gesundheitliche Schäden gibt es nach Jahrzehnten strenger Sicherheitsprüfungen keinerlei Belege, und der Ökolandbau hat einen stabilen Platz, der sicher nicht über Nacht verschwindet. Einen ganz anderen Einwand halte ich dagegen für hochberechtigt: Wenn wenige internationale Agrarkonzerne nützliche Pflanzeneigenschaften mit Patenten belegen, geraten kleinere Saatgutzüchter und Landwirte in eine gefährliche wirtschaftliche Abhängigkeit. Diese Machtfrage muss die Politik unbedingt regeln.',
                marks: [
                  ['Für gesundheitliche Schäden gibt es nach Jahrzehnten strenger Sicherheitsprüfungen keinerlei Belege', 'trap'],
                  ['der sicher nicht über Nacht verschwindet', 'trap'],
                  ['Wenn wenige internationale Agrarkonzerne nützliche Pflanzeneigenschaften mit Patenten belegen, geraten kleinere Saatgutzüchter und Landwirte in eine gefährliche wirtschaftliche Abhängigkeit', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'In Europa wird gerade heftig gestritten, ob Produkte aus solchen neuen Züchtungen im Supermarkt weiterhin besonders gekennzeichnet werden sollen. Sie selbst sprechen sich überraschenderweise für eine Kennzeichnungspflicht aus – warum eigentlich?',
                marks: [
                  ['für eine Kennzeichnungspflicht aus', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brenner',
                gender: 'male',
                de: 'Weil Vertrauen in der Wissenschaft niemals durch Heimlichkeit entsteht. Verbraucherinnen und Verbraucher haben ein legitimes Recht auf klare Wahlfreiheit am Einkaufsregal. Sobald Menschen das Gefühl bekommen, dass eine neue Technologie stillschweigend versteckt wird, wächst die Skepsis selbst gegenüber sehr sinnvollen Fortschritten.',
                marks: [
                  ['Verbraucherinnen und Verbraucher haben ein legitimes Recht auf klare Wahlfreiheit am Einkaufsregal', 'answer'],
                  ['dass eine neue Technologie stillschweigend versteckt wird, wächst die Skepsis', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Sie stehen ja auch ständig im Austausch mit praktischen Landwirtinnen und Landwirten. Was hat Sie bei diesen Hofgesprächen in letzter Zeit am meisten überrascht?',
                marks: [
                  ['bei diesen Hofgesprächen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brenner',
                gender: 'male',
                de: 'Vor zehn Jahren drehte sich fast jede Frage nur darum, wie viele Tonnen Korn mehr pro Hektar geerntet werden können. Heute begegne ich selbst auf sehr skeptischen Familienbetrieben einer ganz anderen Priorität: Am stärksten interessiert die Landwirte, ob neue pilzresistente Sorten ihnen erlauben, chemische Pflanzenschutzmittel deutlich zu reduzieren und damit Kosten sowie Bodenbelastung zu senken.',
                marks: [
                  ['Vor zehn Jahren drehte sich fast jede Frage nur darum, wie viele Tonnen Korn mehr pro Hektar geerntet werden können', 'trap'],
                  ['ob neue pilzresistente Sorten ihnen erlauben, chemische Pflanzenschutzmittel deutlich zu reduzieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Abschluss: Wie sollte sich die europäische Agrarforschung im kommenden Jahrzehnt aus Ihrer Sicht aufstellen?',
                marks: [
                  ['im kommenden Jahrzehnt', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brenner',
                gender: 'male',
                de: 'Weder ein pauschales Verbot moderner Züchtungsmethoden noch ein unregulierter Markt für Konzernpatente bringt uns weiter. Die klügste Lösung ist eine gut ausgestattete öffentliche Züchtungsforschung mit freien Lizenzen, die Hand in Hand geht mit abwechslungsreichen Fruchtfolgen und einer konsequent schonenden Bodenpflege. Technik allein rettet keine Ernte – sie muss Teil einer klugen Ökologie sein.',
                marks: [
                  ['Weder ein pauschales Verbot moderner Züchtungsmethoden noch ein unregulierter Markt für Konzernpatente', 'trap'],
                  ['eine gut ausgestattete öffentliche Züchtungsforschung mit freien Lizenzen, die Hand in Hand geht mit abwechslungsreichen Fruchtfolgen und einer konsequent schonenden Bodenpflege', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Grund für den Start des neuen Sommerweizen-Programms?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Forschungsauftrag mehrerer großer Saatgutunternehmen.' },
                  { key: 'b', label: 'b', text: 'Eine neue finanzielle Förderrichtlinie der Europäischen Union.' },
                  { key: 'c', label: 'c', text: 'Starke Ernteeinbußen in der Region durch wiederholte Trockenheit.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Ausschluss-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: 'दुवै विकल्प खारेज गर्ने जाल',
                },
                evidence: 'Den eigentlichen Auslöser lieferten die wiederholten extremen Dürresommer in unserer Region: Auf den leichten Sandböden hier brachen die Ernten heimischer Betriebe zeitweise um fast ein Drittel ein.',
                explain: {
                  en: 'Prof. Brenner opens with “Weder noch”, ruling out seed firms and EU funding. Repeated severe droughts slashing regional harvests by nearly a third triggered the program.',
                  ne: 'प्रोफेसर ब्रेनरले “Weder noch” भनेर ठूला कम्पनी र EU बजेट दुवै नकार्छन्। बारम्बारको खडेरीले क्षेत्रीय बाली झन्डै एक तिहाइ घटेकाले कार्यक्रम सुरु गरिएको हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie unterscheidet sich die gezielte Genom-Bearbeitung laut Prof. Brenner von älterer Gentechnik?',
                options: [
                  { key: 'a', label: 'a', text: 'Es wird lediglich das eigene Erbgut der Pflanze an einer winzigen Stelle verändert.' },
                  { key: 'b', label: 'b', text: 'Es werden gezielt Gene aus widerstandsfähigen Bakterien in Weizen übertragen.' },
                  { key: 'c', label: 'c', text: 'Die Entwicklung neuer Sorten dauert damit deutlich länger als bei natürlichen Mutationen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Alt-vs.-Neu-Verwechslung',
                  en: 'Old-vs.-new method swap trap',
                  ne: 'पुरानो र नयाँ विधि साटिने जाल',
                },
                evidence: 'schalten wir mit einer molekularen Schere ganz präzise eine winzige Stelle im eigenen Erbgut des Weizens ab oder passen sie an',
                explain: {
                  en: 'Inserting bacterial genes describes the older method (“Bei älteren Verfahren”), and the new approach is faster, not slower. It edits a tiny spot in the wheat’s own DNA.',
                  ne: 'ब्याक्टेरियाको जिन हाल्ने पुरानो तरिका थियो र नयाँ विधि अझ छिटो हुन्छ। नयाँ प्रविधिमा गहुँकै आफ्नै जिनको सानो भाग मात्र मिलाइन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Risiko im Zusammenhang mit moderner Züchtung nimmt Prof. Brenner sehr ernst?',
                options: [
                  { key: 'a', label: 'a', text: 'Bisher unentdeckte gesundheitliche Gefahren beim Essen neuer Sorten.' },
                  { key: 'b', label: 'b', text: 'Wirtschaftliche Abhängigkeit von Landwirten durch Konzernpatente auf Pflanzeneigenschaften.' },
                  { key: 'c', label: 'c', text: 'Das rasche Verschwinden ökologisch wirtschaftender Bauernhöfe.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Sorgen-Falle',
                  en: 'Dismissed-fears trap',
                  ne: 'खण्डन गरिएका डरको जाल',
                },
                evidence: 'Wenn wenige internationale Agrarkonzerne nützliche Pflanzeneigenschaften mit Patenten belegen, geraten kleinere Saatgutzüchter und Landwirte in eine gefährliche wirtschaftliche Abhängigkeit.',
                explain: {
                  en: 'He dismisses health risks and the sudden collapse of organic farming, calling corporate patent monopolies over plant traits the truly serious risk.',
                  ne: 'स्वास्थ्य जोखिम र अर्गानिक खेती हराउने डर उनले खण्डन गर्छन्; ठूला कम्पनीको पेटेन्टले किसान आर्थिक निर्भरतामा पर्ने खतरा नै उनको गम्भीर चिन्ता हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum spricht sich Prof. Brenner für eine klare Kennzeichnung neuer Züchtungen im Handel aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil markierte Sorten zu höheren Preisen verkauft werden können.' },
                  { key: 'b', label: 'b', text: 'Weil Supermärkte sonst ihre Lagerhaltung nicht organisieren könnten.' },
                  { key: 'c', label: 'c', text: 'Weil offene Wahlfreiheit das Vertrauen stärkt und Geheimhaltung Misstrauen fördert.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-genannter-Grund-Falle',
                  en: 'Invented-motive trap',
                  ne: 'पाठमै नभएको कारणको जाल',
                },
                evidence: 'Verbraucherinnen und Verbraucher haben ein legitimes Recht auf klare Wahlfreiheit am Einkaufsregal. Sobald Menschen das Gefühl bekommen, dass eine neue Technologie stillschweigend versteckt wird, wächst die Skepsis',
                explain: {
                  en: 'He links labeling directly to consumer freedom of choice and public trust: hiding a technology breeds skepticism.',
                  ne: 'उपभोक्तालाई छान्ने खुला अधिकार दिनु र प्रविधि नलुकाउनुले मात्र विज्ञानप्रतिको विश्वास बलियो हुन्छ भन्ने उनको तर्क हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was interessiert viele Landwirte heute bei Gesprächen mit Prof. Brenner am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Wie man die maximale Erntemenge pro Hektar um jeden Preis steigern kann.' },
                  { key: 'b', label: 'b', text: 'Wie sich durch widerstandsfähige Sorten chemische Spritzmittel einsparen lassen.' },
                  { key: 'c', label: 'c', text: 'Wie man neue Sorten möglichst schnell international patentieren lässt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Früher-vs.-Heute-Wandel',
                  en: 'Ten-years-ago vs. today trap',
                  ne: 'दश वर्षअघि र आजको प्राथमिकता जाल',
                },
                evidence: 'Am stärksten interessiert die Landwirte, ob neue pilzresistente Sorten ihnen erlauben, chemische Pflanzenschutzmittel deutlich zu reduzieren',
                explain: {
                  en: 'Maximizing tons per hectare was the focus ten years ago (“Vor zehn Jahren”). Today farmers ask most about cutting chemical sprays through fungus-resistant crops.',
                  ne: 'दश वर्षअघि धेरै उत्पादन मुख्य प्रश्न थियो; आज किसानहरू ढुसी प्रतिरोधी जातबाट रासायनिक विषादी कसरी घटाउने भन्नेमा सबैभन्दा बढी चासो राख्छन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welches Konzept schlägt Prof. Brenner für die europäische Agrarforschung der Zukunft vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Öffentlich finanzierte freie Züchtung verbunden mit nachhaltiger Bodenbewirtschaftung.' },
                  { key: 'b', label: 'b', text: 'Ein vollständiges europäisches Verbot moderner Laborzüchtung.' },
                  { key: 'c', label: 'c', text: 'Einen weitgehend unregulierten Wettbewerb privater Patentinhaber.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
                },
                evidence: 'eine gut ausgestattete öffentliche Züchtungsforschung mit freien Lizenzen, die Hand in Hand geht mit abwechslungsreichen Fruchtfolgen und einer konsequent schonenden Bodenpflege.',
                explain: {
                  en: 'He explicitly rejects both a blanket ban and an unregulated patent market, favoring publicly funded open-license breeding paired with diverse crop rotations and careful soil stewardship.',
                  ne: 'उनले पूर्ण प्रतिबन्ध र अनियन्त्रित पेटेन्ट बजार दुवै अस्वीकार गर्दै खुला लाइसेन्स भएको सार्वजनिक अनुसन्धान र दिगो माटो संरक्षणको संयोजन सुझाउँछन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Bürgerforschung (Citizen Science) – Chance für die Wissenschaft oder Risiko für die Datenqualität?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Dr. Henrik Paulsen (b) oder Sabine König (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussionsrunde zum Thema Bürgerforschung?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Mertens)' },
            { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Ökologe)' },
            { key: 'c', label: 'c', text: 'Sabine König (Bürgerforscherin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Mertens)',
                gender: 'female',
                de: 'Herzlich willkommen zu unserer Gesprächsrunde „Forschung für alle“. Heute diskutieren wir über Bürgerforschung, auch Citizen Science genannt. Bei mir im Studio sind der Ökologe Dr. Henrik Paulsen und die ehrenamtliche Bürgerforscherin Sabine König. Herr Dr. Paulsen, brauchen Universitäten wirklich Laien, um verlässliche Naturdaten zu sammeln?',
                marks: [
                  ['brauchen Universitäten wirklich Laien, um verlässliche Naturdaten zu sammeln', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Henrik Paulsen (Ökologe)',
                gender: 'male',
                de: 'Unbedingt, zumindest in der Feldforschung! Ein einzelnes Institut mit zehn Fachkräften kann unmöglich gleichzeitig hunderte Flussläufe, Wälder und Stadtparks über Jahre beobachten. Wenn tausende Freiwillige mithelfen, schließen wir genau jene riesigen geografischen Datenlücken, die professionelle Teams allein niemals abdecken könnten.',
                marks: [
                  ['schließen wir genau jene riesigen geografischen Datenlücken, die professionelle Teams allein niemals abdecken könnten', 'answer'],
                ],
              },
              {
                speaker: 'Sabine König (Bürgerforscherin)',
                gender: 'female',
                de: 'Das sehe ich auch so, allerdings darf man die Gefahr von Messfehlern nicht schönreden. Als ich vor vier Jahren bei meiner ersten Insektenzählung ohne jede Einweisung startete, habe ich zwei ähnliche Käferarten über Wochen verwechselt – dieser Fehler in meinem Bestimmungsprotokoll fiel im Projektbüro erst Monate später auf. Das war mir ehrlich gesagt ziemlich unangenehm.',
                marks: [
                  ['Das sehe ich auch so', 'trap'],
                  ['habe ich zwei ähnliche Käferarten über Wochen verwechselt – dieser Fehler in meinem Bestimmungsprotokoll fiel im Projektbüro erst Monate später auf', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Mertens)',
                gender: 'female',
                de: 'Das beruhigt mich fast ein bisschen, Frau König! Ich habe im letzten Frühjahr nämlich selbst an einer landesweiten Vogelzählung in meinem eigenen kleinen Garten teilgenommen und saß bestimmt zehn Minuten mit dem Fernglas da, weil ich mir bei zwei Singvögeln total unsicher war, bevor ich sie überhaupt in die Liste eingetragen habe.',
                marks: [
                  ['Ich habe im letzten Frühjahr nämlich selbst an einer landesweiten Vogelzählung in meinem eigenen kleinen Garten teilgenommen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Paulsen (Ökologe)',
                gender: 'male',
                de: 'Genau deshalb plädiere ich für klare Qualitätsregeln statt bloßer Begeisterung. Bevor ein Projekt Daten freigibt, braucht es zwingend eine verbindliche Kurzeinführung für alle neuen Freiwilligen sowie regelmäßige Stichprobenprüfungen durch ausgebildete Fachleute. Nur mit dieser Kontrolle halten die Ergebnisse später einer strengen wissenschaftlichen Begutachtung stand.',
                marks: [
                  ['braucht es zwingend eine verbindliche Kurzeinführung für alle neuen Freiwilligen sowie regelmäßige Stichprobenprüfungen durch ausgebildete Fachleute', 'answer'],
                ],
              },
              {
                speaker: 'Sabine König (Bürgerforscherin)',
                gender: 'female',
                de: 'Eine gute Einführung hilft uns Freiwilligen enorm, da bin ich ganz bei Ihnen. Was mich bei manchen Instituten allerdings wirklich enttäuscht, ist die fehlende Rückmeldung danach: Man opfert monatelang seine Wochenenden für saubere Messreihen, schickt hunderte Fotos ein und erfährt am Ende oft nicht einmal, welche Schlussfolgerungen die Forschung daraus gezogen hat.',
                marks: [
                  ['Eine gute Einführung hilft uns Freiwilligen enorm', 'trap'],
                  ['Was mich bei manchen Instituten allerdings wirklich enttäuscht, ist die fehlende Rückmeldung danach', 'clue'],
                  ['erfährt am Ende oft nicht einmal, welche Schlussfolgerungen die Forschung daraus gezogen hat', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Mertens)',
                gender: 'female',
                de: 'Herr Dr. Paulsen, fühlen sich Wissenschaftlerinnen denn oft unter Druck, weil die Kommunikation mit hunderten Ehrenamtlichen viel Arbeitszeit frisst?',
                marks: [
                  ['Kommunikation mit hunderten Ehrenamtlichen viel Arbeitszeit frisst', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Henrik Paulsen (Ökologe)',
                gender: 'male',
                de: 'Ehrlich gesagt ja – gute Begleitung kostet Personal, und Fördergeber übersehen diesen Aufwand häufig. Aber wenn wir die Ehrenamtlichen als echte Partner behandeln und jährlich verständliche Ergebnisberichte teilen, steigt die Verlässlichkeit der Messungen enorm.',
                marks: [
                  ['wenn wir die Ehrenamtlichen als echte Partner behandeln', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Mertens)',
                gender: 'female',
                de: 'Ein bemerkenswerter Nebeneffekt taucht übrigens zunehmend in den Rathäusern auf. Bei meiner Recherche vor dieser Sendung habe ich festgestellt, dass inzwischen mehrere städtische Umweltämter gezielt geprüfte Bürgerdaten zu Hitzestellen und Artenvielfalt heranziehen, um konkrete lokale Schutzpläne und Begrünungsmaßnahmen zu begründen.',
                marks: [
                  ['dass inzwischen mehrere städtische Umweltämter gezielt geprüfte Bürgerdaten zu Hitzestellen und Artenvielfalt heranziehen, um konkrete lokale Schutzpläne und Begrünungsmaßnahmen zu begründen', 'answer'],
                ],
              },
              {
                speaker: 'Sabine König (Bürgerforscherin)',
                gender: 'female',
                de: 'Und genau in dem Moment, wenn man sieht, dass die eigene Messung tatsächlich vor Ort etwas bewegt, entsteht echtes Vertrauen zwischen Wissenschaft und Gesellschaft.',
                marks: [
                  ['echtes Vertrauen zwischen Wissenschaft und Gesellschaft', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer hebt hervor, dass Freiwillige riesige regionale Beobachtungslücken schließen können?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Mertens)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Ökologe)' },
                  { key: 'c', label: 'c', text: 'Sabine König (Bürgerforscherin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Erwartungs-Falle',
                  en: 'Role-assumption trap',
                  ne: 'भूमिका हेरेर अन्दाज गर्ने जाल',
                },
                evidence: 'schließen wir genau jene riesigen geografischen Datenlücken, die professionelle Teams allein niemals abdecken könnten.',
                explain: {
                  en: 'Ecologist Dr. Paulsen explains why professional lab teams alone cannot monitor hundreds of rivers and parks simultaneously, so volunteers fill huge geographic data gaps.',
                  ne: 'वातावरणविद् Dr. Paulsen ले व्यावसायिक टोली एक्लैले सयौँ नदी र पार्क हेर्न नसक्ने भएकाले स्वयंसेवकले ठूलो भौगोलिक डाटा अभाव पूरा गर्ने बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer gibt offen zu, bei einem eigenen Einsatz wochenlang ähnliche Arten verwechselt zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Mertens)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Ökologe)' },
                  { key: 'c', label: 'c', text: 'Sabine König (Bürgerforscherin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Selbstkritik-Überraschung',
                  en: 'Candid self-criticism trap',
                  ne: 'आफ्नै कमजोरी स्वीकार्ने जाल',
                },
                evidence: 'habe ich zwei ähnliche Käferarten über Wochen verwechselt – dieser Fehler in meinem Bestimmungsprotokoll fiel im Projektbüro erst Monate später auf.',
                explain: {
                  en: 'Citizen scientist Sabine König candidly shares that during her first insect count without training she mixed up two beetle species for weeks.',
                  ne: 'नागरिक वैज्ञानिक Sabine König आफैँले तालिमबिनै पहिलो पटक कीरा गन्दा हप्तौँसम्म उस्तै दुई कीरा झुक्किएको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer erzählt von einer eigenen Teilnahme an einer Vogelzählung im heimischen Garten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Mertens)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Ökologe)' },
                  { key: 'c', label: 'c', text: 'Sabine König (Bürgerforscherin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Anekdote-Falle',
                  en: 'Unexpected host anecdote',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Ich habe im letzten Frühjahr nämlich selbst an einer landesweiten Vogelzählung in meinem eigenen kleinen Garten teilgenommen',
                explain: {
                  en: 'Surprisingly, the host Frau Mertens shares her own story of joining a nationwide bird count in her small garden last spring.',
                  ne: 'अचम्मको कुरा, प्रस्तोता Frau Mertens आफैँले पोहोर वसन्तमा आफ्नै सानो बगैँचामा चरा गनेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer fordert verpflichtende Kurzeinführungen und fachliche Stichprobenprüfungen vor der Datenfreigabe?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Mertens)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Ökologe)' },
                  { key: 'c', label: 'c', text: 'Sabine König (Bürgerforscherin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. proposer trap',
                  ne: 'सहमति र मूल प्रस्ताव छुट्याउने जाल',
                },
                evidence: 'braucht es zwingend eine verbindliche Kurzeinführung für alle neuen Freiwilligen sowie regelmäßige Stichprobenprüfungen durch ausgebildete Fachleute.',
                explain: {
                  en: 'Sabine agrees that onboarding helps, but Dr. Paulsen originates the demand for mandatory short training and expert spot-checks.',
                  ne: 'Sabine ले सहमति जनाए पनि अनिवार्य छोटो तालिम र विज्ञद्वारा नमुना जाँचको माग राख्ने व्यक्ति Dr. Paulsen हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer kritisiert, dass Forschungsinstitute Ehrenamtliche oft im Unklaren über die Endergebnisse lassen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Mertens)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Ökologe)' },
                  { key: 'c', label: 'c', text: 'Sabine König (Bürgerforscherin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rückmeldungs-Kritik-Zuordnung',
                  en: 'Volunteer-feedback attribution',
                  ne: 'स्वयंसेवकको गुनासो चिन्ने प्रश्न',
                },
                evidence: 'Was mich bei manchen Instituten allerdings wirklich enttäuscht, ist die fehlende Rückmeldung danach ... erfährt am Ende oft nicht einmal, welche Schlussfolgerungen die Forschung daraus gezogen hat.',
                explain: {
                  en: 'Sabine König voices frustration that volunteers sacrifice weekends to send photos and data yet rarely learn what conclusions the study reached.',
                  ne: 'महिनाभरि बिदाको दिन खर्चेर डाटा पठाए पनि अन्त्यमा अनुसन्धानको नतिजा के आयो भन्ने जानकारी नपाउँदा निराश हुने Sabine König हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer berichtet, dass kommunale Umweltämter Bürgerdaten bereits für lokale Schutzmaßnahmen verwenden?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Mertens)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Ökologe)' },
                  { key: 'c', label: 'c', text: 'Sabine König (Bürgerforscherin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host fact trap',
                  ne: 'अन्तिमतिरको प्रस्तोता तथ्य जाल',
                },
                evidence: 'dass inzwischen mehrere städtische Umweltämter gezielt geprüfte Bürgerdaten zu Hitzestellen und Artenvielfalt heranziehen, um konkrete lokale Schutzpläne und Begrünungsmaßnahmen zu begründen.',
                explain: {
                  en: 'Near the end of the talk, host Frau Mertens shares from her pre-show research that city environmental offices already use verified citizen data to plan greening and protection measures.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Frau Mertens ले सहरका वातावरण कार्यालयले प्रमाणित नागरिक डाटा स्थानीय संरक्षण योजनामा प्रयोग गरिरहेको तथ्य सुनाउँछिन्।',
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
          'Sie hören einen Vortrag der Wissenschaftsethikerin Dr. Friederike Neumann über Glaubwürdigkeit in der Forschung, offene Daten und den Umgang mit Studien in den Medien. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Dr. Neumann ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Fachmesse für Laborgeräte.' },
            { key: 'b', label: 'b', text: 'Bei einer Einführungsveranstaltung für Studienanfänger.' },
            { key: 'c', label: 'c', text: 'Auf einem Symposium für Forschungsethik und Wissenschaftskommunikation.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf diesem Symposium für Forschungsethik und Wissenschaftskommunikation zu Ihnen zu sprechen. Wenn in der Öffentlichkeit über die sogenannte Replikationskrise diskutiert wird, entsteht rasch ein falsches Bild: Es stimmt keineswegs, dass die Mehrheit wissenschaftlicher Studien absichtlich gefälscht wäre.',
                marks: [
                  ['Symposium für Forschungsethik und Wissenschaftskommunikation', 'clue'],
                  ['Es stimmt keineswegs, dass die Mehrheit wissenschaftlicher Studien absichtlich gefälscht wäre', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Die eigentliche Schwachstelle liegt viel tiefer im Anreizsystem: Der starke Publikationsdruck belohnt fast ausschließlich spektakuläre positive Befunde, während sorgfältige Versuche ohne eindeutiges Ergebnis stillschweigend in der Schublade verschwinden. Dadurch entsteht in der Fachliteratur ein verzerrtes Gesamtbild, obwohl gar niemand betrogen hat.',
                marks: [
                  ['Der starke Publikationsdruck belohnt fast ausschließlich spektakuläre positive Befunde, während sorgfältige Versuche ohne eindeutiges Ergebnis stillschweigend in der Schublade verschwinden', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Eine zweite Entwicklung betrifft digitale Vorabdrucke, sogenannte Preprints, die Forschende noch vor der unabhängigen Fachprüfung ins Netz stellen. In akuten Gesundheitskrisen beschleunigen sie den weltweiten Wissensaustausch enorm. Gefährlich wird es jedoch, wenn Nachrichtenmedien solche ungeprüften Entwürfe vorschnell als endgültig bewiesene Tatsachen verbreiten und die Bevölkerung später über widersprüchliche Meldungen verunsichert ist.',
                marks: [
                  ['beschleunigen sie den weltweiten Wissensaustausch enorm', 'trap'],
                  ['wenn Nachrichtenmedien solche ungeprüften Entwürfe vorschnell als endgültig bewiesene Tatsachen verbreiten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Einen sehr wirksamen Schutz gegen unbemerkte Irrtümer bieten dagegen offene Forschungsdaten. Wenn Arbeitsgruppen ihre anonymisierten Rohdaten und Auswertungsprogramme parallel zum Artikel veröffentlichen, können unabhängige Labore jeden Rechenschritt exakt nachvollziehen und unbeabsichtigte Auswertungsfehler frühzeitig korrigieren.',
                marks: [
                  ['offene Forschungsdaten', 'clue'],
                  ['können unabhängige Labore jeden Rechenschritt exakt nachvollziehen und unbeabsichtigte Auswertungsfehler frühzeitig korrigieren', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Wie stark der Alltag im Labor die Arbeitsmoral beeinflusst, zeigt eine europäische Befragung von Ethikkommissionen aus dem Jahr zweitausendvierundzwanzig. Dabei waren sich erfahrene Professorinnen und junge Nachwuchskräfte über die Grundregeln guter Praxis völlig einig. Doch Doktorandinnen berichteten deutlich häufiger von massivem Zeitdruck durch kurze Befristungen und strenge Veröffentlichungsziele.',
                marks: [
                  ['waren sich erfahrene Professorinnen und junge Nachwuchskräfte über die Grundregeln guter Praxis völlig einig', 'trap'],
                  ['Doch Doktorandinnen berichteten deutlich häufiger von massivem Zeitdruck durch kurze Befristungen und strenge Veröffentlichungsziele', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Genau hier tragen Universitäten eine zentrale Verantwortung. Viele Hochschulen begehen bei Stellenbesetzungen noch immer denselben Fehler: Sie zählen in erster Linie die schiere Stückzahl erschienener Artikel, anstatt die methodische Sorgfalt, offene Datenpflege oder die Qualität der Betreuung ernsthaft zu bewerten.',
                marks: [
                  ['zählen in erster Linie die schiere Stückzahl erschienener Artikel, anstatt die methodische Sorgfalt, offene Datenpflege oder die Qualität der Betreuung ernsthaft zu bewerten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Hoffnung machen neue Veröffentlichungsformate wie vorab geprüfte Studienpläne. Skeptiker befürchten manchmal, dass ein festgelegtes Prüfverfahren die kreative Spontaneität der Forschung ausbremst. Die ersten Pilotzeitschriften belegen jedoch deutlich verlässlichere Ergebnisse und eine erfreulich ehrliche Veröffentlichung auch jener Experimente, die eine ursprüngliche Annahme widerlegen.',
                marks: [
                  ['Skeptiker befürchten manchmal, dass ein festgelegtes Prüfverfahren die kreative Spontaneität der Forschung ausbremst', 'trap'],
                  ['belegen jedoch deutlich verlässlichere Ergebnisse und eine erfreulich ehrliche Veröffentlichung auch jener Experimente, die eine ursprüngliche Annahme widerlegen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Und was können interessierte Leserinnen und Leser im Alltag tun, wenn sie eine reißerische Wissenschaftsmeldung entdecken? Mein einfacher Rat lautet: Prüfen Sie vor dem Weiterleiten drei Dinge – verlinkt der Beitrag die Originalstudie, nennt er die Größe der untersuchten Stichprobe und legt er mögliche Finanzierungsquellen transparent offen?',
                marks: [
                  ['verlinkt der Beitrag die Originalstudie, nennt er die Größe der untersuchten Stichprobe und legt er mögliche Finanzierungsquellen transparent offen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Friederike Neumann',
                gender: 'female',
                de: 'Blindes Misstrauen gegen die Wissenschaft schadet unserer Gesellschaft genauso wie kritiklose Gutgläubigkeit. Die wahre Stärke seriöser Forschung liegt nicht in vermeintlicher Unfehlbarkeit, sondern gerade darin, Irrtümer offen einzuräumen und Wissen Schritt für Schritt selbst zu korrigieren. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Blindes Misstrauen gegen die Wissenschaft schadet unserer Gesellschaft genauso wie kritiklose Gutgläubigkeit', 'trap'],
                  ['Irrtümer offen einzuräumen und Wissen Schritt für Schritt selbst zu korrigieren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Worin sieht Dr. Neumann die eigentliche Ursache für das verzerrte Bild in der Fachliteratur?',
                options: [
                  { key: 'a', label: 'a', text: 'Spektakuläre Erfolge werden bevorzugt gedruckt, während ergebnislose Versuche unveröffentlicht bleiben.' },
                  { key: 'b', label: 'b', text: 'Die Mehrheit aller modernen Forschungsstudien wird absichtlich manipuliert.' },
                  { key: 'c', label: 'c', text: 'Es fehlt den meisten Laboren an grundlegendem technischem Fachwissen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Fälschung-vs.-Systemfehler-Falle',
                  en: 'Fraud-vs.-incentive-bias trap',
                  ne: 'जालसाजी र प्रणालीगत त्रुटि छुट्याउने जाल',
                },
                evidence: 'Der starke Publikationsdruck belohnt fast ausschließlich spektakuläre positive Befunde, während sorgfältige Versuche ohne eindeutiges Ergebnis stillschweigend in der Schublade verschwinden.',
                explain: {
                  en: 'She rejects the idea that most studies are deliberately faked. The real flaw is publication bias: dramatic positive findings get published while null experiments stay hidden.',
                  ne: 'धेरैजसो अध्ययन जानाजानी नक्कली बनाइन्छन् भन्ने कुरा उनले काटेकी छन्; वास्तविक समस्या नतिजा नदेखिएका प्रयोग लुकाएर सनसनीपूर्ण सफलता मात्र छाप्ने चलन हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welches Risiko entsteht laut der Referentin durch digitale Vorabdrucke (Preprints)?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verlangsamen den internationalen Austausch in akuten Krisen erheblich.' },
                  { key: 'b', label: 'b', text: 'Sie dürfen nur gegen hohe Gebühren von Fachzeitschriften gelesen werden.' },
                  { key: 'c', label: 'c', text: 'Medien stellen ungeprüfte Entwürfe vorschnell als gesicherte Fakten dar.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorteil-dann-Risiko-Falle',
                  en: 'Benefit-then-risk pivot trap',
                  ne: 'फाइदा बताएपछि जोखिम देखाउने जाल',
                },
                evidence: 'Gefährlich wird es jedoch, wenn Nachrichtenmedien solche ungeprüften Entwürfe vorschnell als endgültig bewiesene Tatsachen verbreiten',
                explain: {
                  en: 'Preprints actually speed up exchange in crises (killing a). The danger occurs when news outlets rush to report unreviewed drafts as proven facts.',
                  ne: 'प्रिप्रिन्टले संकटमा ज्ञान साटासाट छिटो बनाउँछन्, तर मिडियाले नजाँचिएका मस्यौदालाई नै पक्का तथ्य मानेर फैलाउँदा जोखिम बढ्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welchen Nutzen haben offen zugängliche Forschungsdaten laut Vortrag?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie ersparen Forschenden jede weitere fachliche Begutachtung.' },
                  { key: 'b', label: 'b', text: 'Andere Labore können Rechnungen überprüfen und versehentliche Fehler früh finden.' },
                  { key: 'c', label: 'c', text: 'Sie garantieren automatisch höhere Fördermittel durch private Stiftungen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Übertreibungs-Falle',
                  en: 'Overstatement distractor trap',
                  ne: 'अतिशयोक्ति जाल',
                },
                evidence: 'können unabhängige Labore jeden Rechenschritt exakt nachvollziehen und unbeabsichtigte Auswertungsfehler frühzeitig korrigieren.',
                explain: {
                  en: 'Publishing anonymized raw data and code lets independent labs reproduce calculations and fix honest mistakes early.',
                  ne: 'कच्चा डाटा र कोड खुला राख्दा अरू स्वतन्त्र ल्याबले हिसाब दोहोर्‍याएर जाँच्न र अन्जानमा भएका गल्ती बेलैमा सच्याउन सक्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was zeigte die europäische Befragung von Ethikkommissionen aus dem Jahr 2024?',
                options: [
                  { key: 'a', label: 'a', text: 'Doktorandinnen leiden besonders unter dem Druck kurzer Verträge und hoher Publikationsziele.' },
                  { key: 'b', label: 'b', text: 'Junge Forschende lehnen die Grundregeln guter wissenschaftlicher Praxis häufiger ab.' },
                  { key: 'c', label: 'c', text: 'Erfahrene Professoren stehen unter stärkerem Befristungsdruck als Nachwuchskräfte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gruppen-Tausch-Falle',
                  en: 'Group-swap trap',
                  ne: 'समूह साटिने जाल',
                },
                evidence: 'Doch Doktorandinnen berichteten deutlich häufiger von massivem Zeitdruck durch kurze Befristungen und strenge Veröffentlichungsziele.',
                explain: {
                  en: 'Both professors and early-career researchers agreed completely on ethical standards (ruling out b), while PhD candidates faced far heavier time pressure from short contracts.',
                  ne: 'नैतिक नियममा प्राध्यापक र युवा अनुसन्धानकर्ता दुवै सहमत थिए, तर छोटो करार र प्रकाशन लक्ष्यको चर्को दबाब पिएचडी विद्यार्थीमा धेरै देखियो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen Fehler wirft Dr. Neumann vielen Hochschulen bei der Auswahl neuer Mitarbeitender vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verlangen zu wenige veröffentlichte Fachaufsätze.' },
                  { key: 'b', label: 'b', text: 'Sie achten ausschließlich auf gute Ergebnisse in der Studierendenbetreuung.' },
                  { key: 'c', label: 'c', text: 'Sie bewerten vor allem die bloße Anzahl der Artikel statt methodischer Qualität.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-criterion trap',
                  ne: 'उल्टो मापदण्डको जाल',
                },
                evidence: 'Sie zählen in erster Linie die schiere Stückzahl erschienener Artikel, anstatt die methodische Sorgfalt, offene Datenpflege oder die Qualität der Betreuung ernsthaft zu bewerten.',
                explain: {
                  en: 'She criticizes universities for counting raw publication volume instead of assessing methodological care, open data practices, or mentoring quality.',
                  ne: 'युनिभर्सिटीहरूले कामको गुणस्तर, खुला डाटा र मार्गदर्शन नहेरी छापिएका लेखको संख्या मात्र गन्ने गल्ती गर्छन् भन्ने उनको आरोप हो।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie bewertet die Referentin vorab geprüfte Studienpläne in Pilotzeitschriften?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie führen zu verlässlicheren Daten und ehrlicher Meldung widerlegter Annahmen.' },
                  { key: 'b', label: 'b', text: 'Sie ersticken kreative Ideen in fast allen naturwissenschaftlichen Fächern.' },
                  { key: 'c', label: 'c', text: 'Sie lassen sich bisher kaum praktisch in Fachzeitschriften umsetzen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Fremdmeinung-Falle („Skeptiker befürchten“)',
                  en: 'Quoted-skeptics trap',
                  ne: 'आलोचकको भनाइको जाल',
                },
                evidence: 'Die ersten Pilotzeitschriften belegen jedoch deutlich verlässlichere Ergebnisse und eine erfreulich ehrliche Veröffentlichung auch jener Experimente, die eine ursprüngliche Annahme widerlegen.',
                explain: {
                  en: 'Fearing lost creativity is only what skeptics claim; Dr. Neumann stresses pilot journals prove higher reliability and honest reporting of disproved hypotheses.',
                  ne: 'सिर्जनशीलता घट्छ भन्नु त शंका गर्नेहरूको कुरा मात्र हो; पाइलट जर्नलले अझ भरपर्दो नतिजा र असफल अनुमान पनि इमान्दारीपूर्वक छापिएको देखाउँछन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Was empfiehlt Dr. Neumann normalen Leserinnen vor dem Teilen einer auffälligen Wissenschaftsmeldung?',
                options: [
                  { key: 'a', label: 'a', text: 'Grundsätzlich nur noch englischsprachige Fachbücher im Original zu lesen.' },
                  { key: 'b', label: 'b', text: 'Originalquelle, Stichprobengröße und Finanzierung des Projekts zu kontrollieren.' },
                  { key: 'c', label: 'c', text: 'Alle Medienberichte über neue Studien konsequent zu ignorieren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Alltagstipp-Genauigkeit',
                  en: 'Three-point checklist precision',
                  ne: 'तीन-बुँदे जाँच पहिचान',
                },
                evidence: 'verlinkt der Beitrag die Originalstudie, nennt er die Größe der untersuchten Stichprobe und legt er mögliche Finanzierungsquellen transparent offen?',
                explain: {
                  en: 'She advises a practical 3-step check before sharing: link to the original study, sample size, and transparent funding disclosure.',
                  ne: 'समाचार सेयर गर्नुअघि मूल अध्ययनको लिंक, नमुनाको आकार र आर्थिक स्रोत खुलाइएको छ कि छैन जाँच्न उनले सुझाउँछिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Worin besteht laut dem Schlusswort die besondere Stärke seriöser Wissenschaft?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Fähigkeit, endgültige und unfehlbare Antworten zu liefern.' },
                  { key: 'b', label: 'b', text: 'Darin, vorläufige Fehler nicht öffentlich anzusprechen.' },
                  { key: 'c', label: 'c', text: 'In der Offenheit, Irrtümer zuzugeben und Erkenntnisse laufend zu verbessern.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Unfehlbarkeits-Falle',
                  en: 'Infallibility-myth trap',
                  ne: 'त्रुटिरहित हुने भ्रमको जाल',
                },
                evidence: 'Die wahre Stärke seriöser Forschung liegt nicht in vermeintlicher Unfehlbarkeit, sondern gerade darin, Irrtümer offen einzuräumen und Wissen Schritt für Schritt selbst zu korrigieren.',
                explain: {
                  en: 'She explicitly contrasts supposed infallibility (“nicht in vermeintlicher Unfehlbarkeit”) with science’s true strength: openly admitting errors and self-correcting step by step.',
                  ne: 'विज्ञानको असली शक्ति कहिल्यै गल्ती नहुनुमा होइन, बरु गल्ती खुलस्त स्वीकारेर ज्ञानलाई क्रमश: सच्याउँदै जानुमा हुन्छ।',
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
          'Sie lesen in einem Wissenschaftsblog vier Beiträge zum Thema „Citizen Science – Wie sinnvoll ist Bürgerforschung?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person leitet selbst ein bundesweites Bürgerforschungsprojekt?',
          options: [
            { key: 'a', label: 'a', text: 'Maren' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
            { key: 'd', label: 'd', text: 'Gerd' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Citizen Science – Wie sinnvoll ist Bürgerforschung?',
            cards: [
              {
                key: 'a',
                title: 'Maren (28, Grundschullehrerin)',
                meta: 'Wissenschaftsblog · vor 4 Stunden',
                de: 'Im letzten Sommer habe ich mit meiner vierten Klasse an einer städtischen Schmetterlingszählung teilgenommen, und das Erlebnis wirkt bis heute nach. Kinder, die sonst im Sachunterricht kaum aufhorchten, beobachten seitdem ganz von selbst blühende Wiesen und stellen neugierige Fragen zu Lebensräumen. Etwas genervt hat mich allerdings die offizielle Melde-App des Projekts: Auf unseren älteren Schultablets stürzte das Programm draußen auf dem Feld mehrfach ab, weil eine Offline-Funktion fehlte. Zu einem Einführungsworkshop an der Uni konnte ich leider noch nicht gehen, da die Termine stets mitten in meine Unterrichtszeit fielen.',
                marks: [
                  ['beobachten seitdem ganz von selbst blühende Wiesen und stellen neugierige Fragen zu Lebensräumen', 'answer'],
                  ['Auf unseren älteren Schultablets stürzte das Programm draußen auf dem Feld mehrfach ab, weil eine Offline-Funktion fehlte', 'answer'],
                  ['Zu einem Einführungsworkshop an der Uni konnte ich leider noch nicht gehen', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Masterstudentin der Umweltwissenschaften)',
                meta: 'Wissenschaftsblog · gestern',
                de: 'Auf mein erstes lokales Gewässerprojekt bin ich ganz zufällig über einen bunten Aushang in unserer Stadtbibliothek gestoßen. Für mein Studium sind solche offenen Bürgerdatenbanken ein enormer Gewinn: Auch an kleineren Hochschulen ohne teure Messflotte können wir Studierende plötzlich langfristige Trends über hunderte Kilometer hinweg kostenlos auswerten. Kritisch sehe ich allerdings, wer sich bislang beteiligt – die meisten Messpunkte stammen aus akademisch geprägten, wohlhabenderen Stadtvierteln, während ländliche Regionen und Arbeiterquartiere deutlich unterrepräsentiert bleiben.',
                marks: [
                  ['über einen bunten Aushang in unserer Stadtbibliothek gestoßen', 'answer'],
                  ['Auch an kleineren Hochschulen ohne teure Messflotte können wir Studierende plötzlich langfristige Trends über hunderte Kilometer hinweg kostenlos auswerten', 'answer'],
                  ['die meisten Messpunkte stammen aus akademisch geprägten, wohlhabenderen Stadtvierteln, während ländliche Regionen und Arbeiterquartiere deutlich unterrepräsentiert bleiben', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Dr. Markus Fellner (49, Klimaforscher und Projektleiter)',
                meta: 'Wissenschaftsblog · vor 2 Tagen',
                de: 'Seit drei Jahren koordiniere ich ein bundesweites Projekt zur Bodenfeuchte mit rund zwölfhundert Ehrenamtlichen. In der Politik hält sich hartnäckig das Missverständnis, Bürgerforschung sei eine besonders billige Alternative mit kostenlosen Hilfskräften. Tatsächlich verschlingen die sorgfältige Datenprüfung, Schulungsvideos und laufende Rückmeldungen oft mehr Personalzeit und Budget als klassische Feldstudien. Trotzdem möchte ich auf das Netzwerk nie mehr verzichten: Immer wieder entdecken aufmerksame Freiwillige lokale Besonderheiten wie ungewöhnliche Kältesenken, die unsere automatischen Satellitensensoren schlicht übersehen.',
                marks: [
                  ['koordiniere ich ein bundesweites Projekt zur Bodenfeuchte', 'clue'],
                  ['hält sich hartnäckig das Missverständnis, Bürgerforschung sei eine besonders billige Alternative', 'clue'],
                  ['verschlingen die sorgfältige Datenprüfung, Schulungsvideos und laufende Rückmeldungen oft mehr Personalzeit und Budget als klassische Feldstudien', 'answer'],
                  ['entdecken aufmerksame Freiwillige lokale Besonderheiten wie ungewöhnliche Kältesenken, die unsere automatischen Satellitensensoren schlicht übersehen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Gerd (67, pensionierter Elektrotechniker)',
                meta: 'Wissenschaftsblog · vor 3 Tagen',
                de: 'Nach vierzig Jahren in der Messtechnik wollte ich mein Wissen im Ruhestand nicht einfach einstauben lassen. In unserem Nachbarschafts-Reparaturcafé löten wir gemeinsam günstige Feinstaubsensoren zusammen und speisen die Werte auf eine öffentliche Stadtkarte ein – es tut richtig gut, die eigene berufliche Erfahrung für das Gemeinwohl einzusetzen. Frustrierend finde ich jedoch die Haltung mancher Lokalpolitiker: Wenn wir im Verkehrsausschuss unsere präzisen Karten vorlegen, werden sie schnell als unprofessionelle Hobbymessungen abgetan und bei der Planung neuer Lieferzonen ignoriert.',
                marks: [
                  ['es tut richtig gut, die eigene berufliche Erfahrung für das Gemeinwohl einzusetzen', 'answer'],
                  ['Frustrierend finde ich jedoch die Haltung mancher Lokalpolitiker: Wenn wir im Verkehrsausschuss unsere präzisen Karten vorlegen, werden sie schnell als unprofessionelle Hobbymessungen abgetan und bei der Planung neuer Lieferzonen ignoriert', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer ärgert sich darüber, dass lokale Entscheidungsträger die Messwerte der Bürger nicht ernst nehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Politik-Stichwort-Falle (c vs. d)',
              en: 'Shared-keyword split (politics)',
              ne: '“राजनीति” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Frustrierend finde ich jedoch die Haltung mancher Lokalpolitiker: Wenn wir im Verkehrsausschuss unsere präzisen Karten vorlegen, werden sie schnell als unprofessionelle Hobbymessungen abgetan und bei der Planung neuer Lieferzonen ignoriert.',
            explain: {
              en: 'Dr. Fellner mentions policymakers regarding project budgets, whereas Gerd is frustrated that local politicians dismiss and ignore citizen air-quality maps during traffic planning.',
              ne: 'Dr. Fellner ले बजेटबारे मात्र राजनीतिज्ञको कुरा गर्छन्, तर स्थानीय नेताले नागरिकले नापेको डाटा बेवास्ता गरेकोमा रिसाउने व्यक्ति Gerd हुन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer bemängelt, dass bislang überwiegend gut situierte, akademische Wohngegenden Daten liefern?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Soziale-Schieflage-Erkennung',
              en: 'Demographic-gap match',
              ne: 'सामाजिक असमानता पहिचान',
            },
            evidence: 'die meisten Messpunkte stammen aus akademisch geprägten, wohlhabenderen Stadtvierteln, während ländliche Regionen und Arbeiterquartiere deutlich unterrepräsentiert bleiben.',
            explain: {
              en: 'Lakshmi Shrestha points out that most measuring sites come from wealthier academic districts while rural and working-class neighborhoods are underrepresented.',
              ne: 'अहिलेसम्म धेरैजसो मापन केन्द्र धनी र पढेलेखेका टोलमा मात्र छन् र ग्रामीण तथा श्रमिक क्षेत्र छुटेका छन् भन्ने टिप्पणी लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer beklagt technische Abstürze einer Projekt-App bei der praktischen Arbeit im Freien?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Technik-Stichwort-Falle (a vs. d)',
              en: 'Tech-keyword split (app vs. DIY sensors)',
              ne: 'एप र सेन्सर बीचको प्रविधि जाल',
            },
            evidence: 'Auf unseren älteren Schultablets stürzte das Programm draußen auf dem Feld mehrfach ab, weil eine Offline-Funktion fehlte.',
            explain: {
              en: 'Gerd builds DIY hardware sensors smoothly, while teacher Maren complains that the reporting app crashed repeatedly on older school tablets without offline mode.',
              ne: 'Gerd ले त आफैँ सेन्सर बनाउँछन्, तर पुरानो स्कुल ट्याबलेटमा अफलाइन सुविधा नभएर एप बारम्बार क्र्यास भएको गुनासो शिक्षिका Maren को हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer widerspricht der Annahme, dass Bürgerprojekte automatisch günstiger und weniger aufwendig seien?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kostenlos-Stichwort-Falle (b vs. c)',
              en: 'Free-access vs. free-labor split',
              ne: 'नि:शुल्क पहुँच र सस्तो श्रम छुट्याउने जाल',
            },
            evidence: 'In der Politik hält sich hartnäckig das Missverständnis, Bürgerforschung sei eine besonders billige Alternative mit kostenlosen Hilfskräften. Tatsächlich verschlingen die sorgfältige Datenprüfung, Schulungsvideos und laufende Rückmeldungen oft mehr Personalzeit und Budget als klassische Feldstudien.',
            explain: {
              en: 'Lakshmi praises free data access for students, whereas Dr. Fellner debunks the myth that running Citizen Science is cheap or low-effort for research teams.',
              ne: 'लक्ष्मीले विद्यार्थीले नि:शुल्क डाटा चलाउन पाउने कुरा गर्छिन्, तर नागरिक अनुसन्धान चलाउन सस्तो पर्छ भन्ने भ्रम तोड्ने Dr. Fellner हुन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer genießt es, langjährige Berufskenntnisse nach dem Arbeitsleben sinnvoll einzubringen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ruhestand-Paraphrase',
              en: 'Retirement-context paraphrase',
              ne: 'अवकाशपछिको योगदान चिन्ने प्रश्न',
            },
            evidence: 'Nach vierzig Jahren in der Messtechnik wollte ich mein Wissen im Ruhestand nicht einfach einstauben lassen. ... es tut richtig gut, die eigene berufliche Erfahrung für das Gemeinwohl einzusetzen.',
            explain: {
              en: 'Retired electrical engineer Gerd enjoys applying his 40 years of measurement skills for the public good in retirement.',
              ne: 'अवकाशप्राप्त प्राविधिक Gerd ले ४० वर्षको व्यावसायिक अनुभव समाजको हितमा लगाउन पाउँदा खुसी लागेको लेखेका छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer erlebt, dass gemeinsames Forschen bei Kindern anhaltende Neugier auf die Natur auslöst?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Schulprojekt-Wirkung',
              en: 'Classroom-impact match',
              ne: 'बालबालिकामा परेको प्रभाव चिन्ने',
            },
            evidence: 'Kinder, die sonst im Sachunterricht kaum aufhorchten, beobachten seitdem ganz von selbst blühende Wiesen und stellen neugierige Fragen zu Lebensräumen.',
            explain: {
              en: 'Primary teacher Maren describes how even usually quiet pupils now observe meadows on their own and ask curious questions about habitats.',
              ne: 'पुतली गन्ने परियोजनापछि कक्षामा खासै नबोल्ने केटाकेटीले पनि आफैँ प्रकृति नियाल्ने र जिज्ञासा राख्ने गरेको अनुभव शिक्षिका Maren को हो।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer nutzt frei zugängliche Bürgerdaten, um im Studium große regionale Auswertungen durchzuführen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Hochschul-Kontext-Match',
              en: 'Student-analysis match',
              ne: 'विद्यार्थीको अनुसन्धान फाइदा चिन्ने प्रश्न',
            },
            evidence: 'Auch an kleineren Hochschulen ohne teure Messflotte können wir Studierende plötzlich langfristige Trends über hunderte Kilometer hinweg kostenlos auswerten.',
            explain: {
              en: 'Master’s student Lakshmi Shrestha explains how open citizen databases let students at smaller universities analyze long-term regional water trends free of charge.',
              ne: 'महँगो उपकरण नभएका साना कलेजका विद्यार्थीले पनि खुला नागरिक डाटाबाट ठूलो क्षेत्रको विश्लेषण नि:शुल्क गर्न सक्ने कुरा लक्ष्मी श्रेष्ठले बताएकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer lobt, dass genaue Beobachter vor Ort Phänomene bemerken, die automatischen Geräten entgehen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sensor-Stichwort-Falle (c vs. d)',
              en: 'Sensor-overlap trap',
              ne: 'सेन्सर शब्दमा झुक्किने जाल',
            },
            evidence: 'Immer wieder entdecken aufmerksame Freiwillige lokale Besonderheiten wie ungewöhnliche Kältesenken, die unsere automatischen Satellitensensoren schlicht übersehen.',
            explain: {
              en: 'Dr. Fellner stresses that attentive volunteers catch local anomalies like frost pockets that automated satellite sensors miss.',
              ne: 'स्याटेलाइट सेन्सरले छुटाउने स्थानीय विशेषता (जस्तै असामान्य चिसो खाल्डा) सचेत स्वयंसेवकले पत्ता लगाउने कुरा Dr. Fellner ले तारिफ गरेका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer hat durch einen Aushang in einer Bücherei erstmals zu einem Messnetzwerk gefunden?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Dr. Markus Fellner' },
              { key: 'd', label: 'd', text: 'Gerd' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Detail-Ortsangabe',
              en: 'Specific discovery-channel detail',
              ne: 'जानकारी पाएको ठ्याक्कै माध्यम चिन्ने',
            },
            evidence: 'Auf mein erstes lokales Gewässerprojekt bin ich ganz zufällig über einen bunten Aushang in unserer Stadtbibliothek gestoßen.',
            explain: {
              en: 'In her very first sentence, Lakshmi Shrestha notes that she stumbled across her first local water-monitoring project via a colorful notice in the city library.',
              ne: 'आफ्नो पहिलो स्थानीय जल मापन परियोजनाबारे सहरको पुस्तकालयको सूचना पाटीबाट थाहा पाएको लक्ष्मी श्रेष्ठले सुरुमै लेखेकी छन्।',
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
          'Sie lesen in einem Wissenschaftsmagazin einen Artikel über den Erfolg von Wissenschaftspodcasts. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Lange Zeit galten naturwissenschaftliche Vorträge außerhalb der Hörsäle als trockene Nische für wenige Fachleute.“ → passt vor den Kontrast „Heute jedoch …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wissenschaft auf die Ohren: Warum Forschungspodcasts neue Brücken bauen',
            subhead: 'Ausführliche Audiogespräche holen komplexe Forschung aus den Laboren in den Alltag – und verändern den Ton der Vermittlung',
            paragraphs: [
              {
                de: 'Lange Zeit galten naturwissenschaftliche Vorträge außerhalb der Hörsäle als trockene Nische für wenige Fachleute. Heute jedoch erreichen deutschsprachige Wissenschaftspodcasts Woche für Woche Millionen Zuhörerinnen und Zuhörer beim Kochen, Joggen oder Pendeln. [10] Gerade in unübersichtlichen Krisenzeiten suchen viele Menschen bewusst nach ruhigen, vertiefenden Einordnungen statt nach hektischen Dreißig-Sekunden-Schlagzeilen.',
                marks: [
                  ['Millionen Zuhörerinnen und Zuhörer beim Kochen, Joggen oder Pendeln', 'clue'],
                  ['suchen viele Menschen bewusst nach ruhigen, vertiefenden Einordnungen', 'clue'],
                ],
              },
              {
                de: 'Medienforscher erklären die besondere Wirkung dieses Formats vor allem mit der Kraft der menschlichen Stimme. Anders als in kompakten Zeitungsmeldungen hört das Publikum hier nicht bloß das fertige Endergebnis, sondern auch das Zögern, Nachfragen und schrittweise Erklären echter Forschender. [11] Genau diese hörbare Offenheit baut Berührungsängste ab und macht greifbar, dass Wissenschaft kein fertiges Dogma, sondern ein lebendiger Suchprozess ist.',
                marks: [
                  ['auch das Zögern, Nachfragen und schrittweise Erklären echter Forschender', 'clue'],
                  ['Genau diese hörbare Offenheit baut Berührungsängste ab', 'answer'],
                ],
              },
              {
                de: 'Besonders beliebt sind deshalb Formate, in denen eine neugierige Moderatorin und ein Gast aus dem Labor auf Augenhöhe miteinander sprechen. Wann immer ein sperriger Fachbegriff fällt, hakt die Fragestellerin sofort ein und bittet um ein anschauliches Bild aus dem Alltag. [12] So entstehen Gespräche, denen sowohl interessierte Laien als auch Fachkollegen aus benachbarten Disziplinen mühelos folgen können.',
                marks: [
                  ['hakt die Fragestellerin sofort ein und bittet um ein anschauliches Bild aus dem Alltag', 'clue'],
                  ['denen sowohl interessierte Laien als auch Fachkollegen aus benachbarten Disziplinen mühelos folgen können', 'answer'],
                ],
              },
              {
                de: 'Gleichzeitig bringt die niedrige Einstiegshürde der Podcast-Welt auch eine klare Kehrseite mit sich. Da heute praktisch jeder mit einem bezahlbaren Mikrofon eine eigene Sendung ins Netz stellen kann, tummeln sich neben seriösen Redaktionen auch zahlreiche selbst ernannte Experten mit zweifelhaften Behauptungen. [13] Umso wichtiger wird es für Zuhörende, regelmäßig zu prüfen, wer hinter einer Sendung steht und ob nachprüfbare Originalquellen angegeben werden.',
                marks: [
                  ['tummeln sich neben seriösen Redaktionen auch zahlreiche selbst ernannte Experten mit zweifelhaften Behauptungen', 'clue'],
                  ['Umso wichtiger wird es für Zuhörende, regelmäßig zu prüfen', 'answer'],
                ],
              },
              {
                de: 'Für die Hochschulen selbst haben sich gut gemachte Audioreihen inzwischen als wertvolles Schaufenster erwiesen. Manche junge Arbeitsgruppen berichten, dass sich talentierte Masterstudierende und sogar ausländische Gastforschende erst nach dem Hören einer Folge auf eine freie Stelle beworben haben. [14] Dennoch beklagen viele kommunikationsfreudige Wissenschaftlerinnen, dass der hohe Zeitaufwand für Recherche und Schnitt bei der Bewertung ihrer Karriere bislang kaum anerkannt wird.',
                marks: [
                  ['erst nach dem Hören einer Folge auf eine freie Stelle beworben haben', 'clue'],
                  ['Dennoch beklagen viele kommunikationsfreudige Wissenschaftlerinnen', 'answer'],
                ],
              },
              {
                de: 'Am Ende ersetzen Podcasts weder das konzentrierte Lesen von Fachbüchern noch den direkten Austausch im Seminarraum. Sie eröffnen jedoch eine niederschwellige Eingangstür für Menschen, die sonst kaum Kontakt zu Forschungseinrichtungen hätten. [15] Wer auf dem Weg zur Arbeit plötzlich versteht, wie Batteriezellen altern oder wie Gletscher das Trinkwasser sichern, begegnet wichtigen Zukunftsdebatten deutlich besser informiert.',
                marks: [
                  ['eröffnen jedoch eine niederschwellige Eingangstür', 'clue'],
                  ['begegnet wichtigen Zukunftsdebatten deutlich besser informiert', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Gute Öffentlichkeitsarbeit stärkt also nicht nur das gesellschaftliche Verständnis, sondern hilft den Instituten ganz praktisch bei der Nachwuchsgewinnung.',
              },
              {
                key: 'b',
                de: 'Durch dieses unmittelbare Nachhaken verschwindet die künstliche Mauer zwischen akademischer Fachsprache und normalem Alltagsdenken.',
              },
              {
                key: 'c',
                de: 'Bereits in den fünfziger Jahren verfolgten Familien sonntags gemeinsam klassische Hörspiele vor dem großen Röhrenradio.',
              },
              {
                key: 'd',
                de: 'Bemerkenswert daran ist, dass nicht nur Studierende einschalten, sondern quer durch alle Altersgruppen ein breites Publikum zuhört.',
              },
              {
                key: 'e',
                de: 'Auf diese Weise verwandelt sich beiläufiges Hören im Alltag in eine wirksame Grundlage für demokratische Meinungsbildung.',
              },
              {
                key: 'f',
                de: 'Zudem erhöhen viele kommerzielle Musikplattformen derzeit ihre monatlichen Gebühren für werbefreie Familienabos.',
              },
              {
                key: 'g',
                de: 'Wenn Forscherinnen dabei ganz offen einräumen, welche Fragen bislang noch ungelöst sind, wirkt das überraschend vertrauenerweckend.',
              },
              {
                key: 'h',
                de: 'Ohne eine unabhängige Fachredaktion im Hintergrund lässt sich seriöse Analyse für Laien auf den ersten Blick kaum von bloßer Meinung unterscheiden.',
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
              de: 'Publikums-Brücke („daran“)',
              en: 'Audience-reference link',
              ne: 'श्रोता प्रसंग जोड्ने पुल',
            },
            evidence: 'erreichen deutschsprachige Wissenschaftspodcasts Woche für Woche Millionen Zuhörerinnen und Zuhörer ... [10] Gerade in unübersichtlichen Krisenzeiten suchen viele Menschen bewusst',
            explain: {
              en: 'Sentence d (“Bemerkenswert daran … breites Publikum”) refers back to the millions of listeners and bridges smoothly to “viele Menschen” in the next sentence.',
              ne: 'वाक्य d को “Bemerkenswert daran” र “breites Publikum” ले अघिल्ला लाखौँ श्रोतालाई लगत्तै आउने “viele Menschen” सँग सहजै जोड्छ।',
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
              de: 'Referenz-Anker („diese hörbare Offenheit“)',
              en: 'Pronoun-anchor lock',
              ne: '“diese hörbare Offenheit” संकेत मिलान',
            },
            evidence: 'das Zögern, Nachfragen und schrittweise Erklären echter Forschender. [11] Genau diese hörbare Offenheit baut Berührungsängste ab',
            explain: {
              en: 'Sentence g (“ganz offen einräumen, welche Fragen bislang noch ungelöst sind”) directly unlocks the phrase “Genau diese hörbare Offenheit” right after [11].',
              ne: 'वाक्य g मा वैज्ञानिकले नसुल्झेका प्रश्न खुलस्त स्वीकार्ने कुरा छ, जुन लगत्तै आउने “Genau diese hörbare Offenheit” सँग ठ्याक्कै मिल्छ।',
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
              de: 'Wortwiederholungs-Anker (einhaken → Nachhaken)',
              en: 'Lexical-echo anchor',
              ne: 'शब्द-जडान (einhaken → Nachhaken) मिलान',
            },
            evidence: 'hakt die Fragestellerin sofort ein und bittet um ein anschauliches Bild aus dem Alltag. [12] So entstehen Gespräche',
            explain: {
              en: 'Sentence b (“Durch dieses unmittelbare Nachhaken”) picks up “hakt … sofort ein” and explains how removing jargon leads into “So entstehen Gespräche”.',
              ne: 'वाक्य b को “dieses unmittelbare Nachhaken” ले अघिल्लो “hakt sofort ein” समातेर प्राविधिक भाषाको पर्खाल हट्ने कुरा लगत्तैको “So entstehen Gespräche” मा जोड्छ।',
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
              de: 'Problem-Folge-Kette („Umso wichtiger“)',
              en: 'Problem-to-advice bridge',
              ne: 'समस्या र सुझाव जोड्ने क्रम',
            },
            evidence: 'selbst ernannte Experten mit zweifelhaften Behauptungen. [13] Umso wichtiger wird es für Zuhörende, regelmäßig zu prüfen',
            explain: {
              en: 'Sentence h explains why lay listeners cannot easily separate solid analysis from opinion without editorial oversight, motivating “Umso wichtiger …” right after.',
              ne: 'वाक्य h ले स्वतन्त्र सम्पादकीय जाँचबिना विश्लेषण र निजी विचार छुट्याउन गाह्रो हुने बताउँछ, जसले लगत्तैको “Umso wichtiger” को कारण खोल्छ।',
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
              de: 'Folgerung-vor-Kontrast („also“ → „Dennoch“)',
              en: 'Summary-before-contrast check',
              ne: 'निष्कर्षपछि विपरीत मोड (“also” → “Dennoch”)',
            },
            evidence: 'erst nach dem Hören einer Folge auf eine freie Stelle beworben haben. [14] Dennoch beklagen viele kommunikationsfreudige Wissenschaftlerinnen',
            explain: {
              en: 'Sentence a (“Nachwuchsgewinnung”) summarizes the recruitment benefit from the preceding sentence and sets up the contrast “Dennoch beklagen …” after [14].',
              ne: 'वाक्य a ले नयाँ प्रतिभा तान्ने फाइदा (“Nachwuchsgewinnung”) समेटेर लगत्तैको “Dennoch” को विपरीत मोड तयार पार्छ।',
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
              de: 'Ablenker-Ausschluss (c & f)',
              en: 'Off-topic distractor check',
              ne: 'अप्रासंगिक वाक्य (c र f) हटाउने जाँच',
            },
            evidence: 'niederschwellige Eingangstür für Menschen ... [15] Wer auf dem Weg zur Arbeit plötzlich versteht',
            explain: {
              en: 'Sentence e (“Auf diese Weise … demokratische Meinungsbildung”) bridges the low-threshold entryway to informed civic debates in the closing sentence. Sentences c (1950s radio plays) and f (music subscription fees) are distractors.',
              ne: 'वाक्य e ले दैनिक सुन्ने बानी लोकतान्त्रिक धारणा बनाउने आधार बन्ने बताउँछ। वाक्य c (१९५० को रेडियो नाटक) र f (संगीत शुल्क) प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Wandel bei wissenschaftlichen Fachzeitschriften und Open Access. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Offenes Wissen oder neue Schranken? Der Umbruch bei wissenschaftlichen Fachzeitschriften',
            subhead: 'Der Wechsel zu Open Access soll Forschungsergebnisse weltweit frei lesbar machen – doch neue Gebührenmodelle werfen Gerechtigkeitsfragen auf',
            paragraphs: [
              {
                de: 'Jahrzehntelang funktionierte das Geschäft mit wissenschaftlichem Wissen nach einem ungewöhnlichen Muster, über das außerhalb der Hochschulen kaum jemand sprach. Lange bevor knappe Landeshaushalte oder digitale Plattformen den Bibliotheksalltag veränderten, wuchs an Universitäten der Unmut über die Preispolitik großer Wissenschaftsverlage. Hochschulbibliotheken mussten nämlich gleich doppelt zahlen: Erst finanziert die Öffentlichkeit Gehälter, Labore und unbezahlte Gutachterarbeit, und anschließend verlangen kommerzielle Verlage enorm hohe Abonnementgebühren, damit dieselben Institute ihre eigenen Forschungsergebnisse überhaupt wieder lesen dürfen.',
                marks: [
                  ['Lange bevor knappe Landeshaushalte oder digitale Plattformen den Bibliotheksalltag veränderten', 'trap'],
                  ['mussten nämlich gleich doppelt zahlen: Erst finanziert die Öffentlichkeit Gehälter, Labore und unbezahlte Gutachterarbeit, und anschließend verlangen kommerzielle Verlage enorm hohe Abonnementgebühren', 'answer'],
                ],
              },
              {
                de: 'Um diese Bezahlschranken aufzubrechen, setzen Förderorganisationen heute massiv auf „Open Access“: Jeder fertige Artikel soll weltweit ohne Kosten im Internet abrufbar sein. Die Wissenschaftssoziologin Dr. Miriam Sager bewertet die Entwicklung dennoch differenziert. Dass Ärztinnen, Lehrkräfte oder Bürgerinnen nun freien Einblick in aktuelle Studien erhalten, sei zwar ein echter Fortschritt. Solange große Verlage die Kosten jedoch einfach umdrehen und von den Autorinnen mehrere tausend Euro Veröffentlichungsgebühr kassieren, werden Forschende aus einkommensschwächeren Ländern und kleinen Geisteswissenschaften systematisch vom Publizieren ausgeschlossen.',
                marks: [
                  ['bewertet die Entwicklung dennoch differenziert', 'clue'],
                  ['zwar ein echter Fortschritt', 'trap'],
                  ['werden Forschende aus einkommensschwächeren Ländern und kleinen Geisteswissenschaften systematisch vom Publizieren ausgeschlossen', 'answer'],
                ],
              },
              {
                de: 'Einen deutlich gerechteren Ausweg erprobt seit zwei Jahren ein Verbund europäischer Universitätsbibliotheken mit dem Modell „Diamond Open Access“. Dabei entstehen weder für das lesende Publikum noch für die einreichenden Forschungsteams Gebühren, weil die technische Plattform direkt aus festen öffentlichen Grundmitteln getragen wird. Entgegen manchen Befürchtungen sank die fachliche Messlatte dadurch keineswegs; im Gegenteil stieg die Bereitschaft erfahrener Gutachterinnen, Manuskripte für gemeinnützige Fachblätter sorgfältig zu prüfen.',
                marks: [
                  ['entstehen weder für das lesende Publikum noch für die einreichenden Forschungsteams Gebühren, weil die technische Plattform direkt aus festen öffentlichen Grundmitteln getragen wird', 'answer'],
                  ['sank die fachliche Messlatte dadurch keineswegs', 'trap'],
                ],
              },
              {
                de: 'Gleichzeitig nutzen unseriöse Anbieter die weltweite Nachfrage nach schnellen Veröffentlichungen rücksichtslos aus. Zahlreiche Wissenschaftsethiker warnen eindringlich vor sogenannten Raubzeitschriften, die gegen rasche Gebühren nahezu jeden eingereichten Text ohne seriöse Fachprüfung ins Netz stellen. Ihre größte Sorge gilt dabei weniger einzelnen getäuschten Nachwuchskräften als vielmehr dem gesellschaftlichen Schaden: Sobald ungeprüfte Schein-Studien im Deckmantel seriöser Wissenschaft zitiert werden, vergiften sie politische Debatten und untergraben das Vertrauen in echte Forschung.',
                marks: [
                  ['weniger einzelnen getäuschten Nachwuchskräften', 'trap'],
                  ['Sobald ungeprüfte Schein-Studien im Deckmantel seriöser Wissenschaft zitiert werden, vergiften sie politische Debatten und untergraben das Vertrauen in echte Forschung', 'answer'],
                ],
              },
              {
                de: 'Welches Potenzial verantwortungsvoll organisierte Offenheit entfaltet, zeigt eine gemeinsame Datenbank von Kliniken in Zürich, München und Kathmandu zur Antibiotika-Forschung. Alle beteiligten Teams veröffentlichen dort ihre geprüften Messprotokolle und auch fehlgeschlagene Therapieansätze komplett lizenzfrei. Dadurch erkennen Krankenhäuser in Südasien wie in Mitteleuropa deutlich schneller neue Resistenzen, während ein unabhängiger Fachbeirat weiterhin streng über Datenschutz und methodische Standards wacht.',
                marks: [
                  ['erkennen Krankenhäuser in Südasien wie in Mitteleuropa deutlich schneller neue Resistenzen', 'answer'],
                  ['während ein unabhängiger Fachbeirat weiterhin streng über Datenschutz und methodische Standards wacht', 'trap'],
                ],
              },
              {
                de: 'Die Erfahrungen der letzten Jahre machen deutlich, dass bloße Kostenfreiheit allein noch kein faires Wissenssystem garantiert. Weder das alte Modell geschlossener Konzern-Abos noch ein kommerzieller Gebührenwettlauf unter Autorinnen wird dem Auftrag öffentlich geförderter Forschung gerecht. Nur wenn freier Zugang mit gemeinschaftlich getragenen Plattformen und verlässlicher Qualitätsprüfung verbunden wird, bleibt wissenschaftliches Wissen ein echtes Gut für alle.',
                marks: [
                  ['Weder das alte Modell geschlossener Konzern-Abos noch ein kommerzieller Gebührenwettlauf', 'clue'],
                  ['Nur wenn freier Zugang mit gemeinschaftlich getragenen Plattformen und verlässlicher Qualitätsprüfung verbunden wird', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was löste laut dem ersten Absatz den wachsenden Ärger der Universitäten über große Verlage aus?',
            options: [
              { key: 'a', label: 'a', text: 'Dass staatliche Bibliotheken durch digitale Plattformen überflüssig wurden.' },
              { key: 'b', label: 'b', text: 'Dass die Öffentlichkeit Forschung finanzierte und danach erneut hohe Abopreise zahlen musste.' },
              { key: 'c', label: 'c', text: 'Dass Verlage zu wenig Geld für die Gehälter externer Gutachter bezahlten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Before-that timeline trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'mussten nämlich gleich doppelt zahlen: Erst finanziert die Öffentlichkeit Gehälter, Labore und unbezahlte Gutachterarbeit, und anschließend verlangen kommerzielle Verlage enorm hohe Abonnementgebühren',
            explain: {
              en: 'Digital platforms arrived later; the outrage stemmed from paying twice—funding research and review publicly, then paying steep commercial subscription fees to read it back.',
              ne: 'डिजिटल प्लेटफर्म त धेरै पछि आएका हुन्; मुख्य आक्रोश सार्वजनिक पैसाले अनुसन्धान गरेर आफ्नै लेख पढ्न फेरि महँगो शुल्क तिर्नुपर्दाको दोहोरो मारप्रति थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie schätzt die Soziologin Dr. Miriam Sager das derzeit verbreitete Open-Access-Bezahlmodell ein?',
            options: [
              { key: 'a', label: 'a', text: 'Es öffnet den Lesezugang, sperrt aber finanzschwächere Forschende beim Veröffentlichen aus.' },
              { key: 'b', label: 'b', text: 'Es löst alle Ungleichheiten zwischen reichen und ärmeren Forschungseinrichtungen.' },
              { key: 'c', label: 'c', text: 'Es bringt für Ärztinnen und Bürgerinnen im Alltag keinerlei spürbaren Nutzen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zwar-jedoch-Nuance',
              en: 'Concession-contrast nuance',
              ne: '“zwar … jedoch” सन्तुलित धारणा',
            },
            evidence: 'Dass Ärztinnen, Lehrkräfte oder Bürgerinnen nun freien Einblick in aktuelle Studien erhalten, sei zwar ein echter Fortschritt. Solange große Verlage die Kosten jedoch einfach umdrehen und von den Autorinnen mehrere tausend Euro Veröffentlichungsgebühr kassieren, werden Forschende aus einkommensschwächeren Ländern und kleinen Geisteswissenschaften systematisch vom Publizieren ausgeschlossen.',
            explain: {
              en: 'Dr. Sager acknowledges free reading as real progress, yet warns that high author fees lock out researchers from lower-income nations and smaller humanities fields.',
              ne: 'नि:शुल्क पढ्न पाउनु राम्रो प्रगति भए पनि लेखकसँग हजारौँ युरो शुल्क लिँदा गरिब देश र साना विषयका अनुसन्धानकर्ता प्रकाशनबाटै वञ्चित हुने Dr. Sager को मूल्यांकन छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Was kennzeichnet das Modell „Diamond Open Access“ laut dem dritten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Geringere fachliche Anforderungen im Gegenzug für schnellere Veröffentlichung.' },
              { key: 'b', label: 'b', text: 'Finanzierung der Plattform über niedrige Lesegebühren der Studierenden.' },
              { key: 'c', label: 'c', text: 'Weder Lesende noch Autorinnen zahlen Gebühren, da öffentliche Mittel die Plattform tragen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Widerlegte-Befürchtung-Falle',
              en: 'Refuted-fear distractor trap',
              ne: 'गलत साबित भएको डरको जाल',
            },
            evidence: 'Dabei entstehen weder für das lesende Publikum noch für die einreichenden Forschungsteams Gebühren, weil die technische Plattform direkt aus festen öffentlichen Grundmitteln getragen wird.',
            explain: {
              en: 'Quality standards did not drop (“sank … keineswegs”) and readers pay nothing: public baseline funding covers the platform so both readers and authors pay zero fees.',
              ne: 'गुणस्तर पटक्कै घटेन; सार्वजनिक आधारभूत बजेटले प्लेटफर्म चलाउने भएकाले पाठक र लेखक दुवैले कुनै शुल्क तिर्नुपर्दैन।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was befürchten Wissenschaftsethiker angesichts sogenannter Raubzeitschriften am stärksten?',
            options: [
              { key: 'a', label: 'a', text: 'Dass einzelne junge Forschende ihr privates Geld verlieren.' },
              { key: 'b', label: 'b', text: 'Dass ungeprüfte Schein-Studien öffentliche Debatten verfälschen und Vertrauen zerstören.' },
              { key: 'c', label: 'c', text: 'Dass klassische Fachverlage zu viele Manuskripte ablehnen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-als-vielmehr-Falle',
              en: '“Less X than Y” priority trap',
              ne: 'मुख्य चिन्ता छुट्याउने जाल',
            },
            evidence: 'Ihre größte Sorge gilt dabei weniger einzelnen getäuschten Nachwuchskräften als vielmehr dem gesellschaftlichen Schaden: Sobald ungeprüfte Schein-Studien im Deckmantel seriöser Wissenschaft zitiert werden, vergiften sie politische Debatten und untergraben das Vertrauen in echte Forschung.',
            explain: {
              en: 'They worry less about individual tricked junior scholars (“weniger …”) than about unchecked pseudoscientific papers poisoning public debate and eroding trust in real science.',
              ne: 'व्यक्तिगत ठगीभन्दा पनि नजाँचिएका नक्कली अध्ययनलाई वैज्ञानिक प्रमाण मानेर फैलाउँदा सार्वजनिक बहस बिग्रने र वास्तविक विज्ञानप्रतिको विश्वास टुट्ने उनीहरूको मुख्य चिन्ता हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Welchen Erfolg beschreibt das Beispiel der gemeinsamen Antibiotika-Datenbank?',
            options: [
              { key: 'a', label: 'a', text: 'Die Kliniken verzichten vollständig auf unabhängige Kontrollen von Datenschutz und Methoden.' },
              { key: 'b', label: 'b', text: 'Es werden dort ausschließlich erfolgreiche Behandlungsansätze aus Europa gesammelt.' },
              { key: 'c', label: 'c', text: 'Kliniken in verschiedenen Weltregionen erkennen neue Resistenzen durch offene Protokolle schneller.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenteil-Detail-Falle',
              en: 'Opposite-detail trap',
              ne: 'उल्टो विवरणको जाल',
            },
            evidence: 'Alle beteiligten Teams veröffentlichen dort ihre geprüften Messprotokolle und auch fehlgeschlagene Therapieansätze komplett lizenzfrei. Dadurch erkennen Krankenhäuser in Südasien wie in Mitteleuropa deutlich schneller neue Resistenzen',
            explain: {
              en: 'An independent board still watches privacy and standards strictly (killing a), and failed approaches are shared too (killing b). Open sharing helps hospitals in South Asia and Europe spot resistance faster.',
              ne: 'स्वतन्त्र समितिले गोपनीयता र मापदण्ड कडाइका साथ हेर्छ र असफल उपचार पनि राखिन्छ; खुला प्रोटोकलले दक्षिण एसिया र युरोपका अस्पताललाई नयाँ प्रतिरोध छिटो चिन्न सघाउँछ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Zu welchem Fazit gelangt der Artikel im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Freier Zugang gelingt nur zusammen mit gemeinschaftlichen Plattformen und verlässlicher Prüfung.' },
              { key: 'b', label: 'b', text: 'Kostenloser Lesezugang allein reicht aus, um dauerhafte Fairness sicherzustellen.' },
              { key: 'c', label: 'c', text: 'Das frühere System teurer Verlagsabos sollte unverändert wieder eingeführt werden.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weder-noch-Fazit',
              en: 'Balanced-conclusion check',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Nur wenn freier Zugang mit gemeinschaftlich getragenen Plattformen und verlässlicher Qualitätsprüfung verbunden wird, bleibt wissenschaftliches Wissen ein echtes Gut für alle.',
            explain: {
              en: 'The closing rejects both old paywalls and commercial author-fee races, concluding that free access works only alongside community-funded platforms and reliable quality review.',
              ne: 'पुरानो महँगो शुल्क र लेखकसँग असुलिने प्रतिस्पर्धा दुवै अस्वीकार गर्दै सामुदायिक प्लेटफर्म र भरपर्दो गुणस्तर जाँच सँगै भए मात्र खुला पहुँच सफल हुन्छ भन्ने निष्कर्ष छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten moderne Methoden der Pflanzenzüchtung in der Landwirtschaft stärker genutzt werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag d).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand befürchtet, dass der Einsatz neuer Züchtungstechnik davon ablenkt, die Ursachen der Klimakrise direkt zu bekämpfen.',
          options: [],
          answer: 'd (Martin, 52)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Moderne Pflanzenzüchtung in der Landwirtschaft',
            cards: [
              {
                key: 'a',
                title: 'Clara (27)',
                meta: 'Kommentar a',
                de: 'Ich befürworte präzise gezüchtete Sorten ganz klar aus Umweltschutzgründen. Wenn Kartoffeln oder Weizen von Natur aus widerstandsfähiger gegen Pilzbefall und Trockenheit sind, müssen Landwirte spürbar weniger chemische Spritzmittel ausbringen – und genau das entlastet Insekten sowie unser Grundwasser enorm.',
                marks: [
                  ['aus Umweltschutzgründen', 'clue'],
                  ['spürbar weniger chemische Spritzmittel ausbringen – und genau das entlastet Insekten sowie unser Grundwasser enorm', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jörg (44)',
                meta: 'Kommentar b',
                de: 'Als Bio-Landwirt bereitet mir vor allem das praktische Nebeneinander auf den Feldern große Sorgen. Wind und Bienen halten sich schließlich nicht an Grundstücksgrenzen. Ohne strenge Abstandsregeln und klare Haftung bei eingetragenen Pollen könnten ökologische Höfe ihre Zertifizierung und damit ihre wirtschaftliche Grundlage verlieren.',
                marks: [
                  ['praktische Nebeneinander auf den Feldern', 'clue'],
                  ['könnten ökologische Höfe ihre Zertifizierung und damit ihre wirtschaftliche Grundlage verlieren', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Fatima (34)',
                meta: 'Kommentar c',
                de: 'Mir sind in dieser Debatte beide Lager viel zu laut und zu wenig sachlich. Statt pauschaler Angstparolen oder schneller Freigaben brauchen wir staatlich finanzierte, unabhängige Langzeitstudien zu ökologischen Nebenwirkungen, bevor eine neue Sorte aufs Feld kommt – den Gutachten der Saatguthersteller allein vertraue ich nicht.',
                marks: [
                  ['beide Lager viel zu laut', 'clue'],
                  ['staatlich finanzierte, unabhängige Langzeitstudien zu ökologischen Nebenwirkungen, bevor eine neue Sorte aufs Feld kommt', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Martin (52)',
                meta: 'Kommentar d · Beispiel (0)',
                de: 'Die Hoffnung auf vermeintliche Wunderpflanzen aus dem Labor lenkt leider gefährlich vom eigentlichen Kern ab. Anstatt die Klimakrise und riesige Monokulturen konsequent an der Wurzel anzugehen, verspricht man der Politik eine bequeme technische Abkürzung.',
                marks: [
                  ['lenkt leider gefährlich vom eigentlichen Kern ab', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Lukas (21)',
                meta: 'Kommentar e',
                de: 'Früher war ich gegenüber neuen Labormethoden ehrlich gesagt ziemlich misstrauisch. Im vergangenen Herbst besuchten wir mit der Berufsschule jedoch ein Forschungsgewächshaus und sahen direkt neben normalem Weizen eine neu gezüchtete Linie, die vier Wochen ohne Regen kräftig grün blieb. Dieser anschauliche Vergleich hat meine Haltung grundlegend verändert.',
                marks: [
                  ['Früher war ich gegenüber neuen Labormethoden ehrlich gesagt ziemlich misstrauisch', 'clue'],
                  ['Dieser anschauliche Vergleich hat meine Haltung grundlegend verändert', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Ingrid (61)',
                meta: 'Kommentar f',
                de: 'Dass gezielte Züchtung bei Extremwetter Vorteile bieten kann, will ich gar nicht grundsätzlich bestreiten. Für mich steht jedoch eine Bedingung über allem: Jedes Lebensmittel aus neuen genetischen Verfahren muss auf der Verpackung eindeutig gekennzeichnet bleiben, damit wir im Laden selbstbestimmt entscheiden können.',
                marks: [
                  ['will ich gar nicht grundsätzlich bestreiten', 'trap'],
                  ['Jedes Lebensmittel aus neuen genetischen Verfahren muss auf der Verpackung eindeutig gekennzeichnet bleiben, damit wir im Laden selbstbestimmt entscheiden können', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Tobias (38)',
                meta: 'Kommentar g',
                de: 'Mir geht es beim Einkaufen vor allem darum, wieder häufiger frisch zu kochen statt teure Fertiggerichte mitzunehmen. Seit ich samstags auf dem Wochenmarkt saisonales Gemüse aus der Umgebung kaufe, werfen wir zu Hause kaum noch Lebensmittel weg und entdecken tolle alte Rezepte neu.',
                marks: [
                  ['wieder häufiger frisch zu kochen statt teure Fertiggerichte mitzunehmen', 'trap'],
                  ['auf dem Wochenmarkt saisonales Gemüse aus der Umgebung kaufe', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Sonja (48)',
                meta: 'Kommentar h',
                de: 'Wer die Geschichte der Landwirtschaft kennt, weiß, dass Menschen Wildpflanzen schon seit Jahrtausenden durch Kreuzungen und gezielte Auslese tiefgreifend verändert haben. Sinnvoller als eine pauschale Angst vor dem Labor wäre es deshalb, jede fertige Pflanzeneigenschaft nüchtern nach ihren konkreten Risiken und Chancen zu prüfen.',
                marks: [
                  ['dass Menschen Wildpflanzen schon seit Jahrtausenden durch Kreuzungen und gezielte Auslese tiefgreifend verändert haben', 'answer'],
                  ['jede fertige Pflanzeneigenschaft nüchtern nach ihren konkreten Risiken und Chancen zu prüfen', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer fürchtet wirtschaftliche Einbußen für Biobetriebe durch ungewollte Pollenübertragung von Nachbarfeldern?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Fatima' },
              { key: 'd', label: 'd', text: 'Martin' },
              { key: 'e', label: 'e', text: 'Lukas' },
              { key: 'f', label: 'f', text: 'Ingrid' },
              { key: 'g', label: 'g', text: 'Tobias' },
              { key: 'h', label: 'h', text: 'Sonja' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Öko-Perspektive-Trennung (a vs. b)',
              en: 'Eco-angle split (environment vs. organic farm)',
              ne: 'वातावरण र अर्गानिक फार्मको फरक चिन्ता',
            },
            evidence: 'Ohne strenge Abstandsregeln und klare Haftung bei eingetragenen Pollen könnten ökologische Höfe ihre Zertifizierung und damit ihre wirtschaftliche Grundlage verlieren.',
            explain: {
              en: 'Organic farmer Jörg (b) worries that wind- and bee-borne pollen drifting onto organic fields could cost organic farms their certification and livelihood.',
              ne: 'हावा र मौरीबाट परागकण उडेर आउँदा अर्गानिक फार्मको प्रमाणपत्र र आम्दानीकै आधार गुम्ने डर बायो किसान Jörg (b) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer besteht unabhängig von möglichen Vorteilen auf einer eindeutigen Produktkennzeichnung beim Einkauf?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Fatima' },
              { key: 'd', label: 'd', text: 'Martin' },
              { key: 'e', label: 'e', text: 'Lukas' },
              { key: 'f', label: 'f', text: 'Ingrid' },
              { key: 'g', label: 'g', text: 'Tobias' },
              { key: 'h', label: 'h', text: 'Sonja' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Einkauf-Stichwort-Falle (f vs. g)',
              en: 'Shopping-keyword split (labeling vs. cooking)',
              ne: 'किनमेल शब्दमा झुक्किने जाल (f बनाम g)',
            },
            evidence: 'Jedes Lebensmittel aus neuen genetischen Verfahren muss auf der Verpackung eindeutig gekennzeichnet bleiben, damit wir im Laden selbstbestimmt entscheiden können.',
            explain: {
              en: 'Tobias (g) talks only about fresh weekly-market cooking (the unused distractor). Ingrid (f) insists every product made with new genetic techniques must remain clearly labeled.',
              ne: 'Tobias (g) बजारको ताजा तरकारी पकाउने कुरा मात्र गर्छन्; Ingrid (f) ले चाहिँ नयाँ प्रविधिबाट बनेका हरेक खाद्यवस्तुको प्याकेटमा स्पष्ट लेबल हुनुपर्छ भन्ने अडान राखेकी छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer sieht in widerstandsfähigen Sorten eine Chance, den Einsatz chemischer Spritzmittel und Umweltschäden zu verringern?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Fatima' },
              { key: 'd', label: 'd', text: 'Martin' },
              { key: 'e', label: 'e', text: 'Lukas' },
              { key: 'f', label: 'f', text: 'Ingrid' },
              { key: 'g', label: 'g', text: 'Tobias' },
              { key: 'h', label: 'h', text: 'Sonja' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Pro-Umwelt-Argument-Suche',
              en: 'Environmental-benefit match',
              ne: 'वातावरणीय फाइदाको तर्क पहिचान',
            },
            evidence: 'müssen Landwirte spürbar weniger chemische Spritzmittel ausbringen – und genau das entlastet Insekten sowie unser Grundwasser enorm.',
            explain: {
              en: 'Clara (a) supports precision-bred crops specifically for environmental protection: less pesticide spraying relieves insects and groundwater.',
              ne: 'बलियो जातले रासायनिक विषादी घटाउने र त्यसले कीराफट्याङ्ग्रा तथा भूमिगत पानी जोगाउने वातावरणीय तर्क Clara (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer fordert vor der Freigabe neuer Sorten staatlich finanzierte, von Herstellern unabhängige Sicherheitsprüfungen?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Fatima' },
              { key: 'd', label: 'd', text: 'Martin' },
              { key: 'e', label: 'e', text: 'Lukas' },
              { key: 'f', label: 'f', text: 'Ingrid' },
              { key: 'g', label: 'g', text: 'Tobias' },
              { key: 'h', label: 'h', text: 'Sonja' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Prüfung-Stichwort-Falle (c vs. h)',
              en: 'Testing-angle split (independent studies vs. trait-by-trait)',
              ne: 'परीक्षणको माग छुट्याउने जाल (c बनाम h)',
            },
            evidence: 'brauchen wir staatlich finanzierte, unabhängige Langzeitstudien zu ökologischen Nebenwirkungen, bevor eine neue Sorte aufs Feld kommt – den Gutachten der Saatguthersteller allein vertraue ich nicht.',
            explain: {
              en: 'Fatima (c) distrusts reports paid by seed producers alone and calls for publicly funded independent long-term ecological studies prior to field approval.',
              ne: 'बीउ उत्पादक कम्पनीको रिपोर्टमा मात्र भर नपरी सरकारी बजेटमा स्वतन्त्र दीर्घकालीन सुरक्षा अध्ययन हुनुपर्छ भन्ने माग Fatima (c) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer hat seine ursprünglich kritische Meinung durch eine eigene Beobachtung im Gewächshaus geändert?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Fatima' },
              { key: 'd', label: 'd', text: 'Martin' },
              { key: 'e', label: 'e', text: 'Lukas' },
              { key: 'f', label: 'f', text: 'Ingrid' },
              { key: 'g', label: 'g', text: 'Tobias' },
              { key: 'h', label: 'h', text: 'Sonja' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Meinungswechsel-Erlebnis',
              en: 'Changed-mind personal visit',
              ne: 'प्रत्यक्ष अवलोकनपछि धारणा बदलिएको अनुभव',
            },
            evidence: 'Früher war ich gegenüber neuen Labormethoden ehrlich gesagt ziemlich misstrauisch. ... Dieser anschauliche Vergleich hat meine Haltung grundlegend verändert.',
            explain: {
              en: 'Lukas (e) admits he used to distrust lab breeding until seeing drought-tolerant wheat staying green for four rainless weeks at a research greenhouse.',
              ne: 'पहिले शंकालु रहेका Lukas (e) ले रिसर्च ग्रिनहाउसमा पानीबिना चार हप्ता हरियो रहेको गहुँ आफ्नै आँखाले देखेपछि धारणा बदलेको बताएका छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer verweist auf die lange Geschichte menschlicher Züchtung und rät zu einer sachlichen Einzelfallprüfung?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Fatima' },
              { key: 'd', label: 'd', text: 'Martin' },
              { key: 'e', label: 'e', text: 'Lukas' },
              { key: 'f', label: 'f', text: 'Ingrid' },
              { key: 'g', label: 'g', text: 'Tobias' },
              { key: 'h', label: 'h', text: 'Sonja' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Tobias g)',
              en: 'Off-topic distractor check (Tobias g)',
              ne: 'प्रसंगबाहिरको कमेन्ट (g) बाट जोगिने',
            },
            evidence: 'dass Menschen Wildpflanzen schon seit Jahrtausenden durch Kreuzungen und gezielte Auslese tiefgreifend verändert haben. Sinnvoller als eine pauschale Angst vor dem Labor wäre es deshalb, jede fertige Pflanzeneigenschaft nüchtern nach ihren konkreten Risiken und Chancen zu prüfen.',
            explain: {
              en: 'Sonja (h) cites thousands of years of crop breeding and advises evaluating each resulting plant trait calmly on its own merits. (Tobias g is the unused comment about weekly-market cooking.)',
              ne: 'Sonja (h) ले हजारौँ वर्षदेखि मानिसले बालीमा सुधार गर्दै आएको सम्झाउँदै हरेक गुणलाई सन्तुलित रूपमा जाँच्न सुझाएकी छन्। (Tobias g बाँकी रहने अप्रासंगिक कमेन्ट हो।)',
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
          'Sie lesen Auszüge aus der Labor-Sicherheitsordnung eines Forschungsinstituts. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Labor-Sicherheitsordnung des Instituts für Angewandte Biowissenschaften (Auszug)',
            subhead: 'Verbindliche Schutz- und Verhaltensvorschriften für Studierende, Gastforschende und Laborpersonal',
            paragraphs: [
              {
                de: '(28) · Beim Betreten sämtlicher Experimentierräume sind durchgehend geschlossene Baumwollkittel, festes geschlossenes Schuhwerk sowie beim Umgang mit Flüssigkeiten geeignete Schutzbrillen und chemikalienbeständige Handschuhe zu tragen; lange Haare müssen zusammengebunden sein. Das Essen, Trinken, Aufbewahren von Lebensmitteln sowie das Auftragen von Kosmetika ist in allen Laborbereichen ausnahmslos untersagt. Vor dem Verlassen des Labors ist die Schutzkleidung am Ausgang abzulegen.',
                marks: [
                  ['geschlossene Baumwollkittel, festes geschlossenes Schuhwerk sowie beim Umgang mit Flüssigkeiten geeignete Schutzbrillen und chemikalienbeständige Handschuhe', 'answer'],
                  ['Das Essen, Trinken, Aufbewahren von Lebensmitteln sowie das Auftragen von Kosmetika ist in allen Laborbereichen ausnahmslos untersagt', 'answer'],
                  ['Schutzkleidung am Ausgang abzulegen', 'clue'],
                ],
              },
              {
                de: '(29) · Organische Lösungsmittel, Säuren, Schwermetalllösungen sowie biologische Probenreste dürfen keinesfalls über das normale Waschbecken entsorgt werden. Sie sind strikt nach Stoffgruppen getrennt in den dafür vorgesehenen, vollständig beschrifteten Sicherheitskanistern zu sammeln und fortlaufend im digitalen Gefahrstoffprotokoll einzutragen. Sobald ein Sammelbehälter zu achtzig Prozent gefüllt ist, muss unverzüglich die zentrale Entsorgungsstelle des Campus über das Hausportal verständigt werden.',
                marks: [
                  ['dürfen keinesfalls über das normale Waschbecken entsorgt werden', 'clue'],
                  ['strikt nach Stoffgruppen getrennt in den dafür vorgesehenen, vollständig beschrifteten Sicherheitskanistern zu sammeln', 'answer'],
                  ['fortlaufend im digitalen Gefahrstoffprotokoll einzutragen', 'answer'],
                  ['die zentrale Entsorgungsstelle des Campus über das Hausportal verständigt werden', 'answer'],
                ],
              },
              {
                de: '(30) · Außerhalb der regulären Kernarbeitszeit zwischen achtzehn Uhr und sieben Uhr sowie an Wochenenden und Feiertagen gilt bei allen Tätigkeiten mit Gefahrstoffen, offenen Flammen oder Hochspannungsgeräten ein striktes Alleinarbeitsverbot. Notwendige Messreihen in diesen Zeiträumen erfordern entweder die ständige Anwesenheit einer zweiten unterwiesenen Fachperson im selben Trakt oder eine vorab schriftlich genehmigte Ausnahmeregelung der Laborleitung mit halbstündiger Kontrollmeldung an die Campus-Sicherheitswache.',
                marks: [
                  ['Außerhalb der regulären Kernarbeitszeit zwischen achtzehn Uhr und sieben Uhr sowie an Wochenenden und Feiertagen', 'answer'],
                  ['striktes Alleinarbeitsverbot', 'clue'],
                  ['die ständige Anwesenheit einer zweiten unterwiesenen Fachperson', 'answer'],
                  ['vorab schriftlich genehmigte Ausnahmeregelung der Laborleitung', 'clue'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Trennung, Dokumentation und Entsorgung von Gefahrstoffen' },
              { key: 'b', de: 'Kleiderordnung für internationale Konferenzen und Festvorträge' },
              { key: 'c', de: 'Nutzung privater Laptops im geschützten Institutsnetzwerk' },
              { key: 'd', de: 'Fluchtwege und Sammelplätze im Falle eines Feueralarms' },
              { key: 'e', de: 'Schutzkleidung und Hygienevorschriften im Laborbereich' },
              { key: 'f', de: 'Bestellverfahren und Budgetfreigabe für neue Laborchemikalien' },
              { key: 'g', de: 'Anmeldung von Schulklassen für geführte Institutsbesichtigungen' },
              { key: 'h', de: 'Vorgaben für Laborarbeiten außerhalb der regulären Dienstzeiten' },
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
              de: 'Kleider-Stichwort-Falle (b vs. e)',
              en: 'Clothing-keyword trap',
              ne: 'कपडा शब्दमा झुक्किने जाल (b बनाम e)',
            },
            evidence: 'geschlossene Baumwollkittel, festes geschlossenes Schuhwerk sowie ... Schutzbrillen und chemikalienbeständige Handschuhe ... Das Essen, Trinken, Aufbewahren von Lebensmitteln sowie das Auftragen von Kosmetika ist in allen Laborbereichen ausnahmslos untersagt.',
            explain: {
              en: 'Paragraph (28) specifies protective lab gear (coats, goggles, gloves, closed shoes) plus hygiene bans on food, drink, and cosmetics — matching heading e. Heading b is a trap about conference dress codes.',
              ne: 'अनुच्छेद (28) ले ल्याबभित्र लगाउने सुरक्षा पोसाक र खाने-पिउने तथा शृङ्गार निषेध गर्ने सरसफाइ नियम बताउँछ, जुन शीर्षक e सँग मिल्छ। शीर्षक b सम्मेलनको पोसाकबारे जाल हो।',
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
            answer: 'a',
            trapTag: {
              de: 'Chemikalien-Stichwort-Falle (a vs. f)',
              en: 'Chemicals-keyword trap (disposal vs. ordering)',
              ne: 'रसायन व्यवस्थापन र खरिद बीचको जाल (a बनाम f)',
            },
            evidence: 'strikt nach Stoffgruppen getrennt in den dafür vorgesehenen, vollständig beschrifteten Sicherheitskanistern zu sammeln und fortlaufend im digitalen Gefahrstoffprotokoll einzutragen. ... die zentrale Entsorgungsstelle des Campus',
            explain: {
              en: 'Paragraph (29) covers all three parts of heading a: separating chemical/biological waste, logging it in the digital hazardous-materials log, and contacting campus disposal. Heading f invents ordering and budgets.',
              ne: 'अनुच्छेद (29) ले जोखिमपूर्ण रसायन छुट्याउने, डिजिटल लगमा टिप्ने र सुरक्षित व्यवस्थापन गर्ने तीनै नियम समेट्छ (शीर्षक a)। शीर्षक f मा किनमेल र बजेटको गलत कुरा छ।',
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
              de: 'Flamme-Stichwort-Falle (d vs. h)',
              en: 'Fire-keyword trap',
              ne: '“आगो” शब्दमा झुक्किने जाल (d बनाम h)',
            },
            evidence: 'Außerhalb der regulären Kernarbeitszeit zwischen achtzehn Uhr und sieben Uhr sowie an Wochenenden und Feiertagen gilt ... ein striktes Alleinarbeitsverbot.',
            explain: {
              en: 'Paragraph (30) regulates working outside regular core hours (evenings, weekends, holidays) via the no-solo-work rule and written security check-ins — matching heading h. Heading d latches onto “offene Flammen” to invent evacuation routes.',
              ne: 'अनुच्छेद (30) ले नियमित समयबाहिर बेलुका र बिदाको दिनमा एक्लै काम गर्न नपाइने र सुरक्षा जाँचका नियम बताउँछ (शीर्षक h)। शीर्षक d आगो शब्द देखेर झुक्याउने जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein Online-Wissenschaftsportal zum Thema „Öffentlich finanzierte Forschung frei für alle zugänglich machen (Open Access)?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, ob öffentlich finanzierte Forschungsergebnisse kostenlos für alle zugänglich sein sollten.',
            en: 'State your opinion on whether publicly funded research findings should be free for everyone to access.',
            ne: 'सार्वजनिक बजेटबाट भएको अनुसन्धानको नतिजा सबैका लागि नि:शुल्क खुला हुनुपर्छ कि पर्दैन आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum wissenschaftliche Artikel bisher häufig hinter teuren Bezahlschranken verschwinden.',
            en: 'Give reasons why scientific articles have often been locked behind expensive paywalls.',
            ne: 'वैज्ञानिक लेखहरू अहिलेसम्म किन महँगा पेवालभित्र सीमित रहने गरेका छन् भन्ने कारण खुलाउनुहोस्।',
          },
          {
            de: 'Nennen Sie mögliche Risiken oder Nachteile eines offenen Veröffentlichungssystems.',
            en: 'Mention possible risks or downsides of an open publishing system.',
            ne: 'खुला प्रकाशन प्रणालीका सम्भावित जोखिम वा बेफाइदाहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Beschreiben Sie, wie ein fairer und verlässlicher Zugang zu wissenschaftlichem Wissen gestaltet werden könnte.',
            en: 'Describe how fair and reliable access to scientific knowledge could be organized.',
            ne: 'वैज्ञानिक ज्ञानमा निष्पक्ष र भरपर्दो पहुँच कसरी मिलाउन सकिन्छ वर्णन गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets addressed clearly with concrete arguments and examples. Writing under 75 words (<50%) results in 0 points.',
            ne: 'चारै बुँदा ठोस तर्क र उदाहरणसहित समेटिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Balanced 4-paragraph layout with B2 connectors (“Da …”, “Einerseits … andererseits”, “Dennoch”, “Zusammenfassend”).',
            ne: 'चार सन्तुलित अनुच्छेद र “Da …”, “Einerseits … andererseits”, “Dennoch”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final word order in subordinate clauses, clean passive constructions, and reliable case endings.',
            ne: 'सहायक वाक्यको अन्तिम क्रिया, शुद्ध प्यासिभ संरचना र सही कारक विभक्ति।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 research vocabulary (“Bezahlschranken”, “Steuergelder”, “Publikationsgebühren”, “Qualitätssicherung”) rather than repeating “gut / teuer / wichtig”.',
            ne: '“gut / teuer / wichtig” नदोहोर्‍याई “Bezahlschranken”, “Steuergelder”, “Qualitätssicherung” जस्ता सटीक B2 शब्दावली।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über Wissenschaft und Gesellschaft spreche ich mich klar dafür aus, öffentlich finanzierte Forschungsergebnisse kostenlos zugänglich zu machen. Da Gehälter, Labore und Projekte ohnehin durch Steuergelder bezahlt werden, sollten neue Erkenntnisse allen Menschen weltweit offenstehen, statt nur wohlhabenden Instituten vorbehalten zu bleiben.

Dass Fachartikel bislang meist hinter hohen Bezahlschranken verschwinden, hat vor allem historische und wirtschaftliche Gründe. Einerseits dominieren wenige internationale Großverlage den Markt und verlangen enorme Abonnementpreise von Hochschulbibliotheken; andererseits hängt die berufliche Laufbahn junger Forschender noch stark vom Prestige dieser traditionsreichen Zeitschriften ab.

Dennoch birgt ein schlecht gestaltetes Open-Access-System spürbare Risiken. Wenn Verlage statt Lesegebühren tausende Euro von den Autorinnen fordern, geraten kleinere Institute und Forschende aus ärmeren Ländern massiv ins Hintertreffen. Zudem gefährden unseriöse Raubzeitschriften ohne echte Fachprüfung die Glaubwürdigkeit der Wissenschaft.

Für einen fairen und verlässlichen Zugang sollten Hochschulen und Fördergeber daher verstärkt gemeinnützige Plattformen direkt aus öffentlichen Mitteln finanzieren, die sowohl für Lesende als auch für Schreibende dauerhaft kostenfrei bleiben. Zusammenfassend gewinnt die gesamte Gesellschaft, wenn freies Wissen mit strenger unabhängiger Qualitätskontrolle verbunden wird.`,
          marks: [
            ['spreche ich mich klar dafür aus, öffentlich finanzierte Forschungsergebnisse kostenlos zugänglich zu machen', 'answer'],
            ['Da Gehälter, Labore und Projekte ohnehin durch Steuergelder bezahlt werden', 'clue'],
            ['Einerseits dominieren wenige internationale Großverlage den Markt', 'answer'],
            ['andererseits hängt die berufliche Laufbahn junger Forschender noch stark vom Prestige dieser traditionsreichen Zeitschriften ab', 'answer'],
            ['Dennoch birgt ein schlecht gestaltetes Open-Access-System spürbare Risiken', 'clue'],
            ['geraten kleinere Institute und Forschende aus ärmeren Ländern massiv ins Hintertreffen', 'answer'],
            ['verstärkt gemeinnützige Plattformen direkt aus öffentlichen Mitteln finanzieren', 'answer'],
            ['Zusammenfassend gewinnt die gesamte Gesellschaft, wenn freies Wissen mit strenger unabhängiger Qualitätskontrolle verbunden wird', 'clue'],
          ],
          why: {
            en: '172 words. Gives each of the 4 bullets its own focused paragraph, weaves natural B2 linking phrases (“Da …”, “Einerseits … andererseits”, “Dennoch”, “Zusammenfassend”) with sharp topic terms (“Bezahlschranken”, “Raubzeitschriften”, “gemeinnützige Plattformen”), and ends with a strong synthesis.',
            ne: '१७२ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेद दिइएको छ, B2 संयोजक (“Einerseits … andererseits”, “Dennoch”, “Zusammenfassend”) र सटीक वैज्ञानिक शब्दावलीले लेख एकदम प्रभावशाली बनेको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn alle Studien im Internet gratis sind. Forschung ist wichtig für die Menschen und heute sind viele Artikel viel zu teuer für normale Leute und Studenten.

Oft kosten die Texte Geld, weil die Verlage viel verdienen wollen und die Professoren dort schreiben müssen. Das ist nicht fair.

Manchmal gibt es auch Probleme, weil falsche Texte ins Internet kommen oder alles zu viel kostet. Deshalb sollte der Staat einfach alles bezahlen, dann können alle kostenlos lesen und die Wissenschaft wird besser.`,
          marks: [
            ['Ich finde es sehr gut', 'trap'],
            ['weil die Verlage viel verdienen wollen', 'clue'],
            ['Das ist nicht fair', 'trap'],
            ['einfach alles bezahlen, dann können alle kostenlos lesen und die Wissenschaft wird besser', 'trap'],
          ],
          why: {
            en: 'Only 85 words (well below the 150-word B2 benchmark), repeats simple A2/B1 words (“sehr gut”, “Leute”, “viel”, “alles”), treats risks and solutions vaguely in one thin paragraph, and lacks B2 connectors and topic precision.',
            ne: 'जम्मा ८५ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), साधारण शब्द (“sehr gut”, “Leute”, “alles”) दोहोरिएका छन्, जोखिम र समाधान एउटै छोटो अनुच्छेदमा सतही रूपमा सकिएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 clear blocks', ne: '१. ४ स्पष्ट अनुच्छेद बाँड्नुहोस्' },
            en: 'Plan ~40–45 words per bullet so you comfortably reach 165–185 words while covering every single prompt angle.',
            ne: 'हरेक बुँदामा ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Link ideas at B2 level', ne: '२. B2 संयोजकले जोड्नुहोस्' },
            en: 'Swap repetitive “weil / und / aber” patterns for “Da …”, “Einerseits … andererseits”, “Dennoch”, and “Zusammenfassend”.',
            ne: 'साधारण “weil / und / aber” को सट्टा “Da …”, “Einerseits … andererseits”, “Dennoch” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Check verbs & count', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Reserve 5 minutes at the end to verify >150 words, verb-final order after subordinate connectors, and noun capitalization.',
            ne: 'अन्तिम ५ मिनेटमा १५०+ शब्द, सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Das Institut für Stadtforschung und Ökologie (Leitung: Frau Dr. Petra Bergmann) sucht Freiwillige für ein sechsmonatiges Citizen-Science-Projekt zur Messung der städtischen Regen- und Trinkwasserqualität. Sie möchten sich gerne für die Mitarbeit bewerben, arbeiten jedoch montags und mittwochs nachmittags und benötigen nähere Informationen zu den verbindlichen Einführungsschulungen. Schreiben Sie eine formelle E-Mail an Frau Dr. Bergmann. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bedanken Sie sich höflich für die Auskunft und bitten Sie um eine kurze Rückmeldung.',
            en: 'Politely thank her for the information and ask for a brief reply. (Scrambled — put this 4th, right before signing off!)',
            ne: 'जानकारीको लागि शिष्टतापूर्वक धन्यवाद दिनुहोस् र छोटो जवाफ माग्नुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Begründen Sie Ihr Interesse am Projekt und nennen Sie relevante Erfahrungen oder Kenntnisse.',
            en: 'Explain why the project interests you and mention relevant skills or experience. (Put this 2nd, right after applying!)',
            ne: 'परियोजनामा किन रुचि छ र आफूसँग के अनुभव वा ज्ञान छ लेख्नुहोस्। (आवेदनपछि दोस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Erkundigen Sie sich nach den Terminen der Einführungsschulung und nennen Sie Ihre zeitlichen Einschränkungen.',
            en: 'Ask about the introductory training dates and explain your scheduling limits. (Put this 3rd, before closing!)',
            ne: 'परिचयात्मक तालिमको मिति सोध्नुहोस् र आफ्नो समयको सीमा खुलाउनुहोस्। (अन्त्यअघि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht und bewerben Sie sich für das Citizen-Science-Projekt.',
            en: 'State why you are writing and apply for the Citizen Science project. (Put this 1st, right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण खुलाउँदै Citizen Science परियोजनाको लागि आवेदन दिनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled note cards covered with concrete details (project, skills, Mon/Wed afternoon conflict, training inquiry). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड ठोस विवरणसहित समेटिनुपर्छ (आवेदन, अनुभव, सोम/बुध दिउँसोको व्यस्तता, तालिम सोधपुछ)। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Bewerbung → Motivation & Erfahrung → Rückfrage zu Schulungsterminen → Dank & Gruß) with polite Konjunktiv II.',
            ne: 'छरिएका कार्डलाई सही औपचारिक क्रममा मिलाउने (Betreff → आवेदन → अनुभव → तालिम सोधपुछ → धन्यवाद र बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean sentence structure.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Polite formal application language (“sich bewerben um”, “sorgfältige Dokumentation”, “Einführungsschulung”, “über eine kurze Rückmeldung freuen”).',
            ne: 'औपचारिक आवेदन शब्दावली (“sich bewerben um”, “sorgfältige Dokumentation”, “Einführungsschulung”, “Rückmeldung”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bewerbung für das Citizen-Science-Projekt „Städtische Wasserqualität“ – Rückfrage zu Schulungsterminen

Sehr geehrte Frau Dr. Bergmann,

mit großem Interesse habe ich Ihren Aufruf gelesen und möchte mich hiermit gerne für eine Mitarbeit an Ihrem sechsmonatigen Citizen-Science-Projekt zur Messung der städtischen Wasserqualität bewerben.

Da ich derzeit Umweltwissenschaften studiere und bereits im Labor Erfahrung mit Wasserproben sowie sorgfältiger Datendokumentation gesammelt habe, würde ich meine Kenntnisse sehr gerne praktisch für unsere Stadt einbringen.

Vor einer festen Zusage hätte ich jedoch eine kurze Rückfrage zu den verbindlichen Einführungsschulungen: Da ich montags und mittwochs nachmittags beruflich eingebunden bin, wäre ich Ihnen dankbar für eine Auskunft, ob alternativ Abend- oder Samstagstermine angeboten werden.

Für Ihre Mühe bedanke ich mich bereits im Voraus. Über eine kurze Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bewerbung für das Citizen-Science-Projekt „Städtische Wasserqualität“ – Rückfrage zu Schulungsterminen', 'clue'],
            ['möchte mich hiermit gerne für eine Mitarbeit an Ihrem sechsmonatigen Citizen-Science-Projekt zur Messung der städtischen Wasserqualität bewerben', 'answer'],
            ['Umweltwissenschaften studiere und bereits im Labor Erfahrung mit Wasserproben sowie sorgfältiger Datendokumentation gesammelt habe', 'answer'],
            ['Da ich montags und mittwochs nachmittags beruflich eingebunden bin, wäre ich Ihnen dankbar für eine Auskunft, ob alternativ Abend- oder Samstagstermine angeboten werden', 'answer'],
            ['Für Ihre Mühe bedanke ich mich bereits im Voraus. Über eine kurze Rückmeldung würde ich mich sehr freuen', 'answer'],
          ],
          why: {
            en: '130 words. Reorders the 4 scrambled cards cleanly (Card 4 → Card 2 → Card 3 → Card 1), opens with an exact Betreff and full title (“Frau Dr. Bergmann”), supports motivation with concrete lab skills, asks diplomatically in Konjunktiv II (“hätte ich … wäre ich Ihnen dankbar”) about evening or Saturday training alternatives, and closes formally.',
            ne: '१३० शब्द। छरिएका ४ कार्डलाई सही क्रममा (४ → २ → ३ → १) मिलाइएको छ, स्पष्ट Betreff र सही पदवी (“Frau Dr. Bergmann”) छ, ल्याब अनुभव र सोम/बुधको व्यस्तता खुलाउँदै शिष्ट Konjunktiv II मा वैकल्पिक तालिम समय सोधिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Bergmann,

vielen Dank schon mal für Ihre Antwort und schreiben Sie mir bald zurück. Ich finde Wasser sehr wichtig und mache gern bei Umweltprojekten mit. Wann genau sind die Kurse, denn ich kann manchmal nachmittags nicht? Ich möchte übrigens bei Ihrem Wasserprojekt mitarbeiten. Schicken Sie mir bitte schnell die Termine.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Bergmann', 'trap'],
            ['vielen Dank schon mal für Ihre Antwort', 'trap'],
            ['manchmal nachmittags nicht', 'trap'],
            ['Ich möchte übrigens bei Ihrem Wasserprojekt mitarbeiten', 'clue'],
            ['Schicken Sie mir bitte schnell die Termine', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 55 words (very close to the 50-word kill switch!). Follows the scrambled prompt order blindly (thanking before even applying!), drops the title “Dr.”, uses informal “Hallo / Liebe Grüße”, forgets concrete skills and specific days (“manchmal nachmittags”), and sounds pushy (“Schicken Sie mir bitte schnell”).',
            ne: 'जम्मा ५५ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा आवेदन नदिँदै धन्यवाद दिइएको छ, “Dr.” छुट्यो, “Hallo / Liebe Grüße” अनौपचारिक भयो, सोम/बुध दिन नखुलाई “manchmal” लेखियो र अन्तिम वाक्य आदेशात्मक छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Sort cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 scrambled cards before writing (1 Application → 2 Interest & skills → 3 Training inquiry & limits → 4 Thanks & reply request).',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम लेख्नुहोस् (१ आवेदन → २ रुचि र अनुभव → ३ तालिम सोधपुछ र समय सीमा → ४ धन्यवाद)।',
          },
          {
            label: { en: '2. Keep formal register', ne: '२. औपचारिक शैली जोगाउनुहोस्' },
            en: 'Use “Betreff:”, include academic titles (“Sehr geehrte Frau Dr. Bergmann,”), start the first sentence lowercase, and sign with full name.',
            ne: '“Betreff:”, पदवी (“Sehr geehrte Frau Dr. Bergmann,”), अल्पविरामपछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम लेख्नुहोस्।',
          },
          {
            label: { en: '3. Sound diplomatic', ne: '३. शिष्ट Konjunktiv II चलाउनुहोस्' },
            en: 'Replace imperative requests with polite Konjunktiv II (“hätte ich eine Rückfrage”, “wäre ich Ihnen dankbar”) and name exact busy days.',
            ne: 'आदेशात्मक वाक्यको सट्टा “hätte ich eine Rückfrage”, “wäre ich Ihnen dankbar” चलाउनुहोस् र व्यस्त दिन स्पष्ट लेख्नुहोस्।',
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
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum Thema „Wissenschaft verständlich vermitteln“. Beschreiben Sie verschiedene Möglichkeiten, stellen Sie eine Möglichkeit genauer dar, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden.',
        promptTitle: 'Thema: Wissenschaft verständlich vermitteln',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Wege, Forschung für ein breites Publikum verständlich zu erklären.',
            cue: 'Wissenschaftspodcasts · Science Slams · Tage der offenen Tür · Zusammenarbeit mit Schulen',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Aufbau, Zielgruppe, Aufwand und Alltagstauglichkeit).',
            cue: 'Fokus: zum Beispiel Wissenschaftspodcasts',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen dieser ausgewählten Form sachlich gegeneinander ab.',
            cue: 'Einerseits (kostenlos, flexibel, viel Tiefe) … andererseits (keine Live-Rückfragen, Quellenprüfung nötig)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein klares Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen interessanten Vortrag! Woran erkenne ich als Laie eigentlich, ob ein Wissenschaftspodcast wirklich seriös ist und keine Halbwahrheiten verbreitet?',
            en: 'Thanks for your interesting talk! As a layperson, how can I actually tell whether a science podcast is genuinely trustworthy and not spreading half-truths?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद! सामान्य श्रोताले कुनै विज्ञान पडकास्ट साँच्चै भरपर्दो छ र आधा-सत्य फैलाइरहेको छैन भनेर कसरी चिन्ने नि?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Schulz)',
            gender: 'female',
            de: 'Sollten Forschende Ihrer Meinung nach verpflichtend einen Teil ihrer Arbeitszeit für Öffentlichkeitsarbeit nutzen, oder geht das zu stark zulasten der eigentlichen Laborarbeit?',
            en: 'In your view, should researchers be required to spend part of their working time on public outreach, or does that take too much away from actual lab work?',
            ne: 'तपाईंको विचारमा वैज्ञानिकले आफ्नो कामको निश्चित समय जनचेतनामा अनिवार्य लगाउनुपर्छ, कि त्यसले वास्तविक ल्याबको काममा असर गर्छ?',
          },
          {
            speaker: 'Prüfer (Herr Hartmann)',
            gender: 'male',
            de: 'Welche Rolle könnten Schulen spielen, damit Jugendliche schon früh Freude an wissenschaftlichem Denken entwickeln?',
            en: 'What role could schools play so young people develop enthusiasm for scientific thinking early on?',
            ne: 'किशोरकिशोरीमा सानैदेखि वैज्ञानिक सोचप्रतिको रुचि जगाउन स्कुलहरूले कस्तो भूमिका खेल्न सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Wissenschaft verständlich vermitteln“ beleuchten. Da Forschung unseren Alltag bei Klima, Gesundheit und Technik direkt prägt, gibt es inzwischen ganz unterschiedliche Wege, komplexe Ergebnisse verständlich zu teilen: Man kann unterhaltsame Science Slams auf der Bühne besuchen, Tage der offenen Tür in Laboren anbieten, langfristig mit Schulen zusammenarbeiten oder ausführliche Wissenschaftspodcasts produzieren.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['unterhaltsame Science Slams auf der Bühne besuchen, Tage der offenen Tür in Laboren anbieten, langfristig mit Schulen zusammenarbeiten oder ausführliche Wissenschaftspodcasts produzieren', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die Wissenschaftspodcasts, weil sie im Alltag besonders leicht zugänglich sind. Meist unterhalten sich dabei eine neugierige Moderatorin und ein Gast aus der Forschung dreißig bis fünfzig Minuten lang über eine konkrete Studie. Sobald ein schwieriger Fachbegriff fällt, wird er sofort mit einem anschaulichen Beispiel aus dem täglichen Leben erklärt, und Hörerinnen können die Folge kostenlos in der Bahn oder beim Kochen verfolgen.',
            marks: [
              ['Genauer vorstellen möchte ich die Wissenschaftspodcasts', 'clue'],
              ['dreißig bis fünfzig Minuten lang über eine konkrete Studie', 'answer'],
              ['sofort mit einem anschaulichen Beispiel aus dem täglichen Leben erklärt', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieses Formats. Ein großer Vorteil besteht darin, dass Podcasts kostenfrei und ortsunabhängig erreichbar sind und deutlich mehr Raum für Hintergründe bieten als kurze Nachrichtenmeldungen. Auf der anderen Seite fehlt anders als beim Tag der offenen Tür das direkte Nachfragen vor Ort, und im freien Internet stehen seriöse Redaktionen neben ungeprüften Meinungskanälen. Zusammenfassend bilden Podcasts eine wunderbare Brücke, besonders wenn sie durch echte Begegnungen in Schulen und offenen Laboren ergänzt werden. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieses Formats', 'clue'],
              ['kostenfrei und ortsunabhängig erreichbar sind und deutlich mehr Raum für Hintergründe bieten', 'answer'],
              ['Auf der anderen Seite fehlt anders als beim Tag der offenen Tür das direkte Nachfragen vor Ort', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen interessanten Vortrag! Woran erkenne ich als Laie eigentlich, ob ein Wissenschaftspodcast wirklich seriös ist und keine Halbwahrheiten verbreitet?',
            marks: [
              ['ob ein Wissenschaftspodcast wirklich seriös ist', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr wichtige Frage! Ich achte dabei immer auf drei klare Merkmale: Erstens schaue ich ins Impressum, ob eine bekannte Hochschule oder eine unabhängige Wissenschaftsredaktion dahintersteht. Zweitens verlinken gute Podcasts die begutachteten Originalstudien direkt in der Folgenbeschreibung, und drittens benennen seriöse Fachleute ehrlich die Grenzen ihrer Daten, statt einfache Patentlösungen zu versprechen.',
            marks: [
              ['Das ist eine sehr wichtige Frage', 'clue'],
              ['ob eine bekannte Hochschule oder eine unabhängige Wissenschaftsredaktion dahintersteht', 'answer'],
              ['benennen seriöse Fachleute ehrlich die Grenzen ihrer Daten', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Dr. Schulz)',
            gender: 'female',
            de: 'Sollten Forschende Ihrer Meinung nach verpflichtend einen Teil ihrer Arbeitszeit für Öffentlichkeitsarbeit nutzen, oder geht das zu stark zulasten der eigentlichen Laborarbeit?',
            marks: [
              ['verpflichtend einen Teil ihrer Arbeitszeit für Öffentlichkeitsarbeit nutzen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Eine starre Pflicht für jede einzelne Person fände ich nicht sinnvoll, denn nicht jede hervorragende Laborforscherin fühlt sich vor einem Mikrofon wohl. Sinnvoller wäre es aus meiner Sicht, wenn größere Forschungsgruppen gemeinsam feste Zeit für Vermittlung einplanen, professionelle Wissenschaftsjournalistinnen einbinden und gutes Erklären endlich auch bei Bewerbungen und Beförderungen anerkennen.',
            marks: [
              ['Eine starre Pflicht für jede einzelne Person fände ich nicht sinnvoll', 'clue'],
              ['wenn größere Forschungsgruppen gemeinsam feste Zeit für Vermittlung einplanen', 'answer'],
              ['gutes Erklären endlich auch bei Bewerbungen und Beförderungen anerkennen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only crisp keywords during your 15-minute prep so you speak freely rather than reading off a sheet. Mark every section jump aloud (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and give structured 2–3 sentence replies to both partner and examiner questions.',
          ne: '१५ मिनेटको तयारीमा छोटा मुख्य शब्द मात्र टिप्नुहोस् ताकि कागज नहेरी स्वाभाविक बोल्न सकियोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा २–३ सुसंगत वाक्यमा जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split prep smartly', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword blocks for Teil 1 and keep 7 minutes for your Teil 2 debate arguments and compromise.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost each step', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Use clear transitions so examiners hear your overview, deep dive, balanced pros/cons, and conclusion effortlessly.',
            ne: 'परिचय, विस्तृत वर्णन, फाइदा-बेफाइदा र निष्कर्ष प्रस्ट छुट्टिने गरी संकेत शब्द प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Answer Q&A concretely', ne: '३. प्रश्नोत्तरमा ठोस जवाफ दिनुहोस्' },
            en: 'React naturally (“Das ist eine sehr wichtige Frage!”) and back up your answer with 2–3 concrete criteria or examples.',
            ne: '“Das ist eine sehr wichtige Frage!” भनेर सहज प्रतिक्रिया दिनुहोस् र २–३ ठोस उदाहरण वा कारणसहित जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten öffentliche Forschungsgelder vorrangig in direkt nutzbare Projekte fließen statt in freie Grundlagenforschung?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie deutlich Stellung, wie begrenzte öffentliche Forschungsmittel zwischen angewandten Projekten und freier Grundlagenforschung verteilt werden sollten.',
            cue: 'Meiner Überzeugung nach … / Ich halte eine einseitige Verlagerung für riskant …',
          },
          {
            head: '2. Dringende Krisen (Pro Anwendung)',
            prompt: 'Klimawandel, bezahlbare Energie und neue Therapien erfordern schnelle, spürbare Ergebnisse für Steuerzahlende.',
            cue: 'Konkreter Nutzen & Verantwortung',
          },
          {
            head: '3. Offene Entdeckungen (Pro Grundlagen)',
            prompt: 'Große Durchbrüche (Laser, Internet, moderne Impfstoffe) entstehen oft ungeplant · Schutz vor einseitigen Konzerninteressen.',
            cue: 'Langfristige Innovation & Unabhängigkeit',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Nehmen Sie die Bedenken Ihres Partners auf und einigen Sie sich auf eine ausgewogene Förderstrategie.',
            cue: 'Wie wäre folgender Mittelweg …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Aber wir stehen doch vor riesigen akuten Problemen wie der Klimakrise und steigenden Energiekosten! Sollten Steuergelder da nicht zuerst in Projekte fließen, die in fünf Jahren konkrete Lösungen liefern?',
            en: 'But we face huge urgent problems like the climate crisis and rising energy costs! Shouldn’t taxpayer money go first to projects that deliver concrete solutions within five years?',
            ne: 'तर हाम्रो अगाडि जलवायु संकट र बढ्दो ऊर्जा खर्चजस्ता ठूला तात्कालिक समस्या छन् नि! करदाताको पैसा पहिला ५ वर्षमै ठोस समाधान दिने परियोजनामा जानुपर्दैन र?',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Wie willst du denn der Öffentlichkeit erklären, dass Millionen in abstrakte Physik oder seltene Tiefsee-Bakterien fließen, obwohl niemand garantieren kann, ob jemals etwas Nützliches dabei herauskommt?',
            en: 'How do you explain to the public that millions go into abstract physics or rare deep-sea bacteria when nobody can guarantee anything useful will ever come out of it?',
            ne: 'कुनै उपयोगी नतिजा निस्कन्छ कि निस्कँदैन भन्ने ग्यारेन्टी नै नभएको अमूर्त भौतिकशास्त्र वा गहिरो समुद्रको ब्याक्टेरियामा करोडौँ खर्च भएको कुरा जनतालाई कसरी बुझाउने नि?',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Könnten nicht große Technologie- und Pharmaunternehmen die freie Grundlagenforschung übernehmen, damit der Staat sich auf dringende gesellschaftliche Anwendungen konzentriert?',
            en: 'Couldn’t large tech and pharmaceutical companies take over open basic research so the state can focus on urgent social applications?',
            ne: 'खुला आधारभूत अनुसन्धानको जिम्मा ठूला प्रविधि र औषधि कम्पनीलाई दिएर सरकार चाहिँ तात्कालिक सामाजिक उपयोगमा केन्द्रित हुन मिल्दैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Steigen wir direkt in unsere Streitfrage ein. Ich spreche mich klar dagegen aus, öffentliche Forschungsgelder überwiegend auf kurzfristig nutzbare Projekte zu verengen und die freie Grundlagenforschung zu kürzen. Die Geschichte der Wissenschaft zeigt nämlich immer wieder, dass gerade die größten praktischen Durchbrüche – vom Laser über moderne Speicherchips bis hin zu neuen Impfstoffen – ursprünglich aus reiner, zweckfreier Neugier entstanden sind.',
            marks: [
              ['Ich spreche mich klar dagegen aus, öffentliche Forschungsgelder überwiegend auf kurzfristig nutzbare Projekte zu verengen', 'answer'],
              ['gerade die größten praktischen Durchbrüche – vom Laser über moderne Speicherchips bis hin zu neuen Impfstoffen – ursprünglich aus reiner, zweckfreier Neugier entstanden sind', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Diese historischen Beispiele leuchten mir zwar ein, aber wir leben heute unter enormem Zeitdruck. Angesichts von Klimakrise, Antibiotikaresistenzen und knappen öffentlichen Kassen erwarten die Bürgerinnen und Bürger zu Recht, dass ihre Steuergelder vorrangig dort ankommen, wo innerhalb weniger Jahre messbare Lösungen entstehen.',
            marks: [
              ['Diese historischen Beispiele leuchten mir zwar ein, aber', 'clue'],
              ['wo innerhalb weniger Jahre messbare Lösungen entstehen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dein Hinweis auf die Dringlichkeit von Klima und Gesundheit ist absolut berechtigt – niemand möchte, dass wir akute Probleme verschlafen. Aber genau hier liegt ein Denkfehler bei der Verteilung: Bei anwendungsnahen Produkten investieren private Firmen ohnehin kräftig mit, weil sich bald Gewinne abzeichnen. Risikoreiche Grundlagenforschung ohne schnellen Profit finanziert hingegen fast nur der Staat – sparen wir dort, schneiden wir uns die Ideen für die nächsten zwanzig Jahre ab.',
            marks: [
              ['Dein Hinweis auf die Dringlichkeit von Klima und Gesundheit ist absolut berechtigt', 'clue'],
              ['Risikoreiche Grundlagenforschung ohne schnellen Profit finanziert hingegen fast nur der Staat', 'answer'],
              ['schneiden wir uns die Ideen für die nächsten zwanzig Jahre ab', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Stimmt, private Unternehmen denken oft nur bis zum nächsten Geschäftsbericht. Trotzdem bleibt meine Sorge, dass öffentliche Gelder manchmal in abgeschotteten Elfenbeintürmen versickern, ohne dass überhaupt geprüft wird, wie Erkenntnisse später in die Praxis gelangen können.',
            marks: [
              ['private Unternehmen denken oft nur bis zum nächsten Geschäftsbericht', 'clue'],
              ['in abgeschotteten Elfenbeintürmen versickern', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diesen Kritikpunkt nehme ich sehr ernst – Forschung muss verständlich Rechenschaft ablegen und Brücken in die Praxis bauen. Wie wäre folgender Kompromiss: Der Staat schützt einen festen Mindestanteil des Forschungsbudgets dauerhaft für freie Grundlagenforschung, richtet daneben aber gezielte Sonderprogramme für drängende Zukunftsaufgaben wie Klimaschutz und Medizin ein. Gleichzeitig verpflichten sich geförderte Institute zu regelmäßigem Austausch zwischen Grundlagenteams und Praxispartnern sowie zu offenen Ergebnisberichten für die Öffentlichkeit.',
            marks: [
              ['Diesen Kritikpunkt nehme ich sehr ernst', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['schützt einen festen Mindestanteil des Forschungsbudgets dauerhaft für freie Grundlagenforschung, richtet daneben aber gezielte Sonderprogramme für drängende Zukunftsaufgaben wie Klimaschutz und Medizin ein', 'answer'],
              ['regelmäßigem Austausch zwischen Grundlagenteams und Praxispartnern', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Das klingt nach einer richtig ausgewogenen Lösung! So sichern wir langfristige Freiheit für unerwartete Entdeckungen, vernachlässigen aber weder akute Krisen noch den praktischen Nutzen für die Gesellschaft. Darauf können wir uns bestens einigen.',
            marks: [
              ['Das klingt nach einer richtig ausgewogenen Lösung', 'clue'],
              ['Darauf können wir uns bestens einigen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top Goethe B2 Interaction marks come from directly responding to your partner’s latest point (“Dein Hinweis auf … ist absolut berechtigt”, “Diesen Kritikpunkt nehme ich sehr ernst”) before adding your counter-argument and negotiating a specific two-part compromise.',
          ne: 'साथीको भर्खरैको तर्क सीधै समातेर (“Dein Hinweis … ist absolut berechtigt”, “Diesen Kritikpunkt nehme ich sehr ernst”) प्रतिवाद गरे र अन्त्यमा स्पष्ट दुई-तर्फी सम्झौतामा पुगे B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prepare both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong points for your stance, 2 likely partner objections, and 1 realistic compromise during your 15-minute prep.',
            ne: 'तयारीमा आफ्नो पक्षका २ बलिया तर्क, साथीका २ सम्भावित आपत्ति र १ व्यावहारिक सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns to 30–40 seconds: validate one part of your partner’s point first, then pivot smoothly with “Aber …” or “Gleichzeitig …”.',
            ne: 'हरेक पालो ३०–४० सेकेन्डको राख्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि “Aber …” ले आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Nail the compromise', ne: '३. ठोस सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, open with “Wie wäre folgender Kompromiss …” and propose a concrete rule both sides can endorse.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर दुवै पक्ष सहमत हुने ठोस नियम प्रस्ताव गर्नुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_23
