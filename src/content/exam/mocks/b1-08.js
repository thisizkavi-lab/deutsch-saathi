// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 08 · Reisen & Tourismus).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_08 = {
  id: 'b1-08',
  level: 'b1',
  title: 'Übungssatz 08 · Reisen & Tourismus',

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
          'Sie hören nun fünf kurze Alltags- und Ansagetexte rund um das Thema Reisen. Jeder Text wird zweimal abgespielt. Lösen Sie zu jedem Text zwei Aufgaben: Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach die passende Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Im Nachtzug nach Wien kann man einfach ohne Reservierung einen Liegeplatz bekommen.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wo können Reisende kurzfristig noch einen Sitzplatz buchen?',
            options: [
              { key: 'a', text: 'Direkt beim Zugpersonal am Gleis.' },
              { key: 'b', text: 'Nur über das Reisebüro im Stadtzentrum.' },
              { key: 'c', text: 'In der Bahn-App bis zehn Minuten vor Abfahrt.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Berger (ReiseSchutz Plus)',
                gender: 'female',
                de: 'Guten Tag, Herr Vogt, hier spricht Anke Berger von Ihrer Versicherung ReiseSchutz Plus. Sie haben uns gestern wegen Ihrer Alleinreise nach Portugal geschrieben und gefragt, ob Sie noch eine zusätzliche Krankenversicherung brauchen.',
                marks: [
                  ['zusätzliche Krankenversicherung', 'clue'],
                ],
              },
              {
                speaker: 'Frau Berger (ReiseSchutz Plus)',
                gender: 'female',
                de: 'Da kann ich Sie beruhigen: In Ihrem bestehenden Basis-Vertrag sind notwendige Arzt- und Krankenhauskosten im Ausland bereits komplett abgedeckt. Sie müssen also keinen zweiten Gesundheitstarif abschließen.',
                marks: [
                  ['sind notwendige Arzt- und Krankenhauskosten im Ausland bereits komplett abgedeckt', 'answer'],
                  ['keinen zweiten Gesundheitstarif abschließen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Berger (ReiseSchutz Plus)',
                gender: 'female',
                de: 'Anders sieht es beim Gepäck aus: Ein Diebstahl aus dem Zug ist im Basis-Tarif nicht enthalten, sondern erst im Komfort-Paket für vierzehn Euro extra. Falls Sie das wünschen, müssen Sie dafür nicht extra in unsere Filiale kommen und auch nicht am Flughafen suchen – Sie können das Paket noch bis vierundzwanzig Stunden vor Ihrer Abreise ganz bequem in unserem Online-Portal dazubuchen. Gute Reise!',
                marks: [
                  ['nicht extra in unsere Filiale kommen', 'trap'],
                  ['nicht am Flughafen suchen', 'trap'],
                  ['noch bis vierundzwanzig Stunden vor Ihrer Abreise ganz bequem in unserem Online-Portal dazubuchen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Die Basis-Reiseversicherung von Herrn Vogt bezahlt im Notfall Arztkosten im Ausland.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bestätigungs-Prüfung',
                  en: 'Direct-Confirmation Check',
                  ne: 'सीधा पुष्टि जाँच',
                },
                evidence: 'sind notwendige Arzt- und Krankenhauskosten im Ausland bereits komplett abgedeckt',
                explain: {
                  en: 'Ms. Berger reassures him right away: necessary doctor and hospital costs abroad are already fully covered in his basic plan.',
                  ne: 'बर्गरले सीधै ढुक्क पार्छिन् कि विदेशमा आवश्यक डाक्टर र अस्पताल खर्च उनको आधारभूत बीमामै पूरै समेटिएको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie kann Herr Vogt den Schutz für sein Gepäck dazubuchen?',
                options: [
                  { key: 'a', label: 'a', text: 'Er muss persönlich einen Vertrag in der Filiale unterschreiben.' },
                  { key: 'b', label: 'b', text: 'Er kann das Paket bis einen Tag vor der Abreise im Internet buchen.' },
                  { key: 'c', label: 'c', text: 'Er bucht den Schutz erst kurz vor dem Abflug am Flughafen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeitangaben-Paraphrase',
                  en: 'Time-Unit Paraphrase (24 Std. = 1 Tag)',
                  ne: 'समय एकाइ रूपान्तरण (२४ घण्टा = १ दिन)',
                },
                evidence: 'Sie können das Paket noch bis vierundzwanzig Stunden vor Ihrer Abreise ganz bequem in unserem Online-Portal dazubuchen',
                explain: {
                  en: '24 hours before departure equals one day ahead, via the online portal. Going to the branch office and booking at the airport are both ruled out.',
                  ne: 'उडानभन्दा २४ घण्टाअगाडि अनलाइन पोर्टलबाट थप्न मिल्छ (२४ घण्टा = १ दिन)। शाखा अफिस जान वा एयरपोर्टमा खोज्न पर्दैन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Liebe Fahrgäste im EuroCity von München Richtung Innsbruck und Bozen! Wegen kurzfristiger Signalbauarbeiten vor Rosenheim erreichen wir den Grenzbahnhof Kufstein heute leider mit etwa fünfzehn Minuten Verspätung.',
                marks: [
                  ['fünfzehn Minuten Verspätung', 'clue'],
                ],
              },
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Für alle Reisenden mit Anschluss haben wir aber eine gute Nachricht: Da viele Ausflügler umsteigen möchten, wartet der Anschlusszug nach Kitzbühel ausnahmsweise zehn Minuten auf uns. Sie müssen beim Aussteigen auf Gleis eins also nicht rennen.',
                marks: [
                  ['wartet der Anschlusszug nach Kitzbühel ausnahmsweise zehn Minuten auf uns', 'answer'],
                  ['auf Gleis eins', 'trap'],
                ],
              },
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Noch eine Information zur Verpflegung: Unser Speisewagen im Wagen sieben bleibt wegen einer defekten Kaffeemaschine leider geschlossen, weshalb es heute keine warmen Gerichte gibt. Stattdessen fahren meine Kolleginnen und Kollegen mit einem mobilen Verkaufswagen durch die Wagen drei bis sechs und bieten frischen Kaffee, Kaltgetränke sowie Laugenbrezeln an.',
                marks: [
                  ['Speisewagen im Wagen sieben bleibt wegen einer defekten Kaffeemaschine leider geschlossen', 'trap'],
                  ['mit einem mobilen Verkaufswagen durch die Wagen drei bis sechs und bieten frischen Kaffee, Kaltgetränke sowie Laugenbrezeln an', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Der Anschlusszug in Kufstein fährt heute ohne die verspäteten Fahrgäste ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verspätungs-Ausnahme-Falle',
                  en: 'Delay-Exception Trap',
                  ne: 'ढिलाइको अपवाद जाल',
                },
                evidence: 'wartet der Anschlusszug nach Kitzbühel ausnahmsweise zehn Minuten auf uns',
                explain: {
                  en: 'Even though the train is delayed, the conductor shares good news: the connecting train to Kitzbühel waits ten minutes for them as an exception.',
                  ne: 'ट्रेन ढिलो भए पनि कित्सबुहेल जाने कनेक्सन ट्रेनले अपवादका रूपमा १० मिनेट पर्खन्छ भन्ने खुसीको खबर सुनाइन्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo bekommen die Reisenden heute im Zug etwas zu trinken?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Speisewagen in Wagen sieben.' },
                  { key: 'b', label: 'b', text: 'Kostenlos am Bahnsteig in Rosenheim.' },
                  { key: 'c', label: 'c', text: 'Bei einem mobilen Verkaufswagen im Zug.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Stattdessen-Falle',
                  en: 'Instead-Of Trap',
                  ne: '"त्यसको सट्टा" जाल',
                },
                evidence: 'mit einem mobilen Verkaufswagen durch die Wagen drei bis sechs und bieten frischen Kaffee, Kaltgetränke sowie Laugenbrezeln an',
                explain: {
                  en: 'The dining car in carriage 7 is closed due to a broken coffee machine; instead ("Stattdessen"), staff roll a mobile snack trolley through carriages 3 to 6.',
                  ne: 'डिब्बा ७ को डाइनिङ कार बन्द छ; त्यसको सट्टा कर्मचारीले ट्रली ("mobilen Verkaufswagen") घुमाएर कफी र चिसो पेय बेच्छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Hey Katja! Hast du für unseren Kurztrip nach Prag eigentlich schon das günstige Hostel direkt neben der Altstadt gebucht?',
                marks: [
                  ['das günstige Hostel direkt neben der Altstadt', 'trap'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Ich wollte es gestern festmachen, aber dann habe ich die Bewertungen gelesen: Viele Gäste schreiben, dass dort bis spät in die Nacht extrem laute Reisegruppen feiern. Deshalb habe ich lieber eine ruhige Ferienwohnung im Stadtteil Vinohrady reserviert.',
                marks: [
                  ['habe ich lieber eine ruhige Ferienwohnung im Stadtteil Vinohrady reserviert', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Oh, Vinohrady soll total schön sein! Ist das nicht weit weg vom Zentrum und deutlich teurer als ein Schlafsaal?',
                marks: [
                  ['weit weg vom Zentrum', 'trap'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Überhaupt nicht! Mit der Straßenbahn brauchen wir höchstens zwölf Minuten bis ins Zentrum. Und weil wir zu viert reisen, kostet die Wohnung pro Person fast dasselbe – außerdem haben wir eine eigene Küche und können uns dort morgens ganz entspannt selbst Frühstück kochen, statt jeden Tag im teuren Touristen-Café zu sitzen.',
                marks: [
                  ['Mit der Straßenbahn brauchen wir höchstens zwölf Minuten', 'clue'],
                  ['können uns dort morgens ganz entspannt selbst Frühstück kochen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Katja hat für die Reise nach Prag Betten in einem Hostel gebucht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Plan-vs.-Entscheidung-Falle',
                  en: 'Plan vs. Final-Choice Trap',
                  ne: 'सोच र अन्तिम निर्णयको जाल',
                },
                evidence: 'habe ich lieber eine ruhige Ferienwohnung im Stadtteil Vinohrady reserviert',
                explain: {
                  en: 'Katja thought about booking the hostel, but bad noise reviews made her reserve a quiet holiday apartment instead ("lieber eine ruhige Ferienwohnung").',
                  ne: 'काट्याले सुरुमा होस्टेल बुक गर्न खोजेकी थिइन्, तर हल्लाको रिभ्यु पढेर त्यसको सट्टा शान्त अपार्टमेन्ट बुक गरिन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Warum findet Katja die Ferienwohnung für ihre Gruppe besonders praktisch?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie können sich morgens selbst ihr Essen zubereiten.' },
                  { key: 'b', label: 'b', text: 'Sie liegt direkt neben dem Hauptbahnhof.' },
                  { key: 'c', label: 'c', text: 'Sie ist nur halb so teuer wie ein Bett im Schlafsaal.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Detail-Vergleichs-Falle',
                  en: 'Detail-Comparison Trap',
                  ne: 'विवरण तुलनाको जाल',
                },
                evidence: 'können uns dort morgens ganz entspannt selbst Frühstück kochen',
                explain: {
                  en: 'Having their own kitchen lets them cook breakfast themselves ("selbst Frühstück kochen"). It costs almost the same per person (not half), and it is 12 minutes by tram from the center.',
                  ne: 'आफ्नै भान्सा भएकाले बिहान आरामले आफैँ नास्ता बनाउन मिल्छ। मूल्य आधा सस्तो होइन, लगभग उस्तै पर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Reisetipp für das kommende Wochenende bei Radio Frankenwelle: Wer die historische Altstadt von Rothenburg ob der Tauber besuchen möchte, sollte seinen Ausflug diesen Sommer etwas klüger planen.',
                marks: [
                  ['Rothenburg ob der Tauber', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Zwischen elf und fünfzehn Uhr drängen sich in den schmalen Fachwerkgassen oft tausende Tagesbesucher aus großen Reisebussen. Ab halb sechs sind die großen Tagesgruppen wieder abgefahren und die Gassen deutlich ruhiger – perfekt für Fotos ohne Gedränge.',
                marks: [
                  ['Zwischen elf und fünfzehn Uhr drängen sich', 'trap'],
                  ['Ab halb sechs sind die großen Tagesgruppen wieder abgefahren und die Gassen deutlich ruhiger', 'answer'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Weil die Stadt außerdem nachhaltiges Reisen fördern will, gibt es ein neues Dankeschön für Bahnreisende: Wer ein gültiges Bahnticket vorzeigt, darf um siebzehn Uhr dreißig kostenlos an einer einstündigen Stadtführung teilnehmen. Der Eintritt in die Museen kostet allerdings weiterhin den normalen Preis.',
                marks: [
                  ['Wer ein gültiges Bahnticket vorzeigt, darf um siebzehn Uhr dreißig kostenlos an einer einstündigen Stadtführung teilnehmen', 'answer'],
                  ['Eintritt in die Museen kostet allerdings weiterhin den normalen Preis', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Am späten Nachmittag ist die Altstadt von Rothenburg weniger voll als über Mittag.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Tageszeit-Kontrast',
                  en: 'Time-of-Day Contrast',
                  ne: 'दिनको समय तुलना',
                },
                evidence: 'Ab halb sechs sind die großen Tagesgruppen wieder abgefahren und die Gassen deutlich ruhiger',
                explain: {
                  en: 'Midday (11:00–15:00) is packed with bus tours, whereas by 17:30 the big groups have left and the lanes are much quieter ("deutlich ruhiger").',
                  ne: 'दिउँसो ११ देखि ३ बजेसम्म भिड हुन्छ, तर साढे ५ बजेपछि ठूला समूह फर्किसक्ने भएकाले गल्लीहरू निकै शान्त हुन्छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Welchen Vorteil bekommen Gäste, die mit dem Zug anreisen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie zahlen keinen Eintritt in den Museen der Stadt.' },
                  { key: 'b', label: 'b', text: 'Sie können am späten Nachmittag umsonst an einer Stadtführung teilnehmen.' },
                  { key: 'c', label: 'c', text: 'Sie dürfen kostenlos mit dem Reisebus durch die Altstadt fahren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Allerdings-Falle',
                  en: 'However-Limit Trap',
                  ne: '"तर" सीमाको जाल',
                },
                evidence: 'Wer ein gültiges Bahnticket vorzeigt, darf um siebzehn Uhr dreißig kostenlos an einer einstündigen Stadtführung teilnehmen',
                explain: {
                  en: 'Showing a valid train ticket gives a free one-hour guided walk at 17:30 ("kostenlos" = umsonst). Museums explicitly still charge full admission.',
                  ne: 'रेल टिकट देखाएमा साँझ ५:३० को एक घण्टे सहर घुमाइ निःशुल्क मिल्छ। संग्रहालयको टिकटमा भने सामान्य शुल्क नै लाग्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Rezeption (Hostel Hafenblick)',
                gender: 'female',
                de: 'Hallo Alina, hier ist das Team vom Hostel Hafenblick in Hamburg! Wir bestätigen dir gern noch einmal dein Bett im ruhigen Vier-Bett-Frauenzimmer ab diesem Freitag.',
                marks: [
                  ['Hostel Hafenblick in Hamburg', 'clue'],
                ],
              },
              {
                speaker: 'Rezeption (Hostel Hafenblick)',
                gender: 'female',
                de: 'Unser regulärer Check-in beginnt zwar erst um fünfzehn Uhr, deinen Rucksack kannst du aber bereits ab neun Uhr morgens kostenlos in unserem Gepäckraum abstellen, falls dein Zug früher ankommt.',
                marks: [
                  ['regulärer Check-in beginnt zwar erst um fünfzehn Uhr', 'trap'],
                  ['deinen Rucksack kannst du aber bereits ab neun Uhr morgens kostenlos in unserem Gepäckraum abstellen', 'answer'],
                ],
              },
              {
                speaker: 'Rezeption (Hostel Hafenblick)',
                gender: 'female',
                de: 'Noch ein kurzer Hinweis fürs Packen: Frische Bettwäsche liegt selbstverständlich ohne Aufpreis auf deinem Bett bereit. Ein großes Handtuch kannst du gegen drei Euro an der Rezeption leihen, falls du keines einpacken möchtest. Das Frühstücksbuffet lässt sich morgens spontan für acht Euro dazubuchen. Bis Freitag!',
                marks: [
                  ['Frische Bettwäsche liegt selbstverständlich ohne Aufpreis auf deinem Bett bereit', 'answer'],
                  ['Handtuch kannst du gegen drei Euro', 'trap'],
                  ['Frühstücksbuffet lässt sich morgens spontan für acht Euro dazubuchen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Alina darf ihren Rucksack schon vor dem offiziellen Check-in im Hostel abstellen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zwar-Aber-Falle',
                  en: 'Although-But Check',
                  ne: '"यति भए पनि" संरचना जाँच',
                },
                evidence: 'deinen Rucksack kannst du aber bereits ab neun Uhr morgens kostenlos in unserem Gepäckraum abstellen',
                explain: {
                  en: 'Check-in starts at 15:00, yet guests can drop off backpacks for free in the luggage room starting at 9:00 a.m.',
                  ne: 'चेक-इन दिउँसो ३ बजे सुरु भए पनि बिहान ९ बजेदेखि नै झोला निःशुल्क राख्न मिल्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was ist im Übernachtungspreis des Hostels bereits inbegriffen?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Frühstücksbuffet am Morgen.' },
                  { key: 'b', label: 'b', text: 'Ein großes Handtuch für die Dusche.' },
                  { key: 'c', label: 'c', text: 'Die Bettwäsche für das Bett.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Inklusive-vs.-Aufpreis-Falle',
                  en: 'Included vs. Extra-Fee Trap',
                  ne: 'मूल्य भित्र र बाहिरको जाल',
                },
                evidence: 'Frische Bettwäsche liegt selbstverständlich ohne Aufpreis auf deinem Bett bereit',
                explain: {
                  en: 'Fresh bed linen is included at no extra cost ("ohne Aufpreis"). Towels cost 3 € to rent and breakfast is 8 € extra.',
                  ne: 'सफा तन्ना र सिरानीको खोल थप शुल्कबिना ("ohne Aufpreis") समावेश छ। तौलियालाई ३ युरो र नास्तालाई ८ युरो छुट्टै लाग्छ।',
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
          'Sie hören nun eine Begrüßung und Reiseinformation eines Reiseleiters am Hauptbahnhof München vor einer langsamen Bahnreise durch die Alpen. Sie hören diesen Text nur EINMAL. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert die gemeinsame Bahnreise durch die Alpen?',
          options: [
            { key: 'a', text: 'Fünf Tage.' },
            { key: 'b', text: 'Drei Tage.' },
            { key: 'c', text: 'Sieben Tage.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Begrüßung am Bahnhof',
            turns: [
              {
                speaker: 'Herr Seidel (Reiseleiter)',
                gender: 'male',
                de: 'Guten Morgen zusammen und herzlich willkommen zu unserer fünftägigen Genuss-Bahnreise durch die Alpen! Ich bin Thomas Seidel und begleite Sie von München über Tirol bis ins schweizerische Engadin – ganz bewusst ohne Hektik und komplett ohne Flugzeug oder Reisebus.',
                marks: [
                  ['fünftägigen Genuss-Bahnreise durch die Alpen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Seidel (Reiseleiter)',
                gender: 'male',
                de: 'Gleich zu Beginn ein wichtiger Punkt, der vielen Sorgen macht: Ihr großes Gepäck müssen Sie beim Umsteigen in die kleinen Regionalzüge nicht selbst schleppen! Ein zuverlässiger Gepäckdienst holt alle großen Koffer gleich hier am Treffpunkt ab und bringt sie direkt in Ihre jeweiligen Unterkünfte. Sie nehmen im Zug also nur einen leichten Tagesrucksack mit.',
                marks: [
                  ['nicht selbst schleppen', 'trap'],
                  ['Ein zuverlässiger Gepäckdienst holt alle großen Koffer gleich hier am Treffpunkt ab und bringt sie direkt in Ihre jeweiligen Unterkünfte', 'answer'],
                ],
              },
              {
                speaker: 'Herr Seidel (Reiseleiter)',
                gender: 'male',
                de: 'Für unseren zweiten Reisetag morgen gibt es leider eine kleine Programmänderung. Wegen starker Windböen fällt die geplante Bootsfahrt auf dem Bergsee aus und wird auf Donnerstag verschoben. Stattdessen fahren wir morgen Vormittag hinauf zu einer traditionellen Almkäserei und machen danach eine gemütliche, flache Wanderung mit Blick aufs Tal.',
                marks: [
                  ['geplante Bootsfahrt auf dem Bergsee aus und wird auf Donnerstag verschoben', 'trap'],
                  ['Stattdessen fahren wir morgen Vormittag hinauf zu einer traditionellen Almkäserei und machen danach eine gemütliche, flache Wanderung', 'answer'],
                ],
              },
              {
                speaker: 'Herr Seidel (Reiseleiter)',
                gender: 'male',
                de: 'Noch ein paar Worte zu unseren Unterkünften und Mahlzeiten: Wir übernachten bewusst nicht in riesigen Kettenhotels, sondern in kleinen familiären Pensionen ganz in der Nähe der Bahnhöfe. Das Frühstück ist überall im Preis enthalten. Mittags gibt es absichtlich kein festes Gruppenmenü und auch keine Lunchpakete – Sie haben jeweils zwei Stunden freie Zeit, um selbst eine Bäckerei, einen Wochenmarkt oder ein kleines Café vor Ort zu entdecken.',
                marks: [
                  ['absichtlich kein festes Gruppenmenü und auch keine Lunchpakete', 'trap'],
                  ['Sie haben jeweils zwei Stunden freie Zeit, um selbst eine Bäckerei, einen Wochenmarkt oder ein kleines Café vor Ort zu entdecken', 'answer'],
                ],
              },
              {
                speaker: 'Herr Seidel (Reiseleiter)',
                gender: 'male',
                de: 'In Ihrer blauen Reisemappe finden Sie außerdem Ihre persönliche Alpen-Bahnkarte. Damit fahren Sie während der gesamten fünf Tage nicht nur kostenlos in unseren Zügen, sondern auch in allen städtischen Straßenbahnen und regionalen Buslinien unserer Etappenorte. Bitte denken Sie aber daran: Für private Bergbahnen und Seilbahnen hinauf auf die Gipfel gilt die Karte nicht kostenlos – dort erhalten Sie lediglich zwanzig Prozent Ermäßigung.',
                marks: [
                  ['städtischen Straßenbahnen und regionalen Buslinien', 'trap'],
                  ['Für private Bergbahnen und Seilbahnen hinauf auf die Gipfel gilt die Karte nicht kostenlos', 'answer'],
                ],
              },
              {
                speaker: 'Herr Seidel (Reiseleiter)',
                gender: 'male',
                de: 'Da wir übermorgen die Grenze zur Schweiz überqueren, halten Sie bitte Ihren gültigen Personalausweis oder Reisepass sowie die Karte Ihrer Auslandskrankenversicherung griffbereit. Kontrollen im Zug sind dort keine Seltenheit.',
                marks: [
                  ['Auslandskrankenversicherung griffbereit', 'clue'],
                ],
              },
              {
                speaker: 'Herr Seidel (Reiseleiter)',
                gender: 'male',
                de: 'Und falls sich unterwegs jemand verlaufen sollte oder ein Zug ausfällt: Meine direkte Notfallnummer steht gut lesbar auf der Rückseite Ihres gelben Namensschilds – Sie müssen also nicht erst im Fahrplan oder in alten E-Mails suchen. Unser Zug steht ab neun Uhr dreißig auf Gleis elf bereit. Ich wünsche uns allen wunderbare Tage!',
                marks: [
                  ['Meine direkte Notfallnummer steht gut lesbar auf der Rückseite Ihres gelben Namensschilds', 'answer'],
                  ['nicht erst im Fahrplan oder in alten E-Mails suchen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie wird das große Reisegepäck der Gruppe transportiert?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle Teilnehmenden tragen ihre Koffer selbst in die Regionalzüge.' },
                  { key: 'b', label: 'b', text: 'Ein Gepäckdienst liefert die Koffer direkt in die Unterkünfte.' },
                  { key: 'c', label: 'c', text: 'Die großen Koffer bleiben im Schließfach am Münchner Hauptbahnhof.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Service-Verständnis',
                  en: 'Service-Detail Check',
                  ne: 'सेवा विवरण जाँच',
                },
                evidence: 'Ein zuverlässiger Gepäckdienst holt alle großen Koffer gleich hier am Treffpunkt ab und bringt sie direkt in Ihre jeweiligen Unterkünfte',
                explain: {
                  en: 'A luggage courier picks up big suitcases at the meeting point and takes them straight to the guesthouses, so travelers only carry a light daypack.',
                  ne: 'ठूला सुटकेस बोकेर हिँड्नुपर्दैन; लगेज सेवाले सीधै बस्ने होटल/पेन्सनसम्म पुर्‍याइदिन्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was unternimmt die Gruppe morgen statt der Bootsfahrt?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verbringt den ganzen Vormittag im Heimatmuseum.' },
                  { key: 'b', label: 'b', text: 'Sie reist wegen des Sturms direkt weiter in die Schweiz.' },
                  { key: 'c', label: 'c', text: 'Sie besucht eine Käserei in den Bergen und macht eine leichte Wanderung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Programmänderungs-Falle',
                  en: 'Schedule-Swap Trap',
                  ne: 'कार्यक्रम परिवर्तनको जाल',
                },
                evidence: 'Stattdessen fahren wir morgen Vormittag hinauf zu einer traditionellen Almkäserei und machen danach eine gemütliche, flache Wanderung',
                explain: {
                  en: 'Because of strong winds, the boat trip moves to Thursday. Tomorrow instead they visit a mountain cheese dairy and walk an easy flat trail.',
                  ne: 'तीव्र हावाका कारण डुङ्गा यात्रा बिहीबार सरेको छ; भोलिचाहिँ पहाडी चीज डेरी घुमेर सजिलो पैदल यात्रा गरिनेछ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wie ist das Mittagessen während der Reise organisiert?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Gäste suchen sich in ihrer freien Zeit selbst etwas aus.' },
                  { key: 'b', label: 'b', text: 'Die Gruppe isst täglich ein festes Menü im Hotel.' },
                  { key: 'c', label: 'c', text: 'Alle bekommen morgens fertige Lunchpakete für den Zug.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kein-Und-Auch-Keine-Falle',
                  en: 'Double-Negation Trap',
                  ne: 'दोहोरो अस्वीकारको जाल',
                },
                evidence: 'Sie haben jeweils zwei Stunden freie Zeit, um selbst eine Bäckerei, einen Wochenmarkt oder ein kleines Café vor Ort zu entdecken',
                explain: {
                  en: 'Both fixed group menus and lunch packs are explicitly ruled out; guests get two free hours at midday to pick a local bakery, market, or café on their own.',
                  ne: 'न फिक्स ग्रुप मेनु छ न लन्च प्याकेट — दिउँसो २ घण्टा फुर्सदमा पाहुनाले आफैँ बेकरी, बजार वा क्याफे रोज्न पाउँछन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wofür gilt die Alpen-Bahnkarte NICHT kostenlos?',
                options: [
                  { key: 'a', label: 'a', text: 'Für Straßenbahnen in den besuchten Städten.' },
                  { key: 'b', label: 'b', text: 'Für regionale Buslinien vor Ort.' },
                  { key: 'c', label: 'c', text: 'Für private Seilbahnen auf die Berggipfel.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'NICHT-Ausnahme-Falle',
                  en: 'NOT-Covered Exception Trap',
                  ne: '"निःशुल्क नहुने" अपवाद जाल',
                },
                evidence: 'Für private Bergbahnen und Seilbahnen hinauf auf die Gipfel gilt die Karte nicht kostenlos',
                explain: {
                  en: 'Trains, city trams, and regional buses are all free with the card. Only private mountain cable cars give a 20% discount instead of free rides.',
                  ne: 'रेल, ट्राम र क्षेत्रीय बस निःशुल्क चल्छन्, तर निजी केबलकारमा मात्र निःशुल्क हुँदैन (२०% छुट मात्र मिल्छ)।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wo finden die Teilnehmenden die Notfallnummer des Reiseleiters?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf der letzten Seite des gedruckten Fahrplans.' },
                  { key: 'b', label: 'b', text: 'Auf der Rückseite ihres gelben Namensschilds.' },
                  { key: 'c', label: 'c', text: 'In einer Bestätigungs-E-Mail vom Vorabend.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ort-Verwechslungs-Falle',
                  en: 'Wrong-Location Trap',
                  ne: 'ठाउँ साट्ने जाल',
                },
                evidence: 'Meine direkte Notfallnummer steht gut lesbar auf der Rückseite Ihres gelben Namensschilds',
                explain: {
                  en: 'The emergency number is printed on the back of the yellow name badge so nobody has to dig through timetables or old emails.',
                  ne: 'आपतकालीन नम्बर पहेँलो नाम कार्डको पछाडि प्रस्ट लेखिएको छ, समयतालिका वा पुरानो इमेल खोजिराख्नु पर्दैन।',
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
          'Sie hören ein Gespräch zwischen zwei Reisenden, Lakshmi und Timo, die sich in einem Regionalzug über das Alleinreisen unterhalten. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi und Timo sitzen im selben Zug und kommen über ihre Reisepläne ins Gespräch.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch im Zug',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Entschuldigung, ich sehe gerade deinen Reiseführer über Slowenien auf dem Tisch liegen. Fährst du etwa nach Ljubljana? Bist du mit Freundinnen unterwegs?',
                marks: [
                  ['Reiseführer über Slowenien', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hallo! Ja genau, ich fahre für sechs Tage mit dem Zug nach Ljubljana. Aber ich bin tatsächlich zum allerersten Mal ganz allein unterwegs – niemand aus meinem Kurs hatte diese Woche frei, und ich wollte nicht länger warten.',
                marks: [
                  ['zum allerersten Mal ganz allein unterwegs', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Stark! Ich bin übrigens Timo. Früher bin ich auch jahrelang immer nur in großen Freundesgruppen verreist, weil ich mir Alleinreisen gar nicht vorstellen konnte. Erst vor drei Jahren habe ich meinen ersten Solo-Zugtrip durch Norditalien gewagt.',
                marks: [
                  ['Früher bin ich auch jahrelang immer nur in großen Freundesgruppen verreist', 'answer'],
                  ['Erst vor drei Jahren habe ich meinen ersten Solo-Zugtrip durch Norditalien gewagt', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ich bin Lakshmi! Und ganz ehrlich – hast du dich in Italien am Anfang nicht ein bisschen einsam gefühlt?',
                marks: [
                  ['am Anfang nicht ein bisschen einsam gefühlt', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Am ersten Abend im Restaurant kam ich mir tatsächlich etwas komisch vor. Deshalb habe ich ab dem dritten Tag gezielt kleine Hostels mit Gemeinschaftsküche gewählt. Wenn man abends zusammen Nudeln kocht, lernt man blitzschnell Leute aus aller Welt kennen – ich habe dort zwei Reisende aus Kanada getroffen, mit denen ich heute noch schreibe.',
                marks: [
                  ['kleine Hostels mit Gemeinschaftsküche gewählt', 'clue'],
                  ['Wenn man abends zusammen Nudeln kocht, lernt man blitzschnell Leute aus aller Welt kennen', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das beruhigt mich total! Ich hatte erst überlegt, ein billiges Bett in einem Acht-Bett-Schlafsaal zu buchen, aber ich habe einen extrem leichten Schlaf. Deswegen habe ich jetzt ein kleines Einzelzimmer in einem familiären Hostel reserviert – so habe ich nachts meine Ruhe und trotzdem den gemütlichen Aufenthaltsraum.',
                marks: [
                  ['erst überlegt, ein billiges Bett in einem Acht-Bett-Schlafsaal zu buchen', 'trap'],
                  ['habe ich jetzt ein kleines Einzelzimmer in einem familiären Hostel reserviert', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Super Kompromiss! Einmal habe ich auf einer Solo-Reise in Lissabon eine schicke private Ferienwohnung gemietet. Sie war blitzsauber und riesig, aber nach drei Tagen habe ich gemerkt, dass man dort überhaupt niemanden kennenlernt und abends ziemlich isoliert sitzt.',
                marks: [
                  ['private Ferienwohnung gemietet', 'clue'],
                  ['dass man dort überhaupt niemanden kennenlernt und abends ziemlich isoliert sitzt', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Genau davor hatte ich Respekt. Und meine Eltern in Kathmandu waren natürlich erst recht besorgt, als ich erzählt habe, dass ich allein über die Grenze fahre – vor allem wegen möglicher Krankheiten oder verlorener Dokumente.',
                marks: [
                  ['meine Eltern in Kathmandu waren natürlich erst recht besorgt', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Klar, das kenne ich von meiner Mutter auch! Wie hast du sie beruhigen können?',
                marks: [
                  ['Wie hast du sie beruhigen können', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ich habe vor der Abreise für unter zwanzig Euro im Jahr eine Auslandskrankenversicherung abgeschlossen, meinen Reisepass digital gesichert und versprochen, meiner Mutter jeden Abend ein kurzes Foto mit meinem Standort zu schicken. Seitdem freut sie sich richtig für mich.',
                marks: [
                  ['vor der Abreise für unter zwanzig Euro im Jahr eine Auslandskrankenversicherung abgeschlossen', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Wirklich clever geplant! Wenn du in Ljubljana bist, mach unbedingt einen Tagesausflug zum Bleder See. Kleiner Tipp: Nimm dafür auf keinen Fall den überfüllten Touristenbus, sondern den langsamen Regionalzug. Der braucht zwar zwanzig Minuten länger, hält aber direkt an einem ruhigen Waldweg oberhalb des Sees und du stehst nie im Stau.',
                marks: [
                  ['Nimm dafür auf keinen Fall den überfüllten Touristenbus, sondern den langsamen Regionalzug', 'answer'],
                  ['braucht zwar zwanzig Minuten länger', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, das schreibe ich mir sofort in mein Notizbuch! Vielen Dank für den tollen Tipp, Timo – und dir schon mal eine gute Weiterfahrt!',
                marks: [
                  ['schreibe ich mir sofort in mein Notizbuch', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Lakshmi macht zum ersten Mal eine Reise ganz ohne Begleitung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkt-Bestätigung',
                  en: 'Direct Confirmation',
                  ne: 'सीधा पुष्टि',
                },
                evidence: 'ich bin tatsächlich zum allerersten Mal ganz allein unterwegs',
                explain: {
                  en: 'Lakshmi says straight away that this is her very first time traveling completely alone ("zum allerersten Mal ganz allein").',
                  ne: 'लक्ष्मीले आफू पहिलो पटक पूरै एक्लै यात्रामा निस्केको सीधै बताउँछिन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Timo ist schon immer am liebsten allein in den Urlaub gefahren.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Immer-vs.-Früher-Falle',
                  en: 'Always vs. Used-To Trap',
                  ne: '"सधैँ" र "पहिले" बीचको जाल',
                },
                evidence: 'Früher bin ich auch jahrelang immer nur in großen Freundesgruppen verreist',
                explain: {
                  en: 'Watch out for "schon immer": for years Timo only traveled in big friend groups and only tried his first solo trip three years ago.',
                  ne: '"schon immer" (सधैँदेखि) मा झुक्किनुहुँदैन: टिमो पहिले वर्षौँसम्म ठूला साथीको समूहमा मात्र घुम्थे, एक्लै त तीन वर्षअघि मात्र थालेका हुन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'In Italien fand Timo über die Gemeinschaftsküche im Hostel leicht Kontakt zu anderen Gästen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Sinngemäße-Übereinstimmung',
                  en: 'Meaning Match',
                  ne: 'अर्थ मिलान',
                },
                evidence: 'Wenn man abends zusammen Nudeln kocht, lernt man blitzschnell Leute aus aller Welt kennen',
                explain: {
                  en: 'Cooking pasta in the shared hostel kitchen let him meet travelers from all over the world right away ("blitzschnell").',
                  ne: 'होस्टेलको साझा भान्सामा बेलुका खाना पकाउँदा नै संसारभरका यात्रुहरूसँग तुरुन्तै चिनजान भयो भन्छन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Lakshmi übernachtet in Ljubljana in einem Acht-Bett-Schlafsaal.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Überlegung-vs.-Buchung-Falle',
                  en: 'Considered vs. Booked Trap',
                  ne: 'सोचेको र बुक गरेको जाल',
                },
                evidence: 'habe ich jetzt ein kleines Einzelzimmer in einem familiären Hostel reserviert',
                explain: {
                  en: 'She only considered an 8-bed dorm ("hatte erst überlegt"), then booked a small single room in a family hostel because she is a light sleeper.',
                  ne: 'उनले ८ बेडको कोठा सुरुमा सोचेकी मात्र थिइन्; निद्रा पातलो भएकाले सानो सिंगल कोठा बुक गरिन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'In einer privaten Ferienwohnung in Lissabon lernte Timo besonders viele neue Leute kennen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-Outcome Trap',
                  ne: 'उल्टो नतिजाको जाल',
                },
                evidence: 'dass man dort überhaupt niemanden kennenlernt und abends ziemlich isoliert sitzt',
                explain: {
                  en: 'The exact opposite happened: although the Lisbon apartment was spotless and spacious, he met nobody at all and felt isolated in the evenings.',
                  ne: 'ठीक उल्टो भयो: लिस्बनको अपार्टमेन्ट सफा र फराकिलो भए पनि त्यहाँ कोहीसँग चिनजान भएन र बेलुका एक्लो महसुस भयो।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Lakshmi hat vor ihrer Reise eine günstige Auslandskrankenversicherung abgeschlossen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Preis-Paraphrase',
                  en: 'Price Paraphrase (<20 € = günstig)',
                  ne: 'मूल्य समानार्थी (२० युरोभन्दा कम = सस्तो)',
                },
                evidence: 'vor der Abreise für unter zwanzig Euro im Jahr eine Auslandskrankenversicherung abgeschlossen',
                explain: {
                  en: 'To reassure her parents, she bought an annual travel health insurance plan for under 20 Euro before leaving.',
                  ne: 'आमाबुबालाई ढुक्क पार्न उनले यात्राअघि वर्षको २० युरोभन्दा कम पर्ने सस्तो स्वास्थ्य बीमा गराएकी छन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Für den Ausflug zum Bleder See empfiehlt Timo den Regionalzug statt des Busses.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Empfehlungs-Match',
                  en: 'Clear Recommendation Match',
                  ne: 'स्पष्ट सुझाव मिलान',
                },
                evidence: 'Nimm dafür auf keinen Fall den überfüllten Touristenbus, sondern den langsamen Regionalzug',
                explain: {
                  en: 'Timo explicitly advises against the overcrowded bus and recommends the slower regional train to avoid traffic jams.',
                  ne: 'टिमोले भिडभाड हुने बस नचढी शान्त क्षेत्रीय रेल चढ्न स्पष्ट सुझाव दिन्छन्।',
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
          'Sie hören nun eine Gesprächsrunde im Radio zum Thema „Übertourismus in beliebten Städten – helfen Eintrittsgebühren und Ferienwohnungs-Verbote?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin Anja Richter (a), Dr. Martin Albers (b) oder Claudia Krenn (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Viele bekannte Altstädte in Europa leiden im Sommer unter extrem hohen Besucherzahlen.',
          options: [
            { key: 'a', text: 'Moderatorin Anja Richter' },
            { key: 'b', text: 'Dr. Martin Albers' },
            { key: 'c', text: 'Claudia Krenn' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Herzlich willkommen bei „Reisezeit im Gespräch“! Viele bekannte Altstädte in Europa leiden im Sommer unter extrem hohen Besucherzahlen – von Venedig über Barcelona bis Salzburg. Wie lässt sich der Städtetourismus gerechter lenken? Darüber spreche ich heute mit dem Tourismusforscher Dr. Martin Albers und mit Claudia Krenn, die seit fünfzehn Jahren ein kleines Café in der Salzburger Altstadt führt. Schön, dass Sie da sind!',
                marks: [
                  ['Viele bekannte Altstädte in Europa leiden im Sommer unter extrem hohen Besucherzahlen', 'clue'],
                ],
              },
              {
                speaker: 'Claudia Krenn',
                gender: 'female',
                de: 'Guten Tag! Ich erlebe das Problem jeden Vormittag direkt vor meiner Tür. Zwischen Mai und September kommen Einheimische mit Kinderwagen kaum noch durch unsere schmalen Gassen, während riesige Busgruppen rasch ein paar Fotos machen und in den traditionellen Geschäften kaum Geld ausgeben.',
                marks: [
                  ['kommen Einheimische mit Kinderwagen kaum noch durch unsere schmalen Gassen', 'answer'],
                  ['in den traditionellen Geschäften kaum Geld ausgeben', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Martin Albers',
                gender: 'male',
                de: 'Dazu kommt ein zweites Problem, das die Bewohnerinnen und Bewohner noch stärker trifft: Über Online-Plattformen werden hunderte normale Wohnungen als teure Ferienapartments vermietet. Dadurch steigen die Mieten in ganzen Vierteln so stark, dass normale Familien aus der Innenstadt verdrängt werden.',
                marks: [
                  ['werden hunderte normale Wohnungen als teure Ferienapartments vermietet', 'answer'],
                  ['Dadurch steigen die Mieten in ganzen Vierteln so stark, dass normale Familien aus der Innenstadt verdrängt werden', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Deshalb testen erste Städte wie Venedig inzwischen Eintrittsgebühren für Tagesgäste. Allerdings zeigen die ersten offiziellen Auswertungen, dass die Besucherzahlen an beliebten Wochenenden trotz dieser Gebühr kaum gesunken sind.',
                marks: [
                  ['zeigen die ersten offiziellen Auswertungen, dass die Besucherzahlen an beliebten Wochenenden trotz dieser Gebühr kaum gesunken sind', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Martin Albers',
                gender: 'male',
                de: 'Genau das haben unsere Studien vorhergesagt! Eine reine Eintrittsgebühr verwandelt historische Zentren bloß in teure Museen für wohlhabende Gäste, löst aber die Überlastung nicht. Viel wirksamer ist es, attraktive Nachbarregionen bekannter zu machen und Reisen in der ruhigeren Nebensaison zu bewerben.',
                marks: [
                  ['Eine reine Eintrittsgebühr verwandelt historische Zentren bloß in teure Museen für wohlhabende Gäste', 'answer'],
                  ['attraktive Nachbarregionen bekannter zu machen und Reisen in der ruhigeren Nebensaison zu bewerben', 'answer'],
                ],
              },
              {
                speaker: 'Claudia Krenn',
                gender: 'female',
                de: 'Ich möchte in dieser Debatte aber noch etwas betonen, was oft untergeht: Wir dürfen den Tourismus nicht grundsätzlich als Feind darstellen. Ohne unsere ausländischen und inländischen Gäste würden mein Café sowie dutzende Bäckereien, Museen und Handwerksbetriebe schlicht nicht überleben.',
                marks: [
                  ['Wir dürfen den Tourismus nicht grundsätzlich als Feind darstellen', 'answer'],
                  ['würden mein Café sowie dutzende Bäckereien, Museen und Handwerksbetriebe schlicht nicht überleben', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Herr Dr. Albers, immer mehr Menschen entdecken ja das langsame Reisen mit der Bahn. Entlastet dieser Trend die überfüllten Innenstädte tatsächlich?',
                marks: [
                  ['langsame Reisen mit der Bahn', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Martin Albers',
                gender: 'male',
                de: 'Auf jeden Fall! Unsere Umfragen zeigen deutlich: Wer mit dem Zug statt mit dem Billigflieger anreist, bleibt im Schnitt vier bis fünf Nächte statt in achtundvierzig Stunden durch drei Städte zu hetzen – und entdeckt viel öfter ruhige Viertel abseits des Hauptplatzes.',
                marks: [
                  ['Wer mit dem Zug statt mit dem Billigflieger anreist, bleibt im Schnitt vier bis fünf Nächte', 'answer'],
                  ['entdeckt viel öfter ruhige Viertel abseits des Hauptplatzes', 'answer'],
                ],
              },
              {
                speaker: 'Claudia Krenn',
                gender: 'female',
                de: 'Das merke ich auch an meinen Stammgästen aus dem Nachtzug! Wenn die Politik zusätzlich die Zahl der privaten Ferienwohnungen pro Stadtteil klar begrenzt und die Kurtaxe der Touristen direkt in bessere Nachtbusse und saubere Parks für alle investiert, akzeptieren auch die Einheimischen den Tourismus wieder gern.',
                marks: [
                  ['die Zahl der privaten Ferienwohnungen pro Stadtteil klar begrenzt und die Kurtaxe der Touristen direkt in bessere Nachtbusse und saubere Parks für alle investiert', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Am Ende tragen natürlich auch wir Reisenden selbst Verantwortung: Schon bei der Urlaubsplanung kurz zu prüfen, ob ein Ort völlig überlaufen ist, und stattdessen einmal eine weniger berühmte Stadt auszuwählen, macht einen riesigen Unterschied.',
                marks: [
                  ['tragen natürlich auch wir Reisenden selbst Verantwortung', 'answer'],
                  ['stattdessen einmal eine weniger berühmte Stadt auszuwählen, macht einen riesigen Unterschied', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Martin Albers',
                gender: 'male',
                de: 'Ganz genau – oft erlebt man in der zweitgrößten Stadt einer Region deutlich entspanntere und authentischere Tage.',
                marks: [
                  ['entspanntere und authentischere Tage', 'clue'],
                ],
              },
              {
                speaker: 'Claudia Krenn',
                gender: 'female',
                de: 'Und wer doch nach Salzburg kommt, darf sich im Herbst oder Frühling über genauso schöne Musik und halb so volle Straßen freuen!',
                marks: [
                  ['im Herbst oder Frühling', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Ein wunderschönes Schlusswort! Herzlichen Dank an Frau Krenn und Herrn Dr. Albers für dieses lebendige Gespräch. Alle Tipps für entspanntes Bahnreisen finden Sie wie gewohnt auf unserer Webseite.',
                marks: [
                  ['Tipps für entspanntes Bahnreisen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Viele Tagesgruppen verstopfen die Altstadtgassen, lassen aber kaum Geld in den örtlichen Läden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'in den traditionellen Geschäften kaum Geld ausgeben',
                explain: {
                  en: 'Café owner Claudia Krenn describes how locals with strollers can barely get past bus groups who snap photos and barely spend money in traditional shops.',
                  ne: 'क्याफे सञ्चालिका क्लाउडिया क्रेनले ठूला बस समूहले गल्ली भरिने तर स्थानीय पसलमा खासै खर्च नगर्ने कुरा बताउँछिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Zu viele Online-Ferienwohnungen treiben die Mieten hoch und drängen Einheimische aus dem Zentrum.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ursachen-Zuordnung',
                  en: 'Cause Attribution',
                  ne: 'कारण बताउने व्यक्ति पहिचान',
                },
                evidence: 'Dadurch steigen die Mieten in ganzen Vierteln so stark, dass normale Familien aus der Innenstadt verdrängt werden',
                explain: {
                  en: 'Tourism researcher Dr. Martin Albers brings up the housing issue: short-term online apartments push rents up and push regular families out of city centers.',
                  ne: 'डा. मार्टिन एल्बर्सले अनलाइन अपार्टमेन्टले भाडा बढाएर सामान्य परिवार सहरको बीचबाट विस्थापित भइरहेको कुरा उठाउँछन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Erste Zahlen zeigen, dass Tagesgebühren den Besucherandrang am Wochenende kaum bremsen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Fakt-Falle',
                  en: 'Host-Fact Trap',
                  ne: 'सञ्चालकको तथ्य पहिचान',
                },
                evidence: 'zeigen die ersten offiziellen Auswertungen, dass die Besucherzahlen an beliebten Wochenenden trotz dieser Gebühr kaum gesunken sind',
                explain: {
                  en: 'Don’t overlook the host! Moderatorin Anja Richter cites the early official data from Venice showing visitor numbers barely dropped.',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्! अन्या रिक्टरले नै सुरुवाती आधिकारिक तथ्याङ्कले शुल्कबाट भिड खासै नघटेको देखाउँछ भनी उल्लेख गर्छिन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Statt bloßer Eintrittspreise sollte man stärker für die Nebensaison und Nachbarregionen werben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorschlags-Zuordnung',
                  en: 'Proposal Attribution',
                  ne: 'सुझाव दिने व्यक्ति पहिचान',
                },
                evidence: 'attraktive Nachbarregionen bekannter zu machen und Reisen in der ruhigeren Nebensaison zu bewerben',
                explain: {
                  en: 'Dr. Martin Albers argues pure entry fees only turn centers into museums for rich guests, and recommends promoting neighboring regions and the off-season.',
                  ne: 'डा. एल्बर्सले प्रवेश शुल्कको सट्टा आसपासका क्षेत्र र अफ-सिजनको प्रचार गर्नु बढी प्रभावकारी हुन्छ भन्छन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Viele kleine Betriebe in historischen Städten sind wirtschaftlich auf Urlauber angewiesen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuanced-Stance Attribution',
                  ne: 'सन्तुलित विचार पहिचान',
                },
                evidence: 'würden mein Café sowie dutzende Bäckereien, Museen und Handwerksbetriebe schlicht nicht überleben',
                explain: {
                  en: 'Even though Claudia Krenn complained about tour buses earlier, she warns against treating tourism as an enemy because cafés, bakeries, and craft shops depend on guests to survive.',
                  ne: 'पहिले भिडको गुनासो गरे पनि क्लाउडिया क्रेनले क्याफे, बेकरी र स्थानीय व्यवसाय पर्यटकबिना टिक्न सक्दैनन् भनी स्पष्ट पार्छिन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Bahnreisende bleiben länger an einem Ort und schauen sich auch ruhigere Stadtteile an.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Studien-Paraphrase',
                  en: 'Survey-Result Paraphrase',
                  ne: 'सर्वेक्षण नतिजा मिलान',
                },
                evidence: 'Wer mit dem Zug statt mit dem Billigflieger anreist, bleibt im Schnitt vier bis fünf Nächte',
                explain: {
                  en: 'Dr. Martin Albers reports from his surveys that rail travelers stay 4–5 nights on average and explore quieter neighborhoods beyond the main square.',
                  ne: 'डा. एल्बर्सले रेल यात्रुहरू औसत ४–५ रात बस्छन् र मुख्य चोकबाहिरका शान्त टोल पनि घुम्छन् भनेर सर्वेक्षणको नतिजा सुनाउँछन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Einnahmen aus der Touristensteuer sollten direkt in den Nahverkehr und gepflegte Parks fließen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Konkreter-Lösungsvorschlag',
                  en: 'Concrete-Policy Attribution',
                  ne: 'ठोस नीति प्रस्ताव पहिचान',
                },
                evidence: 'die Zahl der privaten Ferienwohnungen pro Stadtteil klar begrenzt und die Kurtaxe der Touristen direkt in bessere Nachtbusse und saubere Parks für alle investiert',
                explain: {
                  en: 'Claudia Krenn proposes capping holiday apartments per district and putting tourist tax ("Kurtaxe") straight into better night buses and clean parks.',
                  ne: 'क्लाउडिया क्रेनले पर्यटक कर सीधै राम्रो रात्रिकालीन बस र सफा पार्कमा लगानी गर्नुपर्छ भनेर प्रस्ताव राख्छिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Urlauber können selbst helfen, indem sie bewusst weniger bekannte Reiseziele wählen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Albers' },
                  { key: 'c', label: 'c', text: 'Claudia Krenn' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Meinungs-Falle',
                  en: 'Host-Responsibility Point',
                  ne: 'सञ्चालकको सुझाव पहिचान',
                },
                evidence: 'stattdessen einmal eine weniger berühmte Stadt auszuwählen, macht einen riesigen Unterschied',
                explain: {
                  en: 'Moderatorin Anja Richter emphasizes travelers’ own responsibility: choosing a less famous city makes a big difference (Martin only agrees right afterward).',
                  ne: 'सञ्चालक अन्या रिक्टरले नै कम चर्चित सहर रोजेर यात्रुहरूले पनि ठूलो फरक पार्न सक्छन् भन्ने कुरा उठाउँछिन्।',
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
          'Lesen Sie den folgenden Reiseblog über eine dreiwöchige Zugreise durch Nordeuropa. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lena ist im Sommer drei Wochen lang ohne Flugzeug durch Nordeuropa gereist.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'schiene-statt-flug.de/lena-im-norden',
            subhead: 'Von Lena Hofmann · 14. September · Kategorie: Langsames Reisen',
            paragraphs: [
              {
                de: 'Hallo liebe Leserinnen und Leser! Nach drei Wochen auf Schienen bin ich gestern wieder in Leipzig angekommen – völlig entspannt und ohne ein einziges Mal in ein Flugzeug gestiegen zu sein. Als ich meinen Freunden im Frühjahr von meinem Interrail-Pass erzählte, schüttelten allerdings fast alle den Kopf und meinten, Zugfahren quer durch Nordeuropa sei viel zu langsam und kompliziert. Mich hat aber genau das langsame Tempo gereizt: vom Zugfenster aus zu sehen, wie weite Felder in dänische Brücken und schließlich in tiefe norwegische Wälder übergehen.',
                marks: [
                  ['schüttelten allerdings fast alle den Kopf und meinten, Zugfahren quer durch Nordeuropa sei viel zu langsam und kompliziert', 'answer'],
                  ['genau das langsame Tempo gereizt', 'clue'],
                ],
              },
              {
                de: 'Mein erster großer Test war der Nachtzug von Hamburg nach Stockholm. Weil mir ein privates Schlafabteil allein deutlich zu teuer war, buchte ich einen günstigen Platz im Liegewagen, den ich mir mit fünf freundlichen Reisenden aus drei Ländern teilte. Mit einfachen Ohrstöpseln schlief ich erstaunlich gut und stieg am nächsten Morgen ausgeruht mitten im Zentrum von Stockholm aus – ganz ohne lästige Sicherheitskontrolle oder lange Fahrt vom Flughafen.',
                marks: [
                  ['privates Schlafabteil allein deutlich zu teuer', 'trap'],
                  ['Platz im Liegewagen, den ich mir mit fünf freundlichen Reisenden aus drei Ländern teilte', 'answer'],
                ],
              },
              {
                de: 'Auch bei den Unterkünften habe ich bewusst abgewechselt, statt nur in teuren Hotels zu wohnen. In Göteborg verbrachte ich drei lebhafte Nächte in einem kleinen Hostel, nahm dort an einem kostenlosen Stadtrundgang teil und kochte abends mit anderen Gästen. Später mietete ich mir außerhalb von Bergen für vier Tage eine einfache Ferienwohnung aus Holz, um in Ruhe meine Wäsche zu waschen, frischen Fisch zu braten und abends einfach am Meer zu sitzen.',
                marks: [
                  ['drei lebhafte Nächte in einem kleinen Hostel', 'answer'],
                  ['für vier Tage eine einfache Ferienwohnung aus Holz', 'answer'],
                ],
              },
              {
                de: 'Natürlich lief unterwegs nicht jede Minute nach Fahrplan. Auf der Strecke nach Trondheim blockierte ein umgestürzter Baum nach einem heftigen Sommersturm die Gleise, sodass mein Zug fast drei Stunden Verspätung hatte. Zum Glück hatte ich nie knappe Anschlüsse geplant: Das Bahnpersonal verteilte kostenlos Wasser und belegte Brötchen, und über die App der Bahngesellschaft erhielt ich eine Woche später automatisch ein Viertel meines Fahrpreises erstattet.',
                marks: [
                  ['fast drei Stunden Verspätung', 'clue'],
                  ['erhielt ich eine Woche später automatisch ein Viertel meines Fahrpreises erstattet', 'answer'],
                ],
              },
              {
                de: 'Am meisten überrascht hat mich, wie anders ich allein reise. Früher bin ich auf kurzen Städtetrips oft gehetzt von einer berühmten Sehenswürdigkeit zur nächsten gerannt, um möglichst alles abzuhaken. Diesmal ließ ich meine Liste im Rucksack, verbrachte einen ganzen verregneten Nachmittag in einer winzigen Buchhandlung am Hafen von Trondheim und unterhielt mich stundenlang mit einem pensionierten Seemann über das Leben im Norden.',
                marks: [
                  ['Früher bin ich auf kurzen Städtetrips oft gehetzt', 'trap'],
                  ['verbrachte einen ganzen verregneten Nachmittag in einer winzigen Buchhandlung am Hafen von Trondheim und unterhielt mich stundenlang mit einem pensionierten Seemann', 'answer'],
                ],
              },
              {
                de: 'Bleibt die häufigste Frage aus meinem Bekanntenkreis: War der Urlaub am Ende günstiger als Fliegen? Ganz ehrlich: Wenn man alle Sitzplatzreservierungen zusammenrechnet, habe ich rund hundertzwanzig Euro mehr bezahlt als für günstige Flugtickets inklusive Gepäck. Trotzdem würde ich das ruhige Reisen auf Schienen gegen keinen Billigflug mehr eintauschen – für den nächsten Herbst plane ich schon eine gemütliche Bahnrunde durch Slowenien und Kroatien!',
                marks: [
                  ['habe ich rund hundertzwanzig Euro mehr bezahlt als für günstige Flugtickets inklusive Gepäck', 'answer'],
                  ['gegen keinen Billigflug mehr eintauschen', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Lenas Freunde fanden ihre Idee, komplett mit dem Zug nach Nordeuropa zu fahren, sofort großartig.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Reaktions-Umkehr-Falle',
              en: 'Reversed-Reaction Trap',
              ne: 'प्रतिक्रिया उल्ट्याउने जाल',
            },
            evidence: 'schüttelten allerdings fast alle den Kopf und meinten, Zugfahren quer durch Nordeuropa sei viel zu langsam und kompliziert',
            explain: {
              en: 'Almost all of her friends shook their heads and called the train plan way too slow and complicated — they were skeptical, not thrilled.',
              ne: 'लगभग सबै साथीहरूले टाउको हल्लाएर रेल यात्रा धेरै ढिलो र झन्झटिलो हुन्छ भनेका थिए — तुरुन्तै उत्साहित भएका थिएनन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Auf der Nachtfahrt nach Stockholm teilte Lena ihr Abteil mit mehreren anderen Reisenden.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Detail-Übereinstimmung',
              en: 'Exact Detail Match',
              ne: 'सटीक विवरण मिलान',
            },
            evidence: 'Platz im Liegewagen, den ich mir mit fünf freundlichen Reisenden aus drei Ländern teilte',
            explain: {
              en: 'A private sleeper cabin was too pricey, so she booked a couchette ("Liegewagen") shared with five other travelers.',
              ne: 'निजी कोठा महँगो परेकाले उनले पाँचजना अन्य यात्रुसँग सेयर गर्ने Liegewagen बुक गरिन्।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Während der Reise wohnte Lena sowohl in einem Hostel als auch in einer Ferienwohnung.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Sowohl-Als-Auch-Prüfung',
              en: 'Both-Options Check',
              ne: 'दुवै विकल्प जाँच',
            },
            evidence: 'verbrachte ich drei lebhafte Nächte in einem kleinen Hostel, nahm dort an einem kostenlosen Stadtrundgang teil und kochte abends mit anderen Gästen. Später mietete ich mir außerhalb von Bergen für vier Tage eine einfache Ferienwohnung aus Holz',
            explain: {
              en: 'She intentionally mixed accommodations: three nights in a hostel in Gothenburg, and later four days in a wooden holiday apartment near Bergen.',
              ne: 'उनी जानाजानी दुवैथरीमा बसिन्: गोथेनबर्गमा होस्टेल र पछि बर्गन बाहिर काठको अपार्टमेन्ट।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Wegen der langen Zugverspätung nach dem Sturm bekam Lena keinerlei Geld zurück.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verneinungs-Falle',
              en: 'Negation Trap ("keinerlei")',
              ne: 'नकारात्मक शब्द ("keinerlei") को जाल',
            },
            evidence: 'erhielt ich eine Woche später automatisch ein Viertel meines Fahrpreises erstattet',
            explain: {
              en: 'Not only did staff give out free water and rolls, she also automatically got 25% ("ein Viertel") of her ticket price refunded via the app.',
              ne: 'पानी र खाजा मात्र होइन, एक हप्तापछि एपमार्फत टिकट मूल्यको एक चौथाइ (२५%) रकम स्वचालित फिर्ता पाइन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Anders als auf früheren Städtetrips nahm sich Lena diesmal Zeit für ruhige, spontane Momente.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Früher-vs.-Diesmal-Match',
              en: 'Past vs. Present Contrast Match',
              ne: 'पहिले र अहिलेको तुलना मिलान',
            },
            evidence: 'Diesmal ließ ich meine Liste im Rucksack, verbrachte einen ganzen verregneten Nachmittag in einer winzigen Buchhandlung am Hafen von Trondheim und unterhielt mich stundenlang mit einem pensionierten Seemann',
            explain: {
              en: 'Before, she rushed from sight to sight; this time she left her checklist in her bag and spent a rainy afternoon chatting in a tiny bookshop.',
              ne: 'पहिले हतारहतार धेरै ठाउँ हेर्ने गर्थिन्, तर यो पटक सूची झोलामै छोडेर सानो पुस्तक पसलमा आरामले कुराकानी गर्दै समय बिताइन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Insgesamt zahlte Lena für ihre Bahnreise weniger Geld als für günstige Flüge.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Mehr-vs.-Weniger-Falle',
              en: 'More vs. Less Cost Trap',
              ne: 'बढी र कम खर्चको जाल',
            },
            evidence: 'habe ich rund hundertzwanzig Euro mehr bezahlt als für günstige Flugtickets inklusive Gepäck',
            explain: {
              en: 'Lena honestly admits she paid about 120 Euro MORE than cheap flights including luggage, though she still prefers the relaxed rail rhythm.',
              ne: 'लेनाले स्पष्ट भन्छिन् कि सस्तो हवाई टिकटभन्दा करिब १२० युरो बढी खर्च भयो, तर पनि रेल यात्रा नै रोज्छिन्।',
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
          'Lesen Sie die beiden kurzen Pressetexte über Stadttourismus und Reiseversicherungen. Lösen Sie zu Text 1 die Aufgaben 7 bis 9 und zu Text 2 die Aufgaben 10 bis 12. Kreuzen Sie jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Welche Art von Städten ist im ersten Artikel besonders von knappen Mietwohnungen betroffen?',
          options: [
            { key: 'a', text: 'Beliebte Küstenorte und historische Universitätsstädte.' },
            { key: 'b', text: 'Kleine Industriedörfer ohne Bahnanschluss.' },
            { key: 'c', text: 'Ausschließlich die deutsche Hauptstadt Berlin.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Wenn Urlauber die Nachbarn verdrängen – Neue Regeln für Ferienwohnungen',
            subhead: 'Reise- und Stadtmagazin Nord-Süd · Wohnen & Tourismus',
            paragraphs: [
              {
                de: 'In vielen beliebten Küstenorten und historischen Universitätsstädten wie Lübeck, Freiburg oder Konstanz hat sich der Wohnungsmarkt in den letzten zehn Jahren spürbar verändert. Über internationale Buchungsportale wurden tausende normale Mietwohnungen in lukrative Ferienapartments für Wochenendgäste umgewandelt. Für einheimische Familien, Pflegekräfte und Studierende wird es dadurch immer schwerer, bezahlbaren Wohnraum in Zentrumsnähe zu finden.',
                marks: [
                  ['beliebten Küstenorten und historischen Universitätsstädten', 'clue'],
                  ['tausende normale Mietwohnungen in lukrative Ferienapartments für Wochenendgäste umgewandelt', 'answer'],
                ],
              },
              {
                de: 'Mehrere Stadtverwaltungen reagieren deshalb nun mit klaren Obergrenzen. Wer eine komplette Wohnung kurzfristig an Touristen vermieten will, benötigt künftig eine amtliche Registrierungsnummer und darf die Wohnung höchstens sechzig Tage im Jahr anbieten. Unkompliziert und ohne komplizierte Sondergenehmigung bleibt es jedoch weiterhin erlaubt, ein einzelnes freies Zimmer in der eigenen, selbst bewohnten Wohnung an Gäste zu vermieten.',
                marks: [
                  ['höchstens sechzig Tage im Jahr anbieten', 'trap'],
                  ['weiterhin erlaubt, ein einzelnes freies Zimmer in der eigenen, selbst bewohnten Wohnung an Gäste zu vermieten', 'answer'],
                ],
              },
              {
                de: 'Vertreter einzelner Buchungsplattformen hatten vor dem neuen Gesetz gewarnt, die Urlaubsorte würden schlagartig die Hälfte ihrer Gäste verlieren. Die ersten Jahreszahlen zeigen allerdings ein ganz anderes Bild: Die Gesamtzahl der Übernachtungen blieb fast unverändert, nur verteilen sich die Reisenden jetzt besser auf familiengeführte Pensionen, Hostels und kleine Hotels außerhalb der engen Altstadt.',
                marks: [
                  ['die Hälfte ihrer Gäste verlieren', 'trap'],
                  ['Die Gesamtzahl der Übernachtungen blieb fast unverändert, nur verteilen sich die Reisenden jetzt besser auf familiengeführte Pensionen, Hostels und kleine Hotels', 'answer'],
                ],
              },
              {
                de: 'Stadträtin Petra Lindner betont, dass man Touristinnen und Touristen keineswegs aussperren möchte. „Unser Ziel ist eine lebendige Nachbarschaft das ganze Jahr über“, erklärt sie. „Wenn im November jedes zweite Haus dunkel bleibt und die letzte kleine Bäckerei schließen muss, fühlen sich im Juli am Ende auch die Urlaubsgäste nicht mehr wohl.“',
                marks: [
                  ['lebendige Nachbarschaft das ganze Jahr über', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Gut abgesichert unterwegs – Wann sich eine Reiseversicherung wirklich lohnt',
            subhead: 'Verbraucherzeitung Alltag & Recht · Ratgeber',
            paragraphs: [
              {
                de: 'Kurz vor der Sommerferienzeit bieten Flugportale und Online-Reisebüros bei fast jeder Buchung mit einem einzigen Klick verschiedene Zusatzversicherungen an. Verbraucherschützer warnen jedoch regelmäßig davor, vorschnell teure Komplettpakete anzukreuzen: Häufig zahlen Reisende doppelt für Risiken, die bereits abgedeckt sind – oder sparen ausgerechnet am wichtigsten Schutz.',
                marks: [
                  ['vorschnell teure Komplettpakete anzukreuzen', 'clue'],
                ],
              },
              {
                de: 'Als unverzichtbar für jede Auslandsreise gilt laut Fachleuten vor allem eine private Auslandskrankenversicherung inklusive medizinischem Rücktransport. Denn selbst innerhalb Europas übernimmt die normale gesetzliche Krankenkasse nicht alle Behandlungen in Privatkliniken – und ein notwendiger Rückflug nach einem schweren Unfall kostet schnell über fünfundzwanzigtausend Euro, während eine gute Jahrespolice oft weniger als zwanzig Euro kostet.',
                marks: [
                  ['Als unverzichtbar für jede Auslandsreise gilt laut Fachleuten vor allem eine private Auslandskrankenversicherung inklusive medizinischem Rücktransport', 'answer'],
                ],
              },
              {
                de: 'Von einer separaten Reisegepäckversicherung raten Experten hingegen fast immer ab. Ein Blick ins Kleingedruckte erklärt, warum: Verschwindet ein Koffer, weil man ihn auf einer belebten Café-Terrasse nur für zwei Minuten unbeaufsichtigt neben dem Stuhl stehen ließ, stufen viele Versicherer das als grobe Unachtsamkeit ein und zahlen keinen einzigen Cent.',
                marks: [
                  ['Von einer separaten Reisegepäckversicherung raten Experten hingegen fast immer ab', 'clue'],
                  ['als grobe Unachtsamkeit ein und zahlen keinen einzigen Cent', 'answer'],
                ],
              },
              {
                de: 'Und wie sinnvoll ist eine Reiserücktrittsversicherung? Sie lohnt sich vor allem bei kostspieligen Reisen, die Monate im Voraus gebucht werden, etwa Familienurlauben oder organisierten Bahnrundreisen. Wichtig zu wissen: Erstattet werden Stornokosten ausschließlich bei unerwarteten schweren Ereignissen wie plötzlicher Krankheit, Unfall oder unerwartetem Jobverlust – wer wegen angekündigten Dauerregens absagt oder spontan lieber woandershin fährt, bleibt auf den Kosten sitzen.',
                marks: [
                  ['ausschließlich bei unerwarteten schweren Ereignissen wie plötzlicher Krankheit, Unfall oder unerwartetem Jobverlust', 'answer'],
                  ['wegen angekündigten Dauerregens absagt oder spontan lieber woandershin fährt, bleibt auf den Kosten sitzen', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Worum geht es in Text 1 hauptsächlich?',
            options: [
              { key: 'a', label: 'a', text: 'Um den Neubau großer Luxushotels an der Nordseeküste.' },
              { key: 'b', label: 'b', text: 'Um schnellere Zugverbindungen in deutsche Universitätsstädte.' },
              { key: 'c', label: 'c', text: 'Um städtische Regeln zur Begrenzung privater Ferienwohnungen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'tausende normale Mietwohnungen in lukrative Ferienapartments für Wochenendgäste umgewandelt',
            explain: {
              en: 'Text 1 is all about how popular towns regulate short-term holiday apartments to protect long-term housing for locals.',
              ne: 'पाठ १ को मुख्य विषय स्थानीय बासिन्दाको आवास जोगाउन सहरहरूले निजी छुट्टी अपार्टमेन्टमा लगाएको नयाँ नियम हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was bleibt nach den neuen Vorschriften vieler Städte weiterhin einfach erlaubt?',
            options: [
              { key: 'a', label: 'a', text: 'Ein einzelnes freies Zimmer in der selbst bewohnten Wohnung zu vermieten.' },
              { key: 'b', label: 'b', text: 'Eine komplette Wohnung das ganze Jahr über an Feriengäste abzugeben.' },
              { key: 'c', label: 'c', text: 'Ferienwohnungen ganz ohne Registrierungsnummer im Internet anzubieten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Regel-Match',
              en: 'Allowed-Exception Match',
              ne: 'अनुमति पाएको अपवाद मिलान',
            },
            evidence: 'weiterhin erlaubt, ein einzelnes freies Zimmer in der eigenen, selbst bewohnten Wohnung an Gäste zu vermieten',
            explain: {
              en: 'Entire apartments are capped at 60 days and need a registration number, whereas renting out a single spare room in your own occupied home remains allowed without hassle.',
              ne: 'पूरा फ्ल्याटलाई वर्षमा ६० दिनको सीमा र दर्ता चाहिन्छ, तर आफू बस्ने घरको एउटा खाली कोठा भाडामा दिन भने सहजै अनुमति छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Was zeigen die ersten Zahlen nach der Einführung der neuen Obergrenzen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Städte haben tatsächlich die Hälfte ihrer Urlauber verloren.' },
              { key: 'b', label: 'b', text: 'Die Zahl der Übernachtungen bleibt stabil, verteilt sich aber besser.' },
              { key: 'c', label: 'c', text: 'Fast alle kleinen Pensionen außerhalb der Altstadt mussten schließen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Warnung-vs.-Realität-Falle',
              en: 'Warning vs. Reality Trap',
              ne: 'चेतावनी र वास्तविकताको जाल',
            },
            evidence: 'Die Gesamtzahl der Übernachtungen blieb fast unverändert, nur verteilen sich die Reisenden jetzt besser auf familiengeführte Pensionen, Hostels und kleine Hotels',
            explain: {
              en: 'Platforms warned towns would lose half their visitors, yet actual statistics show total stays held steady while spreading across guesthouses, hostels, and smaller hotels.',
              ne: 'आधा पर्यटक घट्छन् भन्ने चेतावनीविपरीत तथ्याङ्कले कुल बसाइ उस्तै रहेको र साना पेन्सन तथा होस्टेलमा राम्रोसँग बाँडिएको देखाउँछ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Welche Versicherung halten Fachleute in Text 2 für die wichtigste auf Auslandsreisen?',
            options: [
              { key: 'a', label: 'a', text: 'Eine separate Versicherung für gestohlenes Reisegepäck.' },
              { key: 'b', label: 'b', text: 'Eine Auslandskrankenversicherung mit medizinischem Rücktransport.' },
              { key: 'c', label: 'c', text: 'Ein teures Komplettpaket direkt vom Online-Flugportal.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Prioritäten-Erkennung',
              en: 'Top-Priority Check',
              ne: 'मुख्य प्राथमिकता पहिचान',
            },
            evidence: 'Als unverzichtbar für jede Auslandsreise gilt laut Fachleuten vor allem eine private Auslandskrankenversicherung inklusive medizinischem Rücktransport',
            explain: {
              en: 'Experts call international travel health insurance including medical repatriation indispensable ("unverzichtbar"), since emergency transport home can exceed 25,000 €.',
              ne: 'विशेषज्ञहरूले चिकित्सा फिर्ती उडानसहितको विदेशी स्वास्थ्य बीमालाई सबैभन्दा अनिवार्य ("unverzichtbar") मान्छन्।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum empfehlen Verbraucherschützer meistens keine separate Reisegepäckversicherung?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie nur bei Bahnreisen innerhalb Deutschlands gilt.' },
              { key: 'b', label: 'b', text: 'Weil sie im Ausland gesetzlich verboten ist.' },
              { key: 'c', label: 'c', text: 'Weil sie im Kleingedruckten bei geringer Unachtsamkeit oft nicht zahlt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kleingedrucktes-Falle',
              en: 'Fine-Print Detail Check',
              ne: 'साना अक्षरको शर्त जाँच',
            },
            evidence: 'als grobe Unachtsamkeit ein und zahlen keinen einzigen Cent',
            explain: {
              en: 'In the small print ("Kleingedruckte"), leaving a bag unattended for even two minutes on a café terrace counts as carelessness and insurers refuse to pay.',
              ne: 'साना अक्षरको शर्तअनुसार क्याफेमा २ मिनेट झोला आँखाबाट ओझेल परे पनि लापरवाही मानेर बीमा कम्पनीले एक पैसा पनि तिर्दैन।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wann übernimmt eine Reiserücktrittsversicherung in der Regel die Stornokosten?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn man kurz vor der Abreise unerwartet schwer erkrankt.' },
              { key: 'b', label: 'b', text: 'Wenn der Wetterbericht für die ganze Urlaubswoche Regen meldet.' },
              { key: 'c', label: 'c', text: 'Wenn man spontan lieber ein anderes Reiseziel aussucht.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausschließlich-Bedingung',
              en: 'Strict-Condition Trap',
              ne: 'कडाइ शर्त पहिचान',
            },
            evidence: 'ausschließlich bei unerwarteten schweren Ereignissen wie plötzlicher Krankheit, Unfall oder unerwartetem Jobverlust',
            explain: {
              en: 'Cancellation policies pay strictly for sudden serious events like unexpected illness, accidents, or job loss — never for rain forecasts or changing your mind.',
              ne: 'अचानक बिरामी परेमा, दुर्घटना भएमा वा जागिर गएमा मात्र रकम फिर्ता मिल्छ; पानी पर्ने वा मन बदलिने कारणमा मिल्दैन।',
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
          prompt: 'Ein Ehepaar sucht für eine Woche eine ruhige Ferienwohnung auf einem Bauernhof in Süddeutschland.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Bahnreisen, Unterkünfte & Reiseschutz',
            cards: [
              {
                key: 'a',
                title: 'Nachtzug-Spezial „Sternenlinie“ – Schlafwagen nach Wien & Venedig',
                de: 'Schlafen Sie sich entspannt ans Ziel! Direkte Nachtzüge ab Hamburg und München nach Wien und Venedig. Bequeme Liege- oder Schlafwagen, Fahrradmitnahme möglich. Buchung mindestens 14 Tage im Voraus nötig.',
                marks: [
                  ['nach Wien und Venedig', 'trap'],
                  ['mindestens 14 Tage im Voraus nötig.', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Hostel „Reisefreunde“ – Solo-Treffpunkt mitten in Krakau',
                de: 'Zum ersten Mal allein unterwegs? Unser herzliches Stadthostel im Zentrum von Krakau ist ideal für Alleinreisende: kostenlose Kochabende, geführte Stadtspaziergänge, ruhige Frauenzimmer und preiswerte Einzelzimmer.',
                marks: [
                  ['im Zentrum von Krakau ist ideal für Alleinreisende', 'answer'],
                  ['kostenlose Kochabende, geführte Stadtspaziergänge', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'ReiseSchutz Direkt – Jahres-Auslandskrankenversicherung',
                de: 'Weltweiter Schutz bei plötzlicher Krankheit und Unfall inklusive medizinischem Rücktransport für alle Reisen bis 56 Tage. Nur 19 € pro Jahr für Einzelpersonen, Versicherungsschein sofort per E-Mail. (Kein Reiserücktritt enthalten.)',
                marks: [
                  ['Weltweiter Schutz bei plötzlicher Krankheit und Unfall inklusive medizinischem Rücktransport', 'answer'],
                  ['Versicherungsschein sofort per E-Mail.', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Bauernhof Sonnenhang – Ferienwohnungen im Allgäu',
                de: 'Erholung in den bayerischen Bergen! Zwei helle, ruhige Nichtraucher-Ferienwohnungen mit voll ausgestatteter Küche und Südbalkon auf unserem ruhigen Bio-Bauernhof. Mindestaufenthalt fünf Nächte.',
                marks: [
                  ['ruhige Nichtraucher-Ferienwohnungen', 'clue'],
                  ['Bio-Bauernhof.', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Stadtführung „Abseits der Massen“ – Versteckte Gassen in Florenz',
                de: 'Erleben Sie Florenz ohne Gedränge! In winzigen Gruppen mit maximal acht Personen erkunden wir frühmorgens ab 7:30 Uhr oder abends ab 18:00 Uhr alte Werkstätten und stille Innenhöfe fernab der großen Touristenströme.',
                marks: [
                  ['maximal acht Personen', 'answer'],
                  ['frühmorgens ab 7:30 Uhr', 'answer'],
                  ['fernab der großen Touristenströme.', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Bahn-Beratung „Gleis 9“ – Stressfreie Routen durch Europa',
                de: 'Sie möchten langsam mit dem Zug durch Frankreich, Spanien oder Italien reisen, aber die verschiedenen Sitzplatzreservierungen verwirren Sie? Wir planen Ihre Wunschroute, buchen alle internationalen Reservierungen und vergleichen Pässe für pauschal 25 €.',
                marks: [
                  ['langsam mit dem Zug durch Frankreich, Spanien oder Italien', 'answer'],
                  ['planen Ihre Wunschroute, buchen alle internationalen Reservierungen', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Villa Meerblick – Großes Ferienhaus auf Mallorca',
                de: 'Sonniges Ferienhaus mit eigenem Pool für bis zu zehn Personen. Vermietung ausschließlich wochenweise von Samstag bis Samstag für 2.400 € pro Woche. Keine Einzelzimmervermietung, Haustiere nicht erlaubt.',
                marks: [
                  ['bis zu zehn Personen', 'trap'],
                  ['Keine Einzelzimmervermietung', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Outdoor-Verleih „Leichtgepäck“ – Zelte & Rucksäcke mieten',
                de: 'Warum teure Ausrüstung für eine einzige Tour kaufen? Bei uns leihen Sie geprüfte Trekkingzelte, Isomatten und 60-Liter-Rucksäcke günstig pro Wochenende oder Woche aus – gründlich gereinigt und sofort einsatzbereit.',
                marks: [
                  ['leihen Sie geprüfte Trekkingzelte, Isomatten und 60-Liter-Rucksäcke günstig', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Kultur- und Wanderreise „Grüne Inseln“ – Gruppenreise Irland',
                de: '10-tägige organisierte Bus- und Wanderreise für Erwachsene ab 50 Jahren; inklusive Flüge ab Frankfurt, Vier-Sterne-Hotels und deutschsprachige Reiseleitung. Entdeckungen an der Westküste Irlands.',
                marks: [
                  ['10-tägige organisierte Bus- und Wanderreise für Erwachsene ab 50 Jahren; inklusive Flüge ab Frankfurt', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'Sorglos-Paket „Storno-Plus“ – Reiserücktritt für Familien',
                de: 'Sichert gebuchte Urlaubsreisen bis 6.000 € gegen plötzliche Krankheit, Unfall oder verschobene Prüfungen ab – inklusive Reiseabbruch. Abschluss bis 14 Tage nach Reisebuchung. (Kein Krankenschutz vor Ort.)',
                marks: [
                  ['gebuchte Urlaubsreisen bis 6.000 € gegen plötzliche Krankheit, Unfall', 'answer'],
                  ['Kein Krankenschutz vor Ort.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihre 23-jährige Schwester reist zum ersten Mal allein nach Krakau und sucht eine preiswerte Unterkunft, in der sie leicht andere Reisende trifft.',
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
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'im Zentrum von Krakau ist ideal für Alleinreisende: kostenlose Kochabende, geführte Stadtspaziergänge, ruhige Frauenzimmer und preiswerte Einzelzimmer',
            explain: {
              en: 'Ad b is right in central Kraków, tailored to solo travelers, affordable, and hosts free cooking evenings and city walks to meet people.',
              ne: 'विज्ञापन b क्राकाउ सहरको बीचमा एक्लै यात्रा गर्नेहरूका लागि सस्तो बसाइ र नयाँ साथी भेट्ने कार्यक्रमसहित मिल्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihr Nachbar will im Sommer gemütlich mit der Bahn durch Frankreich und Spanien fahren, findet die Sitzplatzreservierungen aber zu kompliziert und sucht Beratung.',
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
              de: 'Service-Treffer',
              en: 'Service-Match Check',
              ne: 'सेवा मिलान जाँच',
            },
            evidence: 'Wir planen Ihre Wunschroute, buchen alle internationalen Reservierungen und vergleichen Pässe für pauschal 25 €.',
            explain: {
              en: 'Ad f ("Bahn-Beratung Gleis 9") specializes in slow rail trips through France, Spain, and Italy and handles tricky cross-border seat reservations.',
              ne: 'विज्ञापन f ले फ्रान्स, स्पेन र इटालीको रेल रुट योजना बनाइदिन्छ र सबै अन्तर्राष्ट्रिय सिट रिजर्भेसन गरिदिन्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Sie fliegen bald für drei Wochen nach Asien und brauchen schnell noch eine günstige weltweite Krankenversicherung mit Rücktransport per E-Mail.',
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
            answer: 'c',
            trapTag: {
              de: 'Versicherungsart-Treffer',
              en: 'Insurance-Type Match',
              ne: 'बीमा प्रकार मिलान',
            },
            evidence: 'Weltweiter Schutz bei plötzlicher Krankheit und Unfall inklusive medizinischem Rücktransport für alle Reisen bis 56 Tage. Nur 19 € pro Jahr für Einzelpersonen, Versicherungsschein sofort per E-Mail.',
            explain: {
              en: 'Ad c covers worldwide medical emergencies and return transport up to 56 days (3 weeks = 21 days), costs only 19 €/year, and emails the certificate immediately.',
              ne: 'विज्ञापन c ले विश्वव्यापी उपचार र फिर्ती उडान समेट्छ, वर्षको १९ युरो मात्र पर्छ र इमेलमै तुरुन्त कागज पठाउँछ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Eine Familie hat eine Urlaubsreise für 4.500 Euro gebucht und möchte das Geld zurückbekommen, falls sie wegen plötzlicher Krankheit absagen muss.',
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
            answer: 'j',
            trapTag: {
              de: 'Rücktritt-vs.-Krankenschutz-Falle',
              en: 'Cancellation vs. Health Insurance Match',
              ne: 'रद्द बीमा र स्वास्थ्य बीमाको फरक',
            },
            evidence: 'Sichert gebuchte Urlaubsreisen bis 6.000 € gegen plötzliche Krankheit, Unfall oder verschobene Prüfungen ab',
            explain: {
              en: 'Ad j ("Storno-Plus") is trip cancellation insurance for families covering trips up to 6,000 € in case of sudden illness — unlike ad c, which excludes trip cancellation.',
              ne: 'विज्ञापन j परिवारका लागि ६,००० युरोसम्मको यात्रा रद्द बीमा हो; विज्ञापन c मा भने यात्रा रद्द समेटिँदैन।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ein 21-jähriger Student sucht für August eine organisierte Jugend-Gruppenreise per Zug durch Irland – ausdrücklich ganz ohne Flugzeug.',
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
              en: 'Zero-Match Trap (Ad i fails age & flight)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: '10-tägige organisierte Bus- und Wanderreise für Erwachsene ab 50 Jahren; inklusive Flüge ab Frankfurt',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad i goes to Ireland, yet it is for adults 50+ (not a 21-year-old student) and travels by flight and bus instead of train.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन i आयरल्यान्ड जाने भए पनि ५० वर्षमाथिका लागि हो र रेल होइन हवाइजहाज तथा बस यात्रा हो।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Zwei Freundinnen besuchen Florenz im Hochsommer und möchten die Stadt in einer sehr kleinen Gruppe frühmorgens abseits der Touristenmassen erleben.',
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
            answer: 'e',
            trapTag: {
              de: 'Orts-und-Zeit-Match',
              en: 'City & Time-Slot Match',
              ne: 'सहर र समय मिलान',
            },
            evidence: 'In winzigen Gruppen mit maximal acht Personen erkunden wir frühmorgens ab 7:30 Uhr oder abends ab 18:00 Uhr alte Werkstätten und stille Innenhöfe fernab der großen Touristenströme.',
            explain: {
              en: 'Ad e runs tiny Florence walking tours (max. 8 guests) starting early at 7:30 a.m. away from the big tourist crowds.',
              ne: 'विज्ञापन e ले फ्लोरेन्समा बढीमा ८ जनाको सानो समूहमा बिहान ७:३० बजे भिडभाडबाट टाढा घुमाउँछ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Kollege macht im Herbst zum ersten Mal eine einwöchige Zelttour und möchte Zelt und Rucksack günstig ausleihen statt kaufen.',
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
            answer: 'h',
            trapTag: {
              de: 'Mieten-vs.-Kaufen-Match',
              en: 'Rent-Not-Buy Match',
              ne: 'किन्ने होइन भाडामा लिने मिलान',
            },
            evidence: 'Bei uns leihen Sie geprüfte Trekkingzelte, Isomatten und 60-Liter-Rucksäcke günstig pro Wochenende oder Woche aus',
            explain: {
              en: 'Ad h ("Leichtgepäck") rents out trekking tents, pads, and 60-liter backpacks by the weekend or week so occasional travelers don’t have to buy new gear.',
              ne: 'विज्ञापन h मा टेन्ट, म्याट र ब्याकप्याक हप्ताका लागि सस्तोमा भाडामा लिन मिल्छ।',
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
          'In einer Reisezeitschrift wird die Frage diskutiert: „Sollten beliebte Urlaubsstädte eine Eintrittsgebühr für Tagesgäste verlangen?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person für eine Eintrittsgebühr für Tagesgäste? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Thomas für eine Eintrittsgebühr für Tagesgäste in beliebten Urlaubsstädten?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Eintrittsgebühr für Tagesgäste in Urlaubsstädten?',
            cards: [
              {
                key: '20',
                title: 'Sabine, 48, Regensburg',
                de: 'Ich wohne seit zwanzig Jahren in der Altstadt und ärgere mich im Sommer ebenfalls maßlos über verstopfte Gassen und überquellende Mülleimer. Trotzdem halte ich eine Eintrittsgebühr für den völlig falschen Weg: Sie trifft vor allem Familien mit kleinem Geldbeutel, während reiche Gäste einfach lächelnd zahlen. Sinnvoller wäre es, die Zahl der großen Reisebusse klar zu begrenzen.',
                marks: [
                  ['ärgere mich im Sommer ebenfalls maßlos über verstopfte Gassen', 'trap'],
                  ['Trotzdem halte ich eine Eintrittsgebühr für den völlig falschen Weg', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Lukas, 33, Innsbruck',
                de: 'Wir Einheimischen finanzieren mit unseren Steuern die Straßenreinigung, öffentliche Toiletten und den Nahverkehr, während hunderttausende Tagesausflügler nicht einmal eine Übernachtungssteuer zahlen. Eine faire Gebühr von fünf Euro für Gäste, die nicht im Hotel schlafen, ist meiner Meinung nach längst überfällig.',
                marks: [
                  ['Eine faire Gebühr von fünf Euro für Gäste, die nicht im Hotel schlafen, ist meiner Meinung nach längst überfällig.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Lakshmi Shrestha, 20, München',
                de: 'Aus meiner Heimat Nepal kenne ich das Prinzip gut: Auf historischen Tempelplätzen wie in Bhaktapur zahlen ausländische Besucher schon lange eine Eintrittsgebühr, und genau mit diesem Geld werden alte Holzschnitzereien restauriert und die Gassen sauber gehalten. Wenn Studierende eine Ermäßigung bekommen, finde ich eine Tagesgebühr in stark belasteten europäischen Städten absolut sinnvoll.',
                marks: [
                  ['finde ich eine Tagesgebühr in stark belasteten europäischen Städten absolut sinnvoll.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Jürgen, 61, Lübeck',
                de: 'Mir gefällt die Vorstellung überhaupt nicht, dass man am Stadttor bald ein Ticket vorzeigen muss wie in einem Freizeitpark. Eine historische Stadt ist eine offene, lebendige Gemeinschaft für alle Bürgerinnen und Bürger und kein abgesperrtes Museum mit Barcode-Kontrolle. Gegen solche Eintrittsschranken spreche ich mich entschieden aus.',
                marks: [
                  ['Gegen solche Eintrittsschranken spreche ich mich entschieden aus.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Miriam, 29, Bamberg',
                de: 'Ehrlich gesagt war ich früher strikt gegen jede Form von Touristenabgabe. Nachdem ich aber im letzten August erlebt habe, wie in unserer Fußgängerzone nicht einmal mehr ein Rettungswagen durchkam, habe ich meine Ansicht geändert: Wenn ein kleiner Eintrittspreis an Spitzentagen dazu führt, dass mehr Gäste an ruhigen Wochentagen kommen, sollten wir ihn unbedingt einführen.',
                marks: [
                  ['war ich früher strikt gegen jede Form von Touristenabgabe', 'trap'],
                  ['sollten wir ihn unbedingt einführen.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Tobias, 42, Konstanz',
                de: 'In meiner kleinen Buchhandlung nahe dem Hafen leben wir stark von spontanen Ausflüglern aus den Nachbarorten, die am Sonntag einfach mal für ein Eis und einen Spaziergang herkommen. Müssen diese Menschen sich künftig erst online anmelden und Eintritt zahlen, fahren sie eben woandershin – das schadet unseren lokalen Geschäften massiv.',
                marks: [
                  ['fahren sie eben woandershin – das schadet unseren lokalen Geschäften massiv.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Eva, 54, Heidelberg',
                de: 'Alte Brücken, Schlösser und enge Plätze nutzen sich durch Millionen Besucher jedes Jahr enorm ab, und die Instandhaltung verschlingt Unsummen. Ohne einen direkten finanziellen Beitrag der Tagesbesucher können kleine historische Städte ihre Denkmäler bald nicht mehr schützen – deshalb unterstütze ich die Einführung einer solchen Gebühr voll und ganz.',
                marks: [
                  ['deshalb unterstütze ich die Einführung einer solchen Gebühr voll und ganz.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Sabine für eine Eintrittsgebühr für Tagesgäste?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Beschwerde-Trotzdem-Falle',
              en: 'Complains-Yet-Rejects Trap',
              ne: 'गुनासो गरे पनि अस्वीकार गर्ने जाल',
            },
            evidence: 'Trotzdem halte ich eine Eintrittsgebühr für den völlig falschen Weg',
            explain: {
              en: 'Classic Teil 4 trap: Sabine hates crowded alleys too, yet pivots with "Trotzdem" — an entry fee is the wrong path; limiting tour buses is better.',
              ne: 'क्लासिक Teil 4 जाल: साबिनेलाई भिड मन पर्दैन, तर "Trotzdem" पछि उनी प्रवेश शुल्क गलत उपाय हो र बस संख्या घटाउनु ठीक भन्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Lukas für eine Eintrittsgebühr für Tagesgäste?',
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
            evidence: 'Eine faire Gebühr von fünf Euro für Gäste, die nicht im Hotel schlafen, ist meiner Meinung nach längst überfällig.',
            explain: {
              en: 'Lukas thinks a fair 5-Euro day fee is long overdue ("längst überfällig") so day-trippers help pay for cleaning and public transit.',
              ne: 'लुकासका अनुसार होटलमा नबस्ने पाहुनाका लागि ५ युरो शुल्क धेरै अगाडि नै लगाउनुपर्थ्यो ("längst überfällig")।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Lakshmi für eine Eintrittsgebühr für Tagesgäste?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Bedingte-Zustimmung',
              en: 'Yes with Discount Note',
              ne: 'विद्यार्थी छुटसहितको समर्थन',
            },
            evidence: 'finde ich eine Tagesgebühr in stark belasteten europäischen Städten absolut sinnvoll.',
            explain: {
              en: 'Drawing on Nepal’s heritage square fees in Bhaktapur, Lakshmi clearly supports a day fee in overcrowded European cities ("absolut sinnvoll"), with a student discount.',
              ne: 'भक्तपुरको सम्पदा क्षेत्रको उदाहरण दिँदै लक्ष्मीले विद्यार्थी छुटसहित भिडभाड हुने युरोपेली सहरमा दैनिक शुल्क एकदम उपयोगी हुन्छ भन्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Jürgen für eine Eintrittsgebühr für Tagesgäste?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Klare-Ablehnung',
              en: 'Firm Rejection',
              ne: 'स्पष्ट अस्वीकार',
            },
            evidence: 'Gegen solche Eintrittsschranken spreche ich mich entschieden aus.',
            explain: {
              en: 'Jürgen strongly opposes ticket barriers ("spreche ich mich entschieden aus"), arguing historic cities are open communities, not theme parks.',
              ne: 'युर्गेनले सहर मनोरञ्जन पार्क होइन भन्दै यस्ता प्रवेश शुल्कको कडा विरोध ("entschieden aus") गर्छन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Miriam für eine Eintrittsgebühr für Tagesgäste?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Meinungswandel-Falle',
              en: 'Changed-Mind Pivot Trap',
              ne: 'विचार बदलिएको जाल',
            },
            evidence: 'habe ich meine Ansicht geändert: Wenn ein kleiner Eintrittspreis an Spitzentagen dazu führt, dass mehr Gäste an ruhigen Wochentagen kommen, sollten wir ihn unbedingt einführen.',
            explain: {
              en: 'Watch the pivot! Miriam used to oppose fees, but after seeing an ambulance blocked by crowds in August, she changed her mind and says we must definitely introduce it ("unbedingt einführen").',
              ne: 'पहिले विरोध गरे पनि अगस्टको भिडले एम्बुलेन्स नै रोकिएको देखेपछि उनको विचार बदलियो र अब शुल्क पक्कै लगाउनुपर्छ भन्छिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Tobias für eine Eintrittsgebühr für Tagesgäste?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Indirekte-Ablehnung',
              en: 'Implicit Rejection (Business Harm)',
              ne: 'व्यवसाय हानि देखाएर अस्वीकार',
            },
            evidence: 'fahren sie eben woandershin – das schadet unseren lokalen Geschäften massiv.',
            explain: {
              en: 'Tobias warns that forcing spontaneous weekend visitors to register and pay will drive them elsewhere and severely hurt local shops.',
              ne: 'टोबियासका अनुसार शुल्क र अनलाइन दर्ता राखे नजिकका आगन्तुक अर्को ठाउँ जान्छन् र स्थानीय पसललाई ठूलो घाटा हुन्छ।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Eva für eine Eintrittsgebühr für Tagesgäste?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Direkte-Zustimmung',
              en: 'Direct Support',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'deshalb unterstütze ich die Einführung einer solchen Gebühr voll und ganz.',
            explain: {
              en: 'Eva fully supports introducing the fee ("voll und ganz") to fund repairs and protect historic bridges and monuments.',
              ne: 'पुराना पुल र सम्पदा जोगाउन खर्च चाहिने भएकाले इभाले यो शुल्कको पूरै समर्थन ("voll und ganz") गर्छिन्।',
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
          'Lesen Sie die folgende Hausordnung und Buchungsinformation eines Stadthostels mit Ferienwohnungen. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Hausordnung & Buchungsbedingungen',
            subhead: 'Stadthostel & Apartments „Alte Post“ · Nürnberg · Gültig ab Mai',
            paragraphs: [
              {
                de: '1. Anreise, Nachtzugang und Kaution: Der reguläre Check-in findet täglich zwischen 15:00 und 22:00 Uhr an der Rezeption statt. Da unsere Rezeption nachts nicht besetzt ist, ist eine späte Anreise nach 22:00 Uhr ausschließlich mit einem digitalen Türcode möglich, den Sie mindestens einen Tag vor Anreise per E-Mail anfordern müssen. Alle Gäste zeigen beim Einchecken einen amtlichen Lichtbildausweis. Für private Ferienwohnungen blocken wir zusätzlich 100 Euro Kaution auf einer Bank- oder Kreditkarte; eine Kaution in bar wird nicht angenommen.',
                marks: [
                  ['Rezeption nachts nicht besetzt', 'trap'],
                  ['ausschließlich mit einem digitalen Türcode möglich, den Sie mindestens einen Tag vor Anreise per E-Mail anfordern müssen', 'answer'],
                ],
              },
              {
                de: '2. Stornierung und Umbuchung: Buchungen im Standard-Tarif können bis spätestens 48 Stunden vor dem Anreisetag kostenfrei storniert werden. Bei unserem günstigeren Frühbucher-Tarif ist eine Rückerstattung des Reisepreises ausgeschlossen; Sie können Ihren Aufenthalt jedoch einmalig gegen eine Bearbeitungsgebühr von 15 Euro auf ein anderes Datum innerhalb von sechs Monaten verschieben.',
                marks: [
                  ['Standard-Tarif können bis spätestens 48 Stunden vor dem Anreisetag kostenfrei storniert werden', 'trap'],
                  ['Sie können Ihren Aufenthalt jedoch einmalig gegen eine Bearbeitungsgebühr von 15 Euro auf ein anderes Datum innerhalb von sechs Monaten verschieben.', 'answer'],
                ],
              },
              {
                de: '3. Gemeinschaftsküche und Nachtruhe: Hostelgästen steht unsere Gemeinschaftsküche im Erdgeschoss von 6:30 bis 22:00 Uhr offen. Bitte kleben Sie auf alle Lebensmittel im gemeinsamen Kühlschrank ein Etikett mit Ihrem Namen und Abreisedatum. Unbeschriftete oder abgelaufene Vorräte werden im Rahmen der wöchentlichen Reinigung jeden Sonntag um 11:00 Uhr entsorgt. Ab 22:30 Uhr gilt im gesamten Haus sowie im Innenhof strenge Nachtruhe.',
                marks: [
                  ['von 6:30 bis 22:00 Uhr offen', 'trap'],
                  ['Unbeschriftete oder abgelaufene Vorräte werden im Rahmen der wöchentlichen Reinigung jeden Sonntag um 11:00 Uhr entsorgt.', 'answer'],
                ],
              },
              {
                de: '4. Gepäck, Fahrräder und Haustiere: Am An- und Abreisetag nutzen Sie unsere Gepäckfächer im Keller kostenlos (eigenes Schloss mitbringen oder gegen 5 Euro Pfand ausleihen). Fahrräder dürfen nicht mit in die Flure oder Zimmer genommen werden, sondern parken sicher im abschließbaren Fahrradschuppen im Hof. In den Mehrbettzimmern sind Haustiere aus Rücksicht auf Allergiker grundsätzlich verboten; in unseren abgeschlossenen Ferienwohnungen ist ein Hund nach vorheriger Anmeldung für 12 Euro pro Nacht willkommen.',
                marks: [
                  ['In den Mehrbettzimmern sind Haustiere aus Rücksicht auf Allergiker grundsätzlich verboten', 'trap'],
                  ['in unseren abgeschlossenen Ferienwohnungen ist ein Hund nach vorheriger Anmeldung für 12 Euro pro Nacht willkommen.', 'answer'],
                ],
              },
              {
                de: '5. Schlüsselkarten und Fundsachen: Bei Verlust einer Zimmerkarte berechnen wir eine Ersatzgebühr von 10 Euro. Vergessene Kleidungsstücke oder Ladegeräte bewahren wir vier Wochen lang an der Rezeption auf und senden sie auf Wunsch per Paket nach Hause – die Versandkosten tragen die Gäste selbst.',
                marks: [
                  ['bewahren wir vier Wochen lang an der Rezeption auf', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Was müssen Gäste tun, wenn ihr Zug erst um 23:00 Uhr ankommt?',
            options: [
              { key: 'a', label: 'a', text: 'An der Nachtrezeption klingeln und die Kaution bar bezahlen.' },
              { key: 'b', label: 'b', text: 'Die Buchung automatisch auf den nächsten Vormittag verschieben.' },
              { key: 'c', label: 'c', text: 'Mindestens einen Tag vorher per E-Mail einen digitalen Türcode bestellen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Frist-und-Verfahren-Falle',
              en: 'Advance-Step Trap',
              ne: 'पहिले नै गर्नुपर्ने प्रक्रियाको जाल',
            },
            evidence: 'ausschließlich mit einem digitalen Türcode möglich, den Sie mindestens einen Tag vor Anreise per E-Mail anfordern müssen',
            explain: {
              en: 'There is no night reception staff after 22:00, and cash deposits are refused. Late arrivals need a digital door code requested by email at least one day ahead.',
              ne: 'राति १० बजेपछि रिसेप्सनमा कर्मचारी हुँदैनन्; ढिलो पुग्नेले कम्तीमा एक दिनअगाडि इमेलबाट डिजिटल ढोका कोड माग्नुपर्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was gilt für eine Buchung im günstigeren Frühbucher-Tarif?',
            options: [
              { key: 'a', label: 'a', text: 'Man kann das Reisedatum gegen eine Gebühr einmalig ändern.' },
              { key: 'b', label: 'b', text: 'Man kann bis 48 Stunden vorher kostenlos stornieren.' },
              { key: 'c', label: 'c', text: 'Jede Änderung oder Verschiebung des Termins ist ausgeschlossen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Tarif-Verwechslungs-Falle',
              en: 'Standard vs. Early-Bird Trap',
              ne: 'ट्यारिफ साट्ने जाल',
            },
            evidence: 'Sie können Ihren Aufenthalt jedoch einmalig gegen eine Bearbeitungsgebühr von 15 Euro auf ein anderes Datum innerhalb von sechs Monaten verschieben.',
            explain: {
              en: 'Free cancellation 48 hours ahead only applies to the Standard rate. Early-bird bookings cannot be refunded, yet can be rescheduled once within 6 months for 15 €.',
              ne: '४८ घण्टाअगाडि निःशुल्क रद्द त Standard ट्यारिफमा मात्र मिल्छ। Frühbucher मा पैसा फिर्ता हुँदैन, तर १५ युरो तिरेर ६ महिनाभित्र एकपटक मिति सार्न मिल्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Wann wirft das Personal unbeschriftete Lebensmittel aus dem Kühlschrank weg?',
            options: [
              { key: 'a', label: 'a', text: 'Jeden Abend direkt nach Küchenschluss um 22:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Einmal in der Woche am Sonntagvormittag.' },
              { key: 'c', label: 'c', text: 'Sofort einen Tag nach dem Check-in.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Uhrzeit-Misch-Falle',
              en: 'Time-Swap Trap (22:00 vs. Sunday 11:00)',
              ne: 'समय साट्ने जाल',
            },
            evidence: 'Unbeschriftete oder abgelaufene Vorräte werden im Rahmen der wöchentlichen Reinigung jeden Sonntag um 11:00 Uhr entsorgt.',
            explain: {
              en: '22:00 is simply when the shared kitchen closes. Unlabeled food is thrown away during the weekly cleaning every Sunday at 11:00 ("Sonntagvormittag").',
              ne: 'राति १० बजे त भान्सा बन्द हुने समय हो; नाम नलेखिएको खाना हप्ताको एकपटक आइतबार बिहान ११ बजे फालिन्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Unter welcher Bedingung dürfen Gäste einen Hund mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'In allen Zimmern, solange der Hund ruhig bleibt.' },
              { key: 'b', label: 'b', text: 'In Mehrbettzimmern gegen fünf Euro Pfand.' },
              { key: 'c', label: 'c', text: 'Nur in einer privaten Ferienwohnung nach vorheriger Anmeldung.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Bereichs-Unterscheidungs-Falle',
              en: 'Dorm vs. Apartment Rule Trap',
              ne: 'कोठा प्रकारको नियम जाल',
            },
            evidence: 'in unseren abgeschlossenen Ferienwohnungen ist ein Hund nach vorheriger Anmeldung für 12 Euro pro Nacht willkommen.',
            explain: {
              en: 'Pets are strictly banned in dorm rooms ("grundsätzlich verboten"); a dog is only allowed in private holiday apartments with prior registration for 12 €/night (5 € is the padlock deposit).',
              ne: 'साझा कोठामा घरपालुवा जनावर पूरै निषेध छ; निजी अपार्टमेन्टमा मात्र पहिले जानकारी गराएर प्रति रात १२ युरोमा कुकुर ल्याउन मिल्छ।',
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
          'Sie sind gerade von Ihrer ersten kleinen Alleinreise mit dem Zug nach Salzburg zurückgekehrt. Schreiben Sie Ihrem Freund Paul eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, wie Ihre Zugfahrt und Ihre Unterkunft (Hostel oder Ferienwohnung) waren.',
            en: 'Describe how your train ride and accommodation (hostel or holiday apartment) went.',
            ne: 'तपाईंको रेल यात्रा र बसाइ (होस्टेल वा अपार्टमेन्ट) कस्तो रह्यो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, was Ihnen am Alleinreisen besonders gut gefallen hat.',
            en: 'Explain what you liked most about traveling solo.',
            ne: 'एक्लै यात्रा गर्दा तपाईंलाई सबैभन्दा के मन पर्‍यो कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie Paul vor, sich nächste Woche zu treffen, um Fotos anzusehen und einen gemeinsamen Ausflug zu planen.',
            en: 'Suggest meeting Paul next week to look at photos and plan a weekend trip together.',
            ne: 'अर्को हप्ता भेटेर फोटो हेर्ने र सँगै सानो यात्राको योजना बनाउने प्रस्ताव पउललाई गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets clearly covered with warm du-register greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीसँगको न्यानो सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear three-paragraph structure linked with natural B1 connectors (obwohl, weil, außerdem, deshalb).',
            ne: 'स्पष्ट तीन अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (obwohl, weil, außerdem, deshalb) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific travel words (Regionalzug, Einzelzimmer, Gemeinschaftsküche, flexibel, spontane Pausen) instead of repeating "schön".',
            ne: '"schön" दोहोर्‍याउनुको सट्टा सान्दर्भिक यात्रा शब्द (Regionalzug, Einzelzimmer, Gemeinschaftsküche, flexibel)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean Perfekt narrative, accurate verb-final subordinate clauses, and polite Konjunktiv II suggestion ("könnten wir").',
            ne: 'शुद्ध भूतकाल (Perfekt), सहायक वाक्यको अन्त्यमा क्रिया र विनम्र प्रस्ताव ("könnten wir")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Paul,

ich bin gestern von meinem ersten Solo-Wochenende in Salzburg zurückgekommen und muss dir sofort erzählen! Die langsame Fahrt im Regionalzug war herrlich entspannt, weil ich die Berge direkt am Fenster vorbeiziehen sehen konnte. Übernachtet habe ich in einem gemütlichen kleinen Hostel mit Gemeinschaftsküche, wo ich abends sofort zwei nette Studentinnen aus Italien kennengelernt habe.

Am Alleinreisen hat mir besonders gefallen, dass ich völlig frei entscheiden konnte, wann ich eine Kaffeepause mache oder durch ruhige Seitengassen spaziere.

Hast du nächsten Donnerstag um 18 Uhr Zeit? Dann könnten wir meine Fotos anschauen und eine gemeinsame Zugtour planen!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Paul,', 'clue'],
            ['Die langsame Fahrt im Regionalzug war herrlich entspannt, weil ich die Berge direkt am Fenster vorbeiziehen sehen konnte. Übernachtet habe ich in einem gemütlichen kleinen Hostel', 'answer'],
            ['dass ich völlig frei entscheiden konnte, wann ich eine Kaffeepause mache', 'answer'],
            ['Hast du nächsten Donnerstag um 18 Uhr Zeit? Dann könnten wir meine Fotos anschauen und eine gemeinsame Zugtour planen!', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 100 words: answers all 3 bullets with vivid detail, keeps warm du-register throughout, nails verb-final word order ("weil ich … sehen konnte", "dass ich … entscheiden konnte"), and ends with a concrete day/time proposal.',
            ne: '१०० शब्दमा पूरा ४०/४० अंक: तीनै बुँदा रोचक विवरणसहित समेटिएको छ, साथीसँगको शैली मिलेको छ, "weil" र "dass" पछि क्रिया अन्त्यमा छ र पक्का बार-समयसहित भेट्ने प्रस्ताव छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Paul,

wie geht es dir? Ich war am Wochenende allein in Salzburg. Die Reise mit dem Zug war sehr schön und mein Zimmer war auch sehr gut. Ich habe dort viele Sachen gesehen und gut gegessen. Alleinreisen gefällt mir gut, weil ich kann alles machen, was ich will.

Wollen wir uns nächste Woche treffen? Ich habe viele Fotos gemacht.

Viele Grüße
Lakshmi`,
          marks: [
            ['war sehr schön und mein Zimmer war auch sehr gut.', 'trap'],
            ['weil ich kann alles machen', 'trap'],
            ['Wollen wir uns nächste Woche treffen?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40 (63 words): stays vague about the accommodation type (hostel or apartment?), forgets to suggest planning a joint trip in bullet 3, repeats flat A1 words ("sehr schön", "sehr gut"), and puts the verb in position 2 after "weil".',
            ne: 'होस्टेल कि अपार्टमेन्ट भन्ने खुलेको छैन, सँगै यात्रा योजना बनाउने भाग छुटेको छ, A1 स्तरका सामान्य शब्द दोहोरिएका छन् र "weil ich kann" मा क्रिया अन्त्यमा गएको छैन।',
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
          'In einem Online-Reiseforum wird das Thema „Zugreise statt Kurzstreckenflug – lohnt sich langsames Reisen?“ diskutiert. Sie lesen folgenden Beitrag von Markus: „Mit dem Flugzeug bin ich in einer Stunde am Ziel und zahle oft weniger als für die Bahn. Langsame Zugreisen kosten mir im kurzen Jahresurlaub einfach zu viel Zeit.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Markus’ Beitrag ein.',
            en: 'Briefly respond to Markus’s post.',
            ne: 'मार्कुसको पोस्टमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zum langsamen Reisen mit der Bahn.',
            en: 'State your own clear opinion on slow travel by train.',
            ne: 'रेलबाट बिस्तारै गरिने यात्राबारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie ein konkretes Beispiel oder eine Erfahrung, um Ihre Meinung zu begründen.',
            en: 'Support your opinion with a concrete example or personal experience.',
            ne: 'आफ्नो विचार पुष्टि गर्न ठोस उदाहरण वा आफ्नै अनुभव दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reply to Markus, clear position, real example, ~80 words, forum style (no email greeting/closing needed).',
            ne: 'मार्कुसको विचारमा प्रतिक्रिया, स्पष्ट पक्ष, ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात-अन्त्य चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Smooth reasoning with balanced connectors (zwar … aber, Meiner Meinung nach, außerdem, deshalb).',
            ne: '"zwar … aber", "Meiner Meinung nach", "außerdem" बाट सुसंगत तर्क प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Relevant B1 travel terms (Sicherheitskontrolle, Klimaschutz, Stadtzentrum, entspannt, Nachtzug) without copying Markus word for word.',
            ne: 'मार्कुसका वाक्य नक्कल नगरी सान्दर्भिक B1 शब्द (Sicherheitskontrolle, Klimaschutz, Nachtzug)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Error-free Nebensätze, accurate comparison forms, and clean verb placement.',
            ne: 'शुद्ध सहायक वाक्य, तुलनात्मक रूप र सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Markus hat zwar recht, dass Flüge auf den ersten Blick schneller und manchmal günstiger wirken. Trotzdem bin ich klar für langsames Reisen mit der Bahn innerhalb Europas.

Meiner Meinung nach beginnt der Urlaub im Zug schon bei der Abfahrt, weil man ohne lange Sicherheitskontrollen direkt von Stadtzentrum zu Stadtzentrum fährt und gleichzeitig das Klima schont. Als ich letzten Sommer mit dem Nachtzug nach Wien gefahren bin, habe ich unterwegs ruhig gelesen, geschlafen und mir sogar eine Hotelnacht gespart.

Deshalb lohnt sich die Bahn auf kurzen und mittleren Strecken viel mehr, als viele denken.`,
          marks: [
            ['Markus hat zwar recht,', 'clue'],
            ['Trotzdem bin ich klar für langsames Reisen mit der Bahn innerhalb Europas.', 'answer'],
            ['weil man ohne lange Sicherheitskontrollen direkt von Stadtzentrum zu Stadtzentrum fährt und gleichzeitig das Klima schont.', 'answer'],
            ['Als ich letzten Sommer mit dem Nachtzug nach Wien gefahren bin,', 'answer'],
          ],
          why: {
            en: 'Full 40/40 in 93 words: engages Markus directly with "zwar … Trotzdem", takes a clear stance, gives a vivid night-train-to-Vienna example, keeps proper forum tone (no letter greeting), and shows clean B1 grammar throughout.',
            ne: '९३ शब्दमा पूरा ४०/४० अंक: "zwar … Trotzdem" बाट मार्कुसको तर्कमा सन्तुलित जवाफ, स्पष्ट मत, भियनाको रात्रिकालीन रेलको ठोस अनुभव र शुद्ध B1 व्याकरण छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen,

Fliegen ist schnell, aber Zugfahren ist auch gut für die Umwelt. Viele Leute fahren gern mit dem Zug, weil man sieht die Natur. Aber manchmal hat der Zug Verspätung und Tickets sind teuer. Im Urlaub wollen manche schnell ankommen, andere haben mehr Zeit. Beides hat Vor- und Nachteile. Man muss selbst wissen, was man besser findet.

Viele Grüße`,
          marks: [
            ['Hallo zusammen,', 'trap'],
            ['weil man sieht die Natur.', 'trap'],
            ['Beides hat Vor- und Nachteile.', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 26/40 (60 words): ignores Markus completely, adds an unnecessary email greeting and sign-off, sits on the fence without a clear stance or concrete example, and makes a verb-position mistake ("weil man sieht").',
            ne: 'मार्कुसको भनाइमा प्रतिक्रिया छैन, अनावश्यक चिठीको सुरुवात-अन्त्य छ, स्पष्ट मत र उदाहरणबिना सामान्य कुरा मात्र छ र "weil man sieht" मा क्रिया स्थान गलत छ।',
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
          'Sie haben bei Frau Weber eine kleine Ferienwohnung am Bodensee für dieses Wochenende gebucht. Wegen einer Streckensperrung bei der Bahn kommen Sie am Freitagabend leider erst gegen 21:00 Uhr statt 19:00 Uhr an. Schreiben Sie eine kurze formelle E-Mail an Frau Weber (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie kurz den Grund für die spätere Ankunft.',
            en: 'Apologize politely and briefly give the reason for arriving later.',
            ne: 'शिष्ट माफी मागेर ढिलो पुग्ने कारण छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Fragen Sie, wie Sie um 21:00 Uhr den Schlüssel für die Wohnung erhalten können.',
            en: 'Ask how you can get the apartment key at 21:00.',
            ne: 'बेलुका ९ बजे अपार्टमेन्टको साँचो कसरी लिन सकिन्छ भनेर सोध्नुहोस्।',
          },
          {
            de: 'Bitten Sie freundlich um eine kurze Rückmeldung.',
            en: 'Politely ask for a quick reply.',
            ne: 'छोटो जवाफका लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 points covered politely with exact formal greeting ("Sehr geehrte Frau Weber,") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा स्पष्ट पूरा र सही औपचारिक सुरुवात-अन्त्य तथा पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Crisp, polite two-paragraph flow staying right around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र विनम्र दुई अनुच्छेदको प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Appropriate formal phrasing (Umstände, höflich entschuldigen, Schlüsselübergabe, kurze Rückmeldung) without casual slang.',
            ne: 'उपयुक्त औपचारिक शब्द (Umstände, höflich entschuldigen, kurze Rückmeldung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate "da/weil" clause, indirect "wie"-question with verb at the end, and capitalized "Sie / Ihnen".',
            ne: 'सही "da/weil" वाक्य, अन्त्यमा क्रिया भएको "wie"-प्रश्न र ठूलो अक्षरको "Sie / Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Weber,

leider komme ich am Freitag erst gegen 21:00 Uhr an, da mein Zug wegen einer Streckensperrung umgeleitet wird. Dafür möchte ich mich höflich bei Ihnen entschuldigen.

Könnten Sie mir bitte schreiben, wie ich dann den Wohnungsschlüssel bekomme? Über eine kurze Rückmeldung freue ich mich sehr.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Weber,', 'clue'],
            ['da mein Zug wegen einer Streckensperrung umgeleitet wird.', 'answer'],
            ['möchte ich mich höflich bei Ihnen entschuldigen.', 'answer'],
            ['Könnten Sie mir bitte schreiben, wie ich dann den Wohnungsschlüssel bekomme?', 'answer'],
            ['Über eine kurze Rückmeldung freue ich mich sehr.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (54 words): exact formal greeting and full-name sign-off, clear reason with "da", polite apology, soft Konjunktiv II indirect question ("wie ich … bekomme"), and warm request for a reply.',
            ne: '५४ शब्दमा पूरा २०/२० अंक: सही औपचारिक सुरुवात र पूरा नाम, "da" सहित कारण र माफी, "Könnten Sie…" बाट विनम्र साँचो प्रश्न र छोटो जवाफको अनुरोध छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Weber,

ich komme am Freitag erst um 21 Uhr, weil der Zug hat Verspätung. Wo ist dann der Schlüssel für die Wohnung? Bitte schreiben Sie schnell zurück!

Tschüss
Lakshmi`,
          marks: [
            ['Hallo Frau Weber,', 'trap'],
            ['weil der Zug hat Verspätung.', 'trap'],
            ['Bitte schreiben Sie schnell zurück!', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (31 words): "Hallo" and "Tschüss" clash with formal Sie-register, misses the apology completely, uses a pushy command ("schreiben Sie schnell zurück!"), and gets verb order wrong after "weil".',
            ne: '"Hallo" र "Tschüss" औपचारिक शैलीमा मिल्दैन, माफी पूरै छुटेको छ, आदेशजस्तो भाषा छ र "weil der Zug hat" मा क्रियाको स्थान गलत छ।',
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
        promptTitle: 'Einen viertägigen Städtetrip mit der Bahn planen',
        directionsDe:
          'Nach den Prüfungen möchten Sie und Ihr Partner / Ihre Partnerin zusammen vier Tage mit dem Zug in eine europäische Stadt (z. B. Prag oder Wien) reisen. Planen Sie gemeinsam alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Ziel & Zugverbindung?',
            prompt: 'Welche Stadt passt am besten, und fahren Sie mit dem Tages- oder Nachtzug?',
            cue: 'Stichwort: Wien · direkter Tageszug am Morgen (Sparpreis)',
          },
          {
            head: 'Hostel oder Ferienwohnung?',
            prompt: 'Wo übernachten Sie – günstiges Hostel mit Kontakt oder ruhige Ferienwohnung?',
            cue: 'Stichwort: ruhiges Zweibettzimmer in kleinem Hostel mit Küche',
          },
          {
            head: 'Programm abseits der Massen?',
            prompt: 'Was möchten Sie unternehmen, ohne nur in überfüllten Touristenstraßen zu stehen?',
            cue: 'Stichwort: Wochenmarkt, ruhige Viertel, Museum frühmorgens',
          },
          {
            head: 'Buchung & Reiseversicherung?',
            prompt: 'Wer reserviert Tickets und Unterkunft, und brauchen Sie eine Reiseversicherung?',
            cue: 'Stichwort: Aufgaben teilen · günstige Auslandskrankenversicherung prüfen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich schon total auf unseren Kurztrip nach den Prüfungen. Sollen wir nicht einfach billig nach Rom fliegen, dann sind wir blitzschnell dort?',
            en: 'Hi Lakshmi! I’m really excited for our short trip after the exams. Shouldn’t we just take a cheap flight to Rome so we get there super fast?',
            ne: 'हाई लक्ष्मी! परीक्षापछिको सानो यात्राको लागि म एकदम उत्साहित छु। सस्तो फ्लाइटमा सीधै रोम उड्ने हो? छिट्टै पुगिन्छ नि!',
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Stimmt, Wien mit dem Zug ist viel entspannter! Sollen wir für vier Tage ein teures Hotel direkt am Stephansplatz nehmen oder lieber ein großes Zwölf-Bett-Zimmer im Partyhostel?',
            en: 'True, Vienna by train is way more relaxed! Should we get a pricey hotel right by Stephansplatz for four days or a big 12-bed dorm in a party hostel?',
            ne: 'हो त, रेलमा भियना जानु निकै आरामदायी हुन्छ! चार दिनको लागि मुख्य चोककै महँगो होटल लिने कि पार्टी होस्टेलको १२ बेड कोठा?',
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Perfekte Lösung! Und wie teilen wir die Vorbereitung auf? Brauchen wir für Österreich überhaupt eine Reiseversicherung?',
            en: 'Great solution! And how should we split up the prep? Do we even need travel insurance for Austria?',
            ne: 'गजबको समाधान! अनि तयारीको काम कसरी बाँड्ने? अस्ट्रिया जान पनि यात्रा बीमा चाहिन्छ र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich schon total auf unseren Kurztrip nach den Prüfungen. Sollen wir nicht einfach billig nach Rom fliegen, dann sind wir blitzschnell dort?',
            marks: [
              ['billig nach Rom fliegen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Niklas! Rom ist zwar wunderschön, aber für nur vier Tage verlieren wir am Flughafen viel zu viel Zeit und im Sommer ist es dort völlig überlaufen. Wie wäre es stattdessen mit Wien? Mit dem direkten Zug sind wir in gut vier Stunden mitten im Zentrum, reisen viel umweltfreundlicher und genießen schon die Landschaft unterwegs.',
            marks: [
              ['Wie wäre es stattdessen mit Wien?', 'clue'],
              ['Mit dem direkten Zug sind wir in gut vier Stunden mitten im Zentrum', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Stimmt, Wien mit dem Zug ist viel entspannter! Sollen wir ein Hotel direkt am Stephansplatz nehmen oder lieber ganz billig ein Zwölf-Bett-Zimmer im Partyhostel?',
            marks: [
              ['Hotel direkt am Stephansplatz', 'trap'],
              ['Zwölf-Bett-Zimmer im Partyhostel', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ein Hotel im Zentrum sprengt unser Budget, und in einem Partyhostel bekommen wir bestimmt kaum Schlaf. Ich schlage einen guten Mittelweg vor: ein kleines, ruhiges Hostel oder eine einfache Ferienwohnung in einem angenehmen Wohnviertel wie Neubau – mit eigener Küche fürs Frühstück, damit wir Geld sparen.',
            marks: [
              ['Ich schlage einen guten Mittelweg vor:', 'clue'],
              ['ein kleines, ruhiges Hostel oder eine einfache Ferienwohnung in einem angenehmen Wohnviertel', 'answer'],
              ['mit eigener Küche fürs Frühstück', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Super Idee! Und was machen wir vor Ort, damit wir nicht den ganzen Tag in langen Schlangen stehen? Und wie sieht es mit Buchung und Reiseversicherung aus?',
            marks: [
              ['in langen Schlangen stehen', 'clue'],
              ['Buchung und Reiseversicherung', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Bekannte Museen besuchen wir am besten gleich morgens um neun Uhr mit Online-Ticket, und nachmittags erkunden wir entspannt lokale Märkte, kleine Buchläden und ruhige Parks. Ich vergleiche heute Abend die Bahn-Sparpreise und reserviere unsere Sitzplätze. Könntest du nach zwei passenden Unterkünften suchen? Außerdem sollte jeder kurz prüfen, ob eine Auslandskrankenversicherung aktiv ist – die kostet unter zwanzig Euro im Jahr und gibt uns volle Sicherheit. Einverstanden?',
            marks: [
              ['gleich morgens um neun Uhr mit Online-Ticket', 'answer'],
              ['lokale Märkte, kleine Buchläden und ruhige Parks', 'answer'],
              ['vergleiche heute Abend die Bahn-Sparpreise', 'answer'],
              ['Könntest du nach zwei passenden Unterkünften suchen?', 'clue'],
              ['Auslandskrankenversicherung aktiv ist', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Examiners look for active teamwork: politely push back on two partner suggestions ("Rom … zu viel Zeit", "Partyhostel … kaum Schlaf"), offer a balanced middle ground, and wrap up with clear split responsibilities ("Ich vergleiche …, könntest du …?").',
          ne: 'परीक्षकले साँचो सहकार्य हेर्छन्: साथीका दुई प्रस्तावमा शिष्ट तर्कसहित विकल्प दिनुहोस्, सन्तुलित समाधान निकाल्नुहोस् र अन्त्यमा काम स्पष्ट बाँड्नुहोस्।',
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
        promptTitle: 'Allein reisen – Freiheit oder Risiko?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie das Thema vor und nennen Sie kurz die Schritte Ihres Vortrags.',
            cue: 'Begrüßung · Allein reisen · 4 Punkte im Überblick',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Sind Sie selbst schon einmal allein verreist oder möchten Sie es ausprobieren?',
            cue: 'Erster Solo-Zugtrip nach Salzburg · ruhig & selbstbewusst',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie verbreitet ist das Alleinreisen in Nepal, besonders unter jungen Menschen?',
            cue: 'Viele Solo-Trekker aus dem Ausland · Nepalesen reisen meist in Gruppen, Trend ändert sich langsam',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vorteile und Nachteile hat das Alleinreisen?',
            cue: 'Vorteil: 100 % Freiheit & neue Kontakte · Nachteil: teurere Zimmer & Sicherheitsfragen',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre eigene Meinung zusammen, danken Sie den Zuhörern und bitten Sie um Fragen.',
            cue: 'Gute Vorbereitung + Reiseversicherung = tolles Erlebnis · Dank · Fragen?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir beginnen jetzt mit Teil zwei. Bitte stellen Sie Ihr Thema mithilfe Ihrer fünf Folien vor. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We will start Part 2 now. Please present your topic using your five slides. You have about three minutes.',
            ne: 'अब हामी भाग २ सुरु गर्छौँ। कृपया पाँच स्लाइडको सहायताले आफ्नो विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Sprechen Sie bitte möglichst frei und schauen Sie dabei auch Ihren Gesprächspartner an. Bitte schön!',
            en: 'Please try to speak as freely as possible and make eye contact with your partner too. Go ahead!',
            ne: 'सकेसम्म खुलेर बोल्नुहोस् र आफ्नो साथीतिर पनि हेरेर कुरा राख्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Allein reisen – Freiheit oder Risiko?“ sprechen. Zuerst erzähle ich kurz von meiner eigenen Erfahrung. Danach beschreibe ich die Situation in meinem Heimatland Nepal, vergleiche die wichtigsten Vor- und Nachteile und fasse zum Schluss meine persönliche Meinung zusammen.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Zuerst erzähle ich', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['meine persönliche Meinung zusammen.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine eigenen Erfahrungen angeht, habe ich vor Kurzem meinen allerersten Wochenendtrip ganz allein mit dem Zug nach Salzburg gemacht. Am ersten Abend war ich noch ein kleines bisschen nervös, aber schon am nächsten Morgen habe ich es riesig genossen, in meinem eigenen Tempo durch ruhige Gassen zu schlendern. In der Gemeinschaftsküche meines Hostels kam ich außerdem sofort mit anderen Reisenden ins Gespräch.',
            marks: [
              ['Was meine eigenen Erfahrungen angeht,', 'clue'],
              ['meinen allerersten Wochenendtrip ganz allein mit dem Zug nach Salzburg gemacht.', 'answer'],
              ['in meinem eigenen Tempo durch ruhige Gassen zu schlendern.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal ist das Bild beim Alleinreisen ziemlich geteilt. Auf der einen Seite besuchen jedes Jahr tausende internationale Alleinreisende Städte wie Kathmandu und Pokhara oder wandern in den Bergen. Unter jungen Nepalesinnen und Nepalesen reisen die meisten dagegen traditionell lieber in der Familie oder in großen Freundesgruppen – vor allem, weil sich Eltern bei jungen Frauen oft Sorgen um die Sicherheit machen. In den letzten Jahren wagen aber immer mehr Studierende kurze Solo-Trips mit guter Vorbereitung.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['besuchen jedes Jahr tausende internationale Alleinreisende Städte wie Kathmandu und Pokhara', 'answer'],
              ['reisen die meisten dagegen traditionell lieber in der Familie oder in großen Freundesgruppen', 'answer'],
              ['wagen aber immer mehr Studierende kurze Solo-Trips mit guter Vorbereitung.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Natürlich hat das Alleinreisen klare Vor- und Nachteile. Der größte Vorteil ist die absolute Freiheit: Man muss keine Kompromisse bei der Tagesplanung machen, lernt offener neue Menschen kennen und wird deutlich selbstbewusster. Auf der anderen Seite bezahlt man Einzelzimmer oder Ferienwohnungen allein oft teurer, und im Krankheitsfall oder bei verspäteten Zügen hat man niemanden direkt an seiner Seite, der sofort hilft.',
            marks: [
              ['Der größte Vorteil ist die absolute Freiheit:', 'answer'],
              ['lernt offener neue Menschen kennen und wird deutlich selbstbewusster.', 'answer'],
              ['Auf der anderen Seite bezahlt man Einzelzimmer oder Ferienwohnungen allein oft teurer', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach überwiegt die Freiheit deutlich – vorausgesetzt, man plant klug: Eine gute Auslandskrankenversicherung, seriöse Unterkünfte und regelmäßige kurze Nachrichten an die Familie reduzieren die Risiken enorm. Ich kann jedem empfehlen, es zumindest einmal für ein kurzes Wochenende auszuprobieren. Damit bin ich am Ende meines Vortrags. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach überwiegt die Freiheit deutlich', 'answer'],
              ['Eine gute Auslandskrankenversicherung, seriöse Unterkünfte und regelmäßige kurze Nachrichten an die Familie reduzieren die Risiken enorm.', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Keep steady pacing (~35 seconds per slide) so Slide 5 never gets rushed. Use clean transitions ("Was meine eigenen Erfahrungen angeht…", "In meinem Heimatland Nepal…", "Auf der anderen Seite…") and finish with a polite thank-you and invitation for questions.',
          ne: 'हरेक स्लाइड करिब ३५ सेकेन्डको सन्तुलनमा बोल्नुहोस् ताकि अन्तिम स्लाइड हतारमा नछुटोस्। स्पष्ट जोड्ने वाक्य प्रयोग गरी धन्यवाद र प्रश्नको निमन्त्रणासँगै टुङ्ग्याउनुहोस्।',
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
          'Nach Ihrer Präsentation beantworten Sie spontan Rückfragen Ihres Partners und der Prüfenden. Danach geben Sie eine kurze, wertschätzende Rückmeldung zur Präsentation Ihres Partners (Thema: „Übertourismus in beliebten Städten – wie reisen wir fairer?“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Auf Rückfragen reagieren',
            prompt: 'Beantworten Sie zwei konkrete Rückfragen zu Ihrem Vortrag mit klaren Beispielen.',
            cue: '„Vielen Dank für deine Frage! Für mich ist besonders wichtig …“',
          },
          {
            head: '2. Feedback & Frage an den Partner',
            prompt: 'Loben Sie ein konkretes Detail aus Niklas’ Vortrag und stellen Sie eine offene Frage.',
            cue: '„Deine Präsentation fand ich sehr anschaulich, besonders … Mich würde interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich den Unterschied zwischen internationalen Reisenden und jungen Leuten in Nepal. Hast du einen Tipp, was man tun kann, wenn man sich auf einer Alleinreise abends mal einsam fühlt?',
            en: 'Thanks for your engaging talk, Lakshmi! I found the contrast between international travelers and young people in Nepal really interesting. Do you have a tip for what to do if you feel lonely in the evening on a solo trip?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! नेपालमा विदेशी पर्यटक र स्थानीय युवाबीचको तुलना एकदम मन पर्‍यो। एक्लै यात्रा गर्दा बेलुका न्यास्रो लागे के गर्ने, केही टिप्स छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Frau Shrestha, würden Sie auch eine längere Reise von drei oder vier Wochen ganz allein unternehmen, oder bevorzugen Sie dafür doch eine Begleitung?',
            en: 'Thank you! Ms. Shrestha, would you also take a longer three- or four-week trip completely alone, or would you prefer company for that?',
            ne: 'धन्यवाद! श्रेष्ठजी, के तपाईं तीन वा चार हप्ताको लामो यात्रा पनि पूरै एक्लै गर्नुहुन्छ कि त्यसको लागि चाहिँ कोही साथी चाहिन्छ जस्तो लाग्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich den Unterschied zwischen internationalen Reisenden und jungen Leuten in Nepal. Hast du einen Tipp, was man tun kann, wenn man sich auf einer Alleinreise abends mal einsam fühlt?',
            marks: [
              ['wenn man sich auf einer Alleinreise abends mal einsam fühlt?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Niklas! Wenn ich mich abends allein fühle, gehe ich bewusst nicht sofort ins Bett, sondern koche in der Hostel-Küche oder nehme an einem kostenlosen Stadtspaziergang teil. Dort kommt man fast automatisch mit offenen Menschen ins Gespräch – und manchmal tut auch ein kurzes Videotelefonat mit der Familie zu Hause richtig gut.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['koche in der Hostel-Küche oder nehme an einem kostenlosen Stadtspaziergang teil.', 'answer'],
              ['kurzes Videotelefonat mit der Familie zu Hause', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Frau Shrestha, würden Sie auch eine längere Reise von drei oder vier Wochen ganz allein unternehmen, oder bevorzugen Sie dafür doch eine Begleitung?',
            marks: [
              ['drei oder vier Wochen ganz allein', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Vielen Dank für Ihre Frage! Eine Woche allein zu reisen finde ich ideal, aber bei vier Wochen würde ich mir wohl zwischendurch Begleitung wünschen. Am schönsten wäre für mich eine Mischung: zwei Wochen lang frei allein mit dem Zug reisen und sich in der zweiten Hälfte mit einer guten Freundin treffen, um die Eindrücke gemeinsam zu teilen.',
            marks: [
              ['bei vier Wochen würde ich mir wohl zwischendurch Begleitung wünschen.', 'answer'],
              ['zwei Wochen lang frei allein mit dem Zug reisen und sich in der zweiten Hälfte mit einer guten Freundin treffen', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Niklas, dein Vortrag über Übertourismus hat mir übrigens sehr gut gefallen, weil du das Problem aus Sicht der Einheimischen so klar erklärt hast! Besonders einleuchtend fand ich deinen Vorschlag, lieber in der Nebensaison zu verreisen. Mich würde noch interessieren: Wärst du selbst bereit, in einer historischen Altstadt fünf Euro Tagesgebühr zu bezahlen?',
            marks: [
              ['weil du das Problem aus Sicht der Einheimischen so klar erklärt hast!', 'answer'],
              ['Besonders einleuchtend fand ich deinen Vorschlag, lieber in der Nebensaison zu verreisen.', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['fünf Euro Tagesgebühr zu bezahlen?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never give generic praise like "Gut gemacht." Point to a real moment in your partner’s talk ("deinen Vorschlag, lieber in der Nebensaison zu verreisen"), then ask a thoughtful opinion question that invites a full reply.',
          ne: '"Gut gemacht" जस्तो सामान्य तारिफ मात्र नगर्नुहोस्। साथीको प्रस्तुतिको कुनै एक ठोस बुँदाको नाम लिएर प्रशंसा गर्नुहोस् र लगत्तै खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_08
