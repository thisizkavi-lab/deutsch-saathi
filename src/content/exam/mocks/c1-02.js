// Goethe-Zertifikat C1 (2024 Modular Format) — Übungssatz 02 · Technologie & Ethik
// 100% original official-length exam: 30 Hören · 30 Lesen · 2 Schreiben · 2 Sprechen
// Themes: Algorithmic decision-making, bioethics, energy transition, future of higher education

export const MOCK_C1_02 = {
  id: 'c1-02',
  level: 'c1',
  title: 'Übungssatz 02 · Technologie & Ethik',

  // ===========================================================================
  // MODUL HÖREN · 40 Minuten (+ 3 Minuten Übertragungszeit) · 30 Aufgaben
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 3,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Podcast / Buchrezensionen (1× · 6 Rezensionen · Items 1–6)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Podcast / Buchrezensionen',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören sechs kurze Podcast- und Buchrezensionen zu aktuellen Fragen aus Technologie, Ethik, Energie und Bildung. Sie hören jeden Beitrag nur EINMAL. Ordnen Sie jeder Rezension (1–6) die passende Aussage (a–h) zu. Zwei Aussagen bleiben übrig. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel-Rezension („Roboter am Krankenbett“): Welche Aussage trifft am ehesten zu?',
          options: [
            { key: 'a', label: 'a', text: 'Fordert ein sofortiges Verbot technischer Hilfsmittel in Kliniken.' },
            { key: 'b', label: 'b', text: 'Vergleicht ethische Leitlinien für den Einsatz von Pflegerobotern in mehreren Ländern.' },
            { key: 'c', label: 'c', text: 'Erklärt Laien den mechanischen Aufbau moderner Operationsroboter.' },
          ],
          answer: 'b',
        },
        clips: [
          // Rezension 1 · Automatisierte Personalauswahl (Item 1 -> h)
          {
            label: 'Rezension 1 · Podcast „Bewerbung beim Algorithmus“',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Willkommen bei „Technik im Gespräch“. Dr. Fabian Roth hat sechs neue Podcasts und Sachbücher unter die Lupe genommen. Worum geht es im ersten Beitrag, dem Podcast „Bewerbung beim Algorithmus“?',
                marks: [
                  ['Bewerbung beim Algorithmus', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Fabian Roth',
                gender: 'male',
                de: 'Viele Hörerinnen dürften bei diesem Titel zunächst eine praktische Anleitung erwarten, wie man seinen Lebenslauf für digitale Auswahlprogramme optimiert. Genau solche Karrieretipps klammert die Redaktion jedoch bewusst aus. Stattdessen geht sie der unbequemen Frage nach, ob automatisierte Bewertungssysteme in Personalabteilungen wirklich objektiver urteilen als menschliche Entscheider. Anhand konkreter Testläufe mit Sprach- und Videoanalysen deckt das Team auf, dass vermeintlich neutrale Punktesysteme oft bloß die subjektiven Vorlieben vergangener Einstellungsrunden fortschreiben.',
                marks: [
                  ['eine praktische Anleitung erwarten, wie man seinen Lebenslauf für digitale Auswahlprogramme optimiert', 'trap'],
                  ['Genau solche Karrieretipps klammert die Redaktion jedoch bewusst aus', 'clue'],
                  ['ob automatisierte Bewertungssysteme in Personalabteilungen wirklich objektiver urteilen als menschliche Entscheider', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'match',
                prompt: 'Welche Aussage (a–h) passt am besten zu Rezension 1 („Bewerbung beim Algorithmus“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Zeigt anhand von Praxisbeispielen, wie verdeckte Fehler in Trainingsdaten zu Diskriminierung führen.' },
                  { key: 'b', label: 'b', text: 'Kritisiert den Einsatz digitaler Lernplattformen als generelle Gefahr für die geistige Entwicklung.' },
                  { key: 'c', label: 'c', text: 'Beschreibt, warum der Ausbau erneuerbarer Energien häufiger an Genehmigungsverfahren als an der Technik scheitert.' },
                  { key: 'd', label: 'd', text: 'Plädiert für international verbindliche Grenzen bei genetischen Eingriffen in menschliche Embryonen.' },
                  { key: 'e', label: 'e', text: 'Erklärt allgemeinverständlich, wie Stromnetze schwankende Wind- und Sonnenenergie ausgleichen können.' },
                  { key: 'f', label: 'f', text: 'Verlangt die sofortige Abschaffung aller schriftlichen Prüfungen an europäischen Hochschulen.' },
                  { key: 'g', label: 'g', text: 'Untersucht, wie Hochschulen Prüfungsformate angesichts generativer Sprachmodelle neu gestalten.' },
                  { key: 'h', label: 'h', text: 'Hinterfragt, ob automatisierte Bewertungssysteme in der Personalauswahl tatsächlich objektiver urteilen als Menschen.' },
                ],
                answer: 'h',
                trapTag: {
                  de: 'Themennähe-Falle (a vs. h)',
                  en: 'Close-topic trap (a vs. h)',
                  ne: 'उस्तै विषयको जाल (a बनाम h)',
                },
                evidence: 'Stattdessen geht sie der unbequemen Frage nach, ob automatisierte Bewertungssysteme in Personalabteilungen wirklich objektiver urteilen als menschliche Entscheider.',
                explain: {
                  en: 'Both a and h deal with biased algorithms, so wait for the exact scope: Review 1 specifically investigates HR recruitment scoring and whether automated hiring systems judge more objectively than human decision-makers (h).',
                  ne: 'a र h दुवै अल्गोरिदमको पक्षपातबारे भए पनि पहिलो समीक्षाले खासगरी कर्मचारी छनोट प्रणाली मान्छेभन्दा निष्पक्ष हुन्छ कि हुँदैन भन्ने प्रश्नमा ध्यान दिन्छ (h)।',
                },
              },
            ],
          },

          // Rezension 2 · Genehmigungsverfahren Energiewende (Item 2 -> c)
          {
            label: 'Rezension 2 · Sachbuch „Windkraft im Aktenordner“',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Als Nächstes liegt das Sachbuch „Windkraft im Aktenordner“ auf Ihrem Tisch. Ein technisches Handbuch über moderne Turbinen?',
                marks: [
                  ['Ein technisches Handbuch über moderne Turbinen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Fabian Roth',
                gender: 'male',
                de: 'Keineswegs. Die Wirtschaftsjournalistin Clara Wendt widmet der Ingenieurkunst gerade einmal das kurze Eingangskapitel – und zwar um zu zeigen, dass leistungsfähige Anlagen längst serienreif bereitstehen. Im Kern zeichnet ihr Buch akribisch nach, warum Wind- und Solarparks hierzulande oft sechs bis acht Jahre auf grünes Licht warten: fehlendes Personal in den Bauämtern, widersprüchliche Artenschutzgutachten und endlose gerichtliche Einsprüche bremsen die Energiewende weit stärker aus als technische Engpässe.',
                marks: [
                  ['Keineswegs', 'clue'],
                  ['warum Wind- und Solarparks hierzulande oft sechs bis acht Jahre auf grünes Licht warten', 'clue'],
                  ['bremsen die Energiewende weit stärker aus als technische Engpässe', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'match',
                prompt: 'Welche Aussage (a–h) passt am besten zu Rezension 2 („Windkraft im Aktenordner“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Zeigt anhand von Praxisbeispielen, wie verdeckte Fehler in Trainingsdaten zu Diskriminierung führen.' },
                  { key: 'b', label: 'b', text: 'Kritisiert den Einsatz digitaler Lernplattformen als generelle Gefahr für die geistige Entwicklung.' },
                  { key: 'c', label: 'c', text: 'Beschreibt, warum der Ausbau erneuerbarer Energien häufiger an Genehmigungsverfahren als an der Technik scheitert.' },
                  { key: 'd', label: 'd', text: 'Plädiert für international verbindliche Grenzen bei genetischen Eingriffen in menschliche Embryonen.' },
                  { key: 'e', label: 'e', text: 'Erklärt allgemeinverständlich, wie Stromnetze schwankende Wind- und Sonnenenergie ausgleichen können.' },
                  { key: 'f', label: 'f', text: 'Verlangt die sofortige Abschaffung aller schriftlichen Prüfungen an europäischen Hochschulen.' },
                  { key: 'g', label: 'g', text: 'Untersucht, wie Hochschulen Prüfungsformate angesichts generativer Sprachmodelle neu gestalten.' },
                  { key: 'h', label: 'h', text: 'Hinterfragt, ob automatisierte Bewertungssysteme in der Personalauswahl tatsächlich objektiver urteilen als Menschen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Energiethema-Verwechslung (c vs. e)',
                  en: 'Shared-domain mix-up trap (c vs. e)',
                  ne: 'ऊर्जा विषय मिसिने जाल (c बनाम e)',
                },
                evidence: 'fehlendes Personal in den Bauämtern, widersprüchliche Artenschutzgutachten und endlose gerichtliche Einsprüche bremsen die Energiewende weit stärker aus als technische Engpässe.',
                explain: {
                  en: 'Do not jump to e just because wind and solar appear. The book treats engineering as already solved and traces how permitting backlogs, understaffed offices, and court challenges stall expansion (c).',
                  ne: 'हावा र सौर्य ऊर्जा सुन्नेबित्तिकै e मा नहाम्फाल्नुहोस्; यो किताबले प्रविधि तयार भइसके पनि स्वीकृति प्रक्रिया, कर्मचारी अभाव र अदालतका मुद्दाले काम रोकेको देखाउँछ (c)।',
                },
              },
            ],
          },

          // Rezension 3 · Bioethik & Keimbahn (Item 3 -> d)
          {
            label: 'Rezension 3 · Podcast „Die programmierte Zelle“',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'In die Medizin führt uns der dritte Beitrag, der Podcast „Die programmierte Zelle“. Welche Position vertritt das Format zur Genschere?',
                marks: [
                  ['Welche Position vertritt das Format zur Genschere', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Fabian Roth',
                gender: 'male',
                de: 'Bemerkenswert ausgewogen beginnt die Reihe mit Erfolgsgeschichten schwer kranker Erwachsener, deren Blutkrankheit mithilfe gezielter Gentherapien geheilt werden konnte. Doch in den späteren Folgen schlägt der Ton spürbar ernster an. Die beteiligten Bioethikerinnen und Juristen argumentieren eindringlich dafür, vererbbare Veränderungen an menschlichen Embryonen weltweit durch verbindliche Verträge zu begrenzen, statt die Entscheidung einzelnen Kliniken oder nationalen Alleingängen zu überlassen.',
                marks: [
                  ['Erfolgsgeschichten schwer kranker Erwachsener', 'trap'],
                  ['schlägt der Ton spürbar ernster an', 'clue'],
                  ['vererbbare Veränderungen an menschlichen Embryonen weltweit durch verbindliche Verträge zu begrenzen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'match',
                prompt: 'Welche Aussage (a–h) passt am besten zu Rezension 3 („Die programmierte Zelle“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Zeigt anhand von Praxisbeispielen, wie verdeckte Fehler in Trainingsdaten zu Diskriminierung führen.' },
                  { key: 'b', label: 'b', text: 'Kritisiert den Einsatz digitaler Lernplattformen als generelle Gefahr für die geistige Entwicklung.' },
                  { key: 'c', label: 'c', text: 'Beschreibt, warum der Ausbau erneuerbarer Energien häufiger an Genehmigungsverfahren als an der Technik scheitert.' },
                  { key: 'd', label: 'd', text: 'Plädiert für international verbindliche Grenzen bei genetischen Eingriffen in menschliche Embryonen.' },
                  { key: 'e', label: 'e', text: 'Erklärt allgemeinverständlich, wie Stromnetze schwankende Wind- und Sonnenenergie ausgleichen können.' },
                  { key: 'f', label: 'f', text: 'Verlangt die sofortige Abschaffung aller schriftlichen Prüfungen an europäischen Hochschulen.' },
                  { key: 'g', label: 'g', text: 'Untersucht, wie Hochschulen Prüfungsformate angesichts generativer Sprachmodelle neu gestalten.' },
                  { key: 'h', label: 'h', text: 'Hinterfragt, ob automatisierte Bewertungssysteme in der Personalauswahl tatsächlich objektiver urteilen als Menschen.' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Tonwechsel-Signal („Doch …“)',
                  en: 'Tone-shift pivot (“Doch …”)',
                  ne: 'सन्दर्भ मोडिने संकेत (“Doch …”)',
                },
                evidence: 'Die beteiligten Bioethikerinnen und Juristen argumentieren eindringlich dafür, vererbbare Veränderungen an menschlichen Embryonen weltweit durch verbindliche Verträge zu begrenzen',
                explain: {
                  en: 'After an upbeat start on adult gene therapies, the pivot “Doch in den späteren Folgen” delivers the core plea: binding worldwide treaties limiting inheritable genetic edits in human embryos (d).',
                  ne: 'सुरुमा वयस्क बिरामीको सफल उपचारको कुरा आए पनि “Doch” पछि मुख्य निष्कर्ष आउँछ — मानव भ्रूणमा वंशानुगत जीन परिवर्तन रोक्न अन्तर्राष्ट्रिय बाध्यकारी सीमा चाहिन्छ (d)।',
                },
              },
            ],
          },

          // Rezension 4 · Hochschulprüfungen nach generativer KI (Item 4 -> g)
          {
            label: 'Rezension 4 · Sachbuch „Studieren nach dem Chatbot“',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Kommen wir zur Zukunft der Hochschulen. Das Buch „Studieren nach dem Chatbot“ sorgt in den Fakultäten gerade für lebhafte Diskussionen.',
                marks: [
                  ['Studieren nach dem Chatbot', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Fabian Roth',
                gender: 'male',
                de: 'Zurecht, denn der Sammelband verzichtet wohltuend auf schrille Untergangsszenarien über angeblich verblödende Lernplattformen. Zwar zitieren die Herausgeber eingangs radikale Stimmen, die alle schriftlichen Prüfungen sofort abschaffen wollen, halten einen solchen Kahlschlag aber ausdrücklich für falsch. Viel spannender ist der Hauptteil: Dort dokumentieren Lehrende aus zwölf Fächern, wie sie Leistungsnachweise gezielt umbauen – etwa durch dokumentierte Quellenprotokolle, Laborprojekte und kurze mündliche Verteidigungen im Anschluss an Hausarbeiten.',
                marks: [
                  ['schrille Untergangsszenarien über angeblich verblödende Lernplattformen', 'trap'],
                  ['die alle schriftlichen Prüfungen sofort abschaffen wollen, halten einen solchen Kahlschlag aber ausdrücklich für falsch', 'trap'],
                  ['wie sie Leistungsnachweise gezielt umbauen – etwa durch dokumentierte Quellenprotokolle, Laborprojekte und kurze mündliche Verteidigungen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'match',
                prompt: 'Welche Aussage (a–h) passt am besten zu Rezension 4 („Studieren nach dem Chatbot“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Zeigt anhand von Praxisbeispielen, wie verdeckte Fehler in Trainingsdaten zu Diskriminierung führen.' },
                  { key: 'b', label: 'b', text: 'Kritisiert den Einsatz digitaler Lernplattformen als generelle Gefahr für die geistige Entwicklung.' },
                  { key: 'c', label: 'c', text: 'Beschreibt, warum der Ausbau erneuerbarer Energien häufiger an Genehmigungsverfahren als an der Technik scheitert.' },
                  { key: 'd', label: 'd', text: 'Plädiert für international verbindliche Grenzen bei genetischen Eingriffen in menschliche Embryonen.' },
                  { key: 'e', label: 'e', text: 'Erklärt allgemeinverständlich, wie Stromnetze schwankende Wind- und Sonnenenergie ausgleichen können.' },
                  { key: 'f', label: 'f', text: 'Verlangt die sofortige Abschaffung aller schriftlichen Prüfungen an europäischen Hochschulen.' },
                  { key: 'g', label: 'g', text: 'Untersucht, wie Hochschulen Prüfungsformate angesichts generativer Sprachmodelle neu gestalten.' },
                  { key: 'h', label: 'h', text: 'Hinterfragt, ob automatisierte Bewertungssysteme in der Personalauswahl tatsächlich objektiver urteilen als Menschen.' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Doppel-Köder-Falle (b & f abgelehnt)',
                  en: 'Double-decoy rejection trap (b & f rejected)',
                  ne: 'दोहोरो जाल अस्वीकार (b र f दुवै खारेज)',
                },
                evidence: 'Dort dokumentieren Lehrende aus zwölf Fächern, wie sie Leistungsnachweise gezielt umbauen – etwa durch dokumentierte Quellenprotokolle, Laborprojekte und kurze mündliche Verteidigungen',
                explain: {
                  en: 'Both unused traps (b and f) are planted and explicitly rejected: the book avoids doom-mongering about digital platforms (b) and rejects abolishing all written exams (f). Its real focus is redesigning assessment formats across twelve disciplines (g).',
                  ne: 'यहाँ दुवै गलत विकल्प (b र f) को प्रसंग आएर सिधै खण्डन गरिन्छ; किताबको असली केन्द्र त १२ विषयका शिक्षकहरूले परीक्षा ढाँचा कसरी नयाँ बनाउँदै छन् भन्नेमा छ (g)।',
                },
              },
            ],
          },

          // Rezension 5 · Verzerrte Trainingsdaten (Item 5 -> a)
          {
            label: 'Rezension 5 · Sachbuch „Verzerrte Spiegel“',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zurück zur künstlichen Intelligenz: Was leistet der Band „Verzerrte Spiegel“ von der Informatikerin Miriam Kovacs?',
                marks: [
                  ['Verzerrte Spiegel', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Fabian Roth',
                gender: 'male',
                de: 'Kovacs verzichtet auf abstrakte Philosophie über denkende Maschinen und geht stattdessen direkt in die Werkstätten der Softwareentwicklung. Anhand realer Fälle aus der Hautkrebsdiagnostik, der Kreditvergabe und der Spracherkennung führt sie verblüffend klar vor, wie unvollständige oder historisch schiefe Datensätze dazu führen, dass bestimmte Bevölkerungsgruppen systematisch benachteiligt werden – oft ohne dass die Programmierenden es zunächst überhaupt bemerken.',
                marks: [
                  ['verzichtet auf abstrakte Philosophie über denkende Maschinen', 'trap'],
                  ['Anhand realer Fälle aus der Hautkrebsdiagnostik, der Kreditvergabe und der Spracherkennung', 'clue'],
                  ['wie unvollständige oder historisch schiefe Datensätze dazu führen, dass bestimmte Bevölkerungsgruppen systematisch benachteiligt werden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'match',
                prompt: 'Welche Aussage (a–h) passt am besten zu Rezension 5 („Verzerrte Spiegel“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Zeigt anhand von Praxisbeispielen, wie verdeckte Fehler in Trainingsdaten zu Diskriminierung führen.' },
                  { key: 'b', label: 'b', text: 'Kritisiert den Einsatz digitaler Lernplattformen als generelle Gefahr für die geistige Entwicklung.' },
                  { key: 'c', label: 'c', text: 'Beschreibt, warum der Ausbau erneuerbarer Energien häufiger an Genehmigungsverfahren als an der Technik scheitert.' },
                  { key: 'd', label: 'd', text: 'Plädiert für international verbindliche Grenzen bei genetischen Eingriffen in menschliche Embryonen.' },
                  { key: 'e', label: 'e', text: 'Erklärt allgemeinverständlich, wie Stromnetze schwankende Wind- und Sonnenenergie ausgleichen können.' },
                  { key: 'f', label: 'f', text: 'Verlangt die sofortige Abschaffung aller schriftlichen Prüfungen an europäischen Hochschulen.' },
                  { key: 'g', label: 'g', text: 'Untersucht, wie Hochschulen Prüfungsformate angesichts generativer Sprachmodelle neu gestalten.' },
                  { key: 'h', label: 'h', text: 'Hinterfragt, ob automatisierte Bewertungssysteme in der Personalauswahl tatsächlich objektiver urteilen als Menschen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Paraphrase-Erkennung (Datensätze → Diskriminierung)',
                  en: 'Paraphrase match (skewed datasets → discrimination)',
                  ne: 'फरक शब्दमा उही अर्थ (डाटासेट → विभेद)',
                },
                evidence: 'Anhand realer Fälle aus der Hautkrebsdiagnostik, der Kreditvergabe und der Spracherkennung führt sie verblüffend klar vor, wie unvollständige oder historisch schiefe Datensätze dazu führen, dass bestimmte Bevölkerungsgruppen systematisch benachteiligt werden',
                explain: {
                  en: '“Reale Fälle” matches “Praxisbeispielen”, “unvollständige oder historisch schiefe Datensätze” matches “verdeckte Fehler in Trainingsdaten”, and “systematisch benachteiligt” matches “Diskriminierung” (a).',
                  ne: '“reale Fälle” ले व्यावहारिक उदाहरण, “schiefe Datensätze” ले ट्रेनिङ डाटाको त्रुटि र “systematisch benachteiligt” ले विभेद जनाउँछ (a)।',
                },
              },
            ],
          },

          // Rezension 6 · Stromnetze & schwankende Erzeugung (Item 6 -> e)
          {
            label: 'Rezension 6 · Podcast „Wenn die Flaute kommt“',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und zum Schluss noch ein Blick auf den neuen Wissenschaftspodcast „Wenn die Flaute kommt“. Wen spricht diese Sendung an?',
                marks: [
                  ['Wenn die Flaute kommt', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Fabian Roth',
                gender: 'male',
                de: 'Vor allem Neugierige ohne Elektrotechnikstudium! Der Titel klingt zwar nach düsterer Blackout-Debatte, doch die beiden Physiker nehmen sich wohltuend nüchtern und anschaulich der Frage an, wie unsere Stromversorgung stabil bleibt, wenn wochenlang kaum Wind weht oder die Sonne fehlt. Mit klugen Alltagsvergleichen machen sie begreiflich, wie Großbatterien, Pumpspeicher, europäische Verbundkabel und flexible Industrieabnehmer das ständige Auf und Ab im Netz ausbalancieren.',
                marks: [
                  ['Vor allem Neugierige ohne Elektrotechnikstudium', 'clue'],
                  ['klingt zwar nach düsterer Blackout-Debatte', 'trap'],
                  ['Mit klugen Alltagsvergleichen machen sie begreiflich, wie Großbatterien, Pumpspeicher, europäische Verbundkabel und flexible Industrieabnehmer das ständige Auf und Ab im Netz ausbalancieren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Welche Aussage (a–h) passt am besten zu Rezension 6 („Wenn die Flaute kommt“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Zeigt anhand von Praxisbeispielen, wie verdeckte Fehler in Trainingsdaten zu Diskriminierung führen.' },
                  { key: 'b', label: 'b', text: 'Kritisiert den Einsatz digitaler Lernplattformen als generelle Gefahr für die geistige Entwicklung.' },
                  { key: 'c', label: 'c', text: 'Beschreibt, warum der Ausbau erneuerbarer Energien häufiger an Genehmigungsverfahren als an der Technik scheitert.' },
                  { key: 'd', label: 'd', text: 'Plädiert für international verbindliche Grenzen bei genetischen Eingriffen in menschliche Embryonen.' },
                  { key: 'e', label: 'e', text: 'Erklärt allgemeinverständlich, wie Stromnetze schwankende Wind- und Sonnenenergie ausgleichen können.' },
                  { key: 'f', label: 'f', text: 'Verlangt die sofortige Abschaffung aller schriftlichen Prüfungen an europäischen Hochschulen.' },
                  { key: 'g', label: 'g', text: 'Untersucht, wie Hochschulen Prüfungsformate angesichts generativer Sprachmodelle neu gestalten.' },
                  { key: 'h', label: 'h', text: 'Hinterfragt, ob automatisierte Bewertungssysteme in der Personalauswahl tatsächlich objektiver urteilen als Menschen.' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Titel-Korrektur-Falle',
                  en: 'Title-expectation flip trap',
                  ne: 'शीर्षकको गलत अनुमान उल्टिने जाल',
                },
                evidence: 'Vor allem Neugierige ohne Elektrotechnikstudium! … Mit klugen Alltagsvergleichen machen sie begreiflich, wie Großbatterien, Pumpspeicher, europäische Verbundkabel und flexible Industrieabnehmer das ständige Auf und Ab im Netz ausbalancieren.',
                explain: {
                  en: '“Ohne Elektrotechnikstudium” and “Alltagsvergleichen” directly match “allgemeinverständlich”, while balancing wind/sun fluctuations via batteries and grid interconnectors matches e.',
                  ne: 'इलेक्ट्रिकल इन्जिनियरिङ नपढेका सामान्य श्रोतालाई दैनिक उदाहरणमार्फत हावा र घामको उतारचढाव ग्रिडले कसरी सन्तुलन गर्छ भनेर बुझाउँछ (e)।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Experteninterview (2× · 14 Turns · Items 7–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Experteninterview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Radiointerview mit der Medizinethikerin Prof. Dr. Katrin Lindholm über künstliche Intelligenz in der Diagnostik, Gentherapien und ärztliche Verantwortung. Sie hören das Gespräch ZWEIMAL. Entscheiden Sie für jede Aussage (7–15): a = stimmt, b = stimmt nicht, c = dazu wird nichts gesagt. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Prof. Dr. Katrin Lindholm forscht in Heidelberg zu ethischen Fragen moderner Medizintechnik.',
          options: [
            { key: 'a', label: 'a', text: 'stimmt' },
            { key: 'b', label: 'b', text: 'stimmt nicht' },
            { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Experteninterview · Prof. Dr. Katrin Lindholm (Institut für Bioethik, Heidelberg)',
            turns: [
              {
                speaker: 'Moderator (Sven Hartmann)',
                gender: 'male',
                de: 'Guten Abend und herzlich willkommen zu unserem Wissenschaftsgespräch. Zu Gast ist heute Prof. Dr. Katrin Lindholm vom Institut für Bioethik und Gesundheitsrecht in Heidelberg. Frau Professor Lindholm, immer mehr Kliniken testen KI-Programme, die Röntgenbilder auswerten oder seltene Krankheiten erkennen sollen. Stimmt eigentlich das verbreitete Bild, dass vor allem ältere Ärztinnen und Ärzte dieser Technik ablehnend gegenüberstehen?',
                marks: [
                  ['Institut für Bioethik und Gesundheitsrecht in Heidelberg', 'clue'],
                  ['dass vor allem ältere Ärztinnen und Ärzte dieser Technik ablehnend gegenüberstehen', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Katrin Lindholm',
                gender: 'female',
                de: 'Dieses Klischee begegnet mir in fast jeder Podiumsdiskussion, aber unsere Befragung an vierzehn deutschen Krankenhäusern zeichnet ein ganz anderes Bild. Das Lebensalter spielte bei der Akzeptanz kaum eine messbare Rolle. Ausschlaggebend war vielmehr, ob ein Programm nachvollziehbar anzeigt, welche Bildmerkmale zu einem Verdacht geführt haben. Intransparente Blackbox-Systeme riefen bei jungen Assistenzärzten genauso viel Misstrauen hervor wie bei erfahrenen Chefärztinnen.',
                marks: [
                  ['zeichnet ein ganz anderes Bild', 'clue'],
                  ['Das Lebensalter spielte bei der Akzeptanz kaum eine messbare Rolle', 'answer'],
                  ['bei jungen Assistenzärzten genauso viel Misstrauen hervor wie bei erfahrenen Chefärztinnen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Sven Hartmann)',
                gender: 'male',
                de: 'Misstrauen ist die eine Seite – doch Sie warnen in Ihren Publikationen oft vor dem genauen Gegenteil, der sogenannten Automatisierungsverzerrung. Wie äußert sich die im Klinikalltag?',
                marks: [
                  ['Automatisierungsverzerrung', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Katrin Lindholm',
                gender: 'female',
                de: 'In einer unserer Beobachtungsstudien in Heidelberg haben wir genau dieses Phänomen untersucht. Gerade gegen Ende langer Nachtschichten neigten selbst routinierte Fachkräfte dazu, eine nachweislich falsche KI-Empfehlung ungeprüft zu übernehmen – selbst bei Krankheitsbildern, die sie ohne Software zuvor fehlerfrei eingeordnet hatten. Je höher der Zeitdruck, desto stärker verlässt sich das menschliche Gehirn bequem auf den blinkenden Vorschlag am Bildschirm.',
                marks: [
                  ['neigten selbst routinierte Fachkräfte dazu, eine nachweislich falsche KI-Empfehlung ungeprüft zu übernehmen – selbst bei Krankheitsbildern, die sie ohne Software zuvor fehlerfrei eingeordnet hatten', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Sven Hartmann)',
                gender: 'male',
                de: 'Das klingt nach erheblichem Schulungsbedarf für das Personal. Wer finanziert eigentlich diesen ganzen digitalen Umbau – springen da am Ende die gesetzlichen Krankenkassen für die Softwareentwicklung ein?',
                marks: [
                  ['springen da am Ende die gesetzlichen Krankenkassen für die Softwareentwicklung ein', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Katrin Lindholm',
                gender: 'female',
                de: 'Für die Krankenhäuser selbst fallen tatsächlich hohe laufende Ausgaben für IT-Sicherheitsprüfungen und regelmäßige Fortbildungen an, die oft unterschätzt werden. Inwieweit jedoch die gesetzlichen Krankenkassen die ursprünglichen Entwicklungskosten zertifizierter Algorithmen tragen oder wie die Hersteller das abrechnen, war nicht Gegenstand unserer ethischen Untersuchung – dazu liegen mir schlicht keine belastbaren Zahlen vor.',
                marks: [
                  ['hohe laufende Ausgaben für IT-Sicherheitsprüfungen und regelmäßige Fortbildungen', 'trap'],
                  ['war nicht Gegenstand unserer ethischen Untersuchung – dazu liegen mir schlicht keine belastbaren Zahlen vor', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Sven Hartmann)',
                gender: 'male',
                de: 'Ein zweites großes Feld Ihrer Arbeit ist die Bioethik rund um neue Gentherapien. Wo ziehen Sie persönlich die Grenze zwischen heilendem Fortschritt und unzulässigem Eingriff?',
                marks: [
                  ['neue Gentherapien', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Katrin Lindholm',
                gender: 'female',
                de: 'Hier muss man präzise unterscheiden. Wenn bei einem schwer kranken erwachsenen Patienten gezielt Körperzellen korrigiert werden, um eine lebensbedrohliche erbliche Blutkrankheit zu lindern, halte ich das unter strengen Sicherheitsauflagen, transparenter Aufklärung und langfristiger Nachbeobachtung für ethisch gut vertretbar. Ganz anders bewerte ich dagegen Eingriffe in die menschliche Keimbahn, also in Ei-, Samen- oder frühe Embryonalzellen.',
                marks: [
                  ['bei einem schwer kranken erwachsenen Patienten gezielt Körperzellen korrigiert werden', 'answer'],
                  ['unter strengen Sicherheitsauflagen, transparenter Aufklärung und langfristiger Nachbeobachtung für ethisch gut vertretbar', 'answer'],
                  ['Eingriffe in die menschliche Keimbahn', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Sven Hartmann)',
                gender: 'male',
                de: 'Manche Befürworter wenden ein, künftige Korrekturverfahren könnten unerwünschte Nebeneffekte in der Keimbahn eines Tages wieder beheben. Beruhigt Sie dieses Argument?',
                marks: [
                  ['unerwünschte Nebeneffekte in der Keimbahn eines Tages wieder beheben', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Katrin Lindholm',
                gender: 'female',
                de: 'Überhaupt nicht. Veränderungen an der Keimbahn werden an sämtliche folgenden Generationen weitervererbt; treten erst Jahre später unvorhergesehene Schäden auf, lassen sich solche Eingriffe keineswegs einfach rückgängig machen. Hinzu kommt die gesellschaftliche Frage: Wer entscheidet eigentlich, wo Therapie aufhört und genetische Optimierung beginnt? Solche Grundsatzfragen gehören in breite öffentliche Debatten – der Deutsche Ethikrat etwa schlägt dafür wiederholt ausgeloste Bürgerräte vor, um mehr Stimmen aus der Gesellschaft einzubeziehen.',
                marks: [
                  ['lassen sich solche Eingriffe keineswegs einfach rückgängig machen', 'answer'],
                  ['der Deutsche Ethikrat etwa schlägt dafür wiederholt ausgeloste Bürgerräte vor', 'trap'],
                ],
              },
              {
                speaker: 'Moderator (Sven Hartmann)',
                gender: 'male',
                de: 'Auch bei der knappen Vergabe von Spenderorganen spielen rechnerische Modelle seit Langem eine große Rolle. Machen Algorithmen diese tragischen Entscheidungen zumindest gerechter?',
                marks: [
                  ['Vergabe von Spenderorganen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Katrin Lindholm',
                gender: 'female',
                de: 'Klare medizinische Punktesysteme sind unverzichtbar, weil sie Willkür verhindern und Dringlichkeit wie Erfolgsaussicht nachvollziehbar abbilden. Dennoch lässt sich Gerechtigkeit nie allein in eine Formel pressen. Aus meiner Sicht müssen rein rechnerische Ranglisten bei der Organvergabe stets von interdisziplinären Gremien aus Medizin, Pflege, Recht und Ethik überprüft und in Härtefällen kritisch begleitet werden.',
                marks: [
                  ['müssen rein rechnerische Ranglisten bei der Organvergabe stets von interdisziplinären Gremien aus Medizin, Pflege, Recht und Ethik überprüft', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Sven Hartmann)',
                gender: 'male',
                de: 'Ein letzter Punkt betrifft den Alltag der Patientinnen und Patienten: Viele Praxen verschicken heute verständliche digitale Zusammenfassungen vor Operationen. Macht das das klassische Aufklärungsgespräch bald überflüssig?',
                marks: [
                  ['das klassische Aufklärungsgespräch bald überflüssig', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Katrin Lindholm',
                gender: 'female',
                de: 'Digitale Übersichten in einfacher Sprache sind ein wunderbares Hilfsmittel, damit Menschen sich in Ruhe zu Hause Fragen notieren können. Sie dürfen das persönliche Gespräch zwischen Ärztin und Patient jedoch keineswegs ersetzen, denn nur im direkten Gegenüber lassen sich Ängste, persönliche Wertvorstellungen und verbleibende Unsicherheiten verantwortungsvoll klären. Genau diesem Zusammenspiel von Mensch und Technik widmen wir übrigens ab kommendem Herbst eine neue europäische Verbundstudie zum Einsatz von Assistenzrobotern in der Pflege.',
                marks: [
                  ['ein wunderbares Hilfsmittel', 'trap'],
                  ['dürfen das persönliche Gespräch zwischen Ärztin und Patient jedoch keineswegs ersetzen', 'answer'],
                  ['eine neue europäische Verbundstudie zum Einsatz von Assistenzrobotern in der Pflege', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'mc3',
                prompt: 'Laut Prof. Lindholm lehnen ältere Ärztinnen und Ärzte KI-Diagnoseprogramme deutlich häufiger ab als jüngere Fachkräfte.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Klischee-Widerlegung',
                  en: 'Stereotype-refutation trap',
                  ne: 'प्रचलित धारणा खण्डन हुने जाल',
                },
                evidence: 'Das Lebensalter spielte bei der Akzeptanz kaum eine messbare Rolle. … Intransparente Blackbox-Systeme riefen bei jungen Assistenzärzten genauso viel Misstrauen hervor wie bei erfahrenen Chefärztinnen.',
                explain: {
                  en: 'The host raises the age stereotype, and Prof. Lindholm directly contradicts it: age made almost no measurable difference, and young doctors distrusted opaque systems just as much as senior doctors.',
                  ne: 'प्रस्तोताले उमेरको धारणा सोधे पनि Prof. Lindholm ले सिधै खण्डन गर्दै उमेरको खासै असर नदेखिएको र युवा तथा अनुभवी दुवै डाक्टरले अस्पष्ट प्रणालीमा उस्तै शङ्का गरेको बताउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'In der Heidelberger Beobachtungsstudie übernahmen manche Fachkräfte fehlerhafte KI-Vorschläge, obwohl sie die richtige Einschätzung eigentlich beherrschten.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Paraphrasen-Bestätigung',
                  en: 'Direct paraphrase match',
                  ne: 'उस्तै अर्थको फरक शब्द मिलान',
                },
                evidence: 'neigten selbst routinierte Fachkräfte dazu, eine nachweislich falsche KI-Empfehlung ungeprüft zu übernehmen – selbst bei Krankheitsbildern, die sie ohne Software zuvor fehlerfrei eingeordnet hatten.',
                explain: {
                  en: 'Exact match: under shift fatigue and time pressure, experienced doctors accepted demonstrably wrong AI recommendations even on conditions they had previously diagnosed without error on their own.',
                  ne: 'ठ्याक्कै मिल्छ: लामो शिफ्टको थकाइ र समयको चापमा अनुभवी डाक्टरले पनि आफैँले सही पत्ता लगाउने रोगमा समेत गलत AI सुझाव नजाँची स्विकारे।',
                },
              },
              {
                num: 9,
                format: 'mc3',
                prompt: 'Die gesetzlichen Krankenkassen übernehmen in Deutschland bereits sämtliche Entwicklungskosten zertifizierter Diagnose-Algorithmen.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-untersucht-Falle',
                  en: 'Out-of-scope / not-stated trap',
                  ne: 'अध्ययनबाहिरको (नभनिएको) जाल',
                },
                evidence: 'Inwieweit jedoch die gesetzlichen Krankenkassen die ursprünglichen Entwicklungskosten zertifizierter Algorithmen tragen …, war nicht Gegenstand unserer ethischen Untersuchung – dazu liegen mir schlicht keine belastbaren Zahlen vor.',
                explain: {
                  en: 'She mentions hospitals’ own IT and training expenses as a decoy, then explicitly states insurer reimbursement of development costs was outside her study and she has no reliable figures on it.',
                  ne: 'अस्पतालको तालिम र IT खर्चको कुरा आए पनि बिमा संस्थाले विकास खर्च व्यहोर्छ कि व्यहोर्दैन भन्ने कुरा आफ्नो अध्ययनमा नपरेको उनले स्पष्ट भन्छिन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Prof. Lindholm hält gezielte Gentherapien an Körperzellen schwer kranker Erwachsener unter strengen Auflagen für ethisch vertretbar.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Differenzierungs-Check (Körperzelle vs. Keimbahn)',
                  en: 'Distinction check (somatic vs. germline)',
                  ne: 'शरीरको कोष बनाम वंशानुगत कोषको फरक',
                },
                evidence: 'Wenn bei einem schwer kranken erwachsenen Patienten gezielt Körperzellen korrigiert werden, um eine lebensbedrohliche erbliche Blutkrankheit zu lindern, halte ich das unter strengen Sicherheitsauflagen, transparenter Aufklärung und langfristiger Nachbeobachtung für ethisch gut vertretbar.',
                explain: {
                  en: 'Exact match: she separates adult somatic cell therapy (ethically defensible under strict safety, consent, and monitoring rules) from inheritable germline edits.',
                  ne: 'सही उत्तर: उनले कडा सुरक्षा, स्पष्ट जानकारी र दीर्घकालीन निगरानीमा गम्भीर बिरामी वयस्कको शारीरिक कोषमा गरिने जीन उपचार नैतिक रूपमा मान्य हुने बताउँछिन्।',
                },
              },
              {
                num: 11,
                format: 'mc3',
                prompt: 'Ihrer Einschätzung nach können unerwünschte Folgen von Eingriffen in die menschliche Keimbahn später wieder rückgängig gemacht werden.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Moderator-Einwand-Falle',
                  en: 'Interviewer-prompt vs. expert-reply trap',
                  ne: 'प्रस्तोताको तर्क र विज्ञको खण्डनको जाल',
                },
                evidence: 'Überhaupt nicht. Veränderungen an der Keimbahn werden an sämtliche folgenden Generationen weitervererbt; treten erst Jahre später unvorhergesehene Schäden auf, lassen sich solche Eingriffe keineswegs einfach rückgängig machen.',
                explain: {
                  en: 'Only the host cites proponents claiming errors could be fixed later. Prof. Lindholm rejects this outright (“Überhaupt nicht … keineswegs einfach rückgängig machen”).',
                  ne: 'पछि सुधार्न सकिन्छ भन्ने कुरा त प्रस्तोताले मात्र उठाएका हुन्; Prof. Lindholm ले “Überhaupt nicht” भन्दै त्यस्ता परिवर्तन कहिल्यै सजिलै उल्ट्याउन नसकिने स्पष्ट पार्छिन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Der Deutsche Ethikrat bereitet für das kommende Frühjahr eine rechtlich bindende Volksabstimmung über Gentherapien vor.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Stichwort-Erweiterungs-Falle (Ethikrat)',
                  en: 'Keyword-inflation trap (“Ethikrat”)',
                  ne: 'संस्थाको नामबाट नभएको कुरा थप्ने जाल',
                },
                evidence: 'der Deutsche Ethikrat etwa schlägt dafür wiederholt ausgeloste Bürgerräte vor, um mehr Stimmen aus der Gesellschaft einzubeziehen.',
                explain: {
                  en: 'She mentions the German Ethics Council recommending randomly drawn citizens’ assemblies (“Bürgerräte”), but says nothing at all about a binding referendum next spring — neither confirming nor denying one.',
                  ne: 'जर्मन इथिक्स काउन्सिलले नागरिक परिषद् (Bürgerräte) को सुझाव दिएको मात्र भनिएको छ; आउँदो वसन्तमा बाध्यकारी जनमतसङ्ग्रह गर्ने वा नगर्नेबारे केही भनिएको छैन।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Bei der Vergabe von Spenderorganen sollten mathematische Punktesysteme laut Prof. Lindholm immer durch gemischte Fachgremien kontrolliert werden.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Synonym-Kette (interdisziplinär → gemischt)',
                  en: 'Synonym chain (“interdisziplinär” → “gemischt”)',
                  ne: 'पर्यायवाची शब्द मिलान',
                },
                evidence: 'Aus meiner Sicht müssen rein rechnerische Ranglisten bei der Organvergabe stets von interdisziplinären Gremien aus Medizin, Pflege, Recht und Ethik überprüft und in Härtefällen kritisch begleitet werden.',
                explain: {
                  en: 'Exact match: “gemischte Fachgremien” paraphrases “interdisziplinären Gremien aus Medizin, Pflege, Recht und Ethik”, and “stets überprüft” matches “immer kontrolliert”.',
                  ne: 'ठ्याक्कै मिल्छ: चिकित्सा, नर्सिङ, कानुन र नैतिकताका संयुक्त समितिले सधैँ गणितीय सूची जाँच्नुपर्छ भन्ने कुरा स्पष्ट भनिएको छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Prof. Lindholm meint, verständliche digitale Unterlagen könnten das persönliche Aufklärungsgespräch vor einer Operation vollständig ersetzen.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vor-Einschränkung-Falle',
                  en: 'Praise-before-refusal trap',
                  ne: 'प्रशंसापछि खण्डन आउने जाल',
                },
                evidence: 'Sie dürfen das persönliche Gespräch zwischen Ärztin und Patient jedoch keineswegs ersetzen, denn nur im direkten Gegenüber lassen sich Ängste, persönliche Wertvorstellungen und verbleibende Unsicherheiten verantwortungsvoll klären.',
                explain: {
                  en: 'She praises digital summaries as a preparation aid, then immediately reverses with “jedoch keineswegs ersetzen” — direct doctor-patient talks remain irreplaceable.',
                  ne: 'डिजिटल सारांश तयारीका लागि उपयोगी हुन्छ भने पनि लगत्तै “keineswegs ersetzen” भन्दै व्यक्तिगत संवादको सट्टा लिन नसक्ने स्पष्ट खण्डन गर्छिन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Für ihre kommende Studie zu Pflegerobotern arbeitet Prof. Lindholms Institut mit drei Universitätskliniken in der Schweiz zusammen.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Detail-Erfindungs-Falle (europäisch vs. Schweiz)',
                  en: 'Invented-detail trap (“European” vs. “3 Swiss clinics”)',
                  ne: 'नभनिएको विवरण थप्ने जाल (युरोपेली बनाम स्विट्जरल्यान्ड)',
                },
                evidence: 'Genau diesem Zusammenspiel von Mensch und Technik widmen wir übrigens ab kommendem Herbst eine neue europäische Verbundstudie zum Einsatz von Assistenzrobotern in der Pflege.',
                explain: {
                  en: 'She mentions a new European joint study on care robots starting next autumn, without naming Switzerland or giving any number of partner clinics.',
                  ne: 'आउँदो शरद ऋतुमा नर्सिङ रोबोटबारे युरोपेली संयुक्त अध्ययन सुरु हुने मात्र भनिएको छ; स्विट्जरल्यान्ड वा तीनवटा क्लिनिकबारे कतै उल्लेख छैन।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Radiodiskussion (1× · 4 Abschnitte × 2 MC3 = Items 16–23)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Radiodiskussion (4 Abschnitte)',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Radiodiskussion zum Thema „Energiewende und soziale Gerechtigkeit – Wie gelingt der Umbau ohne gesellschaftliche Spaltung?“. Zu Gast sind der Energiesystemforscher Prof. Dr. Clemens Vogt und die Stadtwerke-Leiterin Nadia Al-Mansoor. Sie hören das Gespräch in vier Abschnitten jeweils nur EINMAL. Wählen Sie bei jeder Aufgabe (16–23) die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worüber diskutieren die Gäste in der heutigen Radiosendung?',
          options: [
            { key: 'a', label: 'a', text: 'Über neue Exportmärkte für europäische Elektroautos.' },
            { key: 'b', label: 'b', text: 'Über die technische und sozial faire Umsetzung der Energiewende.' },
            { key: 'c', label: 'c', text: 'Über die Privatisierung sämtlicher kommunaler Wasserwerke.' },
          ],
          answer: 'b',
        },
        clips: [
          // Abschnitt 1 · Stromnetzausbau & Preiszonen (Items 16–17)
          {
            label: 'Abschnitt 1',
            turns: [
              {
                speaker: 'Moderatorin (Dr. Hannah Berger)',
                gender: 'female',
                de: 'Willkommen zur Streitrunde im Deutschlandfunk. Die erneuerbaren Energien decken inzwischen mehr als die Hälfte unseres Strombedarfs, doch beim Umbau der Netze und Heizungen knirscht es gewaltig. Herr Professor Vogt, warum kommen die großen Stromtrassen von Nord nach Süd trotz aller politischer Ankündigungen nur schleppend voran?',
                marks: [
                  ['warum kommen die großen Stromtrassen von Nord nach Süd trotz aller politischer Ankündigungen nur schleppend voran', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clemens Vogt',
                gender: 'male',
                de: 'In der öffentlichen Debatte heißt es oft pauschal, die Bürger lehnten vor Ort schlicht jede neue Leitung ab oder uns fehlten schlicht Kupfer und Spezialkabel. Beides greift zu kurz. Gestiegene Materialpreise sind zwar lästig, aber lösbar. Der eigentliche Flaschenhals liegt in endlosen Planungs- und Klageverfahren sowie in zersplitterten Zuständigkeiten zwischen Bund, Ländern und einzelnen Landkreisen, die Projekte über Jahre verzögern.',
                marks: [
                  ['die Bürger lehnten vor Ort schlicht jede neue Leitung ab oder uns fehlten schlicht Kupfer und Spezialkabel', 'trap'],
                  ['Beides greift zu kurz', 'clue'],
                  ['Der eigentliche Flaschenhals liegt in endlosen Planungs- und Klageverfahren sowie in zersplitterten Zuständigkeiten zwischen Bund, Ländern und einzelnen Landkreisen', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Al-Mansoor',
                gender: 'female',
                de: 'Genau deshalb fordern manche Ökonomen jetzt, Deutschland in zwei oder mehr Strompreiszonen aufzuteilen, damit der Strom dort günstiger wird, wo viel Wind weht. Aus Sicht unserer Stadtwerke sehe ich das allerdings sehr ambivalent. Zwar könnte ein solcher Schritt langfristig Anreize setzen, im Süden mehr eigene Kraftwerke und Speicher zu bauen. Ohne behutsame Übergangsfristen träfe er aber energieintensive mittelständische Betriebe in Süddeutschland völlig unvorbereitet und würde deren Wettbewerbsfähigkeit massiv belasten.',
                marks: [
                  ['Zwar könnte ein solcher Schritt langfristig Anreize setzen, im Süden mehr eigene Kraftwerke und Speicher zu bauen', 'answer'],
                  ['Ohne behutsame Übergangsfristen träfe er aber energieintensive mittelständische Betriebe in Süddeutschland völlig unvorbereitet', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'mc3',
                prompt: 'Worin sieht Prof. Vogt die Hauptursache für den langsamen Ausbau der Stromtrassen?',
                options: [
                  { key: 'a', label: 'a', text: 'In einem dauerhaften weltweiten Mangel an Kupfer und Hochspannungskabeln.' },
                  { key: 'b', label: 'b', text: 'In langwierigen Planungsprozessen und unklaren Zuständigkeiten verschiedener Behördenebenen.' },
                  { key: 'c', label: 'c', text: 'In einer grundsätzlichen Ablehnung sämtlicher Leitungen durch die gesamte Bevölkerung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Ursachen-Falle',
                  en: 'Dismissed-causes trap',
                  ne: 'खारेज गरिएका कारणको जाल',
                },
                evidence: 'Der eigentliche Flaschenhals liegt in endlosen Planungs- und Klageverfahren sowie in zersplitterten Zuständigkeiten zwischen Bund, Ländern und einzelnen Landkreisen',
                explain: {
                  en: 'Prof. Vogt dismisses both total public rejection (c) and cable/material shortages (a) with “Beides greift zu kurz”. The true bottleneck is drawn-out planning/litigation and fragmented federal-state-county authority (b).',
                  ne: 'Prof. Vogt ले जनताको पूर्ण विरोध (c) र तामा/तारको अभाव (a) दुवै अपूरो कारण हुन् भन्छन्; असली अवरोध लामो योजना-मुद्दा प्रक्रिया र छरिएको सरकारी अधिकार क्षेत्र हो (b)।',
                },
              },
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wie bewertet Frau Al-Mansoor den Vorschlag, mehrere Strompreiszonen einzuführen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie hält ihn für sofort umsetzbar, weil dadurch die Stromkosten überall sinken.' },
                  { key: 'b', label: 'b', text: 'Sie lehnt ihn kategorisch ab, da er keinerlei Anreize für neue Anlagen bietet.' },
                  { key: 'c', label: 'c', text: 'Sie erkennt mögliche Investitionsanreize, warnt aber vor plötzlichen Härten für Betriebe im Süden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ambivalenz-vs.-Extrem-Falle',
                  en: 'Balanced-stance vs. extreme-option trap',
                  ne: 'सन्तुलित धारणा बनाम चरम विकल्पको जाल',
                },
                evidence: 'Zwar könnte ein solcher Schritt langfristig Anreize setzen, im Süden mehr eigene Kraftwerke und Speicher zu bauen. Ohne behutsame Übergangsfristen träfe er aber energieintensive mittelständische Betriebe in Süddeutschland völlig unvorbereitet',
                explain: {
                  en: 'Both a (blind approval) and b (total rejection) miss her “sehr ambivalent” stance: she concedes long-term build-out incentives yet warns that moving without transition periods would hit southern mid-sized firms hard (c).',
                  ne: 'a र b दुवै चरम विकल्प हुन्; उनले “sehr ambivalent” भन्दै दक्षिणमा लगानी प्रोत्साहन भए पनि सङ्क्रमण अवधिबिना साना-मझौला उद्योगमा ठूलो मार पर्ने चेतावनी दिन्छिन् (c)।',
                },
              },
            ],
          },

          // Abschnitt 2 · Wasserstoff & dynamische Tarife (Items 18–19)
          {
            label: 'Abschnitt 2',
            turns: [
              {
                speaker: 'Moderatorin (Dr. Hannah Berger)',
                gender: 'female',
                de: 'Ein anderes Zauberwort der Energiedebatte lautet grüner Wasserstoff. Viele Hauseigentümer hoffen darauf, ihre alten Gasheizungen einfach irgendwann mit Wasserstoff weiterbetreiben zu können. Ist das realistisch, Herr Professor Vogt?',
                marks: [
                  ['ihre alten Gasheizungen einfach irgendwann mit Wasserstoff weiterbetreiben', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clemens Vogt',
                gender: 'male',
                de: 'Da muss man ehrlich sein und falsche Hoffnungen ausräumen. Für die Herstellung und den Transport von grünem Wasserstoff geht ein beträchtlicher Teil des ursprünglich erzeugten Ökostroms wieder verloren – eine elektrische Wärmepumpe heizt ein Wohnhaus mit derselben Strommenge vier- bis fünfmal effizienter. Zudem bleibt grüner Wasserstoff noch über Jahrzehnte knapp und teuer; wir brauchen ihn vorrangig dort, wo direkte Elektrifizierung technisch versagt, etwa in Stahlwerken, der Grundstoffchemie und im Flugverkehr.',
                marks: [
                  ['Für die Herstellung und den Transport von grünem Wasserstoff geht ein beträchtlicher Teil des ursprünglich erzeugten Ökostroms wieder verloren', 'answer'],
                  ['wir brauchen ihn vorrangig dort, wo direkte Elektrifizierung technisch versagt, etwa in Stahlwerken, der Grundstoffchemie und im Flugverkehr', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Al-Mansoor',
                gender: 'female',
                de: 'Für normale Haushalte liegt das viel größere Einsparpotenzial woanders, nämlich bei dynamischen Stromtarifen in Verbindung mit intelligenten Zählern. Das bedeutet nicht, dass Familien künftig mitten in der Nacht ihre Waschmaschine bewachen müssten. Vielmehr können Wärmepumpen und Ladestationen für Elektroautos automatisch dann Strom beziehen, wenn der Wind nachts kräftig bläst und die Börsenpreise niedrig sind – das senkt die Stromrechnung der Kundschaft und entlastet zugleich unsere örtlichen Verteilnetze spürbar.',
                marks: [
                  ['nicht, dass Familien künftig mitten in der Nacht ihre Waschmaschine bewachen müssten', 'trap'],
                  ['können Wärmepumpen und Ladestationen für Elektroautos automatisch dann Strom beziehen, wenn der Wind nachts kräftig bläst', 'answer'],
                  ['senkt die Stromrechnung der Kundschaft und entlastet zugleich unsere örtlichen Verteilnetze spürbar', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 18,
                format: 'mc3',
                prompt: 'Warum hält Prof. Vogt grünen Wasserstoff für private Wohnungsheizungen weitgehend für ungeeignet?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil bei Erzeugung und Transport hohe Energieverluste entstehen und ihn vor allem die Schwerindustrie benötigt.' },
                  { key: 'b', label: 'b', text: 'Weil sich Wasserstoff aus Sicherheitsgründen überhaupt nicht in Rohrleitungen transportieren lässt.' },
                  { key: 'c', label: 'c', text: 'Weil elektrische Wärmepumpen deutlich mehr Strom verbrauchen als Wasserstoffkessel.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Effizienz-Umkehr-Falle',
                  en: 'Reversed-efficiency trap',
                  ne: 'दक्षता उल्ट्याइएको जाल',
                },
                evidence: 'Für die Herstellung und den Transport von grünem Wasserstoff geht ein beträchtlicher Teil des ursprünglich erzeugten Ökostroms wieder verloren … wir brauchen ihn vorrangig dort, wo direkte Elektrifizierung technisch versagt, etwa in Stahlwerken, der Grundstoffchemie und im Flugverkehr.',
                explain: {
                  en: 'Option c flips the comparison (heat pumps are 4–5× MORE efficient), and b invents a pipeline ban. Prof. Vogt cites steep conversion/transport losses plus priority demand in steel, chemicals, and aviation (a).',
                  ne: 'विकल्प c ले तुलना उल्ट्याएको छ र b मा काल्पनिक सुरक्षा निषेध छ; Prof. Vogt ले ऊर्जा खेर जाने र स्टिल/रसायन उद्योगलाई प्राथमिकता चाहिने कारण दिन्छन् (a)।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Welchen Nutzen verspricht sich Frau Al-Mansoor von dynamischen Stromtarifen für Haushalte?',
                options: [
                  { key: 'a', label: 'a', text: 'Haushalte können dadurch ihre monatlichen Grundgebühren dauerhaft auf null senken.' },
                  { key: 'b', label: 'b', text: 'Steuerbare Geräte laden automatisch zu günstigen Zeiten, was Geld spart und lokale Netze schont.' },
                  { key: 'c', label: 'c', text: 'Familien erledigen ihre Hausarbeit manuell in den späten Nachtstunden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegtes-Klischee-Falle (Waschmaschine)',
                  en: 'Refuted-image trap (“watching the washer”)',
                  ne: 'खण्डित उदाहरणको जाल (राति वासिङ मेसिन)',
                },
                evidence: 'Vielmehr können Wärmepumpen und Ladestationen für Elektroautos automatisch dann Strom beziehen, wenn der Wind nachts kräftig bläst und die Börsenpreise niedrig sind – das senkt die Stromrechnung der Kundschaft und entlastet zugleich unsere örtlichen Verteilnetze spürbar.',
                explain: {
                  en: 'She explicitly dismisses watching washing machines at night (c) and never mentions zero base fees (a). Automated off-peak charging for heat pumps and EVs cuts bills and eases local grid load (b).',
                  ne: 'राति उठेर वासिङ मेसिन कुर्नु नपर्ने स्पष्ट भनिएको छ (c गलत); हिट पम्प र ईभी चार्जर स्वचालित रूपमा सस्तो समयमा चल्दा बिल घट्छ र स्थानीय ग्रिडमा चाप कम हुन्छ (b)।',
                },
              },
            ],
          },

          // Abschnitt 3 · CO2-Preis, Klimageld & Mietwohnungen (Items 20–21)
          {
            label: 'Abschnitt 3',
            turns: [
              {
                speaker: 'Moderatorin (Dr. Hannah Berger)',
                gender: 'female',
                de: 'Trotz sinkender Technikpreise wächst bei vielen Menschen die Sorge, die Energiewende werde schlicht unbezahlbar. Ist ein steigender CO₂-Preis da überhaupt noch vermittelbar?',
                marks: [
                  ['steigender CO₂-Preis', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clemens Vogt',
                gender: 'male',
                de: 'Ökonomisch bleibt ein verlässlicher CO₂-Preis das wirksamste Lenkungsinstrument, weil er fossile Energien schrittweise unattraktiver macht. Aber als reines Preissignal ohne spürbaren sozialen Ausgleich scheitert er politisch. Wenn die Einnahmen einfach im allgemeinen Staatshaushalt verschwinden, statt gezielt an Haushalte mit kleinerem Einkommen zurückzufließen, schlägt notwendige Klimapolitik rasch in berechtigten Frust um.',
                marks: [
                  ['als reines Preissignal ohne spürbaren sozialen Ausgleich scheitert er politisch', 'answer'],
                  ['statt gezielt an Haushalte mit kleinerem Einkommen zurückzufließen', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Al-Mansoor',
                gender: 'female',
                de: 'In diesem Punkt bin ich hundertprozentig bei Ihnen, Herr Professor. Ohne eine transparente Rückerstattung verliert der Umbau seinen Rückhalt in der Mitte der Gesellschaft. Besonders deutlich beobachten wir die soziale Schieflage derzeit im Mietsektor: Mieterinnen und Mieter haben nach einer energetischen Sanierung berechtigte Angst vor kräftigen Mieterhöhungen, während gleichzeitig viele private Kleinvermieter notwendige Dämmungen und neue Heizungen auf die lange Bank schieben, weil sich staatliche Förderprogramme alle paar Monate ändern.',
                marks: [
                  ['In diesem Punkt bin ich hundertprozentig bei Ihnen', 'clue'],
                  ['Ohne eine transparente Rückerstattung verliert der Umbau seinen Rückhalt', 'answer'],
                  ['berechtigte Angst vor kräftigen Mieterhöhungen, während gleichzeitig viele private Kleinvermieter notwendige Dämmungen und neue Heizungen auf die lange Bank schieben, weil sich staatliche Förderprogramme alle paar Monate ändern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 20,
                format: 'mc3',
                prompt: 'Worin stimmen Prof. Vogt und Frau Al-Mansoor beim Thema CO₂-Bepreisung überein?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Einnahmen sollten vor allem zum Ausgleich allgemeiner Haushaltslöcher dienen.' },
                  { key: 'b', label: 'b', text: 'Ein CO₂-Preis hat keinerlei steuernde Wirkung auf den Verbrauch fossiler Brennstoffe.' },
                  { key: 'c', label: 'c', text: 'Ohne erkennbare soziale Rückerstattung droht die gesellschaftliche Akzeptanz wegzubrechen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Konsens-Prüfung (beide Sprecher)',
                  en: 'Two-speaker consensus check',
                  ne: 'दुवै स्पिकरको साझा सहमति जाँच',
                },
                evidence: 'als reines Preissignal ohne spürbaren sozialen Ausgleich scheitert er politisch. … In diesem Punkt bin ich hundertprozentig bei Ihnen, Herr Professor. Ohne eine transparente Rückerstattung verliert der Umbau seinen Rückhalt',
                explain: {
                  en: 'Prof. Vogt calls CO₂ pricing effective (ruling out b) and criticizes letting revenues vanish into the general budget (ruling out a). Both agree explicitly that without visible social payback, public support erodes (c).',
                  ne: 'Prof. Vogt ले CO₂ मूल्य प्रभावकारी मान्छन् (b गलत) र पैसा सामान्य बजेटमा हराउन नहुने भन्छन् (a गलत); दुवै जना पारदर्शी सामाजिक फिर्ता नभए जनसमर्थन घट्छ भन्नेमा शतप्रतिशत सहमत छन् (c)।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Welche Doppelbelastung beschreibt Frau Al-Mansoor bei der Sanierung von Mietwohnungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Mietende sorgen sich um höhere Mieten, während kleine Vermieter wegen schwankender Förderregeln zögern.' },
                  { key: 'b', label: 'b', text: 'Handwerksfirmen weigern sich grundsätzlich, in älteren Mehrfamilienhäusern zu arbeiten.' },
                  { key: 'c', label: 'c', text: 'Große Wohnungskonzerne dürfen gesetzlich überhaupt keine neuen Heizungen einbauen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Redewendungs-Check („auf die lange Bank schieben“)',
                  en: 'Idiom decode (“auf die lange Bank schieben” = postpone)',
                  ne: 'टुक्का बुझ्ने जाँच (“auf die lange Bank schieben”)',
                },
                evidence: 'Mieterinnen und Mieter haben nach einer energetischen Sanierung berechtigte Angst vor kräftigen Mieterhöhungen, während gleichzeitig viele private Kleinvermieter notwendige Dämmungen und neue Heizungen auf die lange Bank schieben, weil sich staatliche Förderprogramme alle paar Monate ändern.',
                explain: {
                  en: '“Auf die lange Bank schieben” means putting off investments indefinitely. Neither craft refusals (b) nor legal bans on big landlords (c) appear in her turn — the tension lies between tenants’ rent fears and small landlords’ uncertainty over shifting subsidies (a).',
                  ne: '“auf die lange Bank schieben” भनेको काम पछि सार्नु हो; डेरावाल भाडा बढ्ने डरमा छन् र साना घरधनी अनुदान नियम बारम्बार बदलिँदा मर्मत टार्दै छन् (a)।',
                },
              },
            ],
          },

          // Abschnitt 4 · Bürgerbeteiligung & Verlässlichkeit (Items 22–23)
          {
            label: 'Abschnitt 4',
            turns: [
              {
                speaker: 'Moderatorin (Dr. Hannah Berger)',
                gender: 'female',
                de: 'Schauen wir zum Abschluss nach vorn: Wo sehen Sie Ansätze, die in der Praxis bereits richtig gut funktionieren?',
                marks: [
                  ['Ansätze, die in der Praxis bereits richtig gut funktionieren', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clemens Vogt',
                gender: 'male',
                de: 'Schauen Sie in Regionen Norddeutschlands oder Dänemarks, in denen neue Windparks kaum noch wütende Proteste auslösen. Das Geheimnis besteht nicht in strengeren Verboten gegen Bürgerinitiativen, sondern in echter finanzieller Teilhabe: Wenn Kommunen und Anwohnende über Bürgerenergiegenossenschaften oder direkte Ertragsabgaben unmittelbar am laufenden Betrieb mitverdienen – und damit etwa das örtliche Schwimmbad oder günstigere Stromtarife finanzieren –, verwandelt sich Ablehnung erstaunlich oft in stolze Zustimmung.',
                marks: [
                  ['nicht in strengeren Verboten gegen Bürgerinitiativen', 'trap'],
                  ['in echter finanzieller Teilhabe: Wenn Kommunen und Anwohnende über Bürgerenergiegenossenschaften oder direkte Ertragsabgaben unmittelbar am laufenden Betrieb mitverdienen', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Al-Mansoor',
                gender: 'female',
                de: 'Das deckt sich voll und ganz mit unserer Erfahrung. Wenn ich mir für die nächsten zehn Jahre nur eines von der Politik wünschen dürfte, wären es übrigens gar nicht immer neue Milliardenprogramme, sondern langfristig verlässliche Spielregeln ohne ständige Kehrtwenden nach jeder Wahl. Nur wenn Bürgerinnen, Handwerk und Stadtwerke wissen, worauf sie sich in fünf Jahren verlassen können, fließen die nötigen Investitionen ganz von selbst.',
                marks: [
                  ['gar nicht immer neue Milliardenprogramme', 'trap'],
                  ['langfristig verlässliche Spielregeln ohne ständige Kehrtwenden nach jeder Wahl', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clemens Vogt',
                gender: 'male',
                de: 'Dem kann ich nur zustimmen: Planungsverlässlichkeit ist derzeit der knappste und zugleich wirksamste Rohstoff der gesamten Energiewende.',
                marks: [
                  ['Planungsverlässlichkeit ist derzeit der knappste und zugleich wirksamste Rohstoff der gesamten Energiewende', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wodurch lassen sich lokale Konflikte um neue Windkraftanlagen laut Prof. Vogt am ehesten abbauen?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch eine gesetzliche Einschränkung von Bürgerinitiativen vor Ort.' },
                  { key: 'b', label: 'b', text: 'Durch eine direkte finanzielle Beteiligung der Gemeinden und Anwohnenden an den Erträgen.' },
                  { key: 'c', label: 'c', text: 'Durch den Bau neuer Anlagen ausschließlich weit draußen auf offener See.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kontrast-Falle („nicht … sondern“)',
                  en: 'Contrast-pivot trap (“nicht … sondern”)',
                  ne: 'विपरीत जोडीको जाल (“nicht … sondern”)',
                },
                evidence: 'Das Geheimnis besteht nicht in strengeren Verboten gegen Bürgerinitiativen, sondern in echter finanzieller Teilhabe: Wenn Kommunen und Anwohnende über Bürgerenergiegenossenschaften oder direkte Ertragsabgaben unmittelbar am laufenden Betrieb mitverdienen',
                explain: {
                  en: 'Option a reverses “nicht in strengeren Verboten”, and offshore-only wind (c) is never mentioned. Direct financial revenue sharing for municipalities and residents turns resistance into support (b).',
                  ne: 'नागरिक समूहमाथि प्रतिबन्ध होइन (a उल्टो), बरु स्थानीय पालिका र बासिन्दालाई आम्दानीमा प्रत्यक्ष साझेदारी दिएपछि विरोध समर्थनमा बदलिन्छ (b)।',
                },
              },
              {
                num: 23,
                format: 'mc3',
                prompt: 'Worauf legen beide Gäste in ihrem Schlussfazit das größte Gewicht?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf stabile, langfristig verlässliche politische Rahmenbedingungen für alle Beteiligten.' },
                  { key: 'b', label: 'b', text: 'Auf rasch wechselnde neue Subventionspakete nach jeder Parlamentswahl.' },
                  { key: 'c', label: 'c', text: 'Auf den vollständigen Rückzug kommunaler Stadtwerke aus der Energieversorgung.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinungs-Echo-Falle (Milliardenprogramme)',
                  en: 'Negated-wish trap (“gar nicht immer neue Milliardenprogramme”)',
                  ne: 'अस्वीकार गरिएको कुराको जाल',
                },
                evidence: 'langfristig verlässliche Spielregeln ohne ständige Kehrtwenden nach jeder Wahl. … Planungsverlässlichkeit ist derzeit der knappste und zugleich wirksamste Rohstoff der gesamten Energiewende.',
                explain: {
                  en: 'Frau Al-Mansoor explicitly declines ever-changing subsidy packages (ruling out b), and Prof. Vogt agrees that long-term planning reliability is the single most vital resource of the energy transition (a).',
                  ne: 'बारम्बार फेरिने अनुदान होइन (b गलत), बरु चुनावपिच्छे नबदलिने दीर्घकालीन स्थिर नीति र योजनाको भरपर्दोपन नै मुख्य आवश्यकता भएकोमा दुवै सहमत छन् (a)।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Wissenschaftlicher Vortrag (2× · 12 Turns · Items 24–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Wissenschaftlicher Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen Vortrag des Hochschulforschers Prof. Dr. Thomas Kästner zum Thema „Die Zukunft der Hochschule im Zeitalter generativer KI und lebenslangen Lernens“. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe (24–30) die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Welche Grundfrage steht im Mittelpunkt des Vortrags von Prof. Dr. Thomas Kästner?',
          options: [
            { key: 'a', label: 'a', text: 'Wie sich Hochschullehre, Prüfungen und Studium durch KI und lebenslanges Lernen wandeln.' },
            { key: 'b', label: 'b', text: 'Warum europäische Studierende künftig keine Bibliotheken mehr betreten dürfen.' },
            { key: 'c', label: 'c', text: 'Welche Programmiersprachen im ersten Informatiksemester Pflicht werden sollten.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Fachvortrag · Prof. Dr. Thomas Kästner (Hochschulforschung, Göttingen)',
            turns: [
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Meine sehr geehrten Damen und Herren, ich freue mich, heute Abend mit Ihnen über die Zukunft der Hochschule zu sprechen. Seit leistungsfähige Sprachmodelle binnen Sekunden ganze Seminararbeiten entwerfen können, geistert durch manche Feuilletons die These, das klassische Studium stehe kurz vor seinem Ende.',
                marks: [
                  ['das klassische Studium stehe kurz vor seinem Ende', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Ein Blick in die Bildungsgeschichte mahnt jedoch zur Nüchternheit. Als in den Siebzigerjahren erschwingliche Taschenrechner in Hörsäle und Schulen einzogen, befürchteten viele Lehrende ebenfalls den sofortigen Verfall mathematischen Denkens. Passiert ist etwas anderes: Die Hochschulen haben den Rechner weder dauerhaft verbannt noch das Denken abgeschafft, sondern ihre Lernziele schrittweise weg vom mechanischen Rechnen hin zu Modellierung und Problemlösung verschoben. Genau vor einer solchen Neujustierung stehen wir nun erneut.',
                marks: [
                  ['befürchteten viele Lehrende ebenfalls den sofortigen Verfall mathematischen Denkens', 'trap'],
                  ['Die Hochschulen haben den Rechner weder dauerhaft verbannt noch das Denken abgeschafft, sondern ihre Lernziele schrittweise weg vom mechanischen Rechnen hin zu Modellierung und Problemlösung verschoben', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Der erste Reflex vieler Fakultäten auf generative KI war allerdings rein defensiv: Zahlreiche Institute kauften teure Erkennungssoftware ein, die maschinell geschriebene Absätze automatisch entlarven soll. Unsere aktuellen Vergleichstests fallen für diese sogenannten KI-Detektoren jedoch ernüchternd aus.',
                marks: [
                  ['teure Erkennungssoftware', 'clue'],
                  ['fallen für diese sogenannten KI-Detektoren jedoch ernüchternd aus', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Die Trefferquote dieser Programme bricht bereits ein, sobald ein Text leicht umformuliert wird. Noch gravierender ist die hohe Rate falscher Verdächtigungen: Insbesondere Studierende, die Deutsch oder Englisch nicht als Erstsprache sprechen und deshalb etwas formelhafter formulieren, werden von solchen Programmen überdurchschnittlich oft fälschlich des Betrugs bezichtigt. Rechtlich wie pädagogisch sind KI-Detektoren daher kein tragfähiges Beweismittel.',
                marks: [
                  ['Noch gravierender ist die hohe Rate falscher Verdächtigungen', 'answer'],
                  ['Studierende, die Deutsch oder Englisch nicht als Erstsprache sprechen und deshalb etwas formelhafter formulieren, werden von solchen Programmen überdurchschnittlich oft fälschlich des Betrugs bezichtigt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Was folgt daraus für das Prüfungswesen? Manche Kolleginnen und Kollegen plädieren jetzt reflexhaft für eine vollständige Rückkehr zu handschriftlichen Auswendiglern-Klausuren im überwachten Hörsaal. Damit verlören wir jedoch genau jene forschungsnahen Schreib- und Recherchekompetenzen, die ein Studium eigentlich auszeichnen.',
                marks: [
                  ['eine vollständige Rückkehr zu handschriftlichen Auswendiglern-Klausuren im überwachten Hörsaal', 'trap'],
                  ['verlören wir jedoch genau jene forschungsnahen Schreib- und Recherchekompetenzen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Deutlich überzeugender sind prozessbegleitende Prüfungsformate, die mehrere Fakultäten derzeit erfolgreich erproben. Dabei reichen Studierende nicht mehr bloß eine fertige Endfassung ein, sondern dokumentieren ihre Gliederungsschritte, Quellenprüfungen und etwaige KI-Hilfen in einem kurzen Arbeitsprotokoll – und verteidigen ihre zentralen Thesen anschließend in einem zehnminütigen mündlichen Fachgespräch.',
                marks: [
                  ['prozessbegleitende Prüfungsformate', 'clue'],
                  ['dokumentieren ihre Gliederungsschritte, Quellenprüfungen und etwaige KI-Hilfen in einem kurzen Arbeitsprotokoll – und verteidigen ihre zentralen Thesen anschließend in einem zehnminütigen mündlichen Fachgespräch', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Eng verbunden damit ist der Wandel des physischen Campus. Vor einem Jahrzehnt sagten Technologiepropheten voraus, kostenlose Onlinekurse würden Hörsäle und Seminarräume bald überflüssig machen. Tatsächlich ist das Gegenteil eingetreten: Studierende schätzen digitale Vorlesungsaufzeichnungen zwar sehr, um Grundlagen im eigenen Tempo zu wiederholen, suchen aber gerade deswegen wieder intensiver die persönliche Begegnung vor Ort.',
                marks: [
                  ['kostenlose Onlinekurse würden Hörsäle und Seminarräume bald überflüssig machen', 'trap'],
                  ['Tatsächlich ist das Gegenteil eingetreten', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Die Präsenzuniversität der Zukunft rechtfertigt sich künftig allerdings nicht mehr dadurch, dass vorn jemand neunzig Minuten lang Basiswissen vorliest. Ihr unersetzlicher Wert liegt im unmittelbaren intellektuellen Streitgespräch im Seminar, in der praktischen Zusammenarbeit im Labor und in der verlässlichen persönlichen Betreuung durch Lehrende und Mitstudierende.',
                marks: [
                  ['nicht mehr dadurch, dass vorn jemand neunzig Minuten lang Basiswissen vorliest', 'trap'],
                  ['im unmittelbaren intellektuellen Streitgespräch im Seminar, in der praktischen Zusammenarbeit im Labor und in der verlässlichen persönlichen Betreuung', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Ein weiterer Tiefenwandel betrifft die Lebensphase des Studierens. Das traditionelle Muster – einmal fünf Jahre studieren und vierzig Jahre davon zehren – verliert angesichts rasanter technischer Umbrüche an Tragkraft. Hochschulen öffnen sich daher stärker für Berufstätige und entwickeln kompakte, stapelbare Kurzmodule, sogenannte Micro-Credentials.',
                marks: [
                  ['kompakte, stapelbare Kurzmodule, sogenannte Micro-Credentials', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Ich begrüße diese Flexibilisierung ausdrücklich – jedoch unter einer entscheidenden Bedingung. Solche Kurzabschlüsse dürfen nicht in unübersichtliche, beliebige Wochenendkurse mit wohlklingenden Fantasietiteln zerfallen. Nur wenn sie nach einheitlichen, europaweit akkreditierten Qualitätsmaßstäben geprüft und gegenseitig auf reguläre Studiengänge angerechnet werden, bieten sie Lernenden wie Arbeitgebern echte Verlässlichkeit.',
                marks: [
                  ['jedoch unter einer entscheidenden Bedingung', 'clue'],
                  ['Nur wenn sie nach einheitlichen, europaweit akkreditierten Qualitätsmaßstäben geprüft und gegenseitig auf reguläre Studiengänge angerechnet werden', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Sorge bereitet mir schließlich die digitale Infrastruktur vieler Hochschulen. Um rasch Schritt zu halten, schließen manche Leitungen exklusive Lizenzverträge mit wenigen globalen Technologiekonzernen ab. Ohne öffentlich getragene, datenschutzkonforme Alternativen droht dabei eine schleichende Abhängigkeit – nicht nur bei laufenden Gebühren, sondern auch bei sensiblen Forschungsdaten und der Frage, welche Algorithmen den Zugang zu Wissen vorfiltern.',
                marks: [
                  ['Ohne öffentlich getragene, datenschutzkonforme Alternativen droht dabei eine schleichende Abhängigkeit – nicht nur bei laufenden Gebühren, sondern auch bei sensiblen Forschungsdaten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Kästner',
                gender: 'male',
                de: 'Lassen Sie mich zusammenfassen: Wenn geschliffene Texte und erste Datenzusammenfassungen auf Knopfdruck verfügbar sind, verliert die Hochschule ihren Auftrag keineswegs – er wird vielmehr anspruchsvoller. Entscheidend für die Absolventinnen und Absolventen von morgen wird vor allem die Fähigkeit sein, Quellen zu überprüfen, Widersprüche offenzulegen und auch überzeugend klingende Maschinenantworten methodisch kritisch zu hinterfragen. Vielen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['verliert die Hochschule ihren Auftrag keineswegs', 'trap'],
                  ['die Fähigkeit sein, Quellen zu überprüfen, Widersprüche offenzulegen und auch überzeugend klingende Maschinenantworten methodisch kritisch zu hinterfragen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 24,
                format: 'mc3',
                prompt: 'Zu welchem Zweck zieht Prof. Kästner den Vergleich mit der Einführung des Taschenrechners heran?',
                options: [
                  { key: 'a', label: 'a', text: 'Um zu belegen, dass technische Hilfsmittel das mathematische Verständnis dauerhaft geschwächt haben.' },
                  { key: 'b', label: 'b', text: 'Um zu zeigen, dass Hochschulen neue Werkzeuge in der Regel rasch und dauerhaft verbieten.' },
                  { key: 'c', label: 'c', text: 'Um zu verdeutlichen, dass Hochschulen ihre Lernziele an neue Werkzeuge anpassen, statt daran zugrunde zu gehen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Historische-Angst-vs.-Ergebnis-Falle',
                  en: 'Old fear vs. actual outcome trap',
                  ne: 'पुरानो डर बनाम वास्तविक नतिजाको जाल',
                },
                evidence: 'Die Hochschulen haben den Rechner weder dauerhaft verbannt noch das Denken abgeschafft, sondern ihre Lernziele schrittweise weg vom mechanischen Rechnen hin zu Modellierung und Problemlösung verschoben.',
                explain: {
                  en: 'Declining math ability was only what teachers *feared* (a), and banning tools is explicitly denied (“weder dauerhaft verbannt”, b). Universities adapted by shifting learning goals toward modeling and problem-solving (c).',
                  ne: 'गणित कमजोर हुन्छ भन्ने त पुरानो डर मात्र थियो (a गलत), र क्याल्कुलेटरमाथि प्रतिबन्ध लगाइएन (b गलत); युनिभर्सिटीले प्रविधिसँगै सिकाइको लक्ष्य परिमार्जन गरे (c)।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Wie bewertet der Referent automatische KI-Erkennungsprogramme für Seminararbeiten?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie sind als Beweis untauglich, weil sie insbesondere nicht-muttersprachliche Studierende oft zu Unrecht verdächtigen.' },
                  { key: 'b', label: 'b', text: 'Sie arbeiten zuverlässig, solange Studierende ihre Quellen vollständig im Anhang angeben.' },
                  { key: 'c', label: 'c', text: 'Sie lohnen sich trotz hoher Anschaffungskosten zumindest für naturwissenschaftliche Fächer.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Detail-Verzerrungs-Falle',
                  en: 'Accuracy-vs.-failure trap',
                  ne: 'विश्वसनीयता उल्टिने जाल',
                },
                evidence: 'Insbesondere Studierende, die Deutsch oder Englisch nicht als Erstsprache sprechen und deshalb etwas formelhafter formulieren, werden von solchen Programmen überdurchschnittlich oft fälschlich des Betrugs bezichtigt. Rechtlich wie pädagogisch sind KI-Detektoren daher kein tragfähiges Beweismittel.',
                explain: {
                  en: 'Prof. Kästner reports sobering test results: minor edits break accuracy, false accusations hit non-native writers disproportionately, and detectors fail both legally and pedagogically (a).',
                  ne: 'परीक्षण नतिजा निराशाजनक छ — विशेषगरी गैर-मातृभाषी विद्यार्थीलाई गलत आरोप लगाउने भएकाले कानुनी र शैक्षिक दुवै हिसाबले यी सफ्टवेयर प्रमाण बन्न सक्दैनन् (a)।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Welche Neuausrichtung schlägt Prof. Kästner für Prüfungen an Hochschulen vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Die komplette Rückkehr zu handschriftlichen Auswendiglern-Klausuren im Hörsaal.' },
                  { key: 'b', label: 'b', text: 'Eine stärkere Bewertung des dokumentierten Arbeitsprozesses kombiniert mit kurzen mündlichen Gesprächen.' },
                  { key: 'c', label: 'c', text: 'Die vollständige Freigabe maschinell erzeugter Abschlussarbeiten ohne jede Kennzeichnung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verworfener-Gegenvorschlag-Falle',
                  en: 'Rejected-counterproposal trap',
                  ne: 'अस्वीकृत पुरानो उपायको जाल',
                },
                evidence: 'dokumentieren ihre Gliederungsschritte, Quellenprüfungen und etwaige KI-Hilfen in einem kurzen Arbeitsprotokoll – und verteidigen ihre zentralen Thesen anschließend in einem zehnminütigen mündlichen Fachgespräch.',
                explain: {
                  en: 'He explicitly rejects returning exclusively to handwritten memorization exams (a) and requires transparent disclosure of AI aids (ruling out c). He recommends documented work logs plus a 10-minute oral defense (b).',
                  ne: 'हस्तलिखित रटन्ते परीक्षामा फर्कने सुझाव उनले अस्वीकार गर्छन् (a गलत); बरु कामको प्रक्रियाको लग र १० मिनेटको मौखिक प्रतिरक्षा मिसाउने ढाँचा सुझाउँछन् (b)।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Worin sieht Prof. Kästner künftig den wichtigsten Mehrwert des physischen Hochschulcampus?',
                options: [
                  { key: 'a', label: 'a', text: 'In klassischen neunzigminütigen Vorlesungen zur reinen Vermittlung von Grundwissen.' },
                  { key: 'b', label: 'b', text: 'Darin, digitale Aufzeichnungen aus dem Studienalltag vollständig zu verdrängen.' },
                  { key: 'c', label: 'c', text: 'Im direkten fachlichen Austausch, gemeinsamer Laborarbeit und persönlicher Begleitung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorlesung-vs.-Diskurs-Falle',
                  en: 'Passive-lecture vs. active-campus trap',
                  ne: 'एकतर्फी प्रवचन बनाम प्रत्यक्ष संवादको जाल',
                },
                evidence: 'Ihr unersetzlicher Wert liegt im unmittelbaren intellektuellen Streitgespräch im Seminar, in der praktischen Zusammenarbeit im Labor und in der verlässlichen persönlichen Betreuung durch Lehrende und Mitstudierende.',
                explain: {
                  en: 'He notes that 90-minute passive basic lectures no longer justify the physical campus (a), and students value recorded videos for self-paced review (b). Campus shines for live debate, lab work, and personal mentoring (c).',
                  ne: '९० मिनेटको सामान्य व्याख्यान अब क्याम्पसको मुख्य कारण होइन (a गलत), र डिजिटल भिडियो उपयोगी नै छ (b गलत); क्याम्पसको असली मूल्य प्रत्यक्ष बहस, प्रयोगशाला र व्यक्तिगत मार्गदर्शनमा छ (c)।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Unter welcher Voraussetzung befürwortet der Referent modulare Kurzabschlüsse („Micro-Credentials“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Wenn sie europaweit gesicherten Qualitätsstandards genügen und auf Studiengänge anrechenbar sind.' },
                  { key: 'b', label: 'b', text: 'Wenn sie ausschließlich für Studierende direkt nach dem Schulabschluss angeboten werden.' },
                  { key: 'c', label: 'c', text: 'Wenn jede Hochschule völlig frei eigene unverbindliche Kurstitel vergeben darf.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Bedingungs-Signal („jedoch unter einer entscheidenden Bedingung“)',
                  en: 'Condition-marker lock',
                  ne: 'मुख्य सर्त समात्ने जाँच',
                },
                evidence: 'Nur wenn sie nach einheitlichen, europaweit akkreditierten Qualitätsmaßstäben geprüft und gegenseitig auf reguläre Studiengänge angerechnet werden, bieten sie Lernenden wie Arbeitgebern echte Verlässlichkeit.',
                explain: {
                  en: 'Micro-credentials target working adults (ruling out b), and he specifically warns against arbitrary fancy-titled weekend courses (c). He endorses them only under uniform, European-accredited, transferable standards (a).',
                  ne: 'यी मोड्युल कामकाजी वयस्क लक्षित हुन् (b गलत), र जथाभावी सर्टिफिकेट बाँड्न नहुने भनिएको छ (c गलत); युरोपभरि मान्य गुणस्तर र क्रेडिट जोडिने सर्तमा मात्र उनी समर्थक छन् (a)।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche Gefahr verbindet Prof. Kästner mit exklusiven Verträgen zwischen Hochschulen und großen Tech-Konzernen?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Studierende dadurch keinen Zugang mehr zu gedruckten Fachbüchern erhalten.' },
                  { key: 'b', label: 'b', text: 'Dass Hochschulen bei Kosten, Forschungsdaten und Wissenszugang in eine problematische Abhängigkeit geraten.' },
                  { key: 'c', label: 'c', text: 'Dass europäische Universitäten ihren internationalen Austausch komplett einstellen müssen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erfundene-Folgen-Falle',
                  en: 'Invented-consequences trap',
                  ne: 'काल्पनिक असरको जाल',
                },
                evidence: 'Ohne öffentlich getragene, datenschutzkonforme Alternativen droht dabei eine schleichende Abhängigkeit – nicht nur bei laufenden Gebühren, sondern auch bei sensiblen Forschungsdaten und der Frage, welche Algorithmen den Zugang zu Wissen vorfiltern.',
                explain: {
                  en: 'Printed books (a) and ending international exchanges (c) are never mentioned. Without public privacy-compliant alternatives, exclusive corporate deals create creeping dependence over fees, sensitive research data, and algorithmic filtering (b).',
                  ne: 'छापिएका किताब वा अन्तर्राष्ट्रिय आदानप्रदानको कुरा कतै छैन; सार्वजनिक विकल्प नभए शुल्क, संवेदनशील अनुसन्धान डाटा र ज्ञानको पहुँचमा ठूला कम्पनीमाथिको निर्भरता बढ्ने चेतावनी दिइएको छ (b)।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche Fähigkeit wird für Hochschulabsolventen laut dem Schlusswort des Vortrags besonders zentral?',
                options: [
                  { key: 'a', label: 'a', text: 'Möglichst rasch große Mengen an Text ohne eigene Prüfung zusammenzustellen.' },
                  { key: 'b', label: 'b', text: 'Sämtliche digitalen Werkzeuge im späteren Berufsleben konsequent zu meiden.' },
                  { key: 'c', label: 'c', text: 'Quellen, Argumente und überzeugend wirkende KI-Aussagen methodisch kritisch zu prüfen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schluss-Synthese-Prüfung',
                  en: 'Closing-thesis match',
                  ne: 'अन्तिम निष्कर्ष मिलान',
                },
                evidence: 'Entscheidend für die Absolventinnen und Absolventen von morgen wird vor allem die Fähigkeit sein, Quellen zu überprüfen, Widersprüche offenzulegen und auch überzeugend klingende Maschinenantworten methodisch kritisch zu hinterfragen.',
                explain: {
                  en: 'The closing paragraph highlights critical verification — checking sources, spotting contradictions, and questioning polished machine-generated answers methodically (c).',
                  ne: 'अन्तिम अनुच्छेदले स्रोत जाँच्ने, विरोधाभास पत्ता लगाउने र आकर्षक सुनिने मेसिनका जवाफलाई समेत आलोचनात्मक रूपमा परीक्षण गर्ने सीप नै सबैभन्दा मुख्य हुने निष्कर्ष दिन्छ (c)।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL LESEN · 65 Minuten · 30 Aufgaben (4 Teile)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Wortschatz-Lückentext (8 MC4-Aufgaben: Items 1–8)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Wortschatz-Lückentext',
        suggestedMin: 10,
        directionsDe:
          'Sie lesen einen Fachartikel über algorithmische Entscheidungssysteme in Verwaltung, Wirtschaft und Justiz. Wählen Sie für jede Lücke (1–8) das passende Wort (a, b, c oder d). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc4',
          prompt: 'Beispiel: Immer häufiger [0 ...] digitale Programme eine beratende Rolle bei behördlichen Vorprüfungen.',
          options: [
            { key: 'a', label: 'a', text: 'übernehmen' },
            { key: 'b', label: 'b', text: 'unterlassen' },
            { key: 'c', label: 'c', text: 'übertreffen' },
            { key: 'd', label: 'd', text: 'unterbrechen' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wenn Software über Chancen entscheidet: Grenzen algorithmischer Bewertungen',
            subhead: 'Technik & Gesellschaft · Rechtswissenschaftliche Analyse zur Automatisierung',
            paragraphs: [
              {
                de: 'Ob bei der Vergabe von Kleinkrediten, der Vorprüfung von Versicherungsanträgen oder der Zuweisung staatlicher Fördermittel: Immer mehr Behörden und Banken [1 ...] auf lernende Algorithmen zurück, um große Fallzahlen rascher abzuarbeiten. Auf den ersten Blick [2 ...] solche Systeme eine nüchterne Objektivität, weil sie unabhängig von menschlicher Tagesform oder persönlicher Sympathie nach einheitlichen Rechenregeln arbeiten.',
                marks: [
                  ['auf lernende Algorithmen zurück', 'answer'],
                  ['eine nüchterne Objektivität', 'answer'],
                  ['unabhängig von menschlicher Tagesform', 'clue'],
                ],
              },
              {
                de: 'Empirische Untersuchungen aus den vergangenen Jahren [3 ...] dieses Idealbild jedoch erheblich in Zweifel. Algorithmen treffen ihre Vorhersagen nämlich nicht im luftleeren Raum, sondern auf Basis historischer Daten. Stammen diese Datensätze aus einer ungleichen Vergangenheit, [4 ...] die Software bestehende Benachteiligungen unbemerkt fort und verleiht ihnen obendrein den täuschenden Anschein mathematischer Unfehlbarkeit.',
                marks: [
                  ['dieses Idealbild jedoch erheblich in Zweifel', 'answer'],
                  ['aus einer ungleichen Vergangenheit', 'clue'],
                  ['bestehende Benachteiligungen unbemerkt fort', 'answer'],
                ],
              },
              {
                de: 'Rechtlich besonders heikel wird die Lage immer dann, wenn Betroffene keinerlei Einsicht in die maßgeblichen Bewertungskriterien erhalten und gegen eine automatisierte Ablehnung kaum [5 ...] einlegen können. Datenschutzbehörden sowie Verbraucherschutzverbände [6 ...] deshalb darauf, dass bei folgenschweren Entscheidungen über Kredite, Arbeitsplätze oder Sozialleistungen stets eine qualifizierte Fachperson die Letztverantwortung behält.',
                marks: [
                  ['gegen eine automatisierte Ablehnung kaum', 'clue'],
                  ['einlegen können', 'answer'],
                  ['deshalb darauf, dass bei folgenschweren Entscheidungen', 'answer'],
                ],
              },
              {
                de: 'Zugleich müssen Entwicklerteams unabhängigen Prüfstellen geordneten Zugang zu den verwendeten Modellen und Datenquellen gewähren, damit verdeckte Verzerrungen frühzeitig [7 ...] werden können. Erst wenn Transparenz, klare Haftungsregeln und verlässliche menschliche Kontrolle verbindlich verankert sind, [8 ...] sich das gesellschaftliche Vertrauen in digitale Entscheidungshilfen dauerhaft sichern.',
                marks: [
                  ['damit verdeckte Verzerrungen frühzeitig', 'clue'],
                  ['werden können', 'answer'],
                  ['sich das gesellschaftliche Vertrauen in digitale Entscheidungshilfen dauerhaft sichern', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [1 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'greifen' },
              { key: 'b', label: 'b', text: 'holen' },
              { key: 'c', label: 'c', text: 'nehmen' },
              { key: 'd', label: 'd', text: 'kommen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Satzklammer-Verb („auf … zurückgreifen“)',
              en: 'Split-verb bracket (“auf … zurückgreifen”)',
              ne: 'छुट्टिने क्रियाको जोडी (“auf … zurückgreifen”)',
            },
            evidence: 'Immer mehr Behörden und Banken [1 ...] auf lernende Algorithmen zurück, um große Fallzahlen rascher abzuarbeiten.',
            explain: {
              en: 'Scan right to the separable prefix “zurück” plus preposition “auf”: only “auf etwas zurückgreifen” (fall back on / draw on) completes the exact C1 verb frame (a).',
              ne: 'वाक्यमा अलि पर रहेको “auf … zurück” हेर्नुहोस्: केवल “auf etwas zurückgreifen” (कुनै साधनको सहारा लिनु) मात्र ठ्याक्कै मिल्छ (a)।',
            },
          },
          {
            num: 2,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [2 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'erteilen' },
              { key: 'b', label: 'b', text: 'versprechen' },
              { key: 'c', label: 'c', text: 'beantragen' },
              { key: 'd', label: 'd', text: 'verleihen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bedeutungs- & Objekt-Passung',
              en: 'Verb-object meaning fit',
              ne: 'क्रिया र वस्तुको अर्थ मिलान',
            },
            evidence: 'Auf den ersten Blick [2 ...] solche Systeme eine nüchterne Objektivität, weil sie unabhängig von menschlicher Tagesform … arbeiten.',
            explain: {
              en: 'Systems “promise” (“versprechen”) cool objectivity at first glance (b). “Erteilen” fits permission/advice, “beantragen” means apply for, and “verleihen” requires a dative recipient.',
              ne: 'पहिलो नजरमा यस्ता प्रणालीले तटस्थ निष्पक्षताको वाचा (“versprechen”) गर्छन् (b); अरू तीन क्रियाको अर्थ र व्याकरण मिल्दैन।',
            },
          },
          {
            num: 3,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [3 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'stellen' },
              { key: 'b', label: 'b', text: 'führen' },
              { key: 'c', label: 'c', text: 'ziehen' },
              { key: 'd', label: 'd', text: 'bringen' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Funktionsverb-Falle („in Zweifel ziehen“ vs. „in Frage stellen“)',
              en: 'Fixed verb-noun trap (“in Zweifel ziehen” vs. “in Frage stellen”)',
              ne: 'निश्चित क्रिया-नाम जोडीको जाल (“in Zweifel ziehen”)',
            },
            evidence: 'Empirische Untersuchungen aus den vergangenen Jahren [3 ...] dieses Idealbild jedoch erheblich in Zweifel.',
            explain: {
              en: 'Classic C1 trap: “stellen” pairs with “in Frage”, never with “in Zweifel”. The fixed German phrase for casting doubt on something is strictly “etwas in Zweifel ziehen” (c).',
              ne: 'क्लासिक C1 जाल: “stellen” शब्द “in Frage” सँग आउँछ, “in Zweifel” सँग होइन। शङ्का उठाउनुको निश्चित रूप “etwas in Zweifel ziehen” हो (c)।',
            },
          },
          {
            num: 4,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [4 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'macht' },
              { key: 'b', label: 'b', text: 'hält' },
              { key: 'c', label: 'c', text: 'bringt' },
              { key: 'd', label: 'd', text: 'schreibt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Präfix-Verb am Satzende („fortschreiben“)',
              en: 'Clause-end prefix verb (“fortschreiben”)',
              ne: 'वाक्यको अन्त्यको उपसर्ग क्रिया (“fortschreiben”)',
            },
            evidence: 'Stammen diese Datensätze aus einer ungleichen Vergangenheit, [4 ...] die Software bestehende Benachteiligungen unbemerkt fort',
            explain: {
              en: 'Look ahead to the separable prefix “fort”: “etwas fortschreiben” (carry forward / perpetuate existing patterns) is high-level analytical German (d). “Fortbringen” means take away, while “fortmachen/forthalten” do not fit.',
              ne: 'अगाडि रहेको “fort” उपसर्ग हेर्नुहोस्: “etwas fortschreiben” (पुरानो प्रवृत्तिलाई निरन्तरता दिनु) सटीक C1 अभिव्यक्ति हो (d)।',
            },
          },
          {
            num: 5,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [5 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'Anspruch' },
              { key: 'b', label: 'b', text: 'Einspruch' },
              { key: 'c', label: 'c', text: 'Vorwurf' },
              { key: 'd', label: 'd', text: 'Einfluss' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Rechtssprache-Verbindung („Einspruch einlegen“)',
              en: 'Fixed legal phrase (“Einspruch einlegen”)',
              ne: 'कानुनी निश्चित जोडी (“Einspruch einlegen”)',
            },
            evidence: 'und gegen eine automatisierte Ablehnung kaum [5 ...] einlegen können.',
            explain: {
              en: 'With “gegen … einlegen”, only “Einspruch” forms the standard legal expression “gegen eine Entscheidung Einspruch einlegen” (file an objection/appeal, b). “Anspruch” pairs with “erheben”, “Vorwurf” with “erheben/machen”, and “Einfluss” with “ausüben/nehmen”.',
              ne: '“gegen … einlegen” सँग केवल “Einspruch” (पुनरावेदन वा आपत्ति दर्ता गर्नु) मात्र मिल्छ (b); बाँकी शब्द अरू क्रियासँग जान्छन्।',
            },
          },
          {
            num: 6,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [6 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'fordern' },
              { key: 'b', label: 'b', text: 'verlangen' },
              { key: 'c', label: 'c', text: 'mahnen' },
              { key: 'd', label: 'd', text: 'bestehen' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Präpositional-Anschluss („bestehen darauf, dass“)',
              en: 'Preposition lock (“bestehen darauf, dass”)',
              ne: 'प्रपोजिसन मिलान (“bestehen darauf, dass”)',
            },
            evidence: 'Datenschutzbehörden sowie Verbraucherschutzverbände [6 ...] deshalb darauf, dass bei folgenschweren Entscheidungen … stets eine qualifizierte Fachperson die Letztverantwortung behält.',
            explain: {
              en: 'The word “darauf” right after the gap decides everything: “fordern”, “verlangen”, and “mahnen” do NOT take “darauf” + dass-clause. Only “auf etwas bestehen” (“bestehen darauf, dass”) fits grammatically (d).',
              ne: 'खाली ठाउँपछिको “darauf” ले तुरुन्त उत्तर पक्का गर्छ: “fordern / verlangen / mahnen” सँग “darauf” लाग्दैन, केवल “bestehen darauf, dass” (अडान लिनु) मात्र शुद्ध हुन्छ (d)।',
            },
          },
          {
            num: 7,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [7 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'aufgedeckt' },
              { key: 'b', label: 'b', text: 'aufgestellt' },
              { key: 'c', label: 'c', text: 'aufgehoben' },
              { key: 'd', label: 'd', text: 'aufgetragen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Präfix-Verwechslung („auf-“ Familie)',
              en: 'Same-prefix verb mix-up (“auf-” family)',
              ne: 'एउटै उपसर्ग “auf-” भएका क्रियाको जाल',
            },
            evidence: 'damit verdeckte Verzerrungen frühzeitig [7 ...] werden können.',
            explain: {
              en: 'The clue “verdeckte Verzerrungen” (hidden biases) points straight to “aufdecken” (uncover/expose, a). “Aufstellen” means set up, “aufheben” cancel/keep, and “auftragen” apply/instruct.',
              ne: '“verdeckte Verzerrungen” (लुकेका पक्षपात) लाई बाहिर ल्याउन “aufgedeckt” (पर्दाफास गर्नु) ठ्याक्कै मिल्छ (a)।',
            },
          },
          {
            num: 8,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [8 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'bleibt' },
              { key: 'b', label: 'b', text: 'macht' },
              { key: 'c', label: 'c', text: 'lässt' },
              { key: 'd', label: 'd', text: 'gilt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Passiversatz-Konstruktion („sich sichern lassen“)',
              en: 'Passive-alternative structure (“lässt sich … sichern”)',
              ne: 'प्यासिभ विकल्प संरचना (“lässt sich … sichern”)',
            },
            evidence: 'Erst wenn Transparenz, klare Haftungsregeln und verlässliche menschliche Kontrolle verbindlich verankert sind, [8 ...] sich das gesellschaftliche Vertrauen in digitale Entscheidungshilfen dauerhaft sichern.',
            explain: {
              en: 'Look at “sich … sichern” at the end: “lässt sich + Infinitiv” is the classic C1 way to express “can be secured” (c). None of “bleibt”, “macht”, or “gilt” works with “sich + sichern”.',
              ne: '“sich … sichern” सँग “lässt” (सुरक्षित गर्न सकिन्छ) मात्र मिल्छ — यो C1 को प्रमुख प्यासिभ विकल्प संरचना हो (c)।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Fachtext / Studie (6 Absätze · 7 MC3-Aufgaben: Items 9–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Fachtext / Studie',
        suggestedMin: 20,
        directionsDe:
          'Sie lesen einen Wissenschaftsartikel über menschliche Organoide in der biomedizinischen Forschung und damit verbundene bioethische Fragen. Wählen Sie bei jeder Aufgabe (9–15) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Mini-Organe aus der Petrischale: Medizinischer Durchbruch und neue ethische Grenzfragen',
            subhead: 'Biomedizin & Ethik · Warum dreidimensionale Zellmodelle die Forschung verändern – und Recht wie Moral herausfordern',
            paragraphs: [
              {
                de: 'Jahrzehntelang galt der klassische Tierversuch in der präklinischen Arzneimittelentwicklung als kaum ersetzbare Pflichtstufe. Doch die ernüchternde Bilanz der Pharmaindustrie zeigt eine hartnäckige Schwachstelle: Ein Großteil vielversprechender Wirkstoffe, die bei Mäusen oder Ratten hervorragend anschlagen, scheitert später in klinischen Studien am Menschen oder löst unerwartete Nebenwirkungen aus. Da sich Stoffwechsel, Organaufbau und Genregulation zwischen Versuchstier und Mensch fundamental unterscheiden, rücken menschliche Organoide rasant in den Fokus. Aus körpereigenen Stammzellen gezüchtet, ordnen sich diese winzigen, wenige Millimeter großen Zellverbände eigenständig zu dreidimensionalen Strukturen an, die wesentliche Eigenschaften von Leber, Darm, Niere oder Netzhaut verblüffend genau nachbilden.',
                marks: [
                  ['scheitert später in klinischen Studien am Menschen oder löst unerwartete Nebenwirkungen aus', 'clue'],
                  ['Da sich Stoffwechsel, Organaufbau und Genregulation zwischen Versuchstier und Mensch fundamental unterscheiden', 'answer'],
                ],
              },
              {
                de: 'In ersten Forschungsberichten schwingt gelegentlich die Hoffnung mit, der konventionelle Tierversuch gehöre dank dieser Mini-Organe bald vollständig der Vergangenheit an. Führende Zellbiologinnen dämpfen solche Erwartungen allerdings spürbar. Ein isoliertes Leber- oder Darmorganoid verfügt weder über ein vollständiges Blutgefäßnetz noch über ein intaktes Immunsystem oder hormonelle Rückkopplungen aus anderen Körperregionen. Zwar verknüpfen moderne Multi-Organ-Chips bereits mehrere Gewebearten über winzige Flüssigkeitskanäle miteinander; komplexe Wechselwirkungen im gesamten Organismus – etwa systemische Entzündungsreaktionen – lassen sich damit bisher jedoch nur ausschnittsweise nachstellen.',
                marks: [
                  ['der konventionelle Tierversuch gehöre dank dieser Mini-Organe bald vollständig der Vergangenheit an', 'trap'],
                  ['verfügt weder über ein vollständiges Blutgefäßnetz noch über ein intaktes Immunsystem oder hormonelle Rückkopplungen aus anderen Körperregionen', 'answer'],
                ],
              },
              {
                de: 'Besonders lebhafte bioethische Debatten entzünden sich derzeit an sogenannten Gehirnorganoiden, die bei der Erforschung von Epilepsie, Demenz oder viralen Hirnschäden wertvolle Einblicke liefern. Frühe Modelle bestanden aus schlichten, unreifen Zellklumpen, denen jede Voraussetzung für Reizverarbeitung fehlte. Neuere Varianten werden jedoch zunehmend mit künstlichen Blutgefäßen versorgt, wachsen über viele Monate hinweg und lassen sich sogar mit lichtempfindlichen Netzhautzellen koppeln, sodass erste koordinierte elektrische Aktivitätsmuster messbar werden. Zwar betonen Neurowissenschaftler einhellig, dass heutige Modelle noch weit von echtem Bewusstsein entfernt sind; gleichwohl drängt sich die grundsätzliche Frage auf, ab welchem Reifegrad eine Vorstufe von Schmerz- oder Empfindungsfähigkeit nicht mehr sicher ausgeschlossen werden kann.',
                marks: [
                  ['heutige Modelle noch weit von echtem Bewusstsein entfernt sind', 'trap'],
                  ['ab welchem Reifegrad eine Vorstufe von Schmerz- oder Empfindungsfähigkeit nicht mehr sicher ausgeschlossen werden kann', 'answer'],
                ],
              },
              {
                de: 'Neben der Frage nach dem moralischen Status des Gewebes gerät auch die Herkunft der Zellen auf den Prüfstand. Grundlage vieler Organoide sind gewöhnliche Haut- oder Blutproben freiwilliger Spenderinnen und Spender, die in klinischen Biobanken lagern. Herkömmliche, einmalig unterschriebene Einwilligungserklärungen erweisen sich dabei zunehmend als unzureichend, weil Spendende zum Zeitpunkt der Abgabe kaum absehen können, ob aus ihren Zellen zehn Jahre später komplexe Nervengewebe gezüchtet oder lukrative Patente privater Firmen abgeleitet werden. Statt privatwirtschaftliche Forschung pauschal zu untersagen, werben Bioethikerinnen deshalb für eine „dynamische Einwilligung“: Über geschützte digitale Portale sollen Spenderinnen laufend verfolgen können, wofür ihre Proben eingesetzt werden, und einzelne Nutzungsarten jederzeit gezielt einschränken oder widerrufen dürfen.',
                marks: [
                  ['weil Spendende zum Zeitpunkt der Abgabe kaum absehen können, ob aus ihren Zellen zehn Jahre später komplexe Nervengewebe gezüchtet oder lukrative Patente privater Firmen abgeleitet werden', 'answer'],
                  ['Statt privatwirtschaftliche Forschung pauschal zu untersagen', 'trap'],
                  ['Über geschützte digitale Portale sollen Spenderinnen laufend verfolgen können, wofür ihre Proben eingesetzt werden, und einzelne Nutzungsarten jederzeit gezielt einschränken oder widerrufen dürfen', 'answer'],
                ],
              },
              {
                de: 'Auf rechtlicher Ebene hinkt die Regulierung dem rasanten Tempo der Labore deutlich hinterher. Während die Europäische Union sowohl den Tierschutz als auch den Umgang mit künstlicher Intelligenz in umfassenden Regelwerken neu gefasst hat, existiert für hochentwickelte menschliche Nervenorganoide bislang ein unübersichtlicher Flickenteppich aus unverbindlichen Empfehlungen einzelner Fachgesellschaften. Internationale Ethikkommissionen warnen davor, dieses Vakuum auf die leichte Schulter zu nehmen: Sollte ein skandalträchtiges Einzelexperiment das Vertrauen der Öffentlichkeit erschüttern, drohten überstürzte Pauschalverbote, die auch dringend benötigte Therapieforschung gegen bisher unheilbare neurodegenerative Erkrankungen um Jahre zurückwerfen könnten.',
                marks: [
                  ['Sollte ein skandalträchtiges Einzelexperiment das Vertrauen der Öffentlichkeit erschüttern, drohten überstürzte Pauschalverbote, die auch dringend benötigte Therapieforschung gegen bisher unheilbare neurodegenerative Erkrankungen um Jahre zurückwerfen könnten', 'answer'],
                ],
              },
              {
                de: 'Die Organoid-Forschung steht damit exemplarisch für die Ambivalenz moderner Biotechnologie. Auf der einen Seite eröffnet sie realistische Wege, die Zahl belastender Tierversuche langfristig zu senken und maßgeschneiderte Medikamente für einzelne Patientinnen direkt an deren eigenem Gewebe vorzutesten. Auf der anderen Seite zwingt sie Wissenschaft, Gesetzgebung und Gesellschaft dazu, transparente ethische Leitplanken auszuhandeln, bevor technische Machbarkeit vollendete Tatsachen schafft.',
                marks: [
                  ['eröffnet sie realistische Wege, die Zahl belastender Tierversuche langfristig zu senken und maßgeschneiderte Medikamente für einzelne Patientinnen direkt an deren eigenem Gewebe vorzutesten', 'answer'],
                  ['transparente ethische Leitplanken auszuhandeln, bevor technische Machbarkeit vollendete Tatsachen schafft', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 9,
            format: 'mc3',
            prompt: 'Welchen Hauptgrund nennt Absatz 1 für das starke Interesse der Arzneimittelforschung an menschlichen Organoiden?',
            options: [
              { key: 'a', label: 'a', text: 'Tierversuche sind für Pharmaunternehmen inzwischen gesetzlich vollständig verboten.' },
              { key: 'b', label: 'b', text: 'Ergebnisse aus Tierversuchen lassen sich wegen biologischer Unterschiede oft schlecht auf den Menschen übertragen.' },
              { key: 'c', label: 'c', text: 'Organoide kosten nur einen Bruchteil herkömmlicher chemischer Wirkstofftests.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Übertreibungs- & Nicht-gesagt-Falle',
              en: 'Overstatement & not-mentioned trap',
              ne: 'बढाइचढाइ र नभनिएको विवरणको जाल',
            },
            evidence: 'Ein Großteil vielversprechender Wirkstoffe, die bei Mäusen oder Ratten hervorragend anschlagen, scheitert später in klinischen Studien am Menschen … Da sich Stoffwechsel, Organaufbau und Genregulation zwischen Versuchstier und Mensch fundamental unterscheiden',
            explain: {
              en: 'Neither a legal ban on animal testing (a) nor cost figures (c) appear in Paragraph 1. Because mouse and human metabolism, organ structure, and gene regulation differ fundamentally, many promising drugs fail in human trials (b).',
              ne: 'अनुच्छेद १ मा कानुनी प्रतिबन्ध वा लागतको कुरा छैन; मुसा र मान्छेको मेटाबोलिजम र अङ्ग संरचना फरक हुनाले पशु परीक्षणको नतिजा मान्छेमा अक्सर नमिल्ने मुख्य कारण हो (b)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Warum können Organoide klassische Tierversuche laut Absatz 2 bislang nicht restlos ersetzen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil es technisch unmöglich ist, mehrere Gewebearten auf einem Chip miteinander zu verbinden.' },
              { key: 'b', label: 'b', text: 'Weil menschliche Stammzellen in Laboren bereits nach wenigen Stunden absterben.' },
              { key: 'c', label: 'c', text: 'Weil ihnen wesentliche Ganzkörper-Zusammenhänge wie ein vollwertiges Immunsystem und Blutgefäßnetz fehlen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Detail-Umkehrung (Multi-Organ-Chips)',
              en: 'Detail-reversal trap (multi-organ chips)',
              ne: 'विवरण उल्ट्याउने जाल',
            },
            evidence: 'Ein isoliertes Leber- oder Darmorganoid verfügt weder über ein vollständiges Blutgefäßnetz noch über ein intaktes Immunsystem oder hormonelle Rückkopplungen aus anderen Körperregionen.',
            explain: {
              en: 'Multi-organ chips ALREADY connect multiple tissue types (ruling out a), and Paragraph 3 shows models grow for many months (ruling out b). Organoids still lack full blood vessels, intact immune systems, and whole-body hormonal feedback (c).',
              ne: 'मल्टी-अर्गन चिपले धेरै तन्तु जोडिसकेको छ (a गलत) र कोषहरू महिनौँ बढ्छन् (b गलत); तर पूर्ण रक्तनली, रोग प्रतिरोधी प्रणाली र हर्मोनको समन्वय नपुगेकाले पूर्ण प्रतिस्थापन सम्भव छैन (c)।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Welche neue ethische Frage wirft die Weiterentwicklung von Gehirnorganoiden laut Absatz 3 auf?',
            options: [
              { key: 'a', label: 'a', text: 'Ab welchem Entwicklungsstand eine einfache Form von Empfindungs- oder Schmerzfähigkeit denkbar wäre.' },
              { key: 'b', label: 'b', text: 'Ob heutige Mini-Gehirne bereits ein voll ausgebildetes menschliches Bewusstsein besitzen.' },
              { key: 'c', label: 'c', text: 'Wie sich Gehirnorganoide künftig als Ersatzteile direkt in Patienten verpflanzen lassen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Abschwächung-vs.-Absolut-Falle',
              en: 'Hedged-threshold vs. extreme-claim trap',
              ne: 'सन्तुलित सीमा बनाम चरम दाबीको जाल',
            },
            evidence: 'Zwar betonen Neurowissenschaftler einhellig, dass heutige Modelle noch weit von echtem Bewusstsein entfernt sind; gleichwohl drängt sich die grundsätzliche Frage auf, ab welchem Reifegrad eine Vorstufe von Schmerz- oder Empfindungsfähigkeit nicht mehr sicher ausgeschlossen werden kann.',
            explain: {
              en: 'Neuroscientists agree today’s models are far from true consciousness (ruling out b), and transplantation (c) is never mentioned. The real question is at what maturity level a rudimentary precursor of pain or sensation could no longer be ruled out (a).',
              ne: 'अहिलेका मोडेल वास्तविक चेतनाभन्दा धेरै टाढा छन् (b गलत); मुख्य नैतिक प्रश्नचाहिँ कुन विकास चरणपछि पीडा वा अनुभूतिको प्रारम्भिक रूप नकार्न नसकिने हुन्छ भन्ने हो (a)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Welches Problem sieht Absatz 4 bei herkömmlichen Einwilligungserklärungen für Zellspenden?',
            options: [
              { key: 'a', label: 'a', text: 'Die Spenderinnen erhalten dafür keine ausreichend hohe finanzielle Bezahlung.' },
              { key: 'b', label: 'b', text: 'Spenderinnen können bei der einmaligen Unterschrift künftige Forschungs- und Patentzwecke kaum voraussehen.' },
              { key: 'c', label: 'c', text: 'Klinische Biobanken weigern sich grundsätzlich, Blut- oder Hautproben aufzubewahren.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ursache-Check (Biobanken)',
              en: 'Core-flaw check (one-time consent)',
              ne: 'मुख्य कमजोरी जाँच (एकपटकको मञ्जुरी)',
            },
            evidence: 'Herkömmliche, einmalig unterschriebene Einwilligungserklärungen erweisen sich dabei zunehmend als unzureichend, weil Spendende zum Zeitpunkt der Abgabe kaum absehen können, ob aus ihren Zellen zehn Jahre später komplexe Nervengewebe gezüchtet oder lukrative Patente privater Firmen abgeleitet werden.',
            explain: {
              en: 'Payment for donors (a) and biobank refusals (c) do not appear. One-time consent forms fall short because donors cannot foresee what neural tissues or corporate patents might be built from their cells a decade later (b).',
              ne: 'पैसा वा बायोब्याङ्कको अस्वीकारबारे केही छैन; एकपटक सही गर्दा दाताले १० वर्षपछि आफ्नो कोषबाट जटिल स्नायु तन्तु वा निजी पेटेन्ट बन्ला भनेर अनुमानै गर्न नसक्नु मुख्य समस्या हो (b)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Welche Lösung schlagen Bioethikerinnen in Absatz 4 für den Umgang mit Spenderzellen vor?',
            options: [
              { key: 'a', label: 'a', text: 'Ein laufendes digitales Beteiligungsmodell, über das Spendende die Verwendung ihrer Proben steuern können.' },
              { key: 'b', label: 'b', text: 'Ein ausnahmsloses Verbot jeder Zusammenarbeit zwischen Biobanken und privaten Firmen.' },
              { key: 'c', label: 'c', text: 'Die Pflicht, sämtliche gespeicherten Zellproben nach genau zwölf Monaten zu vernichten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kontrast-Köder („Statt … pauschal zu untersagen“)',
              en: 'Rejected-ban decoy (“Statt … pauschal zu untersagen”)',
              ne: 'अस्वीकार गरिएको प्रतिबन्धको जाल',
            },
            evidence: 'Statt privatwirtschaftliche Forschung pauschal zu untersagen, werben Bioethikerinnen deshalb für eine „dynamische Einwilligung“: Über geschützte digitale Portale sollen Spenderinnen laufend verfolgen können, wofür ihre Proben eingesetzt werden, und einzelne Nutzungsarten jederzeit gezielt einschränken oder widerrufen dürfen.',
            explain: {
              en: 'A blanket ban on private-sector research (b) is explicitly rejected (“Statt … pauschal zu untersagen”), and a 12-month destruction rule (c) is invented. They advocate dynamic digital consent so donors can track and limit uses anytime (a).',
              ne: 'निजी अनुसन्धानमा पूर्ण प्रतिबन्ध लगाउने विचार सिधै अस्वीकार गरिएको छ (b गलत); बरु सुरक्षित डिजिटल पोर्टलमार्फत दाताले निरन्तर अनुगमन र नियन्त्रण गर्न मिल्ने प्रणाली सुझाइएको छ (a)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Welche Gefahr befürchten internationale Ethikkommissionen laut Absatz 5 angesichts fehlender verbindlicher Regeln?',
            options: [
              { key: 'a', label: 'a', text: 'Die Europäische Union könnte das bestehende Tierschutzrecht wieder abschaffen.' },
              { key: 'b', label: 'b', text: 'Europäische Fachgesellschaften könnten ihre gesamte Grundlagenforschung ins Ausland verlagern.' },
              { key: 'c', label: 'c', text: 'Ein einzelner Skandal könnte das öffentliche Vertrauen zerstören und überstürzte Verbote auch für wertvolle Therapieforschung auslösen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kausalketten-Check (Skandal → Pauschalverbot)',
              en: 'Cause-effect chain (scandal → hasty ban)',
              ne: 'कारण-परिणाम शृङ्खला (विवाद → हतारको प्रतिबन्ध)',
            },
            evidence: 'Sollte ein skandalträchtiges Einzelexperiment das Vertrauen der Öffentlichkeit erschüttern, drohten überstürzte Pauschalverbote, die auch dringend benötigte Therapieforschung gegen bisher unheilbare neurodegenerative Erkrankungen um Jahre zurückwerfen könnten.',
            explain: {
              en: 'EU animal welfare law is only mentioned as a contrast to regulatory gaps in organoids (ruling out a), and moving labs abroad (b) is never mentioned. Commissions fear one scandal could spark hasty blanket bans stalling vital therapy research (c).',
              ne: 'पशु संरक्षण कानुन त केवल तुलनाका लागि आएको हो (a गलत); आयोगको डर के हो भने एउटै विवादास्पद प्रयोगले जनविश्वास टुट्दा हतारमा लाग्ने प्रतिबन्धले गम्भीर रोगको औषधि अनुसन्धानसमेत वर्षौँ पछि धकेलिन्छ (c)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wie lässt sich die Gesamthaltung des Artikels gegenüber der Organoid-Forschung treffend zusammenfassen?',
            options: [
              { key: 'a', label: 'a', text: 'Er hält Organoide für eine gefährliche Fehlentwicklung, die sofort gestoppt werden sollte.' },
              { key: 'b', label: 'b', text: 'Er anerkennt ihre großen medizinischen Chancen, fordert aber rechtzeitig klare ethische und rechtliche Grenzen.' },
              { key: 'c', label: 'c', text: 'Er sieht keinerlei ethischen Handlungsbedarf, solange Tierversuche zahlenmäßig abnehmen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Autorhaltung-vs.-Extremposition',
              en: 'Author-stance vs. extreme-options trap',
              ne: 'लेखकको सन्तुलित धारणा बनाम चरम विकल्प',
            },
            evidence: 'Die Organoid-Forschung steht damit exemplarisch für die Ambivalenz moderner Biotechnologie. Auf der einen Seite eröffnet sie realistische Wege … Auf der anderen Seite zwingt sie Wissenschaft, Gesetzgebung und Gesellschaft dazu, transparente ethische Leitplanken auszuhandeln',
            explain: {
              en: 'C1 academic texts almost always reject extreme all-good (c) or all-bad (a) verdicts. Paragraph 6 explicitly highlights the dual nature: big medical promise paired with urgent need for proactive ethical and legal guardrails (b).',
              ne: 'C1 लेखहरू प्रायः एकतर्फी हुँदैनन्; अनुच्छेद ६ ले चिकित्सा क्षेत्रमा ठूलो सम्भावना रहेको स्वीकार्दै प्राविधिक प्रयोग अगाडि बढ्नुअघि नै स्पष्ट नैतिक र कानुनी सीमा तय गर्नुपर्ने सन्तुलित निष्कर्ष दिन्छ (b)।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Text rekonstruieren (8 Lücken [16]–[23] · 10 Sätze a–j)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Text rekonstruieren',
        suggestedMin: 20,
        directionsDe:
          'Sie lesen eine Reportage über die kommunale Wärmewende und den Umbau europäischer Fernwärmenetze. Aus dem Text wurden acht Sätze entfernt. Ordnen Sie jeder Lücke ([16]–[23]) den passenden Satz (a–j) zu. Zwei Sätze bleiben übrig. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel-Lücke [0]: „Viele Städte stehen beim Klimaschutz vor einer doppelten Aufgabe. [0] Während Windräder weithin sichtbar sind, spielt sich die Wärmewende meist unsichtbar unter dem Asphalt ab.“',
          options: [
            { key: 'a', label: 'a', text: 'Sie müssen nicht nur sauberen Strom erzeugen, sondern auch Millionen Wohnungen klimafreundlich beheizen.' },
            { key: 'b', label: 'b', text: 'Aus diesem Grund verzichten die meisten Gemeinden künftig komplett auf isolierte Fernwärmeleitungen.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wärme aus der Tiefe: Wie europäische Städte ihre Heiznetze neu erfinden',
            subhead: 'Energiewende vor Ort · Zwischen Geothermie, Großspeichern und offenen Baustellen',
            paragraphs: [
              {
                de: 'Lange Zeit stand bei der europäischen Energiewende fast ausschließlich der Ausbau von Wind- und Solarkraftwerken im Scheinwerferlicht. Inzwischen rückt jedoch zunehmend der Wärmesektor ins Zentrum der Klimapolitik. [16] Wer die verbindlichen Klimaziele erreichen will, kommt an einer raschen Abkehr von fossilen Öl- und Gasheizungen deshalb nicht vorbei.',
                marks: [
                  ['rückt jedoch zunehmend der Wärmesektor ins Zentrum der Klimapolitik', 'clue'],
                  ['an einer raschen Abkehr von fossilen Öl- und Gasheizungen', 'answer'],
                ],
              },
              {
                de: 'Eine einzige Patentlösung existiert für diese Mammutaufgabe allerdings nicht. [17] So fördert München bereits seit Jahren über hundert Grad heißes Thermalwasser aus mehreren tausend Metern Tiefe, während norddeutsche Hafenstädte erfolgreich Großwärmepumpen nutzen, die Flusswasser als Energiequelle erschließen. Entscheidend ist, dass jede Kommune ihre geologischen und industriellen Standortvorteile klug kombiniert.',
                marks: [
                  ['Eine einzige Patentlösung existiert für diese Mammutaufgabe allerdings nicht', 'clue'],
                  ['So fördert München bereits seit Jahren über hundert Grad heißes Thermalwasser', 'answer'],
                ],
              },
              {
                de: 'Der Ausbau solcher modernen Fernwärmenetze stellt die Kommunen jedoch vor gewaltige finanzielle und praktische Hürden. Allein die vorbereitenden Tiefenbohrungen, Pumpstationen und wärmegedämmten Verteilrohre verschlingen rasch zweistellige Millionenbeträge, bevor die erste Wohnung angeschlossen wird. [18] Bund und Länder greifen daher zunehmend mit staatlichen Ausfallbürgschaften und zinsgünstigen Krediten ein, um das Risiko fehlgeschlagener Bohrungen abzufedern.',
                marks: [
                  ['verschlingen rasch zweistellige Millionenbeträge, bevor die erste Wohnung angeschlossen wird', 'clue'],
                  ['Bund und Länder greifen daher zunehmend mit staatlichen Ausfallbürgschaften und zinsgünstigen Krediten ein', 'answer'],
                ],
              },
              {
                de: 'Doch nicht nur die Finanzierung erfordert einen langen Atem – auch die Bauarbeiten selbst verlangen Städten viel Geduld ab. Um tausende Gebäude an ein zentrales Netz anzubinden, müssen kilometerlange Straßenabschnitte über Monate hinweg aufgegraben werden. [19] Anwohnerinnen und Gewerbetreibende müssen deshalb spürbaren Baulärm, Umleitungen und zeitweise gesperrte Parkplätze in Kauf nehmen, was kommunale Planer vor heikle Kommunikationsaufgaben stellt.',
                marks: [
                  ['müssen kilometerlange Straßenabschnitte über Monate hinweg aufgegraben werden', 'clue'],
                  ['Anwohnerinnen und Gewerbetreibende müssen deshalb spürbaren Baulärm, Umleitungen und zeitweise gesperrte Parkplätze in Kauf nehmen', 'answer'],
                ],
              },
              {
                de: 'Dort, wo der Umbau bereits fortgeschritten ist, zeigen sich jedoch handfeste wirtschaftliche Vorteile für die gesamte Region. Statt weiterhin Milliardenbeträge für importiertes Erdgas auszugeben, bleibt ein großer Teil der Wertschöpfung in den lokalen Netzen. [20] [21] Auf diese Weise dämpfen moderne Wärmenetze nicht nur die langfristigen Heizkosten, sondern entlasten zugleich das überregionale Stromnetz in windreichen Nächten.',
                marks: [
                  ['bleibt ein großer Teil der Wertschöpfung in den lokalen Netzen', 'clue'],
                  ['dämpfen moderne Wärmenetze nicht nur die langfristigen Heizkosten, sondern entlasten zugleich das überregionale Stromnetz', 'answer'],
                ],
              },
              {
                de: 'Ein Schlüssel für den Erfolg bleibt schließlich die neue kommunale Wärmeplanung, mit der Städte verbindlich darlegen sollen, welche Viertel künftig ein Fernwärmenetz erhalten und wo individuelle Lösungen sinnvoller sind. [22] Zahlreiche Rathäuser richten deshalb offene Beratungsbüros ein und veröffentlichen straßengenaue Onlinekarten, damit Familien ihre Heizungsmodernisierung rechtzeitig und ohne böse Überraschungen planen können. Der Umbau im Untergrund liefert zwar selten spektakuläre Bilder, entscheidet aber maßgeblich über bezahlbares Wohnen in den kommenden Jahrzehnten. [23] Nicht zuletzt profitieren davon auch regionale Handwerksbetriebe und zukunftssichere Arbeitsplätze vor Ort.',
                marks: [
                  ['welche Viertel künftig ein Fernwärmenetz erhalten und wo individuelle Lösungen sinnvoller sind', 'clue'],
                  ['Zahlreiche Rathäuser richten deshalb offene Beratungsbüros ein und veröffentlichen straßengenaue Onlinekarten', 'answer'],
                  ['entscheidet aber maßgeblich über bezahlbares Wohnen in den kommenden Jahrzehnten', 'clue'],
                  ['Nicht zuletzt profitieren davon auch regionale Handwerksbetriebe', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Aus Angst vor leichten Erderschütterungen haben sämtliche europäischen Regierungen Tiefenbohrungen inzwischen per Gesetz vollständig verboten.',
              },
              {
                key: 'b',
                de: 'Diese hohen Anfangsinvestitionen übersteigen allerdings häufig die finanziellen Spielräume kleinerer und mittlerer Stadtwerke.',
              },
              {
                key: 'c',
                de: 'Der Grund dafür liegt auf der Hand: Über die Hälfte des gesamten Endenergieverbrauchs entfällt hierzulande nicht auf Strom oder Verkehr, sondern auf Raumwärme und Prozesshitze.',
              },
              {
                key: 'd',
                de: 'Hinzu kommt, dass riesige gedämmte Warmwasserspeicher überschüssigen Windstrom in Zeiten hoher Erzeugung über Wochen hinweg zwischenlagern können.',
              },
              {
                key: 'e',
                de: 'Gerade in dicht bebauten Altstadtvierteln stoßen die Baukolonnen dabei auf ein enges Geflecht aus historischen Leitungen, Kellern und geschützten Baumbeständen.',
              },
              {
                key: 'f',
                de: 'Zudem zeigen aktuelle Praxisberichte, dass moderne Wärmepumpen technisch ausschließlich in frisch errichteten Neubauten mit Fußbodenheizung funktionieren.',
              },
              {
                key: 'g',
                de: 'Stattdessen setzen viele Metropolen auf einen vielseitigen Mix aus tiefer Erdwärme, Flusswärmepumpen und ungenutzter Abwärme aus Rechenzentren.',
              },
              {
                key: 'h',
                de: 'Ohne frühzeitige Information über künftige Anschlussfristen und voraussichtliche Tarife wächst bei Hauseigentümern jedoch rasch die Verunsicherung.',
              },
              {
                key: 'i',
                de: 'Besonders wirkungsvoll erwies sich dabei die Einspeisung ohnehin anfallender Industriewärme, die früher ungenutzt über Kühltürme an die Luft abgegeben wurde.',
              },
              {
                key: 'j',
                de: 'Gelingt dieses Zusammenspiel aus technischer Vielfalt, fairer Kostenverteilung und verlässlicher Planung, könnten städtische Wärmenetze zum stillen Rückgrat der Energiewende werden.',
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [16]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Begründungs-Brücke („Der Grund dafür … deshalb“)',
              en: 'Reason-to-result bridge (“Der Grund dafür … deshalb”)',
              ne: 'कारण-परिणाम पुल (“Der Grund dafür … deshalb”)',
            },
            evidence: 'Inzwischen rückt jedoch zunehmend der Wärmesektor ins Zentrum der Klimapolitik. [16] Wer die verbindlichen Klimaziele erreichen will, kommt an einer raschen Abkehr von fossilen Öl- und Gasheizungen deshalb nicht vorbei.',
            explain: {
              en: '“Der Grund dafür” in c explains why the heating sector moved to center stage (over half of total final energy goes to heating), which directly unlocks “deshalb” in the next sentence.',
              ne: 'वाक्य c को “Der Grund dafür” ले ताप क्षेत्र किन केन्द्रमा आयो भन्ने कारण (आधाभन्दा बढी ऊर्जा तापमा खपत हुन्छ) खुलाउँछ र लगत्तै आउने “deshalb” सँग जोडिन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [17]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Kontrast-zu-Beispiel-Kette („nicht … Stattdessen … So“)',
              en: 'Contrast-to-example chain (“nicht … Stattdessen … So”)',
              ne: 'अभावबाट विकल्प र उदाहरणको क्रम',
            },
            evidence: 'Eine einzige Patentlösung existiert für diese Mammutaufgabe allerdings nicht. [17] So fördert München bereits seit Jahren über hundert Grad heißes Thermalwasser … während norddeutsche Hafenstädte erfolgreich Großwärmepumpen nutzen',
            explain: {
              en: '“Stattdessen” in g directly contrasts “Eine einzige Patentlösung existiert … nicht” with a diverse mix (deep geothermal, river heat pumps, data-center waste heat), which “So fördert München … während Hafenstädte” illustrates right after.',
              ne: 'एउटै रामबाण उपाय छैन भन्ने वाक्यपछि वाक्य g ले “Stattdessen” भन्दै बहुविध मिश्रण (गहिरो भूतापीय, नदी हिट पम्प) ल्याउँछ, जसको उदाहरण तुरुन्त “So fördert München…” ले दिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [18]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Demonstrativ-Referenz („Diese hohen Anfangsinvestitionen“)',
              en: 'Back-pointer match (“Diese hohen Anfangsinvestitionen”)',
              ne: 'अघिल्लो खर्च समात्ने संकेत शब्द',
            },
            evidence: 'verschlingen rasch zweistellige Millionenbeträge, bevor die erste Wohnung angeschlossen wird. [18] Bund und Länder greifen daher zunehmend mit staatlichen Ausfallbürgschaften und zinsgünstigen Krediten ein',
            explain: {
              en: '“Diese hohen Anfangsinvestitionen” in b picks up the tens of millions spent before the first home connects, and “übersteigen … die finanziellen Spielräume” explains “daher” (federal/state guarantees and loans) right after. Trap a mentions drilling too, but contradicts the whole article by claiming a total ban.',
              ne: 'वाक्य b को “Diese hohen Anfangsinvestitionen” ले अघिल्लो करोडौँको सुरुवाती खर्च समात्छ र त्यसपछिको सरकारी ऋण/ग्यारेन्टी (“daher”) लाई जोडिदिन्छ। वाक्य a चाहिँ लेखकै विरुद्ध जाने गलत जाल हो।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [19]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Kontext-Verweis („dabei“ = beim Aufgraben)',
              en: 'Action link (“dabei” = while digging up streets)',
              ne: 'कार्य-सन्दर्भ जडान (“dabei”)',
            },
            evidence: 'müssen kilometerlange Straßenabschnitte über Monate hinweg aufgegraben werden. [19] Anwohnerinnen und Gewerbetreibende müssen deshalb spürbaren Baulärm, Umleitungen und zeitweise gesperrte Parkplätze in Kauf nehmen',
            explain: {
              en: '“Dabei” in e links directly to digging up kilometers of streets (crews hit old pipes, cellars, and trees in dense historic centers), seamlessly leading into noise, detours, and closures for residents and shops.',
              ne: 'वाक्य e को “dabei” सडक खन्ने कामसँग सिधै जोडिन्छ — पुरानो सहरमुनि पुराना पाइप र बेसमेन्ट भेटिँदा बासिन्दा र पसलेले लामो समय हल्ला र बाटो बन्द सहनुपर्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [20]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'i',
            trapTag: {
              de: 'Doppel-Lücken-Reihenfolge ([20] vor [21] „Hinzu kommt“)',
              en: 'Double-gap sequence ([20] before [21] “Hinzu kommt”)',
              ne: 'दोहोरो खाली ठाउँको क्रम ([20] पहिला, अनि [21] “Hinzu kommt”)',
            },
            evidence: 'bleibt ein großer Teil der Wertschöpfung in den lokalen Netzen. [20] [21] Auf diese Weise dämpfen moderne Wärmenetze nicht nur die langfristigen Heizkosten, sondern entlasten zugleich das überregionale Stromnetz',
            explain: {
              en: 'In a double gap ([20] [21]), check the order carefully: i introduces the first concrete local efficiency win (capturing industrial waste heat), so d (“Hinzu kommt…”) can add the second factor (storing excess wind power) right before “entlasten zugleich das überregionale Stromnetz”.',
              ne: 'लगातार दुई खाली ठाउँ ([20] [21]) मा क्रम ध्यान दिनुहोस्: पहिले वाक्य i ले उद्योगको खेर जाने तातो जोड्ने पहिलो उपाय दिन्छ, अनि बल्ल [21] मा “Hinzu kommt” (d) ले दोस्रो उपाय थप्छ।',
            },
          },
          {
            num: 21,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [21]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Vorwärts-Brücke (Windstrom → Stromnetz)',
              en: 'Forward link (“überschüssigen Windstrom” → “Stromnetz”)',
              ne: 'अगाडिको वाक्य जोड्ने संकेत (हावा बिजुली → ग्रिड)',
            },
            evidence: '[20] [21] Auf diese Weise dämpfen moderne Wärmenetze nicht nur die langfristigen Heizkosten, sondern entlasten zugleich das überregionale Stromnetz in windreichen Nächten.',
            explain: {
              en: 'Sentence d adds (“Hinzu kommt”) thermal water tanks storing surplus wind electricity, which is the ONLY sentence explaining the forward reference “entlasten zugleich das überregionale Stromnetz in windreichen Nächten”.',
              ne: 'वाक्य d मा अतिरिक्त हावा-बिजुलीलाई तातो पानीको ट्याङ्कीमा जम्मा गर्ने कुरा छ, जसले लगत्तै आउने “उच्च हावा चल्ने रातमा विद्युत् ग्रिडमा चाप घटाउने” वाक्यलाई ठ्याक्कै जोड्छ।',
            },
          },
          {
            num: 22,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [22]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Problem-Lösung-Brücke (Verunsicherung → deshalb Beratungsbüros)',
              en: 'Problem-to-solution bridge (uncertainty → advisory offices)',
              ne: 'समस्या-समाधान जडान (अन्योल → परामर्श केन्द्र)',
            },
            evidence: 'welche Viertel künftig ein Fernwärmenetz erhalten und wo individuelle Lösungen sinnvoller sind. [22] Zahlreiche Rathäuser richten deshalb offene Beratungsbüros ein und veröffentlichen straßengenaue Onlinekarten',
            explain: {
              en: 'Sentence h warns that without early info on deadlines and tariffs, homeowners quickly grow uncertain — directly explaining why (“deshalb”) city halls open advisory offices and street-level maps right after [22].',
              ne: 'समयमै मिति र दरबारे सूचना नपाउँदा घरधनीमा अन्योल बढ्छ भन्ने वाक्य h ले लगत्तै नगरपालिकाहरूले किन (“deshalb”) परामर्श कार्यालय र अनलाइन नक्सा खोल्दै छन् भन्ने स्पष्ट पार्छ।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [23]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'j',
            trapTag: {
              de: 'Schluss-Synthese („Gelingt dieses Zusammenspiel … davon“)',
              en: 'Closing synthesis (“Gelingt dieses Zusammenspiel … davon”)',
              ne: 'अन्तिम निष्कर्ष जडान (“Zusammenspiel … davon”)',
            },
            evidence: 'entscheidet aber maßgeblich über bezahlbares Wohnen in den kommenden Jahrzehnten. [23] Nicht zuletzt profitieren davon auch regionale Handwerksbetriebe und zukunftssichere Arbeitsplätze vor Ort.',
            explain: {
              en: 'Sentence j pulls all three threads of the article together (technical variety, fair costs, reliable planning) into a closing verdict, and “davon” in the final line refers straight back to successful urban heating networks.',
              ne: 'वाक्य j ले पूरै लेखका तीन पक्ष (प्राविधिक विविधता, न्यायोचित खर्च र भरपर्दो योजना) लाई एउटै निष्कर्षमा समेट्छ, अनि अन्तिम वाक्यको “davon” त्यही सफल प्रणालीसँग जोडिन्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Standpunkte verorten (4 Fachtexte a–d · Items 24–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Standpunkte verorten',
        suggestedMin: 15,
        directionsDe:
          'Sie lesen in einer Fachzeitschrift vier kurze Stellungnahmen (a–d) von Wissenschaftlerinnen und Wissenschaftlern zur Zukunft der Hochschulen im digitalen Wandel. Ordnen Sie jeder Aussage (24–30) den passenden Text (a, b, c oder d) zu. Jeder Text kann auch mehrfach gewählt werden.',
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Fachtexte (a–d)',
            cards: [
              {
                key: 'a',
                title: 'Prof. Dr. Ulrike Reimann (Hochschuldidaktik, Tübingen)',
                de: 'Seit der Bologna-Reform droht das Studium vielerorts zu einem gehetzten Punktesammeln zu verkommen, das kaum Raum für vertiefte Lektüre lässt. Ich stehe dem derzeitigen Trend zu immer kleiner zerstückelten Kurzmodulen daher ausgesprochen skeptisch gegenüber: Wer komplexe Theorien nur noch in dreiwöchigen Häppchen abhakt, erwirbt selten ein tragfähiges fachliches Fundament. Erstaunlich produktiv erlebe ich hingegen digitale KI-Tutoren im freien Selbststudium. Solange solche Systeme strikt außerhalb benoteter Prüfungen eingesetzt werden, bieten sie gerade unsicheren Studierenden einen geduldigen Gesprächspartner, um Argumente vor dem Seminar durchzuspielen.',
                marks: [
                  ['stehe dem derzeitigen Trend zu immer kleiner zerstückelten Kurzmodulen daher ausgesprochen skeptisch gegenüber: Wer komplexe Theorien nur noch in dreiwöchigen Häppchen abhakt, erwirbt selten ein tragfähiges fachliches Fundament', 'answer'],
                  ['Solange solche Systeme strikt außerhalb benoteter Prüfungen eingesetzt werden, bieten sie gerade unsicheren Studierenden einen geduldigen Gesprächspartner', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Dr. Karim Benali (Techniksoziologie, Zürich)',
                de: 'Daten- und KI-Kompetenz gilt an vielen Fakultäten noch immer als Spezialgebiet der Informatik. Diese Engführung halte ich für fatal: Ob in der Medizin, den Rechtswissenschaften oder den Geisteswissenschaften – künftig arbeiten Absolventinnen aller Disziplinen mit algorithmischen Werkzeugen. Pflichtveranstaltungen, in denen Studierende sämtlicher Fächer lernen, statistische Verzerrungen und blinde Flecken digitaler Modelle zu hinterfragen, sind deshalb längst überfällig. Zugleich sollten Hochschulen ihre Haushaltsmittel nicht dauerhaft in geschlossene Lizenzen privater Plattformanbieter stecken, sondern gemeinsam offene, öffentlich kontrollierte KI-Infrastrukturen für Lehre und Forschung aufbauen.',
                marks: [
                  ['Pflichtveranstaltungen, in denen Studierende sämtlicher Fächer lernen, statistische Verzerrungen und blinde Flecken digitaler Modelle zu hinterfragen, sind deshalb längst überfällig', 'answer'],
                  ['nicht dauerhaft in geschlossene Lizenzen privater Plattformanbieter stecken, sondern gemeinsam offene, öffentlich kontrollierte KI-Infrastrukturen für Lehre und Forschung aufbauen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Prof. Dr. Sabine Falkner (Wissenschaftsökonomie, Wien)',
                de: 'Wer die Zukunftsfähigkeit der Hochschulen sichern will, muss vor allem über ihre Finanzierungsarchitektur sprechen. Über die letzten zwei Jahrzehnte wurden reguläre Grundhaushalte real kaum ausgebaut, während die Abhängigkeit von kurzfristigen Drittmitteln aus Industrie und Stiftungen stetig wuchs. Die Folgen liegen offen zutage: Forschungsthemen orientieren sich zunehmend an rasch verwertbaren Ergebnissen, und der wissenschaftliche Nachwuchs hangelt sich von einem befristeten Projektvertrag zum nächsten. Nur eine verlässliche staatliche Grundfinanzierung in Verbindung mit transparenten Transferstellen schützt ergebnisoffene Grundlagenforschung und schafft endlich faire Karrierewege.',
                marks: [
                  ['Abhängigkeit von kurzfristigen Drittmitteln aus Industrie und Stiftungen stetig wuchs', 'clue'],
                  ['und der wissenschaftliche Nachwuchs hangelt sich von einem befristeten Projektvertrag zum nächsten', 'answer'],
                  ['verlässliche staatliche Grundfinanzierung', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Dr. Lukas Reinhardt (Bildungsphilosophie, Basel)',
                de: 'Immer lauter fordern Wirtschaftsverbände, Studiengänge passgenau auf die aktuellen Anforderungsprofile des Arbeitsmarktes zuzuschneiden. Genau diese kurzfristige Verwertungslogik halte ich jedoch für kurzsichtig, weil rein anwendungsorientierte Fertigkeiten im raschen Technikwandel oft schon nach fünf Jahren veralten. Hochschulen sollten wieder stärker ein verpflichtendes fächerübergreifendes Orientierungsjahr pflegen: Denn drängende Zukunftsfragen – von der Bioethik über den Klimaschutz bis zur Regulierung lernender Systeme – lassen sich niemals aus dem engen Blickwinkel einer einzelnen Fachdisziplin lösen. Grenzüberschreitende europäische Hochschulverbünde bieten hierfür ideale Lernräume.',
                marks: [
                  ['Genau diese kurzfristige Verwertungslogik halte ich jedoch für kurzsichtig', 'answer'],
                  ['ein verpflichtendes fächerübergreifendes Orientierungsjahr pflegen: Denn drängende Zukunftsfragen – von der Bioethik über den Klimaschutz bis zur Regulierung lernender Systeme – lassen sich niemals aus dem engen Blickwinkel einer einzelnen Fachdisziplin lösen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 24,
            format: 'match',
            prompt: 'Welche Person verlangt verbindliche Kurse für alle Studienfächer, um statistische Fehler digitaler Modelle kritisch erkennen zu können?',
            options: [
              { key: 'a', label: 'a', text: 'Prof. Dr. Ulrike Reimann' },
              { key: 'b', label: 'b', text: 'Dr. Karim Benali' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Falkner' },
              { key: 'd', label: 'd', text: 'Dr. Lukas Reinhardt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Pflichtfach-vs.-Orientierungsjahr-Falle (b vs. d)',
              en: 'Mandatory data-bias course vs. interdisciplinary year trap (b vs. d)',
              ne: 'अनिवार्य डाटा-जाँच कोर्स बनाम बहुविषय वर्षको जाल (b बनाम d)',
            },
            evidence: 'Pflichtveranstaltungen, in denen Studierende sämtlicher Fächer lernen, statistische Verzerrungen und blinde Flecken digitaler Modelle zu hinterfragen, sind deshalb längst überfällig.',
            explain: {
              en: 'Dr. Reinhardt (d) recommends a general interdisciplinary year, whereas Dr. Benali (b) specifically calls for mandatory classes across every discipline to spot statistical bias and blind spots in digital models.',
              ne: 'Dr. Reinhardt (d) सामान्य बहुविषय वर्षको कुरा गर्छन्, तर Dr. Benali (b) ले सबै विषयका विद्यार्थीलाई डिजिटल मोडेलको तथ्याङ्कीय पक्षपात चिन्न अनिवार्य कक्षा चाहिन्छ भन्छन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer befürchtet, dass stark zerstückelte Kurzmodule ein solides fachliches Verständnis verhindern?',
            options: [
              { key: 'a', label: 'a', text: 'Prof. Dr. Ulrike Reimann' },
              { key: 'b', label: 'b', text: 'Dr. Karim Benali' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Falkner' },
              { key: 'd', label: 'd', text: 'Dr. Lukas Reinhardt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Metapher-Erkennung („dreiwöchige Häppchen“)',
              en: 'Metaphor match (“dreiwöchige Häppchen” = bite-sized chunks)',
              ne: 'रूपक मिलान (“dreiwöchige Häppchen”)',
            },
            evidence: 'Ich stehe dem derzeitigen Trend zu immer kleiner zerstückelten Kurzmodulen daher ausgesprochen skeptisch gegenüber: Wer komplexe Theorien nur noch in dreiwöchigen Häppchen abhakt, erwirbt selten ein tragfähiges fachliches Fundament.',
            explain: {
              en: 'Prof. Reimann (a) directly criticizes fragmented short modules (“zerstückelten Kurzmodulen / dreiwöchigen Häppchen”) for undermining a solid disciplinary foundation (“tragfähiges fachliches Fundament”).',
              ne: 'Prof. Reimann (a) ले स-साना टुक्रामा बाँडिएका छोटो मोड्युलले बलियो विषयगत आधार बन्न दिँदैन भन्दै स्पष्ट चिन्ता जनाउँछिन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Welche Autorin bringt unsichere Arbeitsverträge junger Forschender eng mit kurzfristigen Projektgeldern in Verbindung?',
            options: [
              { key: 'a', label: 'a', text: 'Prof. Dr. Ulrike Reimann' },
              { key: 'b', label: 'b', text: 'Dr. Karim Benali' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Falkner' },
              { key: 'd', label: 'd', text: 'Dr. Lukas Reinhardt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Finanzierungs-Fokus (b vs. c)',
              en: 'Budget-topic trap (IT licensing b vs. research contracts c)',
              ne: 'बजेट विषयको जाल (IT लाइसेन्स b बनाम अनुसन्धान करार c)',
            },
            evidence: 'während die Abhängigkeit von kurzfristigen Drittmitteln aus Industrie und Stiftungen stetig wuchs. Die Folgen liegen offen zutage: … der wissenschaftliche Nachwuchs hangelt sich von einem befristeten Projektvertrag zum nächsten.',
            explain: {
              en: 'Both b and c mention university budgets, but only Prof. Falkner (c) connects growing dependence on short-term external grants (“Drittmitteln”) directly to young scholars bouncing from one temporary contract to the next.',
              ne: 'b र c दुवैमा बजेटको कुरा भए पनि केवल Prof. Falkner (c) ले छोटो अवधिको बाह्य अनुदानमाथिको निर्भरताले युवा शोधकर्तालाई अस्थायी करारमा अड्काएको बताउँछिन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer lehnt eine zu enge Ausrichtung von Studiengängen auf sofort verwertbare Berufskenntnisse ab?',
            options: [
              { key: 'a', label: 'a', text: 'Prof. Dr. Ulrike Reimann' },
              { key: 'b', label: 'b', text: 'Dr. Karim Benali' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Falkner' },
              { key: 'd', label: 'd', text: 'Dr. Lukas Reinhardt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Verwertungs-Falle (Forschung c vs. Studium d)',
              en: 'Domain swap (research grants c vs. degree curricula d)',
              ne: 'क्षेत्र साटिने जाल (अनुसन्धान c बनाम पाठ्यक्रम d)',
            },
            evidence: 'Immer lauter fordern Wirtschaftsverbände, Studiengänge passgenau auf die aktuellen Anforderungsprofile des Arbeitsmarktes zuzuschneiden. Genau diese kurzfristige Verwertungslogik halte ich jedoch für kurzsichtig',
            explain: {
              en: 'Prof. Falkner (c) talks about short-term applicability in *research grants*, while Dr. Reinhardt (d) rejects tailoring *degree programs* narrowly to current job-market demands because narrow applied skills quickly go stale.',
              ne: 'Prof. Falkner (c) ले अनुसन्धान अनुदानबारे भनेकी हुन्; तर पढाइको पाठ्यक्रमलाई तत्कालको जागिरको मागमा मात्र सीमित राख्नु अदूरदर्शी हो भन्ने धारणा Dr. Reinhardt (d) को हो।',
            },
          },
          {
            num: 28,
            format: 'match',
            prompt: 'Welche Person rät Hochschulen dazu, gemeinsam offene digitale Systeme zu entwickeln, statt kommerzielle Angebote zu lizenzieren?',
            options: [
              { key: 'a', label: 'a', text: 'Prof. Dr. Ulrike Reimann' },
              { key: 'b', label: 'b', text: 'Dr. Karim Benali' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Falkner' },
              { key: 'd', label: 'd', text: 'Dr. Lukas Reinhardt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'KI-Themen-Paar (a vs. b)',
              en: 'AI-topic split (tutoring a vs. public infrastructure b)',
              ne: 'AI विषय छुट्ट्याउने जाल (ट्युटर a बनाम सार्वजनिक पूर्वाधार b)',
            },
            evidence: 'Zugleich sollten Hochschulen ihre Haushaltsmittel nicht dauerhaft in geschlossene Lizenzen privater Plattformanbieter stecken, sondern gemeinsam offene, öffentlich kontrollierte KI-Infrastrukturen für Lehre und Forschung aufbauen.',
            explain: {
              en: 'Prof. Reimann (a) discusses individual AI tutors for students, whereas Dr. Benali (b) explicitly advises pooling resources into shared open, publicly governed AI infrastructure instead of closed commercial licenses.',
              ne: 'Prof. Reimann (a) ले विद्यार्थीका लागि AI ट्युटरको कुरा गर्छिन्, तर निजी लाइसेन्सको सट्टा खुला र सार्वजनिक नियन्त्रणमा रहेको AI पूर्वाधार बनाउनुपर्ने सुझाव Dr. Benali (b) को हो।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Wer betrachtet digitale KI-Tutoren als hilfreiche Unterstützung, solange sie nicht in bewerteten Prüfungen zum Einsatz kommen?',
            options: [
              { key: 'a', label: 'a', text: 'Prof. Dr. Ulrike Reimann' },
              { key: 'b', label: 'b', text: 'Dr. Karim Benali' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Falkner' },
              { key: 'd', label: 'd', text: 'Dr. Lukas Reinhardt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Detail („außerhalb benoteter Prüfungen“)',
              en: 'Condition match (“outside graded exams”)',
              ne: 'सर्त मिलान (“अंक जोडिने परीक्षाबाहिर”)',
            },
            evidence: 'Erstaunlich produktiv erlebe ich hingegen digitale KI-Tutoren im freien Selbststudium. Solange solche Systeme strikt außerhalb benoteter Prüfungen eingesetzt werden, bieten sie gerade unsicheren Studierenden einen geduldigen Gesprächspartner',
            explain: {
              en: 'Exact match in Prof. Reimann’s text (a): she praises AI tutors as patient practice partners for self-study provided they remain strictly outside graded exams.',
              ne: 'Prof. Reimann (a) ले स्पष्ट भनेकी छिन् — अंक जोडिने परीक्षाभन्दा बाहिर स्व-अध्ययनमा प्रयोग हुँदा AI ट्युटर विद्यार्थीका लागि धैर्यवान् अभ्यास साथी बन्छ।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welche Person betont, dass große gesellschaftliche Streitfragen wie Bioethik oder Klimaschutz nur fächerübergreifend zu bewältigen sind?',
            options: [
              { key: 'a', label: 'a', text: 'Prof. Dr. Ulrike Reimann' },
              { key: 'b', label: 'b', text: 'Dr. Karim Benali' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Sabine Falkner' },
              { key: 'd', label: 'd', text: 'Dr. Lukas Reinhardt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Fächerübergreifend-Signal (b vs. d)',
              en: 'Cross-discipline trap (all majors b vs. interdisciplinary solving d)',
              ne: 'बहुविषय दृष्टिकोणको जाल (b बनाम d)',
            },
            evidence: 'Denn drängende Zukunftsfragen – von der Bioethik über den Klimaschutz bis zur Regulierung lernender Systeme – lassen sich niemals aus dem engen Blickwinkel einer einzelnen Fachdisziplin lösen.',
            explain: {
              en: 'Dr. Benali (b) asks every discipline to teach data-bias scrutiny, while Dr. Reinhardt (d) explicitly names bioethics, climate protection, and AI regulation as complex challenges that no single discipline can solve on its own.',
              ne: 'Dr. Benali (b) ले सबै विषयमा डाटा-जाँच सिकाउन भन्छन्, तर बायोइथिक्स, जलवायु र AI नियमनजस्ता ठूला प्रश्न कुनै एउटै विषयले हल गर्न नसक्ने र बहुविषय अध्ययन चाहिने तर्क Dr. Reinhardt (d) को हो।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SCHREIBEN · 75 Minuten · 2 Aufgaben (60 + 40 = 100 Punkte)
  // ===========================================================================
  schreiben: {
    minutes: 75,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Stellungnahme / Essay (~230 Wörter · 60 Punkte)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'essay',
        title: 'Stellungnahme / Essay',
        suggestedMin: 50,
        targetWords: 230,
        minWordsKillSwitch: 115,
        pointsLabel: '60 Punkte',
        register: 'neutral',
        directionsDe:
          'Sie schreiben für ein Online-Debattenforum einer überregionalen Wochenzeitung eine fundierte Stellungnahme zum Thema „Algorithmische Entscheidungssysteme in Behörden und Kliniken – Fortschritt oder ethisches Risiko?“. Bearbeiten Sie alle vier Inhaltspunkte zusammenhängend, achten Sie auf einen klaren argumentativen Aufbau und schreiben Sie mindestens 230 Wörter.',
        bullets: [
          {
            de: 'Legen Sie dar, aus welchen Gründen Behörden und medizinische Einrichtungen zunehmend algorithmische Entscheidungshilfen einsetzen.',
            en: 'Explain why public offices and medical institutions are increasingly adopting algorithmic decision aids.',
            ne: 'सरकारी निकाय र अस्पतालहरूले किन क्रमिक रूपमा अल्गोरिदममा आधारित निर्णय सहयोगी प्रणाली चलाइरहेका छन् स्पष्ट पार्नुहोस्।',
          },
          {
            de: 'Wägen Sie zentrale Vorteile dieser Systeme gegen wesentliche ethische und rechtliche Risiken ab.',
            en: 'Weigh key benefits of these systems against major ethical and legal risks.',
            ne: 'यी प्रणालीका मुख्य फाइदा र महत्त्वपूर्ण नैतिक तथा कानुनी जोखिमबीच सन्तुलित तुलना गर्नुहोस्।',
          },
          {
            de: 'Gehen Sie kritisch auf das Argument ein, Algorithmen urteilten grundsätzlich objektiver als Menschen.',
            en: 'Critically examine the claim that algorithms always judge more objectively than humans.',
            ne: 'अल्गोरिदमले मान्छेभन्दा सधैँ निष्पक्ष निर्णय गर्छ भन्ने तर्कको आलोचनात्मक समीक्षा गर्नुहोस्।',
          },
          {
            de: 'Formulieren Sie konkrete Leitlinien, unter denen der Einsatz solcher Verfahren gesellschaftlich vertretbar erscheint.',
            en: 'Set out concrete guidelines under which using such systems seems socially defensible.',
            ne: 'कस्ता ठोस मापदण्ड पूरा भएमा यस्ता प्रणालीको प्रयोग समाजमा स्वीकार्य हुन्छ सुझाव दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung',
            en: 'Develops all 4 bullets thoroughly with clear examples (~230+ words). Dropping below 115 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरणसहित गहिराइमा लेखिनुपर्छ (~२३०+ शब्द)। ११५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kohärenz / Textaufbau',
            en: 'Clear essay arc (context → pros/cons → critique of neutrality myth → guidelines + verdict) joined by C1 transitions.',
            ne: 'सन्दर्भ → फाइदा/जोखिम → तटस्थता भ्रमको समीक्षा → मापदण्ड र निष्कर्षको स्पष्ट क्रम र C1 संयोजक।',
          },
          {
            criterion: 'Ausdruck / Wortschatz',
            en: 'Precise public-policy and tech-ethics German (“Rechenschaftspflicht”, “Verzerrung”, “Letztverantwortung”), zero repetitive B1 fillers.',
            ne: 'सटीक प्रविधि-नैतिकता शब्दावली (“Rechenschaftspflicht”, “Verzerrung”, “Letztverantwortung”), सामान्य B1 शब्द नदोहोरिएको।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate complex clauses (passive, Konjunktiv II, participial attributes), reliable case endings, and clean commas.',
            ne: 'जटिल वाक्य संरचना (Passiv, Konjunktiv II, Partizipialattribut), शुद्ध कारक र सही विरामचिह्न।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `Angesichts wachsender Fallzahlen, knapper Personalressourcen und immer komplexerer Datenmengen greifen sowohl öffentliche Verwaltungen als auch Krankenhäuser zunehmend auf algorithmische Entscheidungshilfen zurück. Befürworter erhoffen sich davon kürzere Bearbeitungszeiten bei Anträgen sowie eine präzisere Früherkennung seltener Krankheitsbilder, die im hektischen Alltag leicht übersehen werden.

Unbestreitbar bieten lernende Programme beeindruckende Stärken bei der Auswertung großer Datenbestände und entlasten Fachkräfte von zeitraubenden Routineprüfungen. Diesen Effizienzgewinnen stehen jedoch gravierende ethische und rechtliche Risiken gegenüber. Sobald ein intransparentes System über Sozialleistungen, Kreditwürdigkeit oder medizinische Prioritäten mitentscheidet, drohen kaum anfechtbare Fehlurteile sowie eine gefährliche Verwischung der Verantwortung zwischen Entwicklern, Behörden und anwendendem Personal.

Besonders kritisch zu hinterfragen ist das weit verbreitete Argument, Algorithmen urteilten per se objektiver als Menschen. Zwar unterliegt eine Software weder Müdigkeit noch spontaner Sympathie; sie lernt jedoch aus historischen Datensätzen, in denen gesellschaftliche Ungleichheiten oft bereits eingeschrieben sind. Ohne sorgfältige Prüfung schreiben vermeintlich neutrale Modelle bestehende Benachteiligungen schlicht unter dem Deckmantel mathematischer Sachlichkeit fort.

Gesellschaftlich vertretbar erscheint ihr Einsatz daher nur unter verbindlichen Leitplanken. Dazu gehören unabhängige Prüfungen vor der Einführung, eine verständliche Begründungspflicht gegenüber Betroffenen sowie wirksame Widerspruchsmöglichkeiten. Darüber hinaus bedarf es regelmäßiger Schulungen für Fachkräfte, damit maschinelle Vorschläge im Arbeitsalltag kritisch hinterfragt werden. Vor allem aber müsste gesetzlich gesichert bleiben, dass bei folgenschweren Entscheidungen stets qualifizierte Menschen das letzte Wort behalten.

Zusammenfassend lässt sich festhalten, dass Algorithmen die Qualität öffentlicher Dienste und klinischer Versorgung spürbar bereichern können – vorausgesetzt, sie bleiben transparente Werkzeuge unter menschlicher Kontrolle und ersetzen niemals ethische Verantwortung.`,
          marks: [
            ['Angesichts wachsender Fallzahlen, knapper Personalressourcen und immer komplexerer Datenmengen', 'clue'],
            ['Unbestreitbar bieten lernende Programme beeindruckende Stärken', 'clue'],
            ['Diesen Effizienzgewinnen stehen jedoch gravierende ethische und rechtliche Risiken gegenüber', 'answer'],
            ['Besonders kritisch zu hinterfragen ist das weit verbreitete Argument, Algorithmen urteilten per se objektiver als Menschen', 'answer'],
            ['schreiben vermeintlich neutrale Modelle bestehende Benachteiligungen schlicht unter dem Deckmantel mathematischer Sachlichkeit fort', 'answer'],
            ['unabhängige Prüfungen vor der Einführung, eine verständliche Begründungspflicht gegenüber Betroffenen sowie wirksame Widerspruchsmöglichkeiten', 'answer'],
            ['Zusammenfassend lässt sich festhalten', 'clue'],
          ],
          why: {
            en: '240 crisp academic words. Covers all 4 bullets seamlessly, demolishes the neutrality myth with clear causal logic (historical data → perpetuated bias), uses Konjunktiv I/II (“urteilten”, “müsste gesichert bleiben”), and ends with a strong, balanced synthesis.',
            ne: '२४० शब्दको उत्कृष्ट C1 निबन्ध। चारै बुँदा गहिरो तर्कसहित समेटिएका छन्, “अल्गोरिदम तटस्थ हुन्छ” भन्ने भ्रमलाई ऐतिहासिक डाटाको उदाहरणले काटेको छ, र Konjunktiv I/II सहित सन्तुलित निष्कर्ष दिइएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Heute benutzen immer mehr Ämter und Krankenhäuser Computer und künstliche Intelligenz. Das finde ich ein sehr aktuelles Thema, weil es fast jeden Menschen betrifft. Der Hauptgrund ist natürlich, dass alles viel schneller geht und man weniger Personal braucht.

Einerseits ist es sehr gut, wenn Programme viele Daten schnell prüfen. Ärzte und Beamte haben dann mehr Zeit für die Menschen. Andererseits gibt es auch große Gefahren, weil Computer manchmal Fehler machen und die persönlichen Daten vielleicht nicht sicher sind.

Viele Leute glauben, dass Maschinen gerechter sind als Menschen, weil sie keine Gefühle haben. Das stimmt vielleicht manchmal, aber Computer werden ja auch von Menschen programmiert und sind deshalb nicht perfekt.

Deshalb sollte der Staat gute Regeln machen, damit nichts Schlimmes passiert. Die Menschen müssen immer aufpassen und alles kontrollieren. Insgesamt finde ich Algorithmen ganz nützlich, wenn man sie vorsichtig benutzt.`,
          marks: [
            ['Das finde ich ein sehr aktuelles Thema', 'trap'],
            ['ist es sehr gut, wenn Programme viele Daten schnell prüfen', 'trap'],
            ['Das stimmt vielleicht manchmal, aber Computer werden ja auch von Menschen programmiert', 'clue'],
            ['sollte der Staat gute Regeln machen, damit nichts Schlimmes passiert', 'trap'],
            ['ganz nützlich, wenn man sie vorsichtig benutzt', 'trap'],
          ],
          why: {
            en: 'Falls to ~65% at only 139 words (well below the 230-word target). Relies on simple B1/B2 wording (“sehr gut”, “viele Leute”, “nichts Schlimmes”), barely scratches the bias critique in Bullet 3, and replaces concrete safeguards in Bullet 4 with vague wishes (“gute Regeln machen”).',
            ne: 'जम्मा १३९ शब्द (२३० को लक्ष्यभन्दा धेरै कम)। “sehr gut / viele Leute / nichts Schlimmes” जस्ता सामान्य B1/B2 शब्द छन्, बुँदा ३ को आलोचना कमजोर छ र बुँदा ४ मा ठोस नियमको सट्टा अस्पष्ट इच्छा मात्र लेखिएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 5 tight paragraphs', ne: '१. ५ स्पष्ट अनुच्छेद बाँड्नुहोस्' },
            en: 'Spend 6 minutes outlining 1 intro + 3 body paragraphs + 1 closing synthesis (~45–55 words each) to cross 230 words cleanly.',
            ne: '६ मिनेट खाका कोरेर १ परिचय + ३ मुख्य अनुच्छेद + १ निष्कर्ष (~४५–५५ शब्द प्रत्येक) लेख्नुहोस् — २३० शब्द सजिलै पुग्छ।',
          },
          {
            label: { en: '2. Nail the critical bullet', ne: '२. आलोचनात्मक बुँदा बलियो बनाउनुहोस्' },
            en: 'When a prompt asks to “kritisch eingehen”, concede one narrow point (“Zwar…”) and then expose the hidden flaw (“jedoch…”) with concrete reasoning.',
            ne: '“kritisch eingehen” माग्दा पहिले एउटा सानो पक्ष स्विकार्नुहोस् (“Zwar…”) अनि ठोस कारणसहित लुकेको कमजोरी (“jedoch…”) खुलाउनुहोस्।',
          },
          {
            label: { en: '3. Audit C1 grammar in 7m', ne: '३. अन्तिम ७ मिनेट व्याकरण जाँच्नुहोस्' },
            en: 'Check word count (>220w, strictly above 115w kill switch), Konjunktiv I/II forms, verb-final subordinate clauses, and noun capitalization.',
            ne: 'शब्द संख्या (२२०+, ११५ भन्दा तल कहिल्यै नजाने), Konjunktiv I/II रूप, सहायक वाक्यको क्रिया स्थान र नामको ठूलो अक्षर जाँच्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Korrespondenz (~120 Wörter · 40 Punkte)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'email',
        title: 'Formelle Korrespondenz',
        suggestedMin: 25,
        targetWords: 120,
        minWordsKillSwitch: 60,
        pointsLabel: '40 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie studieren im Masterstudiengang Umwelt- und Technikethik an der Universität Bremen. Ihre fristgerecht eingereichte Seminararbeit über kommunale Wärmenetze wurde vorläufig nicht gewertet, weil eine neu eingesetzte automatische KI-Prüfsoftware mehrere Absätze als „maschinell generiert“ eingestuft hat – obwohl Sie die Arbeit vollständig eigenständig verfasst haben. Zu Semesterbeginn wurden zudem keine verbindlichen Vorgaben zur Dokumentation des Schreibprozesses bekannt gegeben. Schreiben Sie eine sachliche, höfliche, aber bestimmte E-Mail (ca. 120 Wörter) an den Vorsitzenden des Prüfungsausschusses, Herrn Prof. Dr. Albrecht.',
        bullets: [
          {
            de: 'Schildern Sie sachlich den Vorfall und stellen Sie klar, dass Sie die Seminararbeit vollständig selbstständig verfasst haben.',
            en: 'State calmly what happened and make clear that you wrote the seminar paper entirely on your own.',
            ne: 'के भयो भन्ने तथ्य शान्त रूपमा लेख्नुहोस् र सेमिनार पेपर पूरै आफैँले लेखेको स्पष्ट पार्नुहोस्।',
          },
          {
            de: 'Weisen Sie auf die mangelnde Nachvollziehbarkeit der KI-Prüfsoftware sowie auf fehlende Richtlinien zu Semesterbeginn hin.',
            en: 'Point out the lack of transparency in the AI-checking software and the absence of clear rules at the start of term.',
            ne: 'AI जाँच सफ्टवेयरको अपारदर्शिता र सेमेस्टरको सुरुमा स्पष्ट नियम नदिइएको कुरा उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Unterbreiten Sie einen konkreten Vorschlag zur fairen Klärung (z. B. Einsicht in Arbeitsentwürfe und ein kurzes Fachgespräch).',
            en: 'Offer a concrete way to verify your work fairly (e.g. showing draft history plus a short oral discussion).',
            ne: 'निष्पक्ष छानबिनका लागि ठोस उपाय सुझाउनुहोस् (जस्तै लेखनका पुराना ड्राफ्ट देखाउने र छोटो मौखिक छलफल गर्ने)।',
          },
          {
            de: 'Bitten Sie verbindlich um eine Rückmeldung bis zu einem konkreten Datum im Hinblick auf bevorstehende Modulfristen.',
            en: 'Politely yet firmly request a reply by a specific date due to upcoming module deadlines.',
            ne: 'नजिकिँदै गरेको मोड्युल समयसीमाका कारण निश्चित मितिसम्म जवाफ दिन विनम्र तर स्पष्ट अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung',
            en: 'Hits all 4 bullets concisely at ~120+ words with concrete proof options and an exact calendar date. Under 60 words = 0 points.',
            ne: 'करिब १२०+ शब्दमा चारै बुँदा ठोस प्रमाणको प्रस्ताव र निश्चित मितिसहित पूरा हुनुपर्छ। ६० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Situationsangemessenheit',
            en: 'Diplomatic academic formal “Sie” register: firm on fairness, respectful of titles (“Prof. Dr.”), zero angry accusations.',
            ne: 'शिष्ट औपचारिक शैक्षिक “Sie” शैली: तथ्यमा दृढ, पूरा उपाधि (“Prof. Dr.”) सहित र रिस नपोखिएको।',
          },
          {
            criterion: 'Textaufbau & Kohärenz',
            en: 'Crisp Betreff with course/student context, clean formal opening/sign-off, logical progression from facts → critique → proposal → deadline.',
            ne: 'स्पष्ट विषय (Betreff), औपचारिक सम्बोधन/बिदाइ र घटना → समस्या → प्रस्ताव → मितिको तार्किक क्रम।',
          },
          {
            criterion: 'Ausdruck & Korrektheit',
            en: 'Precise academic administration phrasing, polite Konjunktiv II requests, clean commas, and lowercase start after greeting comma.',
            ne: 'स्तरीय प्रशासनिक जर्मन, विनम्र Konjunktiv II अनुरोध, र सम्बोधनपछिको अल्पविराम नियमको शुद्ध पालना।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Überprüfung der vorläufigen Nichtwertung meiner Seminararbeit (Modul UT-04)

Sehr geehrter Herr Prof. Dr. Albrecht,

ich wende mich heute mit der Bitte um eine faire Prüfung der vorläufigen Nichtwertung meiner Seminararbeit zum Thema „Kommunale Wärmenetze“ an Sie. Laut Mitteilung des Prüfungsbüros markierte eine neue KI-Prüfsoftware einzelne Absätze als maschinell erzeugt; ich versichere jedoch ausdrücklich, den gesamten Text vollständig eigenständig verfasst zu haben.

Da weder die Bewertungskriterien dieser Software offengelegt wurden noch zu Semesterbeginn verbindliche Richtlinien zur Schreibdokumentation vorlagen, halte ich eine allein darauf gestützte Entscheidung für nicht belastbar.

Zur raschen Klärung möchte ich Ihnen vorschlagen, meinen vollständigen Versionsverlauf sowie meine Exzerpte einzureichen und meine zentralen Thesen in einem kurzen Fachgespräch zu erläutern.

Mit Blick auf die bevorstehende Anmeldefrist für das Abschlussmodul wäre ich Ihnen für eine verbindliche Rückmeldung bis zum 18. Mai sehr dankbar.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Überprüfung der vorläufigen Nichtwertung meiner Seminararbeit (Modul UT-04)', 'clue'],
            ['ich versichere jedoch ausdrücklich, den gesamten Text vollständig eigenständig verfasst zu haben', 'answer'],
            ['Da weder die Bewertungskriterien dieser Software offengelegt wurden noch zu Semesterbeginn verbindliche Richtlinien zur Schreibdokumentation vorlagen', 'answer'],
            ['meinen vollständigen Versionsverlauf sowie meine Exzerpte einzureichen und meine zentralen Thesen in einem kurzen Fachgespräch zu erläutern', 'answer'],
            ['wäre ich Ihnen für eine verbindliche Rückmeldung bis zum 18. Mai sehr dankbar', 'answer'],
          ],
          why: {
            en: '139 crisp words. Keeps full academic diplomacy (“Sehr geehrter Herr Prof. Dr. Albrecht,”), states facts calmly without hostility, challenges opaque software AND missing guidelines cleanly (“weder … noch”), offers concrete proof (version history + oral Q&A), and names a real calendar date.',
            ne: '१३९ शब्दको उत्कृष्ट औपचारिक इमेल। पूरा उपाधिसहित शिष्ट कूटनीति छ, “weder … noch” बाट सफ्टवेयरको अस्पष्टता र नियम अभाव दुवै उठाइएको छ, ठोस प्रमाणको प्रस्ताव र स्पष्ट मिति (18. Mai) तोकिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Herr Albrecht,

ich bin wirklich schockiert und sehr verärgert über die E-Mail vom Prüfungsbüro. Ihre neue KI-Software funktioniert überhaupt nicht richtig, denn ich habe meine Arbeit über Wärmenetze ganz allein geschrieben! Außerdem hat uns am Anfang vom Semester niemand etwas über solche Regeln gesagt.

Das ist total unfair für mich. Ich kann Ihnen meine alten Dateien zeigen oder kurz mit Ihnen reden, damit Sie sehen, dass ich nicht betrogen habe. Bitte antworten Sie mir so schnell wie möglich, weil ich bald die nächste Anmeldung habe.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Albrecht,', 'trap'],
            ['wirklich schockiert und sehr verärgert', 'trap'],
            ['Das ist total unfair für mich', 'trap'],
            ['so schnell wie möglich', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to ~65% (~90 words): omits Betreff, “Prof. Dr.”, and last name; uses casual “Hallo / Viele Grüße”; sounds emotional and accusatory (“schockiert”, “total unfair”); never mentions opaque software criteria clearly; and replaces a concrete date with vague “so schnell wie möglich”.',
            ne: 'विषय (Betreff), “Prof. Dr.” र थर छुटेको छ, “Hallo / Viele Grüße” अनौपचारिक भयो, भाषा आवेगपूर्ण (“schockiert / total unfair”) सुनिन्छ, अनि निश्चित मितिको सट्टा अस्पष्ट “so schnell wie möglich” मात्र लेखिएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Keep titles & Betreff exact', ne: '१. उपाधि र Betreff नछुटाउनुहोस्' },
            en: 'Always include a factual Betreff, full academic titles (“Sehr geehrter Herr Prof. Dr. Albrecht,”), lowercase start after the comma, and full name under “Mit freundlichen Grüßen”.',
            ne: 'स्पष्ट Betreff, पूरा शैक्षिक उपाधि (“Sehr geehrter Herr Prof. Dr. Albrecht,”), अल्पविरामपछि सानो अक्षर र अन्त्यमा पूरा नाम अनिवार्य लेख्नुहोस्।',
          },
          {
            label: { en: '2. Stay firm, never emotional', ne: '२. तथ्यमा दृढ, भाषामा शान्त रहनुहोस्' },
            en: 'Replace “schockiert / unfair” with measured institutional phrases (“halte ich … für nicht belastbar”, “möchte ich Ihnen vorschlagen”).',
            ne: '“schockiert / unfair” जस्ता आवेगी शब्दको सट्टा “halte ich für nicht belastbar” जस्तो सन्तुलित संस्थागत भाषा चलाउनुहोस्।',
          },
          {
            label: { en: '3. Name a specific date', ne: '३. ठोस मिति तोक्नुहोस्' },
            en: 'Never settle for “bald” or “so schnell wie möglich” when a prompt asks for “bis zu einem konkreten Datum” — write a real date like “bis zum 18. Mai”.',
            ne: 'प्रश्नले निश्चित मिति माग्दा “bald” होइन, “bis zum 18. Mai” जस्तो वास्तविक मिति लेख्नुहोस्।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SPRECHEN · 20 Minuten Vorbereitung · 2 Teile (Vortrag + Diskussion)
  // ===========================================================================
  sprechen: {
    prepMin: 20,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag (ca. 5 Min. · 4 Karten · 5 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vortrag (ca. 5 Min.)',
        cardType: 'seminar-talk',
        prepMin: 20,
        speakMin: 5,
        modeLabel: {
          en: '5-min academic talk',
          ne: '५-मिनेट शैक्षिक प्रस्तुति',
        },
        directionsDe:
          'Halten Sie einen klar strukturierten, wissenschaftlich fundierten Kurzvortrag (ca. 5 Minuten) zum Thema „Gentechnische Eingriffe in der Medizin – Wo sollten die ethischen Grenzen verlaufen?“. Gehen Sie auf alle vier Strukturpunkte ein, beziehen Sie differenziert Stellung und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden. Sie haben 20 Minuten Vorbereitungszeit für Teil 1 und Teil 2 gemeinsam.',
        promptTitle: 'Thema: Gentechnische Eingriffe in der Medizin – Wo sollten die ethischen Grenzen verlaufen?',
        cards: [
          {
            head: '1. Einordnung & Abgrenzung',
            prompt: 'Grenzen Sie medizinische Gentherapien an Körperzellen (somatisch) klar von vererbbaren Eingriffen in die Keimbahn ab.',
            cue: 'Stichwörter: Heilung Erwachsener vs. Vererbung an Nachkommen',
          },
          {
            head: '2. Medizinische Chancen',
            prompt: 'Beleuchten Sie konkrete Behandlungsmöglichkeiten schwerer Erbkrankheiten oder bestimmter Krebsarten.',
            cue: 'Stichwörter: Sichelzellanämie · gezielte Immuntherapie · Lebensqualität',
          },
          {
            head: '3. Ethische & gesellschaftliche Risiken',
            prompt: 'Wägen Sie unvorhersehbare Langzeitfolgen, mangelnde Zustimmung künftiger Generationen und soziale Ungleichheit ab.',
            cue: 'Stichwörter: Irreversibilität · Grenze Therapie vs. Optimierung · Kosten',
          },
          {
            head: '4. Begründetes Fazit & Rückfragen',
            prompt: 'Formulieren Sie eine klare Trennlinie plus politische Aufsichtsmaßnahmen und reagieren Sie souverän auf Rückfragen.',
            cue: 'Stichwörter: streng kontrollierte Therapie · internationales Moratorium',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Danke für deinen sehr differenzierten Vortrag, Lakshmi! Eine Frage beschäftigt mich aber noch: Wenn man eine tödliche Erbkrankheit durch einen Keimbahneingriff dauerhaft aus einer Familie tilgen könnte – wäre ein striktes Verbot dann nicht eigentlich unethisch gegenüber dem künftigen Kind?',
            en: 'Thanks for your nuanced talk, Lakshmi! One question still bugs me: if germline editing could permanently wipe out a fatal hereditary disease from a family, wouldn’t a strict ban actually be unethical toward the future child?',
            ne: 'तिमीको सन्तुलित प्रस्तुतिको लागि धन्यवाद, Lakshmi! तर एउटा प्रश्न अझै छ: यदि वंशानुगत जीन संशोधनले कुनै प्राणघातक पुर्ख्यौली रोग सदाका लागि हटाउन सक्छ भने कडा प्रतिबन्ध लगाउनु नै आउने बच्चाप्रति अनैतिक हुँदैन र?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Sommer)',
            gender: 'female',
            de: 'Einzelne zugelassene Gentherapien kosten derzeit über eine Million Euro pro Patient. Wie lässt sich aus Ihrer Sicht verhindern, dass moderner Fortschritt nur für wohlhabende Länder oder Privatversicherte bezahlbar bleibt?',
            en: 'Some approved gene therapies currently cost over a million euros per patient. In your view, how can we prevent modern breakthroughs from staying affordable only for wealthy countries or private insurers?',
            ne: 'अहिले स्वीकृत केही जीन उपचारको खर्च प्रतिबिरामी १० लाख युरोभन्दा माथि छ। आधुनिक चिकित्साको फाइदा धनी देश वा निजी बिमा भएकामा मात्र सीमित हुन नदिन के गर्न सकिन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha (Einstieg & Abgrenzung)',
            gender: 'female',
            de: 'Guten Tag und vielen Dank für Ihre Aufmerksamkeit. In meinem heutigen Vortrag möchte ich der Frage nachgehen, wo bei gentechnischen Eingriffen in der Medizin die ethischen Grenzen verlaufen sollten. Für eine seriöse Bewertung ist zunächst eine grundlegende Abgrenzung unverzichtbar: Auf der einen Seite stehen sogenannte somatische Gentherapien, bei denen gezielt Körperzellen eines bereits erkrankten Menschen behandelt werden und jede Veränderung auf dieses Individuum beschränkt bleibt. Auf der anderen Seite stehen Eingriffe in die menschliche Keimbahn, also in Embryonen oder Keimzellen, deren genetische Veränderungen dauerhaft an sämtliche folgenden Generationen weitergegeben werden.',
            marks: [
              ['Für eine seriöse Bewertung ist zunächst eine grundlegende Abgrenzung unverzichtbar', 'clue'],
              ['somatische Gentherapien, bei denen gezielt Körperzellen eines bereits erkrankten Menschen behandelt werden', 'answer'],
              ['Eingriffe in die menschliche Keimbahn, also in Embryonen oder Keimzellen, deren genetische Veränderungen dauerhaft an sämtliche folgenden Generationen weitergegeben werden', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Chancen & Risiken)',
            gender: 'female',
            de: 'Auf der Habenseite eröffnen somatische Verfahren beeindruckende medizinische Perspektiven: Bei schweren erblichen Bluterkrankungen oder bestimmten Leukämieformen ermöglichen gezielte Genkorrekturen erstmals eine echte Heilung statt lebenslanger Symptombehandlung. Dem stehen jedoch erhebliche ethische und gesellschaftliche Risiken gegenüber – insbesondere, sobald die Schwelle zur Keimbahn überschritten wird. Erstens lassen sich unerwartete Langzeitschäden im Erbgut künftiger Generationen nicht einfach rückgängig machen, und ungeborene Nachkommen können dem Eingriff nicht zustimmen. Zweitens droht eine gefährliche Verschiebung von der Heilung schwerer Krankheiten hin zur kostspieligen „Optimierung“ erwünschter Eigenschaften, was bestehende soziale Ungleichheiten sogar biologisch vertiefen könnte.',
            marks: [
              ['Auf der Habenseite eröffnen somatische Verfahren beeindruckende medizinische Perspektiven', 'clue'],
              ['Dem stehen jedoch erhebliche ethische und gesellschaftliche Risiken gegenüber', 'clue'],
              ['lassen sich unerwartete Langzeitschäden im Erbgut künftiger Generationen nicht einfach rückgängig machen', 'answer'],
              ['gefährliche Verschiebung von der Heilung schwerer Krankheiten hin zur kostspieligen „Optimierung“ erwünschter Eigenschaften', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Fazit & Überleitung)',
            gender: 'female',
            de: 'Mein Fazit fällt daher klar, aber differenziert aus: Somatische Gentherapien sollten unter strenger klinischer Aufsicht, transparenter Risikoaufklärung und fairen Zugangsmodellen ausdrücklich gefördert werden. Für Eingriffe in die menschliche Keimbahn hingegen halte ich ein weltweit verbindliches Moratorium für zwingend geboten, begleitet von internationalen Ethikgremien und breiter gesellschaftlicher Beteiligung. Denn nicht alles, was molekularbiologisch machbar erscheint, ist auch moralisch verantwortbar. Herzlichen Dank für Ihr Interesse – ich freue mich jetzt auf Ihre Rückfragen.',
            marks: [
              ['Mein Fazit fällt daher klar, aber differenziert aus', 'clue'],
              ['Für Eingriffe in die menschliche Keimbahn hingegen halte ich ein weltweit verbindliches Moratorium für zwingend geboten', 'answer'],
              ['ich freue mich jetzt auf Ihre Rückfragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag, Lakshmi! Wenn man eine tödliche Erbkrankheit per Keimbahneingriff dauerhaft aus einer Familie tilgen könnte – wäre ein striktes Verbot dann nicht eigentlich unethisch gegenüber dem künftigen Kind?',
            marks: [
              ['eine tödliche Erbkrankheit per Keimbahneingriff dauerhaft aus einer Familie tilgen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Antwort auf Rückfrage)',
            gender: 'female',
            de: 'Das ist tatsächlich das stärkste Gegenargument in der gesamten Bioethik, Niklas, und ich nehme das Leid betroffener Familien sehr ernst. Dennoch sprechen zwei gewichtige Gründe dagegen: Erstens stehen Paaren mit hohem genetischem Risiko heute bereits deutlich sicherere Alternativen wie genetische Beratung oder in eng begrenzten Fällen die Präimplantationsdiagnostik offen, ohne das Erbgut aktiv umzuschreiben. Und zweitens bergen selbst modernste Genscheren noch das Risiko unbemerkter Fehlschnitte an anderen Stellen des Genoms – wir dürften ein ungeborenes Kind also nicht zum Versuchsobjekt unkalkulierbarer Nebenwirkungen machen.',
            marks: [
              ['Das ist tatsächlich das stärkste Gegenargument in der gesamten Bioethik', 'clue'],
              ['stehen Paaren mit hohem genetischem Risiko heute bereits deutlich sicherere Alternativen', 'answer'],
              ['bergen selbst modernste Genscheren noch das Risiko unbemerkter Fehlschnitte', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'At C1, clear conceptual framing earns top marks immediately: define the exact line between somatic therapy and germline editing right at the start, signpost every shift aloud (“Auf der Habenseite …”, “Dem stehen jedoch …”, “Mein Fazit …”), and validate your partner’s ethical challenge before offering two grounded counterpoints.',
          ne: 'C1 मा सुरुमै स्पष्ट अवधारणा छुट्याउँदा उच्च अंक आउँछ: शारीरिक जीन उपचार र वंशानुगत संशोधनबीचको फरक सुरुमै राख्नुहोस्, स्पष्ट संकेत शब्द (“Auf der Habenseite …”, “Dem stehen jedoch …”) बोल्नुहोस् र साथीको नैतिक प्रश्नलाई मान दिएर दुई ठोस तर्कसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 20m prep (12m + 8m)', ne: '१. २० मिनेट तयारी बाँड्नुहोस् (१२ + ८)' },
            en: 'Use 12 minutes for Teil 1 keyword clusters across all 4 cards (never scripted sentences!) and reserve 8 minutes for Teil 2 debate arguments.',
            ne: '१२ मिनेट भाग १ का ४ कार्डका मुख्य शब्द टिप्न र ८ मिनेट भाग २ को बहसका तर्क तयार पार्न छुट्ट्याउनुहोस्।',
          },
          {
            label: { en: '2. Lead with a sharp distinction', ne: '२. सुरुमै स्पष्ट विभाजन गर्नुहोस्' },
            en: 'C1 seminar talks shine when you separate two dimensions upfront (here: somatic vs. germline) instead of speaking in vague generalities about “gene tech”.',
            ne: 'सामान्य गफ नगरी सुरुमै विषयलाई दुई स्पष्ट भागमा (जस्तै शारीरिक बनाम वंशानुगत) छुट्याउँदा प्रस्तुति C1 स्तरको बन्छ।',
          },
          {
            label: { en: '3. Validate hard Q&A first', ne: '३. कठिन प्रश्नमा पहिले स्वीकार गर्नुहोस्' },
            en: 'Open your Q&A reply by recognizing the moral weight of the question (“Das ist das stärkste Gegenargument…”) before delivering two structured reasons.',
            ne: 'प्रश्नोत्तरमा पहिला प्रश्नको गम्भीरता स्वीकार्नुहोस् (“Das ist das stärkste Gegenargument…”) अनि दुई क्रमबद्ध कारण दिनुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (ca. 5 Min. · 4 Karten · 6 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Diskussion (ca. 5 Min.)',
        cardType: 'debate',
        prepMin: 20,
        speakMin: 5,
        modeLabel: {
          en: 'Complex debate',
          ne: 'गहन बहस',
        },
        directionsDe:
          'Diskutieren Sie etwa 5 Minuten lang kontrovers mit Ihrem Gesprächspartner über die untenstehende Streitfrage. Vertreten Sie Ihren Standpunkt differenziert, reagieren Sie direkt auf die Einwände Ihres Partners und erarbeiten Sie gegen Ende einen tragfähigen gemeinsamen Kompromiss.',
        promptTitle: 'Streitfrage: Sollten Hochschulen klassische schriftliche Hausarbeiten angesichts generativer KI komplett durch mündliche und praktische Prüfungen ersetzen?',
        cards: [
          {
            head: '1. Standpunkt klar beziehen',
            prompt: 'Positionieren Sie sich eindeutig zur Frage, ob schriftliche Hausarbeiten im KI-Zeitalter noch zeitgemäß sind.',
            cue: 'Stichwörter: Reform statt Abschaffung · Glaubwürdigkeit von Abschlüssen',
          },
          {
            head: '2. Pro mündliche & praktische Formate',
            prompt: 'Authentizität sichern · spontane Denkfähigkeit und echtes Verständnis direkt im Gespräch oder Projekt prüfen.',
            cue: 'Stichwörter: Fälschungssicherheit · Praxisbezug · direkte Rückfragen',
          },
          {
            head: '3. Wert des wissenschaftlichen Schreibens',
            prompt: 'Schreiben als Denkwerkzeug · sorgfältige Quellenarbeit · Fairness für schüchterne oder nicht-muttersprachliche Studierende.',
            cue: 'Stichwörter: Argumentationslogik · Prüfungsangst · Zeit zum Nachdenken',
          },
          {
            head: '4. Tragfähiger Kompromiss',
            prompt: 'Verbinden Sie beide Stärken zu einem realistischen Prüfungsmodell für Hochschulen mit begrenzten Ressourcen.',
            cue: 'Stichwörter: Arbeitsprotokoll + kurzes Fachgespräch · klare KI-Transparenz',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Sei doch mal ehrlich, Lakshmi: Heute spuckt ein Sprachmodell in drei Minuten eine tadellos formulierte Seminararbeit aus, und kein KI-Detektor erkennt das sicher. Machen sich Hochschulen nicht völlig unglaubwürdig, wenn sie an der klassischen Hausarbeit festhalten?',
            en: 'Be honest, Lakshmi: today a language model spits out a polished seminar paper in three minutes, and no AI detector catches it reliably. Don’t universities lose all credibility if they cling to traditional essays?',
            ne: 'इमान्दार भएर भन न, Lakshmi: आज भाषा मोडेलले तीन मिनेटमै चिटिक्कको सेमिनार पेपर लेखिदिन्छ र कुनै सफ्टवेयरले पक्का समात्न सक्दैन। अझै पुरानै पेपरमा अड्किरहँदा युनिभर्सिटीको विश्वसनीयता गुम्दैन र?',
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Einverstanden, reines Schreiben trainiert logisches Denken. Aber für individuelle mündliche Verteidigungen nach jeder einzelnen Arbeit fehlt an überfüllten Fakultäten doch schlicht das Lehrpersonal – wie soll das praktisch funktionieren?',
            en: 'Fair enough, writing trains clear thinking. Yet crowded faculties simply lack teaching staff for individual oral defenses after every single paper — how could that ever work in practice?',
            ne: 'ठीक छ, लेखाइले तार्किक सोच तिखार्छ। तर भीडभाड भएका फ्याकल्टीमा हरेक पेपरपछि एक-एक जनाको मौखिक परीक्षा लिन त शिक्षक नै पुग्दैनन् नि — व्यवहारमा यो कसरी चल्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Lass uns direkt mit der Kernfrage starten, Lakshmi. In vielen Fächern erstellen KI-Programme inzwischen binnen Minuten überzeugende Hausarbeiten, und Erkennungssoftware versagt regelmäßig. Wäre es deshalb nicht weit konsequenter, schriftliche Hausarbeiten komplett abzuschaffen und stattdessen ausschließlich mündliche Prüfungen sowie Labor- oder Praxisprojekte zu bewerten?',
            marks: [
              ['Erkennungssoftware versagt regelmäßig', 'clue'],
              ['schriftliche Hausarbeiten komplett abzuschaffen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Dass die alte, völlig unbegleitete Hausarbeit massiv unter Druck steht, sehe ich genauso wie du, Niklas – blind so weiterzumachen wäre tatsächlich blauäugig. Trotzdem halte ich eine komplette Abschaffung schriftlicher Arbeiten für einen schweren Fehler. Wissenschaftliches Schreiben ist schließlich kein bloßes Prüfinstrument, sondern ein unersetzliches Denkwerkzeug: Erst beim Strukturieren längerer Texte lernt man, komplexe Quellen gegeneinander abzuwägen und widerspruchsfrei zu argumentieren.',
            marks: [
              ['Dass die alte, völlig unbegleitete Hausarbeit massiv unter Druck steht, sehe ich genauso wie du', 'clue'],
              ['Trotzdem halte ich eine komplette Abschaffung schriftlicher Arbeiten für einen schweren Fehler', 'answer'],
              ['Wissenschaftliches Schreiben ist schließlich kein bloßes Prüfinstrument, sondern ein unersetzliches Denkwerkzeug', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Das Argument leuchtet mir zwar ein, aber was nützt das schönste Denkwerkzeug, wenn ein Teil der Studierenden es einfach an einen Chatbot delegiert und damit bessere Noten erzielt als die Ehrlichen? In einer mündlichen Prüfung merkt die Prüferin dagegen binnen zwei Minuten, ob jemand den Stoff wirklich durchdrungen hat.',
            marks: [
              ['was nützt das schönste Denkwerkzeug, wenn ein Teil der Studierenden es einfach an einen Chatbot delegiert', 'clue'],
              ['merkt die Prüferin dagegen binnen zwei Minuten, ob jemand den Stoff wirklich durchdrungen hat', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Da berührst du zweifellos ein ernstes Gerechtigkeitsproblem. Allerdings darf man auch die Kehrseite rein mündlicher Prüfungen nicht unterschätzen: Sie bevorzugen oft wortgewandte, extrovertierte Studierende und benachteiligen Menschen mit starker Prüfungsangst oder jene, die auf Deutsch in einer Fremdsprache studieren und etwas mehr Zeit für präzise Formulierungen brauchen. Genau deshalb bräuchten wir keinen radikalen Ersatz, sondern ein kluges Hybridmodell: eine verschlankte schriftliche Arbeit mit transparentem Quellen- und KI-Protokoll, ergänzt durch ein kurzes zehnminütiges Verteidigungsgespräch.',
            marks: [
              ['Da berührst du zweifellos ein ernstes Gerechtigkeitsproblem', 'clue'],
              ['benachteiligen Menschen mit starker Prüfungsangst oder jene, die auf Deutsch in einer Fremdsprache studieren', 'answer'],
              ['eine verschlankte schriftliche Arbeit mit transparentem Quellen- und KI-Protokoll, ergänzt durch ein kurzes zehnminütiges Verteidigungsgespräch', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Das klingt fair, gerade wegen der Chancengleichheit bei nicht-muttersprachlichen Studierenden – daran hatte ich ehrlich gesagt zu wenig gedacht. Mein einziger Vorbehalt bleibt der enorme Personalaufwand: In Massenfächern mit dreihundert Teilnehmern lassen sich kaum dreihundert Einzelgespräche pro Semester stemmen.',
            marks: [
              ['gerade wegen der Chancengleichheit bei nicht-muttersprachlichen Studierenden', 'clue'],
              ['In Massenfächern mit dreihundert Teilnehmern lassen sich kaum dreihundert Einzelgespräche pro Semester stemmen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Absolut berechtigter Einwand – den Arbeitsaufwand der Lehrenden müssen wir realistisch einplanen. Wie wäre folgender gemeinsamer Kompromiss: In großen Einführungsmodulen ersetzen Gruppenprojekte, Zwischenabgaben und Stichproben-Kolloquien die anonyme Standard-Hausarbeit, während im fortgeschrittenen Hauptseminar und bei der Abschlussarbeit das kombinierte Modell aus schriftlicher Arbeit, Arbeitsprotokoll und kurzer mündlicher Verteidigung verbindlich wird. So bleiben Schreibkompetenz, Fairness und Machbarkeit im Gleichgewicht – könntest du dieses Fazit mittragen?',
            marks: [
              ['Absolut berechtigter Einwand', 'clue'],
              ['In großen Einführungsmodulen ersetzen Gruppenprojekte, Zwischenabgaben und Stichproben-Kolloquien die anonyme Standard-Hausarbeit', 'answer'],
              ['während im fortgeschrittenen Hauptseminar und bei der Abschlussarbeit das kombinierte Modell aus schriftlicher Arbeit, Arbeitsprotokoll und kurzer mündlicher Verteidigung verbindlich wird', 'answer'],
              ['könntest du dieses Fazit mittragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top C1 debate performance is all about genuine give-and-take: echo your partner’s specific worry (fairness, staffing limits in 300-student courses), introduce a fresh ethical angle they overlooked (oral bias against anxious or non-native students), and close with a realistic tiered compromise that answers their final objection.',
          ne: 'उत्कृष्ट C1 बहसको चाबी वास्तविक दोहोरो संवाद हो: साथीको ठोस चिन्ता (निष्पक्षता, ३०० विद्यार्थी भएको कक्षामा शिक्षक अभाव) लाई प्रत्यक्ष सम्बोधन गर्नुहोस्, साथीले नसोचेको नयाँ कोण थप्नुहोस् र अन्त्यमा दुवै पक्ष मिल्ने व्यावहारिक सम्झौता प्रस्ताव गर्नुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Prep 2 pillars + 1 hurdle', ne: '१. २ मुख्य तर्क + १ व्यावहारिक चुनौती' },
            en: 'In your final 8 prep minutes, note 2 strong arguments for your stance, 1 practical bottleneck your partner might raise (e.g. faculty workload), and 1 hybrid solution.',
            ne: 'बाँकी ८ मिनेट तयारीमा आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने १ व्यावहारिक अवरोध (जस्तै शिक्षक अभाव) र १ मध्यमार्गी उपाय टिप्नुहोस्।',
          },
          {
            label: { en: '2. Concede before pivoting', ne: '२. पहिले स्विकारेर अनि मोड्नुहोस्' },
            en: 'Open each reply by confirming what is true in your partner’s turn (“Da berührst du ein ernstes Problem…”, “Absolut berechtigter Einwand…”) before steering the debate forward.',
            ne: 'हरेक जवाफमा पहिले साथीको सही पक्ष स्विकार्नुहोस् (“Absolut berechtigter Einwand…”) अनि मात्र आफ्नो तर्क अगाडि बढाउनुहोस्।',
          },
          {
            label: { en: '3. Close with a tiered deal', ne: '३. तहगत सम्झौतामा टुङ्ग्याउनुहोस्' },
            en: 'When two sides clash over resources, split the solution by level (introductory modules vs. advanced seminars) and explicitly invite your partner’s agreement.',
            ne: 'स्रोतको सीमामा बहस अड्किँदा समाधानलाई तहअनुसार (सुरुवाती मोड्युल बनाम उच्च सेमिनार) बाँडेर साथीको सहमति माग्नुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_C1_02
