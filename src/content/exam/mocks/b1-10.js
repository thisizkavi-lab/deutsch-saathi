// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 10 · Kultur & Freizeit).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_10 = {
  id: 'b1-10',
  level: 'b1',
  title: 'Übungssatz 10 · Kultur & Freizeit',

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
            prompt: 'Die Autorenlesung in der Stadtbücherei fällt heute Abend aus.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wo findet die Lesung statt?',
            options: [
              { key: 'a', text: 'Im kleinen Lesecafé im Erdgeschoss.' },
              { key: 'b', text: 'Im großen Veranstaltungssaal im zweiten Stock.' },
              { key: 'c', text: 'Auf der Terrasse im Innenhof.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Kästner (Kino Stern)',
                gender: 'female',
                de: 'Guten Tag, Herr Albers, hier spricht Claudia Kästner vom Programmkino Lichtspielhaus Stern in Mainz. Sie haben ja zwei Plätze für den französischen Film heute Abend reserviert, der eigentlich um neunzehn Uhr dreißig in Saal zwei beginnen sollte.',
                marks: [
                  ['eigentlich um neunzehn Uhr dreißig in Saal zwei beginnen sollte', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kästner (Kino Stern)',
                gender: 'female',
                de: 'Weil das Publikumsgespräch mit der Regisseurin aus der vorherigen Vorstellung etwas länger dauert, verschieben wir Ihren Film um eine Dreiviertelstunde auf zwanzig Uhr fünfzehn. Außerdem zeigen wir ihn im größeren Saal eins im Erdgeschoss.',
                marks: [
                  ['verschieben wir Ihren Film um eine Dreiviertelstunde auf zwanzig Uhr fünfzehn', 'answer'],
                  ['im größeren Saal eins', 'clue'],
                ],
              },
              {
                speaker: 'Frau Kästner (Kino Stern)',
                gender: 'female',
                de: 'Noch ein kurzer Hinweis zu Ihren reservierten Karten: Sie müssen nichts im Voraus online überweisen. Holen Sie die Tickets bitte einfach bis zwanzig Minuten vor Beginn direkt an unserer Abendkasse ab und zahlen Sie dort bar oder mit Karte. Wir freuen uns auf Ihren Besuch!',
                marks: [
                  ['nichts im Voraus online überweisen', 'trap'],
                  ['direkt an unserer Abendkasse ab und zahlen Sie dort', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der französische Film im Lichtspielhaus Stern beginnt heute wie geplant um 19:30 Uhr.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Startzeit-Verschiebungs-Falle',
                  en: 'Delayed-Start Trap',
                  ne: 'समय सरेको जाल',
                },
                evidence: 'verschieben wir Ihren Film um eine Dreiviertelstunde auf zwanzig Uhr fünfzehn',
                explain: {
                  en: '19:30 was only the original schedule ("eigentlich … beginnen sollte"). Because the earlier Q&A runs longer, the screening moves by 45 minutes to 20:15.',
                  ne: '१९:३० त पहिलेको योजना मात्र थियो ("eigentlich … beginnen sollte")। अघिल्लो कार्यक्रम लम्बिएकाले फिल्म ४५ मिनेट सरेर २०:१५ मा सुरु हुन्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie soll Herr Albers seine reservierten Kinokarten bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Vorab per Überweisung im Internet.' },
                  { key: 'b', label: 'b', text: 'Vor dem Film direkt an der Abendkasse.' },
                  { key: 'c', label: 'c', text: 'Erst nach dem Gespräch mit der Regisseurin.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlungsart-Falle',
                  en: 'Payment-Timing Trap',
                  ne: 'भुक्तानी तरिकाको जाल',
                },
                evidence: 'Holen Sie die Tickets bitte einfach bis zwanzig Minuten vor Beginn direkt an unserer Abendkasse ab und zahlen Sie dort',
                explain: {
                  en: 'Option b matches the call: he picks up and pays for his tickets at the box office up to 20 minutes before the movie. Paying online ahead of time is explicitly ruled out.',
                  ne: 'b सही छ: फिल्म सुरु हुनुभन्दा २० मिनेटअगाडि नै टिकट काउन्टरमा गएर पैसा तिर्नुपर्छ। अनलाइन पहिल्यै तिर्नु पर्दैन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Und hier noch unser Wochenendtipp für alle Musikfans in Potsdam: Am Samstag startet ab vierzehn Uhr im Park am See wieder das beliebte Open-Air-Musikfestival „Klangwiese“ mit sieben lokalen Jazz-, Folk- und Akustikbands bis spät am Abend.',
                marks: [
                  ['Open-Air-Musikfestival „Klangwiese“', 'clue'],
                  ['sieben lokalen Jazz-, Folk- und Akustikbands', 'clue'],
                ],
              },
              {
                speaker: 'Kulturredakteur',
                gender: 'male',
                de: 'Das Schöne an diesem Festival ist: Der gesamte Eintritt auf das Parkgelände ist auch in diesem Jahr komplett kostenlos, man braucht vorher weder eine Karte zu kaufen noch einen Platz zu buchen. Für Getränke und kleine Speisen sorgen Vereine aus dem Stadtteil.',
                marks: [
                  ['Der gesamte Eintritt auf das Parkgelände ist auch in diesem Jahr komplett kostenlos', 'answer'],
                  ['weder eine Karte zu kaufen noch einen Platz zu buchen', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Noch ein wichtiger Hinweis vom Veranstalter: Aus Sicherheitsgründen sind eigene Klappstühle vor der Bühne und auch Glasflaschen auf der gesamten Wiese leider nicht gestattet. Bringt euch aber gern eine gemütliche Picknickdecke und wiederverwendbare Trinkflaschen mit!',
                marks: [
                  ['Klappstühle vor der Bühne', 'trap'],
                  ['Glasflaschen auf der gesamten Wiese leider nicht gestattet', 'trap'],
                  ['Bringt euch aber gern eine gemütliche Picknickdecke', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Wer das Open-Air-Musikfestival im Park am See besuchen will, muss Eintritt zahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Eintrittsfrei-Falle',
                  en: 'Free-Admission Trap',
                  ne: 'निःशुल्क प्रवेशको जाल',
                },
                evidence: 'Der gesamte Eintritt auf das Parkgelände ist auch in diesem Jahr komplett kostenlos',
                explain: {
                  en: 'Entry to the entire park festival is completely free this year, with no ticket purchase or booking needed.',
                  ne: 'पार्कमा हुने यो संगीत महोत्सवमा प्रवेश पूरै निःशुल्क छ, टिकट किन्न वा बुक गर्न पर्दैन।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was dürfen die Besucherinnen und Besucher vor die Bühne mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen eigenen Klappstuhl.' },
                  { key: 'b', label: 'b', text: 'Getränke in Glasflaschen.' },
                  { key: 'c', label: 'c', text: 'Eine Picknickdecke.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Erlaubt-vs.-Verboten-Falle',
                  en: 'Allowed vs. Banned Trap',
                  ne: 'अनुमति र निषेध साट्ने जाल',
                },
                evidence: 'Bringt euch aber gern eine gemütliche Picknickdecke und wiederverwendbare Trinkflaschen mit!',
                explain: {
                  en: 'Folding chairs and glass bottles are banned for safety reasons ("leider nicht gestattet"), whereas picnic blankets are explicitly welcomed.',
                  ne: 'सुरक्षाका कारण फोल्डिङ कुर्सी र सिसाको बोतल लैजान मनाही छ ("nicht gestattet"), तर पिकनिक म्याट ("Picknickdecke") ल्याउन पाइन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Sag mal, Kilian, am Sonntag ist ja wieder der erste Sonntag im Monat – also kostenloser Museumssonntag in Leipzig! Warst du da eigentlich schon mal?',
                marks: [
                  ['kostenloser Museumssonntag', 'clue'],
                  ['schon mal', 'clue'],
                ],
              },
              {
                speaker: 'Kilian',
                gender: 'male',
                de: 'Ja klar, ich war letzten Monat zum ersten Mal dabei und habe mir in der Kunsthalle die große Fotoausstellung angeschaut. Es war überraschend entspannt, weil man einfach ohne Ticket durchspazieren konnte.',
                marks: [
                  ['ich war letzten Monat zum ersten Mal dabei', 'answer'],
                  ['Kunsthalle', 'trap'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Toll! Diesen Sonntag würde ich total gern ins Stadtmuseum gehen, dort gibt es ab elf Uhr auch eine kostenfreie Führung. Sollen wir uns vorher um halb elf an der Straßenbahnhaltestelle treffen?',
                marks: [
                  ['ins Stadtmuseum gehen', 'clue'],
                  ['an der Straßenbahnhaltestelle treffen', 'trap'],
                ],
              },
              {
                speaker: 'Kilian',
                gender: 'male',
                de: 'An der Haltestelle ist es bei dem kalten Wind gerade ziemlich ungemütlich. Lass uns doch lieber gleich um halb elf im kleinen Museumscafé direkt neben dem Eingang treffen, dann trinken wir vor der Führung in Ruhe einen Kaffee.',
                marks: [
                  ['An der Haltestelle ist es bei dem kalten Wind gerade ziemlich ungemütlich.', 'trap'],
                  ['im kleinen Museumscafé direkt neben dem Eingang treffen', 'answer'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Gute Idee, ein heißer Kaffee vorher klingt viel gemütlicher – dann bis halb elf im Museumscafé!',
                marks: [
                  ['bis halb elf im Museumscafé', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Kilian hat den kostenlosen Museumssonntag schon einmal selbst besucht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Erfahrungs-Bestätigung',
                  en: 'Direct-Confirmation Check',
                  ne: 'सीधा पुष्टि जाँच',
                },
                evidence: 'Ja klar, ich war letzten Monat zum ersten Mal dabei und habe mir in der Kunsthalle die große Fotoausstellung angeschaut.',
                explain: {
                  en: 'Kilian directly confirms that he tried free Museum Sunday last month for the first time and saw the photo show at the Kunsthalle.',
                  ne: 'किलियनले अघिल्लो महिना पहिलोपटक निःशुल्क म्युजियम आइतबार गएर फोटो प्रदर्शनी हेरेको सिधै पुष्टि गर्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wo verabreden sich Maren und Kilian für Sonntag um 10:30 Uhr?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Museumscafé am Stadtmuseum.' },
                  { key: 'b', label: 'b', text: 'An der Straßenbahnhaltestelle.' },
                  { key: 'c', label: 'c', text: 'Vor der Kunsthalle.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erst-Vorschlag-Falle',
                  en: 'Rejected-First-Idea Trap',
                  ne: 'पहिलो प्रस्ताव अस्वीकार भएको जाल',
                },
                evidence: 'Lass uns doch lieber gleich um halb elf im kleinen Museumscafé direkt neben dem Eingang treffen',
                explain: {
                  en: 'Maren suggests the tram stop first, but Kilian says it is too windy there and moves the meeting spot to the museum café right by the entrance. The Kunsthalle was last month.',
                  ne: 'मारेनले सुरुमा ट्राम स्टप भन्छिन्, तर चिसो हावा चल्ने भएकाले किलियनले म्युजियम क्याफेमा भेट्ने तय गर्छन्। Kunsthalle त अघिल्लो महिनाको कुरा थियो।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage (Theaterkasse)',
                gender: 'female',
                de: 'Willkommen beim Infotelefon für den städtischen Theaterpass Karlsruhe. Mit unserem Kulturpass können Einwohnerinnen und Einwohner in einer Spielzeit bis zu sechs Aufführungen im Schauspiel, im Konzertsaal oder im Tanztheater zum Festpreis von sechsunddreißig Euro besuchen.',
                marks: [
                  ['städtischen Theaterpass Karlsruhe', 'clue'],
                  ['bis zu sechs Aufführungen', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Theaterkasse)',
                gender: 'female',
                de: 'Eine besonders beliebte Neuerung für diese Saison: Anders als im Vorjahr gilt der Theaterpass nicht mehr nur von Montag bis Donnerstag, sondern ab sofort auch für Musik- und Theaterabende am Freitag und Samstag.',
                marks: [
                  ['nicht mehr nur von Montag bis Donnerstag', 'trap'],
                  ['ab sofort auch für Musik- und Theaterabende am Freitag und Samstag', 'answer'],
                ],
              },
              {
                speaker: 'Ansage (Theaterkasse)',
                gender: 'female',
                de: 'Studierende und Auszubildende zahlen nur den halben Preis. Für die Abholung im Theaterbüro brauchen Sie keinen vorherigen Termin – kommen Sie einfach dienstags oder donnerstags nachmittags vorbei und bringen Sie ein aktuelles Passfoto sowie Ihren gültigen Nachweis mit. Eine Bescheinigung der Bibliothek wird dafür nicht benötigt.',
                marks: [
                  ['keinen vorherigen Termin', 'trap'],
                  ['bringen Sie ein aktuelles Passfoto sowie Ihren gültigen Nachweis mit', 'answer'],
                  ['Bescheinigung der Bibliothek wird dafür nicht benötigt', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'In dieser Saison darf man den Theaterpass auch für Veranstaltungen am Wochenende nutzen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Alt-vs.-Neu-Regel',
                  en: 'Old-Rule vs. New-Rule Check',
                  ne: 'पुरानो र नयाँ नियमको जाँच',
                },
                evidence: 'sondern ab sofort auch für Musik- und Theaterabende am Freitag und Samstag.',
                explain: {
                  en: 'Unlike last year (Monday to Thursday only), the new rule extends the pass to Friday and Saturday evenings as well.',
                  ne: 'अघिल्लो वर्ष सोमबारदेखि बिहीबार मात्र चल्थ्यो, तर यो सिजनदेखि शुक्रबार र शनिबारका कार्यक्रममा पनि पास चल्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was muss man mitbringen, um den ermäßigten Theaterpass abzuholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine schriftliche Terminbestätigung.' },
                  { key: 'b', label: 'b', text: 'Ein Passfoto und einen gültigen Nachweis.' },
                  { key: 'c', label: 'c', text: 'Eine Bescheinigung der Stadtbibliothek.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negated-Item Trap',
                  ne: 'नचाहिने कुराको जाल',
                },
                evidence: 'bringen Sie ein aktuelles Passfoto sowie Ihren gültigen Nachweis mit.',
                explain: {
                  en: 'You only need a recent passport photo and valid proof (such as student/trainee ID). Both an appointment ("keinen vorherigen Termin") and a library certificate ("nicht benötigt") are ruled out.',
                  ne: 'भर्खरको पासपोर्ट फोटो र मान्य प्रमाणपत्र मात्र ल्याउनुपर्छ। अपोइन्टमेन्ट र लाइब्रेरीको कागज दुवै चाहिँदैन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Organisator (Bürgerhaus)',
                gender: 'male',
                de: 'Liebe Gäste unseres offenen Lesekreises im Bürgerhaus Heidelberg, herzlich willkommen! Bevor wir starten, eine kurze Durchsage zum Raum für den heutigen Abend.',
                marks: [
                  ['offenen Lesekreises', 'clue'],
                ],
              },
              {
                speaker: 'Organisator (Bürgerhaus)',
                gender: 'male',
                de: 'Weil unser gewohnter Lese- und Gesprächsraum im Erdgeschoss heute frisch gestrichen wird, weichen wir für dieses Treffen aus: Wir sitzen heute alle zusammen oben im hellen Wintergarten im ersten Stock. Der Aufzug dorthin liegt gleich links hinter dem Empfang.',
                marks: [
                  ['gewohnter Lese- und Gesprächsraum im Erdgeschoss heute frisch gestrichen wird', 'trap'],
                  ['sitzen heute alle zusammen oben im hellen Wintergarten im ersten Stock', 'answer'],
                ],
              },
              {
                speaker: 'Organisator (Bürgerhaus)',
                gender: 'male',
                de: 'Und noch eine schöne Nachricht für unseren nächsten Termin im November: Sie müssen den ausgewählten Roman „Der Sommer am Fluss“ nicht extra in einer Buchhandlung kaufen. Die Stadtbibliothek hat fünfzehn Exemplare extra für unseren Lesekreis reserviert, die Sie ab morgen vier Wochen lang kostenlos ausleihen können. Tee und Gebäck stehen gegen eine kleine Spende bereit.',
                marks: [
                  ['nicht extra in einer Buchhandlung kaufen', 'trap'],
                  ['Die Stadtbibliothek hat fünfzehn Exemplare extra für unseren Lesekreis reserviert, die Sie ab morgen vier Wochen lang kostenlos ausleihen können', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der Lesekreis findet heute Abend wie gewohnt im Erdgeschoss statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Raumwechsel-Falle',
                  en: 'Room-Change Trap',
                  ne: 'कोठा फेरिएको जाल',
                },
                evidence: 'Wir sitzen heute alle zusammen oben im hellen Wintergarten im ersten Stock.',
                explain: {
                  en: 'The usual ground-floor room is being freshly painted, so tonight’s book club meets upstairs in the first-floor winter garden instead.',
                  ne: 'भुइँतलाको सधैँको कोठामा आज रङ लगाइँदै छ, त्यसैले आजको भेटघाट पहिलो तलाको विन्टरगार्डेनमा सरेको छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie können die Teilnehmenden das Buch für das nächste Treffen bekommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen es selbst in einer Buchhandlung kaufen.' },
                  { key: 'b', label: 'b', text: 'Sie bekommen es vom Bürgerhaus geschenkt.' },
                  { key: 'c', label: 'c', text: 'Sie können es gratis in der Stadtbibliothek ausleihen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kaufen-vs.-Leihen-Falle',
                  en: 'Buy vs. Borrow Trap',
                  ne: 'किन्ने र सापटी लिने जाल',
                },
                evidence: 'Die Stadtbibliothek hat fünfzehn Exemplare extra für unseren Lesekreis reserviert, die Sie ab morgen vier Wochen lang kostenlos ausleihen können.',
                explain: {
                  en: 'The city library set aside 15 copies for club members to borrow free for four weeks ("kostenlos ausleihen"). Buying it isn’t necessary, and it isn’t a free gift to keep.',
                  ne: 'सहरको लाइब्रेरीले समूहका लागि १५ प्रति किताब छुट्याएर राखेको छ, जुन ४ हप्तासम्म निःशुल्क सापटी ("kostenlos ausleihen") लिन पाइन्छ।',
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
          'Sie hören nun eine Begrüßung zum kostenlosen Museumssonntag im Kunst- und Kulturmuseum Dresden-Neustadt. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert die Einführungsführung durch das Museum?',
          options: [
            { key: 'a', text: 'Ungefähr zwanzig Minuten.' },
            { key: 'b', text: 'Ungefähr vierzig Minuten.' },
            { key: 'c', text: 'Fast anderthalb Stunden.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Frau Dr. Weber',
                gender: 'female',
                de: 'Einen wunderschönen guten Morgen und herzlich willkommen zum eintrittsfreien Museumssonntag im Kunst- und Kulturmuseum Dresden-Neustadt! Mein Name ist Johanna Weber, und in den kommenden vierzig Minuten zeige ich Ihnen unsere wichtigsten Räume sowie alle heutigen Sonderangebote.',
                marks: [
                  ['eintrittsfreien Museumssonntag', 'clue'],
                  ['vierzig Minuten', 'clue'],
                ],
              },
              {
                speaker: 'Frau Dr. Weber',
                gender: 'female',
                de: 'Bevor wir die Treppe hinaufgehen, eine kurze Bitte zur Garderobe: Große Rucksäcke, Taschen und nasse Regenschirme dürfen leider nicht mit in die Ausstellungsräume – bitte schließen Sie diese vor Beginn kostenlos in unseren Schließfächern im Untergeschoss ein. Kleine Handtaschen sowie Smartphones und Kameras ohne Blitzlicht können Sie natürlich gern bei sich behalten.',
                marks: [
                  ['Große Rucksäcke, Taschen und nasse Regenschirme', 'answer'],
                  ['in unseren Schließfächern im Untergeschoss ein', 'answer'],
                  ['Kleine Handtaschen sowie Smartphones und Kameras ohne Blitzlicht können Sie natürlich gern bei sich behalten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Weber',
                gender: 'female',
                de: 'Beginnen werden wir gleich rechts im Ostflügel. Dort läuft seit dieser Woche unsere neue Fotoausstellung „Licht und Leinwand“ über historische Programmkinos in Europa – und das Beste ist, dass auch diese Sonderausstellung heute ohne Eintritt besucht werden kann. Im zweiten Stock finden Sie später unsere dauerhafte Skulpturenhalle; das historische Grafikkabinett bleibt heute wegen einer Wartung der Lichtsensoren geschlossen.',
                marks: [
                  ['rechts im Ostflügel', 'clue'],
                  ['neue Fotoausstellung „Licht und Leinwand“ über historische Programmkinos in Europa', 'answer'],
                  ['dauerhafte Skulpturenhalle', 'trap'],
                  ['Grafikkabinett bleibt heute wegen einer Wartung der Lichtsensoren geschlossen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Weber',
                gender: 'female',
                de: 'Wenn Sie nach meiner Einführung noch allein weitergehen möchten, holen Sie sich am besten einen unserer Audioguides in sechs Sprachen. Normalerweise verlangen wir dafür vier Euro Leihgebühr, aber am Museumssonntag leihen wir die Geräte vollkommen gratis und ohne Pfand aus. Für Familien mit Kindern von sechs bis zwölf Jahren beginnt außerdem um vierzehn Uhr ein kreativer Zeichenkurs im Atelier.',
                marks: [
                  ['Normalerweise verlangen wir dafür vier Euro Leihgebühr', 'trap'],
                  ['am Museumssonntag leihen wir die Geräte vollkommen gratis und ohne Pfand aus', 'answer'],
                  ['Kindern von sechs bis zwölf Jahren', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Weber',
                gender: 'female',
                de: 'Eine kleine Programmänderung betrifft unser Nachmittagskonzert um fünfzehn Uhr. Eigentlich sollte das junge Streichquartett draußen im begrünten Innenhof spielen. Da der Wetterdienst für heute Nachmittag aber kräftige Windböen angekündigt hat, verlegen wir das Konzert in unser helles Foyer im Erdgeschoss – dort stehen bereits achtzig Stühle bereit. Unser Museumscafé hat selbstverständlich wie immer bis achtzehn Uhr für Sie geöffnet.',
                marks: [
                  ['draußen im begrünten Innenhof', 'trap'],
                  ['Da der Wetterdienst für heute Nachmittag aber kräftige Windböen angekündigt hat, verlegen wir das Konzert in unser helles Foyer', 'answer'],
                  ['Museumscafé hat selbstverständlich wie immer bis achtzehn Uhr für Sie geöffnet', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Weber',
                gender: 'female',
                de: 'Zum Abschluss noch ein Tipp für alle, die künftig öfter kommen wollen: Unsere städtische Jahreskarte gilt für insgesamt zwölf Museen und mehrere Partnertheater. Wer sich die Karte heute direkt hier am Schalter im Museumsshop ausstellen lässt, erhält einen Sonntagsrabatt von zwanzig Prozent – im Internet gilt dieser Preisnachlass allerdings nicht.',
                marks: [
                  ['heute direkt hier am Schalter im Museumsshop ausstellen lässt, erhält einen Sonntagsrabatt von zwanzig Prozent', 'answer'],
                  ['im Internet gilt dieser Preisnachlass allerdings nicht', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Weber',
                gender: 'female',
                de: 'Geben Sie Ihre Jacken und Rucksäcke gern noch rasch unten ab – in drei Minuten starten wir am Eingang zum Ostflügel. Ich wünsche Ihnen einen inspirierenden Sonntag!',
                marks: [
                  ['am Eingang zum Ostflügel', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was müssen Besucherinnen und Besucher vor dem Rundgang im Untergeschoss einschließen?',
                options: [
                  { key: 'a', label: 'a', text: 'Kleine Handtaschen und Geldbörsen.' },
                  { key: 'b', label: 'b', text: 'Smartphones und alle Kameras.' },
                  { key: 'c', label: 'c', text: 'Große Rucksäcke und nasse Regenschirme.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Behalten-vs.-Abgeben-Falle',
                  en: 'Keep vs. Store Trap',
                  ne: 'राख्न मिल्ने र बुझाउनुपर्ने कुराको जाल',
                },
                evidence: 'Große Rucksäcke, Taschen und nasse Regenschirme dürfen leider nicht mit in die Ausstellungsräume – bitte schließen Sie diese vor Beginn kostenlos in unseren Schließfächern im Untergeschoss ein.',
                explain: {
                  en: 'Large backpacks, bags, and wet umbrellas must go into the free basement lockers. Small handbags and cameras without flash may be kept.',
                  ne: 'ठूला ब्यागप्याक र भिजेका छाता तलको लकरमा राख्नुपर्छ। साना ह्यान्डब्याग र फ्ल्यासबिनाको क्यामेरा आफैँसँग राख्न पाइन्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welche Ausstellung sehen die Gäste heute im Ostflügel?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Fotoausstellung über historische Programmkinos.' },
                  { key: 'b', label: 'b', text: 'Die ständige Sammlung moderner Skulpturen.' },
                  { key: 'c', label: 'c', text: 'Das historische Grafikkabinett.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Raum-Verwechslungs-Falle',
                  en: 'Gallery-Swap Trap',
                  ne: 'कक्ष साट्ने जाल',
                },
                evidence: 'Dort läuft seit dieser Woche unsere neue Fotoausstellung „Licht und Leinwand“ über historische Programmkinos in Europa',
                explain: {
                  en: 'The East Wing ("Ostflügel") hosts the new photo exhibition on historic European independent cinemas. Sculptures are on the second floor, and the print room is closed for maintenance.',
                  ne: 'पूर्वी खण्ड ("Ostflügel") मा ऐतिहासिक फिल्म हलहरूबारे नयाँ फोटो प्रदर्शनी छ। मूर्तिहरू दोस्रो तलामा छन् र ग्राफिक कक्ष आज बन्द छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was gilt heute für die Ausleihe von Audioguides?',
                options: [
                  { key: 'a', label: 'a', text: 'Man bezahlt wie üblich vier Euro Leihgebühr.' },
                  { key: 'b', label: 'b', text: 'Man kann sie heute kostenlos und ohne Pfand bekommen.' },
                  { key: 'c', label: 'c', text: 'Sie werden nur an Kinder zwischen sechs und zwölf Jahren ausgegeben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Normalpreis-vs.-Sondertag-Falle',
                  en: 'Normal Fee vs. Today Trap',
                  ne: 'सामान्य शुल्क र आजको विशेष छुटको जाल',
                },
                evidence: 'Normalerweise verlangen wir dafür vier Euro Leihgebühr, aber am Museumssonntag leihen wir die Geräte vollkommen gratis und ohne Pfand aus.',
                explain: {
                  en: 'Four Euro is the usual fee on regular days; on Museum Sunday, audioguides are free with no deposit. Ages 6–12 refers to the afternoon drawing workshop.',
                  ne: 'सामान्य दिनमा ४ युरो लाग्छ, तर म्युजियम आइतबार आज अडियोगाइड पूरै निःशुल्क र धरौटीबिना पाइन्छ। ६–१२ वर्ष त चित्रकला कक्षाको उमेर हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum spielt das Streichquartett heute im Foyer statt im Innenhof?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil das Museumscafé heute umgebaut wird.' },
                  { key: 'b', label: 'b', text: 'Weil im Innenhof zu wenige Stühle vorhanden sind.' },
                  { key: 'c', label: 'c', text: 'Weil für den Nachmittag starker Wind erwartet wird.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ursachen-Falle',
                  en: 'Reason-Swap Trap',
                  ne: 'कारण साट्ने जाल',
                },
                evidence: 'Da der Wetterdienst für heute Nachmittag aber kräftige Windböen angekündigt hat, verlegen wir das Konzert in unser helles Foyer',
                explain: {
                  en: 'Strong wind gusts ("kräftige Windböen") were forecast for the afternoon, so the concert moved indoors to the foyer. The café is open as usual.',
                  ne: 'दिउँसो कडा हावा चल्ने मौसम पूर्वानुमान ("kräftige Windböen") भएकाले कन्सर्ट भित्र फोयरमा सारिएको हो। क्याफे सामान्य रूपमा खुलै छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie bekommen die Besucher heute zwanzig Prozent Rabatt auf die Jahreskarte?',
                options: [
                  { key: 'a', label: 'a', text: 'Wenn sie die Karte heute direkt im Museumsshop kaufen.' },
                  { key: 'b', label: 'b', text: 'Wenn sie die Karte am Abend online bestellen.' },
                  { key: 'c', label: 'c', text: 'Wenn sie heute auch eine Theaterkarte kaufen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vor-Ort-vs.-Online-Falle',
                  en: 'On-Site vs. Online Trap',
                  ne: 'प्रत्यक्ष र अनलाइन छुटको जाल',
                },
                evidence: 'Wer sich die Karte heute direkt hier am Schalter im Museumsshop ausstellen lässt, erhält einen Sonntagsrabatt von zwanzig Prozent – im Internet gilt dieser Preisnachlass allerdings nicht.',
                explain: {
                  en: 'The 20% Sunday discount only applies if you buy the annual card in person at the museum shop desk today, not online.',
                  ne: '२०% आइतबारको छुट आज प्रत्यक्ष म्युजियम पसलको काउन्टरमा कार्ड बनाए मात्र मिल्छ, अनलाइनमा यो छुट लागू हुँदैन।',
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
          'Sie hören ein Gespräch zwischen Paula und Ben, die nach einer Filmvorführung im Foyer eines Kinos miteinander sprechen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Paula und Ben haben gerade zusammen einen Film im Kino gesehen.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Paula',
                gender: 'female',
                de: 'Na Ben, wie hat dir der spanische Film gefallen? Ich fand die ruhige Kamera und die Musik am Schluss einfach wunderbar.',
                marks: [
                  ['der spanische Film', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Ehrlich gesagt war ich positiv überrascht! Sonst gehe ich ja fast nur mit Freunden in die großen Kinocenter für Actionfilme – ich bin heute tatsächlich zum allerersten Mal in so einem kleinen Programmkino.',
                marks: [
                  ['großen Kinocenter für Actionfilme', 'trap'],
                  ['zum allerersten Mal in so einem kleinen Programmkino', 'answer'],
                ],
              },
              {
                speaker: 'Paula',
                gender: 'female',
                de: 'Ach, wirklich? Ich liebe das Programmkino Rex! Hier laufen die Filme fast immer in der Originalversion mit Untertiteln, und dienstags bleibt oft sogar noch ein Filmexperte für eine kleine Gesprächsrunde im Saal. Außerdem spare ich mit meinem städtischen Kulturpass bei jeder Karte drei Euro.',
                marks: [
                  ['fast immer in der Originalversion mit Untertiteln', 'answer'],
                  ['städtischen Kulturpass', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Die Atmosphäre hier ist wirklich ganz anders – man merkt richtig, dass niemand ständig aufs Handy schaut. Übrigens, wo wir gerade bei Kultur sind: Mein Mitbewohner hat mich für nächsten Mittwoch zu einem offenen Lesekreis im Café Mühle eingeladen.',
                marks: [
                  ['offenen Lesekreis im Café Mühle', 'clue'],
                ],
              },
              {
                speaker: 'Paula',
                gender: 'female',
                de: 'Oh, das klingt spannend! Geht ihr da schon öfter hin?',
                marks: [
                  ['schon öfter hin', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Mein Mitbewohner ja, aber ich zögere noch total. Ich habe im Büro wegen der vielen Überstunden seit Monaten keinen einzigen Roman mehr zu Ende gelesen und fürchte, dort sitzen lauter Literaturprofis.',
                marks: [
                  ['wegen der vielen Überstunden seit Monaten keinen einzigen Roman mehr zu Ende gelesen', 'answer'],
                  ['lauter Literaturprofis', 'trap'],
                ],
              },
              {
                speaker: 'Paula',
                gender: 'female',
                de: 'Haha, da kann ich dich sofort beruhigen – ich gehe genau in diesen Lesekreis schon seit einem halben Jahr! Da gibt es überhaupt keine strengen Prüfungsfragen. Selbst wenn jemand nur die Hälfte des Buches geschafft hat, diskutieren wir ganz locker bei Tee über die Figuren und den Alltag.',
                marks: [
                  ['ich gehe genau in diesen Lesekreis schon seit einem halben Jahr', 'answer'],
                  ['nur die Hälfte des Buches geschafft', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Was für ein Zufall, dass du schon dabei bist! Dann traue ich mich nächsten Mittwoch auf jeden Fall mit. Sag mal, hast du eigentlich am Samstagabend schon etwas vor?',
                marks: [
                  ['am Samstagabend schon etwas vor', 'clue'],
                ],
              },
              {
                speaker: 'Paula',
                gender: 'female',
                de: 'Bis jetzt noch nichts Festes, warum fragst du?',
                marks: [
                  ['noch nichts Festes', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Ich habe zwei Karten für das Open-Air-Indiekonzert im Rheinpark. Eigentlich wollte mein Bruder mitkommen, aber er hat sich gestern stark erkältet und musste absagen. Hättest du Lust, seinen Platz zu übernehmen? Du brauchst mir dafür überhaupt kein Geld zu geben – ich freue mich einfach, wenn das Ticket nicht verfällt!',
                marks: [
                  ['Eigentlich wollte mein Bruder mitkommen, aber er hat sich gestern stark erkältet und musste absagen', 'answer'],
                  ['Du brauchst mir dafür überhaupt kein Geld zu geben', 'answer'],
                ],
              },
              {
                speaker: 'Paula',
                gender: 'female',
                de: 'Das ist ja super lieb von dir, Ben! Da komme ich riesig gern mit – als kleines Dankeschön lade ich dich vorher auf einen Kaffee und ein Stück Kuchen ein. Wann fängt das Konzert denn an?',
                marks: [
                  ['vorher auf einen Kaffee und ein Stück Kuchen ein', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Die Hauptband tritt um neunzehn Uhr dreißig auf, und der Einlass aufs Gelände beginnt um achtzehn Uhr. Lass uns doch schon um halb sechs direkt vor dem Parkeingang treffen, dann reicht die Zeit ganz entspannt für das Café gegenüber.',
                marks: [
                  ['der Einlass aufs Gelände beginnt um achtzehn Uhr', 'clue'],
                  ['schon um halb sechs direkt vor dem Parkeingang treffen', 'answer'],
                ],
              },
              {
                speaker: 'Paula',
                gender: 'female',
                de: 'Perfekt, halb sechs am Parkeingang passt super – dann bis Samstag!',
                marks: [
                  ['halb sechs am Parkeingang passt super', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Ben geht schon seit vielen Jahren regelmäßig in kleine Programmkinos.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Häufigkeits-Falle',
                  en: 'First-Time vs. Regular Trap',
                  ne: 'पहिलोपटक र नियमितको जाल',
                },
                evidence: 'ich bin heute tatsächlich zum allerersten Mal in so einem kleinen Programmkino.',
                explain: {
                  en: 'Ben usually goes to big multiplex cinemas for action films; today is his very first time ("zum allerersten Mal") in a small independent cinema.',
                  ne: 'बेन प्रायः ठूला सिनेमा हलमा एक्सन फिल्म हेर्न जान्छन्; सानो इन्डी सिनेमा हलमा त उनी आज पहिलोपटक ("zum allerersten Mal") आएका हुन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Im Programmkino Rex werden Filme auch in ihrer Originalsprache mit Untertiteln gezeigt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Detail-Bestätigung',
                  en: 'Direct Detail Match',
                  ne: 'सीधा विवरण मिलान',
                },
                evidence: 'Hier laufen die Filme fast immer in der Originalversion mit Untertiteln',
                explain: {
                  en: 'Paula explicitly mentions that films at Rex almost always run in the original version with subtitles.',
                  ne: 'पाउलाले रेक्स सिनेमामा प्रायः सधैँ मौलिक भाषामै सबटाइटलसहित फिल्म चल्छ भनेर स्पष्ट भन्छिन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Ben hat in den letzten Monaten besonders viele Romane gelesen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-Quantity Trap',
                  ne: 'उल्टो संख्याको जाल',
                },
                evidence: 'Ich habe im Büro wegen der vielen Überstunden seit Monaten keinen einzigen Roman mehr zu Ende gelesen',
                explain: {
                  en: 'Because of heavy overtime at the office, Ben hasn’t finished a single novel ("keinen einzigen Roman") in months.',
                  ne: 'अफिसको ओभरटाइमले गर्दा बेनले महिनौँदेखि एउटै उपन्यास ("keinen einzigen Roman") पनि पूरा पढेका छैनन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Paula nimmt bereits seit sechs Monaten an dem Lesekreis im Café Mühle teil.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeit-Synonym (6 Monate = halbes Jahr)',
                  en: 'Time Synonym (6 Months = Half a Year)',
                  ne: 'समय समानार्थी (६ महिना = आधा वर्ष)',
                },
                evidence: 'ich gehe genau in diesen Lesekreis schon seit einem halben Jahr!',
                explain: {
                  en: '"Seit einem halben Jahr" equals six months ("seit sechs Monaten"), confirming Paula is already a member of the exact same book club.',
                  ne: '"einem halben Jahr" भनेकै ६ महिना हो — पाउला त्यही बुक क्लबमा पहिलेदेखि नै गइरहेकी छिन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Bens Bruder kann am Samstag wegen einer Erkältung nicht mit zum Konzert gehen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Absagegrund-Check',
                  en: 'Cancellation-Reason Check',
                  ne: 'रद्द हुनुको कारण जाँच',
                },
                evidence: 'Eigentlich wollte mein Bruder mitkommen, aber er hat sich gestern stark erkältet und musste absagen.',
                explain: {
                  en: 'Ben explains that his brother caught a bad cold yesterday ("stark erkältet") and had to cancel Saturday’s open-air concert.',
                  ne: 'हिजो कडा रुघाखोकी ("stark erkältet") लागेकाले भाइले कन्सर्ट रद्द गर्नुपर्‍यो भनेर बेनले बताउँछन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Paula muss Ben für die Konzertkarte den regulären Eintrittspreis erstatten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Bezahl-vs.-Geschenk-Falle',
                  en: 'Paid vs. Free-Ticket Trap',
                  ne: 'पैसा तिर्ने र सित्तैमा दिने जाल',
                },
                evidence: 'Du brauchst mir dafür überhaupt kein Geld zu geben',
                explain: {
                  en: 'Ben explicitly says Paula does not owe him any money ("überhaupt kein Geld"); Paula just offers to buy him coffee and cake as a thank-you.',
                  ne: 'बेनले टिकटको पैसा पटक्कै दिनु पर्दैन ("überhaupt kein Geld") भन्छन्; पाउलाले धन्यवादस्वरूप कफी र केक मात्र खुवाउने भन्छिन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Paula und Ben treffen sich am Samstag noch vor dem offiziellen Einlass.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Uhrzeit-Vergleich',
                  en: 'Time-Comparison Check (17:30 < 18:00)',
                  ne: 'समय तुलना जाँच (१७:३० < १८:००)',
                },
                evidence: 'Lass uns doch schon um halb sechs direkt vor dem Parkeingang treffen',
                explain: {
                  en: 'Gates open at 18:00 ("Einlass … um achtzehn Uhr"), and they agree to meet half an hour earlier at 17:30 ("halb sechs") to visit the café first.',
                  ne: 'गेट ६ बजे (१८:००) खुल्छ, तर उनीहरू त्यसभन्दा आधा घण्टाअगाडि ५:३० ("halb sechs") मै भेटेर क्याफे जाने सल्लाह गर्छन्।',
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
          'Sie hören nun eine Gesprächsrunde im Radio zum Thema „Kultur für alle – sollten städtische Museen und Theater generell kostenlos sein?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Herr Baumann (b) oder Frau Farah (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Immer mehr Städte probieren einmal im Monat einen eintrittsfreien Museumssonntag aus.',
          options: [
            { key: 'a', text: 'Moderatorin Kerstin Scholz' },
            { key: 'b', text: 'Holger Baumann' },
            { key: 'c', text: 'Amina Farah' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Kerstin Scholz)',
                gender: 'female',
                de: 'Guten Abend bei „Kulturforum live“! Immer mehr Städte testen einmal im Monat einen eintrittsfreien Museumssonntag – mit langen Schlangen vor den Türen. Sollten städtische Museen und Theater vielleicht sogar dauerhaft kostenlos werden? Darüber diskutiere ich heute mit Holger Baumann, dem Leiter des Stadttheaters Münster, und mit der Kulturjournalistin Amina Farah. Herzlich willkommen im Studio!',
                marks: [
                  ['einmal im Monat einen eintrittsfreien Museumssonntag', 'clue'],
                  ['dauerhaft kostenlos werden', 'clue'],
                ],
              },
              {
                speaker: 'Amina Farah',
                gender: 'female',
                de: 'Vielen Dank für die Einladung! Für mich ist das eine Frage der Fairness. Wenn eine vierköpfige Familie für einen Theaterabend oder einen Museumsbesuch schnell sechzig bis achtzig Euro ausgeben muss, schrecken diese hohen Preise gerade Familien und junge Leute davon ab, regelmäßig Kultur zu erleben.',
                marks: [
                  ['schrecken diese hohen Preise gerade Familien und junge Leute davon ab, regelmäßig Kultur zu erleben', 'answer'],
                ],
              },
              {
                speaker: 'Holger Baumann',
                gender: 'male',
                de: 'Ich verstehe Ihr Anliegen total, Frau Farah, aber unsere praktische Erfahrung an der Theaterkasse sieht anders aus. Immer wenn wir komplett kostenlose Vorstellungen mit Online-Reservierung anbieten, bleiben am Abend plötzlich zwanzig bis dreißig Prozent der gebuchten Plätze leer, weil viele Menschen ohne eigenen Einsatz kurzfristig einfach nicht erscheinen.',
                marks: [
                  ['komplett kostenlose Vorstellungen', 'clue'],
                  ['bleiben am Abend plötzlich zwanzig bis dreißig Prozent der gebuchten Plätze leer, weil viele Menschen ohne eigenen Einsatz kurzfristig einfach nicht erscheinen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Scholz)',
                gender: 'female',
                de: 'Das ist ein spannender Einwand, Herr Baumann! Gleichzeitig haben uns vor der Sendung etliche Hörerinnen und Hörer gemailt, dass sie am kostenlosen Museumssonntag zum ersten Mal seit vielen Jahren überhaupt wieder eine Ausstellung von innen gesehen haben – einfach weil die finanzielle Hürde weg war.',
                marks: [
                  ['etliche Hörerinnen und Hörer gemailt', 'clue'],
                  ['dass sie am kostenlosen Museumssonntag zum ersten Mal seit vielen Jahren überhaupt wieder eine Ausstellung von innen gesehen haben', 'answer'],
                ],
              },
              {
                speaker: 'Holger Baumann',
                gender: 'male',
                de: 'Beim Museumssonntag funktioniert das als Schnuppertag wunderbar, da stimme ich sofort zu! Aber man muss ehrlich auf das Budget schauen: Ein öffentliches Theater beschäftigt Schauspieler, Musiker, Schneiderinnen und Bühnentechniker. Ohne eigene Einnahmen aus dem Kartenverkauf können wir alle Mitarbeiterinnen und Mitarbeiter schlicht nicht dauerhaft fair bezahlen, denn die Steuergelder der Stadt reichen allein nicht aus.',
                marks: [
                  ['Ohne eigene Einnahmen aus dem Kartenverkauf können wir alle Mitarbeiterinnen und Mitarbeiter schlicht nicht dauerhaft fair bezahlen', 'answer'],
                ],
              },
              {
                speaker: 'Amina Farah',
                gender: 'female',
                de: 'Das sehe ich ein – natürlich sollen Künstler und Techniker ordentlich bezahlt werden. Deshalb schlage ich einen Mittelweg vor: Statt einzelner überfüllter Gratissonntage fände ich einen günstigen jährlichen Kulturpass für alle Einwohnerinnen und Einwohner viel nachhaltiger, mit dem man das ganze Jahr über zu kleinen Preisen in Museen, kleine Kinos und Theater kommt.',
                marks: [
                  ['Statt einzelner überfüllter Gratissonntage', 'clue'],
                  ['fände ich einen günstigen jährlichen Kulturpass für alle Einwohnerinnen und Einwohner viel nachhaltiger', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Scholz)',
                gender: 'female',
                de: 'Blicken wir kurz über die Grenze: In Großbritannien zum Beispiel sind viele große staatliche Museen schon seit über zwanzig Jahren dauerhaft ohne Eintritt zugänglich, und die Besucherzahlen dort sind enorm gestiegen. Wäre das nicht doch ein Vorbild für Deutschland?',
                marks: [
                  ['In Großbritannien zum Beispiel sind viele große staatliche Museen schon seit über zwanzig Jahren dauerhaft ohne Eintritt zugänglich', 'answer'],
                ],
              },
              {
                speaker: 'Holger Baumann',
                gender: 'male',
                de: 'In London funktioniert das vor allem, weil große private Stiftungen und sehr teure Sonderausstellungen das Grundprogramm mitfinanzieren. In kleineren deutschen Städten gibt es diese riesigen Sponsoren kaum. Trotzdem möchte ich gerade junge Leute stärker erreichen.',
                marks: [
                  ['private Stiftungen', 'clue'],
                ],
              },
              {
                speaker: 'Amina Farah',
                gender: 'female',
                de: 'Und es geht nicht nur um den Preis! Viele Menschen fühlen sich in großen Gebäuden im Stadtzentrum fremd. Städtische Kulturhäuser sollten viel häufiger in die Wohnviertel am Stadtrand hinausgehen und dort im Sommer kostenlose Open-Air-Konzerte oder Lesungen im Park organisieren.',
                marks: [
                  ['Städtische Kulturhäuser sollten viel häufiger in die Wohnviertel am Stadtrand hinausgehen und dort im Sommer kostenlose Open-Air-Konzerte oder Lesungen im Park organisieren', 'answer'],
                ],
              },
              {
                speaker: 'Holger Baumann',
                gender: 'male',
                de: 'Die Idee mit den Stadtteilkonzerten nehme ich sofort mit in unsere nächste Planung! Außerdem überlegen wir am Stadttheater gerade ein konkretes Modell für alle unter fünfundzwanzig: Eine halbe Stunde vor Vorstellungsbeginn könnten junge Erwachsene bei uns alle noch freien Restkarten völlig umsonst an der Abendkasse bekommen.',
                marks: [
                  ['für alle unter fünfundzwanzig: Eine halbe Stunde vor Vorstellungsbeginn könnten junge Erwachsene bei uns alle noch freien Restkarten völlig umsonst an der Abendkasse bekommen', 'answer'],
                ],
              },
              {
                speaker: 'Amina Farah',
                gender: 'female',
                de: 'Oh, das wäre großartig! So bleiben keine Plätze leer, und Studierende oder Auszubildende können ganz spontan abends ins Theater gehen.',
                marks: [
                  ['ganz spontan abends ins Theater gehen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Kerstin Scholz)',
                gender: 'female',
                de: 'Ein wirklich konstruktives Ergebnis! Vielen Dank an Amina Farah und Holger Baumann für dieses spannende Gespräch. Alle Termine zum nächsten Museumssonntag finden Sie wie gewohnt auf unserer Homepage.',
                marks: [
                  ['nächsten Museumssonntag', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Teure Eintrittskarten hindern viele Familien und junge Menschen an regelmäßigen Kulturbesuchen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'schrecken diese hohen Preise gerade Familien und junge Leute davon ab, regelmäßig Kultur zu erleben',
                explain: {
                  en: 'Amina Farah opens the debate by saying 60–80 Euro outings discourage families and young people from attending cultural events regularly.',
                  ne: 'अमिना फाराले सुरुमै महँगो टिकटले परिवार र युवालाई नियमित सांस्कृतिक कार्यक्रममा जानबाट रोक्छ भन्छिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Bei komplett kostenlosen Veranstaltungen bleiben oft viele reservierte Sitze ungenutzt.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erfahrungsbericht-Zuordnung',
                  en: 'Experience Attribution',
                  ne: 'अनुभव राख्ने व्यक्ति पहिचान',
                },
                evidence: 'bleiben am Abend plötzlich zwanzig bis dreißig Prozent der gebuchten Plätze leer, weil viele Menschen ohne eigenen Einsatz kurzfristig einfach nicht erscheinen',
                explain: {
                  en: 'Theater director Holger Baumann reports that at completely free shows with online booking, 20–30% of reserved seats stay empty because people do not show up.',
                  ne: 'थिएटर निर्देशक होल्गर बाउमानले निःशुल्क शोमा बुक गरिएका २०–३० प्रतिशत सिट मान्छे नआएर खाली रहने अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Mehrere Zuhörende berichteten, dass sie dank des freien Museumssonntags endlich wieder eine Ausstellung besucht haben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Beitrag-Falle',
                  en: 'Host-Contribution Trap',
                  ne: 'सञ्चालकको भनाइ पहिचान',
                },
                evidence: 'dass sie am kostenlosen Museumssonntag zum ersten Mal seit vielen Jahren überhaupt wieder eine Ausstellung von innen gesehen haben',
                explain: {
                  en: 'Don’t overlook the host: Moderatorin Kerstin Scholz summarizes emails from listeners who visited an exhibition again for the first time in years thanks to free Museum Sunday.',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्: धेरै श्रोताले निःशुल्क म्युजियम आइतबारले गर्दा वर्षौँपछि प्रदर्शनी हेर्न गएको इमेल पठाएका छन् भन्ने कुरा केर्स्टिन शोल्जले सुनाएकी हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Ein öffentliches Theater ist auf Einnahmen aus dem Ticketverkauf angewiesen, um sein Personal gerecht zu entlohnen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Budget-Argument-Zuordnung',
                  en: 'Budget-Argument Attribution',
                  ne: 'बजेट तर्क पहिचान',
                },
                evidence: 'Ohne eigene Einnahmen aus dem Kartenverkauf können wir alle Mitarbeiterinnen und Mitarbeiter schlicht nicht dauerhaft fair bezahlen',
                explain: {
                  en: 'Holger Baumann stresses that municipal taxes alone are not enough to pay actors, musicians, and technicians fairly without ticket income.',
                  ne: 'होल्गर बाउमानले टिकट बिक्रीको आम्दानीबिना कलाकार र प्राविधिकलाई न्यायपूर्ण तलब दिन नसकिने बताउँछन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Ein preiswerter jährlicher Kulturpass für alle Bürger wäre sinnvoller als nur einzelne kostenlose Tage.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kompromiss-Vorschlag',
                  en: 'Compromise Proposal Attribution',
                  ne: 'मध्यमार्गी प्रस्ताव पहिचान',
                },
                evidence: 'fände ich einen günstigen jährlichen Kulturpass für alle Einwohnerinnen und Einwohner viel nachhaltiger',
                explain: {
                  en: 'Amina Farah proposes an affordable annual cultural pass for all residents as a more lasting alternative to crowded single free Sundays.',
                  ne: 'अमिना फाराले भिडभाड हुने एक दिनको साटो सबै बासिन्दाका लागि सस्तो वार्षिक कल्चर पास बढी दिगो हुने सुझाव दिन्छिन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'In Großbritannien haben zahlreiche große staatliche Museen schon seit über zwei Jahrzehnten keinen Eintritt mehr.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Länderbeispiel-Falle',
                  en: 'International-Example Trap',
                  ne: 'अन्य देशको उदाहरण पहिचान',
                },
                evidence: 'In Großbritannien zum Beispiel sind viele große staatliche Museen schon seit über zwanzig Jahren dauerhaft ohne Eintritt zugänglich',
                explain: {
                  en: 'Moderatorin Kerstin Scholz introduces the British example (free national museums for over 20 years = über zwei Jahrzehnte), and Baumann only responds to it afterward.',
                  ne: 'बेलायतका ठूला सरकारी म्युजियम २० वर्षभन्दा बढी समयदेखि निःशुल्क छन् भन्ने तथ्य सञ्चालक केर्स्टिन शोल्जले राखेकी हुन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Kultureinrichtungen sollten im Sommer mehr kostenlose Veranstaltungen draußen in den äußeren Stadtteilen anbieten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmungs-Falle',
                  en: 'Idea-Origin vs. Agreement Trap',
                  ne: 'प्रस्ताव राख्ने र समर्थन गर्ने साट्ने जाल',
                },
                evidence: 'Städtische Kulturhäuser sollten viel häufiger in die Wohnviertel am Stadtrand hinausgehen und dort im Sommer kostenlose Open-Air-Konzerte oder Lesungen im Park organisieren',
                explain: {
                  en: 'Amina Farah puts forward this idea about holding free summer open-air concerts and readings in outer residential neighborhoods; Baumann only says he will take it into his planning.',
                  ne: 'सहरको बाहिरी बस्तीका पार्कमा गर्मीमा निःशुल्क कन्सर्ट र वाचन कार्यक्रम गर्नुपर्छ भन्ने प्रस्ताव अमिना फाराले राखेकी हुन्; बाउमानले पछि मात्र सहमति जनाउँछन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Junge Erwachsene unter fünfundzwanzig könnten im Theater kurz vor Beginn übrige Karten gratis erhalten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Kerstin Scholz' },
                  { key: 'b', label: 'b', text: 'Holger Baumann' },
                  { key: 'c', label: 'c', text: 'Amina Farah' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schlussvorschlag-Zuordnung',
                  en: 'Closing-Proposal Attribution',
                  ne: 'अन्तिम योजना पहिचान',
                },
                evidence: 'für alle unter fünfundzwanzig: Eine halbe Stunde vor Vorstellungsbeginn könnten junge Erwachsene bei uns alle noch freien Restkarten völlig umsonst an der Abendkasse bekommen',
                explain: {
                  en: 'Holger Baumann shares his theater’s new idea: giving any remaining free tickets to people under 25 at the box office 30 minutes before curtain time.',
                  ne: 'होल्गर बाउमानले शो सुरु हुनुभन्दा आधा घण्टाअगाडि २५ वर्षमुनिका युवालाई बाँकी टिकट निःशुल्क दिने योजना सुनाउँछन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über einen Sommer ohne Streamingdienste. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Moritz hat im Sommer drei Monate lang auf seine Streamingdienste verzichtet.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'kulturtagebuch-regensburg.de/sommer-ohne-bildschirm',
            subhead: 'Von Moritz Berger · 14. September · Kategorie: Kultur & Freizeit',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! Vor genau drei Monaten habe ich ein kleines Selbstexperiment gestartet: Weil ich fast jeden Feierabend allein mit Serien auf dem Sofa verbrachte, habe ich im Juni alle meine Streaming-Abos gekündigt und mir vorgenommen, stattdessen das kulturelle Angebot meiner eigenen Stadt zu entdecken. Meine Kollegen im Büro haben am Anfang nur gelacht und gewettet, dass ich höchstens zwei Wochen durchhalte.',
                marks: [
                  ['alle meine Streaming-Abos gekündigt', 'clue'],
                  ['Meine Kollegen im Büro haben am Anfang nur gelacht und gewettet, dass ich höchstens zwei Wochen durchhalte.', 'answer'],
                ],
              },
              {
                de: 'Angefangen habe ich gleich am ersten Wochenende beim kostenlosen Museumssonntag. Jeden ersten Sonntag im Monat öffnen bei uns sechs städtische Museen ihre Türen ohne Eintritt. Moderne Kunst war bisher nie so richtig mein Fall, deshalb begann ich im Stadtmuseum und blieb am Ende fast drei Stunden lang dort. Besonders die historischen Fotos aus den fünfziger Jahren fand ich faszinierend.',
                marks: [
                  ['kostenlosen Museumssonntag', 'clue'],
                  ['Moderne Kunst war bisher nie so richtig mein Fall', 'trap'],
                  ['deshalb begann ich im Stadtmuseum und blieb am Ende fast drei Stunden lang dort.', 'answer'],
                ],
              },
              {
                de: 'Zwei Wochen später habe ich mich dann in eine unabhängige Buchhandlung in der Altstadt gewagt, die einmal im Monat einen offenen Lesekreis anbietet. Vor dem ersten Abend war ich ehrlich gesagt ziemlich nervös, weil ich seit der Schulzeit kaum noch Literatur besprochen hatte. Dabei gefiel mir der erste Roman ehrlich gesagt gar nicht besonders gut, aber genau über unsere ganz unterschiedlichen Meinungen entstand ein so lebendiges Gespräch, dass ich sofort für den nächsten Monat zugesagt habe.',
                marks: [
                  ['offenen Lesekreis', 'clue'],
                  ['Dabei gefiel mir der erste Roman ehrlich gesagt gar nicht besonders gut', 'answer'],
                  ['so lebendiges Gespräch', 'trap'],
                ],
              },
              {
                de: 'Im Juli leistete ich mir für vierzig Euro den städtischen Theater- und Kulturpass. Damit bekam ich vier flexible Karten für das Stadttheater sowie deutliche Ermäßigungen in zwei kleinen Programmkinos. Früher erschien mir das Theater immer etwas steif und viel zu teuer, doch schon beim ersten Abend wurde ich positiv überrascht: Im Publikum saßen auffällig viele junge Leute in Jeans, und das Stück war witzig und aktuell.',
                marks: [
                  ['städtischen Theater- und Kulturpass', 'clue'],
                  ['Früher erschien mir das Theater immer etwas steif und viel zu teuer', 'answer'],
                  ['auffällig viele junge Leute in Jeans', 'trap'],
                ],
              },
              {
                de: 'Mein persönlicher Höhepunkt war im August das dreitägige Open-Air-Musikfestival auf der Donauinsel. Da die regulären Wochenendtickets für mein Budget etwas knapp waren, meldete ich mich über die Webseite als freiwilliger Helfer an. Weil ich jeden Tag vier Stunden beim Fahrradparkplatz mitgeholfen habe, bekam ich das Festivalbändchen komplett umsonst – und habe in den Pausen wunderbare Bands aus ganz Europa gehört.',
                marks: [
                  ['Open-Air-Musikfestival', 'clue'],
                  ['Weil ich jeden Tag vier Stunden beim Fahrradparkplatz mitgeholfen habe, bekam ich das Festivalbändchen komplett umsonst', 'answer'],
                ],
              },
              {
                de: 'Jetzt ist der September da und mein dreimonatiges Experiment ist offiziell vorbei. Werde ich Bildschirme nun für immer verbannen? Nein, so streng bin ich nicht: Für regnerische Wintersonntage habe ich sogar wieder einen einzelnen Streamingdienst angemeldet. Aber zwei feste Abende pro Woche bleiben ab sofort komplett bildschirmfrei – für echte Begegnungen, gute Bücher und Live-Kultur in der Stadt.',
                marks: [
                  ['Für regnerische Wintersonntage habe ich sogar wieder einen einzelnen Streamingdienst angemeldet.', 'answer'],
                  ['zwei feste Abende pro Woche bleiben ab sofort komplett bildschirmfrei', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Moritz’ Arbeitskollegen glaubten von Anfang an, dass er das Experiment problemlos schafft.',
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
            evidence: 'Meine Kollegen im Büro haben am Anfang nur gelacht und gewettet, dass ich höchstens zwei Wochen durchhalte.',
            explain: {
              en: 'His coworkers did not think he would succeed easily; they laughed at first and bet he would last two weeks at most ("höchstens zwei Wochen").',
              ne: 'अफिसका सहकर्मीहरूले सुरुमा हाँसेर बढीमा दुई हप्ता मात्र टिक्ला भनेर बाजी राखेका थिए — सजिलै सफल हुन्छ भनेर विश्वास गरेका थिएनन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Beim kostenlosen Museumssonntag verbrachte Moritz mehrere Stunden im Stadtmuseum.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zeitangaben-Paraphrase',
              en: 'Duration Paraphrase (fast 3 Std. = mehrere Stunden)',
              ne: 'समय समानार्थी (करिब ३ घण्टा = कैयौँ घण्टा)',
            },
            evidence: 'deshalb begann ich im Stadtmuseum und blieb am Ende fast drei Stunden lang dort.',
            explain: {
              en: 'He chose the city museum instead of modern art and stayed nearly three hours ("fast drei Stunden" = mehrere Stunden).',
              ne: 'उनी आधुनिक कलाको सट्टा सहरको म्युजियम गएर अन्त्यमा करिब तीन घण्टा ("fast drei Stunden") बसे।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Moritz war vom ersten Roman im Lesekreis rundum begeistert.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Buch-vs.-Gespräch-Falle',
              en: 'Book vs. Discussion Trap',
              ne: 'किताब र छलफल मिसाउने जाल',
            },
            evidence: 'Dabei gefiel mir der erste Roman ehrlich gesagt gar nicht besonders gut',
            explain: {
              en: 'Watch the contrast: Moritz loved the lively discussion, not the novel itself — he admits he didn’t really like the first book at all.',
              ne: 'फरक हेर्नुहोस्: मोरिजलाई समूहको छलफल पो मन परेको हो, पहिलो उपन्यास त खासै मन परेको थिएन ("gar nicht besonders gut")।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Vor dem Sommer hielt Moritz das Theater für eine ziemlich steife und teure Freizeitaktivität.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Früher-vs.-Jetzt-Check',
              en: 'Before vs. After Check',
              ne: 'पहिलेको धारणा जाँच',
            },
            evidence: 'Früher erschien mir das Theater immer etwas steif und viel zu teuer',
            explain: {
              en: 'Before his experiment ("Früher"), he always thought theater was stiff and far too expensive; only after going did he see how casual and young the crowd was.',
              ne: 'पहिले ("Früher") उनलाई थिएटर अलि गम्भीर र धेरै महँगो लाग्थ्यो; पछि गएपछि मात्र उनको विचार बदलियो।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Moritz erhielt freien Eintritt beim Musikfestival, weil er dort einige Stunden täglich half.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Synonym-Match (umsonst = freier Eintritt)',
              en: 'Synonym Match (Festivalbändchen umsonst)',
              ne: 'समानार्थी मिलान (umsonst = निःशुल्क)',
            },
            evidence: 'Weil ich jeden Tag vier Stunden beim Fahrradparkplatz mitgeholfen habe, bekam ich das Festivalbändchen komplett umsonst',
            explain: {
              en: 'Because he volunteered four hours each day at the bike parking area, he got his festival wristband completely free.',
              ne: 'साइकल पार्किङमा दैनिक चार घण्टा स्वयंसेवा गरेकाले उनले फेस्टिभलको प्रवेश रिस्टब्यान्ड पूरै सित्तैमा पाए।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Nach seinem Experiment will Moritz zu Hause gar keinen Streamingdienst mehr nutzen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Extremwort-Falle („gar keinen“)',
              en: 'Extreme-Word Trap ("gar keinen")',
              ne: 'अतिवादी शब्दको जाल ("gar keinen")',
            },
            evidence: 'Für regnerische Wintersonntage habe ich sogar wieder einen einzelnen Streamingdienst angemeldet.',
            explain: {
              en: 'Moritz explicitly says he isn’t banning screens forever — he already signed back up for one streaming service for rainy winter Sundays, while keeping two evenings a week screen-free.',
              ne: 'उनले स्क्रिन पूरै नत्याग्ने स्पष्ट लेख्छन् — जाडोका पानी पर्ने आइतबारका लागि एउटा स्ट्रिमिङ सेवा फेरि लिइसकेका छन्।',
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
          prompt: 'In welcher Stadt befindet sich das Programmkino „Lichtblick“?',
          options: [
            { key: 'a', text: 'In Rostock.' },
            { key: 'b', text: 'In Lübeck.' },
            { key: 'c', text: 'In Kassel.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Kleine Leinwand, große Wirkung – Wie ein Programmkino neue Gäste gewinnt',
            subhead: 'Kulturjournal Nord · Film & Stadt',
            paragraphs: [
              {
                de: 'In vielen deutschen Städten kämpfen kleine unabhängige Kinos seit Jahren ums Überleben: Hohe Mieten und günstige Streamingdienste für zu Hause haben etliche Traditionsbetriebe zur Aufgabe gezwungen. Umso erstaunlicher ist der Erfolg des Programmkinos „Lichtblick“ in Lübeck, das im vergangenen Jahr sogar fünfzehn Prozent mehr Zuschauerinnen und Zuschauer begrüßte als im Vorjahr.',
                marks: [
                  ['Erfolg des Programmkinos „Lichtblick“ in Lübeck, das im vergangenen Jahr sogar fünfzehn Prozent mehr Zuschauerinnen und Zuschauer begrüßte', 'answer'],
                ],
              },
              {
                de: 'Betreiberin Petra Lindner setzt bewusst auf ein ganz anderes Konzept als die großen Kinoketten. Statt amerikanische Blockbuster mit lauten Effekten zu zeigen, wählt ihr Team europäische Spiel- und Dokumentarfilme aus und lädt zweimal pro Woche Regisseurinnen, Journalisten oder Historiker aus der Region zu kurzen Publikumsgesprächen nach dem Abspann ein. „Wer zu uns kommt, schaut nicht nur einen Film, sondern tauscht sich hinterher mit anderen Menschen aus“, erklärt Lindner.',
                marks: [
                  ['Statt amerikanische Blockbuster mit lauten Effekten zu zeigen', 'trap'],
                  ['wählt ihr Team europäische Spiel- und Dokumentarfilme aus und lädt zweimal pro Woche Regisseurinnen, Journalisten oder Historiker aus der Region zu kurzen Publikumsgesprächen', 'answer'],
                ],
              },
              {
                de: 'Auch finanziell hat das kleine Haus einen klugen Weg gefunden. Die Eintrittspreise blieben bewusst fair bei acht Euro fünfzig, und statt auf teure Werbung setzt das Kino auf zwei zusätzliche Standbeine: Im gemütlichen Foyer verkauft ein eigenes Tagescafé hausgemachten Kuchen, und an Vormittagen buchen regelmäßig Schulklassen aus der Umgebung ganze Filmvorführungen zu Geschichts- und Sprachthemen.',
                marks: [
                  ['Die Eintrittspreise blieben bewusst fair bei acht Euro fünfzig', 'trap'],
                  ['Im gemütlichen Foyer verkauft ein eigenes Tagescafé hausgemachten Kuchen, und an Vormittagen buchen regelmäßig Schulklassen', 'answer'],
                ],
              },
              {
                de: 'Besonders erfreulich findet Petra Lindner, wer heute im Saal sitzt: Die am stärksten wachsende Besuchergruppe sind inzwischen junge Erwachsene unter fünfundzwanzig Jahren, die sich bewusst nach einem handyfreien Abend und echten Gesprächen sehnen.',
                marks: [
                  ['junge Erwachsene unter fünfundzwanzig Jahren', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Eintritt frei am Sonntag – Bilanz nach einem Jahr Museumssonntag',
            subhead: 'Mitteldeutsche Kulturzeitung · Gesellschaft',
            paragraphs: [
              {
                de: 'Vor genau zwölf Monaten führte die Stadt Kassel den sogenannten Museumssonntag ein: An jedem ersten Sonntag im Monat können Einheimische und Gäste alle neun städtischen Museen komplett kostenlos besuchen. Vor dem Start hatten Kritiker gewarnt, die Ausstellungssäle würden unerträglich voll werden und an den übrigen Wochentagen würden kaum noch zahlende Besucher erscheinen.',
                marks: [
                  ['an den übrigen Wochentagen würden kaum noch zahlende Besucher erscheinen', 'trap'],
                ],
              },
              {
                de: 'Nun hat das Kulturamt eine ausführliche Bilanz vorgelegt – und die Zahlen widerlegen diese Sorgen deutlich. Über fünfundsechzigtausend Menschen nutzten im ersten Jahr die freien Sonntage, fast die Hälfte von ihnen betrat zum ersten Mal seit über fünf Jahren wieder ein Museum. Gleichzeitig stieg sogar die Zahl der regulären bezahlten Besuche unter der Woche leicht an, weil viele Neugierige später gezielt für größere Sonderausstellungen zurückkehrten.',
                marks: [
                  ['Über fünfundsechzigtausend Menschen', 'clue'],
                  ['Gleichzeitig stieg sogar die Zahl der regulären bezahlten Besuche unter der Woche leicht an', 'answer'],
                ],
              },
              {
                de: 'Ganz ohne organisatorische Probleme lief das Modellprojekt allerdings nicht ab. Besonders an regnerischen Sonntagen bildeten sich lange Warteschlangen an den Garderoben, und die wenigen ehrenamtlichen Helfer waren stark überlastet. Deshalb will die Stadt ab dem Herbst zusätzliche bezahlte Teilzeitkräfte für die Sonntagsschichten einstellen und kostenlose Zeitfenster-Tickets im Internet anbieten.',
                marks: [
                  ['lange Warteschlangen', 'clue'],
                  ['zusätzliche bezahlte Teilzeitkräfte für die Sonntagsschichten einstellen und kostenlose Zeitfenster-Tickets im Internet anbieten', 'answer'],
                ],
              },
              {
                de: 'Unterstützung für eine Fortsetzung kam zuletzt auch von unerwarteter Seite: Buchhandlungen, Bäckereien und kleine Cafés rund um die Museen verzeichneten an den Museumssonntagen spürbar höhere Umsätze. Nach diesen Ergebnissen beschloss der Stadtrat mit klarer Mehrheit, das Projekt zunächst um weitere drei Jahre zu verlängern.',
                marks: [
                  ['Buchhandlungen, Bäckereien und kleine Cafés rund um die Museen verzeichneten an den Museumssonntagen spürbar höhere Umsätze.', 'answer'],
                  ['um weitere drei Jahre zu verlängern', 'clue'],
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
              { key: 'a', label: 'a', text: 'Um ein unabhängiges Kino, das trotz Streamingdiensten erfolgreich mehr Publikum anzieht.' },
              { key: 'b', label: 'b', text: 'Um eine geplante Preiserhöhung bei deutschen Streaminganbietern.' },
              { key: 'c', label: 'c', text: 'Um die Schließung aller traditionellen Kinos in Norddeutschland.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'Umso erstaunlicher ist der Erfolg des Programmkinos „Lichtblick“ in Lübeck, das im vergangenen Jahr sogar fünfzehn Prozent mehr Zuschauerinnen und Zuschauer begrüßte als im Vorjahr.',
            explain: {
              en: 'Text 1 tells the success story of the independent cinema "Lichtblick" in Lübeck, which grew its audience by 15% despite competition from home streaming.',
              ne: 'पाठ १ को मुख्य विषय नै स्ट्रिमिङ सेवाको प्रतिस्पर्धाबीच पनि १५% बढी दर्शक तान्न सफल सानो इन्डी सिनेमा हल "Lichtblick" हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Wie unterscheidet sich das Programm im Kino „Lichtblick“ von großen Kinoketten?',
            options: [
              { key: 'a', label: 'a', text: 'Es zeigt ausschließlich amerikanische Blockbuster mit moderner Technik.' },
              { key: 'b', label: 'b', text: 'Es erlaubt Gästen, während des Films am Handy zu chatten.' },
              { key: 'c', label: 'c', text: 'Es verbindet europäische Spiel- und Dokumentarfilme mit Gesprächen nach dem Film.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Statt-Sondern-Falle',
              en: 'Instead-Of Contrast Trap',
              ne: 'सट्टा-बरु तुलनाको जाल',
            },
            evidence: 'wählt ihr Team europäische Spiel- und Dokumentarfilme aus und lädt zweimal pro Woche Regisseurinnen, Journalisten oder Historiker aus der Region zu kurzen Publikumsgesprächen nach dem Abspann ein.',
            explain: {
              en: 'Instead of Hollywood blockbusters, the team screens European feature films and documentaries with post-film Q&A talks twice a week.',
              ne: 'हलिउड ब्लकबस्टरको सट्टा युरोपेली फिल्म र डकुमेन्ट्री देखाएर हप्तामा दुईपटक दर्शकहरूसँग छलफल गरिन्छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Was trägt neben den regulären Kinokarten zur finanziellen Stabilität des Kinos bei?',
            options: [
              { key: 'a', label: 'a', text: 'Stark erhöhte Ticketpreise am Wochenende.' },
              { key: 'b', label: 'b', text: 'Ein eigenes Café im Foyer sowie vormittags Vorstellungen für Schulklassen.' },
              { key: 'c', label: 'c', text: 'Große Werbekampagnen im regionalen Fernsehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zusatzangebot-Match',
              en: 'Extra-Income Detail Match',
              ne: 'अतिरिक्त आम्दानीको स्रोत मिलान',
            },
            evidence: 'Im gemütlichen Foyer verkauft ein eigenes Tagescafé hausgemachten Kuchen, und an Vormittagen buchen regelmäßig Schulklassen aus der Umgebung ganze Filmvorführungen',
            explain: {
              en: 'Ticket prices stayed fair at 8.50 € and they avoid expensive ads; steady income comes from the foyer café and morning screenings booked by local school classes.',
              ne: 'टिकट मूल्य सस्तो नै राखिएको छ र महँगो विज्ञापन गरिँदैन; नियमित आम्दानी फोयरको क्याफे र बिहान स्कुलका विद्यार्थीका शोबाट आउँछ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was zeigt der Jahresbericht der Stadt Kassel über die bezahlten Museumsbesuche an Wochentagen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sind wegen des kostenlosen Sonntags stark zurückgegangen.' },
              { key: 'b', label: 'b', text: 'Sie wurden im ersten Jahr gar nicht gezählt.' },
              { key: 'c', label: 'c', text: 'Sie haben sogar etwas zugenommen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Befürchtung-vs.-Ergebnis-Falle',
              en: 'Fear vs. Actual-Result Trap',
              ne: 'आशङ्का र वास्तविक नतिजा साट्ने जाल',
            },
            evidence: 'Gleichzeitig stieg sogar die Zahl der regulären bezahlten Besuche unter der Woche leicht an, weil viele Neugierige später gezielt für größere Sonderausstellungen zurückkehrten.',
            explain: {
              en: 'Critics had feared weekday paying visitors would drop, but the actual report proves paid weekday visits slightly rose ("stieg … leicht an").',
              ne: 'आलोचकहरूले हप्ताका अरू दिनमा टिकट काट्ने दर्शक घट्छन् भनेर डराएका थिए, तर रिपोर्टमा उल्टै अलिकति बढेको ("stieg … leicht an") देखियो।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wie möchte die Stadt künftig lange Schlangen und Stress an regnerischen Museumssonntagen vermeiden?',
            options: [
              { key: 'a', label: 'a', text: 'Mit mehr bezahlten Teilzeitkräften und kostenlosen Online-Zeitfenstern.' },
              { key: 'b', label: 'b', text: 'Indem bei Regenwetter wieder normaler Eintritt verlangt wird.' },
              { key: 'c', label: 'c', text: 'Indem nur noch fünf statt neun Museen teilnehmen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Maßnahmen-Detail',
              en: 'Solution-Detail Match',
              ne: 'समाधानको उपाय मिलान',
            },
            evidence: 'Deshalb will die Stadt ab dem Herbst zusätzliche bezahlte Teilzeitkräfte für die Sonntagsschichten einstellen und kostenlose Zeitfenster-Tickets im Internet anbieten.',
            explain: {
              en: 'Starting in autumn, Kassel plans to hire paid part-time Sunday staff and offer free timed entry slots online to reduce coatroom queues.',
              ne: 'भिड र लामो लाइन घटाउन सहरले आइतबारका लागि तलबसहितका पार्ट-टाइम कर्मचारी थप्ने र अनलाइनमा निःशुल्क समय-टिकट दिने योजना बनाएको छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wer profitierte laut dem Artikel zusätzlich vom kostenlosen Museumssonntag?',
            options: [
              { key: 'a', label: 'a', text: 'Vor allem Hotels weit außerhalb der Stadt.' },
              { key: 'b', label: 'b', text: 'Kleine Geschäfte, Bäckereien und Cafés in der Nähe der Museen.' },
              { key: 'c', label: 'c', text: 'Private Busunternehmen im Fernverkehr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nebeneffekt-Match',
              en: 'Side-Benefit Detail Match',
              ne: 'अतिरिक्त फाइदा पहिचान',
            },
            evidence: 'Buchhandlungen, Bäckereien und kleine Cafés rund um die Museen verzeichneten an den Museumssonntagen spürbar höhere Umsätze.',
            explain: {
              en: 'Bookshops, bakeries, and small cafés around the museums saw noticeably higher sales on free museum Sundays.',
              ne: 'म्युजियम आसपासका किताब पसल, बेकरी र साना क्याफेहरूको व्यापार आइतबार राम्रै बढ्यो।',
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
          prompt: 'Ihre zwölfjährige Tochter möchte in den Sommerferien in einem kleinen Theaterstück mitspielen.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Kultur, Musik, Bücher & Freizeit',
            cards: [
              {
                key: 'a',
                title: 'Programmkino „Palette“ – Mittwochs-Filmclub',
                de: 'Internationale Filme jenseits des Mainstreams! Jeden Mittwoch um 19:30 Uhr zeigen wir ausgewählte Spielfilme in der Originalfassung mit deutschen Untertiteln. Im Anschluss bleiben alle Interessierten für eine halbstündige Filmbesprechung im Foyer. Mit Clubkarte nur 7 Euro!',
                marks: [
                  ['Originalfassung mit deutschen Untertiteln', 'answer'],
                  ['halbstündige Filmbesprechung im Foyer', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Stadtbibliothek Süd – Offener Büchertausch am Abend',
                de: 'Platz im Bücherregal schaffen! Jeden ersten Donnerstag von 18:00 bis 20:00 Uhr können Sie bis zu drei ausgelesene Romane mitbringen und kostenlos gegen neue Bücher eintauschen. Achtung: keine moderierte Buchdiskussion, sondern freies Stöbern bei Kaffee.',
                marks: [
                  ['kostenlos', 'trap'],
                  ['Achtung: keine moderierte Buchdiskussion', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Kulturpass der Stadt Ulm – 6x Bühne für 36 €',
                de: 'Für alle Einwohnerinnen und Einwohner zwischen 18 und 30 Jahren: Besuchen Sie innerhalb von zwölf Monaten sechs Aufführungen Ihrer Wahl – Schauspiel, Tanz oder Kammermusik. Keine festen Abotermine nötig: Reservieren Sie einfach flexibel bis 24 Stunden vorher online!',
                marks: [
                  ['zwischen 18 und 30 Jahren', 'clue'],
                  ['sechs Aufführungen Ihrer Wahl – Schauspiel, Tanz oder Kammermusik', 'answer'],
                  ['Keine festen Abotermine nötig', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Jugendtheater „Bühnenwind“ – Ferienworkshop',
                de: 'Einmal selbst auf der Bühne stehen! Kinder und Jugendliche von 10 bis 14 Jahren entwickeln in der ersten Sommerferienwoche zusammen mit Theaterpädagogen Kostüme, Szenen und ein kleines Stück, das am Freitag vor den Eltern aufgeführt wird.',
                marks: [
                  ['Kinder und Jugendliche von 10 bis 14 Jahren', 'clue'],
                  ['in der ersten Sommerferienwoche', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Acoustic Park Festival – Helferinnen & Helfer gesucht!',
                de: 'Unser dreitägiges Open-Air-Festival für Indie- und Folkmusik im Juli sucht freundliche Unterstützung ab 18 Jahren! Wer zwei Schichten à fünf Stunden beim Einlass oder an der Getränkebar übernimmt, erhält freien Eintritt für das gesamte Festivalwochenende inklusive warmer Verpflegung.',
                marks: [
                  ['Open-Air-Festival für Indie- und Folkmusik im Juli', 'clue'],
                  ['Wer zwei Schichten à fünf Stunden beim Einlass oder an der Getränkebar übernimmt, erhält freien Eintritt', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Kunstmuseum am Schloss – Familienführung am Sonntag',
                de: 'Museumsbesuch ohne Langeweile! Jeden Sonntag um 11:00 Uhr entdecken Eltern und Kinder zwischen 6 und 11 Jahren in einer 60-minütigen Führung spielerisch bekannte Gemälde – danach malen die Kinder ihr eigenes kleines Kunstwerk im Museumssaal. Am ersten Sonntag im Monat gratis, sonst 4 € pro Kind.',
                marks: [
                  ['Jeden Sonntag um 11:00 Uhr', 'clue'],
                  ['Kinder zwischen 6 und 11 Jahren', 'answer'],
                  ['malen die Kinder ihr eigenes kleines Kunstwerk', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Literaturkreis „Seitenwechsel“ – Gesprächsgruppe am Vormittag',
                de: 'Wir lesen jeden Monat einen aktuellen Roman und diskutieren ihn ausführlich bei einer Kanne Tee. Treffen jeden zweiten Dienstag von 10:00 bis 11:30 Uhr – ideal für Rentner und Schichtarbeitende. Monatlicher Raumbeitrag: 5 Euro.',
                marks: [
                  ['aktuellen Roman und diskutieren ihn', 'trap'],
                  ['Dienstag von 10:00 bis 11:30 Uhr', 'trap'],
                  ['Monatlicher Raumbeitrag: 5 Euro.', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Laienchor der Musikschule – Mitsingen ohne Vorsingen!',
                de: 'Freude am gemeinsamen Singen? Unser gemischter Abendchor probt jeden Montag von 19:00 bis 21:00 Uhr im Saal der Musikschule. Auch absolute Anfänger ohne Chorerfahrung sind herzlich willkommen – es gibt keine Aufnahmeprüfung und alle Noten stellen wir kostenlos bereit.',
                marks: [
                  ['Abendchor probt jeden Montag von 19:00 bis 21:00 Uhr', 'answer'],
                  ['Auch absolute Anfänger ohne Chorerfahrung sind herzlich willkommen – es gibt keine Aufnahmeprüfung', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Jazzkeller „Blauer Ton“ – Offene Jam-Session',
                de: 'Jeden Freitag ab 20:30 Uhr eröffnet unser lokales Jazztrio den Abend – ab 21:15 Uhr ist die Bühne offen für Hobbymusikerinnen und -musiker! Bring einfach dein eigenes Instrument mit (Klavier und Schlagzeug stehen vor Ort) und spiel spontan mit. Eintritt frei!',
                marks: [
                  ['Jeden Freitag ab 20:30 Uhr', 'clue'],
                  ['Bring einfach dein eigenes Instrument mit', 'answer'],
                  ['spiel spontan mit. Eintritt frei!', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Kulturzentrum Alte Fabrik – Galerieräume mieten',
                de: 'Sie planen eine eigene Fotoausstellung, eine Buchpremiere oder eine private Musikveranstaltung? Unsere helle 120-Quadratmeter-Halle inklusive Tonanlage ist an Wochenenden ab 280 Euro pro Tag buchbar.',
                marks: [
                  ['ab 280 Euro pro Tag buchbar', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr 20-jähriger Neffe möchte im Juli zu einem Open-Air-Musikfestival gehen, hat aber kaum Geld und würde dafür gern einige Stunden dort arbeiten.',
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
              de: 'Gegenleistungs-Match',
              en: 'Volunteer-for-Entry Match',
              ne: 'स्वयंसेवा गरेर प्रवेश पाउने मिलान',
            },
            evidence: 'Wer zwei Schichten à fünf Stunden beim Einlass oder an der Getränkebar übernimmt, erhält freien Eintritt für das gesamte Festivalwochenende',
            explain: {
              en: 'Ad e fits every detail: open-air music festival in July, minimum age 18 (nephew is 20), and helping for two shifts gives free weekend entry.',
              ne: 'विज्ञापन e सबै कुरामा मिल्छ: जुलाईको खुला संगीत महोत्सव, १८ वर्षमाथि (भतिजा २० वर्षका), र दुई सिफ्ट सहयोग गर्दा पूरै सप्ताहान्त निःशुल्क प्रवेश।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihre Mitbewohnerin schaut gern internationale Filme in Originalsprache mit Untertiteln und tauscht sich hinterher gern mit anderen über den Film aus.',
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
              de: 'Kriterien-Volltreffer',
              en: 'Exact Two-Part Match',
              ne: 'दुवै शर्तको सही मिलान',
            },
            evidence: 'Jeden Mittwoch um 19:30 Uhr zeigen wir ausgewählte Spielfilme in der Originalfassung mit deutschen Untertiteln. Im Anschluss bleiben alle Interessierten für eine halbstündige Filmbesprechung im Foyer.',
            explain: {
              en: 'Ad a screens international films in original language with German subtitles AND holds a 30-minute discussion afterward in the foyer.',
              ne: 'विज्ञापन a मा मौलिक भाषामा सबटाइटलसहित अन्तर्राष्ट्रिय फिल्म देखाइन्छ र त्यसपछि फोयरमा आधा घण्टा फिल्मबारे छलफल पनि हुन्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihr Kollege singt sehr gern, hat aber keinerlei Chorerfahrung und sucht eine Abendgruppe ohne Aufnahmeprüfung.',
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
              de: 'Anfänger-und-Zeit-Match',
              en: 'Beginner & Evening Match',
              ne: 'नयाँ सिकारु र साँझको समय मिलान',
            },
            evidence: 'Auch absolute Anfänger ohne Chorerfahrung sind herzlich willkommen – es gibt keine Aufnahmeprüfung',
            explain: {
              en: 'Ad h rehearses Monday evenings (19:00–21:00), welcomes complete beginners with no choir experience, and requires no audition ("keine Aufnahmeprüfung").',
              ne: 'विज्ञापन h मा सोमबार साँझ अभ्यास हुन्छ, अनुभव नभएका नयाँ मान्छे पनि आउन पाउँछन् र कुनै प्रवेश परीक्षा ("keine Aufnahmeprüfung") हुँदैन।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Eine 24-jährige Freundin möchte das ganze Jahr über preiswert verschiedene Theater- und Tanzabende besuchen, ohne sich Monate im Voraus auf Termine festzulegen.',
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
              de: 'Flexibilitäts-Match',
              en: 'Age & Flexibility Match',
              ne: 'उमेर र लचिलो समयको मिलान',
            },
            evidence: 'Besuchen Sie innerhalb von zwölf Monaten sechs Aufführungen Ihrer Wahl – Schauspiel, Tanz oder Kammermusik. Keine festen Abotermine nötig: Reservieren Sie einfach flexibel bis 24 Stunden vorher online!',
            explain: {
              en: 'Ad c is for residents aged 18–30 (she is 24), costs just 36 € for six plays/dance/music nights over 12 months, and requires no fixed dates in advance.',
              ne: 'विज्ञापन c १८–३० वर्षका लागि ३६ युरोमा वर्षभरि ६ वटा नाटक वा नृत्य हेर्ने पास हो, जहाँ पहिल्यै मिति बाँधिरहनु पर्दैन।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Sie arbeiten tagsüber Vollzeit und suchen für abends oder das Wochenende einen kostenlosen Lesekreis, in dem gemeinsam über Romane diskutiert wird.',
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
              en: 'Zero-Match Trap (b & g both fail)',
              ne: 'शून्य उत्तरको जाल (b र g दुवै मिल्दैनन्)',
            },
            evidence: 'Achtung: keine moderierte Buchdiskussion, sondern freies Stöbern bei Kaffee.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad b is free and in the evening, but it is only a book swap with no book discussion; ad g discusses novels, but meets Tuesday mornings (10:00–11:30) and costs 5 € per month.',
              ne: 'यही हो अनिवार्य "0" (कुनै विज्ञापन मिल्दैन) प्रश्न! विज्ञापन b साँझ निःशुल्क भए पनि किताब साट्ने मात्र हो, छलफल हुँदैन; अनि g मा छलफल भए पनि बिहान १० बजे हुन्छ र महिनाको ५ युरो लाग्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihre Nachbarn möchten am Wochenende mit ihrer achtjährigen Tochter eine Museumsführung besuchen, bei der Kinder auch selbst malen können.',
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
              de: 'Familien-Detail-Match',
              en: 'Age & Activity Match',
              ne: 'उमेर र गतिविधि मिलान',
            },
            evidence: 'Jeden Sonntag um 11:00 Uhr entdecken Eltern und Kinder zwischen 6 und 11 Jahren in einer 60-minütigen Führung spielerisch bekannte Gemälde – danach malen die Kinder ihr eigenes kleines Kunstwerk',
            explain: {
              en: 'Ad f runs every Sunday for families with children aged 6–11 (daughter is 8) and includes painting their own artwork right after the tour.',
              ne: 'विज्ञापन f हरेक आइतबार ६–११ वर्षका बालबालिका र अभिभावकका लागि म्युजियम भ्रमण हो, जहाँ पछि बच्चाहरूले आफ्नै चित्र पनि कोर्छन्।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Bekannter spielt in seiner Freizeit Saxofon und sucht am Freitagabend eine kostenlose Bühne, auf der er spontan mit anderen musizieren kann.',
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
              de: 'Mitmach-Bühnen-Match',
              en: 'Open-Stage & Free-Entry Match',
              ne: 'खुला मञ्च र निःशुल्क प्रवेश मिलान',
            },
            evidence: 'Bring einfach dein eigenes Instrument mit (Klavier und Schlagzeug stehen vor Ort) und spiel spontan mit. Eintritt frei!',
            explain: {
              en: 'Ad i holds a free-entry open jam session every Friday evening where amateur musicians bring their own instrument and play along spontaneously.',
              ne: 'विज्ञापन i मा हरेक शुक्रबार साँझ निःशुल्क ओपन ज्याम-सेसन हुन्छ, जहाँ आफ्नै बाजा ल्याएर तुरुन्तै सँगै बजाउन पाइन्छ।',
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
          'In einer Kulturzeitschrift wird die Frage diskutiert: „Sollten Städte Open-Air-Musikfestivals mitten in der Innenstadt erlauben?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person für Open-Air-Musikfestivals in der Innenstadt? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Carsten dafür, dass Open-Air-Musikfestivals mitten in der Innenstadt stattfinden?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Open-Air-Musikfestivals mitten in der Innenstadt?',
            cards: [
              {
                key: '20',
                title: 'Gabriele, 61, Aachen',
                de: 'Ich liebe Live-Musik und besuche selbst oft klassische Konzerte und Jazzabende. Allerdings wohne ich direkt am Marktplatz – wenn im Sommer drei Tage lang bis Mitternacht die Bässe an meinen Fenstern vibrieren und morgens überall Becher liegen, ist meine Geduld am Ende. Solche Festivals gehören in große Parks außerhalb der Wohnzentren, nicht mitten zwischen Wohnhäuser.',
                marks: [
                  ['Ich liebe Live-Musik', 'trap'],
                  ['Solche Festivals gehören in große Parks außerhalb der Wohnzentren, nicht mitten zwischen Wohnhäuser.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Lukas, 26, Bochum',
                de: 'Viele deutsche Innenstädte wirken abends wie ausgestorben, weil immer mehr Geschäfte schließen und die Leute online einkaufen. Open-Air-Konzerte bringen endlich wieder Leben auf die Plätze, Jung und Alt kommen ins Gespräch und kleine Cafés überleben. Solange ab halb elf nachts Ruhe herrscht, sage ich ganz klar: unbedingt erlauben!',
                marks: [
                  ['bringen endlich wieder Leben auf die Plätze', 'clue'],
                  ['sage ich ganz klar: unbedingt erlauben!', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Lakshmi Shrestha, 20, München',
                de: 'Aus meiner Heimatstadt Kathmandu kenne ich es genau so, dass Musik, Straßenfeste und Kultur mitten auf öffentlichen Plätzen stattfinden und einfach zum Alltag gehören. Wenn eine Stadt hier im Sommer Open-Air-Konzerte im Zentrum anbietet, kann jeder zu Fuß und ohne teures Ticket vorbeischauen – so kommen auch neue Bewohner schnell mit Einheimischen in Kontakt. Deshalb bin ich absolut dafür.',
                marks: [
                  ['kann jeder zu Fuß und ohne teures Ticket vorbeischauen', 'clue'],
                  ['Deshalb bin ich absolut dafür.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Jürgen, 48, Oldenburg',
                de: 'Nichts gegen ein fröhliches Musikwochenende, aber anscheinend denkt niemand an Menschen, die am Samstag früh im Krankenhaus oder in der Bäckerei arbeiten müssen – oder an Familien mit kleinen Kindern im Zentrum. Wenn eine Stadt ein Festival veranstalten will, soll sie das Messegelände am Stadtrand nutzen und kostenlose Shuttlebusse einsetzen, statt das ganze Zentrum abzusperren.',
                marks: [
                  ['Nichts gegen ein fröhliches Musikwochenende', 'trap'],
                  ['soll sie das Messegelände am Stadtrand nutzen und kostenlose Shuttlebusse einsetzen, statt das ganze Zentrum abzusperren.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Fatima, 33, Darmstadt',
                de: 'Ich führe seit fünf Jahren eine kleine Buchhandlung zwei Straßen vom Rathaus entfernt. An Festivalwochenenden schauen doppelt so viele Menschen in meinen Laden und in die umliegenden Galerien wie sonst im ganzen Monat. Kultur gehört sichtbar ins Herz einer Stadt und darf nicht an den Stadtrand verbannt werden!',
                marks: [
                  ['schauen doppelt so viele Menschen in meinen Laden', 'clue'],
                  ['Kultur gehört sichtbar ins Herz einer Stadt und darf nicht an den Stadtrand verbannt werden!', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Hannes, 29, Tübingen',
                de: 'Ich spiele selbst Gitarre in einer Indie-Band und trete liebend gern draußen auf. Trotzdem halte ich Innenstädte für den falschen Ort: Wegen strenger Lärmgrenzen darf man kaum laut spielen, und hohe Absperrgitter verwandeln hübsche Altstadtplätze in enge Korridore. Auf einer offenen Flusswiese außerhalb haben sowohl die Bands als auch die Fans eine viel bessere Stimmung.',
                marks: [
                  ['Ich spiele selbst Gitarre in einer Indie-Band und trete liebend gern draußen auf.', 'trap'],
                  ['Trotzdem halte ich Innenstädte für den falschen Ort', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Ingrid, 54, Lüneburg',
                de: 'Nach jedem großen Stadtfest bleiben immense Reinigungskosten, beschädigtes historisches Kopfsteinpflaster und stundenlang umgeleitete Stadtbusse zurück. Meiner Meinung nach sollten Kommunen dieses knappe Geld lieber in kleine Musikclubs und ganzjährige Theaterpässe investieren, statt die Innenstadt für wenige laute Tage lahmzulegen.',
                marks: [
                  ['immense Reinigungskosten', 'clue'],
                  ['statt die Innenstadt für wenige laute Tage lahmzulegen.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Gabriele für Open-Air-Musikfestivals mitten in der Innenstadt?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Musikfan-aber-dagegen-Falle',
              en: 'Likes-Music-But-Says-No Trap',
              ne: 'संगीत मन परे पनि सहरभित्र हुँदैन भन्ने जाल',
            },
            evidence: 'Solche Festivals gehören in große Parks außerhalb der Wohnzentren, nicht mitten zwischen Wohnhäuser.',
            explain: {
              en: 'Classic pivot with "Allerdings": Gabriele loves live music, but because of late-night bass and trash right outside her apartment, she wants festivals in parks outside residential centers.',
              ne: 'ग्याब्रिएलालाई लाइभ संगीत मन पर्छ, तर "Allerdings" पछि रातिसम्मको हल्ला र फोहोरका कारण त्यस्ता महोत्सव बस्तीबाहिरको पार्कमा हुनुपर्छ भन्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Lukas für Open-Air-Musikfestivals mitten in der Innenstadt?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Clear-Yes with Curfew Note',
              ne: 'समयसीमासहितको स्पष्ट समर्थन',
            },
            evidence: 'Solange ab halb elf nachts Ruhe herrscht, sage ich ganz klar: unbedingt erlauben!',
            explain: {
              en: 'Lukas clearly votes yes ("unbedingt erlauben!") because concerts revive empty downtown squares and support cafés, provided music stops at 22:30.',
              ne: 'राति १०:३० बजेपछि शान्त हुने शर्तमा सहरको केन्द्रमा कन्सर्ट पक्कै अनुमति दिनुपर्छ ("unbedingt erlauben") भनेर लुकास स्पष्ट समर्थन गर्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Lakshmi für Open-Air-Musikfestivals mitten in der Innenstadt?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Erfahrungs-Zustimmung',
              en: 'Direct Personal Support',
              ne: 'व्यक्तिगत अनुभवसहितको समर्थन',
            },
            evidence: 'Deshalb bin ich absolut dafür.',
            explain: {
              en: 'Drawing on her experience from Kathmandu, Lakshmi strongly supports open-air music in central squares because everyone can walk there without costly tickets and meet locals.',
              ne: 'काठमाडौँको अनुभव सम्झँदै सहरको केन्द्रमा हुने खुला संगीतले सबैलाई पैदल र निःशुल्क जोड्छ भन्दै लक्ष्मीले पूर्ण समर्थन गरेकी छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Jürgen für Open-Air-Musikfestivals mitten in der Innenstadt?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Alternativort-Falle',
              en: 'Alternative-Venue Rejection',
              ne: 'अर्को ठाउँ सुझाएर अस्वीकार',
            },
            evidence: 'Wenn eine Stadt ein Festival veranstalten will, soll sie das Messegelände am Stadtrand nutzen und kostenlose Shuttlebusse einsetzen, statt das ganze Zentrum abzusperren.',
            explain: {
              en: 'Jürgen opens politely ("Nichts gegen…"), then opposes downtown festivals because of early-shift workers and young families, recommending the fairgrounds at the city edge instead.',
              ne: 'सुरुमा नरम कुरा गरे पनि युर्गेनले बिहान काममा जाने मान्छे र साना बच्चाको निद्रा बिग्रिने भएकाले केन्द्रको सट्टा सहरबाहिरको मेला मैदान प्रयोग गर्नुपर्छ भन्छन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Fatima für Open-Air-Musikfestivals mitten in der Innenstadt?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Indirekte-Zustimmung',
              en: 'Strong Support via Local Benefit',
              ne: 'स्थानीय फाइदा देखाएर समर्थन',
            },
            evidence: 'Kultur gehört sichtbar ins Herz einer Stadt und darf nicht an den Stadtrand verbannt werden!',
            explain: {
              en: 'Fatima says festival weekends double foot traffic in her bookshop and neighboring galleries, and insists culture belongs visibly in the heart of the city.',
              ne: 'फातिमाले महोत्सवमा आफ्नो किताब पसल र ग्यालरीमा दोब्बर मान्छे आउने बताउँदै संस्कृति सहरको मुटुमै देखिनुपर्छ भन्छिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Hannes für Open-Air-Musikfestivals mitten in der Innenstadt?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Musiker-aber-dagegen-Falle',
              en: 'Musician-Pivot Trap',
              ne: 'संगीतकार भएर पनि विरोध गर्ने जाल',
            },
            evidence: 'Trotzdem halte ich Innenstädte für den falschen Ort',
            explain: {
              en: 'Don’t get fooled by his opening sentence! Even though Hannes plays in an indie band and loves outdoor gigs, he says city centers are the wrong venue due to noise limits and cramped barriers.',
              ne: 'पहिलो वाक्यमा नझुक्किनुहोस्! आफैँ ब्यान्डमा गिटार बजाए पनि "Trotzdem" पछि हानेसले कडा आवाज सीमा र बारका कारण सहरको केन्द्र गलत ठाउँ हो भन्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Ingrid für Open-Air-Musikfestivals mitten in der Innenstadt?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Kosten-und-Statt-Falle',
              en: 'Cost-Based Rejection',
              ne: 'खर्च र विकल्प देखाएर अस्वीकार',
            },
            evidence: 'Meiner Meinung nach sollten Kommunen dieses knappe Geld lieber in kleine Musikclubs und ganzjährige Theaterpässe investieren, statt die Innenstadt für wenige laute Tage lahmzulegen.',
            explain: {
              en: 'Ingrid points to cleanup bills, damaged cobblestones, and detoured buses, arguing cities should fund small music clubs and year-round theater passes instead.',
              ne: 'सरसफाइ खर्च र बस अवरोधको कारण देखाउँदै इनग्रिडले त्यस्तो पैसा साना संगीत क्लब र वर्षभरिको थिएटर पासमा लगाउनुपर्छ भन्छिन्।',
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
          'Lesen Sie die folgenden Nutzungsbedingungen für den Städtischen Kulturpass. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsbedingungen für den Städtischen Kulturpass',
            subhead: 'Kulturamt der Stadt Wuppertal · Gültig für die Spielzeit 2026/2027',
            paragraphs: [
              {
                de: '1. Erwerb und Gültigkeit: Der Städtische Kulturpass wird persönlich auf den Namen der Inhaberin oder des Inhabers ausgestellt und ist nicht übertragbar; ein Ausleihen an Freunde oder Familienangehörige ist ausgeschlossen. Die Karte gilt ab dem Kaufdatum exakt zwölf Monate lang und nicht nur für das laufende Kalenderjahr. Beim Einlass muss neben dem Kulturpass stets ein gültiger Lichtbildausweis vorgezeigt werden.',
                marks: [
                  ['persönlich auf den Namen der Inhaberin oder des Inhabers ausgestellt und ist nicht übertragbar', 'answer'],
                  ['exakt zwölf Monate lang und nicht nur für das laufende Kalenderjahr', 'trap'],
                  ['stets ein gültiger Lichtbildausweis vorgezeigt werden', 'answer'],
                ],
              },
              {
                de: '2. Platzreservierung für Theater und Konzerte: Mit dem Kulturpass können sechs Vorstellungen im Stadttheater oder im Konzertsaal frei gewählt werden. Sitzplätze lassen sich frühestens sieben Tage vor dem jeweiligen Termin online oder an der Theaterkasse reservieren. Falls Sie einen gebuchten Abend nicht wahrnehmen können, müssen Sie Ihren Platz mindestens vierundzwanzig Stunden vor Beginn kostenfrei stornieren; bei späteren Absagen oder Nichterscheinen wird der Besuch dennoch vom Guthaben des Passes abgezogen.',
                marks: [
                  ['mindestens vierundzwanzig Stunden vor Beginn kostenfrei stornieren', 'clue'],
                  ['bei späteren Absagen oder Nichterscheinen wird der Besuch dennoch vom Guthaben des Passes abgezogen.', 'answer'],
                ],
              },
              {
                de: '3. Museen und Partnerkinos: Alle sieben städtischen Museen dürfen während der regulären Öffnungszeiten beliebig oft und ohne vorherige Anmeldung kostenfrei besucht werden. In den teilnehmenden Programmkinos gilt jedoch kein freier Eintritt: Hier erhalten Passinhaberinnen und Passinhaber jeden Dienstag und Mittwoch fünfzig Prozent Ermäßigung auf den regulären Ticketpreis. Sondervorstellungen und Filmpremieren sind von diesem Rabatt ausgenommen.',
                marks: [
                  ['In den teilnehmenden Programmkinos gilt jedoch kein freier Eintritt', 'trap'],
                  ['jeden Dienstag und Mittwoch fünfzig Prozent Ermäßigung auf den regulären Ticketpreis', 'answer'],
                  ['Sondervorstellungen und Filmpremieren sind von diesem Rabatt ausgenommen.', 'trap'],
                ],
              },
              {
                de: '4. Verlust oder Beschädigung der Karte: Sollte Ihr Kulturpass verloren gehen oder unlesbar werden, melden Sie dies bitte unverzüglich per E-Mail oder persönlich im Bürgerbüro, damit der alte Strichcode sofort gesperrt wird. Gegen eine Bearbeitungsgebühr von fünf Euro stellen wir innerhalb von drei Werktagen eine Ersatzkarte aus; alle noch nicht genutzten Besuche werden dabei automatisch auf die neue Karte übertragen.',
                marks: [
                  ['Gegen eine Bearbeitungsgebühr von fünf Euro stellen wir innerhalb von drei Werktagen eine Ersatzkarte aus; alle noch nicht genutzten Besuche werden dabei automatisch auf die neue Karte übertragen.', 'answer'],
                ],
              },
              {
                de: '5. Ablauf ohne automatische Verlängerung: Der Kulturpass endet nach Ablauf der zwölf Monate automatisch und verlängert sich nicht stillschweigend. Eine schriftliche Kündigung ist daher nicht erforderlich. Wer den Pass ein weiteres Jahr nutzen möchte, kann ihn ab vier Wochen vor Ablauf bequem online oder im Bürgerbüro neu beantragen.',
                marks: [
                  ['verlängert sich nicht stillschweigend', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Was gilt für die Nutzung und Gültigkeit des Kulturpasses?',
            options: [
              { key: 'a', label: 'a', text: 'Er gilt immer nur bis zum 31. Dezember desselben Jahres.' },
              { key: 'b', label: 'b', text: 'Nur die eingetragene Person darf ihn zusammen mit einem Ausweis benutzen.' },
              { key: 'c', label: 'c', text: 'Er darf einmal im Monat an ein Familienmitglied verliehen werden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Personenbindung-Falle',
              en: 'Non-Transferable Rule Check',
              ne: 'व्यक्तिगत प्रयोगको नियम जाँच',
            },
            evidence: 'Der Städtische Kulturpass wird persönlich auf den Namen der Inhaberin oder des Inhabers ausgestellt und ist nicht übertragbar',
            explain: {
              en: 'The pass is strictly personal, cannot be lent to friends or relatives, and must be shown with photo ID. It runs for a full 12 months from purchase, not just the calendar year.',
              ne: 'यो पास व्यक्तिको नाममा मात्र चल्छ, अरूलाई सापटी दिन मिल्दैन र प्रवेश गर्दा फोटोसहितको परिचयपत्र देखाउनुपर्छ। किनेको मितिदेखि पूरा १२ महिना मान्य हुन्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was passiert, wenn man eine reservierte Theaterkarte erst am Abend der Vorstellung storniert?',
            options: [
              { key: 'a', label: 'a', text: 'Der Platz wird kostenlos auf die folgende Woche umgebucht.' },
              { key: 'b', label: 'b', text: 'Man muss eine zusätzliche Strafgebühr an der Kasse zahlen.' },
              { key: 'c', label: 'c', text: 'Der Termin wird trotzdem von den sechs freien Besuchen abgezogen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Stornofrist-Falle',
              en: 'Cancellation-Deadline Trap',
              ne: 'रद्द गर्ने समयसीमाको जाल',
            },
            evidence: 'bei späteren Absagen oder Nichterscheinen wird der Besuch dennoch vom Guthaben des Passes abgezogen.',
            explain: {
              en: 'Free cancellation requires at least 24 hours’ notice. Canceling later (such as on the evening of the show) still deducts one visit from your pass credit.',
              ne: 'निःशुल्क रद्द गर्न कार्यक्रमभन्दा कम्तीमा २४ घण्टाअगाडि खबर गर्नुपर्छ। ढिलो रद्द गरेमा पासमा भएको ६ भेटमध्ये एउटा घट्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Welchen Vorteil haben Inhaberinnen und Inhaber des Kulturpasses in den Partnerkinos?',
            options: [
              { key: 'a', label: 'a', text: 'Dienstags und mittwochs zahlen sie bei regulären Filmen nur die Hälfte.' },
              { key: 'b', label: 'b', text: 'Sie erhalten bei allen Vorstellungen einschließlich Premieren freien Eintritt.' },
              { key: 'c', label: 'c', text: 'Sie dürfen am Wochenende gratis eine Begleitperson mitbringen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Museum-vs.-Kino-Falle',
              en: 'Museum vs. Cinema Rule Trap',
              ne: 'म्युजियम र सिनेमा नियम साट्ने जाल',
            },
            evidence: 'Hier erhalten Passinhaberinnen und Passinhaber jeden Dienstag und Mittwoch fünfzig Prozent Ermäßigung auf den regulären Ticketpreis.',
            explain: {
              en: 'Free unlimited entry applies only to the seven municipal museums. Partner independent cinemas give 50% off regular tickets on Tuesdays and Wednesdays, excluding premieres.',
              ne: 'निःशुल्क प्रवेश ७ वटा म्युजियममा मात्र हो। साझेदार सिनेमा हलमा मङ्गलबार र बुधबार नियमित फिल्ममा ५०% छुट पाइन्छ, प्रिमियरमा होइन।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was geschieht, wenn der Kulturpass verloren geht?',
            options: [
              { key: 'a', label: 'a', text: 'Man verliert alle übrigen Besuche und muss eine neue Jahreskarte kaufen.' },
              { key: 'b', label: 'b', text: 'Für fünf Euro Gebühr erhält man eine Ersatzkarte mit dem restlichen Guthaben.' },
              { key: 'c', label: 'c', text: 'Man kann das restliche Jahr nur noch Museen besuchen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ersatzkarten-Regel',
              en: 'Replacement-Card Rule Check',
              ne: 'नयाँ कार्ड लिने नियम जाँच',
            },
            evidence: 'Gegen eine Bearbeitungsgebühr von fünf Euro stellen wir innerhalb von drei Werktagen eine Ersatzkarte aus; alle noch nicht genutzten Besuche werden dabei automatisch auf die neue Karte übertragen.',
            explain: {
              en: 'Once you report the loss so the old barcode is blocked, a replacement card costs 5 € (ready in 3 working days) and all remaining unused visits transfer over automatically.',
              ne: 'हराएको खबर गरेपछि पुरानो बारकोड बन्द हुन्छ र ५ युरो शुल्कमा ३ कार्यदिनभित्र बाँकी भेटघाटसहितको नयाँ कार्ड पाइन्छ।',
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
          'Am vergangenen Sonntag waren Sie zum ersten Mal beim kostenlosen Museumssonntag in Ihrer Stadt und sind begeistert. Schreiben Sie Ihrem Freund Marco eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, welches Museum Sie besucht haben und was Ihnen dort besonders gefallen hat.',
            en: 'Describe which museum you visited and what you liked best there.',
            ne: 'तपाईं कुन म्युजियम जानुभयो र त्यहाँ के सबैभन्दा मन पर्‍यो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum Sie den kostenlosen Museumssonntag für eine gute Idee halten.',
            en: 'Explain why you think the free museum Sunday is a good idea.',
            ne: 'निःशुल्क म्युजियम आइतबार किन राम्रो विचार हो भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie Marco vor, am nächsten ersten Sonntag im Monat gemeinsam eine Ausstellung zu besuchen.',
            en: 'Suggest visiting an exhibition together with Marco on the next first Sunday of the month.',
            ne: 'अर्को महिनाको पहिलो आइतबार सँगै प्रदर्शनी हेर्न जान मार्कोलाई प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered with specific details, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा ठोस विवरणसहित पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear three-part paragraph layout with smooth B1 connectors (weil, obwohl, außerdem, deshalb).',
            ne: 'तीन अनुच्छेदमा स्पष्ट ढाँचा र स्वाभाविक B1 जोड्ने शब्द (weil, obwohl, außerdem, deshalb)।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific culture words (Ausstellung, Eintritt, Atmosphäre, Fotografie) instead of repeating "schön" or "gut".',
            ne: '"schön" वा "gut" दोहोर्‍याउनुको सट्टा सान्दर्भिक शब्द (Ausstellung, Eintritt, Atmosphäre, Fotografie)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate Perfekt/Präsens, verb-final Nebensätze, and friendly Konjunktiv II ("könnten wir").',
            ne: 'शुद्ध काल, सहायक वाक्यको अन्त्यमा क्रिया र विनम्र Konjunktiv II ("könnten wir")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Marco,

am letzten Sonntag habe ich zum ersten Mal den kostenlosen Museumssonntag ausprobiert und war im Stadtmuseum. Besonders fasziniert hat mich die Fotoausstellung über das Alltagsleben der fünfziger Jahre, weil die alten Bilder so lebendig wirkten.

Ich halte den kostenlosen Museumssonntag für eine großartige Idee, da auch Studierende und Familien mit kleinem Budget ohne Druck neue Ausstellungen entdecken können. Außerdem entsteht durch die vielen unterschiedlichen Gäste eine sehr offene Atmosphäre.

Hast du am nächsten ersten Sonntag im Monat um elf Uhr Zeit? Dann könnten wir zusammen das Kunstmuseum besuchen und danach noch einen Kaffee trinken!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Marco,', 'clue'],
            ['Besonders fasziniert hat mich die Fotoausstellung über das Alltagsleben der fünfziger Jahre', 'answer'],
            ['da auch Studierende und Familien mit kleinem Budget ohne Druck neue Ausstellungen entdecken können.', 'answer'],
            ['Hast du am nächsten ersten Sonntag im Monat um elf Uhr Zeit? Dann könnten wir zusammen das Kunstmuseum besuchen', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 (99 words): hits every bullet with vivid details, keeps natural du-tone throughout, uses clean verb-final clauses ("weil … wirkten", "da … können"), and gives Marco a concrete day, time, and follow-up coffee plan.',
            ne: '९९ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा स्पष्ट उदाहरणसहित पूरा छन्, साथीसँगको शैली स्वाभाविक छ, "weil" र "da" पछि क्रिया अन्त्यमा छ र ठ्याक्कै मिति-समयसहितको प्रस्ताव छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Marco,

wie geht es dir? Am Sonntag war ich im Museum in der Stadt. Es war kostenlos und sehr schön. Ich habe viele alte Bilder gesehen und es hat mir Spaß gemacht. Ich finde das gut, weil man muss kein Geld bezahlen und kann einfach reingehen.

Willst du nächsten Monat auch mit mir ins Museum gehen? Schreib mir bitte bald.

Tschüss
Lakshmi`,
          marks: [
            ['sehr schön. Ich habe viele alte Bilder gesehen', 'trap'],
            ['weil man muss kein Geld bezahlen', 'trap'],
            ['Willst du nächsten Monat auch mit mir ins Museum gehen?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40: stays vague on which museum and what stood out, repeats basic A1 words ("sehr schön", "gut"), puts the verb in position 2 after "weil" ("weil man muss"), and leaves the next Sunday plan unspecific.',
            ne: 'कुन म्युजियम र के खास मन पर्‍यो भन्ने स्पष्ट छैन, A1 स्तरका सामान्य शब्द दोहोरिएका छन्, "weil man muss" मा क्रियाको क्रम गलत छ र अर्को भेटको समय अस्पष्ट छ।',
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
          'In einem Online-Kulturforum diskutieren Leserinnen und Leser über das Thema „Kleine Programmkinos oder Filme zu Hause streamen?“. Sie lesen folgenden Beitrag von Sven: „Ich schaue Filme fast nur noch zu Hause auf dem Sofa, weil Streaming viel billiger ist und man jederzeit pausieren kann.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Svens Meinung ein.',
            en: 'Briefly react to Sven’s opinion.',
            ne: 'स्वेनको विचारमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zu kleinen Kinos im Vergleich zum Streaming.',
            en: 'State your own clear view on independent cinemas vs. home streaming.',
            ne: 'साना सिनेमा हल र घरमा स्ट्रिमिङ गर्ने बारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Sicht mit einem konkreten Beispiel aus Ihrer Freizeit.',
            en: 'Support your view with a concrete example from your free time.',
            ne: 'आफ्नो खाली समयको ठोस उदाहरणसहित तर्क पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct response to Sven, clear personal stance, concrete free-time example, ~80 words, no letter greeting.',
            ne: 'स्वेनको भनाइमा प्रतिक्रिया, स्पष्ट मत, खाली समयको ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Smooth contrast links (zwar … Trotzdem, Meiner Meinung nach, außerdem, deshalb).',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "deshalb" बाट सुसंगत तर्क प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Natural B1 culture vocabulary (Leinwand, Ablenkung, Originalfassung, Atmosphäre) without copying Sven verbatim.',
            ne: 'स्वेनको वाक्य नक्कल नगरी उपयुक्त B1 शब्द (Leinwand, Ablenkung, Originalfassung, Atmosphäre)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate subordinate clauses, modal verbs, and clear verb placement throughout.',
            ne: 'शुद्ध सहायक वाक्य, मोडल क्रिया र सही वाक्य संरचना।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Sven hat zwar recht, dass Streaming zu Hause bequem und auf den ersten Blick günstiger ist. Trotzdem möchte ich auf kleine Programmkinos auf keinen Fall verzichten.

Meiner Meinung nach erlebt man einen Film im Kinosaal viel intensiver, weil niemand nebenbei aufs Handy schaut oder plötzlich in die Küche läuft. Letzten Monat habe ich in einem kleinen Kino einen japanischen Film mit Untertiteln gesehen und danach im Foyer noch lange mit anderen Gästen darüber gesprochen.

Deshalb sollten Städte ihre Programmkinos aktiv unterstützen, damit Kultur ein gemeinsames Erlebnis bleibt.`,
          marks: [
            ['Sven hat zwar recht, dass', 'answer'],
            ['Trotzdem möchte ich auf kleine Programmkinos auf keinen Fall verzichten.', 'answer'],
            ['weil niemand nebenbei aufs Handy schaut oder plötzlich in die Küche läuft.', 'clue'],
            ['einen japanischen Film mit Untertiteln gesehen und danach im Foyer noch lange mit anderen Gästen darüber gesprochen.', 'answer'],
            ['damit Kultur ein gemeinsames Erlebnis bleibt.', 'clue'],
          ],
          why: {
            en: 'Full 40/40 (87 words): opens straight on Sven with "zwar … Trotzdem", makes a clear personal case backed by a vivid indie-cinema example, avoids email greetings, and closes smoothly with a "damit"-clause.',
            ne: '८७ शब्दको उत्कृष्ट फोरम उत्तर: स्वेनको भनाइमा "zwar … Trotzdem" बाट सिधै प्रतिक्रिया दिई स्पष्ट मत, आफ्नै अनुभवको ठोस उदाहरण र अन्त्यमा शुद्ध "damit" वाक्य राखिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen,

ich habe das Thema gelesen. Filme schauen ist ein sehr schönes Hobby für junge und alte Leute. Zu Hause streamen ist gut, weil man spart Geld und kann immer Pause machen. Aber ins Kino gehen ist auch sehr gut, weil die Leinwand dort groß ist. Ich mag beides sehr gern und gehe manchmal am Wochenende ins Kino.

Viele Grüße`,
          marks: [
            ['Hallo zusammen,', 'trap'],
            ['weil man spart Geld', 'trap'],
            ['Ich mag beides sehr gern', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40: ignores Sven completely, includes unnecessary email greeting/closing, stays neutral with vague A2 lines ("ist gut", "mag beides"), gives no specific example, and breaks verb order in "weil man spart".',
            ne: 'स्वेनको कुरामा प्रतिक्रिया छैन, अनावश्यक चिठीको सुरुवात-अन्त्य राखिएको छ, ठोस उदाहरणबिना सामान्य कुरा मात्र छ र "weil man spart" मा क्रियाको स्थान गलत छ।',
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
          'Sie haben über Ihren städtischen Kulturpass bei Frau Dr. Seidel (Besucherservice des Stadttheaters) einen Platz für die Aufführung am Freitagabend reserviert. Da Sie kurzfristig am Freitagabend arbeiten müssen, können Sie leider nicht kommen. Schreiben Sie eine kurze formelle E-Mail an Frau Dr. Seidel (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie kurz den Grund für Ihre Absage.',
            en: 'Apologize politely and briefly give the reason for canceling.',
            ne: 'शिष्ट माफी मागेर आउन नसक्ने कारण छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Bitten Sie darum, Ihre Reservierung rechtzeitig zu stornieren, damit Ihr Guthaben erhalten bleibt.',
            en: 'Ask to cancel your seat in time so your pass credit stays valid.',
            ne: 'पासको बाँकी सुविधा नघटोस् भनेर समयमै सिट रद्द गरिदिन अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Fragen Sie kurz, ob für den kommenden Samstag noch ein freier Platz verfügbar ist.',
            en: 'Briefly ask whether a free seat is still available for next Saturday.',
            ne: 'आउँदो शनिबारका लागि खाली सिट छ कि छैन भनेर छोटो सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered concisely with formal greeting ("Sehr geehrte Frau Dr. Seidel,") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा छरितो पूरा र सही औपचारिक सुरुवात-अन्त्य तथा पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Compact, polite two-paragraph message right around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र स्पष्ट दुई अनुच्छेदको सन्देश।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate formal verbs (stornieren, sich entschuldigen, umbuchen / verfügbar) without casual wording.',
            ne: 'उपयुक्त औपचारिक शब्द (stornieren, sich entschuldigen, verfügbar)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean "da/damit"-clauses, indirect "ob"-question with final verb, and capitalized "Sie / Ihnen".',
            ne: 'शुद्ध "da/damit" वाक्य, अन्त्यमा क्रिया भएको "ob"-प्रश्न र ठूलो अक्षरको "Sie / Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Dr. Seidel,

leider muss ich meine Reservierung für Freitag absagen, da ich kurzfristig arbeiten muss. Dafür möchte ich mich höflich bei Ihnen entschuldigen.

Könnten Sie meinen Platz bitte rechtzeitig stornieren, damit mein Kulturpass-Guthaben erhalten bleibt? Außerdem möchte ich fragen, ob am Samstagabend noch ein Platz frei ist.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Dr. Seidel,', 'clue'],
            ['da ich kurzfristig arbeiten muss.', 'answer'],
            ['möchte ich mich höflich bei Ihnen entschuldigen.', 'answer'],
            ['Könnten Sie meinen Platz bitte rechtzeitig stornieren, damit mein Kulturpass-Guthaben erhalten bleibt?', 'answer'],
            ['ob am Samstagabend noch ein Platz frei ist.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (55 words): exact formal title ("Sehr geehrte Frau Dr. Seidel,"), polite apology + reason with "da", clear cancellation request using "Könnten Sie … damit …", clean indirect "ob"-question, and full-name sign-off.',
            ne: '५५ शब्दमा पूरा २०/२० अंक: पदसहितको सही औपचारिक सुरुवात, "da" बाट कारण र माफी, "Könnten Sie … damit …" बाट विनम्र अनुरोध, शुद्ध "ob"-प्रश्न र पूरा नामसहितको अन्त्य छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Seidel,

ich kann am Freitag nicht ins Theater kommen, weil ich muss arbeiten. Bitte löschen Sie meine Karte, damit ich keinen Besuch verliere! Gibt es am Samstag noch Plätze?

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Seidel,', 'trap'],
            ['weil ich muss arbeiten.', 'trap'],
            ['Bitte löschen Sie meine Karte,', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20: "Hallo" and "Viele Grüße" plus first-name-only closing break formal Sie-register, misses the apology completely, uses abrupt tone ("löschen Sie…!"), and fails verb-final order in "weil ich muss arbeiten".',
            ne: '"Hallo" र "Viele Grüße" औपचारिक शैलीमा मिल्दैन, माफी माग्ने बुँदा पूरै छुटेको छ, आदेशजस्तो शैली छ र "weil ich muss arbeiten" मा क्रिया अन्त्यमा गएको छैन।',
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
        promptTitle: 'Einen gemeinsamen Kulturabend mit dem Deutschkurs planen',
        directionsDe:
          'Am Ende Ihres B1-Deutschkurses möchten Sie und Ihr Partner / Ihre Partnerin für Ihre gesamte Kursgruppe (ca. 10 Personen) einen gemeinsamen Kulturabend organisieren. Planen Sie zusammen alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Was unternehmen?',
            prompt: 'Programmkino mit Untertiteln, Stadttheater oder ein kleines Open-Air-Konzert?',
            cue: 'Stichwort: Programmkino (leicht verständlich + gemütlich)',
          },
          {
            head: 'Wann treffen?',
            prompt: 'Welcher Tag und welche Uhrzeit passen für alle nach Arbeit oder Studium?',
            cue: 'Stichwort: Dienstagabend ab 19:00 Uhr (Kinotag)',
          },
          {
            head: 'Kosten & Tickets?',
            prompt: 'Wie bleibt der Abend für alle bezahlbar (Gruppenrabatt, Kulturpass, Vorverkauf)?',
            cue: 'Stichwort: Gruppenermäßigung / Kulturpass (ca. 7 €)',
          },
          {
            head: 'Vorher oder nachher?',
            prompt: 'Wollen Sie danach noch gemeinsam ins Café gehen und über den Film reden?',
            cue: 'Stichwort: danach im Foyer-Café · wer reserviert was?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir zum Kursende einen gemeinsamen Kulturabend planen. Ich dachte an das große Musical im Zentrum am Freitagabend – die Karten kosten zwar fünfundvierzig Euro, aber es ist bestimmt toll!',
            en: 'Hi Lakshmi! Great that we’re planning a culture night together for the end of the course. I thought of the big musical downtown on Friday night — tickets are 45 Euro, though it’s surely great!',
            ne: 'हाई लक्ष्मी! कोर्स सकिएको अवसरमा सँगै सांस्कृतिक साँझ मिलाउन पाउँदा रमाइलो लाग्यो। शुक्रबार साँझ केन्द्रको ठूलो म्युजिकल जाऔँ कि — टिकट ४५ युरो भए पनि गजब होला!',
          },
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Da hast du recht, fünfundvierzig Euro sind für manche im Kurs echt zu teuer. Ein Programmkino klingt super! Sollen wir einfach spontan hingehen und jeder kauft seine Karte allein an der Kasse?',
            en: 'You’re right, 45 Euro is way too pricey for some people in our class. An indie cinema sounds great! Should we just show up spontaneously and everyone buys their own ticket at the door?',
            ne: 'ठीक भन्यौ, ४५ युरो त कक्षाका कतिपयलाई धेरै महँगो हुन्छ। सानो इन्डी सिनेमा गजब हुन्छ! त्यत्तिकै पुगेर सबैले आफ्नै टिकट काउन्टरमा किन्ने हो?',
          },
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Gute Idee mit der Reservierung! Und was machen wir vor oder nach dem Film? Sollen wir vor dem Kino schon um siebzehn Uhr gemeinsam zu Abend essen?',
            en: 'Good call on reserving ahead! And what should we do before or after the movie? Should we have dinner together before the cinema at 17:00?',
            ne: 'पहिले नै सिट बुक गर्ने विचार राम्रो छ! अनि फिल्मअघि वा पछि के गर्ने? फिल्मअगाडि ५ बजे सँगै बेलुकाको खाना खाने हो?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir zum Kursende einen gemeinsamen Kulturabend planen. Ich dachte an das große Musical im Zentrum am Freitagabend – die Karten kosten zwar fünfundvierzig Euro, aber es ist bestimmt toll!',
            marks: [
              ['große Musical', 'trap'],
              ['fünfundvierzig Euro', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Tim! Die Idee an sich gefällt mir, aber fünfundvierzig Euro wären für mehrere Studierende in unserem Kurs leider viel zu teuer. Außerdem arbeiten einige freitags spät. Wie wäre es stattdessen mit dem kleinen Programmkino am Dienstagabend um neunzehn Uhr? Dort läuft eine deutsche Komödie mit Untertiteln, und am Dienstag ist günstiger Kinotag!',
            marks: [
              ['fünfundvierzig Euro wären für mehrere Studierende in unserem Kurs leider viel zu teuer.', 'clue'],
              ['Wie wäre es stattdessen mit dem kleinen Programmkino am Dienstagabend um neunzehn Uhr?', 'answer'],
              ['günstiger Kinotag', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Stimmt, daran habe ich gar nicht gedacht! Programmkino am Dienstag passt für fast alle viel besser. Sollen wir einfach kurz vorher hingehen und jeder besorgt seine Karte selbst an der Kasse?',
            marks: [
              ['jeder besorgt seine Karte selbst an der Kasse', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für zehn Personen ist das bei einem kleinen Saal ziemlich riskant, sonst sitzen wir ganz getrennt oder bekommen keine Plätze mehr. Ich schlage vor, dass wir die zehn Karten vorher zusammen reservieren – ab acht Personen bekommen wir dort nämlich Gruppenrabatt, und mit dem Kulturpass zahlen die meisten sogar nur sieben Euro.',
            marks: [
              ['Ich schlage vor, dass wir die zehn Karten vorher zusammen reservieren', 'answer'],
              ['Gruppenrabatt, und mit dem Kulturpass zahlen die meisten sogar nur sieben Euro.', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Perfekt! Und wollen wir uns schon um siebzehn Uhr vor dem Film zum Abendessen treffen?',
            marks: [
              ['schon um siebzehn Uhr vor dem Film', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Um siebzehn Uhr schaffen es viele direkt nach der Arbeit wahrscheinlich nicht. Ich fände es entspannter, wenn wir erst nach dem Film gegen einundzwanzig Uhr gemeinsam ins Foyer-Café gehen – dann können wir direkt über die lustigsten Szenen sprechen! Ich rufe morgen im Kino an und reserviere die zehn Plätze. Könntest du die Nachricht in unsere Kursgruppe schreiben und einen großen Tisch im Café buchen?',
            marks: [
              ['erst nach dem Film gegen einundzwanzig Uhr gemeinsam ins Foyer-Café gehen', 'answer'],
              ['Ich rufe morgen im Kino an und reserviere die zehn Plätze.', 'answer'],
              ['Könntest du die Nachricht in unsere Kursgruppe schreiben und einen großen Tisch im Café buchen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Strong B1 pair planning means real give-and-take: politely push back on unrealistic partner ideas (45 € musical, buying 10 tickets at the door, 17:00 dinner), give practical reasons, and finish by clearly dividing who books what.',
          ne: 'उच्च अंकका लागि साथीको हरेक कुरामा हो मात्र नभन्नुहोस्: अव्यावहारिक प्रस्तावमा शिष्ट तर्कसहित विकल्प दिनुहोस् र अन्त्यमा कसले के बुक गर्ने भन्ने स्पष्ट बाँडफाँड गर्नुहोस्।',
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
        promptTitle: 'Sollten Museen und kulturelle Veranstaltungen für alle kostenlos sein?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Aufbau',
            prompt: 'Begrüßen Sie die Zuhörer, nennen Sie das Thema und erklären Sie kurz den Ablauf Ihrer Präsentation.',
            cue: 'Begrüßung · Kostenlose Kultur · 4 Punkte',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Welche kostenlosen oder günstigen Kulturangebote nutzen Sie selbst gern?',
            cue: 'Museumssonntag · günstiger Kulturpass · offener Lesekreis',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie erleben Menschen Museen, Musik und Feste im Alltag in Nepal?',
            cue: 'Kathmandu & Patan: offene Plätze, Tempel & Straßenfeste · weniger Hallentheater',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Was spricht für kostenlose Kulturangebote, und welche Probleme können entstehen?',
            cue: 'Pro: faire Teilhabe · Kontra: hohe Kosten, volle Räume, Bezahlung der Künstler',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihren persönlichen Standpunkt zusammen, danken Sie und laden Sie zu Fragen ein.',
            cue: 'Mix aus Museumssonntag + Kulturpass · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Wir machen nun weiter mit Teil zwei. Bitte präsentieren Sie uns Ihr Thema. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We will now continue with Part 2. Please present your topic to us. You have about three minutes.',
            ne: 'अब हामी भाग २ मा अघि बढ्छौँ। कृपया आफ्नो विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Orientieren Sie sich gern kurz an Ihren Stichpunkten, aber sprechen Sie möglichst frei. Bitte beginnen Sie!',
            en: 'Feel free to glance at your keywords, but speak as freely as you can. Please go ahead!',
            ne: 'आफ्नो छोटो नोटमा आँखा लगाउन सक्नुहुन्छ, तर सकेसम्म खुलेर बोल्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Heute möchte ich über die Frage sprechen: „Sollten Museen und kulturelle Veranstaltungen für alle kostenlos sein?“ Zuerst erzähle ich kurz von meinen persönlichen Erfahrungen. Danach stelle ich die Situation in meinem Heimatland Nepal vor, vergleiche wichtige Vor- und Nachteile und komme zum Schluss zu meiner eigenen Meinung.',
            marks: [
              ['Heute möchte ich über die Frage sprechen:', 'clue'],
              ['Zuerst erzähle ich', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss zu meiner eigenen Meinung.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine eigenen Erfahrungen betrifft, bin ich ein großer Fan von bezahlbaren Kulturangeboten. Seit ich in Deutschland lebe, nutze ich regelmäßig den kostenlosen Museumssonntag am ersten Sonntag im Monat und habe mir außerdem einen ermäßigten Theaterpass für Studierende geholt. Dadurch bin ich sogar in einem offenen Lesekreis gelandet und habe viele nette Leute kennengelernt, obwohl mein monatliches Budget ziemlich knapp ist.',
            marks: [
              ['Was meine eigenen Erfahrungen betrifft,', 'clue'],
              ['nutze ich regelmäßig den kostenlosen Museumssonntag', 'answer'],
              ['ermäßigten Theaterpass für Studierende', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal gehört Kultur ganz selbstverständlich zum öffentlichen Straßenbild. In Städten wie Kathmandu, Patan oder Bhaktapur liegen historische Paläste, Tempel und alte Kunstwerke mitten auf offenen Plätzen, und für Einheimische ist der Zugang meist kostenlos, während ausländische Touristen Eintritt zahlen. Bei großen Straßenfesten mit traditioneller Musik und Tänzen feiern alle Generationen umsonst draußen zusammen. Moderne Theaterhäuser oder kleinere Programmkinos gibt es hingegen vor allem in Kathmandu und sie kosten meistens regulären Eintritt.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['In Städten wie Kathmandu, Patan oder Bhaktapur liegen historische Paläste, Tempel und alte Kunstwerke mitten auf offenen Plätzen', 'answer'],
              ['Bei großen Straßenfesten mit traditioneller Musik und Tänzen feiern alle Generationen umsonst draußen zusammen.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Wenn wir über kostenlose Kultur diskutieren, gibt es klare Vor- und Nachteile. Ein entscheidender Vorteil ist, dass wirklich alle Menschen – auch Kinder, Rentner oder Familien mit wenig Geld – Zugang zu Kunst, Geschichte und Musik erhalten. Auf der anderen Seite kosten Museen, Personal, Heizung und faire Löhne für Künstler sehr viel Geld. Außerdem werden komplett freie Veranstaltungen manchmal extrem voll, und manche Leute schätzen eine Karte weniger, wenn sie gar nichts dafür bezahlt haben.',
            marks: [
              ['Ein entscheidender Vorteil ist,', 'clue'],
              ['Zugang zu Kunst, Geschichte und Musik erhalten.', 'answer'],
              ['Auf der anderen Seite kosten Museen, Personal, Heizung und faire Löhne für Künstler sehr viel Geld.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach muss nicht jedes einzelne Theaterstück oder Konzert umsonst sein. Am sinnvollsten finde ich eine gute Mischung: feste eintrittsfreie Tage wie den Museumssonntag, kostenlose Open-Air-Konzerte im Sommer und dazu einen günstigen städtischen Kulturpass für junge Leute und Familien. Damit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach muss nicht jedes einzelne Theaterstück oder Konzert umsonst sein.', 'answer'],
              ['eine gute Mischung: feste eintrittsfreie Tage wie den Museumssonntag', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Keep all five slides balanced (~35 seconds each) and transition cleanly ("Was meine eigenen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Auf der anderen Seite…"). Address both your partner and the examiners, and finish with thanks plus an invitation for questions.',
          ne: 'पाँचै स्लाइडमा करिब ३५ सेकेन्डको सन्तुलन राख्नुहोस् र स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस्। साथी र परीक्षक दुवैतिर हेरेर बोल्नुहोस् अनि अन्त्यमा धन्यवाद र प्रश्न सोध्ने निम्तो दिन नबिर्सनुहोस्।',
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
          'Nach Ihrer Präsentation antworten Sie spontan auf Fragen Ihres Partners und des Prüfers. Anschließend geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Gemeinsam lesen im Buchclub oder allein zu Hause?“) und stellen ihm eine passende Frage.',
        cards: [
          {
            head: '1. Auf Fragen reagieren',
            prompt: 'Beantworten Sie Rückfragen Ihres Partners und des Prüfers klar und mit einem kurzen Grund.',
            cue: '„Vielen Dank für deine Frage! Aus meiner Sicht …“',
          },
          {
            head: '2. Rückmeldung & Frage zum Partnervortrag',
            prompt: 'Nennen Sie ein konkretes Detail, das Ihnen gefallen hat, und stellen Sie eine offene Anschlussfrage.',
            cue: '„Deine Präsentation fand ich sehr anschaulich, vor allem … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich deinen Bericht über die offenen Plätze und Straßenfeste in Kathmandu. Welche kulturelle Veranstaltung besuchst du hier in Deutschland persönlich am liebsten?',
            en: 'Thanks for your engaging presentation, Lakshmi! I especially enjoyed hearing about the open squares and street festivals in Kathmandu. Which cultural event do you personally enjoy visiting most here in Germany?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँका खुला चोक र सडक महोत्सवबारे सुन्न एकदम रमाइलो लाग्यो। तिमी आफैँ जर्मनीमा कुन सांस्कृतिक कार्यक्रममा जान सबैभन्दा रुचाउँछ्यौ?',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Danke schön, Frau Shrestha! Glauben Sie, dass Menschen ein Museum oder ein Konzert weniger wertschätzen, wenn der Eintritt komplett kostenlos ist?',
            en: 'Thank you, Ms. Shrestha! Do you think people value a museum or concert less when admission is completely free?',
            ne: 'धन्यवाद, सुश्री श्रेष्ठ! के तपाईंलाई लाग्छ कि प्रवेश पूरै निःशुल्क हुँदा मान्छेले म्युजियम वा कन्सर्टको महत्व कम ठान्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich deinen Bericht über die offenen Plätze und Straßenfeste in Kathmandu. Welche kulturelle Veranstaltung besuchst du hier in Deutschland persönlich am liebsten?',
            marks: [
              ['Welche kulturelle Veranstaltung besuchst du hier in Deutschland persönlich am liebsten?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Tim! Am liebsten gehe ich hier im Sommer zu kleinen Open-Air-Konzerten im Park, weil man dort auf einer Picknickdecke neue Bands entdecken und ganz unkompliziert mit anderen Leuten ins Gespräch kommen kann. Im Winter mag ich vor allem unsere gemütlichen Programmkinos.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['zu kleinen Open-Air-Konzerten im Park', 'answer'],
              ['Im Winter mag ich vor allem unsere gemütlichen Programmkinos.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage, Herr Prüfer: Bei einzelnen Leuten mag das vielleicht stimmen, vor allem wenn man kostenlose Tickets reserviert und dann einfach nicht erscheint. Insgesamt glaube ich aber nicht, dass freier Eintritt die Wertschätzung zerstört. Wenn jemand zum ersten Mal ein tolles Museum oder ein gutes Konzert erlebt, weckt genau das oft echte Begeisterung – und beim nächsten Mal bezahlt man gern auch ein Ticket.',
            marks: [
              ['Insgesamt glaube ich aber nicht, dass freier Eintritt die Wertschätzung zerstört.', 'answer'],
              ['weckt genau das oft echte Begeisterung', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tim, deinen Vortrag über Buchclubs fand ich übrigens sehr gut strukturiert und lebendig! Besonders hilfreich fand ich dein Beispiel, wie man durch andere Mitglieder auf Bücher stößt, die man allein nie ausgewählt hätte. Mich würde noch interessieren: Wie groß sollte ein Lesekreis deiner Meinung nach höchstens sein, damit noch alle zu Wort kommen?',
            marks: [
              ['sehr gut strukturiert und lebendig', 'clue'],
              ['Besonders hilfreich fand ich dein Beispiel, wie man durch andere Mitglieder auf Bücher stößt', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['Wie groß sollte ein Lesekreis deiner Meinung nach höchstens sein, damit noch alle zu Wort kommen?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid generic one-word answers or plain "Dein Vortrag war super." Give a two-sentence reason when answering questions, praise one exact detail from your partner’s talk, and ask a real follow-up question.',
          ne: '"Dein Vortrag war super" जस्तो छोटो एक-वाक्य उत्तर नदिनुहोस्। प्रश्नको जवाफमा दुई वाक्यको कारण दिनुहोस्, साथीको प्रस्तुतिबाट मन परेको ठोस बुँदा तोकेर तारिफ गर्नुहोस् र वास्तविक खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_10
