// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 18
// Theme: Sport, Leistung & Kommerzialisierung (E-Sport als Vereinssport, Millionen-Ablösen im Profisport, Frauen im Spitzensport, Sport im öffentlichen Raum, Sportstätten-Nutzungsordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_18 = {
  id: 'b2-18',
  level: 'b2',
  title: 'Übungssatz 18 · Sport, Leistung & Kommerzialisierung',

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
            prompt: 'Das städtische Hallenbad schließt wegen Bauarbeiten den gesamten Sommer über.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür ist im städtischen Hallenbad eine vorherige Anmeldung erforderlich?',
            options: [
              { key: 'a', label: 'a', text: 'Für das reguläre Frühschwimmen vor der Arbeit.' },
              { key: 'b', label: 'b', text: 'Für den Besuch des Kinderbeckens am Wochenende.' },
              { key: 'c', label: 'c', text: 'Für die geführten Wassergymnastik-Kurse am Abend.' },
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
                speaker: 'Lukas',
                gender: 'male',
                de: 'Hast du schon die Einladung zur Mitgliederversammlung gelesen, Miriam? Unser Vorstand will tatsächlich eine eigene E-Sport-Abteilung für Jugendliche gründen. Ich weiß ja nicht – gehört Computerspielen wirklich in einen klassischen Sportverein?',
                marks: [
                  ['eine eigene E-Sport-Abteilung für Jugendliche gründen', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Zuerst war ich auch ziemlich skeptisch, als ich den Antrag im Vereinsheft gesehen habe. Inzwischen stehe ich aber voll hinter dem Vorschlag. Die Gruppe soll nämlich nicht stundenlang allein im Dunkeln zocken, sondern nach jeweils neunzig Minuten Taktiktraining am Bildschirm gibt es fünfundvierzig Minuten verpflichtendes Ausgleichs- und Koordinationstraining in der Gruppe. So erreichen wir Jugendliche, die sonst gar keinen Fuß in einen Verein setzen würden.',
                marks: [
                  ['Zuerst war ich auch ziemlich skeptisch', 'trap'],
                  ['Inzwischen stehe ich aber voll hinter dem Vorschlag', 'answer'],
                  ['fünfundvierzig Minuten verpflichtendes Ausgleichs- und Koordinationstraining', 'clue'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Okay, das Konzept mit dem körperlichen Ausgleich klingt vernünftig, und unsere Handballzeiten in der großen Halle sind ja auch nicht gefährdet, weil die Abteilung den leer stehenden Seminarraum unterm Dach nutzt. Außerdem liegen bereits über vierzig Anmeldungen vor. Mir bereitet allerdings die Finanzierung große Bauchschmerzen: Wenn der Verein teure Hochleistungsrechner und schnelle Leitungen anschafft, befürchte ich, dass am Ende die Mitgliedsbeiträge für alle Sparten angehoben werden.',
                marks: [
                  ['Handballzeiten in der großen Halle sind ja auch nicht gefährdet', 'trap'],
                  ['bereits über vierzig Anmeldungen vor', 'trap'],
                  ['befürchte ich, dass am Ende die Mitgliedsbeiträge für alle Sparten angehoben werden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam lehnt die geplante E-Sport-Abteilung im Sportverein weiterhin ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Meinungswandel',
                  en: 'Initial-doubt vs. current-stance trap',
                  ne: 'सुरुको शंका र अहिलेको समर्थन बीचको जाल',
                },
                evidence: 'Zuerst war ich auch ziemlich skeptisch ... Inzwischen stehe ich aber voll hinter dem Vorschlag.',
                explain: {
                  en: 'Miriam was skeptical at first (“Zuerst”), but right after “Inzwischen” she states that she now fully supports the proposal because of the mandatory physical balance training.',
                  ne: 'Miriam सुरुमा (“Zuerst”) शंकालु थिइन्, तर अहिले (“Inzwischen”) अनिवार्य शारीरिक व्यायाम सहितको यो प्रस्तावको पूरा समर्थन गर्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welche Sorge äußert Lukas im Zusammenhang mit der neuen Abteilung?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass bestehende Ballsportgruppen weniger Hallenzeiten bekommen.' },
                  { key: 'b', label: 'b', text: 'Dass die Kosten für Technik zu höheren Vereinsbeiträgen für alle führen.' },
                  { key: 'c', label: 'c', text: 'Dass sich kaum genug Jugendliche für das Angebot interessieren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out worries trap',
                  ne: 'नकारिएका चिन्ताको जाल',
                },
                evidence: 'Wenn der Verein teure Hochleistungsrechner und schnelle Leitungen anschafft, befürchte ich, dass am Ende die Mitgliedsbeiträge für alle Sparten angehoben werden.',
                explain: {
                  en: 'Lukas explicitly notes gym times are safe (they use an attic seminar room) and over forty youths already signed up. His real fear is rising membership fees for everyone.',
                  ne: 'हलको समय सुरक्षित छ र ४० भन्दा बढी नाम दर्ता भइसकेको Lukas आफैँ बताउँछन्। महँगो कम्प्युटर किन्दा सबैको सदस्यता शुल्क बढ्ने उनको मुख्य चिन्ता हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Kröger',
                gender: 'male',
                de: 'Guten Tag, ich habe eine kurze Frage zur neuen Sportanlage im Westpark. Ich habe im Stadtmagazin gelesen, dass die beleuchtete Laufstrecke jetzt abends für alle offen ist. Braucht man dafür wirklich keinen Vereinsausweis und zahlt nichts?',
                marks: [
                  ['beleuchtete Laufstrecke jetzt abends für alle offen ist', 'clue'],
                ],
              },
              {
                speaker: 'Frau Neumann',
                gender: 'female',
                de: 'Ja, das stimmt genau. Sowohl die drei Kilometer lange beleuchtete Laufrunde als auch die neuen Klimmzugstangen stehen täglich bis zweiundzwanzig Uhr völlig kostenlos und ohne jede Vereinsmitgliedschaft zur Verfügung. Lediglich der eingezäunte Kunstrasenplatz im hinteren Teil muss vorab online für feste Spielzeiten reserviert werden.',
                marks: [
                  ['Sowohl die drei Kilometer lange beleuchtete Laufrunde als auch die neuen Klimmzugstangen stehen täglich bis zweiundzwanzig Uhr völlig kostenlos und ohne jede Vereinsmitgliedschaft zur Verfügung', 'answer'],
                  ['Lediglich der eingezäunte Kunstrasenplatz im hinteren Teil muss vorab online für feste Spielzeiten reserviert werden', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kröger',
                gender: 'male',
                de: 'Super, danke! Wir sind rund fünfzehn Leute aus der Nachbarschaft und wollen am Wochenende gemeinsam etwas Gymnastik und Zirkeltraining machen. Sollen wir dafür den Kunstrasenplatz am Sonntagnachmittag buchen oder eine offizielle Genehmigung beim Sportamt beantragen?',
                marks: [
                  ['den Kunstrasenplatz am Sonntagnachmittag buchen', 'trap'],
                  ['eine offizielle Genehmigung beim Sportamt beantragen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Neumann',
                gender: 'female',
                de: 'Eine gebührenpflichtige Sondergenehmigung brauchen Sie erst ab fünfzig Teilnehmenden, das entfällt bei Ihnen also komplett. Und der Kunstrasen ist am Sonntagnachmittag durchgehend von Jugendturnieren belegt. Ich empfehle Ihnen stattdessen die frei zugängliche Sportwiese direkt am Südeingang – am Samstagvormittag haben Sie dort reichlich Platz, schattige Bäume und keinerlei Anmeldeaufwand.',
                marks: [
                  ['Sondergenehmigung brauchen Sie erst ab fünfzig Teilnehmenden', 'trap'],
                  ['Kunstrasen ist am Sonntagnachmittag durchgehend von Jugendturnieren belegt', 'trap'],
                  ['Ich empfehle Ihnen stattdessen die frei zugängliche Sportwiese direkt am Südeingang – am Samstagvormittag', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die beleuchtete Laufstrecke im Westpark kann abends kostenfrei und ohne Mitgliedschaft in einem Verein genutzt werden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ausnahme-Abgrenzung',
                  en: 'Scope-and-exception precision',
                  ne: 'नियम र अपवाद छुट्याउने प्रश्न',
                },
                evidence: 'Sowohl die drei Kilometer lange beleuchtete Laufrunde als auch die neuen Klimmzugstangen stehen täglich bis zweiundzwanzig Uhr völlig kostenlos und ohne jede Vereinsmitgliedschaft zur Verfügung.',
                explain: {
                  en: 'Frau Neumann confirms the 3 km lit running loop is completely free until 10 p.m. without club membership (only the fenced artificial turf field requires booking).',
                  ne: 'Frau Neumann ले बेलुका १० बजेसम्म बत्ती बालेको दौडने बाटो नि:शुल्क र क्लब सदस्यताबिनै प्रयोग गर्न पाइने पुष्टि गर्छिन् (बुकिङ त बार लगाएको चौरमा मात्र चाहिन्छ)।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was schlägt Frau Neumann der fünfzehnköpfigen Nachbarschaftsgruppe vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Den eingezäunten Kunstrasenplatz für den Sonntagnachmittag zu reservieren.' },
                  { key: 'b', label: 'b', text: 'Beim Sportamt eine kostenpflichtige Sondergenehmigung zu beantragen.' },
                  { key: 'c', label: 'c', text: 'Am Samstagvormittag auf der offenen Sportwiese am Südeingang zu trainieren.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Optionen-Falle',
                  en: 'Eliminated-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Ich empfehle Ihnen stattdessen die frei zugängliche Sportwiese direkt am Südeingang – am Samstagvormittag haben Sie dort reichlich Platz',
                explain: {
                  en: 'A special permit is only needed for 50+ people and the turf pitch is booked by youth tournaments on Sunday afternoon. She recommends the open sports lawn by the south entrance on Saturday morning.',
                  ne: '५० जनाभन्दा बढीलाई मात्र अनुमति चाहिन्छ र आइतबार टर्फ चौर युवा खेलले व्यस्त हुन्छ। उनले शनिबार बिहान दक्षिणी प्रवेशद्वारको खुला चौर सुझाउँछिन्।',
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
                de: 'Im regionalen Frauensport herrscht derzeit Aufbruchsstimmung: Beim Zweitligisten Fortuna Süd hat sich das Publikum in den letzten zwei Spielzeiten fast verdreifacht. Unser Sportreporter Tobias Wendt hat die Vereinsmanagerin besucht.',
                marks: [
                  ['das Publikum in den letzten zwei Spielzeiten fast verdreifacht', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Tatsächlich strömen inzwischen knapp zweitausend Menschen zu einem normalen Heimspiel, während vor zwei Jahren oft kaum sechshundert auf der Tribüne saßen. Auch die Befürchtung, regionale Sender würden das Interesse schnell wieder verlieren, hat sich nicht bestätigt: Fast jedes Heimspiel läuft live im Stream, und die Trikots im Fanshop sind regelmäßig ausverkauft.',
                marks: [
                  ['knapp zweitausend Menschen zu einem normalen Heimspiel, während vor zwei Jahren oft kaum sechshundert auf der Tribüne saßen', 'clue'],
                  ['Fast jedes Heimspiel läuft live im Stream', 'trap'],
                  ['Trikots im Fanshop sind regelmäßig ausverkauft', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Trotz dieser Euphorie nennt Managerin Katrin Heller eine zentrale Hürde, die den sportlichen Aufstieg bremst: Fast drei Viertel ihrer Spielerinnen müssen neben fünf intensiven Trainingseinheiten pro Woche noch einer regulären Vollzeit- oder Teilzeitarbeit nachgehen, weil die Vergütung allein nicht für den Lebensunterhalt reicht.',
                marks: [
                  ['eine zentrale Hürde, die den sportlichen Aufstieg bremst', 'clue'],
                  ['Fast drei Viertel ihrer Spielerinnen müssen neben fünf intensiven Trainingseinheiten pro Woche noch einer regulären Vollzeit- oder Teilzeitarbeit nachgehen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Zahl der Zuschauerinnen und Zuschauer bei Heimspielen von Fortuna Süd ist in den letzten zwei Jahren kaum gewachsen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Direct-opposite trap',
                  ne: 'ठ्याक्कै उल्टो तथ्यको जाल',
                },
                evidence: 'hat sich das Publikum in den letzten zwei Spielzeiten fast verdreifacht ... inzwischen knapp zweitausend Menschen zu einem normalen Heimspiel, während vor zwei Jahren oft kaum sechshundert auf der Tribüne saßen.',
                explain: {
                  en: 'Attendance did not stagnate — it nearly tripled over the past two seasons, rising from barely 600 to almost 2,000 spectators per home match.',
                  ne: 'दर्शक संख्या स्थिर छैन, बरु पछिल्लो दुई सिजनमा झन्डै तीन गुणा बढेर ६०० बाट करिब २,००० पुगेको छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welches Problem bezeichnet die Managerin als größte aktuelle Hürde für die Mannschaft?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Doppelbelastung vieler Spielerinnen durch reguläre Erwerbsarbeit neben dem Training.' },
                  { key: 'b', label: 'b', text: 'Das nachlassende Interesse regionaler Medien an Live-Übertragungen.' },
                  { key: 'c', label: 'c', text: 'Der geringe Verkauf von Vereinstrikots im eigenen Fanshop.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Widerlegte-Sorgen-Falle',
                  en: 'Refuted-issues trap',
                  ne: 'खण्डन गरिएका समस्याको जाल',
                },
                evidence: 'Fast drei Viertel ihrer Spielerinnen müssen neben fünf intensiven Trainingseinheiten pro Woche noch einer regulären Vollzeit- oder Teilzeitarbeit nachgehen, weil die Vergütung allein nicht für den Lebensunterhalt reicht.',
                explain: {
                  en: 'Livestreams are running and jerseys sell out regularly (eliminating b and c). Nearly three-quarters of players must hold regular jobs alongside five weekly training sessions.',
                  ne: 'लाइभ स्ट्रिम चलिरहेको छ र जर्सी पूरै बिक्री हुन्छ। मुख्य बाधा भनेको करिब तीन-चौथाइ खेलाडीले हप्तामा ५ पटक तालिमसँगै नियमित जागिर पनि गर्नुपर्ने बाध्यता हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Hey Lakshmi, bist du eigentlich noch bei dieser riesigen Fitnesskette in der Innenstadt angemeldet? Ich habe dich dort seit Wochen abends gar nicht mehr an den Geräten gesehen.',
                marks: [
                  ['bei dieser riesigen Fitnesskette in der Innenstadt angemeldet', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Nein, den Vertrag habe ich im März gekündigt, Fabian! Allein mit Kopfhörern auf dem Laufband habe ich irgendwann völlig die Lust verloren. Stattdessen bin ich vor zwei Monaten in einen kleinen Badminton-Verein bei mir im Viertel eingetreten – dort spielen wir zweimal pro Woche zusammen, und die feste Gruppe zieht mich selbst nach einem langen Arbeitstag noch in die Halle. Bist du denn noch in dem Studio?',
                marks: [
                  ['den Vertrag habe ich im März gekündigt', 'clue'],
                  ['bin ich vor zwei Monaten in einen kleinen Badminton-Verein bei mir im Viertel eingetreten', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Ja, vorerst bleibe ich dort. Eine lange Vertragslaufzeit bindet mich gar nicht, ich könnte monatlich aussteigen, und einen persönlichen Trainer gibt es in dem Discounter ohnehin nicht. Aber weil ich im Krankenhaus im wechselnden Schichtdienst arbeite und oft erst nach einundzwanzig Uhr Feierabend habe, bin ich auf ein Studio angewiesen, das rund um die Uhr geöffnet hat – feste Vereinszeiten um achtzehn Uhr schaffe ich einfach nicht.',
                marks: [
                  ['Eine lange Vertragslaufzeit bindet mich gar nicht', 'trap'],
                  ['einen persönlichen Trainer gibt es in dem Discounter ohnehin nicht', 'trap'],
                  ['weil ich im Krankenhaus im wechselnden Schichtdienst arbeite und oft erst nach einundzwanzig Uhr Feierabend habe, bin ich auf ein Studio angewiesen, das rund um die Uhr geöffnet hat', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi betreibt ihren Sport inzwischen wieder in einem Sportverein statt im Fitnessstudio.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Wechsel-Verständnis',
                  en: 'Switch-confirmation check',
                  ne: 'परिवर्तन पहिचान प्रश्न',
                },
                evidence: 'den Vertrag habe ich im März gekündigt ... Stattdessen bin ich vor zwei Monaten in einen kleinen Badminton-Verein bei mir im Viertel eingetreten',
                explain: {
                  en: 'Lakshmi cancelled her gym membership in March and joined a local badminton club two months ago because training in a fixed group motivates her.',
                  ne: 'Lakshmi ले मार्चमा जिमको सदस्यता रद्द गरेर दुई महिनाअघि टोलको ब्याडमिन्टन क्लबमा भर्ना भएकी छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum behält Fabian vorläufig seinen Vertrag im Fitnessstudio?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil ihn eine mehrjährige Kündigungsfrist an das Studio bindet.' },
                  { key: 'b', label: 'b', text: 'Weil er wegen seiner wechselnden Schichtzeiten sehr flexible Öffnungszeiten braucht.' },
                  { key: 'c', label: 'c', text: 'Weil er dort kostenlose Einzelstunden mit einem Personal Trainer erhält.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-reasons trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'weil ich im Krankenhaus im wechselnden Schichtdienst arbeite und oft erst nach einundzwanzig Uhr Feierabend habe, bin ich auf ein Studio angewiesen, das rund um die Uhr geöffnet hat',
                explain: {
                  en: 'Fabian can cancel monthly and has no personal trainer. Because of rotating hospital shifts ending past 9 p.m., he depends on a 24-hour gym.',
                  ne: 'उनले जुनसुकै महिनामा छाड्न मिल्छ र त्यहाँ पर्सनल ट्रेनर पनि छैन। अस्पतालको बदलिने सिफ्टले राति ९ बजेपछि मात्र फुर्सद हुने भएकाले उनलाई २४ घण्टा खुल्ने जिम चाहिन्छ।',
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
                de: 'Zum Abschluss unserer Sportmeldung noch ein Tipp für das kommende Wochenende: Am Sonntag startet der fünfte Stadtlauf „Aktiv durchs Viertel“. Organisatorin Susanne Beckmann erklärt, wer mitlaufen kann und wohin die Startgelder fließen.',
                marks: [
                  ['Stadtlauf „Aktiv durchs Viertel“', 'clue'],
                ],
              },
              {
                speaker: 'Frau Beckmann',
                gender: 'female',
                de: 'Viele Menschen zögern bei der Anmeldung, weil sie glauben, bei uns dürften nur trainierte Dauerläufer mit Stoppuhr und Bestzeiten an den Start gehen. Das Gegenteil ist der Fall: Neben der klassischen Zehn-Kilometer-Strecke bieten wir bewusst eine lockere Fünf-Kilometer-Runde ganz ohne Zeitmessung an – ausdrücklich für Einsteiger, Familien mit Kinderwagen und rüstige Seniorinnen und Senioren.',
                marks: [
                  ['nur trainierte Dauerläufer mit Stoppuhr und Bestzeiten an den Start gehen', 'trap'],
                  ['eine lockere Fünf-Kilometer-Runde ganz ohne Zeitmessung an – ausdrücklich für Einsteiger, Familien mit Kinderwagen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Beckmann',
                gender: 'female',
                de: 'Genauso wichtig ist uns der gute Zweck. Während die neue elektronische Anzeigetafel im Hauptstadion bereits im Vorjahr aus dem städtischen Haushalt finanziert wurde und wir bei unserem Lauf bewusst auf Geldpreise für die schnellsten Teilnehmenden verzichten, gehen sämtliche Startgebühren in diesem Jahr vollständig an kostenlose Schwimm- und Bewegungskurse für Kinder aus einkommensschwachen Familien.',
                marks: [
                  ['neue elektronische Anzeigetafel im Hauptstadion bereits im Vorjahr aus dem städtischen Haushalt finanziert wurde', 'trap'],
                  ['bewusst auf Geldpreise für die schnellsten Teilnehmenden verzichten', 'trap'],
                  ['gehen sämtliche Startgebühren in diesem Jahr vollständig an kostenlose Schwimm- und Bewegungskurse für Kinder aus einkommensschwachen Familien', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Am Stadtlauf am Sonntag dürfen nur erfahrene Läuferinnen und Läufer mit offizieller Zeitmessung teilnehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'Das Gegenteil ist der Fall: Neben der klassischen Zehn-Kilometer-Strecke bieten wir bewusst eine lockere Fünf-Kilometer-Runde ganz ohne Zeitmessung an – ausdrücklich für Einsteiger, Familien mit Kinderwagen',
                explain: {
                  en: 'She mentions seasoned runners with stopwatches only to debunk that misconception (“Das Gegenteil ist der Fall”) — there is an untimed 5 km route explicitly for beginners and families.',
                  ne: 'अनुभवी धावक मात्र दौडिन पाउने कुरा भ्रम हो भनेर उनले काटेकी छन् — नयाँ सहभागी र परिवारका लागि समय नजोखिने ५ किलोमिटरको सहज दौड पनि छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wofür werden die Startgebühren des diesjährigen Stadtlaufs eingesetzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Für eine neue elektronische Anzeigetafel im Hauptstadion.' },
                  { key: 'b', label: 'b', text: 'Für Geldpreise der schnellsten drei Teilnehmenden.' },
                  { key: 'c', label: 'c', text: 'Für kostenfreie Schwimm- und Sportkurse für benachteiligte Kinder.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorjahres- & Verzichts-Falle',
                  en: 'Last-year & waived-prizes trap',
                  ne: 'पोहोरको काम र त्यागिएको पुरस्कारको जाल',
                },
                evidence: 'gehen sämtliche Startgebühren in diesem Jahr vollständig an kostenlose Schwimm- und Bewegungskurse für Kinder aus einkommensschwachen Familien.',
                explain: {
                  en: 'The scoreboard was paid by the city last year and cash prizes are deliberately skipped. All entry fees fund free swimming and exercise classes for kids from low-income families.',
                  ne: 'डिस्प्ले बोर्ड पोहोर नै नगरले किनिसक्यो र नगद पुरस्कार राखिँदैन। यसपालिको सबै दर्ता शुल्क कम आय भएका परिवारका बच्चाको नि:शुल्क पौडी र खेल तालिममा खर्च हुन्छ।',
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
          'Sie hören im Radio ein Interview mit dem Sportökonomen Dr. Matthias Wegner über Millionen-Ablösen und die zunehmende Kommerzialisierung im Profifußball. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange erforscht Dr. Matthias Wegner bereits die Finanzstrukturen im europäischen Profisport?',
          options: [
            { key: 'a', label: 'a', text: 'Seit fünfzehn Jahren.' },
            { key: 'b', label: 'b', text: 'Seit fünf Jahren.' },
            { key: 'c', label: 'c', text: 'Seit dreißig Jahren.' },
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
                de: 'Willkommen zu „Wirtschaft und Gesellschaft“. Bei mir im Studio sitzt der Sportökonom Doktor Matthias Wegner, der seit fünfzehn Jahren die Finanzströme im europäischen Profisport untersucht. Herr Doktor Wegner, in jeder Transferperiode hören wir von Ablösesummen über hundert Millionen Euro. Liegt das schlicht an teureren Stadiontickets oder an staatlichen Fördergeldern?',
                marks: [
                  ['seit fünfzehn Jahren', 'clue'],
                  ['teureren Stadiontickets oder an staatlichen Fördergeldern', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Wegner',
                gender: 'male',
                de: 'Weder noch. Die Stehplatzpreise in deutschen Stadien sind im internationalen Vergleich erstaunlich stabil geblieben, und staatliche Mittel spielen im bezahlten Profifußball praktisch keine Rolle. Der eigentliche Preistreiber ist der globale Bieterwettstreit um Übertragungsrechte sowie der Einstieg milliardenschwerer Investoren aus dem Ausland, die Vereine als weltweite Werbeflächen nutzen.',
                marks: [
                  ['Stehplatzpreise in deutschen Stadien sind im internationalen Vergleich erstaunlich stabil geblieben', 'trap'],
                  ['staatliche Mittel spielen im bezahlten Profifußball praktisch keine Rolle', 'trap'],
                  ['Der eigentliche Preistreiber ist der globale Bieterwettstreit um Übertragungsrechte sowie der Einstieg milliardenschwerer Investoren aus dem Ausland', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und welche Folgen hat diese gewaltige Geldmenge für den sportlichen Wettbewerb in den nationalen Ligen?',
                marks: [
                  ['Folgen hat diese gewaltige Geldmenge für den sportlichen Wettbewerb', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Wegner',
                gender: 'male',
                de: 'Das ist genau der wunde Punkt. Während internationale Endspiele weltweit Rekordquoten erzielen und auch kleine Clubs weiter begeistert im Pokal antreten, wird der Kampf um die nationale Meisterschaft immer berechenbarer. Einige wenige finanzstarke Spitzenvereine kaufen gezielt die besten Talente der Konkurrenz auf, sodass die Spannung über die ganze Saison spürbar nachlässt.',
                marks: [
                  ['internationale Endspiele weltweit Rekordquoten erzielen', 'trap'],
                  ['kleine Clubs weiter begeistert im Pokal antreten', 'trap'],
                  ['Einige wenige finanzstarke Spitzenvereine kaufen gezielt die besten Talente der Konkurrenz auf, sodass die Spannung über die ganze Saison spürbar nachlässt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Viele Hörerinnen und Hörer empören sich besonders über zweistellige Millionengehälter einzelner Spieler. Teilen Sie diese Empörung uneingeschränkt?',
                marks: [
                  ['zweistellige Millionengehälter einzelner Spieler', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Wegner',
                gender: 'male',
                de: 'Moralisch kann ich das Unbehagen absolut nachvollziehen. Als Ökonom weise ich aber auf einen Aspekt hin, der oft übersehen wird: Eine Profikarriere dauert im Schnitt kaum zehn Jahre, und ein einziger schwerer Kreuzbandriss kann das Einkommen von heute auf morgen beenden. Wer in dieser kurzen Spanne riesige Stadien füllt und Milliardenumsätze generiert, fordert eben seinen Anteil an diesem Geschäft.',
                marks: [
                  ['Eine Profikarriere dauert im Schnitt kaum zehn Jahre, und ein einziger schwerer Kreuzbandriss kann das Einkommen von heute auf morgen beenden', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Immer wieder wird deshalb eine feste europäische Gehaltsobergrenze nach amerikanischem Vorbild gefordert. Wäre das nicht die sauberste Lösung?',
                marks: [
                  ['feste europäische Gehaltsobergrenze', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Wegner',
                gender: 'male',
                de: 'In der Theorie klingt ein solcher Deckel wunderbar, und die große Mehrheit der Fans wünscht sich tatsächlich strengere Regeln. In der Praxis hat ein rein europäisches Limit jedoch einen Haken: Da der Fußballmarkt heute global vernetzt ist, könnten finanzkräftige Ligen auf anderen Kontinenten europäische Topstars einfach mit noch höheren Angeboten abwerben, sobald hier strenge Grenzen gelten.',
                marks: [
                  ['die große Mehrheit der Fans wünscht sich tatsächlich strengere Regeln', 'trap'],
                  ['könnten finanzkräftige Ligen auf anderen Kontinenten europäische Topstars einfach mit noch höheren Angeboten abwerben', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Merken die Vereine überhaupt schon, dass das Publikum sich abwendet, oder wächst einfach eine neue Generation von Fans heran?',
                marks: [
                  ['eine neue Generation von Fans', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Wegner',
                gender: 'male',
                de: 'Das Verhalten verändert sich tiefgreifend. Jugendliche interessieren sich durchaus weiter für Spielstatistiken und verfolgen digitale Livestreams. Aber anders als ihre Eltern bleiben viele junge Anhänger nicht mehr lebenslang einem einzigen Heimatverein treu – sie folgen einzelnen Weltstars über soziale Netzwerke und wechseln ihr Lieblingstrikot sofort mit dem nächsten Transfer.',
                marks: [
                  ['Jugendliche interessieren sich durchaus weiter für Spielstatistiken und verfolgen digitale Livestreams', 'trap'],
                  ['sie folgen einzelnen Weltstars über soziale Netzwerke und wechseln ihr Lieblingstrikot sofort mit dem nächsten Transfer', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Welche konkrete Maßnahme empfehlen Sie den Verbänden zum Schluss, damit der Profisport langfristig glaubwürdig bleibt?',
                marks: [
                  ['konkrete Maßnahme empfehlen Sie den Verbänden', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Wegner',
                gender: 'male',
                de: 'Private Trikotsponsoren komplett zu verbieten oder die Zahl der Spieltage schlicht zu halbieren halte ich für weltfremd. Am wirksamsten wäre ein solidarischer Verteilungsschlüssel bei den Fernsehgeldern: Wenn die Medienmilliarden gerechter zwischen Spitzenclubs, kleineren Vereinen und der unabhängigen Nachwuchsförderung aufgeteilt werden, profitieren sowohl die Spannung in der Liga als auch die Basis im Breitensport.',
                marks: [
                  ['Private Trikotsponsoren komplett zu verbieten oder die Zahl der Spieltage schlicht zu halbieren halte ich für weltfremd', 'trap'],
                  ['Wenn die Medienmilliarden gerechter zwischen Spitzenclubs, kleineren Vereinen und der unabhängigen Nachwuchsförderung aufgeteilt werden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worauf führt Dr. Wegner die extremen Ablösesummen im Profifußball hauptsächlich zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf drastisch gestiegene Preise für Stehplätze in den Stadien.' },
                  { key: 'b', label: 'b', text: 'Auf höhere staatliche Zuschüsse für die Bundesliga-Vereine.' },
                  { key: 'c', label: 'c', text: 'Auf den weltweiten Wettbewerb um Medienrechte und internationale Geldgeber.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: 'दुवै कारण नकार्ने जाल',
                },
                evidence: 'Der eigentliche Preistreiber ist der globale Bieterwettstreit um Übertragungsrechte sowie der Einstieg milliardenschwerer Investoren aus dem Ausland',
                explain: {
                  en: 'Dr. Wegner rules out both standing-ticket prices and state funding (“Weder noch”). Global bidding wars for TV rights and wealthy foreign investors drive transfer fees up.',
                  ne: 'Dr. Wegner ले टिकट भाउ र सरकारी अनुदान दुवैलाई (“Weder noch”) नकारे। मुख्य कारण प्रसारण अधिकारको विश्वव्यापी प्रतिस्पर्धा र विदेशी लगानीकर्ता हुन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welche Auswirkung sieht der Experte auf den sportlichen Wettbewerb in nationalen Ligen?',
                options: [
                  { key: 'a', label: 'a', text: 'Wenige reiche Clubs dominieren dauerhaft, wodurch die Meisterschaft an Spannung verliert.' },
                  { key: 'b', label: 'b', text: 'Kleinere Vereine ziehen sich zunehmend aus nationalen Pokalwettbewerben zurück.' },
                  { key: 'c', label: 'c', text: 'Internationale Endspiele verlieren weltweit stark an Fernsehzuschauern.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kontrast-Falle („Während …“)',
                  en: 'While-contrast trap',
                  ne: '“Während” तुलनात्मक जाल',
                },
                evidence: 'Einige wenige finanzstarke Spitzenvereine kaufen gezielt die besten Talente der Konkurrenz auf, sodass die Spannung über die ganze Saison spürbar nachlässt.',
                explain: {
                  en: 'International finals still set ratings records and small clubs still play cup matches gladly; the problem is that a few wealthy clubs buy up rivals’ talent, reducing league suspense.',
                  ne: 'अन्तर्राष्ट्रिय फाइनलमा दर्शक रेकर्ड छ र साना क्लब कपमा खेलिरहेकै छन्; समस्या त केही धनी क्लबको दबदबाले लिगको रोचकता घट्नु हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welchen oft vergessenen Umstand nennt Dr. Wegner bei der Debatte um hohe Spielergehälter?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Profis ihre Trainingsausrüstung größtenteils selbst bezahlen müssen.' },
                  { key: 'b', label: 'b', text: 'Dass eine Sportkarriere kurz ist und durch Verletzungen abrupt enden kann.' },
                  { key: 'c', label: 'c', text: 'Dass Spitzenvereine kaum Einnahmen aus Ticketverkäufen erzielen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuance-perspective check',
                  ne: 'अर्को पाटो बुझ्ने प्रश्न',
                },
                evidence: 'Eine Profikarriere dauert im Schnitt kaum zehn Jahre, und ein einziger schwerer Kreuzbandriss kann das Einkommen von heute auf morgen beenden.',
                explain: {
                  en: 'While understanding moral discomfort, he reminds listeners that a pro career lasts barely ten years on average and one serious knee injury can end earnings overnight.',
                  ne: 'उनले खेल करियर औसतमा १० वर्ष जति मात्र हुने र एउटा गम्भीर चोटले भोलिपल्टै आम्दानी सकिन सक्ने पाटो औँल्याउँछन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welches Problem sieht Dr. Wegner bei einer rein europäischen Gehaltsobergrenze?',
                options: [
                  { key: 'a', label: 'a', text: 'Die große Mehrheit der Fans lehnt finanzielle Begrenzungen ab.' },
                  { key: 'b', label: 'b', text: 'Junge Talente würden dann gar keine Profiverträge mehr unterschreiben.' },
                  { key: 'c', label: 'c', text: 'Reiche Ligen außerhalb Europas könnten Topspieler noch leichter abwerben.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Theorie-vs.-Praxis-Falle',
                  en: 'Theory-vs.-practice pivot trap',
                  ne: 'सिद्धान्त र व्यवहार फरक पर्ने जाल',
                },
                evidence: 'Da der Fußballmarkt heute global vernetzt ist, könnten finanzkräftige Ligen auf anderen Kontinenten europäische Topstars einfach mit noch höheren Angeboten abwerben',
                explain: {
                  en: 'Fans actually want stricter rules (killing a). The practical catch is that wealthy leagues on other continents could lure European stars away with higher offers.',
                  ne: 'दर्शक त कडा नियम चाहन्छन्। व्यावहारिक समस्या के हो भने युरोपमा सीमा तोके अरू महादेशका धनी लिगले ठूला खेलाडीलाई झन् सजिलै तान्न सक्छन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie beschreibt der Sportökonom das Fanverhalten vieler junger Menschen heute?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verlieren das Interesse an Spielstatistiken und digitalen Übertragungen.' },
                  { key: 'b', label: 'b', text: 'Sie orientieren sich eher an einzelnen Stars in sozialen Medien als an einem festen Heimatclub.' },
                  { key: 'c', label: 'c', text: 'Sie besuchen deutlich häufiger Spiele der unteren Amateurklassen als ihre Eltern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Teilwahrheit-Umkehrung',
                  en: 'Flipped-detail trap',
                  ne: 'तथ्य उल्ट्याउने जाल',
                },
                evidence: 'sie folgen einzelnen Weltstars über soziale Netzwerke und wechseln ihr Lieblingstrikot sofort mit dem nächsten Transfer.',
                explain: {
                  en: 'Youth still follow stats and digital streams (ruling out a); the shift is following individual global stars on social networks instead of staying loyal to one hometown club.',
                  ne: 'युवाहरूले खेल तथ्यांक र लाइभ स्ट्रिम त हेर्छन्, तर एउटै स्थानीय क्लबमा आजीवन लाग्नुको सट्टा सोसल मिडियामा स्टार खेलाडीलाई पछ्याउँछन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche Reform hält Dr. Wegner für am erfolgversprechendsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine gerechtere Verteilung der Fernsehgelder auch an kleinere Clubs und den Nachwuchs.' },
                  { key: 'b', label: 'b', text: 'Ein generelles Verbot privater Sponsoren auf Vereinstrikots.' },
                  { key: 'c', label: 'c', text: 'Eine Halbierung aller jährlichen Ligaspiele in Europa.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका कडा उपायको जाल',
                },
                evidence: 'Wenn die Medienmilliarden gerechter zwischen Spitzenclubs, kleineren Vereinen und der unabhängigen Nachwuchsförderung aufgeteilt werden, profitieren sowohl die Spannung in der Liga als auch die Basis im Breitensport.',
                explain: {
                  en: 'He dismisses banning shirt sponsors and halving matchdays as unrealistic (“weltfremd”), favoring a fairer solidarity split of TV revenues.',
                  ne: 'प्रायोजक बन्द गर्नु र खेल संख्या आधा पार्नु अव्यावहारिक भएको भन्दै उनले टिभी आम्दानी साना क्लब र युवा विकासमा न्यायोचित बाँड्नुपर्ने सुझाए।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Frauen im Spitzensport – Sichtbarkeit, Bezahlung und Trainingsbedingungen“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Lindner (a), die ehemalige Handball-Nationalspielerin Hannah Voigt (b) oder der Sportredakteur Stefan Marquardt (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer begrüßt die Gäste zur Gesprächsrunde über die Entwicklung des Frauensports?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
            { key: 'b', label: 'b', text: 'Hannah Voigt (ehemalige Nationalspielerin)' },
            { key: 'c', label: 'c', text: 'Stefan Marquardt (Sportredakteur)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Guten Abend zu unserer Diskussionsrunde „Sport im Wandel“. Bei mir im Studio sind die ehemalige Handball-Nationalspielerin Hannah Voigt und der Sportredakteur Stefan Marquardt. Frau Voigt, wenn Sie auf Ihre aktive Zeit vor zehn Jahren zurückblicken – wie groß war damals der Unterschied zu den Männerteams?',
                marks: [
                  ['Unterschied zu den Männerteams', 'clue'],
                ],
              },
              {
                speaker: 'Hannah Voigt (ehemalige Nationalspielerin)',
                gender: 'female',
                de: 'Der Unterschied war im Alltag kaum zu übersehen. Während die Herrenmannschaften mittags in der modernen Haupthalle mit eigenem Ärzteteam trainierten, bekamen wir oft die ungünstigen Randzeiten spät abends in älteren Nebenhallen, und eine feste Physiotherapeutin reiste zu Auswärtsspielen gar nicht erst mit. Zum Glück bessert sich das langsam, aber gerecht war diese Verteilung nie.',
                marks: [
                  ['bekamen wir oft die ungünstigen Randzeiten spät abends in älteren Nebenhallen, und eine feste Physiotherapeutin reiste zu Auswärtsspielen gar nicht erst mit', 'answer'],
                ],
              },
              {
                speaker: 'Stefan Marquardt (Sportredakteur)',
                gender: 'male',
                de: 'Ehrlicherweise tragen auch wir in den Medienredaktionen eine erhebliche Mitverantwortung. Über Jahre herrschte in vielen Sportredaktionen ein bequemer Teufelskreis: Man zeigte Frauensport kaum zur Hauptsendezeit, weil man pauschal niedrige Einschaltquoten vermutete – und weil niemand die Spielerinnen kannte, blieb das Interesse tatsächlich klein. Erst als mutige Redaktionen feste Sendeplätze schufen, änderte sich das Bild.',
                marks: [
                  ['Man zeigte Frauensport kaum zur Hauptsendezeit, weil man pauschal niedrige Einschaltquoten vermutete – und weil niemand die Spielerinnen kannte, blieb das Interesse tatsächlich klein', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Und die aktuellen Zahlen geben Ihnen recht! Ich habe vor unserer Sendung die neueste Rundfunkstudie durchgesehen: Bei der letzten Europameisterschaft haben allein im deutschsprachigen Raum über zwölf Millionen Menschen eingeschaltet – ein absoluter Spitzenwert. Selbst im Zimmer meiner zwölfjährigen Nichte hängen heute neben den alten Fußballpostern ganz selbstverständlich Porträts deutscher Nationalspielerinnen.',
                marks: [
                  ['Bei der letzten Europameisterschaft haben allein im deutschsprachigen Raum über zwölf Millionen Menschen eingeschaltet – ein absoluter Spitzenwert', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Voigt (ehemalige Nationalspielerin)',
                gender: 'female',
                de: 'Solche Vorbilder sind unbezahlbar, und natürlich brauchen wir fairere Gehälter. Trotzdem warne ich ausdrücklich davor, im Frauensport einfach die völlig überhitzten Millionensummen aus dem Männerfußball zu kopieren. Viel sinnvoller wären verlässliche Vollzeitverträge mit anständiger sozialer Absicherung, bezahltem Mutterschutz und einem realistischen Plan für den Berufseinstieg nach der aktiven Karriere.',
                marks: [
                  ['warne ich ausdrücklich davor, im Frauensport einfach die völlig überhitzten Millionensummen aus dem Männerfußball zu kopieren', 'answer'],
                  ['verlässliche Vollzeitverträge mit anständiger sozialer Absicherung, bezahltem Mutterschutz', 'clue'],
                ],
              },
              {
                speaker: 'Stefan Marquardt (Sportredakteur)',
                gender: 'male',
                de: 'Das sehe ich genauso – ein nachhaltiges Wachstum schützt die Glaubwürdigkeit. Ein Bereich hängt allerdings noch massiv hinterher, nämlich die Führungspositionen. Selbst in Frauenligen stehen an der Seitenlinie und in den Verbandsvorständen noch überwiegend Männer. Ich plädiere daher für gezielte Stipendien und verbindliche Entwicklungsprogramme, damit deutlich mehr ehemalige Athletinnen als Cheftrainerinnen und Managerinnen nachrücken.',
                marks: [
                  ['Das sehe ich genauso', 'trap'],
                  ['Ich plädiere daher für gezielte Stipendien und verbindliche Entwicklungsprogramme, damit deutlich mehr ehemalige Athletinnen als Cheftrainerinnen und Managerinnen nachrücken', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Voigt (ehemalige Nationalspielerin)',
                gender: 'female',
                de: 'Absolut, denn wir verlieren derzeit enorm viel Fachwissen, wenn erfahrene Spielerinnen den Sport mit dreißig komplett verlassen müssen, weil sich Trainerlehrgänge kaum mit Familie und Job vereinbaren lassen.',
                marks: [
                  ['Trainerlehrgänge kaum mit Familie und Job vereinbaren lassen', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Bei all dem Blick auf die Nationalteams darf man meiner Ansicht nach aber nicht vergessen, wo alles beginnt: bei den vielen kleinen Sportvereinen vor Ort. Untersuchungen zeigen ja, dass auffallend viele Mädchen zwischen zwölf und fünfzehn Jahren ihren Verein verlassen. Wenn wir nicht schon im Jugendbereich passende Gruppen und motivierende Angebote schaffen, fehlt uns in zehn Jahren die gesamte Basis.',
                marks: [
                  ['bei den vielen kleinen Sportvereinen vor Ort', 'clue'],
                  ['dass auffallend viele Mädchen zwischen zwölf und fünfzehn Jahren ihren Verein verlassen. Wenn wir nicht schon im Jugendbereich passende Gruppen und motivierende Angebote schaffen', 'answer'],
                ],
              },
              {
                speaker: 'Stefan Marquardt (Sportredakteur)',
                gender: 'male',
                de: 'Ein perfektes Schlusswort – denn echte Gleichberechtigung beginnt nicht erst im großen Fernsehstudio, sondern auf dem einfachen Vereinsplatz nebenan.',
                marks: [
                  ['echte Gleichberechtigung beginnt nicht erst im großen Fernsehstudio', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer schildert aus eigener Erfahrung schlechtere Hallenzeiten und fehlende medizinische Begleitung für Frauenteams?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (ehemalige Nationalspielerin)' },
                  { key: 'c', label: 'c', text: 'Stefan Marquardt (Sportredakteur)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erfahrungsbericht-Zuordnung',
                  en: 'Personal-experience attribution',
                  ne: 'व्यक्तिगत अनुभव चिन्ने प्रश्न',
                },
                evidence: 'bekamen wir oft die ungünstigen Randzeiten spät abends in älteren Nebenhallen, und eine feste Physiotherapeutin reiste zu Auswärtsspielen gar nicht erst mit.',
                explain: {
                  en: 'Former national player Hannah Voigt recounts how women’s teams received late side-hall slots and traveled without a dedicated physiotherapist.',
                  ne: 'पूर्व राष्ट्रिय खेलाडी Hannah Voigt ले महिला टिमलाई अबेर रातिको समय दिइन्थ्यो र फिजियोथेरापिस्टसमेत साथ नहुने आफ्नै अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer macht das vorsichtige Verhalten von Medienredaktionen für die lange geringe Bekanntheit des Frauensports mitverantwortlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (ehemalige Nationalspielerin)' },
                  { key: 'c', label: 'c', text: 'Stefan Marquardt (Sportredakteur)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Selbstkritik-Erkennung',
                  en: 'Self-critical insider check',
                  ne: 'आफ्नै क्षेत्रको आलोचना चिन्ने',
                },
                evidence: 'Man zeigte Frauensport kaum zur Hauptsendezeit, weil man pauschal niedrige Einschaltquoten vermutete – und weil niemand die Spielerinnen kannte, blieb das Interesse tatsächlich klein.',
                explain: {
                  en: 'Sports editor Stefan Marquardt admits newsrooms created a vicious circle by assuming low ratings and avoiding prime-time slots.',
                  ne: 'खेल सम्पादक Stefan Marquardt ले मिडियाले दर्शक कम होलान् भन्ने अनुमानमै प्राइम-टाइममा खेल नदेखाएर गल्ती गरेको स्वीकार गर्छन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer führt aktuelle Zuschauerzahlen einer Rundfunkstudie als Beleg für das gewachsene Interesse an?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (ehemalige Nationalspielerin)' },
                  { key: 'c', label: 'c', text: 'Stefan Marquardt (Sportredakteur)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Überraschung',
                  en: 'Unexpected-host data citation',
                  ne: 'प्रस्तोताले तथ्यांक दिने जाल',
                },
                evidence: 'Bei der letzten Europameisterschaft haben allein im deutschsprachigen Raum über zwölf Millionen Menschen eingeschaltet – ein absoluter Spitzenwert.',
                explain: {
                  en: 'You might guess the journalist, but the host (Frau Lindner) cites the broadcast study showing over twelve million viewers at the last European Championship.',
                  ne: 'पत्रकारले भनेजस्तो लाग्न सक्छ, तर युरोपेली च्याम्पियनसिपमा १ करोड २० लाख दर्शकको तथ्यांक प्रस्तोता Frau Lindner ले ल्याएकी हुन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer lehnt es ab, die extremen Millionengehälter des Männerfußballs einfach auf den Frauensport zu übertragen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (ehemalige Nationalspielerin)' },
                  { key: 'c', label: 'c', text: 'Stefan Marquardt (Sportredakteur)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Originator vs. brief-agreement trap',
                  ne: 'सुरुमा विचार राख्ने र समर्थन गर्ने छुट्याउने जाल',
                },
                evidence: 'Trotzdem warne ich ausdrücklich davor, im Frauensport einfach die völlig überhitzten Millionensummen aus dem Männerfußball zu kopieren.',
                explain: {
                  en: 'Marquardt briefly agrees afterward (“Das sehe ich genauso”), but Hannah Voigt originates this warning and calls instead for solid full-time contracts and maternity protection.',
                  ne: 'Marquardt ले पछि समर्थन मात्र गर्छन्; करोडौँ तलबको नक्कल नगरी सुरक्षित स्थायी करार र मातृत्व सुरक्षामा जोड दिने मुख्य व्यक्ति Hannah Voigt हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer fordert gezielte Förderprogramme für mehr Frauen in Trainer- und Führungspositionen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (ehemalige Nationalspielerin)' },
                  { key: 'c', label: 'c', text: 'Stefan Marquardt (Sportredakteur)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rollen-Verwechslungs-Falle',
                  en: 'Role-expectation swap trap',
                  ne: 'पेशा हेरेर झुक्किने जाल',
                },
                evidence: 'Ich plädiere daher für gezielte Stipendien und verbindliche Entwicklungsprogramme, damit deutlich mehr ehemalige Athletinnen als Cheftrainerinnen und Managerinnen nachrücken.',
                explain: {
                  en: 'Although Voigt adds a follow-up point about training courses, Stefan Marquardt introduces the demand for scholarships and leadership programs for women coaches and managers.',
                  ne: 'Voigt ले पछि थप कुरा राखे पनि, महिला प्रशिक्षक र व्यवस्थापक बढाउन छात्रवृत्ति तथा कार्यक्रम चाहिन्छ भन्ने प्रस्ताव Stefan Marquardt को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer betont, dass lokale Vereine gezielt verhindern müssen, dass Mädchen in der Jugend mit dem Sport aufhören?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Hannah Voigt (ehemalige Nationalspielerin)' },
                  { key: 'c', label: 'c', text: 'Stefan Marquardt (Sportredakteur)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host stance trap',
                  ne: 'अन्तिमतिरको प्रस्तोता धारणा जाल',
                },
                evidence: 'dass auffallend viele Mädchen zwischen zwölf und fünfzehn Jahren ihren Verein verlassen. Wenn wir nicht schon im Jugendbereich passende Gruppen und motivierende Angebote schaffen, fehlt uns in zehn Jahren die gesamte Basis.',
                explain: {
                  en: 'Near the end, host Frau Lindner warns that many girls aged 12–15 drop out of clubs and urges local clubs to build motivating youth groups.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Frau Lindner ले १२–१५ वर्षका धेरै केटीहरूले क्लब छाड्ने भएकाले स्थानीय स्तरमै आकर्षक समूह बनाउनुपर्ने बताउँछिन्।',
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
          'Sie hören einen Vortrag der Sportwissenschaftlerin Prof. Dr. Katja Bremer über „Sport im öffentlichen Raum – Wie Städte Bewegung im Alltag neu denken“. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Katja Bremer ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Messe für Fitnessgeräte.' },
            { key: 'b', label: 'b', text: 'Bei einer Fachtagung für Stadtplanung und Gesundheit.' },
            { key: 'c', label: 'c', text: 'Bei der Eröffnung eines neuen Fußballstadions.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu dieser Fachtagung für Stadtplanung und Gesundheit. Wenn wir darüber sprechen, warum sich fast die Hälfte der Erwachsenen in Europa zu wenig bewegt, liegt die erste Vermutung oft falsch: Es mangelt keineswegs an Aufklärung über gesundheitliche Risiken, und auch Sportvereine verlangen keine komplizierten Aufnahmeprüfungen.',
                marks: [
                  ['Fachtagung für Stadtplanung und Gesundheit', 'clue'],
                  ['Es mangelt keineswegs an Aufklärung über gesundheitliche Risiken', 'trap'],
                  ['Sportvereine verlangen keine komplizierten Aufnahmeprüfungen', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Fast jeder Mensch weiß heute, dass Bewegung guttut. Das eigentliche Hindernis ist unsere gebaute Umgebung: Über Jahrzehnte wurden Großstädte fast ausschließlich für den Autoverkehr und langes Sitzen geplant, sodass spontane Bewegung auf dem Arbeitsweg oder direkt vor der Haustür schlicht erschwert wird.',
                marks: [
                  ['Das eigentliche Hindernis ist unsere gebaute Umgebung', 'clue'],
                  ['sodass spontane Bewegung auf dem Arbeitsweg oder direkt vor der Haustür schlicht erschwert wird', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Erfreulicherweise entstehen nun immer mehr offene Sportparks mit Klimmzugstangen, Tischtennisplatten und kleinen Basketballfeldern. Anfänglich befürchteten viele Stadtteile mehr Vandalismus und Dauerlärm. Unsere Beobachtungsstudien zeigen jedoch das Gegenteil: Wo Menschen bis in die Abendstunden regelmäßig trainieren, sinkt die Zahl mutwilliger Beschädigungen deutlich, weil die lebendige Präsenz eine natürliche soziale Kontrolle schafft.',
                marks: [
                  ['Anfänglich befürchteten viele Stadtteile mehr Vandalismus und Dauerlärm', 'trap'],
                  ['Wo Menschen bis in die Abendstunden regelmäßig trainieren, sinkt die Zahl mutwilliger Beschädigungen deutlich, weil die lebendige Präsenz eine natürliche soziale Kontrolle schafft', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Eine spannende Erkenntnis lieferten außerdem Untersuchungen zur Geschlechterverteilung auf öffentlichen Bolzplätzen. In klassisch eingezäunten Fußballkäfigen dominieren fast immer laute Jungengruppen, sodass sich jugendliche Mädchen kaum dort aufhalten. Als Städte wie Wien und Berlin Parks mit offenen, gut beleuchteten Mehrzweckflächen, Laufrunden und Sitzgelegenheiten umgestalteten, verdreifachte sich die Beteiligung von Mädchen – ganz ohne getrennte Öffnungszeiten.',
                marks: [
                  ['Parks mit offenen, gut beleuchteten Mehrzweckflächen, Laufrunden und Sitzgelegenheiten umgestalteten', 'answer'],
                  ['verdreifachte sich die Beteiligung von Mädchen', 'clue'],
                  ['ganz ohne getrennte Öffnungszeiten', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Ähnlich genau müssen wir auf ältere Menschen achten. Viele Gemeinden stellen gut gemeinte, aber komplizierte Metallgeräte im Park auf, die dann kaum jemand anfasst. Weitaus erfolgreicher sind sichere, ebene Gehrunden mit Bänken alle zweihundert Meter und einfach verständlichen Gleichgewichtsstationen, die auch ohne medizinische Anleitung sofort nutzbar sind.',
                marks: [
                  ['komplizierte Metallgeräte im Park auf, die dann kaum jemand anfasst', 'trap'],
                  ['sichere, ebene Gehrunden mit Bänken alle zweihundert Meter und einfach verständlichen Gleichgewichtsstationen', 'answer'],
                  ['auch ohne medizinische Anleitung', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Häufig höre ich den Einwand, Bewegung im Freien sei in Mitteleuropa doch ein reines Sommerphänomen. Ein Blick nach Skandinavien widerlegt das eindrucksvoll: Mit bedarfsgerechter Beleuchtung, die sich per Bewegungssensor einschaltet, und rutschfesten Wegen bleiben öffentliche Lauf- und Trainingsstrecken selbst im dunklen November und Februar stark besucht.',
                marks: [
                  ['reines Sommerphänomen', 'trap'],
                  ['Mit bedarfsgerechter Beleuchtung, die sich per Bewegungssensor einschaltet, und rutschfesten Wegen bleiben öffentliche Lauf- und Trainingsstrecken selbst im dunklen November und Februar stark besucht', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Manche traditionellen Sportvereine betrachten diese kostenlosen Parkangebote zunächst misstrauisch als Konkurrenz. Dabei beweist die Praxis das genaue Gegenteil: Vereine, die im Sommer Trainerinnen für offene kostenlose Schnupperstunden auf die Parkwiese schicken, gewinnen gezielt neue Mitglieder – vor allem Erwachsene, die allein nie den Mut gehabt hätten, eine fremde Sporthalle zu betreten.',
                marks: [
                  ['betrachten diese kostenlosen Parkangebote zunächst misstrauisch als Konkurrenz', 'trap'],
                  ['Vereine, die im Sommer Trainerinnen für offene kostenlose Schnupperstunden auf die Parkwiese schicken, gewinnen gezielt neue Mitglieder', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Einen ernsten Schwachpunkt möchte ich allerdings nicht verschweigen. Über einmalige Förderprogramme von Bund und Ländern lässt sich ein schicker neuer Bewegungspark recht leicht finanzieren. Viele Kommunen vergessen danach jedoch, feste jährliche Haushaltsmittel für Pflege, Müllabfuhr und Reparaturen kaputter Netze einzuplanen – und schon nach drei Jahren verkommt der beliebteste Treffpunkt.',
                marks: [
                  ['einmalige Förderprogramme von Bund und Ländern', 'trap'],
                  ['vergessen danach jedoch, feste jährliche Haushaltsmittel für Pflege, Müllabfuhr und Reparaturen kaputter Netze einzuplanen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bremer',
                gender: 'female',
                de: 'Wann gelingt bewegungsfreundliche Stadtplanung also wirklich? Sicher nicht durch reine Prestige-Stadien oder teure Privatanlagen im Zentrum, sondern dann, wenn Anwohnerinnen, Schulen und Jugendgruppen von Anfang an mitbestimmen, was in ihrem Viertel gebraucht wird. Wenn Bewegung wieder ein selbstverständlicher Teil des Stadtbilds wird, gewinnen Gesundheit und Zusammenhalt gleichermaßen. Vielen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['nicht durch reine Prestige-Stadien oder teure Privatanlagen im Zentrum', 'trap'],
                  ['wenn Anwohnerinnen, Schulen und Jugendgruppen von Anfang an mitbestimmen, was in ihrem Viertel gebraucht wird', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Worin sieht Prof. Dr. Bremer den Hauptgrund für Bewegungsmangel vieler Erwachsener?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Bevölkerung weiß zu wenig über die Risiken von Bewegungsmangel.' },
                  { key: 'b', label: 'b', text: 'Klassische Sportvereine verlangen zu schwierige Aufnahmetests.' },
                  { key: 'c', label: 'c', text: 'Die Gestaltung vieler Städte erschwert spontane Bewegung im Alltag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Falsche-Vermutung-Falle',
                  en: 'Debunked-guess trap',
                  ne: 'गलत अनुमान खण्डनको जाल',
                },
                evidence: 'Das eigentliche Hindernis ist unsere gebaute Umgebung: Über Jahrzehnte wurden Großstädte fast ausschließlich für den Autoverkehr und langes Sitzen geplant, sodass spontane Bewegung auf dem Arbeitsweg oder direkt vor der Haustür schlicht erschwert wird.',
                explain: {
                  en: 'She immediately dismisses lack of health awareness and club tests; car-centered urban design makes everyday movement hard.',
                  ne: 'स्वास्थ्य ज्ञानको कमी वा क्लबको कठिन परीक्षण कारण होइन; सवारीसाधन केन्द्रित सहरको बनावटले दैनिक हिँडडुल गाह्रो बनाएको मुख्य कारण हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Was ergaben Beobachtungsstudien zu offenen Sportparks am Abend?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch die regelmäßige Präsenz von Sporttreibenden gibt es weniger Vandalismus.' },
                  { key: 'b', label: 'b', text: 'Mutwillige Beschädigungen nehmen nach Sonnenuntergang stark zu.' },
                  { key: 'c', label: 'c', text: 'Die Anlagen bleiben abends aus Angst vor Lärmbeschwerden ungenutzt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Befürchtung-vs.-Ergebnis-Falle',
                  en: 'Fear-vs.-finding trap',
                  ne: 'सुरुको डर र वास्तविक नतिजा बीचको जाल',
                },
                evidence: 'Wo Menschen bis in die Abendstunden regelmäßig trainieren, sinkt die Zahl mutwilliger Beschädigungen deutlich, weil die lebendige Präsenz eine natürliche soziale Kontrolle schafft.',
                explain: {
                  en: 'Vandalism and noise were initial fears; studies found the opposite — regular evening users provide natural social supervision that lowers vandalism.',
                  ne: 'तोडफोड र हल्ला त सुरुको डर मात्र थियो; बेलुकासम्म मान्छे सक्रिय रहँदा सामाजिक निगरानी बढेर तोडफोड झन् घटेको अध्ययनले देखायो।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Wie konnten Städte wie Wien und Berlin mehr jugendliche Mädchen für Parksport gewinnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch nach Geschlechtern getrennte Öffnungszeiten auf Fußballplätzen.' },
                  { key: 'b', label: 'b', text: 'Durch offene, gut beleuchtete Mehrzweckflächen mit vielfältigen Angeboten.' },
                  { key: 'c', label: 'c', text: 'Durch höhere Zäune rund um traditionelle Bolzplätze.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinte-Methode-Falle („ohne …“)',
                  en: 'Negated-method trap',
                  ne: 'नकारिएको उपायको जाल',
                },
                evidence: 'Als Städte wie Wien und Berlin Parks mit offenen, gut beleuchteten Mehrzweckflächen, Laufrunden und Sitzgelegenheiten umgestalteten, verdreifachte sich die Beteiligung von Mädchen – ganz ohne getrennte Öffnungszeiten.',
                explain: {
                  en: 'Girls’ participation tripled without separate hours (“ganz ohne getrennte Öffnungszeiten”) once parks replaced fenced cages with open, well-lit multi-use zones, loops, and seating.',
                  ne: 'छुट्टै समय नराखीकनै खुला, उज्यालो बहुउद्देश्यीय ठाउँ, दौडने बाटो र बस्ने बेन्च बनाएपछि केटीहरूको सहभागिता तीन गुणा बढ्यो।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Welche Bewegungsangebote im Park funktionieren laut Referentin für ältere Menschen am besten?',
                options: [
                  { key: 'a', label: 'a', text: 'Ebene Gehstrecken mit häufigen Bänken und einfachen Gleichgewichtsübungen.' },
                  { key: 'b', label: 'b', text: 'Übungen, die ausschließlich unter medizinischer Aufsicht stattfinden.' },
                  { key: 'c', label: 'c', text: 'Komplexe Trainingsmaschinen aus Metall nach Vorbild von Fitnessstudios.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gut-gemeint-vs.-Wirksam-Falle',
                  en: 'Well-meant vs. effective trap',
                  ne: 'असफल र सफल उपाय छुट्याउने जाल',
                },
                evidence: 'Weitaus erfolgreicher sind sichere, ebene Gehrunden mit Bänken alle zweihundert Meter und einfach verständlichen Gleichgewichtsstationen, die auch ohne medizinische Anleitung sofort nutzbar sind.',
                explain: {
                  en: 'Complicated metal machines sit unused, and medical supervision isn’t required; safe flat walking loops with benches every 200 m and simple balance stations work best.',
                  ne: 'जटिल फलामे मेसिन कसैले छुँदैनन्; हरेक २०० मिटरमा बेन्च भएको समतल हिँड्ने बाटो र सजिला सन्तुलन अभ्यास सबैभन्दा प्रभावकारी हुन्छन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Was beweist nach Ansicht von Prof. Dr. Bremer das Beispiel skandinavischer Städte?',
                options: [
                  { key: 'a', label: 'a', text: 'Bewegungsparks müssen zwischen November und Februar wegen Eisgefahr schließen.' },
                  { key: 'b', label: 'b', text: 'Sport im Freien lohnt sich klimatisch gesehen fast nur in den Sommermonaten.' },
                  { key: 'c', label: 'c', text: 'Mit kluger Beleuchtung und sicheren Wegen bleibt Außensport auch im Winter attraktiv.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Einwand-Widerlegung-Falle',
                  en: 'Refuted-objection trap',
                  ne: 'आपत्ति खण्डनको जाल',
                },
                evidence: 'Mit bedarfsgerechter Beleuchtung, die sich per Bewegungssensor einschaltet, und rutschfesten Wegen bleiben öffentliche Lauf- und Trainingsstrecken selbst im dunklen November und Februar stark besucht.',
                explain: {
                  en: 'The “summer-only phenomenon” is an objection she refutes using Nordic cities where motion-sensor lights and slip-resistant paths keep usage strong through winter.',
                  ne: 'गर्मीमा मात्र बाहिर खेलिन्छ भन्ने तर्कलाई उनले नर्डिक सहरको उदाहरणले काटिन् — सेन्सर बत्ती र नचिप्लिने बाटो भए जाडोमा पनि मान्छे आउँछन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie können klassische Sportvereine von öffentlichen Sportanlagen profitieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Indem sie kostenlose Konkurrenzangebote auf städtischen Wiesen verbieten lassen.' },
                  { key: 'b', label: 'b', text: 'Indem sie über offene Schnupperstunden im Park neue, bisher zögernde Mitglieder erreichen.' },
                  { key: 'c', label: 'c', text: 'Indem sie ihre eigenen Sporthallen im Sommer vollständig schließen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Misstrauen-vs.-Praxis-Falle',
                  en: 'Initial-suspicion vs. reality trap',
                  ne: 'शंका र वास्तविक फाइदा बीचको जाल',
                },
                evidence: 'Vereine, die im Sommer Trainerinnen für offene kostenlose Schnupperstunden auf die Parkwiese schicken, gewinnen gezielt neue Mitglieder – vor allem Erwachsene, die allein nie den Mut gehabt hätten, eine fremde Sporthalle zu betreten.',
                explain: {
                  en: 'Sending coaches into parks for free taster sessions wins over adults who would never have dared enter an unfamiliar club gym alone.',
                  ne: 'पार्कमा नि:शुल्क ट्रायल कक्षा चलाउँदा एक्लै हलभित्र छिर्न हिचकिचाउने वयस्कहरू क्लबको नयाँ सदस्य बन्ने गरेको अनुभवले देखाउँछ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welchen Planungsfehler kritisiert die Wissenschaftlerin bei vielen Kommunen?',
                options: [
                  { key: 'a', label: 'a', text: 'Es gibt überhaupt keine staatlichen Förderprogramme für den Neubau von Parks.' },
                  { key: 'b', label: 'b', text: 'Nach dem Bau fehlen oft laufende Budgets für Instandhaltung und Reinigung.' },
                  { key: 'c', label: 'c', text: 'Die Kommunen bauen Parks ausschließlich an unattraktiven Stadträndern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Baukosten-vs.-Folgekosten-Falle',
                  en: 'Build-grant vs. upkeep-budget trap',
                  ne: 'निर्माण बजेट र मर्मत खर्च बीचको जाल',
                },
                evidence: 'Viele Kommunen vergessen danach jedoch, feste jährliche Haushaltsmittel für Pflege, Müllabfuhr und Reparaturen kaputter Netze einzuplanen – und schon nach drei Jahren verkommt der beliebteste Treffpunkt.',
                explain: {
                  en: 'One-off federal/state grants make construction easy; the real failure is omitting annual municipal funds for upkeep, waste collection, and repairs.',
                  ne: 'नयाँ पार्क बनाउन एकपटकको अनुदान त सहजै पाइन्छ, तर नगरले त्यसपछिको सरसफाइ र मर्मतको वार्षिक बजेट नछुट्याउँदा पार्क तीन वर्षमै बिग्रिन्छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist laut Schlussfolgerung entscheidend für den langfristigen Erfolg städtischer Sportflächen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die frühzeitige Mitsprache von Nachbarschaft, Schulen und Jugendgruppen.' },
                  { key: 'b', label: 'b', text: 'Der Bau möglichst vieler großer Stadien für internationale Wettkämpfe.' },
                  { key: 'c', label: 'c', text: 'Die schrittweise Übergabe öffentlicher Parks an private Fitnessketten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschluss-Falle („nicht durch … sondern“)',
                  en: 'Not-X-but-Y conclusion check',
                  ne: 'निष्कर्ष छुट्याउने प्रश्न',
                },
                evidence: 'Sicher nicht durch reine Prestige-Stadien oder teure Privatanlagen im Zentrum, sondern dann, wenn Anwohnerinnen, Schulen und Jugendgruppen von Anfang an mitbestimmen, was in ihrem Viertel gebraucht wird.',
                explain: {
                  en: 'She rejects prestige stadiums and expensive private centers, concluding that lasting success depends on involving residents, schools, and youth groups from the very start.',
                  ne: 'ठूला स्टेडियम वा महँगा निजी क्लब होइन, बरु सुरुदेखि नै स्थानीय बासिन्दा, स्कुल र युवा समूहलाई योजनामा सहभागी गराउनु सफलताको कुञ्जी हो।',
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
          'Sie lesen im Online-Portal „Sportkultur heute“ vier Beiträge zum Thema „Sollte E-Sport offiziell als gemeinnütziger Vereinssport anerkannt werden?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person nimmt selbst regelmäßig an regionalen Online-Turnieren teil?',
          options: [
            { key: 'a', label: 'a', text: 'Tobias' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Jürgen Albers' },
            { key: 'd', label: 'd', text: 'Svenja' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): E-Sport als anerkannter Vereinssport',
            cards: [
              {
                key: 'a',
                title: 'Tobias (22, Informatikstudent und Amateur-E-Sportler)',
                meta: 'Sportkultur heute · vor 4 Stunden',
                de: 'Als jemand, der seit vier Jahren regelmäßig an regionalen Online-Turnieren teilnimmt, ärgere ich mich oft über das hartnäckige Klischee vom einsamen Zocker im abgedunkelten Keller. In einem eingespielten Fünfer-Team entscheiden blitzschnelle Absprachen, taktische Disziplin und ein kühler Kopf unter Zeitdruck über Sieg oder Niederlage. Bevor ich einem strukturierten Hochschulteam beitrat, habe ich nachts oft viel zu lange vor dem Monitor gesessen und kaum geschlafen. Seit wir feste Trainingszeiten, gemeinsame Auswertungen und klare Pausen einhalten, ist mein Alltag deutlich gesünder geworden.',
                marks: [
                  ['regelmäßig an regionalen Online-Turnieren teilnimmt', 'clue'],
                  ['über das hartnäckige Klischee vom einsamen Zocker im abgedunkelten Keller. In einem eingespielten Fünfer-Team entscheiden blitzschnelle Absprachen, taktische Disziplin', 'answer'],
                  ['Seit wir feste Trainingszeiten, gemeinsame Auswertungen und klare Pausen einhalten, ist mein Alltag deutlich gesünder geworden', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Sportpädagogin und Jugendtrainerin)',
                meta: 'Sportkultur heute · gestern',
                de: 'Ich selbst spiele privat überhaupt keine digitalen Wettkämpfe, verfolge die Debatte aber aus pädagogischer Sicht sehr genau. Viele Jugendliche verlassen ab vierzehn Jahren klassische Leichtathletik- oder Turngruppen und verbringen ihre Nachmittage unbegleitet in Online-Chats, wo oft ein rauer Ton herrscht. Wenn gemeinnützige Vereine E-Sport gezielt integrieren, können geschulte Trainerinnen respektvolle Kommunikation, Bildschirmgrenzen und verbindliche Fitnessübungen vermitteln. Außerdem würde die offizielle Anerkennung der Gemeinnützigkeit endlich den Zugang zu kommunalen Fördertöpfen für solche Jugendprojekte öffnen.',
                marks: [
                  ['Ich selbst spiele privat überhaupt keine digitalen Wettkämpfe', 'answer'],
                  ['können geschulte Trainerinnen respektvolle Kommunikation, Bildschirmgrenzen und verbindliche Fitnessübungen vermitteln', 'answer'],
                  ['würde die offizielle Anerkennung der Gemeinnützigkeit endlich den Zugang zu kommunalen Fördertöpfen für solche Jugendprojekte öffnen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Jürgen Albers (59, Vorsitzender eines Turn- und Sportvereins)',
                meta: 'Sportkultur heute · vor 2 Tagen',
                de: 'Mir ist völlig bewusst, dass auch traditionelle Vereine ihre Jugendarbeit modernisieren müssen, um langfristig Mitglieder zu halten. Dennoch halte ich es für falsch, digitale Spiele rechtlich mit körperlichem Sport gleichzusetzen. Zum einen gehört für mich zum Sportbegriff unverzichtbar die aktive Ganzkörperbewegung. Zum anderen werden Computerspiele von profitorientierten Großkonzernen kontrolliert, die indirekt von steuerlichen Privilegien gemeinnütziger Vereine profitieren würden. Ich befürchte zudem, dass knappe kommunale Zuschüsse künftig umgeleitet werden, obwohl vielerorts das Geld für dringend nötige Hallensanierungen fehlt.',
                marks: [
                  ['dass auch traditionelle Vereine ihre Jugendarbeit modernisieren müssen', 'trap'],
                  ['von profitorientierten Großkonzernen kontrolliert, die indirekt von steuerlichen Privilegien gemeinnütziger Vereine profitieren würden', 'answer'],
                  ['dass knappe kommunale Zuschüsse künftig umgeleitet werden, obwohl vielerorts das Geld für dringend nötige Hallensanierungen fehlt', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Svenja (34, Physiotherapeutin für Leistungssportler)',
                meta: 'Sportkultur heute · vor 3 Tagen',
                de: 'In meiner Praxis behandle ich längst nicht mehr nur Marathonläufer und Ruderinnen, sondern zunehmend auch junge E-Sportler. Wer täglich sieben oder acht Stunden ohne ergonomische Anleitung am Schreibtisch trainiert, entwickelt häufig hartnäckige Sehnenscheidenentzündungen in den Handgelenken, chronische Nackenverspannungen und überanstrengte Augen. Unabhängig davon, wie Juristen den Begriff Sport definieren, brauchen diese jungen Menschen dringend professionelle sportmedizinische Begleitung. Besonders kritisch sehe ich außerdem, dass bei großen Gaming-Turnieren ausgerechnet Energydrink-Marken aggressiv um Minderjährige werben.',
                marks: [
                  ['hartnäckige Sehnenscheidenentzündungen in den Handgelenken, chronische Nackenverspannungen und überanstrengte Augen', 'answer'],
                  ['brauchen diese jungen Menschen dringend professionelle sportmedizinische Begleitung', 'clue'],
                  ['dass bei großen Gaming-Turnieren ausgerechnet Energydrink-Marken aggressiv um Minderjährige werben', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer sieht in Vereinsstrukturen eine Chance, Jugendlichen respektvollen Umgang und verbindlichen Bewegungsausgleich zu vermitteln?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verein-Stichwort-Falle',
              en: 'Club-keyword overlap trap',
              ne: '“Verein” शब्दमा झुक्किने जाल',
            },
            evidence: 'Wenn gemeinnützige Vereine E-Sport gezielt integrieren, können geschulte Trainerinnen respektvolle Kommunikation, Bildschirmgrenzen und verbindliche Fitnessübungen vermitteln.',
            explain: {
              en: 'Lakshmi Shrestha explains that trained coaches in nonprofit clubs can teach respectful online behavior, screen limits, and mandatory physical workouts.',
              ne: 'लक्ष्मी श्रेष्ठले गैरनाफामूलक क्लबका प्रशिक्षकहरूले सम्मानजनक व्यवहार, स्क्रिन सीमा र अनिवार्य व्यायाम सिकाउन सक्ने अवसर देख्छिन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer warnt davor, dass gewinnorientierte Spielehersteller indirekt von steuerlichen Vorteilen gemeinnütziger Vereine profitieren könnten?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kommerz-Kritik-Abgrenzung (c vs. d)',
              en: 'Commercial-critique split (c vs. d)',
              ne: 'व्यावसायिक आलोचना छुट्याउने जाल',
            },
            evidence: 'Zum anderen werden Computerspiele von profitorientierten Großkonzernen kontrolliert, die indirekt von steuerlichen Privilegien gemeinnütziger Vereine profitieren würden.',
            explain: {
              en: 'Svenja criticizes energy-drink sponsors, whereas Jürgen Albers warns specifically about profit-driven game corporations benefiting from nonprofit tax perks.',
              ne: 'Svenja ले इनर्जी ड्रिंक विज्ञापनको विरोध गर्छिन्, तर खेल बनाउने ठूला कम्पनीले क्लबको कर छुटबाट फाइदा लिन्छन् भन्ने चेतावनी Jürgen Albers को हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer widerspricht dem Vorurteil des isolierten Spielens und hebt Teamabsprachen unter Zeitdruck hervor?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Klischee-Widerlegung',
              en: 'Stereotype-rebuttal match',
              ne: 'गलत धारणा खण्डन पहिचान',
            },
            evidence: 'ärgere ich mich oft über das hartnäckige Klischee vom einsamen Zocker im abgedunkelten Keller. In einem eingespielten Fünfer-Team entscheiden blitzschnelle Absprachen, taktische Disziplin und ein kühler Kopf unter Zeitdruck',
            explain: {
              en: 'Tobias pushes back against the lonely-basement-gamer cliché, stressing split-second team coordination and tactical discipline.',
              ne: 'Tobias ले एक्लै अँध्यारो कोठामा खेल्ने भ्रमको विरोध गर्दै टिम समन्वय र तीव्र रणनीतिक निर्णयको महत्त्व बताउँछन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer berichtet aus dem eigenen Berufsalltag über typische körperliche Überlastungsschäden bei intensiven Spielern?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Gesundheits-Stichwort-Falle (a vs. d)',
              en: 'Health-keyword split (a vs. d)',
              ne: 'स्वास्थ्य प्रसंग छुट्याउने जाल',
            },
            evidence: 'In meiner Praxis behandle ich ... junge E-Sportler. ... entwickelt häufig hartnäckige Sehnenscheidenentzündungen in den Handgelenken, chronische Nackenverspannungen und überanstrengte Augen.',
            explain: {
              en: 'Tobias mentions sleep issues, while physiotherapist Svenja treats wrist tendon inflammation, chronic neck tension, and eye strain in her clinic.',
              ne: 'Tobias ले निद्राको समस्या मात्र भन्छन्; फिजियोथेरापिस्ट Svenja ले आफ्नो क्लिनिकमा नाडी, घाँटी र आँखाको समस्या उपचार गर्ने गरेको बताउँछिन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer betont, dass der Status der Gemeinnützigkeit Jugendprojekten den Zugang zu öffentlichen Geldern ermöglichen würde?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Fördermittel-Gegensatz (b vs. c)',
              en: 'Funding-angle contrast (b vs. c)',
              ne: 'अनुदानबारे विपरीत धारणा (b र c)',
            },
            evidence: 'Außerdem würde die offizielle Anerkennung der Gemeinnützigkeit endlich den Zugang zu kommunalen Fördertöpfen für solche Jugendprojekte öffnen.',
            explain: {
              en: 'Both Lakshmi and Jürgen talk about municipal grants, but Lakshmi welcomes opening public funding for youth projects while Jürgen fears it drains hall renovation funds.',
              ne: 'लक्ष्मी र Jürgen दुवैले स्थानीय अनुदानको कुरा गर्छन्, तर युवा परियोजनाका लागि सरकारी कोष खुल्नु सकारात्मक हो भन्ने धारणा लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer befürchtet, dass durch die Anerkennung weniger Geld für die Renovierung klassischer Sporthallen übrig bleibt?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verteilungskonflikt-Erkennung',
              en: 'Budget-competition check',
              ne: 'बजेट बाँडफाँट चिन्ता पहिचान',
            },
            evidence: 'Ich befürchte zudem, dass knappe kommunale Zuschüsse künftig umgeleitet werden, obwohl vielerorts das Geld für dringend nötige Hallensanierungen fehlt.',
            explain: {
              en: 'Club chair Jürgen Albers worries scarce municipal grants would be redirected away from urgently needed gym renovations.',
              ne: 'क्लब अध्यक्ष Jürgen Albers ले सीमित स्थानीय अनुदान अन्त जाँदा खेल हल मर्मत गर्न पैसा नपुग्ने डर व्यक्त गरेका छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer kritisiert das aggressive Marketing von Getränkemarken gegenüber minderjährigen Turnierteilnehmenden?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Detail-Zuordnung',
              en: 'Specific-sponsor match',
              ne: 'निश्चित प्रायोजक आलोचना पहिचान',
            },
            evidence: 'Besonders kritisch sehe ich außerdem, dass bei großen Gaming-Turnieren ausgerechnet Energydrink-Marken aggressiv um Minderjährige werben.',
            explain: {
              en: 'Svenja explicitly criticizes energy-drink brands aggressively targeting minors at major gaming tournaments.',
              ne: 'ठूला गेमिङ प्रतियोगितामा इनर्जी ड्रिंक ब्रान्डले कम उमेरका किशोरलाई लक्षित गरी विज्ञापन गर्नुको आलोचना Svenja ले गरेकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Bei wem haben geregelte Teamzeiten einen zuvor ungesunden Schlafrhythmus verbessert?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Früher-vs.-Jetzt-Erfahrung',
              en: 'Before-vs.-now personal shift',
              ne: 'पहिले र अहिलेको व्यक्तिगत अनुभव',
            },
            evidence: 'habe ich nachts oft viel zu lange vor dem Monitor gesessen und kaum geschlafen. Seit wir feste Trainingszeiten, gemeinsame Auswertungen und klare Pausen einhalten, ist mein Alltag deutlich gesünder geworden.',
            explain: {
              en: 'Tobias notes that before joining a structured university team he barely slept, whereas fixed training times and breaks made his daily routine much healthier.',
              ne: 'कलेज टिममा लाग्नुअघि रातभर खेलेर निद्रा बिग्रिएको तर निश्चित तालिम समयले दैनिकी स्वस्थ बनाएको अनुभव Tobias को हो।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer stellt klar, privat selbst keine digitalen Wettkämpfe zu spielen, das Thema aber aus pädagogischer Sicht für wichtig zu halten?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Jürgen Albers' },
              { key: 'd', label: 'd', text: 'Svenja' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Eigenpraxis-Ausschluss',
              en: 'Non-player perspective check',
              ne: 'आफू नखेले पनि समर्थन गर्ने पहिचान',
            },
            evidence: 'Ich selbst spiele privat überhaupt keine digitalen Wettkämpfe, verfolge die Debatte aber aus pädagogischer Sicht sehr genau.',
            explain: {
              en: 'Lakshmi opens by clarifying she never plays competitive video games herself, yet follows the debate closely as a youth sports educator.',
              ne: 'लक्ष्मी श्रेष्ठले आफू निजी रूपमा डिजिटल खेल नखेले पनि खेल शिक्षाको दृष्टिले यो विषय महत्त्वपूर्ण रहेको स्पष्ट पारेकी छन्।',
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
          'Sie lesen in einem Sportmagazin einen Artikel über den Aufschwung des Frauensports. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Lange Zeit galten internationale Frauenturniere im Mannschaftssport als Randereignis für ein kleines Fachpublikum.“ → passt vor den Kontrast „Doch in den vergangenen fünf Jahren hat sich das Bild grundlegend gewandelt.“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mehr als ein kurzer Boom: Wie Frauensport die Stadien erobert',
            subhead: 'Rekordkulissen im Fußball, Handball und Basketball zeigen ein neues Interesse – doch hinter den Kulissen kämpfen viele Athletinnen noch um faire Bedingungen',
            paragraphs: [
              {
                de: 'Lange Zeit galten internationale Frauenturniere im Mannschaftssport als Randereignis für ein kleines Fachpublikum. Doch in den vergangenen fünf Jahren hat sich das Bild grundlegend gewandelt: Pokalendspiele und Meisterschaften verzeichnen überall in Europa ausverkaufte Ränge. [10] Inzwischen füllen Topspiele im Frauenfußball und Basketball mühelos Arenen mit über vierzigtausend Begeisterten und setzen neue Marken bei den Ticketverkäufen.',
                marks: [
                  ['verzeichnen überall in Europa ausverkaufte Ränge', 'clue'],
                  ['Inzwischen füllen Topspiele im Frauenfußball und Basketball mühelos Arenen', 'clue'],
                ],
              },
              {
                de: 'Ein entscheidender Motor hinter diesem Aufschwung ist die gewachsene Sichtbarkeit in den Medien. Früher verschwanden selbst hochklassige Ligaspiele oft auf versteckten Internetkanälen oder wurden nur in dreiminütigen Zusammenfassungen am späten Abend gezeigt. [11] Genau diese verlässliche Präsenz im Programm zieht nun auch größere Wirtschaftspartner an, die langfristige Werbeverträge statt symbolischer Einmalspenden abschließen.',
                marks: [
                  ['auf versteckten Internetkanälen oder wurden nur in dreiminütigen Zusammenfassungen am späten Abend gezeigt', 'clue'],
                  ['Genau diese verlässliche Präsenz im Programm zieht nun auch größere Wirtschaftspartner an', 'answer'],
                ],
              },
              {
                de: 'Hinter den glänzenden Bildern der großen Stadien bleibt der Alltag vieler Sportlerinnen allerdings finanziell angespannt. Während einzelne Weltstars inzwischen gut von ihrem Sport leben können, klafft schon wenige Tabellenplätze darunter eine tiefe Lücke. [12] Deshalb arbeiten zahlreiche Nationalspielerinnen neben zwei täglichen Trainingseinheiten noch in Teilzeit oder absolvieren parallel ein Studium, um nach der Karriere abgesichert zu sein.',
                marks: [
                  ['klafft schon wenige Tabellenplätze darunter eine tiefe Lücke', 'clue'],
                  ['Deshalb arbeiten zahlreiche Nationalspielerinnen neben zwei täglichen Trainingseinheiten noch in Teilzeit', 'answer'],
                ],
              },
              {
                de: 'Auch in der Sportmedizin und Trainingslehre zeigt sich ein deutlicher Nachholbedarf. Obwohl Frauen anatomisch und hormonell andere Anforderungen mitbringen, fehlt es in vielen Vereinen noch immer an spezialisierter Betreuung. [13] Erste Fachzentren reagieren nun darauf, indem sie zyklusorientierte Belastungssteuerung, passende Ausrüstung und gezielte Knieprävention systematisch in den Trainingsalltag integrieren.',
                marks: [
                  ['Obwohl Frauen anatomisch und hormonell andere Anforderungen mitbringen', 'clue'],
                  ['Erste Fachzentren reagieren nun darauf', 'answer'],
                ],
              },
              {
                de: 'Eine weitere lange tabuisierte Frage betrifft die Vereinbarkeit von Spitzensport und Familiengründung. Gerade zwischen dem fünfundzwanzigsten und zweiunddreißigsten Lebensjahr stehen viele Athletinnen im leistungsmäßigen Zenit und zugleich vor persönlichen Lebensentscheidungen. [14] Heute verpflichten sich immer mehr Spitzenverbände zu garantierten Vertragslaufzeiten, flexiblen Rückkehrprogrammen und organisierter Kinderbetreuung bei längeren Trainingslagern.',
                marks: [
                  ['Vereinbarkeit von Spitzensport und Familiengründung', 'clue'],
                  ['Heute verpflichten sich immer mehr Spitzenverbände zu garantierten Vertragslaufzeiten', 'answer'],
                ],
              },
              {
                de: 'Am nachhaltigsten wirkt der Wandel jedoch dort, wo keine Fernsehkameras stehen: in den Nachwuchsabteilungen der Sportvereine. Jugendtrainerinnen berichten quer durch das Land von deutlich längeren Wartelisten bei den Kinder- und Jugendteams. [15] So entscheidet sich die Zukunft des Frauensports nicht allein auf den großen Bühnen der Metropolen, sondern auf den vielen kleinen Sportplätzen direkt vor Ort.',
                marks: [
                  ['deutlich längeren Wartelisten bei den Kinder- und Jugendteams', 'clue'],
                  ['auf den vielen kleinen Sportplätzen direkt vor Ort', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Jahrelang wurden Trainingspläne, Schuhformen und Belastungsgrenzen fast ausschließlich anhand männlicher Probanden entwickelt.',
              },
              {
                key: 'b',
                de: 'Erst als große Fernsehsender die Partien regelmäßig zur besten Sendezeit ausstrahlten, wuchs die Bekanntheit der Spielerinnen sprunghaft an.',
              },
              {
                key: 'c',
                de: 'Gleichzeitig beraten viele Stadtwerke darüber, wie sich ältere kommunale Freibäder im Sommer energieeffizienter beheizen lassen.',
              },
              {
                key: 'd',
                de: 'Wenn Mädchen im Fernsehen selbstverständliche Vorbilder auf dem Rasen und in der Halle sehen, melden sie sich deutlich häufiger selbst im Verein an.',
              },
              {
                key: 'e',
                de: 'Früher bedeutete eine Schwangerschaft im Leistungssport fast automatisch das vorzeitige Karriereende oder den Verlust wichtiger Sponsoren.',
              },
              {
                key: 'f',
                de: 'Diese rasante Entwicklung überraschte selbst langjährige Verbandsfunktionäre, die jahrelang von einem reinen Nischeninteresse ausgegangen waren.',
              },
              {
                key: 'g',
                de: 'Bereits in der Antike waren bei den ersten Olympischen Spielen im alten Griechenland ausschließlich männliche Wettkämpfer zugelassen.',
              },
              {
                key: 'h',
                de: 'In der zweiten Liga oder in olympischen Einzelsportarten reicht die monatliche Vergütung jedoch oft nicht einmal für Miete und Lebensunterhalt.',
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
              de: 'Referenz-Anker („Diese rasante Entwicklung“)',
              en: 'Demonstrative-reference anchor',
              ne: '“Diese Entwicklung” सन्दर्भ मिलान',
            },
            evidence: 'Pokalendspiele und Meisterschaften verzeichnen überall in Europa ausverkaufte Ränge. [10] Inzwischen füllen Topspiele im Frauenfußball und Basketball mühelos Arenen',
            explain: {
              en: 'Sentence f (“Diese rasante Entwicklung …”) picks up the rapid shift to sold-out stands and bridges directly to the 40,000-seat arenas.',
              ne: 'वाक्य f को “Diese rasante Entwicklung” ले अघिल्लो भरिएको रंगशालाको विकासलाई समात्दै लगत्तैको ४० हजार दर्शकको वाक्यसँग जोड्छ।',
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
              de: 'Programm-Anker („diese verlässliche Präsenz im Programm“)',
              en: 'Program-presence link',
              ne: 'टेलिभिजन प्रसारण कडी मिलान',
            },
            evidence: 'wurden nur in dreiminütigen Zusammenfassungen am späten Abend gezeigt. [11] Genau diese verlässliche Präsenz im Programm zieht nun auch größere Wirtschaftspartner an',
            explain: {
              en: 'Sentence b introduces regular prime-time broadcasts on major TV networks, which is directly referenced by “Genau diese verlässliche Präsenz im Programm”.',
              ne: 'वाक्य b ले ठूला टिभीमा नियमित प्राइम-टाइम प्रसारणको कुरा ल्याउँछ, जसलाई लगत्तैको “diese verlässliche Präsenz im Programm” ले जोड्छ।',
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
              de: 'Kausal-Brücke (nicht reichen → Deshalb arbeiten)',
              en: 'Cause-effect bridge',
              ne: 'कारण-परिणाम पुल मिलान',
            },
            evidence: 'klafft schon wenige Tabellenplätze darunter eine tiefe Lücke. [12] Deshalb arbeiten zahlreiche Nationalspielerinnen neben zwei täglichen Trainingseinheiten noch in Teilzeit',
            explain: {
              en: 'Sentence h explains that pay in second divisions or individual Olympic sports barely covers rent, triggering “Deshalb arbeiten … noch in Teilzeit”.',
              ne: 'वाक्य h ले दोस्रो लिग र एकल खेलको आम्दानीले भाडा र खर्च नधान्ने बताउँछ, जसले लगत्तैको “Deshalb” (पार्ट-टाइम काम) को कारण दिन्छ।',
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
              de: 'Problem-Reaktion-Kette („reagieren nun darauf“)',
              en: 'Problem-response chain',
              ne: 'समस्या र प्रतिक्रिया शृंखला',
            },
            evidence: 'fehlt es in vielen Vereinen noch immer an spezialisierter Betreuung. [13] Erste Fachzentren reagieren nun darauf, indem sie zyklusorientierte Belastungssteuerung, passende Ausrüstung',
            explain: {
              en: 'Sentence a states that training plans and shoe designs were built almost solely around male test subjects, setting up “reagieren nun darauf” with tailored equipment and knee prevention.',
              ne: 'वाक्य a ले वर्षौँसम्म तालिम र जुत्ता पुरुषकै आधारमा बनाइएको बताउँछ, जसको प्रतिक्रियामा (“reagieren nun darauf”) विशेषज्ञ केन्द्रहरूले नयाँ उपाय ल्याएका छन्।',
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
            answer: 'e',
            trapTag: {
              de: 'Zeitkontrast-Brücke (Früher → Heute)',
              en: 'Past-vs.-present bridge (Früher → Heute)',
              ne: '“Früher → Heute” समय तुलना',
            },
            evidence: 'zugleich vor persönlichen Lebensentscheidungen. [14] Heute verpflichten sich immer mehr Spitzenverbände zu garantierten Vertragslaufzeiten',
            explain: {
              en: 'Sentence e opens with “Früher bedeutete eine Schwangerschaft …”, forming a classic contrast with “Heute verpflichten sich …” right after gap [14].',
              ne: 'वाक्य e को “Früher” (गर्भावस्थाले करियर सकिने) लगत्तै आउने “Heute” (सुरक्षित करार र बाल हेरचाह) सँग ठ्याक्कै जोडिन्छ।',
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
              en: 'Off-track distractor check',
              ne: 'अप्रासंगिक वाक्य (c र g) हटाउने',
            },
            evidence: 'deutlich längeren Wartelisten bei den Kinder- und Jugendteams. [15] So entscheidet sich die Zukunft des Frauensports',
            explain: {
              en: 'Sentence d links TV role models directly to girls signing up at local clubs, bridging waiting lists to the closing conclusion. Sentences c (pool heating) and g (ancient Greece) do not fit.',
              ne: 'वाक्य d ले टिभीमा आदर्श खेलाडी देखेपछि केटीहरू स्थानीय क्लबमा भर्ना हुने क्रम बढेको देखाउँदै अन्त्यसँग जोड्छ। वाक्य c र g प्रसंगबाहिरका हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über die Kommerzialisierung im internationalen Profisport. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Wenn der Ball zur Aktie wird: Die Grenzen des Geschäfts im Profisport',
            subhead: 'Immer mehr Turniere, zersplitterte Streaming-Abos und Milliarden-Transfers verändern den Spitzensport – doch der Widerstand von Fans und Aktiven wächst',
            paragraphs: [
              {
                de: 'Dass im Spitzensport Geld verdient wird, ist keineswegs eine Erfindung der Gegenwart: Schon in den siebziger Jahren erschienen die ersten Firmenlogos auf Trikots, und erfolgreiche Vereine warben gezielt um zahlungskräftige Sponsoren. Was den modernen Profisport jedoch grundlegend von früheren Jahrzehnten unterscheidet, ist das Kräfteverhältnis hinter den Kulissen. Heute bestimmen zunehmend globale Investmentfonds und Medienkonzerne über Anstoßzeiten, Spielorte und neue Turnierformate, um weltweite Vermarktungsmärkte optimal abzuschöpfen.',
                marks: [
                  ['Schon in den siebziger Jahren erschienen die ersten Firmenlogos auf Trikots', 'trap'],
                  ['Heute bestimmen zunehmend globale Investmentfonds und Medienkonzerne über Anstoßzeiten, Spielorte und neue Turnierformate', 'answer'],
                ],
              },
              {
                de: 'Besonders unmittelbar spüren Anhängerinnen und Anhänger diese Entwicklung vor dem heimischen Bildschirm. Konnte man früher alle wichtigen Partien seines Vereins mit einem einzigen Fernsehvertrag verfolgen, verteilen sich Liga, Pokal und europäische Wettbewerbe inzwischen auf drei oder vier separate kostenpflichtige Streamingdienste. Die Medienökonomin Prof. Claudia Mertens beobachtet dabei einen bemerkenswerten Nebeneffekt: Während die monatlichen Ausgaben treuer Fans steigen, wenden sich gerade jüngere Zuschauer immer häufiger von kompletten neunzigminütigen Spielen ab und konsumieren stattdessen kostenlose Kurz-Highlights im Netz.',
                marks: [
                  ['verteilen sich Liga, Pokal und europäische Wettbewerbe inzwischen auf drei oder vier separate kostenpflichtige Streamingdienste', 'clue'],
                  ['wenden sich gerade jüngere Zuschauer immer häufiger von kompletten neunzigminütigen Spielen ab und konsumieren stattdessen kostenlose Kurz-Highlights im Netz', 'answer'],
                ],
              },
              {
                de: 'Gleichzeitig wächst der Terminkalender für die Sportlerinnen und Sportler unaufhaltsam weiter. Aufgestockte Gruppenphasen, zusätzliche internationale Klubturniere im Sommer und lukrative Werbereisen quer über den Globus lassen den Profis kaum noch Luft zum Durchatmen. Sportmediziner schlagen daher Alarm: Nicht ein einzelnes intensives Spiel gefährde den Körper dauerhaft, sondern die schrumpfende Erholungsphase zwischen den Spielzeiten führe zu einer besorgniserregenden Zunahme schwerer Muskel- und Bänderverletzungen.',
                marks: [
                  ['Nicht ein einzelnes intensives Spiel gefährde den Körper dauerhaft', 'trap'],
                  ['sondern die schrumpfende Erholungsphase zwischen den Spielzeiten führe zu einer besorgniserregenden Zunahme schwerer Muskel- und Bänderverletzungen', 'answer'],
                ],
              },
              {
                de: 'Auch der Nachwuchsbereich gerät immer stärker in den Sog des großen Geschäfts. Spitzenclubs sichern sich bereits Dreizehnjährige mit Vorverträgen und holen sie aus weit entfernten Regionen in vereinseigene Internate. Jugendpsychologen richten ihre Kritik dabei weniger gegen das anspruchsvolle sportliche Training selbst als vielmehr gegen den frühen wirtschaftlichen Erwartungsdruck: Wenn Jugendliche ihre gesamte Identität auf den Traum vom Profivertrag verengen, obwohl am Ende weniger als zwei Prozent den Sprung in die oberste Liga schaffen, drohen bei einer Ausmusterung schwere Krisen.',
                marks: [
                  ['weniger gegen das anspruchsvolle sportliche Training selbst', 'trap'],
                  ['als vielmehr gegen den frühen wirtschaftlichen Erwartungsdruck: Wenn Jugendliche ihre gesamte Identität auf den Traum vom Profivertrag verengen, obwohl am Ende weniger als zwei Prozent den Sprung in die oberste Liga schaffen', 'answer'],
                ],
              },
              {
                de: 'In Deutschland steht in diesem Spannungsfeld vor allem die sogenannte 50-plus-1-Regel regelmäßig zur Debatte, die verhindert, dass externe Investoren die Stimmenmehrheit in einem Verein übernehmen. Wirtschaftskritiker warnen, diese Schutzmauer bremse die internationale Wettbewerbsfähigkeit deutscher Clubs aus. Befürworter halten jedoch ein starkes Argument dagegen: Gerade bezahlbare Stehplätze und echte Mitspracherechte der Mitglieder sichern jene mitreißende Stadionatmosphäre, die internationale Fernsehsender überhaupt erst so teuer vermarkten können.',
                marks: [
                  ['diese Schutzmauer bremse die internationale Wettbewerbsfähigkeit deutscher Clubs aus', 'trap'],
                  ['Gerade bezahlbare Stehplätze und echte Mitspracherechte der Mitglieder sichern jene mitreißende Stadionatmosphäre, die internationale Fernsehsender überhaupt erst so teuer vermarkten können', 'answer'],
                ],
              },
              {
                de: 'Niemand verlangt ernsthaft eine romantische Rückkehr zum unbezahlten Amateursport der Nachkriegszeit – professionelle Strukturen, moderne Stadien und gute Bezahlung haben das sportliche Niveau zweifellos gehoben. Doch ein Geschäft, das seine eigenen Spieler verschleißt und treue Zuschauer überfordert, sägt an dem Ast, auf dem es sitzt. Nur wenn Verbände verbindliche Belastungsgrenzen, faire Finanzregeln und die Bindung zu lokalen Fans wieder in den Mittelpunkt stellen, behält der Profisport langfristig seine Faszination.',
                marks: [
                  ['Niemand verlangt ernsthaft eine romantische Rückkehr zum unbezahlten Amateursport', 'trap'],
                  ['Nur wenn Verbände verbindliche Belastungsgrenzen, faire Finanzregeln und die Bindung zu lokalen Fans wieder in den Mittelpunkt stellen, behält der Profisport langfristig seine Faszination', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was ist laut dem ersten Absatz das eigentlich Neue an der heutigen Kommerzialisierung des Profisports?',
            options: [
              { key: 'a', label: 'a', text: 'Dass Vereine überhaupt Sponsorenlogos auf ihren Trikots zeigen.' },
              { key: 'b', label: 'b', text: 'Dass globale Investoren und Medienkonzerne Spielpläne und Formate mitbestimmen.' },
              { key: 'c', label: 'c', text: 'Dass Profisportler erstmals Gehälter für ihre Auftritte erhalten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Historie-vs.-Gegenwart-Falle',
              en: 'History-vs.-today contrast trap',
              ne: 'इतिहास र वर्तमान छुट्याउने जाल',
            },
            evidence: 'Was den modernen Profisport jedoch grundlegend von früheren Jahrzehnten unterscheidet, ist das Kräfteverhältnis hinter den Kulissen. Heute bestimmen zunehmend globale Investmentfonds und Medienkonzerne über Anstoßzeiten, Spielorte und neue Turnierformate',
            explain: {
              en: 'Shirt logos already began in the 1970s. What truly changed is the power balance: global investment funds and media corporations now dictate kick-off times, venues, and tournament formats.',
              ne: 'जर्सीमा विज्ञापन त सत्तरीको दशकदेखि नै थियो। अहिलेको मुख्य नयाँ कुरा भनेको विदेशी लगानी कोष र मिडिया कम्पनीले खेलको समय, स्थान र ढाँचा नै तय गर्नु हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Welche Beobachtung macht die Medienökonomin Prof. Claudia Mertens infolge zersplitterter Streaming-Rechte?',
            options: [
              { key: 'a', label: 'a', text: 'Junge Zuschauer weichen vermehrt auf kostenlose Kurz-Ausschnitte statt ganzer Spiele aus.' },
              { key: 'b', label: 'b', text: 'Die monatlichen Kosten für Fans sind durch den Wettbewerb mehrerer Plattformen gesunken.' },
              { key: 'c', label: 'c', text: 'Fast alle Haushalte schließen problemlos vier parallele Sport-Abos ab.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gegenteil-Falle',
              en: 'Opposite-trend trap',
              ne: 'उल्टो प्रवृत्तिको जाल',
            },
            evidence: 'Während die monatlichen Ausgaben treuer Fans steigen, wenden sich gerade jüngere Zuschauer immer häufiger von kompletten neunzigminütigen Spielen ab und konsumieren stattdessen kostenlose Kurz-Highlights im Netz.',
            explain: {
              en: 'Monthly costs rose rather than fell; Mertens notes that younger viewers increasingly skip full 90-minute matches in favor of free short highlights online.',
              ne: 'मासिक खर्च घटेको होइन बरु बढेको छ; युवा दर्शकहरू ९० मिनेटको पूरै खेल छाडेर इन्टरनेटका नि:शुल्क छोटा हाइलाइट हेर्न थालेका छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Worin sehen Sportmediziner die Hauptursache für steigende Verletzungszahlen bei Profis?',
            options: [
              { key: 'a', label: 'a', text: 'In der mangelhaften körperlichen Vorbereitung vor einem einzelnen Spitzenspiel.' },
              { key: 'b', label: 'b', text: 'In der schlechteren Qualität moderner Stadionrasen.' },
              { key: 'c', label: 'c', text: 'In den zu kurzen Regenerationspausen zwischen den immer volleren Spielzeiten.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nicht-X-sondern-Y-Falle',
              en: 'Not-X-but-Y trap',
              ne: '“Nicht … sondern” छुट्याउने जाल',
            },
            evidence: 'Nicht ein einzelnes intensives Spiel gefährde den Körper dauerhaft, sondern die schrumpfende Erholungsphase zwischen den Spielzeiten führe zu einer besorgniserregenden Zunahme schwerer Muskel- und Bänderverletzungen.',
            explain: {
              en: 'Doctors clarify it isn’t one hard match causing lasting harm, but the shrinking recovery window between ever-crowded seasons.',
              ne: 'एउटा कडा खेलले होइन, बरु व्यस्त सिजनहरू बीचको आराम गर्ने समय घट्दै जाँदा गम्भीर चोट बढेको खेल चिकित्सक बताउँछन्।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was kritisieren Jugendpsychologen an den Nachwuchsakademien großer Profivereine vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Dass das sportliche Training für Dreizehnjährige technisch zu anspruchsvoll ist.' },
              { key: 'b', label: 'b', text: 'Dass Vereine kaum noch junge Talente aus entfernteren Regionen aufnehmen.' },
              { key: 'c', label: 'c', text: 'Dass ein extremer Erfolgsdruck bei sehr geringer Aufstiegschance zu Krisen führen kann.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weniger-gegen-vs.-Vielmehr-Falle',
              en: '“Less against X than against Y” trap',
              ne: 'मुख्य आलोचना छुट्याउने जाल',
            },
            evidence: 'weniger gegen das anspruchsvolle sportliche Training selbst als vielmehr gegen den frühen wirtschaftlichen Erwartungsdruck: Wenn Jugendliche ihre gesamte Identität auf den Traum vom Profivertrag verengen, obwohl am Ende weniger als zwei Prozent den Sprung in die oberste Liga schaffen, drohen bei einer Ausmusterung schwere Krisen.',
            explain: {
              en: 'Psychologists aim less at the demanding athletic training itself than at intense economic pressure when under 2% reach the top league, causing crises if teens are cut.',
              ne: 'उनीहरूको मुख्य चिन्ता कठिन तालिमप्रति होइन, बरु २% भन्दा कम मात्र माथि पुग्ने अवस्थामा सानैदेखि आर्थिक दबाब र छनोट नहुँदा आउने मानसिक संकटप्रति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Welches Argument führen Befürworter der deutschen 50-plus-1-Regel an?',
            options: [
              { key: 'a', label: 'a', text: 'Faire Preise und Mitbestimmung erhalten die besondere Atmosphäre, die den Sport erst wertvoll macht.' },
              { key: 'b', label: 'b', text: 'Die Regel garantiert deutschen Vereinen automatisch jedes Jahr internationale Titel.' },
              { key: 'c', label: 'c', text: 'Ohne externe Investoren brauchen Vereine keine Fernsehverträge mehr.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kritiker-vs.-Befürworter-Falle',
              en: 'Critics-vs.-supporters split',
              ne: 'विरोधी र समर्थकको तर्क छुट्याउने जाल',
            },
            evidence: 'Gerade bezahlbare Stehplätze und echte Mitspracherechte der Mitglieder sichern jene mitreißende Stadionatmosphäre, die internationale Fernsehsender überhaupt erst so teuer vermarkten können.',
            explain: {
              en: 'Supporters point out that affordable standing tickets and member voting rights preserve the electric stadium atmosphere that global broadcasters actually want to sell.',
              ne: 'समर्थकका अनुसार सस्तो टिकट र सदस्यको अधिकारले नै रंगशालाको जीवन्त माहोल जोगाउँछ, जुन अन्तर्राष्ट्रिय टिभीका लागि मुख्य आकर्षण हो।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Position vertritt der Text im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Der Spitzensport sollte möglichst rasch zum reinen Amateursport zurückkehren.' },
              { key: 'b', label: 'b', text: 'Profisport braucht klare Grenzen bei Belastung und Finanzen sowie Nähe zu den Fans.' },
              { key: 'c', label: 'c', text: 'Der Markt sollte ohne einschränkende Finanz- oder Terminregeln frei wachsen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausgewogenes-Fazit-Check',
              en: 'Balanced-conclusion check',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Nur wenn Verbände verbindliche Belastungsgrenzen, faire Finanzregeln und die Bindung zu lokalen Fans wieder in den Mittelpunkt stellen, behält der Profisport langfristig seine Faszination.',
            explain: {
              en: 'The author rejects both romantic amateur nostalgia and unchecked profit-chasing, calling for binding workload limits, fair financial rules, and close ties to local fans.',
              ne: 'लेखकले पुरानो अवैतनिक युगमा फर्कन सम्भव नभएको भन्दै स्पष्ट खेल भार सीमा, न्यायोचित आर्थिक नियम र स्थानीय दर्शकसँगको सम्बन्ध जोगाउनुपर्ने निष्कर्ष निकालेका छन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten Städte deutlich mehr öffentliche Flächen für kostenlosen Freizeitsport umgestalten – auch zulasten von Parkplätzen?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand befürchtet, dass der Wegfall von Parkplätzen ältere Anwohnerinnen und kleine Geschäfte im Viertel stark benachteiligt.',
          options: [],
          answer: 'c (Martin, 52)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Kostenloser Sport im öffentlichen Raum',
            cards: [
              {
                key: 'a',
                title: 'Elena (27)',
                meta: 'Kommentar a',
                de: 'Ich finde die Idee großartig! Nicht jeder kann sich neben steigenden Mieten noch sechzig Euro im Monat für ein Fitnessstudio leisten. Kostenlose Trainingsstangen, Laufstrecken und Tischtennisplatten mitten im Wohnviertel sind für mich eine Frage der sozialen Gerechtigkeit, damit Gesundheit nicht vom Geldbeutel abhängt.',
                marks: [
                  ['sechzig Euro im Monat für ein Fitnessstudio', 'clue'],
                  ['eine Frage der sozialen Gerechtigkeit, damit Gesundheit nicht vom Geldbeutel abhängt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Ralf (44)',
                meta: 'Kommentar b',
                de: 'Grundsätzlich gönne ich Jugendlichen jede Bewegung, aber ich wohne direkt gegenüber einem neu gebauten Basketballplatz. Wenn dort im Sommer bis halb zwölf nachts Bälle prellen und laute Bluetooth-Boxen dröhnen, kommen unsere Kinder kaum noch zum Schlafen. Solche Anlagen brauchen zwingend klare Ruhezeiten und ordentlichen Lärmschutz.',
                marks: [
                  ['Grundsätzlich gönne ich Jugendlichen jede Bewegung', 'trap'],
                  ['Solche Anlagen brauchen zwingend klare Ruhezeiten und ordentlichen Lärmschutz', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Martin (52)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Man sollte nicht so tun, als bräuchte niemand mehr ein Auto. Gerade ältere Anwohner mit Gehproblemen sowie kleine Handwerksbetriebe und Läden im Viertel sind auf nahe Park- und Liefermöglichkeiten angewiesen. Wenn einfach ganze Straßenzüge gestrichen werden, schadet das der Nahversorgung massiv.',
                marks: [
                  ['ältere Anwohner mit Gehproblemen sowie kleine Handwerksbetriebe und Läden im Viertel sind auf nahe Park- und Liefermöglichkeiten angewiesen', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Yusuf (19)',
                meta: 'Kommentar d',
                de: 'Hinter unserem Bahnhof hat die Stadt letztes Jahr einen einfachen Calisthenics-Park aufgestellt, und für mich war das ein echter Wendepunkt. Früher hing ich nach der Berufsschule stundenlang am Handy herum. Jetzt treffe ich dort fast jeden Nachmittag Freunde zum Trainieren und bereite mich inzwischen sogar auf meinen ersten Halbmarathon vor.',
                marks: [
                  ['Früher hing ich nach der Berufsschule stundenlang am Handy herum', 'clue'],
                  ['treffe ich dort fast jeden Nachmittag Freunde zum Trainieren und bereite mich inzwischen sogar auf meinen ersten Halbmarathon vor', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Petra (61)',
                meta: 'Kommentar e',
                de: 'Mir persönlich geben städtische Sportplätze überhaupt nichts. Ich fahre am liebsten früh am Sonntagmorgen mit der Regionalbahn ins Mittelgebirge und wandere vier Stunden durch stille Wälder. Mit meinen neuen leichten Wanderstöcken schone ich dabei die Knie und tanke viel mehr Ruhe als zwischen Häuserblöcken.',
                marks: [
                  ['mit der Regionalbahn ins Mittelgebirge und wandere vier Stunden durch stille Wälder', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Dr. Anja Scholz (39)',
                meta: 'Kommentar f',
                de: 'In meiner Hausarztpraxis sehe ich täglich die Folgen von jahrelangem Sitzen: Rückenschmerzen, Bluthochdruck und Übergewicht. Jeder Euro, den Städte heute in sichere Radwege und kostenlose Bewegungsflächen stecken, erspart den Krankenkassen später ein Vielfaches an teuren Behandlungskosten. Vorbeugung im Alltag rechnet sich volkswirtschaftlich enorm.',
                marks: [
                  ['In meiner Hausarztpraxis sehe ich täglich die Folgen von jahrelangem Sitzen', 'clue'],
                  ['erspart den Krankenkassen später ein Vielfaches an teuren Behandlungskosten', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Dennis (33)',
                meta: 'Kommentar g',
                de: 'Viele vermuten, dass ich als Inhaber eines kleinen Sportstudios gegen kostenlose Parkanlagen bin – aber das Gegenteil stimmt! Wer sich draußen beim freien Training für Bewegung begeistert, sucht im kalten Winter oder für gezielte Rückentrainings oft erst recht professionelle Anleitung. Ich sehe darin also keine Bedrohung, sondern einen tollen Einstieg.',
                marks: [
                  ['als Inhaber eines kleinen Sportstudios gegen kostenlose Parkanlagen bin', 'trap'],
                  ['Ich sehe darin also keine Bedrohung, sondern einen tollen Einstieg', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Clara (48)',
                meta: 'Kommentar h',
                de: 'Bevor wir teure Straßen umbauen und Konflikte um Parkplätze schüren, sollten Städte endlich bestehende Flächen klüger nutzen. Fast jedes Viertel besitzt große Schulhöfe und Schulsportplätze, die ab siebzehn Uhr und am gesamten Wochenende hinter verschlossenen Toren leer stehen. Eine kontrollierte Öffnung für die Nachbarschaft wäre sofort und kostengünstig machbar.',
                marks: [
                  ['große Schulhöfe und Schulsportplätze, die ab siebzehn Uhr und am gesamten Wochenende hinter verschlossenen Toren leer stehen', 'clue'],
                  ['Eine kontrollierte Öffnung für die Nachbarschaft wäre sofort und kostengünstig machbar', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer verlangt verbindliche Ruhezeiten und Lärmschutz für Sportflächen in unmittelbarer Wohnungsnähe?',
            options: [
              { key: 'a', label: 'a', text: 'Elena' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Dr. Anja Scholz' },
              { key: 'g', label: 'g', text: 'Dennis' },
              { key: 'h', label: 'h', text: 'Clara' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Einräumung-dann-Forderung',
              en: 'Concession-then-demand check',
              ne: 'सुरुमा सहमति जनाई माग राख्ने पहिचान',
            },
            evidence: 'Wenn dort im Sommer bis halb zwölf nachts Bälle prellen und laute Bluetooth-Boxen dröhnen ... Solche Anlagen brauchen zwingend klare Ruhezeiten und ordentlichen Lärmschutz.',
            explain: {
              en: 'Ralf (b) does not oppose youth exercise in principle, but insists courts opposite apartments need strict quiet hours and noise protection.',
              ne: 'Ralf (b) युवाको खेलकुद विरोधी होइनन्, तर घरअगाडिका मैदानमा राति शान्त समय र ध्वनि नियन्त्रण अनिवार्य हुनुपर्ने माग राख्छन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer argumentiert aus medizinischer Sicht, dass öffentliche Sportanlagen langfristig Geld im Gesundheitssystem sparen?',
            options: [
              { key: 'a', label: 'a', text: 'Elena' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Dr. Anja Scholz' },
              { key: 'g', label: 'g', text: 'Dennis' },
              { key: 'h', label: 'h', text: 'Clara' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Gesundheits-Stichwort-Split (a vs. f)',
              en: 'Health-angle split (a vs. f)',
              ne: 'स्वास्थ्य तर्क छुट्याउने (a र f)',
            },
            evidence: 'Jeder Euro, den Städte heute in sichere Radwege und kostenlose Bewegungsflächen stecken, erspart den Krankenkassen später ein Vielfaches an teuren Behandlungskosten.',
            explain: {
              en: 'Family doctor Dr. Anja Scholz (f) highlights that investing in cycling paths and free sports areas saves insurers much higher treatment costs later.',
              ne: 'डा. Anja Scholz (f) ले साइकल बाटो र नि:शुल्क खेल मैदानमा गरिएको लगानीले भविष्यमा बिमा र उपचार खर्च धेरै जोगाउने बताउँछिन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer hält frei zugängliche Trainingsorte im Viertel vor allem für eine Frage der sozialen Gerechtigkeit?',
            options: [
              { key: 'a', label: 'a', text: 'Elena' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Dr. Anja Scholz' },
              { key: 'g', label: 'g', text: 'Dennis' },
              { key: 'h', label: 'h', text: 'Clara' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Geld-Stichwort-Falle (a vs. f)',
              en: 'Budget-vs.-system-cost split',
              ne: 'व्यक्तिगत खर्च र राज्यको खर्च छुट्याउने',
            },
            evidence: 'Nicht jeder kann sich neben steigenden Mieten noch sechzig Euro im Monat für ein Fitnessstudio leisten. ... eine Frage der sozialen Gerechtigkeit, damit Gesundheit nicht vom Geldbeutel abhängt.',
            explain: {
              en: 'Elena (a) stresses that not everyone can afford €60 gym fees alongside rising rents, making free neighborhood exercise equipment an issue of social fairness.',
              ne: 'बढ्दो भाडासँगै ६० युरो जिम तिर्न नसक्नेका लागि नि:शुल्क अभ्यास स्थल सामाजिक न्यायको विषय भएको Elena (a) को धारणा छ।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schlägt vor, bestehende Schulsportanlagen außerhalb der Unterrichtszeiten für Anwohner freizugeben?',
            options: [
              { key: 'a', label: 'a', text: 'Elena' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Dr. Anja Scholz' },
              { key: 'g', label: 'g', text: 'Dennis' },
              { key: 'h', label: 'h', text: 'Clara' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Alternativ-Vorschlag-Erkennung',
              en: 'Alternative-solution match',
              ne: 'वैकल्पिक समाधान पहिचान',
            },
            evidence: 'Fast jedes Viertel besitzt große Schulhöfe und Schulsportplätze, die ab siebzehn Uhr und am gesamten Wochenende hinter verschlossenen Toren leer stehen. Eine kontrollierte Öffnung für die Nachbarschaft wäre sofort und kostengünstig machbar.',
            explain: {
              en: 'Clara (h) proposes opening locked schoolyards and school sports fields after 5 p.m. and on weekends instead of tearing up streets and sparking parking disputes.',
              ne: 'सडक भत्काएर पार्किङ विवाद बढाउनुको सट्टा बेलुका ५ बजेपछि र बिदामा खाली रहने स्कुलका मैदान टोलका लागि खोल्नुपर्छ भन्ने प्रस्ताव Clara (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer schildert aus eigener Erfahrung, wie ein neuer Trainingsplatz seine Freizeitgewohnheiten positiv verändert hat?',
            options: [
              { key: 'a', label: 'a', text: 'Elena' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Dr. Anja Scholz' },
              { key: 'g', label: 'g', text: 'Dennis' },
              { key: 'h', label: 'h', text: 'Clara' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Persönlicher-Wendepunkt-Check',
              en: 'Personal-turning-point match',
              ne: 'व्यक्तिगत परिवर्तनको अनुभव पहिचान',
            },
            evidence: 'Früher hing ich nach der Berufsschule stundenlang am Handy herum. Jetzt treffe ich dort fast jeden Nachmittag Freunde zum Trainieren und bereite mich inzwischen sogar auf meinen ersten Halbmarathon vor.',
            explain: {
              en: 'Yusuf (d) explains that the calisthenics park behind the station replaced hours of scrolling on his phone after vocational school and inspired him to train for a half-marathon.',
              ne: 'स्टेसनपछाडिको खुला पार्कले गर्दा फोन चलाउने बानी छाडेर साथीसँग व्यायाम र हाफ-म्याराथनको तयारी सुरु गरेको अनुभव Yusuf (d) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer widerspricht der Annahme, kostenlose Parkangebote würden privaten Sportstudios die Kundschaft wegnehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Elena' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Petra' },
              { key: 'f', label: 'f', text: 'Dr. Anja Scholz' },
              { key: 'g', label: 'g', text: 'Dennis' },
              { key: 'h', label: 'h', text: 'Clara' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Falle (Petra e)',
              en: 'Off-topic distractor check (Petra e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Viele vermuten, dass ich als Inhaber eines kleinen Sportstudios gegen kostenlose Parkanlagen bin – aber das Gegenteil stimmt! ... Ich sehe darin also keine Bedrohung, sondern einen tollen Einstieg.',
            explain: {
              en: 'Gym owner Dennis (g) calls free park workouts a great gateway rather than a threat, because newly motivated beginners often seek indoor coaching in winter. (Petra e is the unused distractor about mountain hiking.)',
              ne: 'जिम सञ्चालक Dennis (g) ले पार्कको व्यायामलाई खतरा होइन बरु नयाँ मान्छेलाई जाडोमा जिमतिर तान्ने राम्रो सुरुवात मान्छन्। (Petra e पहाड हिँड्नेबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Nutzungsordnung der städtischen Sportstätten. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung der Städtischen Sportstätten (Auszug)',
            subhead: 'Verbindliche Bestimmungen für eingetragene Sportvereine, Betriebssportgruppen und Veranstaltende',
            paragraphs: [
              {
                de: '(28) · Städtische Sporthallen werden jeweils für ein Schuljahr an gemeinnützige Vereine vergeben, wobei Trainingsgruppen für Kinder und Jugendliche sowie inklusive Angebote vorrangig berücksichtigt werden. Kann eine zugewiesene Hallenzeit wegen Ferien, Turnieren oder Teilnehmermangel nicht wahrgenommen werden, ist der Termin spätestens achtundvierzig Stunden vor Beginn über das Online-Buchungsportal abzumelden. Bleibt eine Gruppe dreimal innerhalb eines Halbjahres unentschuldigt fern, kann das Sportamt die zugeteilte Zeit anderweitig vergeben.',
                marks: [
                  ['wobei Trainingsgruppen für Kinder und Jugendliche sowie inklusive Angebote vorrangig berücksichtigt werden', 'answer'],
                  ['spätestens achtundvierzig Stunden vor Beginn über das Online-Buchungsportal abzumelden', 'answer'],
                  ['kann das Sportamt die zugeteilte Zeit anderweitig vergeben', 'clue'],
                ],
              },
              {
                de: '(29) · Die eigentliche Spielfläche darf ausschließlich mit sauberen Hallensportschuhen betreten werden, deren helle Sohlen keine Abriebspuren hinterlassen. Die Verwendung von Handball-Harz ist nur in den ausdrücklich gekennzeichneten Wettkampfhallen gestattet und verpflichtet den nutzenden Verein zur anschließenden Grundreinigung. Darüber hinaus sind Glasflaschen, Kaugummis sowie offene Speisen und Heißgetränke im gesamten Halleninnenraum strikt untersagt.',
                marks: [
                  ['ausschließlich mit sauberen Hallensportschuhen betreten werden, deren helle Sohlen keine Abriebspuren hinterlassen', 'answer'],
                  ['Verwendung von Handball-Harz', 'clue'],
                  ['Glasflaschen, Kaugummis sowie offene Speisen und Heißgetränke im gesamten Halleninnenraum strikt untersagt', 'answer'],
                ],
              },
              {
                de: '(30) · Während jeder Übungseinheit muss eine volljährige, namentlich benannte Aufsichtsperson des Vereins durchgehend in der Anlage anwesend sein und das Hallenbuch führen. Werden beschädigte Tore, lose Turnmatten oder defekte Beleuchtungen bemerkt, sind diese unverzüglich gegen weitere Benutzung zu sichern und digital beim Gebäudemanagement zu melden. Für Schäden, die durch grobe Fahrlässigkeit oder Mutwilligkeit entstehen, haftet der jeweilige Verein in voller Höhe, während normale Abnutzung die Stadt trägt.',
                marks: [
                  ['muss eine volljährige, namentlich benannte Aufsichtsperson des Vereins durchgehend in der Anlage anwesend sein', 'answer'],
                  ['unverzüglich gegen weitere Benutzung zu sichern und digital beim Gebäudemanagement zu melden', 'answer'],
                  ['haftet der jeweilige Verein in voller Höhe, während normale Abnutzung die Stadt trägt', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Genehmigung kommerzieller Bandenwerbung bei öffentlichen Turnieren' },
              { key: 'b', de: 'Schutz des Hallenbodens sowie Verbote im Innenraum' },
              { key: 'c', de: 'Gebührenerstattung bei wetterbedingter Sperrung von Rasenplätzen' },
              { key: 'd', de: 'Ausleihe von Hallenschuhen und Trikotsätzen durch den Hausmeister' },
              { key: 'e', de: 'Vergabekriterien und Abmeldepflicht bei gebuchten Hallenzeiten' },
              { key: 'f', de: 'Erste-Hilfe-Pflichtkurse für ehrenamtliche Jugendtrainer' },
              { key: 'g', de: 'Aufsichtspflicht, Schadensmeldung und Haftungsregeln' },
              { key: 'h', de: 'Schließzeiten der Umkleidekabinen und Duschanlagen nach zweiundzwanzig Uhr' },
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
              de: 'Gesamt-Inhalt-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'wobei Trainingsgruppen für Kinder und Jugendliche sowie inklusive Angebote vorrangig berücksichtigt werden ... spätestens achtundvierzig Stunden vor Beginn über das Online-Buchungsportal abzumelden.',
            explain: {
              en: 'Paragraph (28) specifies both allocation priority (youth and inclusive groups) and the 48-hour online cancellation duty — matching heading e completely.',
              ne: 'अनुच्छेद (28) ले हल बाँडफाँटको प्राथमिकता (बालबालिका र समावेशी समूह) तथा ४८ घण्टाअघि अनलाइन रद्द गर्नुपर्ने नियम समेट्छ, जुन शीर्षक e सँग ठ्याक्कै मिल्छ।',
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
              de: 'Einzelwort-Falle („Hallenschuhe“ in d)',
              en: 'Single-word trap (indoor shoes in d)',
              ne: '“Hallenschuhe” शब्दमा झुक्किने जाल (d)',
            },
            evidence: 'ausschließlich mit sauberen Hallensportschuhen betreten werden, deren helle Sohlen keine Abriebspuren hinterlassen ... Glasflaschen, Kaugummis sowie offene Speisen und Heißgetränke im gesamten Halleninnenraum strikt untersagt.',
            explain: {
              en: 'Heading b covers floor protection (non-marking shoes, resin rules) and banned items inside the hall (glass, gum, hot drinks). Heading d latches onto “Hallenschuhe” and invents a shoe rental service.',
              ne: 'शीर्षक b ले हलको भुइँ सुरक्षा (नदागिने जुत्ता, रेजिन नियम) र भित्र निषेधित सामान (सिसाको बोतल, चुइँगम) दुवै समेट्छ। शीर्षक d मा जुत्ता भाडाको काल्पनिक जाल छ।',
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
              de: 'Dreier-Struktur-Treffer',
              en: 'Three-part rule match',
              ne: 'तीनवटै नियम मिल्ने शीर्षक',
            },
            evidence: 'muss eine volljährige, namentlich benannte Aufsichtsperson des Vereins durchgehend in der Anlage anwesend sein ... digital beim Gebäudemanagement zu melden. Für Schäden, die durch grobe Fahrlässigkeit oder Mutwilligkeit entstehen, haftet der jeweilige Verein in voller Höhe',
            explain: {
              en: 'Paragraph (30) addresses all three parts of heading g: adult supervision duty, digital damage reporting, and club vs. city liability.',
              ne: 'अनुच्छेद (30) मा वयस्क सुपरीवेक्षकको उपस्थिति, क्षति रिपोर्ट र क्लबको दायित्वका तीनवटै कुरा छन्, जुन शीर्षक g सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag auf einem Sportportal zum Thema „Kommerzialisierung im Profisport – gefährdet das große Geld den fairen Wettbewerb?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zur zunehmenden Kommerzialisierung im Profisport.',
            en: 'State your own opinion on growing commercialization in professional sports.',
            ne: 'व्यावसायिक खेलकुदमा बढ्दो व्यापारीकरणबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum immer mehr Geld in den Spitzensport fließt.',
            en: 'Give reasons why more and more money flows into top-level sports.',
            ne: 'उच्च तहको खेलकुदमा किन झन् धेरै पैसा भित्रिरहेको छ भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie Möglichkeiten, wie man den fairen Wettbewerb im Profisport besser schützen könnte.',
            en: 'Name ways to protect fair competition in professional sports more effectively.',
            ne: 'व्यावसायिक खेलकुदमा निष्पक्ष प्रतिस्पर्धा जोगाउने उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser Maßnahmen für Vereine, Sportlerinnen und Fans.',
            en: 'Explain the benefits of these measures for clubs, athletes, and fans.',
            ne: 'ती उपायबाट क्लब, खेलाडी र दर्शकलाई हुने फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets developed with concrete sports examples and clear reasoning. Writing under 75 words (<50%) results in 0 points.',
            ne: 'चारै बुँदा ठोस खेलकुद उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clean 4-paragraph forum structure with B2 connectors (“Zwar … dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको संरचना र “Zwar … dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final order in subordinate clauses (“weil”, “obwohl”, “sodass”), clean case endings, and well-formed passive or infinitive clauses.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य बनावट।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 topic vocabulary (“Übertragungsrechte”, “Chancengleichheit”, “Nachwuchsförderung”, “Belastungsgrenzen”) instead of repeating “viel Geld / schlecht”.',
            ne: '“viel Geld / schlecht” नदोहोर्‍याई “Übertragungsrechte”, “Chancengleichheit”, “Nachwuchsförderung” जस्ता सटीक B2 शब्दावली।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über das große Geld im Profisport vertrete ich die Auffassung, dass die übermäßige Kommerzialisierung den fairen Wettbewerb ernsthaft gefährdet. Zwar sorgen professionelle Strukturen für erstklassige Stadien und hohe sportliche Qualität, dennoch gewinnen heute immer häufiger jene wenigen Vereine, die über die größten Budgets verfügen.

Dass derart gewaltige Summen in den Spitzensport fließen, hat mehrere Ursachen. Einerseits zahlen internationale Streamingdienste und Sponsoren Milliarden für weltweite Übertragungsrechte, weil Spitzensport Millionen Menschen gleichzeitig erreicht; andererseits nutzen externe Investoren bekannte Vereine gezielt als globale Werbeplattform.

Um die Chancengleichheit wieder stärker zu schützen, sollten die Sportverbände wirksame Leitplanken einführen. Sinnvoll wären insbesondere eine gerechtere Verteilung der Fernsehgelder zugunsten kleinerer Vereine, verbindliche Obergrenzen für Transferausgaben im Verhältnis zum Umsatz sowie eine Begrenzung der jährlichen Pflichtspiele.

Solche Reformen böten deutliche Vorteile für alle Beteiligten: Kleinere Clubs könnten eigene Talente länger halten, Profis wären durch ausreichend Erholungszeit besser vor schweren Verletzungen geschützt, und die Fans würden wieder eine wirklich spannende Liga mit bezahlbaren Eintrittskarten erleben. Zusammenfassend verdient sportliche Leistung mehr Gewicht als das bloße Bankkonto.`,
          marks: [
            ['vertrete ich die Auffassung, dass die übermäßige Kommerzialisierung den fairen Wettbewerb ernsthaft gefährdet', 'answer'],
            ['Zwar sorgen professionelle Strukturen für erstklassige Stadien', 'clue'],
            ['Einerseits zahlen internationale Streamingdienste und Sponsoren Milliarden für weltweite Übertragungsrechte', 'answer'],
            ['andererseits nutzen externe Investoren bekannte Vereine gezielt als globale Werbeplattform', 'answer'],
            ['eine gerechtere Verteilung der Fernsehgelder zugunsten kleinerer Vereine, verbindliche Obergrenzen für Transferausgaben', 'answer'],
            ['Kleinere Clubs könnten eigene Talente länger halten, Profis wären durch ausreichend Erholungszeit besser vor schweren Verletzungen geschützt', 'answer'],
            ['Zusammenfassend verdient sportliche Leistung mehr Gewicht als das bloße Bankkonto', 'clue'],
          ],
          why: {
            en: '171 words. Covers every bullet in its own focused paragraph, pairs varied B2 connectors (“Zwar … dennoch”, “Einerseits … andererseits”, “Um … zu”, “Zusammenfassend”) with sharp sports vocabulary (“Übertragungsrechte”, “Chancengleichheit”, “Erholungszeit”), and closes with a memorable takeaway.',
            ne: '१७१ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेदमा समेटिएको छ, “Zwar … dennoch”, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक तथा सटीक शब्दावलीले लेखलाई प्रभावशाली बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es nicht gut, dass es im Profisport heute nur noch um sehr viel Geld geht. Das ist unfair für die kleinen Vereine, weil immer nur die reichen Clubs gewinnen.

Es gibt so viel Geld, weil viele Leute Fußball im Fernsehen schauen und große Firmen Werbung machen wollen. Die Tickets und Abos werden auch immer teurer.

Man sollte neue Regeln machen, damit alle Clubs eine Chance haben. Zum Beispiel sollen Vereine nicht so viel Geld ausgeben. Das ist gut für die Fans, weil die Spiele dann wieder spannender und billiger werden. Sport soll Spaß machen.`,
          marks: [
            ['Ich finde es nicht gut', 'trap'],
            ['weil viele Leute Fußball im Fernsehen schauen und große Firmen Werbung machen wollen', 'clue'],
            ['Man sollte neue Regeln machen', 'trap'],
            ['Das ist gut für die Fans, weil die Spiele dann wieder spannender und billiger werden', 'trap'],
          ],
          why: {
            en: 'Only 96 words (well below the 150-word B2 benchmark), repeats simple A2/B1 phrases (“nicht gut”, “viel Geld”, “neue Regeln machen”, “Leute”), leaves bullet 3 vague, omits benefits for athletes, and lacks B2 linking variety.',
            ne: 'जम्मा ९६ शब्द (१५० को B2 लक्ष्यभन्दा धेरै कम), “nicht gut / viel Geld / Leute” दोहोरिएको छ, बुँदा ३ अस्पष्ट छ, खेलाडीको फाइदा छुटेको छ, र वाक्य बनावट B1 स्तरमै सीमित छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Allocate 4 paragraphs', ne: '१. ४ अनुच्छेदको योजना बनाउनुहोस्' },
            en: 'Spend ~40–45 words on each bullet so you naturally reach 165–185 words without leaving any point underdeveloped.',
            ne: 'प्रत्येक बुँदामा ~४०–४५ शब्द लेख्नुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade B2 linking', ne: '२. B2 संयोजक प्रयोग गर्नुहोस्' },
            en: 'Replace basic “und / aber / weil” strings with “Zwar … dennoch”, “Einerseits … andererseits”, “Um … zu”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Zwar … dennoch”, “Einerseits … andererseits”, “Um … zu” र “Zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Proofread 5 mins', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Verify word count (>150), check verb-final order after “weil / dass / obwohl”, and check capitalized nouns.',
            ne: 'शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Sie spielen seit drei Jahren in der Freizeit-Volleyballgruppe der Frauen beim Sportverein TSV Lindenau. Seit dem neuen Halbjahresplan beginnt Ihr Training erst donnerstags um zwanzig Uhr dreißig und endet nach zweiundzwanzig Uhr. Für viele berufstätige Spielerinnen und Mütter ist diese Zeit kaum machbar, sodass immer mehr Mitglieder ausbleiben. Schreiben Sie eine formelle E-Mail an die Vereinsvorsitzende Frau Karin Seifert. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis für Ihr Anliegen und um eine zeitnahe Rückmeldung.',
            en: 'Politely ask for understanding and a timely reply. (Scrambled — place this 4th, right before signing off!)',
            ne: 'आफ्नो अनुरोधप्रति शिष्टतापूर्वक समझदारी र छिटो जवाफ माग्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für einen geänderten Hallenplan.',
            en: 'Make a concrete proposal for a revised hall schedule. (Place this 3rd, right after explaining the problem!)',
            ne: 'परिवर्तित हल तालिकाको ठोस प्रस्ताव राख्नुहोस्। (समस्या बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (der neue Hallenplan für die Frauen-Volleyballgruppe).',
            en: 'State why you are writing (the new hall schedule for the women’s volleyball group). (Place this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य विषय (महिला भलिबल समूहको नयाँ हल तालिका) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie, welche Probleme durch die späte Trainingszeit am Donnerstagabend entstehen.',
            en: 'Explain what problems the late Thursday evening training slot causes. (Place this 2nd, right after the occasion!)',
            ne: 'बिहीबार अबेर रातिको तालिमले कस्ता समस्या ल्याएको छ स्पष्ट लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed concretely with a workable hall-schedule suggestion. Under 50 words = 0 points.',
            ne: 'छरिएका चारै कार्ड र व्यावहारिक हल तालिका प्रस्ताव स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logically reordered (Betreff → Anrede → Anlass → Problem → konkreter Vorschlag → Bitte um Verständnis → Grußformel) using polite Konjunktiv II.',
            ne: 'कार्डलाई औपचारिक क्रममा मिलाउने (Betreff → विषय → समस्या → ठोस प्रस्ताव → समझदारी → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and accurate word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियम।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Polite formal club email phrases (“Hallenbelegungsplan”, “Berufstätigkeit”, “Tausch vorschlagen”, “um Ihr Verständnis bitten”).',
            ne: 'औपचारिक क्लब इमेल शब्दावली (“Hallenbelegungsplan”, “Berufstätigkeit”, “Tausch vorschlagen”, “um Ihr Verständnis bitten”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um Anpassung der Trainingszeit – Frauen-Volleyballgruppe

Sehr geehrte Frau Seifert,

im Namen unserer Frauen-Volleyballgruppe wende ich mich heute wegen des neuen Hallenbelegungsplans an Sie, wonach unser Training seit diesem Halbjahr erst donnerstags um zwanzig Uhr dreißig beginnt.

Diese späte Uhrzeit bereitet vielen unserer Mitglieder große Schwierigkeiten. Da zahlreiche Spielerinnen früh zur Arbeit müssen oder kleine Kinder betreuen, ist ein Trainingsende nach zweiundzwanzig Uhr mit ihrem Alltag kaum vereinbar, weshalb die Teilnehmerzahl bereits deutlich gesunken ist.

Ich würde Ihnen daher vorschlagen, unsere Einheit auf Dienstag von achtzehn Uhr dreißig bis zwanzig Uhr in Halle B zu verlegen, da die Halle nach dem Kinderturnen derzeit frei steht. Alternativ könnten wir uns mittwochs ab neunzehn Uhr die Doppelhalle mit der Mixed-Gruppe teilen.

Für Ihr Verständnis und eine baldige Rückmeldung wäre ich Ihnen sehr dankbar.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um Anpassung der Trainingszeit – Frauen-Volleyballgruppe', 'clue'],
            ['wende ich mich heute wegen des neuen Hallenbelegungsplans an Sie', 'answer'],
            ['Da zahlreiche Spielerinnen früh zur Arbeit müssen oder kleine Kinder betreuen, ist ein Trainingsende nach zweiundzwanzig Uhr mit ihrem Alltag kaum vereinbar', 'answer'],
            ['Ich würde Ihnen daher vorschlagen, unsere Einheit auf Dienstag von achtzehn Uhr dreißig bis zwanzig Uhr in Halle B zu verlegen', 'answer'],
            ['Alternativ könnten wir uns mittwochs ab neunzehn Uhr die Doppelhalle mit der Mixed-Gruppe teilen', 'clue'],
            ['Für Ihr Verständnis und eine baldige Rückmeldung wäre ich Ihnen sehr dankbar', 'answer'],
          ],
          why: {
            en: '138 words. Cleanly unscrambles the 4 cards (Card 3 → Card 4 → Card 2 → Card 1), opens with a clear Betreff and formal greeting, explains the concrete attendance drop, proposes two realistic hall-schedule solutions in polite Konjunktiv II (“würde Ihnen daher vorschlagen”, “könnten wir”), and closes diplomatically.',
            ne: '१३८ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र सम्बोधन छ, सहभागिता घटेको कारण खुलाउँदै शिष्ट Konjunktiv II मा दुईवटा व्यावहारिक हल तालिका प्रस्ताव गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Seifert,

bitte haben Sie Verständnis und antworten Sie mir schnell. Wir wollen irgendwann früher trainieren, vielleicht am Nachmittag. Ich schreibe wegen dem neuen Volleyballplan. Donnerstag um zwanzig Uhr dreißig ist viel zu spät, deshalb kommen fast keine Frauen mehr. Sie müssen den Plan bitte sofort ändern.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Seifert', 'trap'],
            ['bitte haben Sie Verständnis und antworten Sie mir schnell', 'trap'],
            ['irgendwann früher trainieren, vielleicht am Nachmittag', 'trap'],
            ['Ich schreibe wegen dem neuen Volleyballplan', 'clue'],
            ['Sie müssen den Plan bitte sofort ändern', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 51 words (perilously close to the 50-word zero-point cutoff!). Copies the scrambled card order blindly (asking for understanding before introducing the topic), uses casual “Hallo / Viele Grüße”, says “wegen dem” instead of genitive “wegen des”, sounds demanding (“Sie müssen … sofort ändern”), and gives no concrete hall-schedule proposal.',
            ne: 'जम्मा ५१ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। विषय नखुलाउँदै समझदारी मागिएको छ, अनौपचारिक “Hallo / Viele Grüße” र आदेशात्मक “Sie müssen sofort ändern” चलाइएको छ, अनि ठोस हल तालिका प्रस्ताव छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Un-scramble first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 note cards before writing: 1 Occasion → 2 Problem/Impact → 3 Concrete proposal → 4 Polite request for reply.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम हाल्नुहोस्: १ विषय → २ समस्या → ३ ठोस प्रस्ताव → ४ शिष्ट अन्त्य।',
          },
          {
            label: { en: '2. Keep formal tone', ne: '२. औपचारिक शैली जोगाउनुहोस्' },
            en: 'Include “Betreff:”, “Sehr geehrte Frau …,”, lowercase first word after the comma, polite Konjunktiv II, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,”, अल्पविरामपछि सानो अक्षर, शिष्ट Konjunktiv II र “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Offer a real plan', ne: '३. ठोस विकल्प दिनुहोस्' },
            en: 'Instead of vague complaints (“irgendwann früher”), name a specific day, time window, and hall option.',
            ne: '“irgendwann früher” जस्तो अस्पष्ट कुरा नलेखी ठ्याक्कै बार, समय र हलको व्यावहारिक प्रस्ताव राख्नुहोस्।',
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
        promptTitle: 'Thema: Bewegung und Sport im Erwachsenenalter – Sportverein, Fitnessstudio, Outdoor-Training oder Betriebssport?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, wie Erwachsene neben Beruf und Familie regelmäßig Sport treiben können.',
            cue: 'Sportverein · Fitnessstudio · Outdoor-Training · Betriebssport',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Zeitaufwand, Kosten und Motivation im Alltag).',
            cue: 'Fokus: zum Beispiel klassischer Sportverein im Wohnviertel',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (günstig, Gemeinschaft, feste Termine) … andererseits (wenig zeitliche Flexibilität)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, bedanken Sie sich und reagieren Sie spontan auf Rückfragen Ihres Partners und der Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – ich freue mich auf Ihre Fragen!',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag! Wie schaffst du es denn nach einem anstrengenden Arbeitstag im Winter, dich trotzdem für den Sportverein aufzuraffen?',
            en: 'Thanks for your great talk! How do you still get yourself to go to the sports club after a tiring workday in winter?',
            ne: 'तिम्रो राम्रो प्रस्तुतिको लागि धन्यवाद! जाडो महिनामा थाकेको कामको दिनपछि पनि स्पोर्ट्स क्लब जान आफूलाई कसरी हौसला दिन्छौ नि?',
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Welche Rolle sollten Arbeitgeber Ihrer Meinung nach dabei spielen, Bewegung stärker in den Berufsalltag einzubauen?',
            en: 'In your view, what role should employers play in building more exercise into the workday?',
            ne: 'तपाईंको विचारमा कार्यस्थलको दैनिकीमा व्यायाम थप्न रोजगारदाताको भूमिका कस्तो हुनुपर्छ?',
          },
          {
            speaker: 'Prüfer (Herr Krause)',
            gender: 'male',
            de: 'Viele Erwachsene brechen einen neuen Sport schon nach sechs Wochen wieder ab. Was hilft aus Ihrer Sicht am besten, wirklich langfristig dranzubleiben?',
            en: 'Many adults quit a new sport after just six weeks. In your view, what helps most to stick with it long term?',
            ne: 'धेरै वयस्कहरूले नयाँ खेल सुरु गरेको छ हप्तामै छाडिदिन्छन्। तपाईंको विचारमा लामो समयसम्म निरन्तरता दिन के कुराले सबैभन्दा धेरै सघाउँछ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Bewegung und Sport im Erwachsenenalter“ vorstellen. Wer den ganzen Tag im Büro oder im Studium sitzt, weiß zwar, wie wichtig körperlicher Ausgleich ist, findet aber im vollen Alltag nicht immer leicht den richtigen Weg. Grundsätzlich stehen Erwachsenen vier bewährte Möglichkeiten offen: Man kann einem lokalen Sportverein beitreten, flexibel in einem Fitnessstudio trainieren, beim Outdoor-Training im Park laufen oder Klimmzüge üben oder den Betriebssport direkt am Arbeitsplatz nutzen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['einem lokalen Sportverein beitreten, flexibel in einem Fitnessstudio trainieren, beim Outdoor-Training im Park laufen oder Klimmzüge üben oder den Betriebssport direkt am Arbeitsplatz nutzen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer darstellen möchte ich den klassischen Sportverein, weil ich damit selbst ausgezeichnete Erfahrungen gemacht habe. In den meisten Städten gibt es Vereine für nahezu jede Sportart, von Badminton über Schwimmen bis hin zu Volleyball oder Gymnastik. Man zahlt einen vergleichsweise niedrigen Jahresbeitrag von oft nur hundertzwanzig bis hundertachtzig Euro und trifft sich ein- bis zweimal pro Woche zu einer festen Zeit mit derselben Trainingsgruppe und einer ausgebildeten Übungsleiterin.',
            marks: [
              ['Genauer darstellen möchte ich den klassischen Sportverein', 'clue'],
              ['niedrigen Jahresbeitrag von oft nur hundertzwanzig bis hundertachtzig Euro und trifft sich ein- bis zweimal pro Woche zu einer festen Zeit mit derselben Trainingsgruppe', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit. Ein großer Vorteil liegt auf der Hand: Die Gemeinschaft in der Gruppe motiviert enorm, man knüpft gerade in einer neuen Stadt schnell soziale Kontakte, und durch die Anleitung einer Trainerin lernt man saubere, gelenkschonende Bewegungen. Auf der anderen Seite ist man zeitlich wenig flexibel: Wer im Schichtdienst arbeitet oder abends spontan Überstunden machen muss, verpasst die feste Hallenzeit und kann das Training nicht einfach auf morgens um sieben verschieben. Zusammenfassend ist der Sportverein ideal für Menschen, die Gemeinschaft und feste Routine suchen, während Schichtarbeitende vielleicht besser mit einem Studio oder Parktraining fahren. Vielen Dank für Ihre Aufmerksamkeit – welche Fragen haben Sie?',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit', 'clue'],
              ['Die Gemeinschaft in der Gruppe motiviert enorm, man knüpft gerade in einer neuen Stadt schnell soziale Kontakte', 'answer'],
              ['Auf der anderen Seite ist man zeitlich wenig flexibel', 'answer'],
              ['welche Fragen haben Sie', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag! Wie schaffst du es denn nach einem anstrengenden Arbeitstag im Winter, dich trotzdem für den Sportverein aufzuraffen?',
            marks: [
              ['nach einem anstrengenden Arbeitstag im Winter', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine wirklich gute Frage, denn bei Dunkelheit und Regen lockt das Sofa natürlich sehr! Mir helfen zwei einfache Tricks: Erstens packe ich meine Sporttasche schon morgens ein und fahre direkt von der Arbeit in die Halle, ohne erst nach Hause zu gehen. Und zweitens verabrede ich mich fest mit einer Mitspielerin – wenn jemand auf mich wartet, sage ich viel seltener ab.',
            marks: [
              ['Das ist eine wirklich gute Frage', 'clue'],
              ['fahre direkt von der Arbeit in die Halle, ohne erst nach Hause zu gehen', 'answer'],
              ['verabrede ich mich fest mit einer Mitspielerin', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Welche Rolle sollten Arbeitgeber Ihrer Meinung nach dabei spielen, Bewegung stärker in den Berufsalltag einzubauen?',
            marks: [
              ['Welche Rolle sollten Arbeitgeber', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Aus meiner Sicht können Arbeitgeber da enorm viel bewirken, ohne Beschäftigte zu bevormunden. Schon kleine Angebote wie ein bezuschusstes Dienstrad, sichere Fahrradständer mit Duschen oder eine dreißigminütige Rückengymnastik in der Mittagspause senken die Hemmschwelle spürbar. Langfristig profitieren auch die Betriebe selbst, weil gesündere Mitarbeitende seltener ausfallen und konzentrierter arbeiten.',
            marks: [
              ['Aus meiner Sicht können Arbeitgeber da enorm viel bewirken', 'clue'],
              ['ein bezuschusstes Dienstrad, sichere Fahrradständer mit Duschen oder eine dreißigminütige Rückengymnastik in der Mittagspause', 'answer'],
              ['weil gesündere Mitarbeitende seltener ausfallen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only short keywords during your 15-minute prep — reading full sentences hurts your Delivery grade. Signpost every section aloud (“Genauer darstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer both partner and examiner questions with concrete, real-life examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे अंक घट्छ। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword clusters for Teil 1 and keep 7 minutes free for your Teil 2 Pro/Contra debate notes.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost transitions', ne: '२. खण्ड परिवर्तन जनाउनुहोस्' },
            en: 'Use clear verbal signposts between overview, deep dive, pros/cons, and conclusion so examiners can follow smoothly.',
            ne: 'परिचय, विस्तृत विकल्प, फाइदा-बेफाइदा र निष्कर्ष बीच स्पष्ट संकेत वाक्य बोलेर जोड्नुहोस्।',
          },
          {
            label: { en: '3. Answer with examples', ne: '३. उदाहरणसहित जवाफ दिनुहोस्' },
            en: 'React warmly (“Das ist eine wirklich gute Frage …”) and support every Q&A answer with 2–3 concrete sentences.',
            ne: '“Das ist eine wirklich gute Frage …” बाट सुरु गरी २–३ स्पष्ट र व्यावहारिक वाक्यमा उत्तर दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte E-Sport in Deutschland offiziell als gemeinnützige Sportart anerkannt und öffentlich gefördert werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob E-Sport offiziell als gemeinnützige Sportart anerkannt und gefördert werden sollte.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer Gleichsetzung kritisch gegenüber …',
          },
          {
            head: '2. Jugendarbeit & Gemeinschaft (Pro)',
            prompt: 'Erreicht Millionen Jugendliche · Teamgeist, Reaktionsfähigkeit und Fairplay unter pädagogischer Aufsicht in Vereinen statt allein am Bildschirm.',
            cue: 'Medienkompetenz & soziale Einbindung',
          },
          {
            head: '3. Bewegung & Kommerz (Kontra)',
            prompt: 'Keine klassische Ganzkörperbewegung · Risiko für Gesundheit · profitorientierte Spielekonzerne hinter den Titeln · Konkurrenz um knappe Vereinsgelder.',
            cue: 'Gesundheit & Unabhängigkeit von Konzernen',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Einwände Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Regelung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Aber beim Sport geht es doch im Kern um körperliche Bewegung! Kinder sitzen ohnehin schon zu viele Stunden vor Bildschirmen – das sollten wir nicht noch mit Steuergeldern belohnen.',
            en: 'But sport is fundamentally about physical movement! Kids already spend far too many hours in front of screens — we shouldn’t reward that with taxpayer money too.',
            ne: 'तर खेलकुदको मूल अर्थ त शारीरिक व्यायाम हो नि! बच्चाहरू त्यसै पनि धेरै घण्टा स्क्रिनअगाडि बस्छन् — त्यसमा झन् करको पैसा खन्याउनु ठीक होइन।',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und hast du bedacht, wem diese Videospiele gehören? Anders als beim Fußball oder Schach liegen die Rechte bei riesigen amerikanischen oder asiatischen Konzernen, die Milliarden damit verdienen.',
            en: 'And have you considered who owns those video games? Unlike football or chess, the rights belong to giant American or Asian corporations making billions from them.',
            ne: 'अनि यी भिडियो गेम कसको स्वामित्वमा छन् सोचेकी छौ? फुटबल वा चेसजस्तो होइन, यिनको अधिकार अर्बौँ कमाउने ठूला विदेशी कम्पनीसँग छ।',
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Wie ließe sich denn sicherstellen, dass eine Förderung von E-Sport nicht zulasten der dringend nötigen Sanierung klassischer Sporthallen geht?',
            en: 'How could we ensure that supporting E-Sport does not come at the expense of urgently needed renovations for traditional sports halls?',
            ne: 'इ-स्पोर्टलाई सहयोग गर्दा पुराना खेल हलको मर्मत बजेट नकाटिने कुरा कसरी सुनिश्चित गर्न सकिएला?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns gleich ins Thema einsteigen. Ich spreche mich dafür aus, organisierte E-Sport-Angebote in Deutschland offiziell als gemeinnützig anzuerkennen – allerdings unter klaren pädagogischen Auflagen. Millionen Jugendliche spielen ohnehin fast täglich online; wenn gemeinnützige Vereine sie mit geschulten Trainerinnen begleiten, lernen sie Fairplay, Teamkommunikation und gesunde Pausen statt allein im Kinderzimmer abzudriften.',
            marks: [
              ['Ich spreche mich dafür aus, organisierte E-Sport-Angebote in Deutschland offiziell als gemeinnützig anzuerkennen – allerdings unter klaren pädagogischen Auflagen', 'answer'],
              ['lernen sie Fairplay, Teamkommunikation und gesunde Pausen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Den pädagogischen Gedanken kann ich zwar nachvollziehen, aber ich bleibe gegenüber dem Etikett Sportart sehr skeptisch. Kinder und Jugendliche sitzen in der Schule und zu Hause ohnehin schon viel zu lange vor Bildschirmen. Wenn wir das nun offiziell als Sport fördern, senden wir das falsche Signal und verdrängen echte Ganzkörperbewegung.',
            marks: [
              ['Den pädagogischen Gedanken kann ich zwar nachvollziehen, aber', 'clue'],
              ['senden wir das falsche Signal und verdrängen echte Ganzkörperbewegung', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen absolut berechtigten Punkt an – reine Bildschirmzeit ohne Ausgleich möchte ich auch nicht fördern. Aber genau deshalb funktionieren gemischte Vereinsmodelle so gut: Viele Pilotvereine verknüpfen eine Stunde digitales Taktiktraining verpflichtend mit einer halben Stunde Ausdauer- oder Rückentraining. Außerdem ist zum Beispiel Schach längst als gemeinnütziger Sport anerkannt, obwohl man dabei ebenfalls sitzt.',
            marks: [
              ['Da sprichst du einen absolut berechtigten Punkt an', 'clue'],
              ['verknüpfen eine Stunde digitales Taktiktraining verpflichtend mit einer halben Stunde Ausdauer- oder Rückentraining', 'answer'],
              ['Schach längst als gemeinnütziger Sport anerkannt', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Der Vergleich mit Schach hat allerdings eine wichtige Grenze: Schach gehört niemandem. Hinter modernen Videospielen stehen dagegen mächtige kommerzielle Konzerne, die die Regeln jederzeit ändern und Milliarden verdienen. Außerdem fürchte ich, dass kleine Turnvereine noch weniger Fördergeld für ihre kaputten Hallen bekommen, wenn ein neuer großer Bereich dazukommt.',
            marks: [
              ['Hinter modernen Videospielen stehen dagegen mächtige kommerzielle Konzerne', 'clue'],
              ['noch weniger Fördergeld für ihre kaputten Hallen bekommen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das Argument mit den Konzernen und den Hallenbudgets überzeugt mich völlig – Steuergelder dürfen niemals indirekt Konzernwerbung finanzieren oder den klassischen Breitensport schwächen. Wie wäre deshalb folgender Kompromiss: Wir schaffen eine eigene gemeinnützige Kategorie für digitale Jugendarbeit mit einem separaten Fördertopf, damit kein Euro aus den Sportstätten-Budgets abgezogen wird. Gefördert werden nur gemeinnützige Vereine ohne Gewaltspiele, ohne Energydrink-Sponsoren und mit verpflichtendem körperlichem Ausgleich.',
            marks: [
              ['Das Argument mit den Konzernen und den Hallenbudgets überzeugt mich völlig', 'clue'],
              ['Wie wäre deshalb folgender Kompromiss', 'clue'],
              ['eine eigene gemeinnützige Kategorie für digitale Jugendarbeit mit einem separaten Fördertopf', 'answer'],
              ['ohne Gewaltspiele, ohne Energydrink-Sponsoren und mit verpflichtendem körperlichem Ausgleich', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Diesem Mittelweg kann ich sofort zustimmen! So bleibt der klassische Sportbegriff samt seiner Finanzierung sauber geschützt, und trotzdem bekommen engagierte Jugendvereine klare Unterstützung für verantwortungsvolle Medien- und Bewegungsarbeit. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Diesem Mittelweg kann ich sofort zustimmen', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top Goethe B2 Interaction marks come from directly echoing your partner’s objection (“Da sprichst du einen absolut berechtigten Punkt an …”, “Das Argument … überzeugt mich völlig”) before pivoting into a nuanced, realistic compromise.',
          ne: 'साथीको आपत्तिलाई सिधै सम्बोधन गरेर (“Da sprichst du einen absolut berechtigten Punkt an …”, “Das Argument … überzeugt mich völlig”) सन्तुलित र व्यावहारिक सम्झौता निकाले B2 Interaction मा उत्कृष्ट अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'During the 15-minute prep, list 2 solid reasons for your stance, 2 partner counter-arguments, and 1 workable middle ground.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोड्नुहोस्' },
            en: 'Keep turns to 30–40 seconds, validate your partner’s point briefly first, and then add your counter-argument.',
            ne: 'एक पालो ३०–४० सेकेन्ड बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क थप्नुहोस्।',
          },
          {
            label: { en: '3. Land a compromise', ne: '३. साझा सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, propose a concrete compromise (“Wie wäre deshalb folgender Kompromiss …”) and close together.',
            ne: 'चौथो मिनेटतिर “Wie wäre deshalb folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_18
