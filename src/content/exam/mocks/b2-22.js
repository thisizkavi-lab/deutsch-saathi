// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 22
// Theme: Zivilgesellschaft & Demokratie (Ausgeloste Bürgerräte, Wahlalter ab 16, Ehrenamtliche Feuerwehr & Vereine, Online-Petitionen, Vereinssatzung & Mitgliederversammlung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_22 = {
  id: 'b2-22',
  level: 'b2',
  title: 'Übungssatz 22 · Zivilgesellschaft & Demokratie',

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
            prompt: 'Für den Besuch des jährlichen Ehrenamtstags im Rathaus ist ein Eintrittspreis zu zahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Was können Besucherinnen und Besucher am Infostand der Freiwilligenagentur direkt tun?',
            options: [
              { key: 'a', label: 'a', text: 'Einen eigenen gemeinnützigen Verein gründen.' },
              { key: 'b', label: 'b', text: 'Einen unverbindlichen Schnuppertermin bei lokalen Initiativen vereinbaren.' },
              { key: 'c', label: 'c', text: 'Fördergelder für das kommende Haushaltsjahr beantragen.' },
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
                speaker: 'Stefan',
                gender: 'male',
                de: 'Hast du schon gesehen, Miriam? Die Stadt will beim kommenden Bürgerhaushalt sämtliche öffentlichen Stadtteilforen abschaffen und alle Vorschläge nur noch über eine Abstimmungs-App sammeln.',
                marks: [
                  ['sämtliche öffentlichen Stadtteilforen abschaffen und alle Vorschläge nur noch über eine Abstimmungs-App sammeln', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ja, ich habe den Beschlussentwurf gestern im Amtsblatt gelesen. Dass man Ideen für neue Parkbänke oder Zebrastreifen schnell vom Sofa aus einreichen kann, finde ich grundsätzlich super. Trotzdem lehne ich es strikt ab, die persönlichen Versammlungen im Viertel komplett zu streichen. Ohne das direkte Gespräch im Gemeindesaal bleiben viele ältere Nachbarn außen vor, und Konflikte lassen sich per Klick eben nicht fair ausdiskutieren.',
                marks: [
                  ['Dass man Ideen für neue Parkbänke oder Zebrastreifen schnell vom Sofa aus einreichen kann, finde ich grundsätzlich super', 'trap'],
                  ['Trotzdem lehne ich es strikt ab, die persönlichen Versammlungen im Viertel komplett zu streichen', 'answer'],
                  ['bleiben viele ältere Nachbarn außen vor', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Stimmt genau. Mich ärgert an dem bisherigen Verfahren aber noch ein ganz anderer Punkt. Die bereitgestellte Summe von dreihunderttausend Euro reicht für kleinere Maßnahmen völlig aus, und die vierwöchige Einreichungsfrist finde ich ebenfalls angemessen. Was mir wirklich missfällt, ist, dass am Ende fast immer Projekte gewinnen, hinter denen professionelle Online-Kampagnen stehen, während dringende Anträge aus ruhigeren Wohngebieten untergehen.',
                marks: [
                  ['Die bereitgestellte Summe von dreihunderttausend Euro reicht für kleinere Maßnahmen völlig aus', 'trap'],
                  ['die vierwöchige Einreichungsfrist finde ich ebenfalls angemessen', 'trap'],
                  ['dass am Ende fast immer Projekte gewinnen, hinter denen professionelle Online-Kampagnen stehen, während dringende Anträge aus ruhigeren Wohngebieten untergehen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam unterstützt den Vorschlag, den Bürgerhaushalt künftig ausschließlich über eine App durchzuführen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einräumung-dann-Wende-Falle',
                  en: 'Concession-then-pivot trap',
                  ne: 'सुरुमा सकारात्मक कुरा गरेर पल्टिने जाल',
                },
                evidence: 'Trotzdem lehne ich es strikt ab, die persönlichen Versammlungen im Viertel komplett zu streichen.',
                explain: {
                  en: 'Miriam likes submitting ideas easily online, but right after “Trotzdem” she firmly rejects cancelling in-person neighborhood meetings.',
                  ne: 'Miriam लाई अनलाइनबाट विचार पठाउने सुविधा मन पर्छ, तर “Trotzdem” पछि उनी टोलका प्रत्यक्ष भेला पूरै हटाउने कुराको कडा विरोध गर्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was kritisiert Stefan am bisherigen Ablauf des Bürgerhaushalts am deutlichsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Das verfügbare Gesamtbudget ist viel zu gering bemessen.' },
                  { key: 'b', label: 'b', text: 'Gut beworbene Initiativen verdrängen leisere, aber dringende Vorschläge.' },
                  { key: 'c', label: 'c', text: 'Die Frist zum Einreichen neuer Projektideen ist zu knapp.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Cleared-details trap',
                  ne: 'ठीक छ भनी छाडिएका बुँदाको जाल',
                },
                evidence: 'dass am Ende fast immer Projekte gewinnen, hinter denen professionelle Online-Kampagnen stehen, während dringende Anträge aus ruhigeren Wohngebieten untergehen.',
                explain: {
                  en: 'Stefan says the €300,000 budget is enough and the four-week deadline is fine. His complaint is that slick online campaigns crowd out urgent proposals from quieter districts.',
                  ne: 'Stefan ले बजेट र चार हप्ताको समय दुवै ठीक छ भन्छन्। उनको मुख्य गुनासो व्यावसायिक अनलाइन प्रचार गर्ने योजनाले शान्त क्षेत्रका आवश्यक प्रस्ताव ओझेलमा पार्छ भन्ने हो।',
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
                de: 'Guten Tag! Ich interessiere mich für den Eintritt in die Freiwillige Feuerwehr hier im Ort. Stimmt es, dass man vor dem Grundkurs schon eine handwerkliche Ausbildung abgeschlossen haben muss?',
                marks: [
                  ['vor dem Grundkurs schon eine handwerkliche Ausbildung abgeschlossen haben muss', 'trap'],
                ],
              },
              {
                speaker: 'Frau Demir',
                gender: 'female',
                de: 'Nein, das ist ein weit verbreiteter Irrtum. Unser Einführungskurs richtet sich ausdrücklich an Quereinsteiger ohne technische Vorkenntnisse und verteilt sich kompakt auf zwei Wochenenden im Frühjahr. Alle nötigen Handgriffe üben wir Schritt für Schritt gemeinsam auf dem Übungshof.',
                marks: [
                  ['Unser Einführungskurs richtet sich ausdrücklich an Quereinsteiger ohne technische Vorkenntnisse und verteilt sich kompakt auf zwei Wochenenden im Frühjahr', 'answer'],
                ],
              },
              {
                speaker: 'Herr Kowalski',
                gender: 'male',
                de: 'Das klingt hervorragend! Mein siebzehnjähriger Sohn würde auch gern mitmachen, arbeitet aber in seiner Ausbildung oft im Schichtdienst. Soll er direkt bei den regulären abendlichen Einsatzübungen einsteigen oder lieber im Förderverein Spenden sammeln?',
                marks: [
                  ['bei den regulären abendlichen Einsatzübungen einsteigen', 'trap'],
                  ['im Förderverein Spenden sammeln', 'trap'],
                ],
              },
              {
                speaker: 'Frau Demir',
                gender: 'female',
                de: 'Für echte Einsätze mit schwerem Atemschutz muss er ohnehin erst achtzehn werden, und reine Kassenarbeit im Förderverein findet er in dem Alter vermutlich recht trocken. Ich empfehle ihm stattdessen unsere flexible Jugend-Technikgruppe am Samstagvormittag – dort lernt er Fahrzeugtechnik und Erste Hilfe, und wer Schicht hat, kann problemlos einzelne Termine aussetzen.',
                marks: [
                  ['muss er ohnehin erst achtzehn werden', 'trap'],
                  ['findet er in dem Alter vermutlich recht trocken', 'trap'],
                  ['Ich empfehle ihm stattdessen unsere flexible Jugend-Technikgruppe am Samstagvormittag', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Für den Einführungskurs der Freiwilligen Feuerwehr sind keine technischen Vorkenntnisse erforderlich.',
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
                evidence: 'Unser Einführungskurs richtet sich ausdrücklich an Quereinsteiger ohne technische Vorkenntnisse',
                explain: {
                  en: 'Frau Demir calls the prior-trade requirement a common misconception and confirms the introductory course is specifically open to newcomers with no technical background.',
                  ne: 'Frau Demir ले प्राविधिक सीप चाहिन्छ भन्ने कुरा भ्रम मात्र हो भन्दै तालिम प्राविधिक अनुभव नभएका नयाँ मान्छेका लागि नै भएको बताउँछिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Möglichkeit empfiehlt Frau Demir für den siebzehnjährigen Sohn?',
                options: [
                  { key: 'a', label: 'a', text: 'Sofortige Teilnahme an abendlichen Übungen mit schwerem Atemschutz.' },
                  { key: 'b', label: 'b', text: 'Mitarbeit bei der Spendenverwaltung im örtlichen Förderverein.' },
                  { key: 'c', label: 'c', text: 'Einstieg in die samstägliche Jugend-Technikgruppe mit flexibler Teilnahme.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Ich empfehle ihm stattdessen unsere flexible Jugend-Technikgruppe am Samstagvormittag – dort lernt er Fahrzeugtechnik und Erste Hilfe, und wer Schicht hat, kann problemlos einzelne Termine aussetzen.',
                explain: {
                  en: 'Heavy breathing-gear drills require turning 18 and fundraising sounds too dry for a teenager; she recommends the flexible Saturday morning youth tech group instead.',
                  ne: 'कठिन अभ्यासको लागि १८ वर्ष पुग्नुपर्छ र चन्दा संकलन किशोरलाई पट्यारलाग्दो हुन सक्छ। त्यसैले उनले शनिबार बिहानको लचिलो युथ टेक्निकल ग्रुप सुझाउँछिन्।',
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
                de: 'In Erfurt sorgt ein ehrenamtliches Nachbarschafts-Reparaturcafé seit einigen Monaten für volle Tische. Unser Reporter Tobias Wendt hat die Gründerin besucht.',
                marks: [
                  ['ehrenamtliches Nachbarschafts-Reparaturcafé', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als die Initiative vor vier Jahren in einem kleinen Hinterhof startete, schraubten anfangs tatsächlich nur sechs pensionierte Handwerker einmal im Monat an kaputten Toastern und Fahrrädern. Inzwischen engagieren sich dort jedoch über dreißig Freiwillige aller Altersgruppen – darunter zahlreiche Auszubildende und Studierende – sodass die Werkstatt jetzt jede Woche geöffnet hat.',
                marks: [
                  ['schraubten anfangs tatsächlich nur sechs pensionierte Handwerker einmal im Monat', 'trap'],
                  ['Inzwischen engagieren sich dort jedoch über dreißig Freiwillige aller Altersgruppen – darunter zahlreiche Auszubildende und Studierende', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'An Ersatzteilen oder interessierten Gästen mangelt es dem Team übrigens überhaupt nicht. Am meisten verblüfft hat die Gründerin eine ganz andere Entwicklung: Viele Besucherinnen und Besucher bleiben nach der geglückten Reparatur bei einer Tasse Kaffee sitzen und planen dort gemeinsam Straßenfeste, Tauschbörsen oder neue Initiativen fürs Viertel.',
                marks: [
                  ['An Ersatzteilen oder interessierten Gästen mangelt es dem Team übrigens überhaupt nicht', 'trap'],
                  ['Am meisten verblüfft hat die Gründerin eine ganz andere Entwicklung: Viele Besucherinnen und Besucher bleiben nach der geglückten Reparatur bei einer Tasse Kaffee sitzen und planen dort gemeinsam Straßenfeste, Tauschbörsen oder neue Initiativen fürs Viertel', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Das Reparaturcafé wird bis heute ausschließlich von sechs pensionierten Handwerkern betrieben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfangs-vs.-Heute-Falle',
                  en: 'Start-vs.-now shift trap',
                  ne: 'सुरुको र अहिलेको अवस्थाको फरक जाल',
                },
                evidence: 'Inzwischen engagieren sich dort jedoch über dreißig Freiwillige aller Altersgruppen – darunter zahlreiche Auszubildende und Studierende',
                explain: {
                  en: 'Six retired craftspeople was only how it began four years ago (“anfangs”). Today over thirty volunteers of all ages, including trainees and students, keep it open weekly.',
                  ne: '६ जना अवकाशप्राप्त मिस्त्री त चार वर्षअघि सुरु गर्दा मात्र थिए। अहिले ३० भन्दा बढी सबै उमेरका स्वयंसेवक (प्रशिक्षार्थी र विद्यार्थीसमेत) सहभागी छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welche Entwicklung hat die Gründerin des Reparaturcafés am stärksten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Gäste bleiben nach dem Reparieren da und starten gemeinsam neue Stadtteilprojekte.' },
                  { key: 'b', label: 'b', text: 'Die Werkstatt findet immer schwerer passende Ersatzteile für Elektrogeräte.' },
                  { key: 'c', label: 'c', text: 'Die Zahl der Besucherinnen und Besucher geht seit Monaten deutlich zurück.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Viele Besucherinnen und Besucher bleiben nach der geglückten Reparatur bei einer Tasse Kaffee sitzen und planen dort gemeinsam Straßenfeste, Tauschbörsen oder neue Initiativen fürs Viertel.',
                explain: {
                  en: 'There is no shortage of spare parts or guests (ruling out b and c). What amazed the founder is that guests stay over coffee to launch new neighborhood projects together.',
                  ne: 'पार्टपुर्जा वा पाहुनाको कुनै कमी छैन (b र c गलत)। मर्मत सकिएपछि पनि पाहुनाहरू कफी पिउँदै बसेर टोलका नयाँ कार्यक्रम योजना बनाएको देखेर उनी छक्क परिन्।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Sag mal, Lakshmi, ich habe gesehen, dass du die Online-Petition für sicherere Radwege am Bahnhof unterschrieben hast. Ich dachte, du hättest dem ganzen politischen Engagement im Netz abgeschworen?',
                marks: [
                  ['dem ganzen politischen Engagement im Netz abgeschworen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Bloß vagen Massenaufrufen ohne klare Forderung, Jan! Wenn eine lokale Petition aber überprüfbare Zahlen nennt, einen konkreten Ausschuss im Stadtrat anspricht und mit einem Gespräch vor Ort verbunden ist, unterschreibe ich nach wie vor gern. Übrigens, was wurde eigentlich aus deiner eigenen Unterschriftensammlung gegen die Schließung des Stadtteilbads?',
                marks: [
                  ['Wenn eine lokale Petition aber überprüfbare Zahlen nennt, einen konkreten Ausschuss im Stadtrat anspricht', 'clue'],
                  ['unterschreibe ich nach wie vor gern', 'answer'],
                ],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Die habe ich vorgestern überraschend beendet. An Unterstützung hat es wirklich nicht gemangelt – wir hatten nach zehn Tagen schon über viertausend Stimmen, und auch die Debatte in den Kommentaren blieb erfreulich sachlich. Der Grund war viel schlichter: Der Finanzausschuss hat bereits letzte Woche überraschend die Gelder für eine vollständige Sanierung bewilligt, sodass unsere Forderung schneller erfüllt war als gedacht.',
                marks: [
                  ['wir hatten nach zehn Tagen schon über viertausend Stimmen', 'trap'],
                  ['die Debatte in den Kommentaren blieb erfreulich sachlich', 'trap'],
                  ['Der Finanzausschuss hat bereits letzte Woche überraschend die Gelder für eine vollständige Sanierung bewilligt, sodass unsere Forderung schneller erfüllt war als gedacht', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi unterstützt weiterhin lokale Online-Petitionen, wenn diese sachlich begründet und klar adressiert sind.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bedingungs-Genauigkeit',
                  en: 'Conditional-stance precision',
                  ne: 'सर्तसहितको धारणा चिन्ने प्रश्न',
                },
                evidence: 'Wenn eine lokale Petition aber überprüfbare Zahlen nennt, einen konkreten Ausschuss im Stadtrat anspricht und mit einem Gespräch vor Ort verbunden ist, unterschreibe ich nach wie vor gern.',
                explain: {
                  en: 'Lakshmi only avoids vague mass petitions; she still happily signs local petitions backed by verifiable facts and aimed at a specific city council committee.',
                  ne: 'लक्ष्मीले अस्पष्ट अभियान मात्र छाडेकी हुन्; भरपर्दो तथ्य र नगर समितिलाई स्पष्ट सम्बोधन गरिएको स्थानीय पिटिसनमा उनी अझै पनि खुसीसाथ हस्ताक्षर गर्छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat Jan seine eigene Unterschriftensammlung vorzeitig beendet?',
                options: [
                  { key: 'a', label: 'a', text: 'Es kamen innerhalb von zehn Tagen zu wenige Unterschriften zusammen.' },
                  { key: 'b', label: 'b', text: 'Die Stadt hatte die Mittel für die Renovierung bereits freigegeben.' },
                  { key: 'c', label: 'c', text: 'Die Diskussion in den Online-Kommentaren wurde zu aggressiv.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Der Finanzausschuss hat bereits letzte Woche überraschend die Gelder für eine vollständige Sanierung bewilligt, sodass unsere Forderung schneller erfüllt war als gedacht.',
                explain: {
                  en: 'He collected over 4,000 signatures and comments stayed civil (ruling out a and c). He stopped because the finance committee already approved full renovation funds.',
                  ne: 'चार हजारभन्दा बढी हस्ताक्षर जम्मा भएको थियो र कमेन्ट पनि सभ्य थिए। वित्त समितिले पहिले नै मर्मत बजेट पास गरिसकेकाले माग पूरा भएर अभियान टुंग्याइएको हो।',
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
                de: 'Zum Schluss noch ein Hinweis für junge Menschen ab sechzehn Jahren: Die Landeszentrale für politische Bildung veranstaltet am kommenden Samstag eine offene Demokratie-Werkstatt für Erstwählerinnen und Erstwähler. Leiterin Katrin Albrecht stellt das Programm vor.',
                marks: [
                  ['offene Demokratie-Werkstatt für Erstwählerinnen und Erstwähler', 'clue'],
                ],
              },
              {
                speaker: 'Frau Albrecht',
                gender: 'female',
                de: 'Manche Jugendliche zögern bei der Anmeldung, weil sie glauben, man müsse schon politisches Vorwissen besitzen oder in einer Jugendpartei aktiv sein. Das ist selbstverständlich überhaupt nicht nötig: Die Teilnahme steht allen offen, ist komplett kostenfrei, und sämtliche Arbeitsmappen sowie Musterstimmzettel liegen im Saal bereit.',
                marks: [
                  ['man müsse schon politisches Vorwissen besitzen oder in einer Jugendpartei aktiv sein', 'trap'],
                  ['Die Teilnahme steht allen offen, ist komplett kostenfrei, und sämtliche Arbeitsmappen sowie Musterstimmzettel liegen im Saal bereit', 'answer'],
                ],
              },
              {
                speaker: 'Frau Albrecht',
                gender: 'female',
                de: 'Während wir im vergangenen Frühjahr vor allem die historische Entstehung der Verfassung behandelt haben, arbeiten wir an diesem Samstag betont praxisnah. Statt Wahlwerbung für bestimmte Kandidaten zu machen, vergleichen die Gruppen reale kommunale Wahlprogramme und testen, wie man irreführende Grafiken und verkürzte Statistiken im Wahlkampf durchschaut.',
                marks: [
                  ['im vergangenen Frühjahr vor allem die historische Entstehung der Verfassung', 'trap'],
                  ['Statt Wahlwerbung für bestimmte Kandidaten zu machen', 'trap'],
                  ['vergleichen die Gruppen reale kommunale Wahlprogramme und testen, wie man irreführende Grafiken und verkürzte Statistiken im Wahlkampf durchschaut', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Jugendliche können an der Demokratie-Werkstatt auch ohne politisches Vorwissen kostenlos teilnehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zugangsbedingung-Genauigkeit',
                  en: 'Entry-requirement check',
                  ne: 'सहभागिताको सर्त जाँच',
                },
                evidence: 'Das ist selbstverständlich überhaupt nicht nötig: Die Teilnahme steht allen offen, ist komplett kostenfrei',
                explain: {
                  en: 'Frau Albrecht confirms neither prior political knowledge nor party membership is needed, and participation is completely free.',
                  ne: 'Frau Albrecht ले पहिलेको राजनीतिक ज्ञान वा पार्टी सदस्यता नचाहिने र सहभागिता पूरै नि:शुल्क भएको स्पष्ट पारिन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Womit beschäftigen sich die Teilnehmenden am kommenden Samstag hauptsächlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit der geschichtlichen Entstehung der Verfassung.' },
                  { key: 'b', label: 'b', text: 'Mit dem Erstellen von Wahlplakaten für ausgewählte Kandidaten.' },
                  { key: 'c', label: 'c', text: 'Mit dem Vergleichen lokaler Wahlprogramme und dem Prüfen von Wahlkampf-Statistiken.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Past-event & contrast trap',
                  ne: 'अघिल्लो वर्षको विषय र विपरीत शब्दको जाल',
                },
                evidence: 'vergleichen die Gruppen reale kommunale Wahlprogramme und testen, wie man irreführende Grafiken und verkürzte Statistiken im Wahlkampf durchschaut.',
                explain: {
                  en: 'Constitutional history was last spring (“im vergangenen Frühjahr”) and campaigning for candidates is ruled out (“Statt Wahlwerbung”). This Saturday focuses on comparing local election manifestos and spotting misleading campaign statistics.',
                  ne: 'संविधानको इतिहास अघिल्लो वसन्तको विषय थियो र उम्मेदवारको प्रचार गरिँदैन (“Statt”)। यसपालि स्थानीय चुनावी घोषणापत्र तुलना गर्ने र भ्रामक तथ्यांक चिन्ने अभ्यास हुन्छ।',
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
          'Sie hören im Radio ein Interview mit der Koordinierungsleiterin Katja Brandt über ausgeloste Bürgerräte in deutschen Städten. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viele ausgeloste Bürgerräte hat Katja Brandts Stadt in den letzten drei Jahren begleitet?',
          options: [
            { key: 'a', label: 'a', text: 'Einen einzigen Pilotrat.' },
            { key: 'b', label: 'b', text: 'Insgesamt vier Bürgerräte.' },
            { key: 'c', label: 'c', text: 'Über zwölf Bürgerräte.' },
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
                de: 'Willkommen bei „Debatte am Mittag“. Mein Gast heute ist Katja Brandt, die in ihrer Stadt in den vergangenen drei Jahren vier ausgeloste Bürgerräte koordiniert hat. Frau Brandt, was hat eigentlich den ersten Anstoß gegeben – eine neue Vorgabe des Bundes oder schlicht leere Plätze in den Ausschüssen?',
                marks: [
                  ['vier ausgeloste Bürgerräte koordiniert hat', 'clue'],
                  ['eine neue Vorgabe des Bundes oder schlicht leere Plätze in den Ausschüssen', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brandt',
                gender: 'female',
                de: 'Weder noch. Es gab weder ein verpflichtendes Gesetz aus Berlin noch einen Mangel an Stadträtinnen und Stadträten. Auslöser war ein völlig festgefahrener Konflikt um die verkehrsberuhigte Innenstadt: Wochenlange Proteste und gereizte Bürgerversammlungen hatten die Fraktionen so blockiert, dass kein tragfähiger Kompromiss mehr in Sicht war. Da schlug die Bürgermeisterin vor, die Perspektive zufällig ausgeloster Einwohnerinnen und Einwohner einzuholen.',
                marks: [
                  ['weder ein verpflichtendes Gesetz aus Berlin noch einen Mangel an Stadträtinnen und Stadträten', 'trap'],
                  ['Auslöser war ein völlig festgefahrener Konflikt um die verkehrsberuhigte Innenstadt', 'answer'],
                  ['die Perspektive zufällig ausgeloster Einwohnerinnen und Einwohner einzuholen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Bei offenen Bürgerabenden melden sich ja oft immer dieselben sehr lauten Aktivisten zu Wort. Wie stellen Sie sicher, dass ein Bürgerrat wirklich die gesamte Stadtgesellschaft abbildet?',
                marks: [
                  ['dieselben sehr lauten Aktivisten', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brandt',
                gender: 'female',
                de: 'Genau hier liegt die Stärke unseres zweistufigen Losverfahrens. Zunächst zieht das Einwohnermeldeamt per Zufall dreitausend Adressen aus allen Stadtteilen. Aus den Rückmeldungen losen wir anschließend achtzig Personen nach festen Kriterien aus, sodass Alter, Geschlecht, Bildungsabschluss und Stadtbezirk möglichst genau der tatsächlichen Bevölkerung entsprechen.',
                marks: [
                  ['zieht das Einwohnermeldeamt per Zufall dreitausend Adressen aus allen Stadtteilen', 'answer'],
                  ['sodass Alter, Geschlecht, Bildungsabschluss und Stadtbezirk möglichst genau der tatsächlichen Bevölkerung entsprechen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Klingt auf dem Papier überzeugend. Gab es in der Praxis dennoch eine Hürde, die Sie anfangs unterschätzt haben – etwa mangelndes Interesse älterer Menschen oder kritische Zeitungsberichte?',
                marks: [
                  ['mangelndes Interesse älterer Menschen oder kritische Zeitungsberichte', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brandt',
                gender: 'female',
                de: 'Ältere Bürgerinnen und Bürger meldeten sich sogar überdurchschnittlich häufig zurück, und die Lokalpresse berichtete durchweg neugierig und fair. Was wir tatsächlich unterschätzt hatten, war der organisatorische Aufwand für Berufstätige mit Familie: Ohne kostenlose Kinderbetreuung vor Ort und eine vernünftige Aufwandsentschädigung für verpasste Wochenendschichten hätten Alleinerziehende und Pflegekräfte gar nicht teilnehmen können.',
                marks: [
                  ['Ältere Bürgerinnen und Bürger meldeten sich sogar überdurchschnittlich häufig zurück', 'trap'],
                  ['die Lokalpresse berichtete durchweg neugierig und fair', 'trap'],
                  ['Ohne kostenlose Kinderbetreuung vor Ort und eine vernünftige Aufwandsentschädigung für verpasste Wochenendschichten hätten Alleinerziehende und Pflegekräfte gar nicht teilnehmen können', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und wie lief die Zusammenarbeit an den drei Beratungswochenenden selbst ab? Haben sich dort rasch verfeindete politische Lager gebildet?',
                marks: [
                  ['rasch verfeindete politische Lager gebildet', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brandt',
                gender: 'female',
                de: 'Überraschenderweise genau das Gegenteil. Weil niemand eine Partei vertritt und keine Kameras auf schlagzeilentaugliche Streitigkeiten warten, entsteht schnell ein respektvolles Arbeitsklima. Die Gruppen hörten sich bewusst gegensätzliche Fachleute an – vom Einzelhändler bis zur Verkehrsplanerin – und erarbeiteten in kleinen gemischten Tischen erstaunlich differenzierte Lösungsvorschläge.',
                marks: [
                  ['entsteht schnell ein respektvolles Arbeitsklima', 'clue'],
                  ['hörten sich bewusst gegensätzliche Fachleute an – vom Einzelhändler bis zur Verkehrsplanerin – und erarbeiteten in kleinen gemischten Tischen erstaunlich differenzierte Lösungsvorschläge', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Trotzdem sind längst nicht alle ehemaligen Teilnehmenden restlos begeistert. Worauf richtet sich Ihre eigene schärfste Kritik an der bisherigen Praxis in manchen Kommunen?',
                marks: [
                  ['Ihre eigene schärfste Kritik', 'clue'],
                ],
              },
              {
                speaker: 'Katja Brandt',
                gender: 'female',
                de: 'Am gefährlichsten für das Vertrauen ist es, wenn ein Stadtrat die Empfehlungen mit großem Applaus entgegennimmt und das Gutachten danach monatelang still in einer Schublade verschwinden lässt. Wer Menschen drei Wochenenden ihrer Freizeit abverlangt, schuldet ihnen eine transparente öffentliche Begründung, welche Punkte umgesetzt werden und warum andere eventuell nicht machbar sind.',
                marks: [
                  ['wenn ein Stadtrat die Empfehlungen mit großem Applaus entgegennimmt und das Gutachten danach monatelang still in einer Schublade verschwinden lässt', 'answer'],
                  ['schuldet ihnen eine transparente öffentliche Begründung', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wie sehen Sie also die künftige Rolle von Bürgerräten im Verhältnis zu gewählten Parlamenten?',
                marks: [
                  ['künftige Rolle von Bürgerräten', 'clue'],
                ],
              },
              {
                speaker: 'Katja Brandt',
                gender: 'female',
                de: 'Ausgeloste Gremien dürfen gewählte Parlamente keinesfalls ersetzen, denn am Ende tragen die Abgeordneten die rechtliche und finanzielle Verantwortung. Sie sollten aber auch keine unverbindlichen Alibi-Veranstaltungen bleiben. Ideal ist eine klare Regel: Bei strittigen Zukunftsfragen beraten Bürgerräte frühzeitig mit, und der Rat verpflichtet sich verbindlich, jede einzelne Empfehlung öffentlich zu debattieren und zu beantworten.',
                marks: [
                  ['dürfen gewählte Parlamente keinesfalls ersetzen', 'trap'],
                  ['keine unverbindlichen Alibi-Veranstaltungen bleiben', 'trap'],
                  ['Bei strittigen Zukunftsfragen beraten Bürgerräte frühzeitig mit, und der Rat verpflichtet sich verbindlich, jede einzelne Empfehlung öffentlich zu debattieren und zu beantworten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Auslöser für den ersten ausgelosten Bürgerrat in Katja Brandts Stadt?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine neue bundesweite Verpflichtung für größere Kommunen.' },
                  { key: 'b', label: 'b', text: 'Ein spürbarer Mangel an Kandidatinnen für die Ratsausschüsse.' },
                  { key: 'c', label: 'c', text: 'Ein festgefahrener Streit über die Verkehrsplanung in der Innenstadt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: 'दुवै कारण नकार्ने जाल',
                },
                evidence: 'Auslöser war ein völlig festgefahrener Konflikt um die verkehrsberuhigte Innenstadt',
                explain: {
                  en: 'Brandt dismisses federal rules and missing council members (“Weder noch”). The real trigger was a deadlocked conflict over traffic-calming plans downtown.',
                  ne: 'संघीय कानुन र सदस्य अभाव दुवै कारण होइनन् (“Weder noch”)। मुख्य कारण भित्री सहरको ट्राफिक योजनामा अड्किएको विवाद थियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie verhindert das Auswahlverfahren, dass vor allem geübte Aktivisten im Bürgerrat sitzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch eine zufällige Ziehung aus dem Melderegister mit gezielter Quotenmischung.' },
                  { key: 'b', label: 'b', text: 'Durch eine schriftliche Eignungsprüfung für alle interessierten Bewerber.' },
                  { key: 'c', label: 'c', text: 'Durch die direkte Auswahl geeigneter Personen durch die Bürgermeisterin.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verfahrens-Genauigkeit',
                  en: 'Process-detail precision',
                  ne: 'छनोट प्रक्रियाको सटीक विवरण',
                },
                evidence: 'Zunächst zieht das Einwohnermeldeamt per Zufall dreitausend Adressen aus allen Stadtteilen. Aus den Rückmeldungen losen wir anschließend achtzig Personen nach festen Kriterien aus, sodass Alter, Geschlecht, Bildungsabschluss und Stadtbezirk möglichst genau der tatsächlichen Bevölkerung entsprechen.',
                explain: {
                  en: 'The two-step lottery draws 3,000 addresses randomly from the registry and then selects 80 participants using demographic criteria to mirror the city.',
                  ne: 'दुई चरणको गोलाप्रथाबाट पञ्जीकरण कार्यालयले ३,००० ठेगाना छान्छ र उमेर, शिक्षा तथा वडाको सन्तुलन मिलाएर ८० जना छनोट गर्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches praktische Problem hatte das Team um Katja Brandt anfangs unterschätzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Geringe Teilnahmebereitschaft in der älteren Generation.' },
                  { key: 'b', label: 'b', text: 'Zusätzliche Unterstützung für berufstätige Eltern und Schichtarbeitende.' },
                  { key: 'c', label: 'c', text: 'Ablehnende Berichterstattung durch die örtlichen Zeitungen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Vermutungen-Falle',
                  en: 'Refuted-assumptions trap',
                  ne: 'खण्डन गरिएका अनुमानको जाल',
                },
                evidence: 'Ohne kostenlose Kinderbetreuung vor Ort und eine vernünftige Aufwandsentschädigung für verpasste Wochenendschichten hätten Alleinerziehende und Pflegekräfte gar nicht teilnehmen können.',
                explain: {
                  en: 'Older residents replied enthusiastically and local media were fair. What they underestimated was organizing free childcare and compensation for weekend shifts.',
                  ne: 'वृद्धवृद्धाको सहभागिता धेरै थियो र स्थानीय मिडिया पनि सकारात्मक थियो। उनीहरूले सुरुमा नसोचेको चुनौती चाहिँ अभिभावकका लागि बच्चा हेरचाह र सिफ्ट कामको भत्ता मिलाउनु थियो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie verliefen die Diskussionen an den gemeinsamen Beratungswochenenden?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Teilnehmenden spalteten sich rasch in unversöhnliche Parteiblöcke.' },
                  { key: 'b', label: 'b', text: 'Fernsehkameras sorgten für besonders hitzige Wortgefechte.' },
                  { key: 'c', label: 'c', text: 'Nach dem Anhören gegensätzlicher Experten entstanden gemeinsam ausgewogene Ideen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-der-Erwartung-Falle',
                  en: 'Opposite-of-expectation trap',
                  ne: 'अपेक्षाको उल्टो जाल',
                },
                evidence: 'Die Gruppen hörten sich bewusst gegensätzliche Fachleute an – vom Einzelhändler bis zur Verkehrsplanerin – und erarbeiteten in kleinen gemischten Tischen erstaunlich differenzierte Lösungsvorschläge.',
                explain: {
                  en: 'With no party roles and no cameras hunting headlines, mixed small groups listened to opposing experts and crafted nuanced compromises.',
                  ne: 'पार्टीको झन्डा र क्यामेराको दबाब नहुँदा सहभागीहरूले विपरीत धारका विज्ञको कुरा सुनेर सन्तुलित समाधान तयार पारे।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was kritisiert Katja Brandt am Umgang mancher Kommunen mit den Ergebnissen?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Stadträte sämtliche Vorschläge ohne Prüfung sofort umsetzen.' },
                  { key: 'b', label: 'b', text: 'Dass Empfehlungen kommentarlos liegen bleiben statt öffentlich beantwortet zu werden.' },
                  { key: 'c', label: 'c', text: 'Dass die erarbeiteten Abschlussberichte zu lang und unverständlich sind.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kernkritik-Fokus',
                  en: 'Core-criticism focus',
                  ne: 'मुख्य आलोचना चिन्ने प्रश्न',
                },
                evidence: 'wenn ein Stadtrat die Empfehlungen mit großem Applaus entgegennimmt und das Gutachten danach monatelang still in einer Schublade verschwinden lässt.',
                explain: {
                  en: 'Trust breaks down when councils applaud the report and then let it gather dust in a drawer instead of giving transparent public reasons on each point.',
                  ne: 'ताली बजाएर प्रतिवेदन बुझ्ने तर महिनौँसम्म दराजमा थन्क्याएर सार्वजनिक जवाफ नदिने बानीले विश्वास टुट्छ भन्ने उनको मुख्य आलोचना हो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche zukünftige Rolle wünscht sich Katja Brandt für ausgeloste Bürgerräte?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie sollen bei strittigen Themen früh beraten und eine verbindliche Antwort des Rats erhalten.' },
                  { key: 'b', label: 'b', text: 'Sie sollen schrittweise die gewählten Stadtparlamente ablösen.' },
                  { key: 'c', label: 'c', text: 'Sie sollen als unverbindliche Gesprächskreise ohne politische Anbindung dienen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
                },
                evidence: 'Bei strittigen Zukunftsfragen beraten Bürgerräte frühzeitig mit, und der Rat verpflichtet sich verbindlich, jede einzelne Empfehlung öffentlich zu debattieren und zu beantworten.',
                explain: {
                  en: 'Brandt rejects both replacing parliaments (b) and toothless token events (c): assemblies should advise early on tough issues with a binding duty for the council to debate and answer every proposal.',
                  ne: 'उनी संसद विस्थापन गर्ने (b) र देखावटी कार्यक्रम मात्र बनाउने (c) दुवै अस्वीकार गर्दै विवादित विषयमा सुरुमै सल्लाह दिने र परिषद्ले अनिवार्य सार्वजनिक जवाफ दिनुपर्ने व्यवस्था सुझाउँछिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Wahlalter ab sechzehn – Chance für die Demokratie oder Überforderung?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: der Moderator (a), Hannah Voigt (b) oder Professor Martin Scholz (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer stellt das Thema und die beiden Studiogäste zu Beginn der Sendung vor?',
          options: [
            { key: 'a', label: 'a', text: 'Moderator (Herr Berger)' },
            { key: 'b', label: 'b', text: 'Hannah Voigt (Vorsitzende eines Jugendrings)' },
            { key: 'c', label: 'c', text: 'Professor Martin Scholz (Politikwissenschaftler)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderator (Herr Berger)',
                gender: 'male',
                de: 'Herzlich willkommen zu unserer Diskussionsrunde „Bürgerstimme“. Heute fragen wir: Sollte das Wahlalter bundesweit bei allen Wahlen auf sechzehn Jahre gesenkt werden? Im Studio begrüße ich Hannah Voigt, Vorsitzende des Landesjugendrings, und den Politikwissenschaftler Professor Martin Scholz. Frau Voigt, Kritiker behaupten oft, Sechzehnjährige stünden noch nicht mitten im Leben. Wie sehen Sie das?',
                marks: [
                  ['Sechzehnjährige stünden noch nicht mitten im Leben', 'trap'],
                ],
              },
              {
                speaker: 'Hannah Voigt',
                gender: 'female',
                de: 'Dieses Argument geht an der Realität völlig vorbei. Viele Sechzehnjährige beginnen bereits eine duale Ausbildung, zahlen Steuern und Sozialabgaben, engagieren sich im Jugendverband und tragen strafrechtlich längst Verantwortung. Wer auf diese Weise zur Gesellschaft beiträgt, darf auch bei Entscheidungen über Bildung, Verkehr und Rente mitbestimmen.',
                marks: [
                  ['Viele Sechzehnjährige beginnen bereits eine duale Ausbildung, zahlen Steuern und Sozialabgaben, engagieren sich im Jugendverband und tragen strafrechtlich längst Verantwortung', 'answer'],
                ],
              },
              {
                speaker: 'Professor Martin Scholz',
                gender: 'male',
                de: 'Aus der Wahlforschung kommt übrigens ein sehr interessanter Befund dazu, der viele Skeptiker überrascht. In Ländern und Regionen, die das Wahlalter auf sechzehn gesenkt haben, liegt die Wahlbeteiligung der Sechzehn- und Siebzehnjährigen höher als die der Achtzehnjährigen. Der Grund ist einleuchtend: Mit sechzehn leben die meisten noch in einem stabilen Umfeld aus Schule und Familie, sodass der erste Gang zur Wahlurne eher zur dauerhaften Gewohnheit wird.',
                marks: [
                  ['liegt die Wahlbeteiligung der Sechzehn- und Siebzehnjährigen höher als die der Achtzehnjährigen', 'answer'],
                  ['sodass der erste Gang zur Wahlurne eher zur dauerhaften Gewohnheit wird', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Herr Berger)',
                gender: 'male',
                de: 'Da muss ich spontan an meine eigene erste Wahl denken. Ich war damals gerade achtzehn geworden, stand im Wahllokal vor einem riesigen Stimmzettel und fühlte mich völlig überfordert, weil wir im Politikunterricht der Oberstufe kaum einmal über reale Parteiprogramme oder den Ablauf einer Kommunalwahl gesprochen hatten.',
                marks: [
                  ['an meine eigene erste Wahl denken', 'clue'],
                  ['fühlte mich völlig überfordert, weil wir im Politikunterricht der Oberstufe kaum einmal über reale Parteiprogramme oder den Ablauf einer Kommunalwahl gesprochen hatten', 'answer'],
                ],
              },
              {
                speaker: 'Professor Martin Scholz',
                gender: 'male',
                de: 'Genau deshalb mahne ich bei aller Offenheit zur Vorsicht, Herr Berger. Das Wahlalter einfach per Gesetz abzusenken, ohne zuvor verlässliche, neutrale politische Bildung an sämtlichen Schulformen – ausdrücklich auch an Berufs- und Realschulen – auszubauen, wäre meiner Ansicht nach ein schwerer Fehler. Wer das Stimmrecht erweitert, muss vorher allen Jugendlichen faire Informationsgrundlagen bieten.',
                marks: [
                  ['ohne zuvor verlässliche, neutrale politische Bildung an sämtlichen Schulformen – ausdrücklich auch an Berufs- und Realschulen – auszubauen, wäre meiner Ansicht nach ein schwerer Fehler', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Voigt',
                gender: 'female',
                de: 'Politische Bildung zu stärken ist natürlich wichtig, das unterstützen wir sofort. Aber ich widerspreche energisch dem Vorurteil, Jugendliche würden einfach blind das Kreuz ihrer Eltern kopieren. Unsere bundesweiten Jugend-Probewahlen an hunderten Schulen zeigen seit Jahren ganz eigenständige Ergebnisse, die sich deutlich vom Wahlverhalten der Elterngeneration unterscheiden.',
                marks: [
                  ['Politische Bildung zu stärken ist natürlich wichtig', 'trap'],
                  ['ich widerspreche energisch dem Vorurteil, Jugendliche würden einfach blind das Kreuz ihrer Eltern kopieren. Unsere bundesweiten Jugend-Probewahlen an hunderten Schulen zeigen seit Jahren ganz eigenständige Ergebnisse', 'answer'],
                ],
              },
              {
                speaker: 'Professor Martin Scholz',
                gender: 'male',
                de: 'Dass Jugendliche eigenständig entscheiden können, bestreite ich überhaupt nicht. Mir geht es eher um die Frage, ob auch Jugendliche aus politikfernen Haushalten ausreichend erreicht werden, damit sich bestehende soziale Beteiligungslücken nicht weiter vergrößern.',
                marks: [
                  ['Dass Jugendliche eigenständig entscheiden können, bestreite ich überhaupt nicht', 'trap'],
                ],
              },
              {
                speaker: 'Moderator (Herr Berger)',
                gender: 'male',
                de: 'Ein Aspekt wird in dieser Debatte oft vergessen, den mir eine aktuelle kommunale Vergleichsstudie erst gestern vor Augen geführt hat: Gemeinden, in denen Sechzehnjährige bereits mitwählen dürfen, investieren im darauffolgenden Haushalt messbar häufiger in bessere Busverbindungen am Abend, Jugendzentren und kostenlose Sportflächen – einfach weil Parteien plötzlich um diese Stimmen werben müssen.',
                marks: [
                  ['Gemeinden, in denen Sechzehnjährige bereits mitwählen dürfen, investieren im darauffolgenden Haushalt messbar häufiger in bessere Busverbindungen am Abend, Jugendzentren und kostenlose Sportflächen', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Voigt',
                gender: 'female',
                de: 'Genau das erleben wir in den Städten vor Ort: Sobald Jugendliche wählen dürfen, sitzen plötzlich echte Ansprechpartner aus den Fraktionen bei unseren Jugendforen und hören aufmerksam zu.',
                marks: [
                  ['hören aufmerksam zu', 'clue'],
                ],
              },
              {
                speaker: 'Professor Martin Scholz',
                gender: 'male',
                de: 'Und wenn Politik und Schulen diese Chance klug miteinander verbinden, profitiert am Ende nicht nur die Jugend, sondern die Demokratie insgesamt.',
                marks: [
                  ['die Demokratie insgesamt', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer verweist darauf, dass viele Sechzehnjährige bereits arbeiten, Steuern zahlen und Verantwortung tragen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Berger)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (Vorsitzende eines Jugendrings)' },
                  { key: 'c', label: 'c', text: 'Professor Martin Scholz (Politikwissenschaftler)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Stichwort-Einleitung-Falle',
                  en: 'Questioner vs. responder trap',
                  ne: 'प्रश्न सोध्ने र उत्तर दिने छुट्याउने जाल',
                },
                evidence: 'Viele Sechzehnjährige beginnen bereits eine duale Ausbildung, zahlen Steuern und Sozialabgaben, engagieren sich im Jugendverband und tragen strafrechtlich längst Verantwortung.',
                explain: {
                  en: 'Hannah Voigt counters skeptics by noting that many 16-year-olds start apprenticeships, pay taxes and social contributions, and bear legal responsibility.',
                  ne: 'Hannah Voigt ले १६ वर्षका धेरै युवा तालिम सुरु गरिसकेका, कर तिरिरहेका र कानुनी जिम्मेवारी वहन गरिसकेका हुन्छन् भन्दै तर्क राख्छिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer erklärt mit Studiendaten, warum frühes Wählen im gewohnten Umfeld die spätere Wahlbeteiligung fördert?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Berger)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (Vorsitzende eines Jugendrings)' },
                  { key: 'c', label: 'c', text: 'Professor Martin Scholz (Politikwissenschaftler)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Pro-Argument-Rollenwechsel',
                  en: 'Pro-argument from cautious expert',
                  ne: 'सतर्क विज्ञले राखेको सकारात्मक तथ्यांक',
                },
                evidence: 'liegt die Wahlbeteiligung der Sechzehn- und Siebzehnjährigen höher als die der Achtzehnjährigen. Der Grund ist einleuchtend: Mit sechzehn leben die meisten noch in einem stabilen Umfeld aus Schule und Familie, sodass der erste Gang zur Wahlurne eher zur dauerhaften Gewohnheit wird.',
                explain: {
                  en: 'Even though Prof. Scholz urges caution later, he first cites voting research showing 16- and 17-year-olds vote at higher rates than 18-year-olds because they still live in a stable school/family setting.',
                  ne: 'Prof. Scholz पछि सतर्क देखिए पनि सुरुमा चुनावी अध्ययन देखाउँदै स्कुल र परिवारको स्थिर वातावरणमा पहिलो भोट हाल्दा पछि पनि मतदान गर्ने बानी बस्छ भन्छन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer erzählt von der eigenen Ratlosigkeit bei der allerersten Wahl mangels Vorbereitung in der Schule?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Berger)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (Vorsitzende eines Jugendrings)' },
                  { key: 'c', label: 'c', text: 'Professor Martin Scholz (Politikwissenschaftler)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Erlebnis-Falle',
                  en: 'Host personal-story surprise',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Ich war damals gerade achtzehn geworden, stand im Wahllokal vor einem riesigen Stimmzettel und fühlte mich völlig überfordert, weil wir im Politikunterricht der Oberstufe kaum einmal über reale Parteiprogramme oder den Ablauf einer Kommunalwahl gesprochen hatten.',
                explain: {
                  en: 'Surprisingly, the host (Herr Berger) shares his own memory of feeling overwhelmed at 18 because school civics barely covered real party programs.',
                  ne: 'अचम्मको कुरा, प्रस्तोता Herr Berger आफैँले १८ वर्षमा पहिलो पटक भोट हाल्दा स्कुलमा तयारी नपाएर अलमलिएको अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer warnt vor einer Senkung des Wahlalters, solange politische Bildung nicht an allen Schularten gestärkt wird?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Berger)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (Vorsitzende eines Jugendrings)' },
                  { key: 'c', label: 'c', text: 'Professor Martin Scholz (Politikwissenschaftler)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Hauptforderung',
                  en: 'Brief agreement vs. main warning',
                  ne: 'सामान्य समर्थन र मुख्य चेतावनी छुट्याउने जाल',
                },
                evidence: 'Das Wahlalter einfach per Gesetz abzusenken, ohne zuvor verlässliche, neutrale politische Bildung an sämtlichen Schulformen – ausdrücklich auch an Berufs- und Realschulen – auszubauen, wäre meiner Ansicht nach ein schwerer Fehler.',
                explain: {
                  en: 'Hannah agrees briefly, but Prof. Scholz makes this his core warning: lowering the voting age without first strengthening neutral civics across all school types would be a serious mistake.',
                  ne: 'Hannah ले छोटो सहमति जनाए पनि सबै खाले स्कुलमा निष्पक्ष राजनीतिक शिक्षा नबढाई उमेर घटाउनु गम्भीर गल्ती हुन्छ भन्ने मुख्य चेतावनी Prof. Scholz को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer widerlegt mithilfe von Schüler-Probewahlen die Behauptung, Jugendliche übernähmen bloß die Meinung ihrer Eltern?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Berger)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (Vorsitzende eines Jugendrings)' },
                  { key: 'c', label: 'c', text: 'Professor Martin Scholz (Politikwissenschaftler)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Beleg-Zuordnung',
                  en: 'Evidence-source attribution',
                  ne: 'प्रमाणको स्रोत चिन्ने प्रश्न',
                },
                evidence: 'ich widerspreche energisch dem Vorurteil, Jugendliche würden einfach blind das Kreuz ihrer Eltern kopieren. Unsere bundesweiten Jugend-Probewahlen an hunderten Schulen zeigen seit Jahren ganz eigenständige Ergebnisse',
                explain: {
                  en: 'Hannah Voigt cites nationwide mock school elections to disprove the stereotype that teens blindly copy how their parents vote.',
                  ne: 'सयौँ स्कुलमा गरिएका नमुना चुनावको नतिजा देखाउँदै युवाहरूले आमाबाबुको नक्कल मात्र गर्दैनन् भन्ने तर्क Hannah Voigt को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer bringt eine Vergleichsstudie ein, wonach Städte mit Wahlrecht ab sechzehn mehr in Jugendangebote investieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Berger)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (Vorsitzende eines Jugendrings)' },
                  { key: 'c', label: 'c', text: 'Professor Martin Scholz (Politikwissenschaftler)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host attribution trap',
                  ne: 'अन्तिमतिर प्रस्तोताले थपेको तथ्यको जाल',
                },
                evidence: 'Gemeinden, in denen Sechzehnjährige bereits mitwählen dürfen, investieren im darauffolgenden Haushalt messbar häufiger in bessere Busverbindungen am Abend, Jugendzentren und kostenlose Sportflächen',
                explain: {
                  en: 'Late in the debate, the host introduces a municipal comparison study showing towns with voting at 16 spend measurably more on evening buses, youth centers, and free sports fields.',
                  ne: 'बहसको अन्त्यतिर प्रस्तोता आफैँले स्थानीय तहको अध्ययन उल्लेख गर्दै १६ वर्षमा भोट हाल्न पाइने सहरमा युवा लक्षित बस र खेलमैदानमा बढी लगानी हुने बताउँछन्।',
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
          'Sie hören einen Vortrag der Engagementforscherin Miriam Seidel über den Wandel im Ehrenamt bei Vereinen, Initiativen und Freiwilligen Feuerwehren. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Miriam Seidel diesen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei einer Mitgliederversammlung eines Sportvereins.' },
            { key: 'b', label: 'b', text: 'Auf einer Fachtagung für bürgerschaftliches Engagement.' },
            { key: 'c', label: 'c', text: 'Bei einer Pressekonferenz eines kommunalen Bauamts.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu dieser Fachtagung für bürgerschaftliches Engagement. Lassen Sie mich direkt mit einem weit verbreiteten Missverständnis aufräumen: In Talkshows heißt es oft, unsere Gesellschaft werde immer egoistischer und kaum noch jemand wolle sich freiwillig einbringen. Die empirischen Zahlen zeichnen jedoch ein ganz anderes Bild.',
                marks: [
                  ['Fachtagung für bürgerschaftliches Engagement', 'clue'],
                  ['kaum noch jemand wolle sich freiwillig einbringen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Tatsächlich engagiert sich rund ein Drittel der Bevölkerung nach wie vor regelmäßig für das Gemeinwohl – ein stabiler Wert im europäischen Vergleich. Was allerdings spürbar abgenommen hat, ist die Bereitschaft, über viele Jahre hinweg ein festes, formelles Vorstandsamt mit wöchentlicher Pflichtpräsenz zu übernehmen.',
                marks: [
                  ['engagiert sich rund ein Drittel der Bevölkerung nach wie vor regelmäßig', 'clue'],
                  ['spürbar abgenommen hat, ist die Bereitschaft, über viele Jahre hinweg ein festes, formelles Vorstandsamt mit wöchentlicher Pflichtpräsenz zu übernehmen', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Besonders deutlich spüren diesen Strukturwandel die Freiwilligen Feuerwehren in kleineren Pendler-Gemeinden. Abends und an den Wochenenden sind die Gerätehäuser oft gut besetzt, und auch an moderner Schutzausrüstung mangelt es selten. Bei Alarmierungen tagsüber zwischen acht und sechzehn Uhr fehlen jedoch häufig Einsatzkräfte, weil die meisten aktiven Mitglieder dreißig Kilometer entfernt in der nächsten Großstadt arbeiten.',
                marks: [
                  ['Abends und an den Wochenenden sind die Gerätehäuser oft gut besetzt', 'trap'],
                  ['an moderner Schutzausrüstung mangelt es selten', 'trap'],
                  ['Bei Alarmierungen tagsüber zwischen acht und sechzehn Uhr fehlen jedoch häufig Einsatzkräfte, weil die meisten aktiven Mitglieder dreißig Kilometer entfernt in der nächsten Großstadt arbeiten', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Gleichzeitig beobachten wir eine lebendige Gegenbewegung bei jüngeren Erwachsenen zwischen zwanzig und fünfunddreißig. Sie scheuen zwar lebenslange Vereinsbindungen, steigen aber sehr begeistert in zeitlich überschaubare Projekte ein – etwa bei digitalen Sprachpatenschaften, nachbarschaftlichen Hilfsnetzwerken oder kurzfristigen Hilfseinsätzen nach Unwettern.',
                marks: [
                  ['scheuen zwar lebenslange Vereinsbindungen', 'trap'],
                  ['steigen aber sehr begeistert in zeitlich überschaubare Projekte ein – etwa bei digitalen Sprachpatenschaften, nachbarschaftlichen Hilfsnetzwerken oder kurzfristigen Hilfseinsätzen nach Unwettern', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Weshalb geben dennoch viele erfahrene Ehrenamtliche ihr Amt frustriert auf? Unsere bundesweite Befragung von sechshundert gemeinnützigen Vereinen im Jahr zweitausendvierundzwanzig lieferte ein klares Ergebnis: Nicht etwa fehlende finanzielle Aufwandsentschädigungen treiben Schatzmeister und Vorsitzende aus dem Ehrenamt, sondern die wachsende Bürokratie aus Datenschutzformularen, komplizierten Steuerregeln und persönlichen Haftungsrisiken.',
                marks: [
                  ['Nicht etwa fehlende finanzielle Aufwandsentschädigungen', 'trap'],
                  ['sondern die wachsende Bürokratie aus Datenschutzformularen, komplizierten Steuerregeln und persönlichen Haftungsrisiken', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Eine oft unterschätzte Schlüsselrolle spielen dabei die Arbeitgeber. Manche Betriebe zögern zunächst, Mitarbeiterinnen für Jugendtrainer-Lehrgänge oder Feuerwehreinsätze bezahlt freizustellen, weil sie Produktivitätsverluste befürchten. Unsere Begleitstudie zeigt indes das Gegenteil: Unternehmen, die bürgerschaftliches Engagement aktiv unterstützen, berichten über deutlich besseren Teamgeist und eine merklich geringere Kündigungsrate.',
                marks: [
                  ['weil sie Produktivitätsverluste befürchten', 'trap'],
                  ['Unternehmen, die bürgerschaftliches Engagement aktiv unterstützen, berichten über deutlich besseren Teamgeist und eine merklich geringere Kündigungsrate', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Erfreuliche Lösungsansätze entstehen inzwischen auch direkt im ländlichen Raum. In mehreren Landkreisen teilen sich vier oder fünf benachbarte Kultur- und Sportvereine gemeinsam eine bezahlte Teilzeitkraft für Buchhaltung, Förderanträge und Hallenpläne. Dadurch gewinnen die Freiwilligen endlich wieder Zeit für das, weshalb sie ursprünglich eingetreten sind: Jugendarbeit, Musik und Sport.',
                marks: [
                  ['teilen sich vier oder fünf benachbarte Kultur- und Sportvereine gemeinsam eine bezahlte Teilzeitkraft für Buchhaltung, Förderanträge und Hallenpläne', 'answer'],
                  ['gewinnen die Freiwilligen endlich wieder Zeit für das, weshalb sie ursprünglich eingetreten sind', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Vorständen, die vergeblich nach einer Nachfolgerin suchen, gebe ich daher eine konkrete Empfehlung mit auf den Weg: Warten Sie nicht länger auf die eine Alleskönnerin, die das Amt zehn Jahre lang schultert. Teilen Sie große Vorstandsposten in Zweierteams mit einer klar begrenzten Amtszeit von zwei Jahren auf – das senkt die Einstiegshürde sofort spürbar.',
                marks: [
                  ['Warten Sie nicht länger auf die eine Alleskönnerin', 'trap'],
                  ['Teilen Sie große Vorstandsposten in Zweierteams mit einer klar begrenzten Amtszeit von zwei Jahren auf', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Seidel',
                gender: 'female',
                de: 'Halten wir fest: Mit bloßen moralischen Appellen und feierlichen Dankesreden allein retten wir das Ehrenamt nicht. Wenn jedoch Kommunen, Arbeitgeber und Vereine gemeinsam flexible, entbürokratisierte Strukturen schaffen, die zu modernen Lebensläufen passen, bleibt das freiwillige Engagement auch künftig das stärkste Fundament unserer Demokratie. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Mit bloßen moralischen Appellen und feierlichen Dankesreden allein retten wir das Ehrenamt nicht', 'trap'],
                  ['Wenn jedoch Kommunen, Arbeitgeber und Vereine gemeinsam flexible, entbürokratisierte Strukturen schaffen, die zu modernen Lebensläufen passen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Miriam Seidel zu Beginn über das freiwillige Engagement richtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Gesamtzahl der Ehrenamtlichen ist in den letzten Jahren stark eingebrochen.' },
                  { key: 'b', label: 'b', text: 'Zurückgegangen ist vor allem die Bereitschaft zu langfristigen, festen Vorstandsämtern.' },
                  { key: 'c', label: 'c', text: 'Im europäischen Vergleich engagieren sich hierzulande besonders wenige Menschen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuance-distinction trap',
                  ne: 'सूक्ष्म फरक छुट्याउने जाल',
                },
                evidence: 'Was allerdings spürbar abgenommen hat, ist die Bereitschaft, über viele Jahre hinweg ein festes, formelles Vorstandsamt mit wöchentlicher Pflichtpräsenz zu übernehmen.',
                explain: {
                  en: 'Overall volunteering remains stable at about one-third of the population; what declined noticeably is taking on multi-year formal executive board roles.',
                  ne: 'समग्र स्वयंसेवा गर्ने संख्या स्थिर छ; घटेको कुरा चाहिँ लामो वर्षसम्म नियमित समय दिनुपर्ने औपचारिक कार्यसमिति पद लिने इच्छा मात्र हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welches besondere Problem beschreibt die Referentin bei Freiwilligen Feuerwehren in Pendler-Gemeinden?',
                options: [
                  { key: 'a', label: 'a', text: 'Die vorhandenen Schutzanzüge und Fahrzeuge sind stark veraltet.' },
                  { key: 'b', label: 'b', text: 'An Wochenenden melden sich kaum noch Freiwillige zum Dienst.' },
                  { key: 'c', label: 'c', text: 'Tagsüber fehlen Helfer, weil viele Mitglieder außerhalb des Ortes arbeiten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Tageszeit-Kontrast-Falle',
                  en: 'Daytime-vs.-weekend trap',
                  ne: 'दिउँसो र हप्ताको अन्त्य बीचको फरक जाल',
                },
                evidence: 'Bei Alarmierungen tagsüber zwischen acht und sechzehn Uhr fehlen jedoch häufig Einsatzkräfte, weil die meisten aktiven Mitglieder dreißig Kilometer entfernt in der nächsten Großstadt arbeiten.',
                explain: {
                  en: 'Evenings, weekends, and gear are fine; the bottleneck hits between 8 a.m. and 4 p.m. when members are commuting to jobs 30 km away.',
                  ne: 'साँझ, बिदाको दिन र उपकरणमा समस्या छैन; धेरै सदस्य ३० किमि टाढा सहरमा काम गर्न जाने भएकाले दिउँसो ८ देखि ४ बजेबीच आपत पर्दा मान्छे पुग्दैनन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welche Form des Engagements zieht laut Vortrag besonders viele junge Erwachsene an?',
                options: [
                  { key: 'a', label: 'a', text: 'Zeitlich begrenzte, konkrete Projekte wie Sprachpatenschaften oder Nachbarschaftshilfe.' },
                  { key: 'b', label: 'b', text: 'Lebenslange Mitgliedschaften in traditionsreichen Dachverbänden.' },
                  { key: 'c', label: 'c', text: 'Regelmäßige wöchentliche Vorstandssitzungen über mehrere Jahre.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zwar-aber-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … aber” मोडको जाल',
                },
                evidence: 'steigen aber sehr begeistert in zeitlich überschaubare Projekte ein – etwa bei digitalen Sprachpatenschaften, nachbarschaftlichen Hilfsnetzwerken oder kurzfristigen Hilfseinsätzen nach Unwettern.',
                explain: {
                  en: 'Young adults shy away from lifelong formal commitments, but enthusiastically join time-bounded projects such as digital language mentoring or disaster help.',
                  ne: 'युवाहरू जीवनभरको औपचारिक बन्धनबाट तर्किन्छन् तर निश्चित समयको भाषा सघाउ, टोल सहयोग र विपद् उद्धारजस्ता काममा निकै उत्साहित भएर लाग्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was war laut der Befragung von 2024 der Hauptgrund dafür, dass erfahrene Vereinsaktive aufhören?',
                options: [
                  { key: 'a', label: 'a', text: 'Zu niedrige monatliche Bezahlung für Vorstandsmitglieder.' },
                  { key: 'b', label: 'b', text: 'Überbordende Verwaltungs-, Steuer- und Datenschutzvorschriften.' },
                  { key: 'c', label: 'c', text: 'Konflikte zwischen jüngeren und älteren Vereinsmitgliedern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Nicht-sondern-Falle',
                  en: 'Not-X-but-Y trap',
                  ne: '“Nicht … sondern” जाल',
                },
                evidence: 'Nicht etwa fehlende finanzielle Aufwandsentschädigungen treiben Schatzmeister und Vorsitzende aus dem Ehrenamt, sondern die wachsende Bürokratie aus Datenschutzformularen, komplizierten Steuerregeln und persönlichen Haftungsrisiken.',
                explain: {
                  en: 'Lack of financial allowances is explicitly ruled out (“Nicht etwa …”); growing bureaucracy around data-protection forms, taxes, and personal liability drives volunteers to quit.',
                  ne: 'भत्ता नपुगेको कारण होइन (“Nicht etwa …”); गोपनीयता फारम, जटिल कर नियम र व्यक्तिगत कानुनी जोखिमको झन्झटले गर्दा अनुभवी सदस्यले पद छाड्छन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welche Erfahrung machen Unternehmen, die freiwilliges Engagement ihrer Beschäftigten aktiv unterstützen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie profitieren von stärkerem Zusammenhalt und geringerer Personalfluktuation.' },
                  { key: 'b', label: 'b', text: 'Sie erhalten deutlich mehr staatliche Steuererleichterungen.' },
                  { key: 'c', label: 'c', text: 'Sie verzeichnen spürbare wirtschaftliche Einbußen durch Fehlzeiten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Befürchtung-vs.-Realität-Falle',
                  en: 'Fear-vs.-evidence trap',
                  ne: 'डर र वास्तविक नतिजा बीचको जाल',
                },
                evidence: 'Unternehmen, die bürgerschaftliches Engagement aktiv unterstützen, berichten über deutlich besseren Teamgeist und eine merklich geringere Kündigungsrate.',
                explain: {
                  en: 'Productivity loss is only an initial fear; the study shows supportive employers gain stronger team spirit and noticeably lower staff turnover.',
                  ne: 'उत्पादकत्व घट्छ भन्ने सुरुको डर मात्र हो; अध्ययनले सहयोग गर्ने कम्पनीमा टिम भावना बलियो हुने र जागिर छाड्ने दर घट्ने देखाएको छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie entlasten sich in manchen Landkreisen mehrere kleine Vereine erfolgreich bei der Verwaltung?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie schließen sich rechtlich zu einem einzigen großen Kreisverein zusammen.' },
                  { key: 'b', label: 'b', text: 'Sie übertragen ihre gesamte Jugendarbeit an die Gemeindeverwaltung.' },
                  { key: 'c', label: 'c', text: 'Sie finanzieren gemeinsam eine Teilzeitkraft für Buchhaltung und Anträge.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Detail-Verzerrung-Falle',
                  en: 'Solution-distortion trap',
                  ne: 'समाधान बङ्ग्याउने जाल',
                },
                evidence: 'In mehreren Landkreisen teilen sich vier oder fünf benachbarte Kultur- und Sportvereine gemeinsam eine bezahlte Teilzeitkraft für Buchhaltung, Förderanträge und Hallenpläne.',
                explain: {
                  en: 'Four or five neighboring clubs do not merge into one club; they jointly share a paid part-time administrator for accounting, grant forms, and hall schedules.',
                  ne: 'चार-पाँच छिमेकी क्लबहरू एउटैमा गाभिने होइनन्, बरु हिसाबकिताब र निवेदनको कामका लागि मिलेर एउटी पार्ट-टाइम कर्मचारी राख्छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welchen praktischen Rat gibt Miriam Seidel Vereinen bei der Suche nach neuen Vorstandsmitgliedern?',
                options: [
                  { key: 'a', label: 'a', text: 'Aufgaben im Zweierteam teilen und die Amtszeit klar auf zwei Jahre begrenzen.' },
                  { key: 'b', label: 'b', text: 'Die Amtszeit auf mindestens zehn Jahre verlängern, um Ruhe zu schaffen.' },
                  { key: 'c', label: 'c', text: 'Sämtliche Vorstandsposten ausschließlich mit externen Fachleuten besetzen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Empfehlung-Falle',
                  en: 'Opposite-advice trap',
                  ne: 'उल्टो सुझावको जाल',
                },
                evidence: 'Teilen Sie große Vorstandsposten in Zweierteams mit einer klar begrenzten Amtszeit von zwei Jahren auf – das senkt die Einstiegshürde sofort spürbar.',
                explain: {
                  en: 'Instead of waiting for one person to carry a 10-year burden, she advises splitting board roles into pairs with a clear two-year term.',
                  ne: 'दस वर्ष एउटै मान्छेले धान्ने अपेक्षा छाडेर दुई जनाको जोडीमा जिम्मेवारी बाँड्ने र कार्यकाल स्पष्ट दुई वर्ष तोक्ने उनको सुझाव हो।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist das zentrale Fazit von Miriam Seidels Vortrag?',
                options: [
                  { key: 'a', label: 'a', text: 'Mehr öffentliche Dankesreden reichen aus, um das Ehrenamt zu sichern.' },
                  { key: 'b', label: 'b', text: 'Klassische Vereine haben in modernen Arbeitswelten keine Zukunft mehr.' },
                  { key: 'c', label: 'c', text: 'Das Ehrenamt braucht flexible, bürokratiearme Rahmenbedingungen von Politik, Wirtschaft und Vereinen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Scheinlösung-Falle',
                  en: 'Dismissed-remedy trap',
                  ne: 'अस्वीकार गरिएको सतही उपायको जाल',
                },
                evidence: 'Wenn jedoch Kommunen, Arbeitgeber und Vereine gemeinsam flexible, entbürokratisierte Strukturen schaffen, die zu modernen Lebensläufen passen, bleibt das freiwillige Engagement auch künftig das stärkste Fundament unserer Demokratie.',
                explain: {
                  en: 'Moral appeals and thank-you speeches alone won’t save volunteering; municipalities, employers, and clubs must jointly build flexible, low-bureaucracy structures.',
                  ne: 'नैतिक उपदेश र धन्यवाद भाषणले मात्र स्वयंसेवा जोगिँदैन; स्थानीय तह, रोजगारदाता र संस्था मिलेर लचिलो र कम झन्झटिलो संरचना बनाउनुपर्छ भन्ने मुख्य निष्कर्ष हो।',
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
          'Sie lesen in einem Gesellschafts-Blog vier Beiträge zum Thema „Wie lässt sich demokratisches und gesellschaftliches Engagement heute leben?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person wurde per Zufall für einen städtischen Bürgerrat ausgewählt?',
          options: [
            { key: 'a', label: 'a', text: 'Jonas' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Sabine Reimann' },
            { key: 'd', label: 'd', text: 'Tarek' },
          ],
          answer: 'd',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Bürgerschaftliches Engagement und Demokratie im Alltag',
            cards: [
              {
                key: 'a',
                title: 'Jonas (24, Auszubildender zum Elektriker & Mitglied der Freiwilligen Feuerwehr)',
                meta: 'Bürgerforum · vor 4 Stunden',
                de: 'Viele glauben, dass politisches Engagement erst im Stadtrat beginnt, dabei hält die Freiwillige Feuerwehr ganze Dörfer zusammen. Ich bin mit achtzehn eingetreten, weil mir praktische Hilfe bei Hochwasser oder Sturmschäden mehr liegt als endlose Debatten. Ein echtes Problem ist allerdings die Vereinbarkeit mit dem Beruf: Während mein eigener Meister mich bei einem Alarm anstandslos von der Baustelle freistellt, erzählen mir Kameraden aus anderen Betrieben, dass ihre Chefs jedes Mal verärgert reagieren. Was mir an der Wehr besonders gefällt, ist der Zusammenhalt über alle Generationen hinweg – bei uns sitzen Handwerker, Lehrerinnen und Studierende nach der Übung selbstverständlich an einem Tisch.',
                marks: [
                  ['praktische Hilfe bei Hochwasser oder Sturmschäden mehr liegt als endlose Debatten', 'answer'],
                  ['mein eigener Meister mich bei einem Alarm anstandslos von der Baustelle freistellt', 'clue'],
                  ['Kameraden aus anderen Betrieben, dass ihre Chefs jedes Mal verärgert reagieren', 'answer'],
                  ['der Zusammenhalt über alle Generationen hinweg – bei uns sitzen Handwerker, Lehrerinnen und Studierende nach der Übung selbstverständlich an einem Tisch', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Politikstudentin & Organisatorin einer Nachbarschaftsinitiative)',
                meta: 'Bürgerforum · gestern',
                de: 'Vor zwei Jahren haben wir in unserem Stadtteil eine kleine Initiative gegründet, um einen grauen Parkplatz in einen grünen Nachbarschaftstreff mit Sitzbänken umzuwandeln. Am Anfang war ich frustriert, weil die kommunale Verwaltung unsere ersten E-Mails monatelang nur mit unverständlichem Juristendeutsch beantwortete. Geholfen hat erst eine gut vorbereitete lokale Unterschriftensammlung, gekoppelt mit einem persönlichen Besuch in der öffentlichen Ausschusssitzung. Seitdem bin ich überzeugt, dass auch Menschen ohne deutschen Pass oder Parteimitgliedschaft ihre direkte Umgebung spürbar mitgestalten können – vorausgesetzt, die Städte senken sprachliche Hürden bei ihren Beteiligungsportalen.',
                marks: [
                  ['die kommunale Verwaltung unsere ersten E-Mails monatelang nur mit unverständlichem Juristendeutsch beantwortete', 'answer'],
                  ['eine gut vorbereitete lokale Unterschriftensammlung, gekoppelt mit einem persönlichen Besuch in der öffentlichen Ausschusssitzung', 'answer'],
                  ['auch Menschen ohne deutschen Pass oder Parteimitgliedschaft ihre direkte Umgebung spürbar mitgestalten können', 'answer'],
                  ['vorausgesetzt, die Städte senken sprachliche Hürden bei ihren Beteiligungsportalen', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Sabine Reimann (59, langjährige Schatzmeisterin in einem Sportverein)',
                meta: 'Bürgerforum · vor 2 Tagen',
                de: 'Seit zwanzig Jahren führe ich ehrenamtlich die Kasse unseres Breitensportvereins mit vierhundert Mitgliedern, aber im kommenden Herbst werde ich nicht mehr kandidieren. Nicht die Arbeit mit Kindern und Trainern erschöpft mich, sondern die Flut neuer Nachweispflichten: Für jeden kleinen Zuschuss von fünfhundert Euro muss ich heute seitenlange Anträge, Datenschutzbelehrungen und Verwendungsnachweise ausfüllen. Wenn Kommunen Vereinen künftig wenigstens kostenlose Musterverträge und eine zentrale Beratungsstelle für Vereinsrecht bereitstellen würden, fänden sich sicher auch wieder Jüngere für Vorstandsämter.',
                marks: [
                  ['im kommenden Herbst werde ich nicht mehr kandidieren', 'clue'],
                  ['Für jeden kleinen Zuschuss von fünfhundert Euro muss ich heute seitenlange Anträge, Datenschutzbelehrungen und Verwendungsnachweise ausfüllen', 'answer'],
                  ['kostenlose Musterverträge und eine zentrale Beratungsstelle für Vereinsrecht bereitstellen würden', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Tarek (32, Softwareentwickler & Teilnehmer an einem ausgelosten Bürgerrat)',
                meta: 'Bürgerforum · vor 5 Tagen',
                de: 'Als letztes Jahr der offizielle Brief der Stadt im Briefkasten lag, ich sei per Zufall für den kommunalen Bürgerrat zum Thema Wohnen ausgelost worden, wollte ich eigentlich sofort absagen. Mit Kommunalpolitik hatte ich zuvor nichts am Hut, und mir graute vor hitzigen Streitgesprächen. Zu meiner großen Überraschung entwickelte sich an den drei Wochenenden jedoch eine ausgesprochen faire Diskussionskultur: Durch professionelle Moderation kamen auch leise Stimmen zu Wort, und ich habe erstmals nachvollzogen, wie knapp städtische Haushalte tatsächlich sind. Trotzdem war ich später enttäuscht, dass der Stadtrat zwei unserer wichtigsten Vorschläge ohne nähere Begründung vertagte.',
                marks: [
                  ['per Zufall für den kommunalen Bürgerrat zum Thema Wohnen ausgelost worden', 'clue'],
                  ['wollte ich eigentlich sofort absagen', 'trap'],
                  ['Durch professionelle Moderation kamen auch leise Stimmen zu Wort, und ich habe erstmals nachvollzogen, wie knapp städtische Haushalte tatsächlich sind', 'answer'],
                  ['dass der Stadtrat zwei unserer wichtigsten Vorschläge ohne nähere Begründung vertagte', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer beendet die eigene Vorstandstätigkeit wegen des stark gewachsenen Verwaltungsaufwands?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verwaltungs-Stichwort-Falle (b vs. c)',
              en: 'Bureaucracy-keyword split',
              ne: 'प्रशासनिक झन्झटको दुई फरक प्रसंग',
            },
            evidence: 'im kommenden Herbst werde ich nicht mehr kandidieren. ... Für jeden kleinen Zuschuss von fünfhundert Euro muss ich heute seitenlange Anträge, Datenschutzbelehrungen und Verwendungsnachweise ausfüllen.',
            explain: {
              en: 'Lakshmi also felt frustrated by city hall paperwork, but Sabine Reimann explicitly steps down as club treasurer because of mounting grant forms and compliance rules.',
              ne: 'लक्ष्मीले पनि प्रशासनको झन्झट भोगिन्, तर फारम र कागजी प्रक्रियाकै कारण कोषाध्यक्ष पद छाड्ने निर्णय Sabine Reimann को हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer schätzt am eigenen Ehrenamt besonders, dass dort Menschen aus ganz verschiedenen sozialen Gruppen zusammenkommen?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gruppen-Mischung-Falle (a vs. d)',
              en: 'Social-mix comparison trap',
              ne: 'विविध समूहको भेटघाट छुट्याउने जाल',
            },
            evidence: 'Was mir an der Wehr besonders gefällt, ist der Zusammenhalt über alle Generationen hinweg – bei uns sitzen Handwerker, Lehrerinnen und Studierende nach der Übung selbstverständlich an einem Tisch.',
            explain: {
              en: 'Jonas specifically highlights cross-generational solidarity at the volunteer fire brigade, where craftspeople, teachers, and students sit at the same table.',
              ne: 'मिस्त्री, शिक्षक र विद्यार्थी सबै पुस्ता एउटै टेबुलमा बस्ने एकता आफूलाई सबैभन्दा मन पर्ने कुरा Jonas ले लेखेका छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer betont, dass auch Einwohnerinnen und Einwohner ohne Staatsbürgerschaft ihr Viertel aktiv verändern können?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'dass auch Menschen ohne deutschen Pass oder Parteimitgliedschaft ihre direkte Umgebung spürbar mitgestalten können',
            explain: {
              en: 'Lakshmi points out that people without a German passport or party membership can visibly shape their local neighborhood.',
              ne: 'जर्मन पासपोर्ट वा पार्टी सदस्यता नभएका बासिन्दाले पनि आफ्नो टोल बदल्न सक्छन् भन्ने कुरा लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer war zunächst skeptisch, gewann dann aber mehr Verständnis für begrenzte finanzielle Spielräume der Stadt?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Geld-Stichwort-Falle (c vs. d)',
              en: 'Money-keyword split (club vs. city budget)',
              ne: 'बजेट शब्दमा झुक्किने जाल',
            },
            evidence: 'wollte ich eigentlich sofort absagen. ... und ich habe erstmals nachvollzogen, wie knapp städtische Haushalte tatsächlich sind.',
            explain: {
              en: 'Sabine manages a club’s budget, whereas Tarek nearly declined his assembly invitation and ended up learning firsthand how tight municipal budgets really are.',
              ne: 'Sabine ले क्लबको हिसाब हेर्छिन्; सुरुमा अस्वीकार गर्न खोजे पनि पछि सहरको बजेट कति सीमित हुन्छ भनी बुझ्ने Tarek हुन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer beobachtet bei anderen Freiwilligen Konflikte mit ihren Arbeitgebern bei plötzlichen Einsätzen?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Eigene-vs.-Fremde-Erfahrung',
              en: 'Self vs. colleagues distinction',
              ne: 'आफ्नै र अरू साथीको अनुभव छुट्याउने',
            },
            evidence: 'Während mein eigener Meister mich bei einem Alarm anstandslos von der Baustelle freistellt, erzählen mir Kameraden aus anderen Betrieben, dass ihre Chefs jedes Mal verärgert reagieren.',
            explain: {
              en: 'Jonas’s own supervisor releases him smoothly, but he hears from fellow fire-brigade volunteers whose bosses react angrily whenever an emergency alarm goes off.',
              ne: 'Jonas को आफ्नै साहु सहयोगी छन्, तर अरू कम्पनीका साथीहरूका हाकिम आकस्मिक ड्युटी पर्दा रिसाउँछन् भन्ने उनले सुनेका छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer wünscht sich von den Städten kostenfreie rechtliche Vorlagen und fachliche Hilfe für Vereine?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Stadtforderung-Unterschied (b vs. c)',
              en: 'City-request split',
              ne: 'सहरसँगको फरक माग छुट्याउने',
            },
            evidence: 'Wenn Kommunen Vereinen künftig wenigstens kostenlose Musterverträge und eine zentrale Beratungsstelle für Vereinsrecht bereitstellen würden',
            explain: {
              en: 'Lakshmi asks cities to lower language barriers on portals, while Sabine asks municipalities for free template contracts and a central club-law advice office.',
              ne: 'लक्ष्मीले अनलाइन पोर्टलको भाषा सरल पार्न भन्छिन्, जबकि नि:शुल्क नमुना सम्झौता र कानुनी परामर्श केन्द्र माग्ने Sabine Reimann हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Für wen brachte erst die Kombination aus Unterschriften und persönlichem Erscheinen im Ausschuss den Durchbruch?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Handlungsweg-Zuordnung',
              en: 'Action-strategy match',
              ne: 'सफल तरिका चिन्ने प्रश्न',
            },
            evidence: 'Geholfen hat erst eine gut vorbereitete lokale Unterschriftensammlung, gekoppelt mit einem persönlichen Besuch in der öffentlichen Ausschusssitzung.',
            explain: {
              en: 'After months of slow email replies in legal jargon, Lakshmi’s initiative finally moved forward by pairing a local signature drive with attending a public committee meeting in person.',
              ne: 'इमेलबाट काम नबनेपछि स्थानीय हस्ताक्षर संकलन र समितिको खुला बैठकमा प्रत्यक्ष गएर मात्र काम अगाडि बढेको अनुभव लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer kritisiert, dass gewählte Politiker wichtige Empfehlungen kommentarlos aufgeschoben haben?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Behörden-vs.-Stadtrat-Falle (b vs. d)',
              en: 'Administration vs. city council trap',
              ne: 'प्रशासन र नगर परिषद् छुट्याउने जाल',
            },
            evidence: 'Trotzdem war ich später enttäuscht, dass der Stadtrat zwei unserer wichtigsten Vorschläge ohne nähere Begründung vertagte.',
            explain: {
              en: 'Lakshmi criticized administrative legalese in emails, whereas Tarek felt let down when the city council postponed two key assembly proposals without explanation.',
              ne: 'लक्ष्मीले प्रशासनको कानुनी भाषाको आलोचना गरिन्; नगर परिषद्ले बिनाकारण मुख्य प्रस्ताव स्थगित गरेकोमा निराश हुने Tarek हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer ärgerte sich anfangs über schwer verständliche Behördensprache in schriftlichen Antworten?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Reimann' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Anfangsfrust-Falle (b vs. d)',
              en: 'Initial-hesitation vs. jargon frustration',
              ne: 'सुरुको निराशा छुट्याउने जाल',
            },
            evidence: 'Am Anfang war ich frustriert, weil die kommunale Verwaltung unsere ersten E-Mails monatelang nur mit unverständlichem Juristendeutsch beantwortete.',
            explain: {
              en: 'Lakshmi reports being frustrated for months when city hall answered her initiative’s initial emails only in dense legal jargon.',
              ne: 'नगर प्रशासनले महिनौँसम्म बुझ्नै गाह्रो कानुनी भाषामा इमेल फर्काउँदा सुरुमा हैरान भएकी व्यक्ति लक्ष्मी श्रेष्ठ हुन्।',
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
          'Sie lesen in einer politischen Wochenzeitung einen Artikel über Online-Petitionen und ihre Wirkung. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Früher mussten Bürgerinitiativen wochenlang mit Klemmbrettern in Fußgängerzonen stehen, um Unterstützung für ein Anliegen zu sammeln.“ → passt vor den Kontrast „Heute genügen oft wenige Minuten …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Klick für die Demokratie: Was Online-Petitionen wirklich bewegen',
            subhead: 'Digitale Unterschriftensammlungen senken Hürden für politische Mitsprache – doch erst im Zusammenspiel mit echter Öffentlichkeit entfalten sie Wirkung',
            paragraphs: [
              {
                de: 'Früher mussten Bürgerinitiativen wochenlang mit Klemmbrettern in Fußgängerzonen stehen, um Unterstützung für ein Anliegen zu sammeln. Heute genügen oft wenige Minuten am Bildschirm, um eine digitale Petition zu starten und tausende Menschen im ganzen Land zu erreichen. [10] Gerade für Berufstätige, Menschen mit eingeschränkter Mobilität oder Bewohner ländlicher Regionen hat dieser niedrigschwellige Zugang politische Teilhabe erheblich erleichtert.',
                marks: [
                  ['wenige Minuten am Bildschirm, um eine digitale Petition zu starten', 'clue'],
                  ['dieser niedrigschwellige Zugang politische Teilhabe erheblich erleichtert', 'clue'],
                ],
              },
              {
                de: 'Allerdings blicken manche Politikwissenschaftler auch kritisch auf die rasante Zunahme digitaler Unterschriftenlisten. Sie sprechen spöttisch von „Klick-Aktivismus“, weil das Eintragen einer E-Mail-Adresse kaum Zeit kostet und oft schon nach wenigen Sekunden wieder vergessen ist. [11] Eine hohe Zahl an Klicks beweist daher noch lange nicht, wie intensiv sich die Unterzeichnenden tatsächlich mit den Hintergründen auseinandergesetzt haben.',
                marks: [
                  ['sprechen spöttisch von „Klick-Aktivismus“', 'clue'],
                  ['Eine hohe Zahl an Klicks beweist daher noch lange nicht', 'answer'],
                ],
              },
              {
                de: 'Entscheidend für den politischen Erfolg ist deshalb weniger die bloße Menge an Stimmen als vielmehr der gewählte Kanal. Wer ein Anliegen auf einer privaten Kampagnenplattform veröffentlicht, erzeugt zwar mediale Aufmerksamkeit, löst damit aber rechtlich noch keine Prüfpflicht aus. [12] Dort muss der zuständige Petitionsausschuss das Anliegen formell beraten und ab einer festgelegten Unterschriftenzahl sogar eine öffentliche Anhörung ansetzen.',
                marks: [
                  ['löst damit aber rechtlich noch keine Prüfpflicht aus', 'clue'],
                  ['Dort muss der zuständige Petitionsausschuss das Anliegen formell beraten', 'answer'],
                ],
              },
              {
                de: 'In der kommunalen Praxis zeigt sich zudem, dass digitale Aufrufe selten allein zum Ziel führen. Erfolgreiche Initiativen verknüpfen ihre Online-Liste fast immer mit Gesprächen im Viertel, gut recherchierten Faktenblättern und dem direkten Austausch mit Lokaljournalisten. [13] Erst durch diese Mischung aus digitaler Reichweite und sichtbarer Präsenz vor Ort entsteht jener sachliche Druck, dem sich ein Stadtrat kaum noch entziehen kann.',
                marks: [
                  ['verknüpfen ihre Online-Liste fast immer mit Gesprächen im Viertel', 'clue'],
                  ['Erst durch diese Mischung aus digitaler Reichweite und sichtbarer Präsenz vor Ort', 'answer'],
                ],
              },
              {
                de: 'Selbst wenn eine Petition am Ende formal abgelehnt wird, bleibt der Einsatz vieler Initiatoren keineswegs umsonst. Oft rückt eine gut geführte Kampagne ein lange ignoriertes Alltagsproblem – etwa fehlende Zebrastreifen vor Grundschulen oder knappe Kinderarzttermine – überhaupt erst auf die Tagesordnung der Parteien. [14] Auf diese Weise wirken selbst gescheiterte Anträge häufig wie ein Frühwarnsystem für Politik und Verwaltung.',
                marks: [
                  ['bleibt der Einsatz vieler Initiatoren keineswegs umsonst', 'clue'],
                  ['wirken selbst gescheiterte Anträge häufig wie ein Frühwarnsystem', 'answer'],
                ],
              },
              {
                de: 'Damit das Vertrauen in dieses Instrument langfristig wächst, tragen allerdings auch die Empfänger in Parlamenten und Rathäusern Verantwortung. Nichts entmutigt engagierte Bürgerinnen und Bürger schneller als standardisierte Absagebriefe, die erst nach anderthalb Jahren eintreffen. [15] Wo Politik dagegen zügig, verständlich und transparent reagiert, wird aus einem schnellen Mausklick ein lebendiger Baustein der Demokratie.',
                marks: [
                  ['Nichts entmutigt engagierte Bürgerinnen und Bürger schneller als standardisierte Absagebriefe', 'clue'],
                  ['Wo Politik dagegen zügig, verständlich und transparent reagiert', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Denn Entscheidungsträger erkennen schnell, ob hinter einer Forderung bloß anonyme Adressen oder echte, ausdauernde Menschen aus dem Wahlkreis stehen.',
              },
              {
                key: 'b',
                de: 'Manche Unterzeichner klicken zwischen zwei Haltestellen gleich mehrere Aufrufe an, ohne den Begleittext vollständig gelesen zu haben.',
              },
              {
                key: 'c',
                de: 'Bereits im neunzehnten Jahrhundert reichten Handwerkszünfte handgeschriebene Bittschriften bei den Fürstenhöfen ein.',
              },
              {
                key: 'd',
                de: 'Notwendig sind deshalb verbindliche Bearbeitungsfristen und nachvollziehbare Zwischenberichte, die den aktuellen Stand jedes Verfahrens offenlegen.',
              },
              {
                key: 'e',
                de: 'Ohne organisatorisches Budget oder großen Verein im Rücken können Einzelpersonen so binnen Stunden ein öffentliches Thema setzen.',
              },
              {
                key: 'f',
                de: 'Nicht selten greifen Fraktionen einzelne Vorschläge Monate später in eigenen Anträgen wieder auf, obwohl die ursprüngliche Eingabe verworfen wurde.',
              },
              {
                key: 'g',
                de: 'Zugleich beklagen viele kommunale Schwimmbäder steigende Energiekosten während der Wintermonate.',
              },
              {
                key: 'h',
                de: 'Deutlich verbindlicher sind hingegen die offiziellen Petitionsportale des Bundestags, der Landtage oder einzelner Städte.',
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
              de: 'Themenbrücke-Kontrolle',
              en: 'Topic-bridge cohesion check',
              ne: 'वाक्य-जडान पुल जाँच',
            },
            evidence: 'eine digitale Petition zu starten und tausende Menschen im ganzen Land zu erreichen. [10] Gerade für Berufstätige, Menschen mit eingeschränkter Mobilität oder Bewohner ländlicher Regionen hat dieser niedrigschwellige Zugang',
            explain: {
              en: 'Sentence e (“Ohne organisatorisches Budget … können Einzelpersonen so …”) extends the ease of launching a digital petition and directly sets up “dieser niedrigschwellige Zugang”.',
              ne: 'वाक्य e ले ठूलो बजेट वा संस्थाबिनै व्यक्तिले मुद्दा उठाउन सक्ने कुरा थप्छ, जुन लगत्तै आउने “dieser niedrigschwellige Zugang” सँग ठ्याक्कै जोडिन्छ।',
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
              de: 'Beispiel-Folge-Brücke („Klick-Aktivismus → daher“)',
              en: 'Illustration-to-conclusion bridge',
              ne: 'उदाहरण र निष्कर्ष जोड्ने पुल',
            },
            evidence: 'sprechen spöttisch von „Klick-Aktivismus“ ... [11] Eine hohe Zahl an Klicks beweist daher noch lange nicht',
            explain: {
              en: 'Sentence b illustrates “Klick-Aktivismus” (signing several petitions between two bus stops without reading them), directly motivating “beweist daher noch lange nicht”.',
              ne: 'वाक्य b ले पूरा नपढी हतारमा क्लिक गर्ने बानीको उदाहरण दिन्छ, जसले लगत्तै आउने “beweist daher noch lange nicht” को आधार बनाउँछ।',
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
              de: 'Ortsreferenz-Falle („Dort“)',
              en: 'Local-reference anchor (“Dort”)',
              ne: '“Dort” स्थान-संकेत मिलान',
            },
            evidence: 'löst damit aber rechtlich noch keine Prüfpflicht aus. [12] Dort muss der zuständige Petitionsausschuss das Anliegen formell beraten',
            explain: {
              en: 'Sentence h contrasts private sites with official parliamentary and municipal petition portals (“hingegen”), giving “Dort” in the next sentence its exact antecedent.',
              ne: 'वाक्य h ले निजी साइटको तुलनामा संसद र नगरपालिकाको आधिकारिक पोर्टल (“hingegen”) चिनाउँछ, जसलाई लगत्तैको “Dort” ले जनाउँछ।',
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
              de: 'Begründungs-Kette („Denn … → Erst durch diese Mischung“)',
              en: 'Reason-to-payoff chain',
              ne: 'कारण र प्रभाव शृंखला जाँच',
            },
            evidence: 'mit Gesprächen im Viertel, gut recherchierten Faktenblättern und dem direkten Austausch mit Lokaljournalisten. [13] Erst durch diese Mischung aus digitaler Reichweite und sichtbarer Präsenz vor Ort',
            explain: {
              en: 'Sentence a (“Denn Entscheidungsträger erkennen schnell …”) explains why combining online signatures with visible local presence matters, leading smoothly into “Erst durch diese Mischung”.',
              ne: 'वाक्य a ले अनलाइन नाम मात्र होइन वास्तविक स्थानीय मान्छे पछाडि छन् कि छैनन् भनी नेताहरूले बुझ्ने कारण दिन्छ, जसले “Erst durch diese Mischung” जोड्छ।',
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
              de: 'Folge-Erweiterung („abgelehnt → verworfen → gescheiterte Anträge“)',
              en: 'Rejected-petition continuity check',
              ne: 'अस्वीकृत निवेदनको निरन्तरता जाँच',
            },
            evidence: 'auf die Tagesordnung der Parteien. [14] Auf diese Weise wirken selbst gescheiterte Anträge häufig wie ein Frühwarnsystem',
            explain: {
              en: 'Sentence f shows how council groups often pick up ideas months later even after the original petition was turned down, directly justifying “Auf diese Weise wirken selbst gescheiterte Anträge”.',
              ne: 'वाक्य f ले मूल निवेदन अस्वीकृत भए पनि पछि दलहरूले ती सुझाव आफ्नै प्रस्तावमा समेट्ने बताउँछ, जसले “gescheiterte Anträge” लाई स्पष्ट पार्छ।',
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
              en: 'Off-track distractor exclusion',
              ne: 'अप्रासंगिक वाक्य हटाउने जाँच',
            },
            evidence: 'Nichts entmutigt engagierte Bürgerinnen und Bürger schneller als standardisierte Absagebriefe, die erst nach anderthalb Jahren eintreffen. [15] Wo Politik dagegen zügig, verständlich und transparent reagiert',
            explain: {
              en: 'Sentence d demands binding processing deadlines and clear status updates (“deshalb”) in direct response to 18-month form rejections. Sentences c (19th-century guilds) and g (pool energy costs) are off-topic distractors.',
              ne: 'वाक्य d ले डेढ वर्ष ढिलो आउने औपचारिक अस्वीकृतिको समाधानस्वरूप स्पष्ट समयसीमा र अद्यावधिक विवरण माग्छ। वाक्य c र g प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über ausgeloste Bürgerräte in deutschen Kommunen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Losverfahren statt Parteibuch: Wie ausgeloste Bürgerräte Kommunen verändern',
            subhead: 'Zufällig ausgewählte Bürgerinnen und Bürger beraten über Klimaschutz, Verkehr und Haushalt – zwischen demokratischem Aufbruch und politischer Skepsis',
            paragraphs: [
              {
                de: 'In immer mehr deutschen Städten und Landkreisen flattert Einwohnerinnen und Einwohnern unerwartet ein dicker Brief des Rathauses ins Haus: eine Einladung, per Losverfahren Mitglied eines kommunalen Bürgerrats zu werden. Lange bevor die jüngsten Haushaltskrisen die Rathäuser trafen oder soziale Medien die Streitkultur verschärften, registrierten Bürgermeisterinnen bereits eine schwindende Bindung an klassische Ortsparteien. Klassische Bürgerversammlungen erreichten meist nur noch eine kleine, ohnehin gut vernetzte Minderheit, während breite Teile der Bevölkerung sich von lokalen Entscheidungen abkoppelten.',
                marks: [
                  ['Lange bevor die jüngsten Haushaltskrisen die Rathäuser trafen oder soziale Medien die Streitkultur verschärften', 'trap'],
                  ['registrierten Bürgermeisterinnen bereits eine schwindende Bindung an klassische Ortsparteien', 'clue'],
                  ['Klassische Bürgerversammlungen erreichten meist nur noch eine kleine, ohnehin gut vernetzte Minderheit', 'answer'],
                ],
              },
              {
                de: 'Das Prinzip der neuen Gremien wirkt bestechend einfach: Per Zufall ausgewählte Einwohnerinnen tagen an mehreren Wochenenden, lassen sich von unabhängigen Fachleuten über Fakten und Kosten informieren und formulieren am Ende gemeinsame Empfehlungen für den Stadtrat. Die Demokratieforscherin Dr. Lena Bergmann bewertet das Instrument dennoch differenziert: Ausgeloste Räte seien dann eine echte Bereicherung, wenn die Fragestellung vorab klar eingegrenzt und realistisch finanzierbar sei. Werden hingegen vage Wunschlisten ohne Bezug zu kommunalen Zuständigkeiten gesammelt, produziere das Verfahren vor allem neue Enttäuschung.',
                marks: [
                  ['bewertet das Instrument dennoch differenziert', 'clue'],
                  ['dann eine echte Bereicherung, wenn die Fragestellung vorab klar eingegrenzt und realistisch finanzierbar sei', 'answer'],
                  ['vage Wunschlisten ohne Bezug zu kommunalen Zuständigkeiten', 'clue'],
                ],
              },
              {
                de: 'Ein bemerkenswertes Praxisbeispiel liefert eine mittelgroße Stadt in Baden-Württemberg, die einen Bürgerrat über die Neugestaltung ihres zentralen Marktplatzes beraten ließ. Zwar änderte das Votum nichts an der insgesamt knappen Bauzeit, doch erstmals verständigten sich Geschäftsleute, junge Familien und Senioren im Vorfeld auf ein gemeinsames Konzept aus schattigen Bäumen, barrierefreien Wegen und begrenzten Lieferzonen – sodass der nachfolgende Beschluss im Stadtrat ohne jahrelange Klagen und Proteste verabschiedet werden konnte.',
                marks: [
                  ['änderte das Votum nichts an der insgesamt knappen Bauzeit', 'trap'],
                  ['sodass der nachfolgende Beschluss im Stadtrat ohne jahrelange Klagen und Proteste verabschiedet werden konnte', 'answer'],
                ],
              },
              {
                de: 'Gleichwohl melden sich auch nachdenkliche Stimmen aus der Kommunalpolitik und der Rechtswissenschaft zu Wort. Mehrere erfahrene Stadträte zweifeln nicht am guten Willen der ausgelosten Bürger, fürchten aber eine schleichende Verschiebung politischer Verantwortung: Während gewählte Abgeordnete sich alle fünf Jahre an der Wahlurne für unpopuläre Sparbeschlüsse rechtfertigen müssen, lösen sich Bürgerräte nach der Übergabe ihres Berichts wieder auf und tragen keinerlei Haftung für spätere Haushaltsfolgen.',
                marks: [
                  ['zweifeln nicht am guten Willen der ausgelosten Bürger', 'trap'],
                  ['lösen sich Bürgerräte nach der Übergabe ihres Berichts wieder auf und tragen keinerlei Haftung für spätere Haushaltsfolgen', 'answer'],
                ],
              },
              {
                de: 'Um solchen Spannungen vorzubeugen, erprobt eine norddeutsche Hafenstadt seit anderthalb Jahren ein neuartiges „Begleit-Tandem“. Schon während der Sitzungen des Bürgerrats sitzen drei Fachbeamte der Stadtverwaltung als stille Auskunftspersonen mit im Saal, die sofort prüfen, ob eine Idee rechtlich zulässig und im Haushalt bezahlbar ist. Die inhaltliche Entscheidung über die Empfehlungen verbleibt dabei vollständig bei den ausgelosten Bürgerinnen, doch unrealistische Sackgassen lassen sich frühzeitig vermeiden.',
                marks: [
                  ['sitzen drei Fachbeamte der Stadtverwaltung als stille Auskunftspersonen mit im Saal, die sofort prüfen, ob eine Idee rechtlich zulässig und im Haushalt bezahlbar ist', 'answer'],
                  ['Die inhaltliche Entscheidung über die Empfehlungen verbleibt dabei vollständig bei den ausgelosten Bürgerinnen', 'trap'],
                ],
              },
              {
                de: 'Insgesamt deutet vieles darauf hin, dass ausgeloste Räte weder ein Wundermittel gegen jede Politikverdrossenheit noch eine Gefahr für die parlamentarische Demokratie darstellen. Dort, wo Kommunen den Auftrag ehrlich definieren, professionelle Moderation finanzieren und den späteren Umgang mit den Ergebnissen transparent dokumentieren, können sie verhärtete Fronten aufbrechen und verloren gegangenes Vertrauen zwischen Rathaus und Bürgerschaft behutsam erneuern.',
                marks: [
                  ['weder ein Wundermittel gegen jede Politikverdrossenheit noch eine Gefahr für die parlamentarische Demokratie', 'clue'],
                  ['den Auftrag ehrlich definieren, professionelle Moderation finanzieren und den späteren Umgang mit den Ergebnissen transparent dokumentieren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Welchen tieferliegenden Grund nennt der erste Absatz für das wachsende Interesse an Bürgerräten?',
            options: [
              { key: 'a', label: 'a', text: 'Bisherige Bürgerversammlungen erreichten fast nur eine kleine, ohnehin aktive Gruppe.' },
              { key: 'b', label: 'b', text: 'Aktuelle Haushaltskrisen machten gewählte Ortsparteien plötzlich handlungsunfähig.' },
              { key: 'c', label: 'c', text: 'Soziale Netzwerke hatten klassische Rathausbriefe bereits vollständig verdrängt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Timeline-inversion trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'Klassische Bürgerversammlungen erreichten meist nur noch eine kleine, ohnehin gut vernetzte Minderheit, während breite Teile der Bevölkerung sich von lokalen Entscheidungen abkoppelten.',
            explain: {
              en: 'Budget crises and social media came later (“Lange bevor”). The deeper root was declining party ties and traditional assemblies reaching only a small, well-connected minority.',
              ne: 'बजेट संकट र सोसल मिडिया त पछि आएका हुन्। मुख्य कारण परम्परागत भेलाले पहिलेदेखि सक्रिय सानो समूहलाई मात्र समेट्न सक्नु थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Unter welcher Bedingung hält die Forscherin Dr. Lena Bergmann Bürgerräte für sinnvoll?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn Bürgerinnen möglichst viele offene Wünsche ohne Finanzgrenzen sammeln dürfen.' },
              { key: 'b', label: 'b', text: 'Wenn sie ohne Beteiligung unabhängiger Fachleute über lokale Projekte entscheiden.' },
              { key: 'c', label: 'c', text: 'Wenn das Thema vorab genau abgesteckt und finanziell umsetzbar ist.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Bedingungs-Genauigkeit („wenn … hingegen“)',
              en: 'Conditional-stance check',
              ne: 'सर्तसहितको मूल्यांकन जाँच',
            },
            evidence: 'Ausgeloste Räte seien dann eine echte Bereicherung, wenn die Fragestellung vorab klar eingegrenzt und realistisch finanzierbar sei.',
            explain: {
              en: 'Bergmann warns against vague wish lists; assemblies work well only when the topic is clearly scoped in advance and realistically affordable.',
              ne: 'अस्पष्ट इच्छासूचीले निराशा मात्र ल्याउँछ; विषय पहिले नै स्पष्ट सीमित गरिएको र बजेटले धान्ने भए मात्र नागरिक सभा उपयोगी हुन्छ भन्ने Dr. Bergmann को भनाइ हो।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welchen konkreten Erfolg brachte der Bürgerrat zum Marktplatz in Baden-Württemberg?',
            options: [
              { key: 'a', label: 'a', text: 'Die geplante Bauzeit für die Umbauarbeiten konnte deutlich verkürzt werden.' },
              { key: 'b', label: 'b', text: 'Der spätere Ratsbeschluss kam dank vorheriger Einigung ohne lange Streitigkeiten zustande.' },
              { key: 'c', label: 'c', text: 'Geschäftsleute verzichteten freiwillig auf sämtliche Lieferzonen am Platz.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Keine-Wirkung-Falle („änderte nichts“)',
              en: 'No-effect distractor trap',
              ne: 'असर नपरेको बुँदाको जाल',
            },
            evidence: 'sodass der nachfolgende Beschluss im Stadtrat ohne jahrelange Klagen und Proteste verabschiedet werden konnte.',
            explain: {
              en: 'Construction time didn’t shrink (“änderte nichts”) and limited delivery zones stayed; the win was early agreement that let the council pass the plan without years of lawsuits and protests.',
              ne: 'निर्माण अवधि घटेन र डेलिभरी जोन पनि सीमित रूपमा रह्यो; मुख्य उपलब्धि त पहिले नै सहमति जुटेर वर्षौँको मुद्दा र विरोधबिना निर्णय पास हुनु थियो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welchen Einwand erheben kritische Stadträte gegen ausgeloste Bürgerräte?',
            options: [
              { key: 'a', label: 'a', text: 'Ausgeloste Mitglieder müssen für spätere Haushaltsfolgen keine politische Verantwortung tragen.' },
              { key: 'b', label: 'b', text: 'Den zufällig ausgewählten Bürgerinnen fehlt es grundsätzlich an gutem Willen.' },
              { key: 'c', label: 'c', text: 'Kommunalwahlen müssten wegen der Räte häufiger als alle fünf Jahre stattfinden.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verneinter-Vorwurf-Falle („zweifeln nicht“)',
              en: 'Dismissed-accusation trap',
              ne: 'नकारिएको आरोपको जाल',
            },
            evidence: 'lösen sich Bürgerräte nach der Übergabe ihres Berichts wieder auf und tragen keinerlei Haftung für spätere Haushaltsfolgen.',
            explain: {
              en: 'Councilors do not doubt citizens’ goodwill (“zweifeln nicht”); they worry assemblies disband after submitting reports and face no voter accountability for budget consequences.',
              ne: 'नगर सदस्यहरूले नागरिकको नियतमा शंका गरेका होइनन्, बरु प्रतिवेदन बुझाएपछि सभा विघटन हुने र पछिल्लो बजेट असरको जिम्मा लिनु नपर्ने चिन्ता व्यक्त गरेका हुन्।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wie funktioniert das „Begleit-Tandem“ in der norddeutschen Hafenstadt?',
            options: [
              { key: 'a', label: 'a', text: 'Verwaltungsbeamte stimmen am Ende über die Empfehlungen des Bürgerrats mit ab.' },
              { key: 'b', label: 'b', text: 'Verwaltungsfachleute prüfen laufend die rechtliche und finanzielle Machbarkeit, ohne mitzuentscheiden.' },
              { key: 'c', label: 'c', text: 'Ausgeloste Bürger ersetzen vorübergehend die Fachbeamten in der Stadtverwaltung.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Rollen-Grenze-Falle',
              en: 'Role-boundary trap',
              ne: 'भूमिकाको सीमा झुक्किने जाल',
            },
            evidence: 'sitzen drei Fachbeamte der Stadtverwaltung als stille Auskunftspersonen mit im Saal, die sofort prüfen, ob eine Idee rechtlich zulässig und im Haushalt bezahlbar ist. Die inhaltliche Entscheidung über die Empfehlungen verbleibt dabei vollständig bei den ausgelosten Bürgerinnen',
            explain: {
              en: 'Three city officials sit in solely as quiet fact-checkers for legal and budget feasibility, while the randomly drawn citizens keep 100% of the decision power.',
              ne: 'प्रशासनका तीन कर्मचारी कानुनी र बजेट सम्भाव्यता मात्र जाँच्न चुपचाप बस्छन्, तर निर्णय लिने पूरा अधिकार छानिएका नागरिककै हातमा रहन्छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Zu welcher Einschätzung kommt der Artikel im letzten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Bürgerräte werden die Politikverdrossenheit in absehbarer Zeit vollständig beseitigen.' },
              { key: 'b', label: 'b', text: 'Bürgerräte gefährden langfristig die Funktionsfähigkeit gewählter Parlamente.' },
              { key: 'c', label: 'c', text: 'Bei klarem Auftrag, guter Moderation und Transparenz können Bürgerräte Vertrauen stärken.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced conclusion',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Dort, wo Kommunen den Auftrag ehrlich definieren, professionelle Moderation finanzieren und den späteren Umgang mit den Ergebnissen transparent dokumentieren, können sie verhärtete Fronten aufbrechen und verloren gegangenes Vertrauen zwischen Rathaus und Bürgerschaft behutsam erneuern.',
            explain: {
              en: 'The writer rejects both extremes (cure-all vs. threat to parliaments): with an honest mandate, solid moderation, and transparent follow-up, assemblies can rebuild trust.',
              ne: 'लेखक दुवै अतिवाद (जादुई औषधि वा संसदको खतरा) अस्वीकार गर्दै स्पष्ट लक्ष्य, राम्रो सहजीकरण र पारदर्शी प्रक्रियाले विश्वास बढाउन सक्ने बताउँछन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Brauchen Städte mehr verbindliche Bürgerentscheide statt reiner Ratsbeschlüsse?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag d).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand befürchtet, dass häufige Bürgerentscheide wichtige Infrastrukturprojekte über Jahre hinweg blockieren können.',
          options: [],
          answer: 'd (Werner, 61)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Brauchen Städte mehr verbindliche Bürgerentscheide statt reiner Ratsbeschlüsse?',
            cards: [
              {
                key: 'a',
                title: 'Selina (28)',
                meta: 'Kommentar a',
                de: 'Ich befürworte mehr direkte Abstimmungen ausdrücklich – allerdings nur unter einer klaren Bedingung: Vor dem Wahltag muss jeder Haushalt ein neutrales Informationsheft erhalten, in dem Befürworter, Gegner und die voraussichtlichen Kosten auf zwei Seiten sachlich gegenübergestellt werden. Ohne verlässliche Fakten entscheidet sonst bloß die lauteste Plakatkampagne.',
                marks: [
                  ['allerdings nur unter einer klaren Bedingung', 'clue'],
                  ['ein neutrales Informationsheft erhalten, in dem Befürworter, Gegner und die voraussichtlichen Kosten auf zwei Seiten sachlich gegenübergestellt werden', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Markus (44)',
                meta: 'Kommentar b',
                de: 'Bei unserem letzten Bürgerentscheid über den Neubau einer Stadtbahn lag die Beteiligung am Ende bei mageren dreiundzwanzig Prozent. Wenn am Schluss eine kleine, extrem mobilisierte Minderheit ein Projekt kippt, von dem eigentlich Zehntausende Pendler profitiert hätten, hat das für mich wenig mit gerechter Mehrheitsentscheidung zu tun.',
                marks: [
                  ['lag die Beteiligung am Ende bei mageren dreiundzwanzig Prozent', 'clue'],
                  ['eine kleine, extrem mobilisierte Minderheit ein Projekt kippt, von dem eigentlich Zehntausende Pendler profitiert hätten', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Aylin (21)',
                meta: 'Kommentar c',
                de: 'Bei uns im Ort durfte ich neulich zum ersten Mal direkt darüber abstimmen, ob die alte Markthalle abgerissen oder als Kulturzentrum erhalten wird. Nie zuvor habe ich erlebt, dass in Bussen, Bäckereien und Sportvereinen wochenlang so respektvoll und intensiv über unsere eigene Stadt diskutiert wurde – allein dieser Austausch war Gold wert.',
                marks: [
                  ['ob die alte Markthalle abgerissen oder als Kulturzentrum erhalten wird', 'clue'],
                  ['dass in Bussen, Bäckereien und Sportvereinen wochenlang so respektvoll und intensiv über unsere eigene Stadt diskutiert wurde', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Werner (61)',
                meta: 'Kommentar d · Beispiel (0)',
                de: 'Eine moderne Großstadt braucht Planungssicherheit für Brücken, Stromnetze und Schulen. Wenn jedes größere Bauvorhaben durch immer neue Volksbegehren gestoppt und über Jahre verzögert wird, laufen uns am Ende die Baukosten komplett davon.',
                marks: [
                  ['durch immer neue Volksbegehren gestoppt und über Jahre verzögert wird', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Petra (52)',
                meta: 'Kommentar e',
                de: 'Ein einfaches Ja oder Nein auf dem Stimmzettel passt schlicht nicht zu komplexen kommunalen Fragen. Bei einem neuen Wohngebiet geht es ja nicht nur um Bauen oder Nichtbauen, sondern um Stockwerke, Sozialwohnungen und Grünflächen. Solche Kompromisse lassen sich in einem gewählten Ausschuss viel feiner austarieren als per Abstimmungskreuz.',
                marks: [
                  ['Ein einfaches Ja oder Nein auf dem Stimmzettel passt schlicht nicht zu komplexen kommunalen Fragen', 'answer'],
                  ['lassen sich in einem gewählten Ausschuss viel feiner austarieren', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'Daniel (37)',
                meta: 'Kommentar f',
                de: 'Alle fünf Jahre bloß eine Parteiliste anzukreuzen, reicht vielen Menschen heute nicht mehr aus. Wenn eine Stadt Millionen für ein prestigeträchtiges Kongresszentrum ausgeben will, über das im Wahlkampf kein einziges Wort verloren wurde, müssen die Bürgerinnen dazwischen ein direktes Mitspracherecht haben.',
                marks: [
                  ['Alle fünf Jahre bloß eine Parteiliste anzukreuzen, reicht vielen Menschen heute nicht mehr aus', 'clue'],
                  ['über das im Wahlkampf kein einziges Wort verloren wurde, müssen die Bürgerinnen dazwischen ein direktes Mitspracherecht haben', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Karin (49)',
                meta: 'Kommentar g',
                de: 'Viel wichtiger als politische Debatten finde ich ganz praktisches Anpacken vor der eigenen Haustür. Seit unser Hausgemeinschaftsverein zweimal im Jahr den nahegelegenen Stadtpark von Müll befreit und neue Blumenkästen bepflanzt, fühlen sich alle Mieter deutlich wohler.',
                marks: [
                  ['ganz praktisches Anpacken vor der eigenen Haustür', 'trap'],
                  ['den nahegelegenen Stadtpark von Müll befreit', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Rolf (68)',
                meta: 'Kommentar h',
                de: 'In unserer Schweizer Nachbargemeinde, wo ich zehn Jahre gelebt habe, gehören regelmäßige Sachabstimmungen völlig selbstverständlich zum Alltag. Dort gehen selbst kleine Änderungen ruhig über die Bühne, weil die Bürger früh lernen, sowohl die Vorteile als auch die Steuerfolgen ihrer Entscheidung mitzutragen.',
                marks: [
                  ['In unserer Schweizer Nachbargemeinde, wo ich zehn Jahre gelebt habe', 'answer'],
                  ['sowohl die Vorteile als auch die Steuerfolgen ihrer Entscheidung mitzutragen', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer fordert direkte Mitsprache zwischen regulären Wahlterminen, besonders bei unangekündigten Großprojekten?',
            options: [
              { key: 'a', label: 'a', text: 'Selina' },
              { key: 'b', label: 'b', text: 'Markus' },
              { key: 'c', label: 'c', text: 'Aylin' },
              { key: 'd', label: 'd', text: 'Werner' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Karin' },
              { key: 'h', label: 'h', text: 'Rolf' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Großprojekt-Stichwort-Falle (d vs. f)',
              en: 'Big-project angle split',
              ne: 'ठूलो परियोजनाको फरक दृष्टिकोण',
            },
            evidence: 'Wenn eine Stadt Millionen für ein prestigeträchtiges Kongresszentrum ausgeben will, über das im Wahlkampf kein einziges Wort verloren wurde, müssen die Bürgerinnen dazwischen ein direktes Mitspracherecht haben.',
            explain: {
              en: 'Daniel (f) argues that voting every five years is not enough when cities plan costly projects never mentioned during the election campaign.',
              ne: 'पाँच वर्षमा एक पटक भोट हाल्नु पर्याप्त छैन र चुनावमा नभनिएका महँगा परियोजनामा बीचमै नागरिकको प्रत्यक्ष मत चाहिन्छ भन्ने Daniel (f) हुन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer warnt davor, dass niedrige Wahlbeteiligung eine kleine, gut organisierte Gruppe über die Mehrheit entscheiden lässt?',
            options: [
              { key: 'a', label: 'a', text: 'Selina' },
              { key: 'b', label: 'b', text: 'Markus' },
              { key: 'c', label: 'c', text: 'Aylin' },
              { key: 'd', label: 'd', text: 'Werner' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Karin' },
              { key: 'h', label: 'h', text: 'Rolf' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Minderheit-vs.-Mehrheit-Fokus',
              en: 'Low-turnout skew check',
              ne: 'कम मतदान प्रतिशतको जोखिम चिन्ने',
            },
            evidence: 'lag die Beteiligung am Ende bei mageren dreiundzwanzig Prozent. Wenn am Schluss eine kleine, extrem mobilisierte Minderheit ein Projekt kippt, von dem eigentlich Zehntausende Pendler profitiert hätten',
            explain: {
              en: 'Markus (b) recalls a tram referendum with just 23% turnout where a highly mobilized minority blocked a project benefiting tens of thousands of commuters.',
              ne: '२३% मात्र मतदान हुँदा सानो सक्रिय समूहले हजारौँ यात्रुलाई फाइदा हुने योजना रोकेको उदाहरण दिँदै Markus (b) ले चेतावनी दिएका छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer verweist auf gute Erfahrungen im Ausland, wo Bürgerinnen durch Abstimmungen auch finanzielle Folgen mitbedenken?',
            options: [
              { key: 'a', label: 'a', text: 'Selina' },
              { key: 'b', label: 'b', text: 'Markus' },
              { key: 'c', label: 'c', text: 'Aylin' },
              { key: 'd', label: 'd', text: 'Werner' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Karin' },
              { key: 'h', label: 'h', text: 'Rolf' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Kosten-Stichwort-Falle (a vs. h)',
              en: 'Cost-keyword split',
              ne: 'खर्च शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'In unserer Schweizer Nachbargemeinde, wo ich zehn Jahre gelebt habe, gehören regelmäßige Sachabstimmungen völlig selbstverständlich zum Alltag. ... sowohl die Vorteile als auch die Steuerfolgen ihrer Entscheidung mitzutragen.',
            explain: {
              en: 'Rolf (h) draws on ten years living in a Swiss municipality where regular ballots train citizens to weigh both benefits and tax consequences.',
              ne: 'स्विस नगरपालिकामा दस वर्ष बसेको अनुभव सुनाउँदै त्यहाँ नागरिकले फाइदासँगै करको भार पनि बुझ्ने गरेको कुरा Rolf (h) ले लेखेका छन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer knüpft die Zustimmung zu Bürgerentscheiden an objektive, vorab verteilte Vergleichsinformationen für alle Haushalte?',
            options: [
              { key: 'a', label: 'a', text: 'Selina' },
              { key: 'b', label: 'b', text: 'Markus' },
              { key: 'c', label: 'c', text: 'Aylin' },
              { key: 'd', label: 'd', text: 'Werner' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Karin' },
              { key: 'h', label: 'h', text: 'Rolf' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingte-Zustimmung-Check',
              en: 'Conditional-support match',
              ne: 'सर्तसहितको समर्थन पहिचान',
            },
            evidence: 'Vor dem Wahltag muss jeder Haushalt ein neutrales Informationsheft erhalten, in dem Befürworter, Gegner und die voraussichtlichen Kosten auf zwei Seiten sachlich gegenübergestellt werden.',
            explain: {
              en: 'Selina (a) supports direct ballots only if every household receives a neutral two-page booklet comparing pros, cons, and expected costs ahead of voting day.',
              ne: 'मतदानअघि हरेक घरमा पक्ष, विपक्ष र अनुमानित खर्च तुलना गरिएको निष्पक्ष पुस्तिका पुर्‍याउनुपर्ने सर्त Selina (a) ले राखेकी छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer hält pauschale Ja-oder-Nein-Abstimmungen für ungeeignet, um feine Detailkompromisse auszuhandeln?',
            options: [
              { key: 'a', label: 'a', text: 'Selina' },
              { key: 'b', label: 'b', text: 'Markus' },
              { key: 'c', label: 'c', text: 'Aylin' },
              { key: 'd', label: 'd', text: 'Werner' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Karin' },
              { key: 'h', label: 'h', text: 'Rolf' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Kritik-Unterschied (b vs. e)',
              en: 'Turnout vs. binary-format critique',
              ne: 'मतदान दर र हो/होइन ढाँचाको आलोचना छुट्याउने',
            },
            evidence: 'Ein einfaches Ja oder Nein auf dem Stimmzettel passt schlicht nicht zu komplexen kommunalen Fragen. ... Solche Kompromisse lassen sich in einem gewählten Ausschuss viel feiner austarieren als per Abstimmungskreuz.',
            explain: {
              en: 'Petra (e) explains that binary yes/no ballots cannot balance housing details like building heights, social housing, and green space the way an elected committee can.',
              ne: 'आवास योजनाका तल्ला, हरियाली र सामाजिक कोटाजस्ता जटिल कुरा साधारण हो/होइन भोटबाट मिलाउन सकिँदैन भन्ने धारणा Petra (e) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer hebt hervor, dass eine lokale Abstimmung zu lebhaften, fairen Alltagsgesprächen in der gesamten Stadt geführt hat?',
            options: [
              { key: 'a', label: 'a', text: 'Selina' },
              { key: 'b', label: 'b', text: 'Markus' },
              { key: 'c', label: 'c', text: 'Aylin' },
              { key: 'd', label: 'd', text: 'Werner' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Karin' },
              { key: 'h', label: 'h', text: 'Rolf' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ablenker-Falle (Karin g)',
              en: 'Off-topic distractor check (Karin g)',
              ne: 'प्रसंगबाहिरको कमेन्ट (g) बाट जोगिने',
            },
            evidence: 'Nie zuvor habe ich erlebt, dass in Bussen, Bäckereien und Sportvereinen wochenlang so respektvoll und intensiv über unsere eigene Stadt diskutiert wurde',
            explain: {
              en: 'Aylin (c) praises how a local ballot on the old market hall sparked weeks of respectful everyday discussion in buses, bakeries, and sports clubs. (Karin g is the unused distractor about park litter cleanups.)',
              ne: 'पुरानो बजार हलको मतदानले बस, बेकरी र खेल क्लबमा हप्तौँसम्म सभ्य छलफल चलाएको अनुभव Aylin (c) को हो। (Karin g पार्क सफाइको प्रसंगबाहिरको जाल हो।)',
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
          'Sie lesen Auszüge aus der Satzung eines gemeinnützigen Kultur- und Nachbarschaftsvereins. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Satzung des gemeinnützigen Kultur- und Nachbarschaftsvereins „Offenes Viertel e. V.“ (Auszug)',
            subhead: 'Verbindliche Bestimmungen für Mitgliedschaft, Mitgliederversammlung und Vorstandswahl',
            paragraphs: [
              {
                de: '(28) · Die ordentliche Mitgliederversammlung findet mindestens einmal jährlich im ersten Kalenderhalbjahr statt und wird vom Vorstand unter Angabe der vorläufigen Tagesordnung mindestens vier Wochen im Voraus schriftlich oder per E-Mail einberufen. Anträge von Mitgliedern auf Ergänzung der Tagesordnung müssen spätestens zehn Tage vor dem Versammlungstermin in Textform beim Vorstand eingehen. Jede ordnungsgemäß einberufene Mitgliederversammlung ist unabhängig von der Zahl der erschienenen Stimmberechtigten beschlussfähig.',
                marks: [
                  ['mindestens vier Wochen im Voraus schriftlich oder per E-Mail einberufen', 'answer'],
                  ['Anträge von Mitgliedern auf Ergänzung der Tagesordnung müssen spätestens zehn Tage vor dem Versammlungstermin', 'answer'],
                  ['unabhängig von der Zahl der erschienenen Stimmberechtigten beschlussfähig', 'answer'],
                ],
              },
              {
                de: '(29) · Der aus drei gleichberechtigten Personen bestehende Vorstand wird von der Mitgliederversammlung für die Dauer von zwei Jahren gewählt und führt seine Aufgaben grundsätzlich ehrenamtlich aus; nachgewiesene Auslagen für Büromaterial oder Fahrtkosten werden gegen Beleg erstattet. Zur Sicherung einer ordnungsgemäßen Mittelverwendung wählt die Versammlung zudem zwei unabhängige Kassenprüferinnen, die dem Vorstand nicht angehören dürfen und einmal jährlich sämtliche Kontobelege sowie den Jahresabschluss prüfen.',
                marks: [
                  ['für die Dauer von zwei Jahren gewählt', 'answer'],
                  ['nachgewiesene Auslagen für Büromaterial oder Fahrtkosten werden gegen Beleg erstattet', 'trap'],
                  ['zwei unabhängige Kassenprüferinnen', 'answer'],
                  ['einmal jährlich sämtliche Kontobelege sowie den Jahresabschluss prüfen', 'clue'],
                ],
              },
              {
                de: '(30) · Mitglied des Vereins kann jede natürliche oder juristische Person werden, die den Vereinszweck unterstützt und einen schriftlichen Aufnahmeantrag stellt. Der reguläre Jahresbeitrag beträgt sechzig Euro; für Auszubildende, Studierende, Rentnerinnen sowie Personen mit geringem Einkommen gilt auf Antrag ein ermäßigter Satz von zwanzig Euro. Ein Austritt ist jeweils zum Ende eines Kalenderjahres zulässig und muss dem Vorstand spätestens drei Monate vor Jahresende schriftlich mitgeteilt werden.',
                marks: [
                  ['einen schriftlichen Aufnahmeantrag stellt', 'answer'],
                  ['für Auszubildende, Studierende, Rentnerinnen sowie Personen mit geringem Einkommen gilt auf Antrag ein ermäßigter Satz', 'answer'],
                  ['spätestens drei Monate vor Jahresende schriftlich mitgeteilt werden', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Auflösung des Vereins und Verwendung des Restvermögens' },
              { key: 'b', de: 'Amtszeit des Vorstands und Prüfung der Vereinsfinanzen' },
              { key: 'c', de: 'Erstattung von Reisekosten bei internationalen Partnertreffen' },
              { key: 'd', de: 'Ausschluss von Mitgliedern bei wiederholtem Regelverstoß' },
              { key: 'e', de: 'Einladung, Antragsfristen und Beschlussfähigkeit der Mitgliederversammlung' },
              { key: 'f', de: 'Nutzungsregeln und Hausordnung für das Vereinsheim' },
              { key: 'g', de: 'Datenschutz und Veröffentlichung von Vereinsfotos im Internet' },
              { key: 'h', de: 'Mitgliedschaft, Beitragsstaffelung und Kündigungsfristen' },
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
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-paragraph coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'mindestens vier Wochen im Voraus schriftlich oder per E-Mail einberufen. Anträge von Mitgliedern auf Ergänzung der Tagesordnung müssen spätestens zehn Tage vor dem Versammlungstermin ... unabhängig von der Zahl der erschienenen Stimmberechtigten beschlussfähig.',
            explain: {
              en: 'Paragraph (28) covers all three elements of heading e: calling the annual meeting (4 weeks ahead), motion deadlines (10 days), and quorum rules (“beschlussfähig”).',
              ne: 'अनुच्छेद (28) ले शीर्षक e का तीनै कुरा समेट्छ: साधारण सभाको निमन्त्रणा (४ हप्ताअघि), प्रस्ताव दर्ता म्याद (१० दिन) र निर्णय क्षमता।',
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
              de: 'Nebendetail-Falle („Fahrtkosten“)',
              en: 'Side-detail trap (travel expenses)',
              ne: 'सानो विवरणमा झुक्किने जाल (यात्रा खर्च)',
            },
            evidence: 'für die Dauer von zwei Jahren gewählt ... zwei unabhängige Kassenprüferinnen ... einmal jährlich sämtliche Kontobelege sowie den Jahresabschluss prüfen.',
            explain: {
              en: 'Heading b covers both parts of (29): the two-year board term and the annual financial audit by two independent auditors. Heading c grabs “Fahrtkosten” and invents international partner trips.',
              ne: 'शीर्षक b ले कार्यसमितिको २ वर्षे कार्यकाल र वार्षिक लेखा परीक्षण दुवै समेट्छ। शीर्षक c यात्रा खर्च शब्द देखेर झुक्याउने जाल हो।',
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
              de: 'Austritt-vs.-Ausschluss-Falle (d vs. h)',
              en: 'Voluntary resignation vs. expulsion trap',
              ne: 'राजीनामा र निष्कासन बीचको जाल',
            },
            evidence: 'einen schriftlichen Aufnahmeantrag stellt. Der reguläre Jahresbeitrag beträgt sechzig Euro; für Auszubildende, Studierende, Rentnerinnen sowie Personen mit geringem Einkommen gilt auf Antrag ein ermäßigter Satz ... Ein Austritt ist jeweils zum Ende eines Kalenderjahres zulässig und muss dem Vorstand spätestens drei Monate vor Jahresende schriftlich mitgeteilt werden.',
            explain: {
              en: 'Paragraph (30) regulates joining, tiered annual dues (€60 standard / €20 reduced), and voluntary cancellation (3-month notice), matching heading h. Heading d invents expulsion for rule violations.',
              ne: 'अनुच्छेद (30) मा सदस्यता लिने तरिका, तहगत वार्षिक शुल्क र तीन महिनाअघि सूचना दिएर सदस्यता त्याग्ने नियम छ, जुन शीर्षक h सँग मिल्छ। शीर्षक d मा नियम तोडेर निकाल्ने कुरा छ जुन पाठमा छैन।',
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
          'Sie schreiben einen Forumsbeitrag für ein Gesellschaftsportal zum Thema „Politische Beteiligung junger Menschen – wie lässt sich das Interesse an Demokratie stärken?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zur politischen Beteiligung junger Menschen heute.',
            en: 'State your own opinion on young people’s political participation today.',
            ne: 'आजका युवाहरूको राजनीतिक सहभागिताबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum manche Jugendliche das Gefühl haben, politisch nicht gehört zu werden.',
            en: 'Give reasons why some young people feel politicians do not listen to them.',
            ne: 'कतिपय युवाले राजनीतिमा आफ्नो आवाज सुनिँदैन भनेर किन महसुस गर्छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie verschiedene Möglichkeiten, wie das Interesse junger Menschen an Demokratie gestärkt werden kann.',
            en: 'Name several ways to strengthen young people’s interest in democracy.',
            ne: 'लोकतन्त्रप्रति युवाको रुचि बढाउने विभिन्न उपायहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Erläutern Sie die Vorteile einer dieser Möglichkeiten genauer.',
            en: 'Explain the advantages of one of these approaches in detail.',
            ne: 'तीमध्ये कुनै एक उपायका फाइदाहरू अलि विस्तारमा स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets addressed thoroughly with concrete civic examples. Writing fewer than 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस सामाजिक उदाहरणसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Well-balanced 4-paragraph flow using B2 connectors (“Schließlich”, “Einerseits … andererseits”, “Neben …”, “Zusammenfassend”).',
            ne: 'सन्तुलित ४ अनुच्छेदको प्रवाह र “Einerseits … andererseits”, “Neben …”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final placement in subordinate clauses (“dass”, “weil”, “obwohl”, “wenn”), reliable case endings, and clean passive/modal forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही व्याकरण।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Rich B2 democracy vocabulary (“politische Beteiligung”, “Selbstwirksamkeit”, “Jugendparlamente”, “demokratische Verfahren”) without repeating “gut / wichtig / Leute”.',
            ne: '“gut / wichtig / Leute” नदोहोर्‍याई “politische Beteiligung”, “Selbstwirksamkeit”, “Jugendparlamente” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der gegenwärtigen Debatte über unsere Demokratie bin ich fest davon überzeugt, dass eine stärkere politische Beteiligung junger Menschen unverzichtbar ist. Schließlich betreffen politische Weichenstellungen bei Bildung, Wohnraum und Klimaschutz gerade jene Generation am längsten, die heute in der Schule oder Ausbildung steht.

Dass dennoch viele Jugendliche das Gefühl haben, politisch kaum gehört zu werden, hat nachvollziehbare Ursachen. Einerseits erscheinen klassische Parteisitzungen und langatmige Gremien oft schwer zugänglich und lebensfremd; andererseits erleben junge Menschen häufig, dass ihre Vorschläge in öffentlichen Anhörungen zwar gelobt, anschließend aber ohne Rückmeldung vertagt werden.

Um das demokratische Interesse nachhaltig zu wecken, bieten sich mehrere wirksame Wege an. Neben einer Absenkung des kommunalen Wahlalters auf sechzehn Jahre könnten Städte verbindliche Jugendparlamente mit eigenem Projektbudget einrichten, praxisnahen Politikunterricht ausbauen oder offene Jugend-Bürgerräte zu konkreten Stadtteilfragen veranstalten.

Ein besonders großer Vorteil eigener Jugendbudgets besteht darin, dass junge Menschen unmittelbar spürbare Selbstwirksamkeit erleben. Wenn Schülerinnen und Auszubildende eigenverantwortlich über einen neuen Sportplatz oder bessere Nachtbusse mitentscheiden dürfen, wächst das Vertrauen in demokratische Verfahren dauerhaft. Zusammenfassend gewinnt unsere gesamte Gesellschaft, wenn Jugendliche nicht bloß angehört, sondern ernsthaft beteiligt werden.`,
          marks: [
            ['dass eine stärkere politische Beteiligung junger Menschen unverzichtbar ist', 'answer'],
            ['betreffen politische Weichenstellungen bei Bildung, Wohnraum und Klimaschutz gerade jene Generation am längsten', 'clue'],
            ['Einerseits erscheinen klassische Parteisitzungen und langatmige Gremien oft schwer zugänglich und lebensfremd', 'answer'],
            ['andererseits erleben junge Menschen häufig, dass ihre Vorschläge in öffentlichen Anhörungen zwar gelobt, anschließend aber ohne Rückmeldung vertagt werden', 'answer'],
            ['Neben einer Absenkung des kommunalen Wahlalters auf sechzehn Jahre könnten Städte verbindliche Jugendparlamente mit eigenem Projektbudget einrichten, praxisnahen Politikunterricht ausbauen oder offene Jugend-Bürgerräte zu konkreten Stadtteilfragen veranstalten', 'answer'],
            ['Ein besonders großer Vorteil eigener Jugendbudgets besteht darin, dass junge Menschen unmittelbar spürbare Selbstwirksamkeit erleben', 'answer'],
            ['Zusammenfassend gewinnt unsere gesamte Gesellschaft', 'clue'],
          ],
          why: {
            en: '179 words. Gives each of the 4 bullets its own focused paragraph, connects arguments smoothly with B2 structures (“Einerseits … andererseits”, “Neben …”, “Zusammenfassend”), and uses precise civic vocabulary (“Weichenstellungen”, “Selbstwirksamkeit”, “demokratische Verfahren”).',
            ne: '१७९ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेदमा समेटिएको छ, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक तथा सटीक लोकतान्त्रिक शब्दावलीले लेखलाई प्रभावकारी बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr wichtig, dass junge Leute mehr bei Politik mitmachen. Demokratie ist gut für alle und junge Menschen sind unsere Zukunft.

Viele Jugendliche interessieren sich heute leider nicht für Politik, weil Politiker oft schwer reden und nur an alte Leute denken. Deshalb gehen junge Leute selten wählen.

Man kann aber gute Sachen machen, zum Beispiel mehr Politik in der Schule oder lustige Videos im Internet. Das ist gut, weil Jugendliche dann mehr verstehen und später vielleicht auch in eine Partei gehen. Ich hoffe, Politik wird bald interessanter für junge Leute.`,
          marks: [
            ['Ich finde es sehr wichtig, dass junge Leute mehr bei Politik mitmachen', 'trap'],
            ['weil Politiker oft schwer reden und nur an alte Leute denken', 'clue'],
            ['Man kann aber gute Sachen machen', 'trap'],
            ['Das ist gut, weil Jugendliche dann mehr verstehen', 'trap'],
          ],
          why: {
            en: 'Only 92 words (well below the 150-word B2 expectation), repeats basic words (“junge Leute”, “gut”, “Politik”, “Sachen”), skips concrete development of bullets 3 and 4, and stays at simple B1 sentence patterns.',
            ne: 'जम्मा ९२ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “junge Leute / gut / Sachen” धेरै दोहोरिएको छ, बुँदा ३ र ४ सतही छन् र वाक्य बनावट B1 तहको मात्र छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Allocate 4 paragraphs', ne: '१. ४ अनुच्छेदमा शब्द बाँड्नुहोस्' },
            en: 'Aim for ~42–46 words per bullet so you naturally hit 170–185 words with every point clearly answered.',
            ne: 'हरेक बुँदामा ~४२–४६ शब्द लेख्ने योजना बनाउनुहोस् ताकि चारै बुँदा समेटिएर १७०–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade vocabulary', ne: '२. B2 शब्दावली र संयोजक थप्नुहोस्' },
            en: 'Swap generic “gut / Leute / Sachen” for civic terms like “politische Teilhabe”, “Selbstwirksamkeit”, and “Einerseits … andererseits”.',
            ne: 'साधारण “gut / Leute / Sachen” को सट्टा “politische Teilhabe”, “Selbstwirksamkeit” र “Einerseits … andererseits” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Final 5-min check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Verify word count (>150), check verb-final order after “dass / weil / wenn”, and confirm noun capitalization.',
            ne: 'शब्द संख्या (>१५०), “dass / weil / wenn” पछिको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Sie wohnen in einer größeren deutschen Stadt und möchten sich aktiv an kommunalen Themen beteiligen. Die monatliche Bürgerfragestunde der Stadtverwaltung findet jedoch immer am ersten Dienstag im Monat um 10:00 Uhr vormittags statt, weshalb viele Berufstätige nicht teilnehmen können. Schreiben Sie eine formelle E-Mail an die Leiterin des Bürgerbüros, Frau Sabine Hartmann, mit der Anregung, die Bürgerfragestunde in die Abendstunden zu verlegen. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie freundlich um eine kurze Rückmeldung zu Ihrer Anregung und danken Sie für die Mühe.',
            en: 'Politely ask for brief feedback on your suggestion and thank her for her effort. (Scrambled — put this 4th, right before signing off!)',
            ne: 'आफ्नो सुझावबारे छोटो प्रतिक्रिया माग्दै समयका लागि धन्यवाद दिनुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für neue abendliche Uhrzeiten und gegebenenfalls eine digitale Teilnahme.',
            en: 'Make a concrete suggestion for evening hours and possibly an online participation option. (Put this 3rd, right after explaining the drawbacks!)',
            ne: 'बेलुकाको निश्चित समय र सम्भव भए अनलाइन सहभागिताको ठोस प्रस्ताव राख्नुहोस्। (समस्या बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (derzeitige Uhrzeit der monatlichen Bürgerfragestunde am Dienstagvormittag).',
            en: 'State why you are writing (current Tuesday morning time of the monthly citizens’ Q&A). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण (मंगलबार बिहान हुने मासिक नागरिक प्रश्नोत्तर समय) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie die Nachteile der bisherigen Regelung für Berufstätige, Auszubildende und Studierende.',
            en: 'Explain the drawbacks of the current schedule for working people, trainees, and students. (Put this 2nd, right after the occasion!)',
            ne: 'हालको बिहानी समयले जागिरे, प्रशिक्षार्थी र विद्यार्थीलाई पार्ने कठिनाइ खुलाउनुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards covered clearly with constructive, realistic details. Fewer than 50 words = 0 points.',
            ne: 'छरिएका चारै कार्ड (विषय, कठिनाइ, ठोस प्रस्ताव, धन्यवाद र प्रतिक्रिया) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logical formal email structure (Betreff → Anrede → Anlass → Nachteile → konkreter Vorschlag → Dank/Rückmeldung → Grußformel) in diplomatic Konjunktiv II.',
            ne: 'तर्कसंगत औपचारिक क्रम (Betreff → विषय → कठिनाइ → प्रस्ताव → धन्यवाद → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and accurate word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Polite municipal-letter phrasing (“Bürgerfragestunde”, “anregen”, “versuchsweise”, “digitale Zuschaltung”, “im Voraus danken”).',
            ne: 'औपचारिक नगरपत्र शब्दावली (“Bürgerfragestunde”, “anregen”, “versuchsweise”, “digitale Zuschaltung”, “im Voraus danken”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Anregung zur Verlegung der monatlichen Bürgerfragestunde in die Abendstunden

Sehr geehrte Frau Hartmann,

ich wende mich heute wegen der monatlichen Bürgerfragestunde der Stadtverwaltung an Sie, die derzeit jeweils am ersten Dienstag im Monat um zehn Uhr vormittags stattfindet.

Obwohl ich dieses Gesprächsangebot außerordentlich begrüße, schließt die bisherige Uhrzeit leider einen Großteil der Bevölkerung faktisch aus. Vollzeitbeschäftigte, Auszubildende und Studierende haben an Werktagen am Vormittag kaum die Möglichkeit, sich beruflich freizunehmen und ihre Anliegen persönlich vorzutragen.

Daher möchte ich anregen, die Bürgerfragestunde künftig versuchsweise ab achtzehn Uhr dreißig anzubieten oder zumindest im monatlichen Wechsel einen Abendtermin einzuführen. Ergänzend wäre eine digitale Zuschaltung für Fragen von unterwegs sehr hilfreich.

Für Ihre Mühe danke ich Ihnen im Voraus. Über eine kurze Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Anregung zur Verlegung der monatlichen Bürgerfragestunde in die Abendstunden', 'clue'],
            ['ich wende mich heute wegen der monatlichen Bürgerfragestunde der Stadtverwaltung an Sie', 'answer'],
            ['Vollzeitbeschäftigte, Auszubildende und Studierende haben an Werktagen am Vormittag kaum die Möglichkeit, sich beruflich freizunehmen', 'answer'],
            ['Daher möchte ich anregen, die Bürgerfragestunde künftig versuchsweise ab achtzehn Uhr dreißig anzubieten', 'answer'],
            ['Ergänzend wäre eine digitale Zuschaltung für Fragen von unterwegs sehr hilfreich', 'clue'],
            ['Für Ihre Mühe danke ich Ihnen im Voraus. Über eine kurze Rückmeldung würde ich mich sehr freuen', 'answer'],
          ],
          why: {
            en: '130 words. Reorders the 4 scrambled cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with an informative Betreff and formal greeting, softens the request with polite Konjunktiv II (“möchte ich anregen”, “wäre … sehr hilfreich”, “würde ich mich … sehr freuen”), and proposes a concrete 18:30 trial plus an online option.',
            ne: '१३० शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र औपचारिक सम्बोधन छ, शिष्ट Konjunktiv II प्रयोग गरिएको छ र बेलुका १८:३० को परीक्षण समयसँगै अनलाइन सहभागिताको ठोस प्रस्ताव राखिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Hartmann,

vielen Dank und bitte antworten Sie mir bald auf meine Idee. Sie müssen die Bürgerfragestunde einfach abends machen, vielleicht irgendwann nach der Arbeit. Ich schreibe Ihnen wegen Dienstagmorgen um zehn Uhr. Da müssen normale Menschen nämlich arbeiten und können gar nicht kommen, das finde ich ziemlich unfair für alle Bürger.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Hartmann', 'trap'],
            ['vielen Dank und bitte antworten Sie mir bald auf meine Idee', 'trap'],
            ['Sie müssen die Bürgerfragestunde einfach abends machen, vielleicht irgendwann nach der Arbeit', 'trap'],
            ['Ich schreibe Ihnen wegen Dienstagmorgen um zehn Uhr', 'clue'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 56 words (dangerously close to the 50-word zero-point cutoff). Copies the scrambled card order blindly (thanking her before explaining the topic), mixes casual “Hallo / Liebe Grüße” into a letter to city hall, sounds demanding (“Sie müssen …”), and offers no exact time (“irgendwann”).',
            ne: 'जम्मा ५६ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेख्दा विषय नखुलाई धन्यवाद दिइएको छ, नगरपालिकामा “Hallo / Liebe Grüße” चलाइएको छ, “Sie müssen” आदेशात्मक सुनिन्छ र निश्चित समय तोकिएको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards logically (1 Occasion → 2 Drawbacks → 3 Concrete suggestion → 4 Thanks & feedback) before drafting.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डलाई तर्कसंगत क्रममा नम्बर दिनुहोस् (१ विषय → २ कठिनाइ → ३ ठोस प्रस्ताव → ४ धन्यवाद र प्रतिक्रिया)।',
          },
          {
            label: { en: '2. Keep diplomatic tone', ne: '२. विनम्र औपचारिक शैली राख्नुहोस्' },
            en: 'Use “Betreff:”, “Sehr geehrte Frau …,”, lowercase first word after the comma, polite “anregen / wäre / würde”, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,”, अल्पविरामपछि सानो अक्षर, शिष्ट Konjunktiv II र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Name exact options', ne: '३. ठोस विकल्प प्रस्ताव गर्नुहोस्' },
            en: 'Replace vague words like “irgendwann” with a concrete trial time (e.g., 18:30) and a realistic compromise such as alternating schedules.',
            ne: '“irgendwann” जस्तो अस्पष्ट शब्दको सट्टा बेलुका ६:३० वा पालैपालो समय जस्तो व्यावहारिक प्रस्ताव राख्नुहोस्।',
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
        promptTitle: 'Thema: Gesellschaftliches Engagement im Alltag – Ehrenamt im Verein, Bürgerrat, Online-Petition oder Nachbarschaftsinitiative?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Wege, wie man sich neben Beruf oder Studium gesellschaftlich einbringen kann.',
            cue: 'Ehrenamt im Verein · Ausgeloster Bürgerrat · Online-Petition · Nachbarschaftsinitiative',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Formen ausführlicher (Organisation, Zeitaufwand, Hürden und konkrete Wirkung vor Ort).',
            cue: 'Fokus: zum Beispiel eine lokale Nachbarschaftsinitiative im Viertel',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen dieser gewählten Form sachlich gegeneinander ab.',
            cue: 'Einerseits (schnelle sichtbare Ergebnisse, offen für alle) … andererseits (abhängig von Ausdauer, knappe Mittel)',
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
            de: 'Danke für deinen anschaulichen Vortrag! Wie schaffst du es denn zeitlich, eine Nachbarschaftsinitiative neben dem Studium oder dem Beruf regelmäßig am Laufen zu halten?',
            en: 'Thanks for your vivid presentation! How do you manage the time to keep a neighborhood initiative running regularly alongside studying or work?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! पढाइ वा जागिरसँगै टोलको अभियानलाई नियमित चलाउन समय कसरी मिलाउनुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Schneider)',
            gender: 'female',
            de: 'Glauben Sie, dass flexible, kurzfristige Initiativen langfristig die klassischen Vereine und politischen Parteien schwächen?',
            en: 'Do you think flexible, short-term initiatives weaken traditional clubs and political parties in the long run?',
            ne: 'तपाईंको विचारमा लचिला र छोटो अवधिका स्थानीय अभियानले दीर्घकालमा परम्परागत संस्था र राजनीतिक दललाई कमजोर बनाउँछन्?',
          },
          {
            speaker: 'Prüfer (Herr Wolf)',
            gender: 'male',
            de: 'Was könnten Städte aus Ihrer Sicht konkret tun, damit sich auch Zugezogene mit unterschiedlichen Erstsprachen stärker vor Ort engagieren?',
            en: 'From your perspective, what concrete steps could cities take so newcomers with different native languages get more involved locally?',
            ne: 'तपाईंको विचारमा फरक मातृभाषा भएका नयाँ बासिन्दालाई पनि स्थानीय काममा जोड्न सहरले के ठोस कदम चाल्न सक्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Gesellschaftliches Engagement im Alltag“ beleuchten. Demokratie lebt bekanntlich nicht nur von Wahlen alle paar Jahre, sondern davon, dass Menschen im Alltag Verantwortung übernehmen. Dafür gibt es sehr unterschiedliche Wege: Man kann ein festes Ehrenamt in einem Verein oder bei der Freiwilligen Feuerwehr ausüben, auf Einladung in einem ausgelosten Bürgerrat mitarbeiten, Online-Petitionen unterstützen oder sich in einer lokalen Nachbarschaftsinitiative engagieren.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['ein festes Ehrenamt in einem Verein oder bei der Freiwilligen Feuerwehr ausüben, auf Einladung in einem ausgelosten Bürgerrat mitarbeiten, Online-Petitionen unterstützen oder sich in einer lokalen Nachbarschaftsinitiative engagieren', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die Nachbarschaftsinitiative, weil ich damit in meinem eigenen Wohnviertel sehr positive Erfahrungen gesammelt habe. Eine solche Gruppe entsteht meist aus einem ganz konkreten Alltagsanliegen – zum Beispiel einem sicheren Schulweg, einem offenen Reparaturcafé oder einem gemeinsamen Nachbarschaftsgarten. Man braucht dafür weder eine formelle Vereinssatzung noch hohe Mitgliedsbeiträge: Einige Anwohnerinnen und Anwohner treffen sich alle zwei bis vier Wochen im Stadtteilzentrum, teilen Aufgaben in kleine Pakete auf und suchen direkt das Gespräch mit dem Bezirksamt.',
            marks: [
              ['Genauer vorstellen möchte ich die Nachbarschaftsinitiative', 'clue'],
              ['Man braucht dafür weder eine formelle Vereinssatzung noch hohe Mitgliedsbeiträge', 'answer'],
              ['teilen Aufgaben in kleine Pakete auf und suchen direkt das Gespräch mit dem Bezirksamt', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Betrachten wir nun die Vor- und Nachteile dieser Engagementform. Ein großer Vorteil besteht darin, dass der Einstieg niedrigschwellig ist: Auch Studierende, Zugezogene ohne Wahlrecht oder Berufstätige mit wenig Zeit können sofort mithelfen und sehen rasch greifbare Ergebnisse vor der eigenen Haustür. Auf der anderen Seite stoßen informelle Initiativen oft an Grenzen, wenn die anfängliche Begeisterung nachlässt oder wenn für größere Projekte eigene Fördermittel und Versicherungen nötig werden. Zusammenfassend ergänzen sich alle vier Formen sehr gut – entscheidend ist, dass jede Person einen Einstieg findet, der zur eigenen Lebensphase passt. Vielen Dank für Ihre Aufmerksamkeit, ich freue mich nun auf Ihre Fragen.',
            marks: [
              ['Betrachten wir nun die Vor- und Nachteile dieser Engagementform', 'clue'],
              ['Auch Studierende, Zugezogene ohne Wahlrecht oder Berufstätige mit wenig Zeit können sofort mithelfen', 'answer'],
              ['Auf der anderen Seite stoßen informelle Initiativen oft an Grenzen, wenn die anfängliche Begeisterung nachlässt', 'answer'],
              ['ich freue mich nun auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Wie schaffst du es denn zeitlich, eine Nachbarschaftsinitiative neben dem Studium oder dem Beruf regelmäßig am Laufen zu halten?',
            marks: [
              ['eine Nachbarschaftsinitiative neben dem Studium oder dem Beruf regelmäßig am Laufen zu halten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr wichtige Frage, denn Zeitmangel ist tatsächlich die größte Hürde. Bei uns funktioniert es vor allem deshalb gut, weil wir keine riesigen Dauerposten vergeben, sondern rotierende Kleingruppen bilden. Wer gerade Prüfungsphase hat, pausiert einfach einen Monat, und eine andere Person übernimmt das Protokoll oder den Kontakt zum Rathaus – so fühlt sich niemand überfordert.',
            marks: [
              ['Das ist eine sehr wichtige Frage', 'clue'],
              ['weil wir keine riesigen Dauerposten vergeben, sondern rotierende Kleingruppen bilden', 'answer'],
              ['Wer gerade Prüfungsphase hat, pausiert einfach einen Monat', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Schneider)',
            gender: 'female',
            de: 'Glauben Sie, dass flexible, kurzfristige Initiativen langfristig die klassischen Vereine und politischen Parteien schwächen?',
            marks: [
              ['die klassischen Vereine und politischen Parteien schwächen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Ich sehe darin eher eine Brücke als eine Konkurrenz. Viele junge Menschen sammeln in einer lokalen Initiative erst einmal Vertrauen, dass ihre Stimme überhaupt etwas bewegt. Aus unserem eigenen Nachbarschaftskreis sind später tatsächlich zwei Leute in einen eingetragenen Kulturverein und eine Mitstreiterin sogar in den Bezirksbeirat gewechselt. Wenn Vereine sich für Projektarbeit öffnen, profitieren am Ende beide Seiten.',
            marks: [
              ['Ich sehe darin eher eine Brücke als eine Konkurrenz', 'answer'],
              ['Aus unserem eigenen Nachbarschaftskreis sind später tatsächlich zwei Leute in einen eingetragenen Kulturverein', 'answer'],
              ['Wenn Vereine sich für Projektarbeit öffnen, profitieren am Ende beide Seiten', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only concise keywords during your 15-minute prep — reading out complete sentences lowers Fluency and Delivery marks immediately. Clearly announce every transition (“Genauer vorstellen möchte ich …”, “Betrachten wir nun die Vor- und Nachteile …”) and back up both partner and examiner Q&A replies with a concrete example.',
          ne: '१५ मिनेटको तयारीमा छोटा मुख्य बुँदा मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे प्रवाहको अंक घट्छ। प्रत्येक भागको परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा ठोस उदाहरणसहित उत्तर दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split prep smartly', ne: '१. १५ मिनेट समय बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 short keyword columns for Teil 1 and reserve 7 minutes for your Teil 2 Pro/Contra arguments.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहसको तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost each step', ne: '२. स्पष्ट संकेत वाक्य बोल्नुहोस्' },
            en: 'Use clear signposts between options, deep dive, pros/cons, and conclusion so examiners can follow your structure effortlessly.',
            ne: 'विकल्प, विस्तार, फाइदा-बेफाइदा र निष्कर्षबीच स्पष्ट संकेत वाक्य प्रयोग गर्नुहोस् ताकि परीक्षकले सजिलै बुझून्।',
          },
          {
            label: { en: '3. Answer Q&A concretely', ne: '३. प्रश्नोत्तरमा ठोस उदाहरण दिनुहोस्' },
            en: 'Open warmly (“Das ist eine sehr wichtige Frage …”) and deliver 2–3 focused sentences grounded in real everyday practice.',
            ne: '“Das ist eine sehr wichtige Frage …” बाट सुरु गरेर व्यावहारिक उदाहरणसहित २–३ स्पष्ट वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte das Wahlalter bei allen politischen Wahlen bundesweit auf 16 Jahre gesenkt werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob das Wahlalter bundesweit bei allen Wahlen auf sechzehn Jahre gesenkt werden sollte.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer bundesweiten Absenkung skeptisch gegenüber …',
          },
          {
            head: '2. Teilhabe & Zukunft (Pro)',
            prompt: 'Zukunftsentscheidungen über Klima, Bildung und Rente betreffen junge Menschen am längsten · viele Sechzehnjährige arbeiten bereits und zahlen Steuern.',
            cue: 'Generationengerechtigkeit & frühe Wahlgewohnheit',
          },
          {
            head: '3. Politische Bildung & Reife (Kontra)',
            prompt: 'Große Unterschiede im Politikunterricht zwischen Schulformen · Einfluss verkürzter Social-Media-Clips · Frage der rechtlichen Volljährigkeit ab 18.',
            cue: 'Medienkompetenz & gleiche Startchancen',
          },
          {
            head: '4. Tragfähiger Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf ein realistisches Stufenmodell.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Aber viele Sechzehnjährige beziehen ihre politischen Informationen fast nur über kurze Videos in sozialen Netzwerken. Besteht da nicht die Gefahr, dass populistische Parolen zu viel Einfluss gewinnen?',
            en: 'But many 16-year-olds get their political news almost exclusively from short social-media videos. Isn’t there a risk that populist slogans gain too much sway?',
            ne: 'तर धेरै १६ वर्षका युवाले राजनीतिक समाचार सोसल मिडियाका छोटा भिडियोबाट मात्र लिन्छन्। त्यस्तोमा सस्तो लोकप्रिय नाराको प्रभाव धेरै पर्ने खतरा हुँदैन र?',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Und außerdem unterscheiden sich die Lehrpläne für politische Bildung je nach Schulform enorm. Ist es überhaupt fair, das Wahlalter zu senken, bevor alle Jugendlichen wirklich gut vorbereitet werden?',
            en: 'And besides, civics curricula vary hugely across different school types. Is it even fair to lower the voting age before all teenagers are properly prepared?',
            ne: 'अनि स्कुलको प्रकारअनुसार राजनीतिक शिक्षाको पाठ्यक्रममा धेरै फरक छ। सबै युवालाई राम्रो तयारी नदिई भोट हाल्ने उमेर घटाउनु उचित हुन्छ र?',
          },
          {
            speaker: 'Prüferin (Frau Schneider)',
            gender: 'female',
            de: 'Sollte aus Ihrer Sicht für Kommunal-, Landtags- und Bundestagswahlen zwingend überall dieselbe Altersgrenze gelten, oder halten Sie eine Abstufung für klüger?',
            en: 'In your view, must municipal, state, and federal elections strictly share the same age limit, or do you think a stepped approach is wiser?',
            ne: 'तपाईंहरूको विचारमा स्थानीय, प्रदेश र संघीय सबै चुनावमा एउटै उमेर सीमा हुनैपर्छ कि चरणबद्ध तरिका बढी बुद्धिमानी हुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt in unsere Diskussion einsteigen. Ich spreche mich grundsätzlich dafür aus, das Wahlalter auf sechzehn Jahre zu senken. In einer älter werdenden Gesellschaft geraten die Interessen junger Menschen sonst leicht ins Hintertreffen – dabei betreffen Beschlüsse zu Klimaschutz, Bildung und Rentensystem gerade diese Generation über Jahrzehnte hinweg. Zudem beginnen viele Sechzehnjährige bereits eine Ausbildung und zahlen Steuern.',
            marks: [
              ['Ich spreche mich grundsätzlich dafür aus, das Wahlalter auf sechzehn Jahre zu senken', 'answer'],
              ['betreffen Beschlüsse zu Klimaschutz, Bildung und Rentensystem gerade diese Generation über Jahrzehnte hinweg', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Das Argument der Generationengerechtigkeit kann ich zwar gut nachvollziehen, aber bei einer sofortigen Absenkung für alle Wahlen bin ich deutlich skeptischer. Viele Sechzehnjährige informieren sich politisch fast ausschließlich über dreißigsekündige Videos in sozialen Netzwerken. Ich befürchte, dass dort emotionale Parolen schneller überzeugen als komplexe Sachargumente.',
            marks: [
              ['Das Argument der Generationengerechtigkeit kann ich zwar gut nachvollziehen, aber', 'clue'],
              ['informieren sich politisch fast ausschließlich über dreißigsekündige Videos in sozialen Netzwerken', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du eine echte Herausforderung an, die man nicht kleinreden sollte. Allerdings sind auch Erwachsene im Netz keineswegs immun gegen Desinformation – politische Mündigkeit hängt nicht allein vom Geburtstag ab. Außerdem zeigen Studien aus Bundesländern mit Kommunalwahlrecht ab sechzehn, dass Jugendliche im vertrauten Umfeld aus Schule und Familie häufiger wählen gehen als Achtzehnjährige, die gerade fürs Studium oder den Job umgezogen sind.',
            marks: [
              ['Da sprichst du eine echte Herausforderung an', 'clue'],
              ['politische Mündigkeit hängt nicht allein vom Geburtstag ab', 'answer'],
              ['dass Jugendliche im vertrauten Umfeld aus Schule und Familie häufiger wählen gehen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Stimmt, das mit dem stabilen Umfeld ist ein starker Punkt. Trotzdem bleibt meine zweite Sorge: Der Politikunterricht ist an Gymnasien, Realschulen und Berufsschulen noch sehr ungleich ausgebaut. Wenn wir das Wahlalter bundesweit auf einen Schlag senken, erreichen wir am Ende vielleicht vor allem Jugendliche aus Akademikerhaushalten, während andere abgehängt werden.',
            marks: [
              ['Der Politikunterricht ist an Gymnasien, Realschulen und Berufsschulen noch sehr ungleich ausgebaut', 'clue'],
              ['während andere abgehängt werden', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dieser Einwand überzeugt mich absolut – gleiche Bildungschancen müssen Hand in Hand mit dem Wahlrecht gehen. Wie wäre folgender Stufen-Kompromiss: Wir führen das Wahlrecht ab sechzehn zunächst bundesweit einheitlich für Kommunal- und Landtagswahlen ein, wo junge Menschen die Folgen bei Schulen, Bussen und Jugendzentren unmittelbar vor Ort erleben. Parallel dazu wird praxisnaher Politik- und Medienkompetenzunterricht ab der neunten Klasse in allen Schulformen verbindlich gestärkt. Nach einer Wahlperiode werten unabhängige Fachleute die Erfahrungen aus, bevor über die Bundestagswahl entschieden wird.',
            marks: [
              ['Dieser Einwand überzeugt mich absolut', 'clue'],
              ['Wie wäre folgender Stufen-Kompromiss', 'clue'],
              ['zunächst bundesweit einheitlich für Kommunal- und Landtagswahlen ein', 'answer'],
              ['praxisnaher Politik- und Medienkompetenzunterricht ab der neunten Klasse in allen Schulformen verbindlich gestärkt', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Mit diesem Stufenmodell bin ich rundum einverstanden! So bekommen Jugendliche sofort echtes Mitspracherecht im Alltag, wir stärken gleichzeitig die politische Bildung an allen Schulen und treffen die Entscheidung für den Bundestag auf einer soliden Grundlage. Halten wir das als unser gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Stufenmodell bin ich rundum einverstanden', 'clue'],
              ['Halten wir das als unser gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction scores come from directly picking up your partner’s last objection (“Da sprichst du eine echte Herausforderung an …”, “Dieser Einwand überzeugt mich absolut …”) before countering or steering toward a concrete, balanced compromise.',
          ne: 'साथीको भर्खरैको आपत्तिलाई सीधै समातेर (“Da sprichst du eine echte Herausforderung an …”, “Dieser Einwand überzeugt mich absolut …”) जवाफ फर्काए र अन्त्यमा सन्तुलित साझा समाधानमा पुगे B2 Interaction मा उत्कृष्ट अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong reasons for your stance, 2 likely partner objections, and 1 stepped compromise during the 15-minute prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ चरणबद्ध सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. React directly', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Keep turns to 30–40 seconds: validate your partner’s concern first, then present your counterpoint clearly.',
            ne: 'एक पालो ३०–४० सेकेन्डमा सीमित राख्नुहोस्: पहिला साथीको चासो बुझेको जनाउनुहोस् अनि आफ्नो तर्क थप्नुहोस्।',
          },
          {
            label: { en: '3. Agree decisively', ne: '३. स्पष्ट साझा निष्कर्ष निकाल्नुहोस्' },
            en: 'Around minute 4, offer a concrete middle ground with “Wie wäre folgender Stufen-Kompromiss …” so both speakers close cleanly.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Stufen-Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_22
