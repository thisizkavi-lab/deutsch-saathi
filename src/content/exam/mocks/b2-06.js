// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 06
// Theme: Wohnungsmarkt & Zusammenleben (Mietpreisbremse, Wohnen für Hilfe, Tiny Houses, Leerstand in Innenstädten, Genossenschafts-Hausordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_06 = {
  id: 'b2-06',
  level: 'b2',
  title: 'Übungssatz 06 · Wohnungsmarkt & Zusammenleben',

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
            prompt: 'Das städtische Wohnungsamt berät montags ohne vorherigen Termin.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Welches Dokument müssen Antragstellende zur Beratung unbedingt mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Einen Grundriss der gewünschten Wohnung.' },
              { key: 'b', label: 'b', text: 'Eine Empfehlung des bisherigen Vermieters.' },
              { key: 'c', label: 'c', text: 'Die aktuellen Einkommensnachweise der letzten zwölf Monate.' },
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
                speaker: 'Moritz',
                gender: 'male',
                de: 'Na, Lakshmi, wie lief deine Wohnungsbesichtigung gestern in der Altstadt? Du klangst am Telefon so begeistert von dem hellen Zimmer mit Balkon.',
                marks: [
                  ['so begeistert von dem hellen Zimmer mit Balkon', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Die Lage und die Mitbewohner waren tatsächlich super, Moritz. Allerdings habe ich heute Morgen trotzdem direkt abgesagt. Der ausziehende Mieter wollte plötzlich achtzehnhundert Euro Abschlag für einen wackeligen Kleiderschrank und ein völlig durchgesessenes Sofa verlangen – sonst hätte er mich gar nicht erst dem Vermieter vorgeschlagen.',
                marks: [
                  ['Die Lage und die Mitbewohner waren tatsächlich super', 'trap'],
                  ['Allerdings habe ich heute Morgen trotzdem direkt abgesagt', 'answer'],
                  ['achtzehnhundert Euro Abschlag für einen wackeligen Kleiderschrank', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Das ist ja völlig überzogen! Hast du denn noch andere Eisen im Feuer, vielleicht diese möblierte Einzimmerwohnung am Hauptbahnhof oder das private Studierendenheim?',
                marks: [
                  ['möblierte Einzimmerwohnung am Hauptbahnhof', 'trap'],
                  ['das private Studierendenheim', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Die Wohnung am Bahnhof wäre ohnehin nur auf drei Monate befristet gewesen, und das private Heim sprengt mit siebenhundertfünfzig Euro warm mein Budget völlig. Zum Glück habe ich morgen noch ein Gespräch für ein Zimmer in einer ruhigen Dreier-WG am Stadtrand, direkt an der S-Bahn-Linie zur Uni – das klingt fair und langfristig.',
                marks: [
                  ['nur auf drei Monate befristet gewesen', 'trap'],
                  ['sprengt mit siebenhundertfünfzig Euro warm mein Budget völlig', 'trap'],
                  ['ein Zimmer in einer ruhigen Dreier-WG am Stadtrand, direkt an der S-Bahn-Linie zur Uni', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Lakshmi hat das angebotene WG-Zimmer in der Altstadt angenommen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Lob-dann-Absage-Falle',
                  en: 'Praise-then-rejection trap',
                  ne: 'सुरुमा तारिफ गरेर पछि अस्वीकार गर्ने जाल',
                },
                evidence: 'Allerdings habe ich heute Morgen trotzdem direkt abgesagt.',
                explain: {
                  en: 'Although Lakshmi liked the location and flatmates, she turned the room down because the outgoing tenant demanded €1,800 for worn-out furniture.',
                  ne: 'ठाउँ र रुममेट मन परे पनि पुराना फर्निचरका लागि १,८०० युरो मागिएकाले लक्ष्मीले त्यो कोठा सिधै अस्वीकार गरिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welches Wohnangebot kommt für Lakshmi stattdessen ernsthaft infrage?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine möblierte Einzimmerwohnung direkt am Hauptbahnhof.' },
                  { key: 'b', label: 'b', text: 'Ein WG-Zimmer am Stadtrand mit direkter S-Bahn-Anbindung.' },
                  { key: 'c', label: 'c', text: 'Ein Platz in einem privaten Studierendenwohnheim.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Alternativen-Falle',
                  en: 'Ruled-out options trap',
                  ne: 'हटाइएका विकल्पको जाल',
                },
                evidence: 'Zum Glück habe ich morgen noch ein Gespräch für ein Zimmer in einer ruhigen Dreier-WG am Stadtrand, direkt an der S-Bahn-Linie zur Uni',
                explain: {
                  en: 'She rules out the station flat (only a 3-month lease) and the private dorm (€750 is over budget). Her real option is the three-person WG on the outskirts by the S-Bahn.',
                  ne: 'स्टेशनको फ्ल्याट तीन महिनाका लागि मात्र थियो र निजी होस्टल ७५० युरो भएकाले महँगो पर्‍यो। सहर छेउको S-Bahn नजिकको तीन-जनाको WG उनको वास्तविक विकल्प हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Weber',
                gender: 'male',
                de: 'Guten Tag, Frau Özdemir. Ich habe vor zwei Monaten eine Zweizimmerwohnung gemietet und erst jetzt im Mietspiegel gesehen, dass meine Kaltmiete fast dreißig Prozent über dem Ortsüblichen liegt. Greift da eigentlich die Mietpreisbremse, oder gibt es Ausnahmen?',
                marks: [
                  ['fast dreißig Prozent über dem Ortsüblichen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Özdemir',
                gender: 'female',
                de: 'Das prüfen wir ganz genau, Herr Weber. Ausgenommen von der Mietpreisbremse sind tatsächlich Neubauten, die erst nach Oktober zweitausendvierzehn zum ersten Mal genutzt wurden, sowie umfassend sanierte Häuser. Da Ihr Gebäude laut Vertrag von neunzehnhundertzweiundsiebzig stammt und vor Ihrem Einzug lediglich neu gestrichen wurde, gilt die Grenze bei Ihnen sehr wohl.',
                marks: [
                  ['Ausgenommen von der Mietpreisbremse sind tatsächlich Neubauten, die erst nach Oktober zweitausendvierzehn zum ersten Mal genutzt wurden', 'answer'],
                  ['gilt die Grenze bei Ihnen sehr wohl', 'clue'],
                ],
              },
              {
                speaker: 'Herr Weber',
                gender: 'male',
                de: 'Das beruhigt mich! Soll ich dann ab dem nächsten Ersten einfach selbstständig weniger überweisen, oder müssen wir direkt vor Gericht ziehen?',
                marks: [
                  ['selbstständig weniger überweisen', 'trap'],
                  ['direkt vor Gericht ziehen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Özdemir',
                gender: 'female',
                de: 'Bitte kürzen Sie die Miete auf keinen Fall eigenmächtig – ein Zahlungsrückstand kann schnell eine Kündigung nach sich ziehen. Und eine Klage beim Amtsgericht ist erst der allerletzte Schritt. Als Erstes schicken wir Ihrem Vermieter gemeinsam eine formelle schriftliche Rüge mit unserer genauen Berechnung nach dem Mietspiegel und setzen eine Frist von vierzehn Tagen.',
                marks: [
                  ['Bitte kürzen Sie die Miete auf keinen Fall eigenmächtig', 'trap'],
                  ['eine Klage beim Amtsgericht ist erst der allerletzte Schritt', 'trap'],
                  ['Als Erstes schicken wir Ihrem Vermieter gemeinsam eine formelle schriftliche Rüge mit unserer genauen Berechnung nach dem Mietspiegel', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Neubauten, die nach Oktober 2014 erstmals genutzt wurden, fallen nicht unter die Mietpreisbremse.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ausnahme-Regel-Genauigkeit',
                  en: 'Statutory-exception check',
                  ne: 'अपवाद नियमको सटीक जाँच',
                },
                evidence: 'Ausgenommen von der Mietpreisbremse sind tatsächlich Neubauten, die erst nach Oktober zweitausendvierzehn zum ersten Mal genutzt wurden',
                explain: {
                  en: 'Frau Özdemir states explicitly that newly built properties first used after October 2014 are exempt from the rent brake.',
                  ne: 'Frau Özdemir ले अक्टोबर २०१४ पछि पहिलोपटक प्रयोगमा आएका नयाँ भवनमा भाडा सीमा नियम (Mietpreisbremse) लागू नहुने स्पष्ट बताउँछिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welchen ersten Schritt rät die Beraterin Herrn Weber?',
                options: [
                  { key: 'a', label: 'a', text: 'Die monatliche Überweisung ab sofort eigenständig zu reduzieren.' },
                  { key: 'b', label: 'b', text: 'Umgehend eine Klage beim zuständigen Amtsgericht einzureichen.' },
                  { key: 'c', label: 'c', text: 'Dem Vermieter zunächst eine schriftliche Rüge mit Mietspiegel-Berechnung zu senden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Warnung-vs.-Empfehlung-Falle',
                  en: 'Warning vs. first-step trap',
                  ne: 'चेतावनी र पहिलो सुझाव छुट्याउने जाल',
                },
                evidence: 'Als Erstes schicken wir Ihrem Vermieter gemeinsam eine formelle schriftliche Rüge mit unserer genauen Berechnung nach dem Mietspiegel',
                explain: {
                  en: 'She warns against cutting payments on his own and says a court suit is the last resort. First, they will send a formal written complaint with the rent-index calculation.',
                  ne: 'आफैँ भाडा घटाए घरबेटीले निकाल्न सक्ने र अदालत अन्तिम विकल्प हुने भन्दै उनले सुरुमा लिखित आपत्ति र भाडाको हिसाब पठाउन सुझाउँछिन्।',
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
                de: 'In vielen Universitätsstädten finden Studierende kaum ein bezahlbares Zimmer, während gleichzeitig tausende ältere Menschen allein in großen Häusern wohnen. Das Projekt „Wohnen für Hilfe“ bringt beide Gruppen zusammen. Unser Reporter Tobias Brandt hat die Koordinationsstelle in Münster besucht.',
                marks: [
                  ['Das Projekt „Wohnen für Hilfe“ bringt beide Gruppen zusammen', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Das Prinzip klingt verblüffend schlicht, wird aber oft falsch verstanden: Komplett umsonst wohnen die jungen Leute hier nicht, denn anteilige Nebenkosten für Wasser, Strom und Heizung zahlen sie regulär mit. Für die eigentliche Kaltmiete gilt dagegen eine klare Faustregel – pro Quadratmeter Wohnfläche leistet man genau eine Stunde Alltagshilfe im Monat, bei einem fünfzehn Quadratmeter großen Zimmer also fünfzehn Stunden im gesamten Monat.',
                marks: [
                  ['anteilige Nebenkosten für Wasser, Strom und Heizung zahlen sie regulär mit', 'answer'],
                  ['pro Quadratmeter Wohnfläche leistet man genau eine Stunde Alltagshilfe im Monat', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Entscheidend für den Erfolg ist laut Projektleitung gar nicht, dass Gastgeber und Studierende denselben Beruf teilen oder sich für fünf Jahre festlegen – es gibt sogar eine faire Probezeit. Worauf das Team beim Vermitteln allerdings eisern achtet, ist ein klarer Vertrag über konkrete Aufgaben wie Einkaufen, Kochen oder Gartenarbeit, während professionelle medizinische Pflege ausdrücklich ausgeschlossen bleibt.',
                marks: [
                  ['denselben Beruf teilen oder sich für fünf Jahre festlegen', 'trap'],
                  ['ein klarer Vertrag über konkrete Aufgaben wie Einkaufen, Kochen oder Gartenarbeit, während professionelle medizinische Pflege ausdrücklich ausgeschlossen bleibt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Bei dem Projekt müssen Studierende keinerlei Nebenkosten zahlen und helfen zwanzig Stunden pro Woche.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zahlen- & Zeitraum-Falle',
                  en: 'Cost & timeframe distortion trap',
                  ne: 'खर्च र समय अवधि बङ्ग्याउने जाल',
                },
                evidence: 'anteilige Nebenkosten für Wasser, Strom und Heizung zahlen sie regulär mit ... pro Quadratmeter Wohnfläche leistet man genau eine Stunde Alltagshilfe im Monat',
                explain: {
                  en: 'Both halves are wrong: students do pay their share of utilities, and they help one hour per square meter per month (not 20 hours per week).',
                  ne: 'दुवै कुरा गलत छन्: विद्यार्थीले पानी, बिजुली र हिटरको साझा खर्च तिर्छन्, र हप्तामा २० घण्टा होइन, महिनामा प्रति वर्गमिटर एक घण्टा मात्र सघाउँछन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Worauf legt die Vermittlungsstelle beim Zusammenführen der Paare besonderen Wert?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf vertraglich geregelte Alltagshilfen unter Ausschluss von Pflegearbeiten.' },
                  { key: 'b', label: 'b', text: 'Auf einen identischen beruflichen Hintergrund beider Generationen.' },
                  { key: 'c', label: 'c', text: 'Auf eine verbindliche Vertragslaufzeit von mindestens fünf Jahren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte-Kriterien-Falle',
                  en: 'Dismissed-criteria trap',
                  ne: 'अस्वीकार गरिएका मापदण्डको जाल',
                },
                evidence: 'Worauf das Team beim Vermitteln allerdings eisern achtet, ist ein klarer Vertrag über konkrete Aufgaben wie Einkaufen, Kochen oder Gartenarbeit, während professionelle medizinische Pflege ausdrücklich ausgeschlossen bleibt.',
                explain: {
                  en: 'Shared careers and 5-year commitments are explicitly ruled out. What the agency strictly insists on is a clear contract of everyday tasks that excludes medical nursing care.',
                  ne: 'उस्तै पेशा वा पाँच वर्षे बाध्यता चाहिँदैन। संस्थाले किनमेल वा बगैँचा जस्ता काम स्पष्ट करारमा लेख्ने र स्वास्थ्य हेरचाह (Pflege) हटाउने कुरामा कडाइ गर्छ।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Frau Kästner',
                gender: 'female',
                de: 'Hallo Herr Yalçın, gehen Sie am Donnerstagabend auch zur Hausversammlung? Ich wollte das Thema Pakete und Hausflur ansprechen, bevor es wieder Ärger gibt.',
                marks: [
                  ['zur Hausversammlung', 'clue'],
                ],
              },
              {
                speaker: 'Herr Yalçın',
                gender: 'male',
                de: 'Unbedingt, Frau Kästner! Wobei ich ehrlich sagen muss: Dass wir gegenseitig Pakete annehmen oder die Kinder nachmittags im Hof spielen, stört mich überhaupt nicht – im Gegenteil, das gehört zu einer lebendigen Nachbarschaft. Wirklich besorgniserregend finde ich dagegen die vielen abgestellten Fahrräder direkt im engen Treppenhaus. Im Brandfall blockieren die den gesamten Fluchtweg.',
                marks: [
                  ['gegenseitig Pakete annehmen oder die Kinder nachmittags im Hof spielen, stört mich überhaupt nicht', 'trap'],
                  ['Wirklich besorgniserregend finde ich dagegen die vielen abgestellten Fahrräder direkt im engen Treppenhaus. Im Brandfall blockieren die den gesamten Fluchtweg', 'answer'],
                ],
              },
              {
                speaker: 'Frau Kästner',
                gender: 'female',
                de: 'Genau das meine ich! Ein allgemeines Fahrradverbot im Haus fände ich natürlich absurd, und Geld für angenommene Pakete will erst recht niemand verlangen. Ich habe deshalb schon eine kleine Skizze vorbereitet: Wenn wir die beiden seit Jahren ungenutzten alten Müllboxen im Innenhof abbauen lassen, passen dort zwölf überdachte Fahrradständer hin – dann hat jeder einen sicheren Platz draußen.',
                marks: [
                  ['Ein allgemeines Fahrradverbot im Haus fände ich natürlich absurd', 'trap'],
                  ['Geld für angenommene Pakete will erst recht niemand verlangen', 'trap'],
                  ['die beiden seit Jahren ungenutzten alten Müllboxen im Innenhof abbauen lassen, passen dort zwölf überdachte Fahrradständer hin', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Herr Yalçın hält die im Treppenhaus abgestellten Fahrräder für ein Sicherheitsrisiko.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kontrast-Fokus („stört mich nicht … dagegen“)',
                  en: 'Contrast-focus check',
                  ne: 'विपरीत बुँदामा ध्यान दिने जाँच',
                },
                evidence: 'Wirklich besorgniserregend finde ich dagegen die vielen abgestellten Fahrräder direkt im engen Treppenhaus. Im Brandfall blockieren die den gesamten Fluchtweg.',
                explain: {
                  en: 'He does not mind parcels or kids in the courtyard, but clearly flags hallway bikes as worrying because they block the fire escape route.',
                  ne: 'पार्सल बुझ्ने वा बच्चा खेल्ने कुराले उनलाई समस्या छैन, तर भर्‍याङमा राखेका साइकलले आगलागीमा भाग्ने बाटो छेक्ने हुँदा सुरक्षा जोखिम ठान्छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Welche Lösung will Frau Kästner bei der Hausversammlung vorschlagen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein generelles Verbot von Fahrrädern auf dem gesamten Grundstück.' },
                  { key: 'b', label: 'b', text: 'Eine kleine Gebühr für Nachbarn, die häufig Pakete entgegennehmen.' },
                  { key: 'c', label: 'c', text: 'Überdachte Fahrradständer im Innenhof anstelle alter Müllboxen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-ideas trap',
                  ne: 'अस्वीकार गरिएका उपायको जाल',
                },
                evidence: 'Wenn wir die beiden seit Jahren ungenutzten alten Müllboxen im Innenhof abbauen lassen, passen dort zwölf überdachte Fahrradständer hin',
                explain: {
                  en: 'She calls a bike ban absurd and rules out parcel fees; her real proposal is replacing unused old bin enclosures in the courtyard with twelve covered bike racks.',
                  ne: 'साइकल निषेध र पार्सल शुल्क दुवै गलत भनी हटाएर उनले आँगनका पुराना फोहोर बाकस हटाई छानो भएको साइकल स्ट्यान्ड बनाउने प्रस्ताव राख्छिन्।',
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
                de: 'Zum Abschluss noch ein Tipp für alle Wohnungssuchenden in der Region: Am kommenden Samstag laden sechs regionale Wohnungsbaugenossenschaften zum gemeinsamen Informationstag in die Stadthalle ein. Vorstandsmitglied Sabine Lindner erklärt, was hinter dem Modell steckt.',
                marks: [
                  ['sechs regionale Wohnungsbaugenossenschaften zum gemeinsamen Informationstag', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Viele Interessierte zögern noch, weil sie glauben, man müsse bei einer Genossenschaft erst ein teures Grundstück oder eine eigene Eigentumswohnung kaufen. Das ist ein Irrtum: Stattdessen zeichnet man beim Beitritt überschaubare Genossenschaftsanteile, erhält ein lebenslanges Wohnrecht zu fairen Mieten und bekommt diese Anteile bei einem späteren Auszug selbstverständlich wieder ausgezahlt.',
                marks: [
                  ['man müsse bei einer Genossenschaft erst ein teures Grundstück oder eine eigene Eigentumswohnung kaufen. Das ist ein Irrtum', 'answer'],
                  ['zeichnet man beim Beitritt überschaubare Genossenschaftsanteile', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Natürlich können wir am Samstag leider keine bezugsfertigen Mietverträge direkt am Stand unterschreiben, und kostenlose Umzugswagen gehören auch nicht zu unserem Angebot. Neben den kurzen Einführungsvorträgen bieten wir am Nachmittag aber geführte Besichtigungen von drei frisch modernisierten Musterwohnungen sowie offene Gesprächsrunden mit aktuellen Bewohnerinnen und Bewohnern an.',
                marks: [
                  ['keine bezugsfertigen Mietverträge direkt am Stand unterschreiben', 'trap'],
                  ['kostenlose Umzugswagen gehören auch nicht zu unserem Angebot', 'trap'],
                  ['geführte Besichtigungen von drei frisch modernisierten Musterwohnungen sowie offene Gesprächsrunden mit aktuellen Bewohnerinnen und Bewohnern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Um Mitglied einer Wohnungsbaugenossenschaft zu werden, muss man zunächst ein Grundstück kaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Irrtum-Richtigstellung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम चिर्ने जाल',
                },
                evidence: 'man müsse bei einer Genossenschaft erst ein teures Grundstück oder eine eigene Eigentumswohnung kaufen. Das ist ein Irrtum',
                explain: {
                  en: 'Frau Lindner calls buying land or a flat a misconception (“Irrtum”); members simply buy refundable cooperative shares.',
                  ne: 'जग्गा वा फ्ल्याट किन्नुपर्छ भन्नु भ्रम (“Irrtum”) मात्र हो; सदस्य बन्न फिर्ता हुने सहकारी सेयर राखे पुग्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was erwartet Besucherinnen und Besucher am Samstagnachmittag zusätzlich zu den Vorträgen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die sofortige Unterzeichnung fertiger Mietverträge vor Ort.' },
                  { key: 'b', label: 'b', text: 'Besichtigungen von Musterwohnungen und Gespräche mit Bewohnerinnen.' },
                  { key: 'c', label: 'c', text: 'Die kostenlose Ausleihe von Transportern für den Umzug.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Extras-Falle',
                  en: 'Negated-perks trap',
                  ne: 'नपाइने सुविधाको जाल',
                },
                evidence: 'bieten wir am Nachmittag aber geführte Besichtigungen von drei frisch modernisierten Musterwohnungen sowie offene Gesprächsrunden mit aktuellen Bewohnerinnen und Bewohnern an.',
                explain: {
                  en: 'She explicitly rules out on-the-spot lease signings and free moving vans, offering guided tours of model apartments and open Q&A sessions with current residents.',
                  ne: 'त्यहीँ करारपत्रमा हस्ताक्षर र नि:शुल्क सामान सार्ने गाडी नदिइने स्पष्ट पार्दै उनले नमुना फ्ल्याट अवलोकन र त्यहाँ बस्नेहरूसँग खुला कुराकानी हुने बताउँछिन्।',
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
          'Sie hören im Radio ein Interview mit der Stadtplanerin Frau Doktor Katharina Reimann über den Umbau leerstehender Büros und Kaufhäuser in Wohnungen. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viele leerstehende Büro- und Geschäftsgebäude hat das Institut von Frau Doktor Reimann untersucht?',
          options: [
            { key: 'a', label: 'a', text: 'Über vierzig Gebäude in zwölf deutschen Städten.' },
            { key: 'b', label: 'b', text: 'Genau zehn Kaufhäuser in einer Großstadt.' },
            { key: 'c', label: 'c', text: 'Mehr als zweihundert Neubauten auf dem Land.' },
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
                de: 'Willkommen bei „Stadt im Wandel“. Heute begrüße ich die Stadtplanerin Frau Doktor Katharina Reimann. Ihr Institut hat gerade über vierzig leerstehende Büro- und Geschäftsgebäude in zwölf deutschen Städten untersucht. Warum stehen denn mitten in beliebten Innenstädten plötzlich ganze Etagen leer – liegt das vor allem an schlechten Verkehrsanbindungen?',
                marks: [
                  ['über vierzig leerstehende Büro- und Geschäftsgebäude in zwölf deutschen Städten', 'clue'],
                  ['schlechten Verkehrsanbindungen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Doktor Reimann',
                gender: 'female',
                de: 'Am Nahverkehr scheitert es überhaupt nicht, die Lagen sind meist erstklassig angebunden, und auch überhöhte Gewerbemieten erklären das Phänomen allein nicht. Ausschlaggebend ist das Zusammentreffen zweier tiefgreifender Umbrüche: Zum einen hat der Online-Handel klassische Großkaufhäuser dauerhaft geschwächt, zum anderen brauchen viele Unternehmen seit der Verbreitung fester Homeoffice-Tage schlicht dreißig bis vierzig Prozent weniger Bürofläche.',
                marks: [
                  ['Am Nahverkehr scheitert es überhaupt nicht', 'trap'],
                  ['überhöhte Gewerbemieten erklären das Phänomen allein nicht', 'trap'],
                  ['hat der Online-Handel klassische Großkaufhäuser dauerhaft geschwächt, zum anderen brauchen viele Unternehmen seit der Verbreitung fester Homeoffice-Tage schlicht dreißig bis vierzig Prozent weniger Bürofläche', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Da liegt der Gedanke nahe, aus leeren Kaufhäusern einfach Wohnungen zu machen. Warum ist das in der Baupraxis so anspruchsvoll – fehlen dort meist Aufzüge oder moderne Heizungsrohre?',
                marks: [
                  ['fehlen dort meist Aufzüge oder moderne Heizungsrohre', 'trap'],
                ],
              },
              {
                speaker: 'Frau Doktor Reimann',
                gender: 'female',
                de: 'Technik wie Aufzüge oder Heizstränge lässt sich verhältnismäßig gut nachrüsten. Die weitaus größte bauliche Hürde bei alten Kaufhäusern ist ihre enorme Gebäudetiefe: Während die Fassade zwar große Schaufenster hat, liegen im Inneren riesige Flächen völlig ohne natürliches Tageslicht und ohne direkte Lüftungsmöglichkeit. Dort kann man nicht einfach klassische Schlafzimmer hineinzeichnen.',
                marks: [
                  ['Technik wie Aufzüge oder Heizstränge lässt sich verhältnismäßig gut nachrüsten', 'trap'],
                  ['Die weitaus größte bauliche Hürde bei alten Kaufhäusern ist ihre enorme Gebäudetiefe', 'clue'],
                  ['liegen im Inneren riesige Flächen völlig ohne natürliches Tageslicht und ohne direkte Lüftungsmöglichkeit', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Ihrem Bericht loben Sie ein Pilotprojekt in Bremen, das genau dieses Problem elegant gelöst hat. Wie sind die Architektinnen dort vorgegangen?',
                marks: [
                  ['ein Pilotprojekt in Bremen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Doktor Reimann',
                gender: 'female',
                de: 'Das Team hat sich etwas Mutiges getraut: Statt künstliche Lichtschächte aus Glasbausteinen zu installieren, wurde ein großer Teil der Betondecken in der Gebäudemitte herausgeschnitten, sodass ein begrünter, sonniger Innenhof mitten im alten Kaufhaus entstand. Sämtliche Wohnräume öffnen sich nun nach außen oder zu diesem Lichthof, während in den dunkleren Kernzonen Abstellräume, Fahrradräume und Waschküchen untergebracht wurden.',
                marks: [
                  ['Statt künstliche Lichtschächte aus Glasbausteinen zu installieren', 'trap'],
                  ['wurde ein großer Teil der Betondecken in der Gebäudemitte herausgeschnitten, sodass ein begrünter, sonniger Innenhof mitten im alten Kaufhaus entstand', 'answer'],
                  ['in den dunkleren Kernzonen Abstellräume, Fahrradräume und Waschküchen untergebracht wurden', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Kritiker fragen bei so aufwendigen Eingriffen sofort: Wäre ein kompletter Abriss mit anschließendem Neubau nicht schneller und unkomplizierter?',
                marks: [
                  ['ein kompletter Abriss mit anschließendem Neubau', 'trap'],
                ],
              },
              {
                speaker: 'Frau Doktor Reimann',
                gender: 'female',
                de: 'Auf dem Papier mag ein Neubau manchmal bequemer wirken, aber ökologisch ist ein Abriss fast immer eine Katastrophe. In Stahlbeton und Mauerwerk eines fünfzig Jahre alten Hauses steckt gewaltig viel sogenannte graue Energie, die bei der Herstellung schon verbraucht wurde. Wenn wir intakte Rohbauten abreißen, vernichten wir diese Klimabilanz und produzieren tausende Tonnen Bauschutt, obwohl die Tragstruktur problemlos weitere achtzig Jahre hält.',
                marks: [
                  ['In Stahlbeton und Mauerwerk eines fünfzig Jahre alten Hauses steckt gewaltig viel sogenannte graue Energie', 'answer'],
                  ['vernichten wir diese Klimabilanz und produzieren tausende Tonnen Bauschutt', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn die Vorteile so offensichtlich sind, warum entstehen deutschlandweit erst so wenige Umbauprojekte? Liegt es am fehlenden Interesse potenzieller Mieterinnen oder an zu wenigen Architekturbüros?',
                marks: [
                  ['am fehlenden Interesse potenzieller Mieterinnen oder an zu wenigen Architekturbüros', 'trap'],
                ],
              },
              {
                speaker: 'Frau Doktor Reimann',
                gender: 'female',
                de: 'An Nachfrage mangelt es wahrlich nicht – auf jede fertige Innenstadtwohnung kommen hunderte Bewerbungen, und erfahrene Planerinnen gibt es ebenfalls genug. Was private wie kommunale Bauherren am stärksten ausbremst, sind langwierige Genehmigungsverfahren und starre Vorschriften für Nutzungsänderungen, die noch immer fast ausschließlich auf den Neubau auf der grünen Wiese zugeschnitten sind.',
                marks: [
                  ['auf jede fertige Innenstadtwohnung kommen hunderte Bewerbungen', 'trap'],
                  ['erfahrene Planerinnen gibt es ebenfalls genug', 'trap'],
                  ['langwierige Genehmigungsverfahren und starre Vorschriften für Nutzungsänderungen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ein Blick in die Zukunft zum Schluss: Wie verändert sich eine Innenstadt, wenn wieder hunderte Menschen direkt über den Geschäften wohnen?',
                marks: [
                  ['Wie verändert sich eine Innenstadt', 'clue'],
                ],
              },
              {
                speaker: 'Frau Doktor Reimann',
                gender: 'female',
                de: 'Der Gewinn reicht weit über einzelne Wohnungen hinaus. Reine Einkaufsmeilen wirken nach Geschäftsschluss um achtzehn Uhr oft wie ausgestorben und unsicher. Sobald jedoch Familien, Studierende und ältere Menschen dauerhaft ins Zentrum zurückkehren, entsteht wieder echte Alltagskultur: Bäckereien, Kitas, kleine Arztpraxen und abendliche Nachbarschaftstreffpunkte beleben die Straßen rund um die Uhr.',
                marks: [
                  ['Reine Einkaufsmeilen wirken nach Geschäftsschluss um achtzehn Uhr oft wie ausgestorben', 'clue'],
                  ['Bäckereien, Kitas, kleine Arztpraxen und abendliche Nachbarschaftstreffpunkte beleben die Straßen rund um die Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worauf führt Frau Doktor Reimann den starken Leerstand in Innenstädten vor allem zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf unzureichende Verbindungen im öffentlichen Nahverkehr.' },
                  { key: 'b', label: 'b', text: 'Auf das Zusammenspiel aus Online-Handel und verbreitetem Homeoffice.' },
                  { key: 'c', label: 'c', text: 'Auf die alleinige Erhöhung der städtischen Gewerbemieten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Ursachen-Falle',
                  en: 'Dismissed-causes trap',
                  ne: 'अस्वीकार गरिएका कारणको जाल',
                },
                evidence: 'Zum einen hat der Online-Handel klassische Großkaufhäuser dauerhaft geschwächt, zum anderen brauchen viele Unternehmen seit der Verbreitung fester Homeoffice-Tage schlicht dreißig bis vierzig Prozent weniger Bürofläche.',
                explain: {
                  en: 'She rules out transit issues and says high commercial rent alone is not enough. The main driver is online retail weakening department stores combined with home office cutting office-space needs.',
                  ne: 'यातायात समस्या र भाडा मात्र मुख्य कारण नभएको बताउँदै उनले अनलाइन किनमेल र घरबाट काम गर्ने चलनको संयोजनले खाली ठाउँ बढेको बताउँछिन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was bezeichnet die Stadtplanerin als größtes bauliches Problem beim Umbau alter Kaufhäuser?',
                options: [
                  { key: 'a', label: 'a', text: 'Das völlige Fehlen von Aufzugsschächten.' },
                  { key: 'b', label: 'b', text: 'Die Unmöglichkeit, neue Heizungsrohre zu verlegen.' },
                  { key: 'c', label: 'c', text: 'Die großen dunklen Flächen im Gebäudeinneren ohne Tageslicht.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Lösbar-vs.-Schwierig-Falle',
                  en: 'Easy-fix vs. real-hurdle trap',
                  ne: 'सजिलो सुधार र मुख्य अवरोध छुट्याउने जाल',
                },
                evidence: 'Die weitaus größte bauliche Hürde bei alten Kaufhäusern ist ihre enorme Gebäudetiefe ... liegen im Inneren riesige Flächen völlig ohne natürliches Tageslicht und ohne direkte Lüftungsmöglichkeit.',
                explain: {
                  en: 'Elevators and heating pipes can be retrofitted easily; the hardest structural hurdle is building depth leaving huge interior areas without daylight or ventilation.',
                  ne: 'लिफ्ट र हिटर पाइप त पछि जोड्न सकिन्छ, तर पुराना सपिङ मल धेरै भित्रसम्म फैलिएका हुँदा बीच भागमा प्राकृतिक उज्यालो र हावा नपुग्नु सबैभन्दा ठूलो चुनौती हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wie hat das Bremer Pilotprojekt die dunklen Innenbereiche sinnvoll genutzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Es öffnete einen begrünten Innenhof und legte Nebenräume in dunkle Zonen.' },
                  { key: 'b', label: 'b', text: 'Es setzte ausschließlich künstliche Lichtschächte aus Glasbausteinen ein.' },
                  { key: 'c', label: 'c', text: 'Es vermietete die fensterlosen Bereiche günstig als Schlafzimmer.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Statt-Falle (abgelehnte Technik)',
                  en: 'Instead-of method trap',
                  ne: '“Statt” बाट अस्वीकार गरिएको तरिकाको जाल',
                },
                evidence: 'wurde ein großer Teil der Betondecken in der Gebäudemitte herausgeschnitten, sodass ein begrünter, sonniger Innenhof mitten im alten Kaufhaus entstand ... in den dunkleren Kernzonen Abstellräume, Fahrradräume und Waschküchen untergebracht wurden.',
                explain: {
                  en: 'Instead of artificial glass-block shafts, they cut out central concrete floors to create a sunlit green courtyard and placed storage, bike, and laundry rooms in the darker core.',
                  ne: 'कृत्रिम उज्यालोको सट्टा भवनको बीचको ढलान काटेर घाम छिर्ने हरियो आँगन बनाइयो र अँध्यारो भागमा भण्डार, साइकल र लुगा धुने कोठा राखियो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welches Hauptargument führt Frau Doktor Reimann gegen Abriss und Neubau an?',
                options: [
                  { key: 'a', label: 'a', text: 'Alte Betontragwerke halten kaum länger als zwanzig Jahre.' },
                  { key: 'b', label: 'b', text: 'Ein Neubau dauert grundsätzlich länger als jeder Umbau.' },
                  { key: 'c', label: 'c', text: 'Ein Abriss zerstört gespeicherte Energie und erzeugt riesige Abfallmengen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle (Haltbarkeit)',
                  en: 'Opposite-fact trap (lifespan)',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'In Stahlbeton und Mauerwerk eines fünfzig Jahre alten Hauses steckt gewaltig viel sogenannte graue Energie ... vernichten wir diese Klimabilanz und produzieren tausende Tonnen Bauschutt',
                explain: {
                  en: 'She notes the existing shell easily lasts another 80 years (ruling out a); tearing it down wastes vast embodied “grey energy” and generates thousands of tons of rubble.',
                  ne: 'पुरानो संरचना अझै ८० वर्ष टिक्छ; त्यसलाई भत्काउँदा पहिला निर्माणमा खपत भएको ऊर्जा खेर जान्छ र हजारौँ टन निर्माण फोहोर निस्कन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was bremst derzeit die meisten Umbauvorhaben am stärksten aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Die geringe Nachfrage von Mieterinnen nach zentralen Wohnungen.' },
                  { key: 'b', label: 'b', text: 'Langwierige Genehmigungen und starre Vorschriften für Nutzungsänderungen.' },
                  { key: 'c', label: 'c', text: 'Ein akuter Mangel an geeigneten Architekturbüros.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Engpässe-Falle',
                  en: 'Eliminated-bottlenecks trap',
                  ne: 'खण्डन गरिएका अवरोधको जाल',
                },
                evidence: 'Was private wie kommunale Bauherren am stärksten ausbremst, sind langwierige Genehmigungsverfahren und starre Vorschriften für Nutzungsänderungen',
                explain: {
                  en: 'Both tenant demand (hundreds of applicants) and skilled architects are plentiful; slow permit processes and rigid change-of-use regulations are the real brake.',
                  ne: 'फ्ल्याट खोज्ने र दक्ष आर्किटेक्ट दुवै पर्याप्त छन्; मुख्य अवरोध ढिलासुस्तीपूर्ण स्वीकृति प्रक्रिया र कडा नियम हुन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche Wirkung erwartet die Expertin, wenn wieder mehr Menschen in Innenstädten wohnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Alltagsangebote und Nachbarschaftsleben beleben das Zentrum auch abends.' },
                  { key: 'b', label: 'b', text: 'Geschäfte schließen künftig bereits deutlich früher am Nachmittag.' },
                  { key: 'c', label: 'c', text: 'Familien verdrängen sämtliche Arztpraxen und kleinen Bäckereien.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ursache-Wirkung-Verdrehung',
                  en: 'Cause-effect reversal trap',
                  ne: 'कारण र परिणाम उल्ट्याउने जाल',
                },
                evidence: 'Bäckereien, Kitas, kleine Arztpraxen und abendliche Nachbarschaftstreffpunkte beleben die Straßen rund um die Uhr.',
                explain: {
                  en: 'Instead of streets emptying out after 6 p.m., returning residents support bakeries, daycares, local clinics, and evening community life.',
                  ne: 'बेलुका ६ बजेपछि सुनसान हुने सडकहरू फेरि बेकरी, बालकेन्द्र, क्लिनिक र छिमेकी भेटघाटले चौबीसै घण्टा जीवन्त बन्छन्।',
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
          'Sie hören eine Gesprächsrunde mit drei Personen über das Thema „Tiny Houses – eine echte Lösung für die Wohnungsnot?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Scholz (a), der Architekt Markus De Vries (b) oder die Stadtsoziologin Professorin Sabine Albrecht (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussion über das Wohnen in kleinen Holzhäusern?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Scholz)' },
            { key: 'b', label: 'b', text: 'Markus De Vries (Architekt und Tiny-House-Bauer)' },
            { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Albrecht (Stadtsoziologin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Scholz)',
                gender: 'female',
                de: 'Schönen guten Abend zur Diskussionsrunde „Neues Wohnen“. Kleine Holzhäuser auf zwanzig Quadratmetern liegen voll im Trend. Bei mir sitzen der Architekt Markus De Vries, der selbst Tiny Houses entwirft, und die Stadtsoziologin Professorin Sabine Albrecht. Frau Albrecht, können solche Minihäuser die Wohnungsnot in unseren Großstädten tatsächlich lindern?',
                marks: [
                  ['Kleine Holzhäuser auf zwanzig Quadratmetern liegen voll im Trend', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sabine Albrecht',
                gender: 'female',
                de: 'Da muss ich leider sofort Wasser in den Wein gießen, Frau Scholz. So charmant die Bilder im Netz aussehen: Für dicht besiedelte Großstädte sind freistehende Minihäuser schlicht keine Lösung gegen den Wohnungsmangel. Wenn man für jede Einzelperson ein separates Häuschen mit Abstand zum Nachbarn hinstellt, verbraucht man pro Bewohnerin viel zu viel wertvolle Bodenfläche im Vergleich zu mehrgeschossigen Wohnhäusern.',
                marks: [
                  ['Für dicht besiedelte Großstädte sind freistehende Minihäuser schlicht keine Lösung gegen den Wohnungsmangel', 'answer'],
                  ['verbraucht man pro Bewohnerin viel zu viel wertvolle Bodenfläche', 'clue'],
                ],
              },
              {
                speaker: 'Markus De Vries',
                gender: 'male',
                de: 'Moment, man sollte das Thema nicht bloß über statistische Bauflächen bewerten. Ich wohne seit vier Jahren selbst in einem selbst gebauten Holzhaus auf genau zwanzig Quadratmetern, und dieser Schritt hat meinen Alltag enorm befreit: Ich habe mich von unnötigem Ballast getrennt, halbiere jeden Winter meine Heizkosten und muss deutlich weniger Stunden arbeiten, nur um eine riesige Wohnung zu finanzieren.',
                marks: [
                  ['Ich wohne seit vier Jahren selbst in einem selbst gebauten Holzhaus auf genau zwanzig Quadratmetern, und dieser Schritt hat meinen Alltag enorm befreit', 'answer'],
                  ['halbiere jeden Winter meine Heizkosten', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Scholz)',
                gender: 'female',
                de: 'Klingt verlockend, doch ich habe vor unserer Sendung eine aktuelle Umfrage unter Kaufinteressierten gelesen, die ein ganz anderes Hindernis zeigt. Die meisten Projekte scheitern offenbar gar nicht an den Baukosten, sondern am strengen deutschen Baurecht: Wer ein Tiny House als dauerhaften Erstwohnsitz nutzen will, braucht ein erschlossenes Baugrundstück mit regulärer Genehmigung – und genau daran verzweifeln viele Interessierte.',
                marks: [
                  ['Die meisten Projekte scheitern offenbar gar nicht an den Baukosten, sondern am strengen deutschen Baurecht', 'answer'],
                  ['braucht ein erschlossenes Baugrundstück mit regulärer Genehmigung', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sabine Albrecht',
                gender: 'female',
                de: 'Genau das bestätigt meine Kritik am einzelnen Haus auf Rädern. Trotzdem hat die Bewegung einen klugen Kern, den wir ernst nehmen sollten: Wir könnten die genialen Grundrisse für kompaktes Wohnen direkt in normale mehrgeschossige Mehrfamilienhäuser übertragen. Wenn vierzig gut geplante Kleinwohnungen unter einem Dach liegen und sich eine große Gemeinschaftsküche teilen, sparen wir Fläche, Energie und Baukosten zugleich.',
                marks: [
                  ['die genialen Grundrisse für kompaktes Wohnen direkt in normale mehrgeschossige Mehrfamilienhäuser übertragen', 'answer'],
                  ['sparen wir Fläche, Energie und Baukosten zugleich', 'clue'],
                ],
              },
              {
                speaker: 'Markus De Vries',
                gender: 'male',
                de: 'Diesen Ansatz für das Stadtzentrum finde ich sogar richtig stark, Frau Albrecht – dort will ich gar keine einzelnen Minihäuser aufstellen. Die echte Chance für mobile Holzhäuser sehe ich an ganz anderen Orten: etwa als schnelle Zwischennutzung auf vorübergehenden städtischen Brachflächen oder in ländlichen Dörfern, wo ältere Menschen ein barrierefreies kleines Haus im Garten ihrer Kinder beziehen möchten.',
                marks: [
                  ['Diesen Ansatz für das Stadtzentrum finde ich sogar richtig stark', 'trap'],
                  ['Die echte Chance für mobile Holzhäuser sehe ich an ganz anderen Orten: etwa als schnelle Zwischennutzung auf vorübergehenden städtischen Brachflächen oder in ländlichen Dörfern', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Scholz)',
                gender: 'female',
                de: 'Frau Albrecht, wäre so ein kleines Holzhaus im Dorf oder auf einer vorübergehenden Baulücke denn auch aus soziologischer Sicht akzeptabel?',
                marks: [
                  ['auf einer vorübergehenden Baulücke', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sabine Albrecht',
                gender: 'female',
                de: 'Auf temporären Flächen für Studierende oder Auszubildende durchaus, solange die Anschlüsse sauber geplant sind und niemand dauerhaft in einem ungedämmten Wohnwagen frieren muss.',
                marks: [
                  ['Auf temporären Flächen für Studierende oder Auszubildende durchaus', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Scholz)',
                gender: 'female',
                de: 'Einen wichtigen gesellschaftlichen Punkt möchte ich zum Abschluss noch ergänzen: Immer wenn wir über kleinere private Wohnflächen sprechen, dürfen wir den öffentlichen Raum im Viertel nicht vergessen. Wer auf fünfundzwanzig Quadratmetern lebt, braucht bezahlbare Stadtteilcafés, offene Bibliotheken und gemeinsame Nachbarschaftsräume direkt vor der Tür – sonst schlägt Minimalismus schnell in Enge um.',
                marks: [
                  ['Wer auf fünfundzwanzig Quadratmetern lebt, braucht bezahlbare Stadtteilcafés, offene Bibliotheken und gemeinsame Nachbarschaftsräume direkt vor der Tür', 'answer'],
                ],
              },
              {
                speaker: 'Markus De Vries',
                gender: 'male',
                de: 'Das ist ein wunderbares Schlusswort, Frau Scholz – klein wohnen funktioniert erst dann richtig gut, wenn man viel miteinander teilt.',
                marks: [
                  ['klein wohnen funktioniert erst dann richtig gut, wenn man viel miteinander teilt', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer hält freistehende Minihäuser wegen des hohen Flächenverbrauchs für ungeeignet gegen die städtische Wohnungsnot?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Scholz)' },
                  { key: 'b', label: 'b', text: 'Markus De Vries (Architekt und Tiny-House-Bauer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Albrecht (Stadtsoziologin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Themenfrage-vs.-Stellungnahme',
                  en: 'Question-asker vs. stance-holder trap',
                  ne: 'प्रश्न सोध्ने र स्पष्ट धारणा राख्ने छुट्याउने जाल',
                },
                evidence: 'Für dicht besiedelte Großstädte sind freistehende Minihäuser schlicht keine Lösung gegen den Wohnungsmangel. ... verbraucht man pro Bewohnerin viel zu viel wertvolle Bodenfläche',
                explain: {
                  en: 'The host only poses the opening question; urban sociologist Prof. Albrecht immediately rejects detached tiny houses in big cities because they consume too much land per resident.',
                  ne: 'प्रस्तोताले प्रश्न मात्र सोधेकी हुन्; सहरी समाजशास्त्री Prof. Albrecht ले प्रति व्यक्ति धेरै जमिन ओगट्ने भएकाले ठूला सहरका लागि यो समाधान नभएको बताउँछिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer schildert aus eigener Erfahrung, wie ein Leben auf zwanzig Quadratmetern den Alltag erleichtert hat?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Scholz)' },
                  { key: 'b', label: 'b', text: 'Markus De Vries (Architekt und Tiny-House-Bauer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Albrecht (Stadtsoziologin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Eigenerfahrung-Zuordnung',
                  en: 'Personal-experience attribution',
                  ne: 'आफ्नै अनुभव पहिचान',
                },
                evidence: 'Ich wohne seit vier Jahren selbst in einem selbst gebauten Holzhaus auf genau zwanzig Quadratmetern, und dieser Schritt hat meinen Alltag enorm befreit',
                explain: {
                  en: 'Architect Markus De Vries has lived in his own 20-square-meter wooden house for four years and describes cutting heating bills and working fewer hours.',
                  ne: 'आर्किटेक्ट Markus De Vries चार वर्षदेखि आफैँले बनाएको २० वर्गमिटरको काठे घरमा बस्दै आएका छन् र यसले जीवन सहज बनाएको अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer macht darauf aufmerksam, dass viele Tiny-House-Pläne vor allem am strengen Baurecht scheitern?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Scholz)' },
                  { key: 'b', label: 'b', text: 'Markus De Vries (Architekt und Tiny-House-Bauer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Albrecht (Stadtsoziologin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Fakt-Falle',
                  en: 'Unexpected-host data trap',
                  ne: 'प्रस्तोताले दिएको तथ्यमा झुक्किने जाल',
                },
                evidence: 'Die meisten Projekte scheitern offenbar gar nicht an den Baukosten, sondern am strengen deutschen Baurecht: Wer ein Tiny House als dauerhaften Erstwohnsitz nutzen will, braucht ein erschlossenes Baugrundstück mit regulärer Genehmigung',
                explain: {
                  en: 'You might guess the architect, but the host Frau Scholz cites a recent buyer survey showing strict German building codes and permit rules stop most projects.',
                  ne: 'आर्किटेक्टले भने होलान् जस्तो लाग्छ, तर प्रस्तोता Frau Scholz आफैँले सर्वेक्षण उद्धृत गर्दै कडा निर्माण कानुनले धेरै योजना रोकेको बताउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer schlägt vor, platzsparende Raumkonzepte lieber in regulären Mehrfamilienhäusern umzusetzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Scholz)' },
                  { key: 'b', label: 'b', text: 'Markus De Vries (Architekt und Tiny-House-Bauer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Albrecht (Stadtsoziologin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheberin-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'समर्थन गर्ने र मूल प्रस्ताव राख्ने छुट्याउने जाल',
                },
                evidence: 'Wir könnten die genialen Grundrisse für kompaktes Wohnen direkt in normale mehrgeschossige Mehrfamilienhäuser übertragen.',
                explain: {
                  en: 'De Vries applauds the idea afterwards, but Prof. Albrecht originates the proposal of putting clever compact apartments with shared kitchens inside multi-story buildings.',
                  ne: 'De Vries ले पछि तारिफ मात्र गर्छन्; सानो ठाउँको स्मार्ट डिजाइन बहुमञ्जिला अपार्टमेन्टमा लागू गर्ने मूल प्रस्ताव Prof. Albrecht को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer sieht Einsatzmöglichkeiten für mobile Holzhäuser vor allem auf Brachflächen und in Dörfern?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Scholz)' },
                  { key: 'b', label: 'b', text: 'Markus De Vries (Architekt und Tiny-House-Bauer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Albrecht (Stadtsoziologin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kompromiss-Wende-Falle',
                  en: 'Nuanced-niche pivot trap',
                  ne: 'सीमित प्रयोगको सुझाव चिन्ने जाल',
                },
                evidence: 'Die echte Chance für mobile Holzhäuser sehe ich an ganz anderen Orten: etwa als schnelle Zwischennutzung auf vorübergehenden städtischen Brachflächen oder in ländlichen Dörfern',
                explain: {
                  en: 'Markus De Vries agrees city centers are not the right spot and instead highlights temporary urban vacant lots and rural villages for seniors downsizing.',
                  ne: 'सहरको बीचमा होइन, खाली अस्थायी जग्गा र गाउँघरमा यस्ता घर उपयुक्त हुन्छन् भन्ने धारणा Markus De Vries को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer betont, dass kleine Wohnungen gute öffentliche Treffpunkte im Viertel voraussetzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Scholz)' },
                  { key: 'b', label: 'b', text: 'Markus De Vries (Architekt und Tiny-House-Bauer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Albrecht (Stadtsoziologin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schlussbeitrag-Falle',
                  en: 'Late-turn host attribution trap',
                  ne: 'अन्तिमतिरको प्रस्तोताको भनाइ जाल',
                },
                evidence: 'Wer auf fünfundzwanzig Quadratmetern lebt, braucht bezahlbare Stadtteilcafés, offene Bibliotheken und gemeinsame Nachbarschaftsräume direkt vor der Tür',
                explain: {
                  en: 'Near the close of the show, Frau Scholz adds that compact apartments only feel livable when neighborhoods offer affordable cafés, libraries, and shared rooms.',
                  ne: 'कार्यक्रमको अन्त्यतिर प्रस्तोता Frau Scholz ले साना कोठामा बस्दा टोलमा सस्ता क्याफे, पुस्तकालय र साझा भेटघाट कोठा चाहिन्छ भन्ने बुँदा थप्छिन्।',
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
          'Sie hören einen Vortrag des Wohnungsmarktforschers Herrn Doktor Christoph Bergmann über Wohnungsgenossenschaften und bezahlbares Wohnen in Städten. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Herr Doktor Bergmann seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei einer Immobilienmesse für private Hauskäufer.' },
            { key: 'b', label: 'b', text: 'Auf einer Jahreshauptversammlung eines Mietervereins.' },
            { key: 'c', label: 'c', text: 'Auf einer Fachtagung für kommunale Wohnungspolitik.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf dieser Fachtagung für kommunale Wohnungspolitik zu Ihnen sprechen zu dürfen. Gleich zu Beginn lohnt sich ein nüchterner Blick auf die Zahlen, der manche gängige Annahme überrascht: Bundesweit fehlt es nämlich gar nicht pauschal an Quadratmetern – im Gegenteil, die durchschnittliche Wohnfläche pro Kopf ist in den letzten dreißig Jahren sogar deutlich gestiegen. Unser Kernproblem ist vielmehr eine zunehmend ungleiche Verteilung des vorhandenen Wohnraums.',
                marks: [
                  ['Fachtagung für kommunale Wohnungspolitik', 'clue'],
                  ['die durchschnittliche Wohnfläche pro Kopf ist in den letzten dreißig Jahren sogar deutlich gestiegen', 'trap'],
                  ['Unser Kernproblem ist vielmehr eine zunehmend ungleiche Verteilung des vorhandenen Wohnraums', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Besonders deutlich zeigt sich das am sogenannten Verharrungseffekt bei älteren Haushalten. Oft leben alleinstehende Seniorinnen und Senioren nach dem Auszug der Kinder weiterhin auf hundert Quadratmetern – keineswegs aus Bequemlichkeit oder weil sie zu wenig Platz hätten. Der schlichte Grund ist finanziell: Wer heute einen dreißig Jahre alten Mietvertrag für vier Zimmer aufgibt, zahlt für eine neu angemietete Zweizimmerwohnung im selben Viertel oft spürbar mehr als zuvor.',
                marks: [
                  ['keineswegs aus Bequemlichkeit', 'trap'],
                  ['zahlt für eine neu angemietete Zweizimmerwohnung im selben Viertel oft spürbar mehr als zuvor', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Wie können Städte also langfristig bezahlbare Mieten sichern? Ein historisch bewährtes Instrument sind gemeinwohlorientierte Wohnungsbaugenossenschaften. Anders als börsennotierte Immobilienkonzerne müssen Genossenschaften keine maximalen Renditen für anonyme Aktionäre erwirtschaften. Sie kalkulieren nach der sogenannten Kostenmiete – die Einnahmen decken Instandhaltung und Neubau, Wohnungen werden nicht spekulativ weiterverkauft, und Mitglieder genießen ein verlässliches Dauernutzungsrecht.',
                marks: [
                  ['keine maximalen Renditen für anonyme Aktionäre erwirtschaften', 'clue'],
                  ['Sie kalkulieren nach der sogenannten Kostenmiete', 'answer'],
                  ['Wohnungen werden nicht spekulativ weiterverkauft, und Mitglieder genießen ein verlässliches Dauernutzungsrecht', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Ein beeindruckendes Vorbild für soziale Stabilität liefert seit Jahrzehnten die Stadt Wien. Dort liegt der entscheidende Erfolgsfaktor nicht allein in der großen Zahl städtischer Wohnungen, sondern in den bewusst breit gefassten Einkommensgrenzen. Weil auch Fachkräfte, Lehrerinnen und Handwerker mit mittlerem Gehalt anspruchsberechtigt sind, entstehen gemischte Nachbarschaften statt stigmatisierter Viertel, in denen ausschließlich einkommensschwache Haushalte unter sich bleiben.',
                marks: [
                  ['nicht allein in der großen Zahl städtischer Wohnungen', 'trap'],
                  ['in den bewusst breit gefassten Einkommensgrenzen', 'clue'],
                  ['entstehen gemischte Nachbarschaften statt stigmatisierter Viertel', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'In vielen deutschen Großstädten wurde dagegen in den neunziger und frühen zweitausender Jahren ein folgenschwerer politischer Fehler begangen. Um kurzfristig klamme Stadtkassen zu sanieren, verkauften zahlreiche Kommunen zehntausende städtische Sozialwohnungen und wertvolle Grundstücke an private Finanzinvestoren. Heute müssen dieselben Städte genau jene Flächen für ein Vielfaches des damaligen Verkaufspreises mühsam zurückerwerben.',
                marks: [
                  ['Um kurzfristig klamme Stadtkassen zu sanieren, verkauften zahlreiche Kommunen zehntausende städtische Sozialwohnungen und wertvolle Grundstücke an private Finanzinvestoren', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Glücklicherweise setzen immer mehr Rathäuser inzwischen auf ein deutlich klügeres Instrument: das kommunale Erbbaurecht. Dabei verkauft die Stadt ihr Bauland nicht mehr endgültig an den Meistbietenden, sondern vergibt es für sechzig bis neunundneunzig Jahre an Genossenschaften oder gemeinnützige Bauträger. Im Gegenzug verpflichten sich diese vertraglich zu dauerhaft gedämpften Mieten, während das Grundstück dauerhaft im Eigentum der Allgemeinheit verbleibt.',
                marks: [
                  ['verkauft die Stadt ihr Bauland nicht mehr endgültig an den Meistbietenden', 'trap'],
                  ['vergibt es für sechzig bis neunundneunzig Jahre an Genossenschaften oder gemeinnützige Bauträger', 'answer'],
                  ['verpflichten sich diese vertraglich zu dauerhaft gedämpften Mieten, während das Grundstück dauerhaft im Eigentum der Allgemeinheit verbleibt', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Zusätzlich zum Bauen braucht es pragmatische Ideen für den vorhandenen Bestand. Mehrere Städte erproben derzeit kommunale Wohnungstauschbörsen zwischen älteren Paaren in großen Altbauwohnungen und jungen Familien in zu engen Zweizimmerwohnungen. Damit ein solcher Tausch wirklich angenommen wird, garantieren die Wohnungsunternehmen den Seniorinnen den Erhalt ihres alten Quadratmeterpreises und übernehmen sogar die gesamten Umzugskosten.',
                marks: [
                  ['kommunale Wohnungstauschbörsen zwischen älteren Paaren in großen Altbauwohnungen und jungen Familien', 'clue'],
                  ['garantieren die Wohnungsunternehmen den Seniorinnen den Erhalt ihres alten Quadratmeterpreises und übernehmen sogar die gesamten Umzugskosten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Lassen Sie mich auch kurz auf die viel diskutierte Frage eingehen, ob ein einziges Bundesgesetz oder ein bloßer Bauboom das Problem rasch aus der Welt schaffen kann. Die Erfahrung der letzten zwanzig Jahre lehrt leider das Gegenteil: Wer allein auf schnellen Luxusneubau setzt, senkt die Mieten für Durchschnittsverdiener kaum, und ein reines Preisverbot ohne zusätzliche Angebote verlagert den Druck lediglich auf Wartelisten.',
                marks: [
                  ['Wer allein auf schnellen Luxusneubau setzt, senkt die Mieten für Durchschnittsverdiener kaum', 'trap'],
                  ['ein reines Preisverbot ohne zusätzliche Angebote verlagert den Druck lediglich auf Wartelisten', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Christoph Bergmann',
                gender: 'male',
                de: 'Zusammenfassend lässt sich festhalten: Bezahlbares Wohnen gelingt nicht durch eine einzelne schnelle Maßnahme, sondern nur durch ein verlässliches Zusammenspiel aus weitsichtiger städtischer Bodenpolitik, starken Genossenschaften und einer intelligenteren Nutzung des bestehenden Wohnraums. Ich danke Ihnen herzlich für Ihre Aufmerksamkeit.',
                marks: [
                  ['nicht durch eine einzelne schnelle Maßnahme, sondern nur durch ein verlässliches Zusammenspiel aus weitsichtiger städtischer Bodenpolitik, starken Genossenschaften und einer intelligenteren Nutzung des bestehenden Wohnraums', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welche gängige Vorstellung über den Wohnungsmarkt korrigiert Herr Doktor Bergmann zu Beginn?',
                options: [
                  { key: 'a', label: 'a', text: 'Es mangele insgesamt an Wohnfläche; tatsächlich ist vor allem die Verteilung ungleich.' },
                  { key: 'b', label: 'b', text: 'Die durchschnittliche Wohnfläche pro Person sei in dreißig Jahren stark geschrumpft.' },
                  { key: 'c', label: 'c', text: 'In ländlichen Regionen gebe es genauso wenig Wohnraum wie in Großstädten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-der-Zahl-Falle',
                  en: 'Trend-reversal trap',
                  ne: 'तथ्यांकको दिशा उल्ट्याउने जाल',
                },
                evidence: 'die durchschnittliche Wohnfläche pro Kopf ist in den letzten dreißig Jahren sogar deutlich gestiegen. Unser Kernproblem ist vielmehr eine zunehmend ungleiche Verteilung des vorhandenen Wohnraums.',
                explain: {
                  en: 'Average space per person actually grew over 30 years (ruling out b); the core issue is unequal distribution of existing housing.',
                  ne: 'प्रतिव्यक्ति औसत क्षेत्रफल त ३० वर्षमा झन् बढेको छ; मुख्य समस्या उपलब्ध घर-कोठाको असमान वितरण हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum bleiben viele ältere Menschen laut Vortrag in eigentlich zu großen Wohnungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil ihnen die körperliche Kraft zum Suchen fehlt und sie bequem bleiben wollen.' },
                  { key: 'b', label: 'b', text: 'Weil ihre Kinder regelmäßig für längere Zeiträume zurückziehen.' },
                  { key: 'c', label: 'c', text: 'Weil eine kleinere neue Wohnung oft teurer wäre als der alte Mietvertrag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Ursache-Falle („keineswegs aus Bequemlichkeit“)',
                  en: 'Negated-motive trap',
                  ne: 'नकारिएको कारणको जाल',
                },
                evidence: 'Wer heute einen dreißig Jahre alten Mietvertrag für vier Zimmer aufgibt, zahlt für eine neu angemietete Zweizimmerwohnung im selben Viertel oft spürbar mehr als zuvor.',
                explain: {
                  en: 'He explicitly rules out laziness (“keineswegs aus Bequemlichkeit”); giving up a 30-year lease for a new two-room flat often costs more per month.',
                  ne: 'उनी अल्छीपनलाई सिधै नकार्छन्; ३० वर्ष पुरानो ४-कोठे करार छाडेर त्यही टोलमा सानो २-कोठे फ्ल्याट लिँदा भाडा झन् महँगो पर्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was kennzeichnet Wohnungsbaugenossenschaften im Unterschied zu großen Immobilienkonzernen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verkaufen ihre Wohnungen nach zehn Jahren gewinnbringend weiter.' },
                  { key: 'b', label: 'b', text: 'Sie arbeiten nach dem Prinzip der Kostenmiete und bieten sicheres Dauernutzungsrecht.' },
                  { key: 'c', label: 'c', text: 'Sie verlangen von neuen Mitgliedern keinerlei eigene Beteiligung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gegensatz-Vertauschung',
                  en: 'Contrast-inversion trap',
                  ne: 'विपरीत गुण साटफेर गर्ने जाल',
                },
                evidence: 'Sie kalkulieren nach der sogenannten Kostenmiete – die Einnahmen decken Instandhaltung und Neubau, Wohnungen werden nicht spekulativ weiterverkauft, und Mitglieder genießen ein verlässliches Dauernutzungsrecht.',
                explain: {
                  en: 'Cooperatives do not chase shareholder profits or flip flats; they charge cost-covering rents and guarantee lasting tenure.',
                  ne: 'सहकारीले नाफाका लागि घर बेच्दैनन्, लागत मात्र धान्ने भाडा (Kostenmiete) लिन्छन् र सदस्यलाई दीर्घकालीन बसाइ अधिकार दिन्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Worin sieht der Referent die besondere Stärke des Wiener Wohnungsmodells?',
                options: [
                  { key: 'a', label: 'a', text: 'Breite Einkommensgrenzen ermöglichen sozial gemischte Viertel ohne Stigmatisierung.' },
                  { key: 'b', label: 'b', text: 'Städtische Wohnungen werden ausschließlich an sehr arme Haushalte vergeben.' },
                  { key: 'c', label: 'c', text: 'Private Vermieter wurden in der gesamten Stadt gesetzlich abgeschafft.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschließlich-Falle',
                  en: 'Restrictive-scope trap',
                  ne: '“केवल” शब्दको साँघुरो जाल',
                },
                evidence: 'in den bewusst breit gefassten Einkommensgrenzen. Weil auch Fachkräfte, Lehrerinnen und Handwerker mit mittlerem Gehalt anspruchsberechtigt sind, entstehen gemischte Nachbarschaften statt stigmatisierter Viertel',
                explain: {
                  en: 'Vienna opens public housing to middle-income workers too, creating socially mixed neighborhoods instead of stigmatized low-income-only estates.',
                  ne: 'भियनामा मध्यम आय भएका शिक्षक र प्राविधिकले पनि सरकारी फ्ल्याट पाउने भएकाले सामाजिक रूपमा मिश्रित टोल बन्छन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen politischen Fehler vieler deutscher Kommunen kritisiert der Forscher?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie haben jahrzehntelang zu viele Grundstücke unbebaut liegen lassen.' },
                  { key: 'b', label: 'b', text: 'Sie haben eigene Sozialwohnungen und Grundstücke zur Haushaltssanierung verkauft.' },
                  { key: 'c', label: 'c', text: 'Sie haben öffentliche Wohnungen nur an Genossenschaften verliehen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Historische-Ursache-Genauigkeit',
                  en: 'Policy-error precision check',
                  ne: 'नीतिगत गल्तीको सटीक पहिचान',
                },
                evidence: 'Um kurzfristig klamme Stadtkassen zu sanieren, verkauften zahlreiche Kommunen zehntausende städtische Sozialwohnungen und wertvolle Grundstücke an private Finanzinvestoren.',
                explain: {
                  en: 'In the 1990s and early 2000s, cash-strapped municipalities sold tens of thousands of social flats and plots to private investors to plug short-term budgets.',
                  ne: 'तत्काल नगरको घाटा पुर्न धेरै सहरले हजारौँ सामाजिक फ्ल्याट र जग्गा निजी लगानीकर्तालाई बेचेकोमा उनले आलोचना गरेका छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie funktioniert das kommunale Erbbaurecht, das Herr Doktor Bergmann vorstellt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Stadt behält das Land und vergibt es langfristig gegen faire Mietauflagen.' },
                  { key: 'b', label: 'b', text: 'Die Stadt versteigert Bauland regelmäßig an den höchsten privaten Bieter.' },
                  { key: 'c', label: 'c', text: 'Die Mieterinnen kaufen ihr Grundstück nach fünf Jahren schrittweise ab.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verkauf-vs.-Vergabe-Falle',
                  en: 'Sale vs. long-term lease trap',
                  ne: 'बिक्री र दीर्घकालीन लिज छुट्याउने जाल',
                },
                evidence: 'vergibt es für sechzig bis neunundneunzig Jahre an Genossenschaften oder gemeinnützige Bauträger. Im Gegenzug verpflichten sich diese vertraglich zu dauerhaft gedämpften Mieten, während das Grundstück dauerhaft im Eigentum der Allgemeinheit verbleibt.',
                explain: {
                  en: 'Under Erbbaurecht, the city never sells the land to the highest bidder; it leases it for 60–99 years to cooperatives bound to affordable rents.',
                  ne: 'Erbbaurecht अन्तर्गत सहरले जग्गा बेच्दैन, बरु सस्तो भाडाको सर्तमा ६०–९९ वर्षसम्म सहकारीलाई प्रयोग गर्न दिन्छ र जग्गा सार्वजनिक स्वामित्वमै रहन्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Wie machen städtische Wohnungstauschbörsen den Umzug für ältere Mieterinnen attraktiv?',
                options: [
                  { key: 'a', label: 'a', text: 'Junge Familien übernehmen nach dem Tausch die Renovierung beider Wohnungen.' },
                  { key: 'b', label: 'b', text: 'Sie erhalten eine einmalige Prämie, müssen aber die aktuelle Marktmiete zahlen.' },
                  { key: 'c', label: 'c', text: 'Ihr bisheriger Quadratmeterpreis bleibt bestehen und die Umzugskosten werden übernommen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Konditionen-Verzerrung-Falle',
                  en: 'Incentive-distortion trap',
                  ne: 'सुविधाका सर्त बङ्ग्याउने जाल',
                },
                evidence: 'garantieren die Wohnungsunternehmen den Seniorinnen den Erhalt ihres alten Quadratmeterpreises und übernehmen sogar die gesamten Umzugskosten.',
                explain: {
                  en: 'To overcome financial fear, housing companies guarantee seniors keep their old per-square-meter rent and also pay the entire moving bill.',
                  ne: 'वृद्धवृद्धाको पुरानै प्रति वर्गमिटर भाडा दर कायमै राख्ने ग्यारेन्टी दिइन्छ र सामान सार्ने पूरै खर्चसमेत कम्पनीले नै व्यहोर्छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches Fazit zieht Herr Doktor Bergmann am Ende seines Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein schneller Boom im Luxusneubau genügt, um die Mieten spürbar zu senken.' },
                  { key: 'b', label: 'b', text: 'Nur das Zusammenspiel aus Bodenpolitik, Genossenschaften und kluger Bestandsnutzung hilft dauerhaft.' },
                  { key: 'c', label: 'c', text: 'Ein bundesweiter Mietendeckel allein löst den Mangel ohne weitere Projekte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Einzellösung-Falle',
                  en: 'Single-silver-bullet trap',
                  ne: 'एउटै उपाय पर्याप्त हुन्छ भन्ने जाल',
                },
                evidence: 'Bezahlbares Wohnen gelingt nicht durch eine einzelne schnelle Maßnahme, sondern nur durch ein verlässliches Zusammenspiel aus weitsichtiger städtischer Bodenpolitik, starken Genossenschaften und einer intelligenteren Nutzung des bestehenden Wohnraums.',
                explain: {
                  en: 'He rejects both pure luxury construction and standalone price bans, arguing that only combining land policy, cooperatives, and smarter use of existing housing succeeds long term.',
                  ne: 'महँगो नयाँ निर्माण वा एक्लो मूल्य रोक दुवै अपर्याप्त छन्; जग्गा नीति, बलियो सहकारी र पुराना घरको चलाख उपयोग सँगै चलाए मात्र स्थायी समाधान हुन्छ।',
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
          'Sie lesen in einem Wohn- und Gesellschaftsblog vier Beiträge zum Thema „Wohnen für Hilfe und Mehrgenerationenhäuser – ein Modell für die Zukunft?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat sich nach schockierend hohen WG-Preisen für ein gemeinsames Wohnmodell mit Älteren entschieden?',
          options: [
            { key: 'a', label: 'a', text: 'Hildegard' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Stefan' },
            { key: 'd', label: 'd', text: 'Maren' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Wohnen für Hilfe und Mehrgenerationenhäuser',
            cards: [
              {
                key: 'a',
                title: 'Hildegard (76, Rentnerin aus Bonn)',
                meta: 'Wohnforum · vor 4 Stunden',
                de: 'Nach dem Tod meines Mannes war mir unser Reihenhaus plötzlich viel zu groß und im Winter bedrückend still. Als ich vorschlug, über „Wohnen für Hilfe“ ein Zimmer an eine Auszubildende zu vergeben, reagierten meine beiden erwachsenen Kinder zunächst ausgesprochen skeptisch – sie fürchteten, ich würde meine Privatsphäre verlieren. Heute sind selbst sie begeistert: Ich fühle mich abends sicherer, wir kochen zweimal pro Woche zusammen, und beim Einkaufen schwerer Getränkekisten bin ich nicht mehr allein. Entscheidend für das gute Klima war allerdings, dass wir von Anfang an einen klaren schriftlichen Plan für feste Aufgaben gemacht haben, damit im Alltag kein unausgesprochener Ärger entsteht.',
                marks: [
                  ['reagierten meine beiden erwachsenen Kinder zunächst ausgesprochen skeptisch', 'answer'],
                  ['wir kochen zweimal pro Woche zusammen', 'clue'],
                  ['von Anfang an einen klaren schriftlichen Plan für feste Aufgaben gemacht haben, damit im Alltag kein unausgesprochener Ärger entsteht', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (24, Architekturstudentin)',
                meta: 'Wohnforum · gestern',
                de: 'Nach meiner Ankunft in der neuen Universitätsstadt wollten Vermieter für elf Quadratmeter WG-Zimmer ernsthaft siebenhundertfünfzig Euro warm. Über „Wohnen für Hilfe“ habe ich schließlich ein wunderschönes Zimmer bei einem älteren Ehepaar gefunden, zahle nur die Nebenkosten und spare über vierhundert Euro monatlich. Nebenbei schnappe ich beim gemeinsamen Tee jede Menge Redewendungen auf. Ärgerlich finde ich jedoch, dass die kommunale Vermittlungsstelle hoffnungslos überlastet ist und die Nachfrage von hunderten Studierenden bei Weitem nicht abdecken kann. Einen kleinen Kompromiss muss man natürlich akzeptieren: Aus Rücksicht auf den Schlafrhythmus meiner Gastgeber lade ich spätabends kaum spontan Freundinnen ein.',
                marks: [
                  ['wollten Vermieter für elf Quadratmeter WG-Zimmer ernsthaft siebenhundertfünfzig Euro warm', 'clue'],
                  ['dass die kommunale Vermittlungsstelle hoffnungslos überlastet ist und die Nachfrage von hunderten Studierenden bei Weitem nicht abdecken kann', 'answer'],
                  ['Aus Rücksicht auf den Schlafrhythmus meiner Gastgeber lade ich spätabends kaum spontan Freundinnen ein', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Stefan (41, Vater von zwei Kindern in einem Mehrgenerationenhaus)',
                meta: 'Wohnforum · vor 2 Tagen',
                de: 'Seit fünf Jahren lebt meine Familie in einem genossenschaftlichen Mehrgenerationenprojekt mit dreißig Wohnungen, und im Alltag ist diese Mischung Gold wert: Wenn mein Zug Verspätung hat, springen unsere pensionierten Nachbarn unkompliziert bei der Kinderbetreuung ein, und im Gegenzug helfe ich ihnen bei digitalen Behördenformularen oder kleineren Reparaturen. Trotzdem sollte man dieses Modell nicht romantisch verklären – niemand muss hier mit dreißig Parteien eng befreundet sein, ein respektvoller Umgang reicht völlig aus. Was mir ehrlich gesagt manchmal an den Nerven zehrt, sind die endlosen monatlichen Hausversammlungen, in denen wir selbst über jede Fahrradlampe stundenlang abstimmen.',
                marks: [
                  ['springen unsere pensionierten Nachbarn unkompliziert bei der Kinderbetreuung ein, und im Gegenzug helfe ich ihnen bei digitalen Behördenformularen oder kleineren Reparaturen', 'answer'],
                  ['niemand muss hier mit dreißig Parteien eng befreundet sein, ein respektvoller Umgang reicht völlig aus', 'answer'],
                  ['die endlosen monatlichen Hausversammlungen, in denen wir selbst über jede Fahrradlampe stundenlang abstimmen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Maren (32, Koordinatorin einer kommunalen Wohnberatung)',
                meta: 'Wohnforum · vor 4 Tagen',
                de: 'In meiner täglichen Beratungsarbeit erlebe ich, welches enorme gesellschaftliche Potenzial im generationenübergreifenden Wohnen steckt: Viele ältere Menschen können dadurch Jahre länger selbstständig in ihrem vertrauten Stadtteil bleiben, statt voreilig in ein teures Pflegeheim umziehen zu müssen. Konflikte entstehen fast immer dort, wo Angehörige fälschlicherweise kostenlose Krankenpflege statt leichter Alltagshilfe erwarten. Genau deshalb frustriert mich, dass zahlreiche Städte zwar schöne Broschüren drucken, aber viel zu wenig Geld für festangestellte Fachkräfte bereitstellen, die passende Wohnpaare sorgfältig auswählen und bei Missverständnissen professionell vermitteln.',
                marks: [
                  ['Viele ältere Menschen können dadurch Jahre länger selbstständig in ihrem vertrauten Stadtteil bleiben, statt voreilig in ein teures Pflegeheim umziehen zu müssen', 'answer'],
                  ['fälschlicherweise kostenlose Krankenpflege statt leichter Alltagshilfe erwarten', 'trap'],
                  ['viel zu wenig Geld für festangestellte Fachkräfte bereitstellen, die passende Wohnpaare sorgfältig auswählen und bei Missverständnissen professionell vermitteln', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer hebt hervor, dass Ältere durch das gemeinsame Wohnen länger eigenständig im eigenen Viertel leben können?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Seniorin-vs.-Beraterin-Falle',
              en: 'Senior vs. coordinator swap trap',
              ne: 'वृद्ध व्यक्ति र सल्लाहकार बीच झुक्किने जाल',
            },
            evidence: 'Viele ältere Menschen können dadurch Jahre länger selbstständig in ihrem vertrauten Stadtteil bleiben, statt voreilig in ein teures Pflegeheim umziehen zu müssen.',
            explain: {
              en: 'Although Hildegard is a senior herself, housing coordinator Maren (d) makes this broader point about staying independent in one’s familiar district instead of moving early into a care home.',
              ne: 'Hildegard आफैँ वृद्ध भए पनि, घरमै वर्षौँसम्म आत्मनिर्भर भएर आफ्नै टोलमा बस्न सकिने व्यापक फाइदा सल्लाहकार Maren (d) ले बताएकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer berichtet von anfänglichen Bedenken der eigenen Familie gegen den Einzug einer fremden Person?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Angehörige-Stichwort-Falle (a vs. d)',
              en: 'Relatives-keyword split',
              ne: '“परिवारका सदस्य” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'reagierten meine beiden erwachsenen Kinder zunächst ausgesprochen skeptisch – sie fürchteten, ich würde meine Privatsphäre verlieren.',
            explain: {
              en: 'Maren mentions relatives who expect free nursing care, while Hildegard (a) describes her own adult children initially fearing she would lose her privacy.',
              ne: 'Maren ले गलत अपेक्षा राख्ने आफन्तको कुरा गर्छिन्, तर आफ्ना हुर्केका छोराछोरी सुरुमा शंकालु थिए भन्ने व्यक्तिगत अनुभव Hildegard (a) को हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer schätzt die unkomplizierte gegenseitige Alltagshilfe zwischen jungen Familien und Ruheständlern im Haus?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Hilfe-Stichwort-Falle',
              en: 'Shared-help keyword trap',
              ne: '“सहयोग” शब्दमा झुक्किने जाल',
            },
            evidence: 'Wenn mein Zug Verspätung hat, springen unsere pensionierten Nachbarn unkompliziert bei der Kinderbetreuung ein, und im Gegenzug helfe ich ihnen bei digitalen Behördenformularen oder kleineren Reparaturen.',
            explain: {
              en: 'Stefan (c) praises the informal swap in his 30-unit multigenerational house: retired neighbors babysit when his train is late, and he helps them with online forms and repairs.',
              ne: 'ट्रेन ढिला हुँदा रिटायर्ड छिमेकीले बच्चा हेरिदिने र आफूले अनलाइन फारम तथा मर्मतमा सघाउने सहज साटासाटको तारिफ Stefan (c) ले गरेका छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer nimmt für deutlich niedrigere Wohnkosten bewusst Rücksicht bei abendlichen Besuchen?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kompromiss-Detail-Suche',
              en: 'Trade-off detail match',
              ne: 'सम्झौताको सटीक विवरण पहिचान',
            },
            evidence: 'spare über vierhundert Euro monatlich ... Einen kleinen Kompromiss muss man natürlich akzeptieren: Aus Rücksicht auf den Schlafrhythmus meiner Gastgeber lade ich spätabends kaum spontan Freundinnen ein.',
            explain: {
              en: 'Lakshmi (b) saves over €400 per month and accepts rarely inviting friends over spontaneously late at night out of respect for her hosts’ sleep schedule.',
              ne: 'महिनामा ४०० युरोभन्दा बढी बचाउने लक्ष्मी (b) ले घरधनीको निद्राको ख्याल गर्दै राति अचानक साथीहरू नबोलाउने सानो सम्झौता स्वीकारेकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer betont den Nutzen schriftlicher Aufgabenpläne zur Vermeidung stiller Spannungen?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Konfliktvermeidung-Unterschied (a vs. d)',
              en: 'Personal schedule vs. systemic conflict',
              ne: 'व्यक्तिगत तालिका र प्रणालीगत द्वन्द्व छुट्याउने',
            },
            evidence: 'dass wir von Anfang an einen klaren schriftlichen Plan für feste Aufgaben gemacht haben, damit im Alltag kein unausgesprochener Ärger entsteht.',
            explain: {
              en: 'Hildegard (a) credits a clear written task schedule set up from day one with preventing unspoken resentment.',
              ne: 'सुरुदेखि नै कामको स्पष्ट लिखित तालिका बनाएकाले भित्री असन्तोष नउब्जेको कुरा Hildegard (a) ले बताएकी छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer bemängelt fehlende städtische Mittel für professionelle Vermittlung und Konfliktbegleitung?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Vermittlungsstelle-Doppelung (b vs. d)',
              en: 'Agency-critique split (waitlist vs. funding)',
              ne: 'संस्थाको आलोचना छुट्याउने जाल (पर्खाइ बनाम बजेट)',
            },
            evidence: 'dass zahlreiche Städte zwar schöne Broschüren drucken, aber viel zu wenig Geld für festangestellte Fachkräfte bereitstellen, die passende Wohnpaare sorgfältig auswählen und bei Missverständnissen professionell vermitteln.',
            explain: {
              en: 'Lakshmi complains about long student waitlists, whereas coordinator Maren (d) criticizes cities for underfunding permanent staff who match pairs and mediate conflicts.',
              ne: 'लक्ष्मीले विद्यार्थीको धेरै भीड भएको गुनासो गर्छिन्, तर सहरले स्थायी सल्लाहकार र विवाद समाधान गर्ने कर्मचारीमा बजेट नछुट्याएको आलोचना Maren (d) को हो।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer widerspricht der Vorstellung, dass in einem Wohnprojekt alle eng miteinander befreundet sein müssten?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Realistische-Haltung-Suche',
              en: 'Anti-cliché stance match',
              ne: 'यथार्थवादी धारणा पहिचान',
            },
            evidence: 'Trotzdem sollte man dieses Modell nicht romantisch verklären – niemand muss hier mit dreißig Parteien eng befreundet sein, ein respektvoller Umgang reicht völlig aus.',
            explain: {
              en: 'Stefan (c) warns against romanticizing community living: you do not need to be close friends with all 30 households—mutual respect is plenty.',
              ne: 'तीसै परिवारसँग घनिष्ठ साथी बन्नुपर्दैन, आपसी सम्मान भए पुग्छ भनेर आदर्शवादी भ्रम चिर्ने व्यक्ति Stefan (c) हुन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer kritisiert, dass das Angebot der Vermittlungsstelle für die vielen suchenden Studierenden nicht ausreicht?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nachfrage-vs.-Budget-Falle',
              en: 'Demand-shortfall vs. budget-shortfall trap',
              ne: 'मागको चाप र बजेट अभाव छुट्याउने जाल',
            },
            evidence: 'dass die kommunale Vermittlungsstelle hoffnungslos überlastet ist und die Nachfrage von hunderten Studierenden bei Weitem nicht abdecken kann.',
            explain: {
              en: 'Lakshmi (b) points out that the municipal placement office is overwhelmed and cannot come close to meeting demand from hundreds of students.',
              ne: 'स्थानीय एजेन्सीमा अत्यधिक चाप भएको र सयौँ विद्यार्थीको माग धान्न नसकेको गुनासो लक्ष्मी श्रेष्ठ (b) को हो।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wen belastet der große zeitliche Aufwand für gemeinsame Abstimmungen im Haus?',
            options: [
              { key: 'a', label: 'a', text: 'Hildegard' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Stefan' },
              { key: 'd', label: 'd', text: 'Maren' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Alltags-Nachteil-Suche',
              en: 'Specific-drawback attribution',
              ne: 'व्यावहारिक झन्झट पहिचान',
            },
            evidence: 'Was mir ehrlich gesagt manchmal an den Nerven zehrt, sind die endlosen monatlichen Hausversammlungen, in denen wir selbst über jede Fahrradlampe stundenlang abstimmen.',
            explain: {
              en: 'Stefan (c) admits that endless monthly building meetings voting for hours on minor details get on his nerves.',
              ne: 'सानातिना कुरामा पनि घण्टौँ मतदान हुने मासिक घर-बैठकले कहिलेकाहीँ वाक्क लाग्ने कुरा Stefan (c) ले स्वीकारेका छन्।',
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
          'Sie lesen in einer Architekturzeitschrift einen Artikel über sogenannte Tiny Houses. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Auf Wohnmessen und in sozialen Medien wecken winzige Holzhäuser derzeit enorme Sehnsucht.“ → führt direkt ins Thema Minimalismus und schuldenfreies Wohnen ein.',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Leben auf zwanzig Quadratmetern: Was Tiny Houses wirklich leisten',
            subhead: 'Zwischen dem Traum vom einfachen Leben, strengem deutschem Baurecht und neuen Ideen für kompakten Wohnraum',
            paragraphs: [
              {
                de: 'Auf Wohnmessen und in sozialen Medien wecken winzige Holzhäuser derzeit enorme Sehnsucht. Viele junge Erwachsene verbinden mit dem Umzug auf zwanzig Quadratmeter den Wunsch nach weniger Konsum, niedrigeren Fixkosten und einem möglichst schuldenfreien Alltag. [10] Allein für ein winterfest isoliertes Holzhaus samt Anschluss an Strom, Wasser und Abwasser fallen häufig über hunderttausend Euro an.',
                marks: [
                  ['niedrigeren Fixkosten und einem möglichst schuldenfreien Alltag', 'clue'],
                  ['Allein für ein winterfest isoliertes Holzhaus samt Anschluss an Strom, Wasser und Abwasser fallen häufig über hunderttausend Euro an', 'answer'],
                ],
              },
              {
                de: 'Noch deutlich anspruchsvoller als die Finanzierung erweist sich hierzulande die Suche nach einem legalen Stellplatz. Nach deutschem Baurecht benötigt nämlich jede Person, die dauerhaft in einem Tiny House leben will, eine reguläre Baugenehmigung – selbst dann, wenn das Häuschen auf einem fahrbaren Anhänger steht. [11] Auf klassischen Campingplätzen ist ein dauerhafter Erstwohnsitz nämlich nur in sehr wenigen Ausnahmefällen erlaubt.',
                marks: [
                  ['eine reguläre Baugenehmigung – selbst dann, wenn das Häuschen auf einem fahrbaren Anhänger steht', 'clue'],
                  ['Auf klassischen Campingplätzen ist ein dauerhafter Erstwohnsitz nämlich nur in sehr wenigen Ausnahmefällen erlaubt', 'clue'],
                ],
              },
              {
                de: 'Auch aus ökologischer Sicht bewerten viele Stadtplaner den Trend wesentlich nüchterner als die Werbeprospekte. Da ein freistehendes Minihaus über vier Außenwände und ein eigenes Dach verfügt, verliert es im Winter pro Quadratmeter Wohnfläche mehr Wärme als eine gut gedämmte Wohnung in einem Mehrfamilienhaus. [12] Für dicht besiedelte Großstädte taugen freistehende Tiny Houses daher kaum als Massenstrategie gegen die Wohnungsnot.',
                marks: [
                  ['verliert es im Winter pro Quadratmeter Wohnfläche mehr Wärme', 'clue'],
                  ['Für dicht besiedelte Großstädte taugen freistehende Tiny Houses daher kaum als Massenstrategie', 'answer'],
                ],
              },
              {
                de: 'Dennoch entdecken Wohnungsforscher immer mehr sinnvolle Nischen, in denen modulare Minihäuser ihre Stärken voll ausspielen. Auf zeitlich begrenzten Brachflächen oder in dünn besiedelten Dörfern lassen sich leichte Holzmodule rasch aufstellen, ohne den Boden mit schweren Betonfundamenten dauerhaft zu versiegeln. [13] Sobald das Gelände Jahre später dauerhaft bebaut wird, lassen sich die Einheiten per Tieflader an einen neuen Standort versetzen.',
                marks: [
                  ['Auf zeitlich begrenzten Brachflächen oder in dünn besiedelten Dörfern', 'clue'],
                  ['Sobald das Gelände Jahre später dauerhaft bebaut wird, lassen sich die Einheiten per Tieflader an einen neuen Standort versetzen', 'answer'],
                ],
              },
              {
                de: 'Der vielleicht nachhaltigste Impuls der Bewegung steckt ohnehin gar nicht in den Rädern unter dem Haus, sondern in der durchdachten Innenarchitektur. Klappbare Esstische, Treppen mit eingebauten Schubladen und verschiebbare Trennwände zeigen eindrucksvoll, wie großzügig kleine Räume wirken können, wenn jeder Zentimeter intelligent geplant ist. [14] Statt teurer, schlecht geschnittener Luxuswohnungen entstehen so helle, bezahlbare Kleinwohnungen mit hoher Aufenthaltsqualität.',
                marks: [
                  ['wie großzügig kleine Räume wirken können, wenn jeder Zentimeter intelligent geplant ist', 'clue'],
                  ['entstehen so helle, bezahlbare Kleinwohnungen mit hoher Aufenthaltsqualität', 'answer'],
                ],
              },
              {
                de: 'Schließlich verändert das kompakte Wohnen auch den Blick auf die eigene Nachbarschaft. Wer auf fünfundzwanzig Quadratmetern lebt, braucht weder ein selten genutztes privates Gästezimmer noch eine eigene Werkstatt im Keller, solange das Gebäude solche Ressourcen klug organisiert. [15] So wird aus der bloßen Verkleinerung der Fläche ein zeitgemäßes Modell für bezahlbares und soziales Zusammenleben.',
                marks: [
                  ['solange das Gebäude solche Ressourcen klug organisiert', 'clue'],
                  ['ein zeitgemäßes Modell für bezahlbares und soziales Zusammenleben', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Genau diese platzsparenden Konzepte übernehmen inzwischen immer mehr Architekturbüros für reguläre Mehrfamilienhäuser.',
              },
              {
                key: 'b',
                de: 'Hinzu kommt der vergleichsweise hohe Flächenverbrauch, wenn dutzende Einzelhäuser nebeneinander statt übereinander stehen.',
              },
              {
                key: 'c',
                de: 'Historische Fachwerkhäuser aus dem achtzehnten Jahrhundert stehen in vielen Altstädten hingegen unter strengem Denkmalschutz.',
              },
              {
                key: 'd',
                de: 'In der Realität stoßen Interessierte jedoch rasch auf deutlich höhere Gesamtkosten als in Hochglanzbroschüren versprochen.',
              },
              {
                key: 'e',
                de: 'Viele Möbelhäuser verzeichnen deshalb im Online-Handel einen starken Rückgang beim Verkauf großer Ledersofas.',
              },
              {
                key: 'f',
                de: 'Gemeinschaftliche Werkstätten, buchbare Gästezimmer und grüne Innenhöfe erweitern die eigene Wohnung dann weit über die Türschwelle hinaus.',
              },
              {
                key: 'g',
                de: 'Deshalb scheitern viele Projekte nicht am Entwurf des Hauses, sondern an den strengen Bebauungsplänen der Gemeinden.',
              },
              {
                key: 'h',
                de: 'Einige Kommunen testen solche mobilen Dörfer bereits erfolgreich als zeitlich befristete Wohnlösung für Auszubildende und Studierende.',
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
              de: 'Kontrast-Brücke („Wunsch … jedoch rasch höhere Gesamtkosten“)',
              en: 'Dream-vs.-cost contrast bridge',
              ne: 'चाहना र वास्तविक खर्च जोड्ने पुल',
            },
            evidence: 'Wunsch nach weniger Konsum, niedrigeren Fixkosten und einem möglichst schuldenfreien Alltag. [10] Allein für ein winterfest isoliertes Holzhaus samt Anschluss an Strom, Wasser und Abwasser fallen häufig über hunderttausend Euro an.',
            explain: {
              en: 'Sentence d (“In der Realität … jedoch … höhere Gesamtkosten”) pivots cleanly from the dream of low costs into the €100,000+ reality right after [10].',
              ne: 'वाक्य d को “jedoch” ले सस्तो जीवनको सपनालाई लगत्तै आउने एक लाख युरोभन्दा बढी वास्तविक खर्चसँग ठ्याक्कै जोड्छ।',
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
              de: 'Kausalkette („Baugenehmigung → Deshalb … Bebauungsplänen“)',
              en: 'Cause-effect connector lock',
              ne: 'कारण-परिणाम संयोजक मिलान',
            },
            evidence: 'eine reguläre Baugenehmigung – selbst dann, wenn das Häuschen auf einem fahrbaren Anhänger steht. [11] Auf klassischen Campingplätzen ist ein dauerhafter Erstwohnsitz nämlich nur in sehr wenigen Ausnahmefällen erlaubt.',
            explain: {
              en: 'Sentence g (“Deshalb scheitern viele Projekte … an den strengen Bebauungsplänen”) draws the direct consequence of the building-permit rule and leads into why camping sites rarely help either.',
              ne: 'वाक्य g को “Deshalb” ले निर्माण स्वीकृतिको कडा नियमको परिणाम देखाउँदै लगत्तैको क्याम्पिङ साइटको सीमासँग जोडिन्छ।',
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
              de: 'Additions-Brücke („Hinzu kommt … daher“)',
              en: 'Second-drawback chain check',
              ne: 'दोस्रो कमजोरी जोड्ने शृंखला',
            },
            evidence: 'verliert es im Winter pro Quadratmeter Wohnfläche mehr Wärme als eine gut gedämmte Wohnung in einem Mehrfamilienhaus. [12] Für dicht besiedelte Großstädte taugen freistehende Tiny Houses daher kaum',
            explain: {
              en: 'Sentence b (“Hinzu kommt der vergleichsweise hohe Flächenverbrauch …”) adds land consumption to heat loss, unlocking “daher kaum” for dense cities.',
              ne: 'वाक्य b को “Hinzu kommt” ले ताप खेर जाने समस्यामा धेरै जमिन ओगट्ने अर्को कमजोरी थप्छ, जसले लगत्तैको “daher kaum” खोल्छ।',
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
              de: 'Referenz-Anker („solche mobilen Dörfer → die Einheiten“)',
              en: 'Referential-chain lock',
              ne: 'सन्दर्भ शब्द जोड्ने जाँच',
            },
            evidence: 'Auf zeitlich begrenzten Brachflächen oder in dünn besiedelten Dörfern lassen sich leichte Holzmodule rasch aufstellen ... [13] Sobald das Gelände Jahre später dauerhaft bebaut wird, lassen sich die Einheiten per Tieflader an einen neuen Standort versetzen.',
            explain: {
              en: 'Sentence h (“solche mobilen Dörfer … als zeitlich befristete Wohnlösung”) gives a real municipal example of temporary vacant-lot housing right before describing how the units move later.',
              ne: 'वाक्य h ले अस्थायी खाली जग्गामा विद्यार्थीका लागि बनाइएका मोबाइल बस्तीको उदाहरण दिन्छ, जुन लगत्तै ती एकाइ अर्को ठाउँ सार्ने कुरासँग मिल्छ।',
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
              de: 'Demonstrativ-Anker („Genau diese platzsparenden Konzepte“)',
              en: 'Demonstrative-pronoun lock',
              ne: '“Genau diese” संकेत शब्द मिलान',
            },
            evidence: 'wie großzügig kleine Räume wirken können, wenn jeder Zentimeter intelligent geplant ist. [14] Statt teurer, schlecht geschnittener Luxuswohnungen entstehen so helle, bezahlbare Kleinwohnungen',
            explain: {
              en: 'Sentence a (“Genau diese platzsparenden Konzepte”) picks up folding tables and drawer stairs and connects them directly to architects designing affordable small apartments in multi-story blocks.',
              ne: 'वाक्य a को “Genau diese platzsparenden Konzepte” ले फोल्डिङ टेबल र दराज भएका भर्‍याङलाई सामान्य अपार्टमेन्ट भवनमा अपनाइएको कुरासँग जोड्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Ablenker-Ausschluss (c & e)',
              en: 'Off-topic distractor elimination',
              ne: 'प्रसंगबाहिरका वाक्य (c र e) हटाउने जाँच',
            },
            evidence: 'weder ein selten genutztes privates Gästezimmer noch eine eigene Werkstatt im Keller, solange das Gebäude solche Ressourcen klug organisiert. [15] So wird aus der bloßen Verkleinerung der Fläche',
            explain: {
              en: 'Sentence f mirrors “Gästezimmer” and “Werkstatt” as shared building resources that extend small flats beyond the front door. Sentences c (18th-century timber preservation) and e (leather sofa sales) are pure distractors.',
              ne: 'वाक्य f ले अघिल्लो वाक्यका पाहुना कोठा र वर्कसपलाई साझा सुविधाका रूपमा जोडेर निष्कर्षतिर लैजान्छ। वाक्य c र e प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über die Umwandlung leerstehender Büros und Ladenflächen in Wohnraum. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Leere Büros, volle Wartelisten: Wie Innenstädte neuen Wohnraum gewinnen',
            subhead: 'Zwischen verwaisten Ladenpassagen, strengem Baurecht und cleveren Umbauprojekten suchen deutsche Städte nach einer neuen Balance',
            paragraphs: [
              {
                de: 'Wer abends durch die Fußgängerzonen vieler deutscher Mittel- und Großstädte spaziert, stößt auf ein eigentümliches Nebeneinander: Während junge Familien und Studierende monatelang vergeblich nach einer bezahlbaren Zweizimmerwohnung suchen, schimmern nur wenige Straßen entfernt tausende Quadratmeter verlassener Büroetagen und geschlossener Modehäuser im blassen Notlicht. Keineswegs schrumpfen die betroffenen Städte, und auch die Wohnungsmieten geben kaum nach – vielmehr prallen dramatischer Wohnraummangel und wachsender gewerblicher Leerstand unmittelbar aufeinander.',
                marks: [
                  ['Keineswegs schrumpfen die betroffenen Städte, und auch die Wohnungsmieten geben kaum nach', 'trap'],
                  ['prallen dramatischer Wohnraummangel und wachsender gewerblicher Leerstand unmittelbar aufeinander', 'answer'],
                ],
              },
              {
                de: 'Die Frankfurter Architektin Janina Krüger hat sich auf genau diese Schnittstelle spezialisiert und bereits mehrere Bürotürme der siebziger Jahre in Wohnhäuser verwandelt. Den verbreiteten Pessimismus mancher Bauträger teilt sie nicht: Ein Umbau lasse sich oft schneller realisieren als ein kompletter Neubau, vorausgesetzt, Deckenhöhen, Tragwerk und Schallschutz erlauben flexible Grundrisse. Wo jedoch extrem niedrige Geschosse oder stark belastete Baustoffe komplette Entkernungen erzwingen, könnten die Kosten rasch aus dem Ruder laufen.',
                marks: [
                  ['Ein Umbau lasse sich oft schneller realisieren als ein kompletter Neubau, vorausgesetzt, Deckenhöhen, Tragwerk und Schallschutz erlauben flexible Grundrisse', 'answer'],
                  ['könnten die Kosten rasch aus dem Ruder laufen', 'clue'],
                ],
              },
              {
                de: 'Dass gemischte Quartiere beiden Seiten nützen, belegt ein vielbeachtetes Pilotprojekt in Nürnberg unter dem Leitbild „Wohnen über dem Erdgeschoss“. Dort wurden über einer halb leeren Einkaufspassage vierzig kompakte Mietwohnungen geschaffen. Statt befürchteter Konflikte über Lieferlärm zeigte eine erste Auswertung einen unerwarteten Effekt: Weil nun täglich über hundert Bewohnerinnen und Bewohner direkt vor Ort leben, stabilisierte sich die Abendkundschaft für die kleinen Bäckereien, Buchläden und Cafés im Erdgeschoss spürbar.',
                marks: [
                  ['Statt befürchteter Konflikte über Lieferlärm', 'trap'],
                  ['stabilisierte sich die Abendkundschaft für die kleinen Bäckereien, Buchläden und Cafés im Erdgeschoss spürbar', 'answer'],
                ],
              },
              {
                de: 'Dennoch verfolgen mehrere Mieterverbände den aktuellen Umbautrend mit deutlicher Skepsis. Ihre Kritik richtet sich nicht gegen die sinnvolle Weiterverwendung alter Bürogebäude an sich, sondern gegen die soziale Schlagseite vieler privater Projekte: Um hohe Sanierungskosten schnell wieder einzuspielen, entstehen aus ehemaligen Verwaltungsbauten überdurchschnittlich oft teure möblierte Mikroapartments, die sich weder Pflegekräfte noch Familien mit normalem Einkommen leisten können.',
                marks: [
                  ['nicht gegen die sinnvolle Weiterverwendung alter Bürogebäude an sich', 'trap'],
                  ['entstehen aus ehemaligen Verwaltungsbauten überdurchschnittlich oft teure möblierte Mikroapartments, die sich weder Pflegekräfte noch Familien mit normalem Einkommen leisten können', 'answer'],
                ],
              },
              {
                de: 'Städte wie München und Hannover versuchen deshalb, den Prozess frühzeitig aktiv zu steuern. Herzstück ihrer Strategie ist ein digitales Umbau-Kataster, das länger leerstehende Gewerbeflächen systematisch erfasst, Eigentümer mit gemeinnützigen Wohnungsbaugenossenschaften zusammenbringt und über eine einzige zentrale Anlaufstelle die nötigen Genehmigungen für Nutzungsänderungen deutlich beschleunigt.',
                marks: [
                  ['ein digitales Umbau-Kataster, das länger leerstehende Gewerbeflächen systematisch erfasst, Eigentümer mit gemeinnützigen Wohnungsbaugenossenschaften zusammenbringt und über eine einzige zentrale Anlaufstelle die nötigen Genehmigungen für Nutzungsänderungen deutlich beschleunigt', 'answer'],
                ],
              },
              {
                de: 'Natürlich lässt sich der gesamte Wohnungsmangel eines Landes nicht allein durch umgebaute Büros und Kaufhäuser beseitigen – bezahlbarer sozialer Neubau bleibt unverzichtbar. Dennoch zeigt die bisherige Bilanz klar, dass die Umnutzung verödeter Gewerbezonen zu den ökologisch klügsten und gesellschaftlich wertvollsten Werkzeugen zählt, über die Städte heute verfügen, um ihre Zentren wieder lebenswert zu machen.',
                marks: [
                  ['bezahlbarer sozialer Neubau bleibt unverzichtbar', 'clue'],
                  ['dass die Umnutzung verödeter Gewerbezonen zu den ökologisch klügsten und gesellschaftlich wertvollsten Werkzeugen zählt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Welchen Widerspruch beschreibt der erste Absatz in vielen deutschen Städten?',
            options: [
              { key: 'a', label: 'a', text: 'Die Einwohnerzahlen sinken stark, trotzdem steigen die Mieten weiter.' },
              { key: 'b', label: 'b', text: 'Durch den Leerstand in Büros sind Wohnungsmieten deutlich gefallen.' },
              { key: 'c', label: 'c', text: 'Unmittelbar neben akutem Wohnungsmangel stehen große Gewerbeflächen leer.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinte-Fakten-Falle („Keineswegs …“)',
              en: 'Negated-claims trap',
              ne: 'नकारिएका तथ्यको जाल',
            },
            evidence: 'prallen dramatischer Wohnraummangel und wachsender gewerblicher Leerstand unmittelbar aufeinander.',
            explain: {
              en: 'Cities are not shrinking and rents are not falling (“Keineswegs … kaum nach”); instead, acute housing scarcity collides directly with growing commercial vacancies.',
              ne: 'सहरको जनसंख्या घटेको छैन र भाडा पनि सस्तो भएको छैन; उल्टै तीव्र कोठा अभावसँगै खाली अफिस र पसलको विरोधाभास देखिन्छ।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie beurteilt die Architektin Janina Krüger den Umbau älterer Bürotürme?',
            options: [
              { key: 'a', label: 'a', text: 'Er lohnt sich zeitlich oft, hängt aber stark von der vorhandenen Bausubstanz ab.' },
              { key: 'b', label: 'b', text: 'Er ist grundsätzlich teurer und langsamer als jeder Neubau.' },
              { key: 'c', label: 'c', text: 'Er funktioniert bei Gebäuden aus den siebziger Jahren aus Prinzip nicht.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Genauigkeit („vorausgesetzt … wo jedoch“)',
              en: 'Conditional-assessment check',
              ne: 'सर्तसहितको मूल्यांकन जाँच',
            },
            evidence: 'Ein Umbau lasse sich oft schneller realisieren als ein kompletter Neubau, vorausgesetzt, Deckenhöhen, Tragwerk und Schallschutz erlauben flexible Grundrisse. Wo jedoch extrem niedrige Geschosse oder stark belastete Baustoffe komplette Entkernungen erzwingen, könnten die Kosten rasch aus dem Ruder laufen.',
            explain: {
              en: 'She rejects blanket pessimism: conversions are often faster than new-builds *provided* ceilings, structure, and acoustics fit; poor building fabric drives up costs.',
              ne: 'उनी निराशावादी होइनन्: छतको उचाइ, संरचना र ध्वनि नियन्त्रण उपयुक्त भए पुनर्निर्माण नयाँ निर्माणभन्दा छिटो हुन्छ, नत्र खर्च बढ्न सक्छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welches überraschende Ergebnis brachte das Nürnberger Pilotprojekt?',
            options: [
              { key: 'a', label: 'a', text: 'Die neuen Mieterinnen beschwerten sich häufig über nächtlichen Lieferlärm.' },
              { key: 'b', label: 'b', text: 'Die zusätzlichen Bewohnerinnen und Bewohner stärkten den Abendumsatz der Geschäfte im Erdgeschoss.' },
              { key: 'c', label: 'c', text: 'Die Einkaufspassage musste wegen der Wohnungen komplett geschlossen werden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Befürchtung-vs.-Ergebnis-Falle',
              en: 'Expected-fear vs. actual-result trap',
              ne: 'आशंका र वास्तविक नतिजा छुट्याउने जाल',
            },
            evidence: 'Statt befürchteter Konflikte über Lieferlärm zeigte eine erste Auswertung einen unerwarteten Effekt: Weil nun täglich über hundert Bewohnerinnen und Bewohner direkt vor Ort leben, stabilisierte sich die Abendkundschaft für die kleinen Bäckereien, Buchläden und Cafés im Erdgeschoss spürbar.',
            explain: {
              en: 'Feared delivery-noise disputes did not materialize; instead, over 100 new residents stabilized evening business for ground-floor bakeries, bookshops, and cafés.',
              ne: 'आशंका गरिएको हल्लाको विवाद भएन; उल्टै सयभन्दा बढी बासिन्दा थपिएपछि भुइँतलाका बेकरी, किताब पसल र क्याफेको साँझको व्यापार बलियो भयो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was kritisieren Mieterverbände an vielen privaten Umbauprojekten?',
            options: [
              { key: 'a', label: 'a', text: 'Dass alte Bürohäuser überhaupt zu Wohnzwecken genutzt werden.' },
              { key: 'b', label: 'b', text: 'Dass die entstandenen Wohnungen für Einzelpersonen viel zu groß sind.' },
              { key: 'c', label: 'c', text: 'Dass vor allem hochpreisige Mikroapartments für Durchschnittsverdiener unbezahlbar bleiben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nicht-gegen-sondern-Falle',
              en: 'Not-against-but-against trap',
              ne: 'वास्तविक आलोचनाको लक्ष्य चिन्ने जाल',
            },
            evidence: 'entstehen aus ehemaligen Verwaltungsbauten überdurchschnittlich oft teure möblierte Mikroapartments, die sich weder Pflegekräfte noch Familien mit normalem Einkommen leisten können.',
            explain: {
              en: 'Tenant groups do not oppose reusing offices in principle; they criticize that investors recover renovation costs via expensive furnished micro-apartments ordinary workers and families cannot afford.',
              ne: 'उनीहरू पुरानो अफिसलाई घर बनाउने विरुद्ध होइनन्; बरु त्यहाँ महँगा साना अपार्टमेन्ट बन्ने हुँदा सामान्य नर्स र परिवारले भाडा तिर्न नसक्नेमा आलोचना छ।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Welche Aufgabe erfüllt das digitale Umbau-Kataster in München und Hannover?',
            options: [
              { key: 'a', label: 'a', text: 'Es zwingt private Eigentümer per Gesetz zum sofortigen Verkauf ihrer Büros.' },
              { key: 'b', label: 'b', text: 'Es erfasst Leerstände, vernetzt Eigentümer mit Genossenschaften und beschleunigt Genehmigungen.' },
              { key: 'c', label: 'c', text: 'Es übernimmt die gesamten Sanierungskosten für luxuriöse Wohnungen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Übertreibungs-Falle („zwingt / gesamte Kosten“)',
              en: 'Overstatement distractor trap',
              ne: 'बढाइचढाइ गरिएको विकल्पको जाल',
            },
            evidence: 'ein digitales Umbau-Kataster, das länger leerstehende Gewerbeflächen systematisch erfasst, Eigentümer mit gemeinnützigen Wohnungsbaugenossenschaften zusammenbringt und über eine einzige zentrale Anlaufstelle die nötigen Genehmigungen für Nutzungsänderungen deutlich beschleunigt.',
            explain: {
              en: 'The registry systematically tracks vacancies, links owners with non-profit cooperatives, and speeds up change-of-use permits through one contact office—no forced sales or luxury subsidies.',
              ne: 'डिजिटल सूचीले खाली ठाउँ दर्ता गर्छ, घरधनीलाई सहकारीसँग जोड्छ र एउटै कार्यालयबाट छिटो स्वीकृति दिलाउँछ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Schlussfolgerung zieht der Artikel im letzten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Umnutzung ersetzt Neubau nicht, ist aber ein ökologisch und sozial starkes Mittel.' },
              { key: 'b', label: 'b', text: 'Durch Umbauten kann der soziale Wohnungsneubau künftig komplett entfallen.' },
              { key: 'c', label: 'c', text: 'Innenstädte sollten besser reine Einkaufs- und Bürozonen bleiben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Abgewogene-Bilanz-Falle',
              en: 'Balanced-takeaway check',
              ne: 'सन्तुलित निष्कर्ष चिन्ने जाँच',
            },
            evidence: 'bezahlbarer sozialer Neubau bleibt unverzichtbar. Dennoch zeigt die bisherige Bilanz klar, dass die Umnutzung verödeter Gewerbezonen zu den ökologisch klügsten und gesellschaftlich wertvollsten Werkzeugen zählt',
            explain: {
              en: 'The author stresses affordable new-builds remain indispensable, while praising adaptive reuse of vacant commercial zones as one of the smartest ecological and social levers for cities.',
              ne: 'नयाँ सामाजिक आवास निर्माण अझै चाहिन्छ, तर खाली व्यापारिक क्षेत्रलाई आवासमा बदल्नु सहरका लागि वातावरणीय र सामाजिक रूपमा निकै बुद्धिमानी उपाय हो।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Hilft die Mietpreisbremse wirklich gegen steigende Mieten in deutschen Städten?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand argumentiert, dass eine Mietobergrenze keine einzige neue Wohnung schafft und private Bauherren abschreckt.',
          options: [],
          answer: 'c (Ralf, 58)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Hilft die Mietpreisbremse gegen steigende Mieten?',
            cards: [
              {
                key: 'a',
                title: 'Miriam (29)',
                meta: 'Kommentar a',
                de: 'Ohne die Mietpreisbremse wären Erzieherinnen, Pflegekräfte und Studierende längst komplett aus den Innenstädten verdrängt worden. Sie verschafft normalen Haushalten zumindest eine wichtige Atempause. Damit die Regelung noch zuverlässiger wirkt, sollten Vermieter bei bewussten Verstößen allerdings spürbare Bußgelder zahlen müssen, statt bloß die Differenz zurückzuerstatten.',
                marks: [
                  ['verschafft normalen Haushalten zumindest eine wichtige Atempause', 'clue'],
                  ['sollten Vermieter bei bewussten Verstößen allerdings spürbare Bußgelder zahlen müssen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jörg (49)',
                meta: 'Kommentar b',
                de: 'Ich vermiete zwei geerbte Altbauwohnungen und habe die Miete in zehn Jahren kein einziges Mal stark erhöht. Mich treiben jedoch die komplizierten Ausnahmeregelungen und die ständigen neuen Nachweispflichten in den Wahnsinn. Am Ende verkaufen viele faire Privatvermieter frustriert an große anonyme Konzerne – genau das Gegenteil dessen, was die Politik eigentlich erreichen wollte.',
                marks: [
                  ['die komplizierten Ausnahmeregelungen und die ständigen neuen Nachweispflichten', 'clue'],
                  ['verkaufen viele faire Privatvermieter frustriert an große anonyme Konzerne', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Ralf (58)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Die Mietpreisbremse bekämpft bloß das Symptom und schafft keine einzige zusätzliche Wohnung. Wenn Investoren nicht mehr verlässlich kalkulieren können, ob sich ein Neubau überhaupt rechnet, bleiben Bauprojekte in der Schublade – und am Ende stehen noch mehr Wohnungssuchende auf immer längeren Wartelisten.',
                marks: [
                  ['schafft keine einzige zusätzliche Wohnung', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Selina (26)',
                meta: 'Kommentar d',
                de: 'Als ich für meinen ersten Job in eine neue Stadt zog, lag meine Kaltmiete deutlich über dem gesetzlichen Limit. Trotzdem habe ich mich in den ersten Monaten nicht getraut, meinen neuen Vermieter offiziell zu rügen, aus Angst vor Streit im Haus. Statt das Risiko allein auf junge Mieter abzuwälzen, bräuchte es ein automatisches städtisches Mietkataster, das unzulässige Verträge direkt prüft.',
                marks: [
                  ['nicht getraut, meinen neuen Vermieter offiziell zu rügen, aus Angst vor Streit im Haus', 'clue'],
                  ['ein automatisches städtisches Mietkataster, das unzulässige Verträge direkt prüft', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Dieter (64)',
                meta: 'Kommentar e',
                de: 'Ich bin vor acht Jahren ganz bewusst aufs Land gezogen und habe meine Entscheidung noch keinen Tag bereut. In meinem kleinen Garten wachsen im Sommer Tomaten und Himbeeren, und statt Straßenlärm höre ich morgens nur die Vögel. Den Stress der Großstadt muss ich mir im Ruhestand wirklich nicht mehr antun.',
                marks: [
                  ['ganz bewusst aufs Land gezogen', 'trap'],
                  ['statt Straßenlärm höre ich morgens nur die Vögel', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Karim (35)',
                meta: 'Kommentar f',
                de: 'Das größte Problem der Mietpreisbremse ist gar nicht ihre Idee, sondern ein riesiges Schlupfloch: Immer mehr Vermieter stellen ein billiges Bett und einen Schreibtisch in die Wohnung und bieten sie als „möbliertes Wohnen auf Zeit“ an. Dadurch umgehen sie jede Obergrenze legal. Solange der Gesetzgeber diese Lücke nicht konsequent schließt, läuft das ganze Gesetz vielerorts ins Leere.',
                marks: [
                  ['als „möbliertes Wohnen auf Zeit“ an. Dadurch umgehen sie jede Obergrenze legal', 'answer'],
                  ['Solange der Gesetzgeber diese Lücke nicht konsequent schließt', 'clue'],
                ],
              },
              {
                key: 'g',
                title: 'Anja (43)',
                meta: 'Kommentar g',
                de: 'Eine Preisgrenze allein kann den Markt höchstens etwas abbremsen, aber niemals dauerhaft heilen. Sinnvoll wird die Mietpreisbremse erst dann, wenn Bund und Kommunen parallel massiv Geld in den Bau eigener städtischer und genossenschaftlicher Wohnungen stecken. Nur ein starker öffentlicher Bestand verschiebt langfristig das Machtverhältnis zugunsten der Mieterinnen.',
                marks: [
                  ['Eine Preisgrenze allein kann den Markt höchstens etwas abbremsen', 'clue'],
                  ['wenn Bund und Kommunen parallel massiv Geld in den Bau eigener städtischer und genossenschaftlicher Wohnungen stecken', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Tobias (38)',
                meta: 'Kommentar h',
                de: 'Statt immer nur über strengere Verbote zu streiten, sollten wir stärker auf positive Anreize und regionale Entlastung setzen: Wer langfristig faire Mieten garantiert, sollte spürbare Steuervorteile erhalten. Gleichzeitig müssen wir die Regionalbahnen ins Umland so dicht takten, dass kleinere Nachbarstädte endlich echte Alternativen zum teuren Stadtzentrum werden.',
                marks: [
                  ['Wer langfristig faire Mieten garantiert, sollte spürbare Steuervorteile erhalten', 'answer'],
                  ['die Regionalbahnen ins Umland so dicht takten, dass kleinere Nachbarstädte endlich echte Alternativen zum teuren Stadtzentrum werden', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer befürchtet, dass bürokratische Auflagen faire private Kleinvermieter zum Verkauf an Großkonzerne drängen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Ralf' },
              { key: 'd', label: 'd', text: 'Selina' },
              { key: 'e', label: 'e', text: 'Dieter' },
              { key: 'f', label: 'f', text: 'Karim' },
              { key: 'g', label: 'g', text: 'Anja' },
              { key: 'h', label: 'h', text: 'Tobias' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vermieter-Perspektive-Suche',
              en: 'Small-landlord angle match',
              ne: 'साना घरधनीको दृष्टिकोण पहिचान',
            },
            evidence: 'Mich treiben jedoch die komplizierten Ausnahmeregelungen und die ständigen neuen Nachweispflichten in den Wahnsinn. Am Ende verkaufen viele faire Privatvermieter frustriert an große anonyme Konzerne',
            explain: {
              en: 'Jörg (b), who rents out two inherited flats fairly, warns that complex paperwork drives small private landlords to sell out to large corporate investors.',
              ne: 'झन्झटिलो कागजी नियमले गर्दा इमानदार साना घरधनीहरू वाक्क भएर ठूला कम्पनीलाई घर बेच्न बाध्य भएको चिन्ता Jörg (b) ले व्यक्त गरेका छन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer fordert das Schließen rechtlicher Lücken bei kurzzeitig vermieteten möblierten Wohnungen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Ralf' },
              { key: 'd', label: 'd', text: 'Selina' },
              { key: 'e', label: 'e', text: 'Dieter' },
              { key: 'f', label: 'f', text: 'Karim' },
              { key: 'g', label: 'g', text: 'Anja' },
              { key: 'h', label: 'h', text: 'Tobias' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Gesetzes-Kritik-Unterschied (a vs. f)',
              en: 'Fines vs. loophole split',
              ne: 'जरिवाना र कानुनी छिद्र छुट्याउने जाल',
            },
            evidence: 'bieten sie als „möbliertes Wohnen auf Zeit“ an. Dadurch umgehen sie jede Obergrenze legal. Solange der Gesetzgeber diese Lücke nicht konsequent schließt',
            explain: {
              en: 'Karim (f) focuses specifically on landlords dodging the rent brake by adding cheap furniture and listing flats as temporary furnished rentals.',
              ne: 'सस्तो फर्निचर राखेर “möbliertes Wohnen auf Zeit” का नाममा भाडा सीमा छल्ने कानुनी छिद्र बन्द गर्नुपर्छ भन्ने माग Karim (f) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer befürwortet die Mietpreisbremse zum Schutz normaler Einkommen und verlangt höhere Strafen bei Verstößen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Ralf' },
              { key: 'd', label: 'd', text: 'Selina' },
              { key: 'e', label: 'e', text: 'Dieter' },
              { key: 'f', label: 'f', text: 'Karim' },
              { key: 'g', label: 'g', text: 'Anja' },
              { key: 'h', label: 'h', text: 'Tobias' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Strafen-vs.-Kontrolle-Falle (a vs. d)',
              en: 'Fines vs. registry check',
              ne: 'जरिवाना र दर्ता जाँच छुट्याउने जाल',
            },
            evidence: 'Sie verschafft normalen Haushalten zumindest eine wichtige Atempause. Damit die Regelung noch zuverlässiger wirkt, sollten Vermieter bei bewussten Verstößen allerdings spürbare Bußgelder zahlen müssen',
            explain: {
              en: 'Miriam (a) supports the rent brake to keep central districts accessible for nurses, educators, and students, and calls for noticeable fines on deliberate violators.',
              ne: 'नर्स, शिक्षक र विद्यार्थीलाई सहरमै बस्न सघाउने यो नियमको समर्थन गर्दै नियम मिच्नेलाई कडा जरिवाना लगाउनुपर्छ भन्ने धारणा Miriam (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schlägt steuerliche Anreize für faire Mieten sowie bessere Zugverbindungen ins Umland vor?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Ralf' },
              { key: 'd', label: 'd', text: 'Selina' },
              { key: 'e', label: 'e', text: 'Dieter' },
              { key: 'f', label: 'f', text: 'Karim' },
              { key: 'g', label: 'g', text: 'Anja' },
              { key: 'h', label: 'h', text: 'Tobias' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Umland-vs.-Landleben-Falle (e vs. h)',
              en: 'Commuter-rail vs. rural-retirement trap',
              ne: 'क्षेत्रीय रेल र गाउँको अवकाश जीवन छुट्याउने जाल',
            },
            evidence: 'Wer langfristig faire Mieten garantiert, sollte spürbare Steuervorteile erhalten. Gleichzeitig müssen wir die Regionalbahnen ins Umland so dicht takten, dass kleinere Nachbarstädte endlich echte Alternativen zum teuren Stadtzentrum werden.',
            explain: {
              en: 'Dieter (e) merely enjoys his quiet village garden, whereas Tobias (h) proposes tax incentives for fair rents plus denser regional rail links to surrounding towns.',
              ne: 'Dieter (e) ले त आफ्नो गाउँको बगैँचाको मात्र कुरा गरेका छन्; उचित भाडामा कर छुट र छेउछाउका सहरमा छिटो रेल चलाउने सुझाव Tobias (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer hat aus Sorge vor Konflikten auf eine Beschwerde verzichtet und wünscht sich behördliche Kontrollen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Ralf' },
              { key: 'd', label: 'd', text: 'Selina' },
              { key: 'e', label: 'e', text: 'Dieter' },
              { key: 'f', label: 'f', text: 'Karim' },
              { key: 'g', label: 'g', text: 'Anja' },
              { key: 'h', label: 'h', text: 'Tobias' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Konkretes-Erlebnis-Match',
              en: 'Personal-hesitation anecdote match',
              ne: 'व्यक्तिगत अनुभव पहिचान',
            },
            evidence: 'habe ich mich in den ersten Monaten nicht getraut, meinen neuen Vermieter offiziell zu rügen, aus Angst vor Streit im Haus. ... bräuchte es ein automatisches städtisches Mietkataster, das unzulässige Verträge direkt prüft.',
            explain: {
              en: 'Selina (d) explains that she did not dare challenge her excessive rent out of fear of trouble with her landlord and calls for an automatic municipal rent registry.',
              ne: 'घरबेटीसँग झगडा पर्ने डरले सुरुमा उजुरी गर्न नसकेको र नगरपालिकाले नै स्वतः करार जाँच्ने प्रणाली बनाउनुपर्ने कुरा Selina (d) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer hält die Mietpreisbremse nur in Kombination mit starkem öffentlichem und genossenschaftlichem Neubau für wirksam?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Ralf' },
              { key: 'd', label: 'd', text: 'Selina' },
              { key: 'e', label: 'e', text: 'Dieter' },
              { key: 'f', label: 'f', text: 'Karim' },
              { key: 'g', label: 'g', text: 'Anja' },
              { key: 'h', label: 'h', text: 'Tobias' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Ausschluss (Dieter e)',
              en: 'Off-topic comment elimination',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Sinnvoll wird die Mietpreisbremse erst dann, wenn Bund und Kommunen parallel massiv Geld in den Bau eigener städtischer und genossenschaftlicher Wohnungen stecken.',
            explain: {
              en: 'Anja (g) argues that price caps only work alongside heavy public investment in municipal and cooperative housing. (Dieter e is the unused off-topic distractor about gardening in retirement.)',
              ne: 'सरकारी र सहकारी आवास निर्माणमा ठूलो लगानी सँगै लगे मात्र भाडा सीमा प्रभावकारी हुन्छ भन्ने धारणा Anja (g) को हो। (Dieter e बाँकी रहने प्रसंगबाहिरको कमेन्ट हो।)',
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
          'Sie lesen Auszüge aus der Haus- und Nutzungsordnung einer Wohnungsbaugenossenschaft. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Haus- und Nutzungsordnung der Wohnungsbaugenossenschaft Stadtpark eG (Auszug)',
            subhead: 'Verbindliche Regeln für ein rücksichtsvolles Zusammenleben in allen Wohnanlagen der Genossenschaft',
            paragraphs: [
              {
                de: '(28) · Im Interesse einer guten Nachbarschaft gilt in allen Wohngebäuden eine allgemeine Nachtruhe von zweiundzwanzig bis sieben Uhr sowie eine Mittagsruhe von dreizehn bis fünfzehn Uhr. Lärmintensive Haushaltsgeräte wie Waschmaschinen, Staubsauger oder Bohrmaschinen dürfen ausschließlich außerhalb dieser Zeiten betrieben werden. Das Spielen von Musikinstrumenten ist außerhalb der Ruhezeiten bis zu neunzig Minuten täglich zulässig; private Feiern mit erhöhter Lautstärke sind mindestens achtundvierzig Stunden vorher durch einen freundlichen Aushang im Hausflur anzukündigen.',
                marks: [
                  ['eine allgemeine Nachtruhe von zweiundzwanzig bis sieben Uhr sowie eine Mittagsruhe von dreizehn bis fünfzehn Uhr', 'answer'],
                  ['Das Spielen von Musikinstrumenten ist außerhalb der Ruhezeiten bis zu neunzig Minuten täglich zulässig', 'answer'],
                  ['private Feiern mit erhöhter Lautstärke', 'trap'],
                  ['durch einen freundlichen Aushang im Hausflur anzukündigen', 'clue'],
                ],
              },
              {
                de: '(29) · Treppenhäuser, Hausflure und Kellergänge dienen im Notfall als behördlich vorgeschriebene Flucht- und Rettungswege und müssen daher jederzeit vollständig freigehalten werden. Das dauerhafte Abstellen von Schuhschränken, Sperrmüll, Kinderfahrrädern oder Paketen vor den Wohnungstüren ist aus Brandschutzgründen untersagt; zusammenklappbare Kinderwagen oder Rollatoren dürfen nur vorübergehend abgestellt werden, sofern eine Durchgangsbreite von mindestens einem Meter verbleibt. Gemeinschaftliche Waschküchen und der begrünte Innenhof sind nach jeder Nutzung sauber zu hinterlassen.',
                marks: [
                  ['Treppenhäuser, Hausflure und Kellergänge dienen im Notfall als behördlich vorgeschriebene Flucht- und Rettungswege', 'answer'],
                  ['Kinderfahrrädern', 'trap'],
                  ['Gemeinschaftliche Waschküchen und der begrünte Innenhof sind nach jeder Nutzung sauber zu hinterlassen', 'answer'],
                ],
              },
              {
                de: '(30) · Gäste, die sich länger als sechs aufeinanderfolgende Wochen in einer Genossenschaftswohnung aufhalten, sind dem Vorstand formlos schriftlich anzuzeigen. Eine vorübergehende Untervermietung einzelner Zimmer oder der gesamten Wohnung – etwa während eines Auslandssemesters oder eines auswärtigen Praktikums – bedarf der vorherigen schriftlichen Zustimmung der Genossenschaft. Die gewerbliche Kurzzeitvermietung an wechselnde Feriengäste über Online-Portale ist grundsätzlich unzulässig und kann nach einmaliger Abmahnung zur Kündigung des Nutzungsvertrags führen.',
                marks: [
                  ['Gäste, die sich länger als sechs aufeinanderfolgende Wochen in einer Genossenschaftswohnung aufhalten, sind dem Vorstand formlos schriftlich anzuzeigen', 'answer'],
                  ['Eine vorübergehende Untervermietung einzelner Zimmer oder der gesamten Wohnung', 'answer'],
                  ['zur Kündigung des Nutzungsvertrags führen', 'trap'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Untervermietung, längerer Besuch und Anzeigepflichten' },
              { key: 'b', de: 'Verbot von Haustieren und privaten Feiern in den Wohnungen' },
              { key: 'c', de: 'Berechnung der Heizkosten und jährliche Nebenkostenabrechnung' },
              { key: 'd', de: 'Haftung bei Diebstahl abgestellter Fahrräder im Innenhof' },
              { key: 'e', de: 'Ruhezeiten, Musizieren und Rücksichtnahme auf die Nachbarschaft' },
              { key: 'f', de: 'Kündigungsfristen und Rückzahlung der Genossenschaftsanteile' },
              { key: 'g', de: 'Nutzung von Treppenhäusern, Kellergängen und Gemeinschaftsflächen' },
              { key: 'h', de: 'Müllentsorgung, Sperrmülltermine und Pflege der Vorgärten' },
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
              de: 'Verbot-Verdrehung-Falle („private Feiern“)',
              en: 'False-ban distractor trap',
              ne: 'गलत निषेध शब्दको जाल',
            },
            evidence: 'allgemeine Nachtruhe von zweiundzwanzig bis sieben Uhr sowie eine Mittagsruhe von dreizehn bis fünfzehn Uhr ... Spielen von Musikinstrumenten ist außerhalb der Ruhezeiten bis zu neunzig Minuten täglich zulässig',
            explain: {
              en: 'Section (28) regulates quiet hours, appliance noise, daily music practice, and notifying neighbors before parties—matching heading e. Heading b falsely claims private parties and pets are banned.',
              ne: 'अनुच्छेद (28) ले शान्त समय, बाजा बजाउने अवधि र छिमेकीप्रतिको सम्मान समेट्छ (शीर्षक e)। शीर्षक b ले निजी पार्टी र घरपालुवा जनावर निषेध भनी झुक्याउँछ।',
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
            answer: 'g',
            trapTag: {
              de: 'Einzelwort-Falle („Fahrräder & Innenhof“)',
              en: 'Single-keyword trap (bikes & courtyard)',
              ne: 'एउटा शब्दमा झुक्किने जाल (साइकल र आँगन)',
            },
            evidence: 'Treppenhäuser, Hausflure und Kellergänge dienen im Notfall als behördlich vorgeschriebene Flucht- und Rettungswege ... Gemeinschaftliche Waschküchen und der begrünte Innenhof sind nach jeder Nutzung sauber zu hinterlassen.',
            explain: {
              en: 'Section (29) covers keeping staircases, hallways, and basement corridors unobstructed plus keeping shared laundry rooms and courtyards tidy (heading g). Heading d invents theft liability.',
              ne: 'अनुच्छेद (29) ले भर्‍याङ, कोरिडोर, बेसमेन्ट र साझा लुगा धुने कोठा तथा आँगन प्रयोगको नियम बताउँछ (शीर्षक g)। शीर्षक d मा चोरीको जिम्मेवारी थपिएको छ जुन पाठमा छैन।',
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
              de: 'Schlusswort-Falle („Kündigung“)',
              en: 'Final-word trap (termination)',
              ne: 'अन्तिम शब्द “Kündigung” को जाल',
            },
            evidence: 'Gäste, die sich länger als sechs aufeinanderfolgende Wochen in einer Genossenschaftswohnung aufhalten, sind dem Vorstand formlos schriftlich anzuzeigen. Eine vorübergehende Untervermietung einzelner Zimmer oder der gesamten Wohnung',
            explain: {
              en: 'Section (30) covers reporting long stays (>6 weeks), getting written permission to sublet, and banning holiday rentals—matching heading a. Heading f latches onto “Kündigung” and invents share refunds.',
              ne: 'अनुच्छेद (30) ले ६ हप्ताभन्दा लामो पाहुना जानकारी, कोठा सबलेट (Untervermietung) र सूचना दायित्व समेट्छ (शीर्षक a)। शीर्षक f ले अन्तिमको “Kündigung” शब्द समातेर झुक्याउँछ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Stadtmagazin zum Thema „Wohnraum in Großstädten – neue Wohnformen gegen die Wohnungsnot“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu neuen Wohnformen (z. B. Mehrgenerationenhäuser, Wohnen für Hilfe oder genossenschaftliches Wohnen).',
            en: 'State your own opinion on new housing models (e.g. multigenerational homes, housing-for-help, or cooperative living).',
            ne: 'नयाँ बसोबास मोडलहरू (जस्तै बहुपुस्ते घर, सहयोगका बदला कोठा वा सहकारी आवास) बारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum bezahlbarer Wohnraum in vielen Großstädten immer knapper wird.',
            en: 'Give reasons why affordable housing is becoming ever scarcer in many big cities.',
            ne: 'धेरै ठूला सहरमा सस्तो र किफायती घर-कोठा किन घट्दै गइरहेका छन् कारणहरू दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, die angespannte Lage auf dem Wohnungsmarkt zu entschärfen.',
            en: 'Name other ways to ease pressure on the tight housing market.',
            ne: 'बढ्दो आवास समस्या कम गर्ने अरू उपायहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser weiteren Möglichkeiten.',
            en: 'Explain the advantages of those other approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points developed with concrete housing examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph structure with varied B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको संरचना र “Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate subordinate-clause verb-final order (“da”, “weil”, “indem”, “sodass”), clean case endings, and reliable passive/infinitive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Topic-specific B2 housing vocabulary (“Wohnraumknappheit”, “Zuzug”, “Umnutzung”, “soziale Durchmischung”, “Leerstand”) instead of repeating “teuer / gut / groß”.',
            ne: '“teuer / gut / groß” नदोहोर्‍याई “Wohnraumknappheit”, “Umnutzung”, “soziale Durchmischung” जस्ता सटीक B2 शब्दावली।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `Angesichts rasant steigender Mieten halte ich neue Wohnformen wie Mehrgenerationenhäuser, Wohnungsgenossenschaften oder „Wohnen für Hilfe“ für eine ausgesprochen sinnvolle Antwort auf die Wohnungsnot. Sie schaffen nicht nur bezahlbaren Wohnraum für junge und ältere Menschen, sondern stärken zugleich den oft verlorenen Zusammenhalt in anonymen Großstädten.

Dass günstige Wohnungen dennoch immer knapper werden, hat mehrere handfeste Ursachen. Einerseits ziehen weiterhin tausende Studierende und Fachkräfte in urbane Zentren, während hohe Zinsen und Baukosten den sozialen Neubau spürbar bremsen; andererseits bleiben zahlreiche große Wohnungen unterbelegt, weil ein Umzug für ältere Menschen finanziell oft teurer wäre als der alte Mietvertrag.

Neben neuen Wohnkonzepten sollten Städte daher weitere wirksame Maßnahmen ergreifen. Kommunen könnten beispielsweise leerstehende Büroetagen gezielt zu Wohnungen umbauen, städtische Grundstücke im Erbbaurecht an Genossenschaften vergeben und den schnellen Regionalverkehr ins Umland konsequent ausbauen.

Der große Vorteil dieser Ansätze besteht darin, dass vorhandene Gebäude klimafreundlich weitergenutzt werden und dauerhaft faire Mieten entstehen, statt Spekulation zu fördern. Gleichzeitig entlasten schnelle Bahnverbindungen die Innenstädte spürbar. Zusammenfassend lässt sich die Wohnungskrise nur durch eine kluge Kombination aus gemeinschaftlichem Wohnen und aktiver Stadtpolitik lösen.`,
          marks: [
            ['halte ich neue Wohnformen wie Mehrgenerationenhäuser, Wohnungsgenossenschaften oder „Wohnen für Hilfe“ für eine ausgesprochen sinnvolle Antwort', 'answer'],
            ['Einerseits ziehen weiterhin tausende Studierende und Fachkräfte in urbane Zentren', 'answer'],
            ['andererseits bleiben zahlreiche große Wohnungen unterbelegt', 'answer'],
            ['Neben neuen Wohnkonzepten sollten Städte daher weitere wirksame Maßnahmen ergreifen', 'clue'],
            ['leerstehende Büroetagen gezielt zu Wohnungen umbauen, städtische Grundstücke im Erbbaurecht an Genossenschaften vergeben und den schnellen Regionalverkehr ins Umland konsequent ausbauen', 'answer'],
            ['dass vorhandene Gebäude klimafreundlich weitergenutzt werden und dauerhaft faire Mieten entstehen', 'answer'],
            ['Zusammenfassend lässt sich die Wohnungskrise nur durch eine kluge Kombination', 'clue'],
          ],
          why: {
            en: '175 words. Gives each of the 4 bullets its own well-proportioned paragraph, combines strong B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Neben … daher”, “Zusammenfassend”) with sharp housing vocabulary (“Wohnungsnot”, “unterbelegt”, “Erbbaurecht”, “Spekulation”), and ends with a decisive takeaway.',
            ne: '१७५ शब्द। चारै बुँदालाई बराबर अनुच्छेदमा बाँडिएको छ, “Einerseits … andererseits”, “Neben … daher” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक आवास शब्दावलीको प्रयोगले लेखलाई उत्कृष्ट बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde neue Wohnformen in Großstädten sehr gut, weil heute fast alle Wohnungen viel zu teuer sind. Besonders für junge Leute und Familien ist das ein großes Problem.

Es gibt zu wenig Wohnungen, weil immer mehr Menschen in der Stadt arbeiten wollen und alles teurer wird. Viele Leute suchen monatelang ein Zimmer und finden nichts.

Man kann auch mehr neue Häuser bauen oder leere Büros nutzen. Das ist gut, weil dann mehr Menschen eine Wohnung haben und die Preise vielleicht etwas fallen. Ich hoffe, die Politik macht bald mehr dagegen.`,
          marks: [
            ['Ich finde neue Wohnformen in Großstädten sehr gut', 'trap'],
            ['weil immer mehr Menschen in der Stadt arbeiten wollen', 'clue'],
            ['Man kann auch mehr neue Häuser bauen oder leere Büros nutzen', 'trap'],
            ['Das ist gut, weil dann mehr Menschen eine Wohnung haben', 'trap'],
          ],
          why: {
            en: 'Only 90 words (well below the 150-word B2 expectation), repeats basic A2/B1 phrases (“sehr gut”, “Leute”, “teuer”), leaves bullets 3 and 4 underdeveloped without concrete mechanisms or ecological/social benefits, and relies almost entirely on flat “weil”-clauses.',
            ne: 'जम्मा ९० शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “sehr gut / Leute / teuer” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य बनावट B1 तहभन्दा माथि उठेको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Budget 4 paragraphs', ne: '१. ४ अनुच्छेदको योजना बनाउनुहोस्' },
            en: 'Reserve ~42–46 words per bullet from the start so you hit 170–185 words cleanly with zero skipped points.',
            ne: 'सुरुमै हरेक बुँदालाई ~४२–४६ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १७०–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Pair B2 connectors', ne: '२. B2 संयोजक जोड्नुहोस्' },
            en: 'Upgrade flat “und / weil” strings to “Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus”, and “Zusammenfassend”.',
            ne: 'साधारण “und / weil” को सट्टा “Angesichts …”, “Einerseits … andererseits”, “Darüber hinaus” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Audit endings', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Use the final 5 minutes to count words (>150), verify verb-final order after “weil / dass / obwohl”, and check noun capitalization.',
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
          'Sie wohnen zur Miete in einer Zweizimmerwohnung, die von der Hausverwaltung Bergmann & Partner betreut wird (Ansprechpartnerin: Frau Claudia Richter). Seit vier Tagen ist mitten im kalten November die Heizung in Ihrer gesamten Wohnung komplett ausgefallen, und die Raumtemperatur liegt nur noch bei fünfzehn Grad. Trotz Ihres Telefonanrufs vor zwei Tagen hat sich bisher kein Handwerker bei Ihnen gemeldet. Schreiben Sie eine formelle E-Mail an Frau Richter. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie um einen verbindlichen, zeitnahen Reparaturtermin und kündigen Sie für die Dauer des Ausfalls eine angemessene Mietminderung an.',
            en: 'Request a firm, prompt repair appointment and announce an appropriate rent reduction for the outage period. (Scrambled — put this 3rd, right after explaining the impact!)',
            ne: 'मर्मतको छिटो र पक्का मिति माग्नुहोस् र हिटर नचलेको अवधिको उचित भाडा कटौतीको जानकारी दिनुहोस्। (क्रम नमिलेको कार्ड — असर बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Bitten Sie höflich um eine verbindliche schriftliche Rückmeldung bis zum kommenden Tag.',
            en: 'Politely ask for a written confirmation by tomorrow. (Put this 4th, right before signing off!)',
            ne: 'भोलिसम्म लिखित जवाफ पठाउन शिष्टतापूर्वक अनुरोध गर्नुहोस्। (अन्त्यमा चौथो नम्बरमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (vollständiger Heizungsausfall in Ihrer Wohnung seit vier Tagen).',
            en: 'State why you are writing (complete heating failure in your flat for four days). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य विषय (चार दिनदेखि कोठाको हिटर पूरै बन्द भएको) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Beschreiben Sie die konkreten Folgen im Alltag und erwähnen Sie Ihre bisher erfolglose telefonische Meldung.',
            en: 'Describe the daily impact (15°C rooms) and mention your unanswered phone report two days ago. (Put this 2nd, right after the occasion!)',
            ne: 'दैनिक जीवनमा परेको असर र दुई दिनअघिको फोनपछि पनि कोही नआएको उल्लेख गर्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards addressed with clear dates, room temperature, and legal-polite tone. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, असर र फोन, मर्मत मिति र भाडा कटौती, भोलिसम्म जवाफ) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Unscrambled into logical formal flow (Betreff → Anrede → Mängelanzeige → Folgen/Vorgeschichte → Reparaturtermin & Mietminderung → Rückmeldungsfrist → Grußformel).',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → सम्बोधन → समस्या → असर → मर्मत मिति र भाडा कटौती → भोलिसम्मको म्याद → बिदाइ)।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after greeting comma, and accurate passive / modal verb structures.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको सानो अक्षर नियम र शुद्ध व्याकरण।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal tenant-law phrasing (“Heizungsausfall”, “Raumtemperatur”, “Fachbetrieb beauftragen”, “angemessene Mietminderung vorbehalten”).',
            ne: 'औपचारिक भाडा-कानुन शब्दावली (“Heizungsausfall”, “Fachbetrieb”, “angemessene Mietminderung”, “Rückmeldung”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Dringende Mängelanzeige – Anhaltender Heizungsausfall, Wohnung 2. OG links

Sehr geehrte Frau Richter,

ich wende mich heute schriftlich an Sie, da die Heizung in meiner gesamten Zweizimmerwohnung nun bereits seit vier Tagen vollständig ausgefallen ist.

Obwohl ich den Schaden schon vor zwei Tagen telefonisch bei Ihrem Büro gemeldet habe, hat bislang leider kein Fachbetrieb Kontakt mit mir aufgenommen. Bei den derzeitigen Novembertemperaturen ist die Raumtemperatur auf fünfzehn Grad gesunken, sodass ein normales Wohnen und Arbeiten kaum noch möglich ist.

Ich bitte Sie daher dringend, umgehend einen verbindlichen Reparaturtermin mit einem Heizungsinstallateur zu veranlassen. Zudem behalte ich mir für die Dauer des Ausfalls eine angemessene Mietminderung vor.

Bitte senden Sie mir bis spätestens morgen eine kurze schriftliche Rückmeldung zum weiteren Vorgehen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Dringende Mängelanzeige – Anhaltender Heizungsausfall, Wohnung 2. OG links', 'clue'],
            ['da die Heizung in meiner gesamten Zweizimmerwohnung nun bereits seit vier Tagen vollständig ausgefallen ist', 'answer'],
            ['Obwohl ich den Schaden schon vor zwei Tagen telefonisch bei Ihrem Büro gemeldet habe', 'answer'],
            ['ist die Raumtemperatur auf fünfzehn Grad gesunken', 'clue'],
            ['umgehend einen verbindlichen Reparaturtermin mit einem Heizungsinstallateur zu veranlassen', 'answer'],
            ['behalte ich mir für die Dauer des Ausfalls eine angemessene Mietminderung vor', 'answer'],
            ['bis spätestens morgen eine kurze schriftliche Rückmeldung', 'answer'],
          ],
          why: {
            en: '126 words. Cleanly reorders the 4 scrambled cards (Card 3 → Card 4 → Card 1 → Card 2), opens with an unmistakable Betreff including flat location, stays firm yet diplomatic (“behalte ich mir … vor” instead of angry threats), and sets a clear next-day deadline.',
            ne: '१२६ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → १ → २) मिलाइएको छ, फ्ल्याट नम्बरसहितको स्पष्ट Betreff छ, रिसाउनुको सट्टा शिष्ट कानुनी भाषा (“behalte ich mir … vor”) र भोलिसम्मको स्पष्ट समयसीमा राखिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Richter,

bitte schicken Sie mir sofort einen Handwerker, sonst zahle ich nächsten Monat gar keine Miete mehr! Antworten Sie mir morgen per E-Mail. Ich schreibe Ihnen, weil meine Heizung seit vier Tagen kaputt ist. Es ist sehr kalt in der Wohnung und ich habe schon mal angerufen, aber niemand kam.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Richter', 'trap'],
            ['sonst zahle ich nächsten Monat gar keine Miete mehr!', 'trap'],
            ['Antworten Sie mir morgen per E-Mail', 'trap'],
            ['weil meine Heizung seit vier Tagen kaputt ist', 'clue'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 55 words (dangerously close to the 50-word zero-point cutoff!). Copies the scrambled card order blindly (threatening and demanding a reply before stating the problem!), uses casual “Hallo / Viele Grüße”, omits a Betreff, and replaces polite “Mietminderung” with an aggressive threat to withhold all rent.',
            ne: 'जम्मा ५५ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा समस्या नबताउँदै धम्की दिइएको छ, औपचारिक कार्यालयमा “Hallo / Viele Grüße” चलाइएको छ, Betreff छुटेको छ र पूरै भाडा नतिर्ने आक्रामक धम्की दिइएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 note cards (1 Issue → 2 Impact & prior call → 3 Repair date & rent reduction → 4 Reply deadline) before writing.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम राख्नुहोस् (१ समस्या → २ असर र फोन → ३ मर्मत मिति र भाडा कटौती → ४ जवाफ म्याद)।',
          },
          {
            label: { en: '2. Stay firm yet polite', ne: '२. दृढ तर शिष्ट भाषा लेख्नुहोस्' },
            en: 'Never threaten aggressively — use diplomatic B2 tenant phrasing (“behalte ich mir eine angemessene Mietminderung vor”).',
            ne: 'रिसाएर धम्की नदिनुहोस् — शिष्ट औपचारिक भाषा (“behalte ich mir eine angemessene Mietminderung vor”) प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Verify “Betreff:”, “Sehr geehrte Frau …,”, lowercase first word after the comma, 115–135 words, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,”, कमा (,) पछि सानो अक्षर, ११५–१३५ शब्द र “Mit freundlichen Grüßen” + पूरा नाम जाँच्नुहोस्।',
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
        promptTitle: 'Thema: Wohnformen für Studierende und Berufseinsteiger – WG, Wohnheim, Wohnen für Hilfe oder eigene Wohnung?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie verschiedene Wohnformen für Studierende und junge Berufstätige.',
            cue: 'WG · Studierendenwohnheim · Wohnen für Hilfe · eigene Einzimmerwohnung',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Wohnformen ausführlicher (Ablauf, Kosten, Alltag und praktische Erfahrungen).',
            cue: 'Fokus: zum Beispiel „Wohnen für Hilfe“ mit älteren Gastgebern',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen der gewählten Wohnform sachlich gegeneinander ab.',
            cue: 'Einerseits (geringe Kosten, Sprach- und Kulturaustausch) … andererseits (feste Pflichten, weniger Spontaneität)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Was passiert eigentlich bei „Wohnen für Hilfe“, wenn man sich nach ein paar Wochen mit den älteren Gastgebern doch nicht gut versteht?',
            en: 'Thanks for your clear talk! What actually happens in “Housing for Help” if you don’t get along well with the older hosts after a few weeks?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! “Wohnen für Hilfe” मा केही हप्तापछि वृद्ध घरधनीसँग कुरा मिलेन भने के हुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Wie möchten Sie selbst nach Abschluss Ihres Studiums am liebsten wohnen – lieber weiter in einer Gemeinschaft oder in einer eigenen Wohnung?',
            en: 'How would you personally prefer to live after finishing your studies — still in a shared setup or in an apartment of your own?',
            ne: 'पढाइ सकेपछि तपाईं आफैँ कसरी बस्न रुचाउनुहुन्छ — अरूसँगै मिलेर कि आफ्नै छुट्टै फ्ल्याटमा?',
          },
          {
            speaker: 'Prüfer (Herr Neumann)',
            gender: 'male',
            de: 'Was könnten Universitäten und Städte Ihrer Meinung nach konkret tun, um die Wohnungssuche besonders für internationale Studierende zu erleichtern?',
            en: 'In your view, what concrete steps could universities and cities take to make apartment hunting easier especially for international students?',
            ne: 'तपाईंको विचारमा युनिभर्सिटी र सहरहरूले विशेष गरी विदेशी विद्यार्थीलाई कोठा खोज्न सजिलो बनाउन के ठोस कदम चाल्न सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem heutigen Vortrag möchte ich das Thema „Wohnformen für Studierende und Berufseinsteiger“ vorstellen. Wer zum Studium oder für den ersten Job in eine neue Stadt zieht, steht vor einer wichtigen Wahl: Sehr verbreitet sind klassische Wohngemeinschaften, Zimmer in öffentlichen Studierendenwohnheimen, eigene kleine Einzimmerwohnungen oder das noch weniger bekannte Modell „Wohnen für Hilfe“.',
            marks: [
              ['In meinem heutigen Vortrag möchte ich das Thema', 'clue'],
              ['klassische Wohngemeinschaften, Zimmer in öffentlichen Studierendenwohnheimen, eigene kleine Einzimmerwohnungen oder das noch weniger bekannte Modell „Wohnen für Hilfe“', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer beschreiben möchte ich das Modell „Wohnen für Hilfe“, das immer mehr deutsche Hochschulstädte anbieten. Dabei stellen ältere Menschen mit viel freiem Platz ein Zimmer kostenlos zur Verfügung. Im Gegenzug zahlen die Studierenden lediglich ihre anteiligen Nebenkosten und helfen pro Quadratmeter Wohnfläche genau eine Stunde im Monat im Alltag – etwa beim Einkaufen, Kochen, bei der Gartenarbeit oder beim Einrichten des Smartphones. Für mich als Studentin aus Nepal erinnert dieses generationenübergreifende Miteinander angenehm an das gemeinsame Familienleben zu Hause.',
            marks: [
              ['Genauer beschreiben möchte ich das Modell „Wohnen für Hilfe“', 'clue'],
              ['zahlen die Studierenden lediglich ihre anteiligen Nebenkosten und helfen pro Quadratmeter Wohnfläche genau eine Stunde im Monat im Alltag', 'answer'],
              ['erinnert dieses generationenübergreifende Miteinander angenehm an das gemeinsame Familienleben zu Hause', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Wohnform. Ein enormer Vorteil ist offensichtlich die finanzielle Entlastung, denn man spart in Großstädten leicht vierhundert bis fünfhundert Euro pro Monat. Außerdem gewinnt man echte Herzlichkeit im Alltag und übt ganz nebenbei flüssiges Alltagsdeutsch. Auf der anderen Seite bringt das Modell gewisse Grenzen mit sich: Man übernimmt verlässliche zeitliche Pflichten und kann aus Rücksicht auf die Gastgeber natürlich nicht ständig spontane WG-Partys feiern. Zusammenfassend ist „Wohnen für Hilfe“ eine großartige Lösung für aufgeschlossene Menschen, die Gemeinschaft schätzen. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Wohnform', 'clue'],
              ['Ein enormer Vorteil ist offensichtlich die finanzielle Entlastung', 'answer'],
              ['Auf der anderen Seite bringt das Modell gewisse Grenzen mit sich', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Was passiert eigentlich bei „Wohnen für Hilfe“, wenn man sich nach ein paar Wochen mit den älteren Gastgebern doch nicht gut versteht?',
            marks: [
              ['wenn man sich nach ein paar Wochen mit den älteren Gastgebern doch nicht gut versteht', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr berechtigte Frage, denn genau davor haben viele am Anfang Respekt. Zum Glück lässt einen die Vermittlungsstelle dabei nicht allein: Zum einen werden alle Aufgaben und Grenzen vorab schriftlich festgehalten, und zum anderen gibt es eine unverbindliche Kennenlernphase. Sollte es dennoch menschlich nicht passen, vermitteln die Beraterinnen zunächst ein klärendes Gespräch und helfen im Ernstfall bei einem fairen Wechsel in ein anderes Zimmer.',
            marks: [
              ['Das ist eine sehr berechtigte Frage', 'clue'],
              ['werden alle Aufgaben und Grenzen vorab schriftlich festgehalten, und zum anderen gibt es eine unverbindliche Kennenlernphase', 'answer'],
              ['vermitteln die Beraterinnen zunächst ein klärendes Gespräch', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Wie möchten Sie selbst nach Abschluss Ihres Studiums am liebsten wohnen – lieber weiter in einer Gemeinschaft oder in einer eigenen Wohnung?',
            marks: [
              ['lieber weiter in einer Gemeinschaft oder in einer eigenen Wohnung', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Mit dem Berufseinstieg würde ich mir tatsächlich gern ein wenig mehr Rückzugsraum wünschen, besonders an langen Arbeitstagen. Ganz isoliert in einem anonymen Hochhaus möchte ich jedoch auch nicht leben. Meine Idealvorstellung wäre deshalb eine kleine eigene Zweizimmerwohnung in einem genossenschaftlichen Haus mit freundlicher Nachbarschaft und einem gemeinsamen Innenhof – so verbindet man persönliche Ruhe mit sozialer Nähe.',
            marks: [
              ['würde ich mir tatsächlich gern ein wenig mehr Rückzugsraum wünschen', 'clue'],
              ['eine kleine eigene Zweizimmerwohnung in einem genossenschaftlichen Haus mit freundlicher Nachbarschaft und einem gemeinsamen Innenhof', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only crisp keywords during the 15-minute prep—reading full sentences lowers your Delivery score. Clearly signpost every section (“Genauer beschreiben möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer both partner and examiner follow-ups in 3 well-connected sentences.',
          ne: '१५ मिनेट तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरा वाक्य हेरेर पढे प्रस्तुति अंक घट्छ। हरेक खण्ड परिवर्तन स्पष्ट संकेत शब्दले बताउनुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा ३ स्पष्ट वाक्यमा जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword blocks for your Teil 1 talk and protect 7 minutes to outline your Teil 2 debate.',
            ne: 'भाग १ का ४ बुँदाको खाका बनाउन ८ मिनेट दिनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost aloud', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Name every transition clearly so examiners hear all 4 required steps effortlessly without needing to prompt you.',
            ne: 'हरेक मोडमा स्पष्ट संकेत शब्द बोल्नुहोस् ताकि परीक्षकले चारै चरण सजिलै पहिल्याउन सकून्।',
          },
          {
            label: { en: '3. Answer both Qs fully', ne: '३. दुवै प्रश्नको पूरा जवाफ दिनुहोस्' },
            en: 'Acknowledge each question naturally (“Das ist eine sehr berechtigte Frage …”) and support your stance with one concrete detail.',
            ne: 'हरेक प्रश्नलाई सहजै स्वीकारेर (“Das ist eine sehr berechtigte Frage …”) एउटा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten Städte kurzzeitige Ferienvermietungen von Privatwohnungen über Online-Plattformen streng verbieten?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn klar Stellung, ob kurzzeitige Ferienvermietungen regulärer Wohnungen streng verboten werden sollten.',
            cue: 'Meiner Überzeugung nach … / Ein generelles Verbot halte ich für überzogen …',
          },
          {
            head: '2. Wohnraumschutz (Pro)',
            prompt: 'Kommerzielle Vermietung entzieht dem angespannten Markt tausende Wohnungen · steigende Mieten · Unruhe im Hausflur durch wechselnde Gäste.',
            cue: 'Zweckentfremdung & Nachbarschaftsfrieden',
          },
          {
            head: '3. Privates Zubrot & Tourismus (Kontra)',
            prompt: 'Normale Bewohnerinnen vermieten ihre Wohnung im eigenen Urlaub zur Entlastung · Reisende beleben lokale Cafés und kleine Läden.',
            cue: 'Gelegentliche Untervermietung & lokale Wirtschaft',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Argumente Ihres Partners auf und entwickeln Sie in der letzten Minute eine faire, kontrollierbare Regelung.',
            cue: 'Registrierungsnummer · Tagesobergrenze · Plattform-Pflicht',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber ein pauschales Verbot trifft doch auch völlig normale Mieterinnen, die ihre Wohnung einfach für zwei Wochen im Sommerurlaub weitervermieten, um sich die eigene Reise leisten zu können!',
            en: 'But a blanket ban also hurts totally normal tenants who just rent out their flat for two weeks during summer vacation to afford their own trip!',
            ne: 'तर पूरै प्रतिबन्ध लगाउँदा त गर्मी बिदामा दुई हप्ता बाहिर जाँदा खर्च उठाउन आफ्नो कोठा दिने सामान्य भाडावाललाई पनि मर्का पर्छ नि!',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Außerdem profitieren doch viele kleine Bäckereien, Cafés und Museen abseits der Hotelzonen davon, wenn Reisende direkt in normalen Stadtvierteln übernachten.',
            en: 'Besides, many small bakeries, cafés, and museums outside hotel districts benefit when travelers stay right in regular neighborhoods.',
            ne: 'साथै, होटल क्षेत्रबाहिरका साना बेकरी, क्याफे र म्युजियमलाई पनि सामान्य टोलमा पाहुना बस्दा फाइदा पुग्छ नि।',
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Selbst wenn eine Stadt strenge Ausnahmen und Tagesgrenzen beschließt: Wie lässt sich das bei knappem Personal in den Behörden überhaupt wirksam kontrollieren?',
            en: 'Even if a city adopts strict exceptions and day caps, how can understaffed municipal offices actually enforce them?',
            ne: 'सहरले दिनको सीमा र नियम बनाए पनि, कर्मचारी कम भएका सरकारी कार्यालयले त्यसको प्रभावकारी अनुगमन कसरी गर्न सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Fangen wir gern direkt mit unserer Streitfrage an. Ich spreche mich klar für strenge Verbote gegen die gewerbliche Kurzzeitvermietung regulärer Wohnungen aus. In angespannten Großstädten werden tausende dringend benötigte Familien- und Studierendenwohnungen faktisch in kleine Hotels umgewandelt, was die Mieten für Einheimische weiter in die Höhe treibt und den Zusammenhalt im Haus zerstört.',
            marks: [
              ['Ich spreche mich klar für strenge Verbote gegen die gewerbliche Kurzzeitvermietung regulärer Wohnungen aus', 'answer'],
              ['was die Mieten für Einheimische weiter in die Höhe treibt', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Gegen professionelle Investoren, die ganze Häuser nur für Touristen aufkaufen, habe ich natürlich auch etwas einzuwenden. Ein pauschales Verbot halte ich aber für deutlich überzogen. Viele ganz normale Berufstätige vermieten ihre eigene Wohnung einfach für zwei Wochen während ihres Urlaubs, um die steigenden Lebenshaltungskosten abzufedern – und kleine Cafés im Viertel freuen sich über die Gäste.',
            marks: [
              ['Ein pauschales Verbot halte ich aber für deutlich überzogen', 'clue'],
              ['vermieten ihre eigene Wohnung einfach für zwei Wochen während ihres Urlaubs', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen absolut nachvollziehbaren Unterschied an – niemand möchte Menschen bestrafen, die ihren eigenen Erstwohnsitz im Sommerurlaub kurz teilen. Das eigentliche Problem sind jedoch Anbieter, die leere Wohnungen dreihundert Tage im Jahr an wechselnde Reisende vergeben. Dann klappern jedes Wochenende Rollkoffer durch das Treppenhaus, und am Ende ziehen alte Nachbarn entnervt weg.',
            marks: [
              ['Da sprichst du einen absolut nachvollziehbaren Unterschied an', 'clue'],
              ['Anbieter, die leere Wohnungen dreihundert Tage im Jahr an wechselnde Reisende vergeben', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Stimmt, gegen solche versteckten Dauerhotels muss eine Stadt vorgehen. Allerdings habe ich große Zweifel an der praktischen Umsetzung: Wenn wir einerseits Urlaubsvermietungen erlauben und andererseits Dauervermietung verbieten, wer soll tausende Online-Anzeigen kontrollieren? Die kommunalen Wohnungsämter sind doch schon jetzt hoffnungslos überlastet.',
            marks: [
              ['Allerdings habe ich große Zweifel an der praktischen Umsetzung', 'clue'],
              ['wer soll tausende Online-Anzeigen kontrollieren', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genau da sehe ich einen sehr praktikablen Kompromiss, den einige europäische Städte bereits testen: Kommerzielle Ferienvermietungen regulärer Wohnungen bleiben strikt untersagt, aber wer seinen eigenen Hauptwohnsitz besitzt oder mit Erlaubnis mietet, darf ihn bis zu dreißig Tage pro Jahr im Urlaub untervermieten. Entscheidend ist eine digitale Registrierungsnummer, und die Online-Plattformen werden gesetzlich verpflichtet, jedes Inserat ohne gültige Nummer oder nach dem dreißigsten Buchungstag automatisch zu sperren.',
            marks: [
              ['Genau da sehe ich einen sehr praktikablen Kompromiss', 'clue'],
              ['darf ihn bis zu dreißig Tage pro Jahr im Urlaub untervermieten', 'answer'],
              ['eine digitale Registrierungsnummer, und die Online-Plattformen werden gesetzlich verpflichtet, jedes Inserat ohne gültige Nummer oder nach dem dreißigsten Buchungstag automatisch zu sperren', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das überzeugt mich vollständig! Wenn die Plattformen selbst das automatische Limit durchsetzen müssen, werden die städtischen Ämter entlastet, faire Urlaubsvermietungen bleiben legal und Wohnraum bleibt für echte Bewohnerinnen geschützt. Halten wir genau diese Lösung gemeinsam fest.',
            marks: [
              ['Das überzeugt mich vollständig', 'clue'],
              ['Halten wir genau diese Lösung gemeinsam fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction scores come from reacting directly to your partner’s last objection (“Da sprichst du einen absolut nachvollziehbaren Unterschied an …”) and crafting a realistic policy compromise instead of repeating one rigid slogan.',
          ne: 'साथीको भर्खरैको आपत्ति समातेर (“Da sprichst du einen absolut nachvollziehbaren Unterschied an …”) जवाफ फर्काए र एउटै हठ दोहोर्‍याउनुको सट्टा व्यावहारिक सम्झौता निकाले B2 Interaction मा उत्कृष्ट अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong reasons for your stance, 2 counter-arguments your partner will likely raise, and 1 workable compromise.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns to 30–40 seconds: validate part of your partner’s point first, then introduce your nuanced counterpoint.',
            ne: 'एक पालो ३०–४० सेकेन्ड बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क जोड्नुहोस्।',
          },
          {
            label: { en: '3. Seal the compromise', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, propose a concrete middle ground (e.g. 30-day cap + automatic platform check) so both speakers close decisively.',
            ne: 'चौथो मिनेटतिर स्पष्ट बीचको समाधान (जस्तै ३० दिनको सीमा र प्लेटफर्म जाँच) राखेर बहस सँगै टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_06
