// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 16 · Beruf & Weiterbildung).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_16 = {
  id: 'b1-16',
  level: 'b1',
  title: 'Übungssatz 16 · Beruf & Weiterbildung',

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
            prompt: 'Die Ausbilderin Frau Becker ist heute telefonisch im Büro erreichbar.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Was soll der Anrufer bei dringenden Fragen tun?',
            options: [
              { key: 'a', text: 'Morgen früh noch einmal im Büro anrufen.' },
              { key: 'b', text: 'Persönlich in der Werkstatt vorbeikommen.' },
              { key: 'c', text: 'Eine E-Mail an die Vertretung schreiben.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Kästner (IHK Dortmund)',
                gender: 'female',
                de: 'Guten Tag, hier spricht Claudia Kästner vom Bildungszentrum der IHK Dortmund. Sie haben sich für unseren Informationsabend zum Thema „Quereinstieg in IT und Technik“ angemeldet. Der Termin bleibt wie geplant am kommenden Dienstag, den vierzehnten Mai, um achtzehn Uhr dreißig.',
                marks: [
                  ['Quereinstieg in IT und Technik', 'clue'],
                  ['Der Termin bleibt wie geplant am kommenden Dienstag', 'answer'],
                ],
              },
              {
                speaker: 'Frau Kästner (IHK Dortmund)',
                gender: 'female',
                de: 'Wegen der hohen Nachfrage wechseln wir allerdings den Raum: Statt im kleinen Seminarraum im Erdgeschoss treffen wir uns oben im großen Vortragssaal zweihundertzehn. Ein Aufzug befindet sich direkt links neben dem Haupteingang.',
                marks: [
                  ['wechseln wir allerdings den Raum', 'trap'],
                  ['Vortragssaal zweihundertzehn', 'clue'],
                ],
              },
              {
                speaker: 'Frau Kästner (IHK Dortmund)',
                gender: 'female',
                de: 'Noch eine wichtige Bitte für Ihren Besuch: Ihren Lebenslauf oder Zeugnisse brauchen Sie noch nicht mitzubringen, und Notebooks stellen wir bei Bedarf bereit. Da das Gebäude ab achtzehn Uhr vom Sicherheitsdienst kontrolliert wird, zeigen Sie bitte am Empfang unbedingt Ihren gültigen Personalausweis vor. Bis Dienstag!',
                marks: [
                  ['Lebenslauf oder Zeugnisse brauchen Sie noch nicht mitzubringen', 'trap'],
                  ['Notebooks stellen wir bei Bedarf bereit', 'trap'],
                  ['zeigen Sie bitte am Empfang unbedingt Ihren gültigen Personalausweis vor', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der Informationsabend für Quereinsteiger findet wie geplant am kommenden Dienstag statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Raumwechsel-vs.-Termin-Falle',
                  en: 'Room-Change vs. Date Trap',
                  ne: 'कोठा बदलिएको तर मिति उही भएको जाल',
                },
                evidence: 'Der Termin bleibt wie geplant am kommenden Dienstag, den vierzehnten Mai, um achtzehn Uhr dreißig.',
                explain: {
                  en: 'Only the room changed because of high demand; the date and time stay on Tuesday as planned ("bleibt wie geplant").',
                  ne: 'भीड धेरै भएकाले कोठा मात्र सरेको हो; दिन र समय भने पहिलेजस्तै मङ्गलबार नै रहन्छ ("bleibt wie geplant")।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was müssen die Teilnehmenden zum Informationsabend mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihren ausgedruckten Lebenslauf und Zeugnisse.' },
                  { key: 'b', label: 'b', text: 'Ihren Personalausweis für die Kontrolle am Empfang.' },
                  { key: 'c', label: 'c', text: 'Ein eigenes Notebook für praktische Übungen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wort-Echo-Falle',
                  en: 'Negated-Item Trap',
                  ne: 'नचाहिने सामानबाट झुक्क्याउने जाल',
                },
                evidence: 'zeigen Sie bitte am Empfang unbedingt Ihren gültigen Personalausweis vor',
                explain: {
                  en: 'Because security checks the building after 18:00, everyone must show a valid ID at reception. CVs are not needed yet, and notebooks are provided if needed.',
                  ne: 'बेलुका ६ बजेपछि सुरक्षा जाँच हुने भएकाले रिसेप्सनमा परिचयपत्र (Personalausweis) अनिवार्य देखाउनुपर्छ। CV अहिले चाहिँदैन र ल्यापटप त्यहीँ दिइन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Drees (Reisestelle)',
                gender: 'male',
                de: 'Hallo, Frau Berger, hier ist Thomas Drees aus der Reisestelle. Es geht um Ihre zweitägige Geschäftsreise nächste Woche zu unserem Partnerwerk nach Zürich.',
                marks: [
                  ['zweitägige Geschäftsreise', 'clue'],
                  ['nach Zürich', 'clue'],
                ],
              },
              {
                speaker: 'Herr Drees (Reisestelle)',
                gender: 'male',
                de: 'Sie hatten ursprünglich einen frühen Morgenflug angefragt, aber nach unserer neuen Firmenrichtlinie buchen wir bei Strecken unter fünf Stunden grundsätzlich kein Flugzeug mehr. Ich habe für Sie stattdessen eine direkte ICE-Verbindung mit Sitzplatzreservierung gebucht – das Ticket liegt schon in Ihrem E-Mail-Postfach.',
                marks: [
                  ['ursprünglich einen frühen Morgenflug angefragt', 'trap'],
                  ['buchen wir bei Strecken unter fünf Stunden grundsätzlich kein Flugzeug mehr', 'answer'],
                  ['direkte ICE-Verbindung mit Sitzplatzreservierung gebucht', 'answer'],
                ],
              },
              {
                speaker: 'Herr Drees (Reisestelle)',
                gender: 'male',
                de: 'Und kurz zur Abrechnung: Das Hotelzimmer inklusive Frühstück zahlen wir direkt an das Hotel. Für Ihr Mittag- und Abendessen unterwegs brauchen Sie keine einzelnen Restaurantquittungen zu sammeln, denn die Firma zahlt automatisch eine feste Tagespauschale auf Ihr Konto. Nur mögliche Taxibelege fotografieren Sie bitte für die Reise-App.',
                marks: [
                  ['Hotelzimmer inklusive Frühstück zahlen wir direkt an das Hotel', 'trap'],
                  ['keine einzelnen Restaurantquittungen zu sammeln', 'trap'],
                  ['zahlt automatisch eine feste Tagespauschale auf Ihr Konto', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Frau Berger fliegt nächste Woche geschäftlich nach Zürich.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ursprünglicher-Plan-Falle',
                  en: 'Original-Request Trap',
                  ne: 'पहिलेको अनुरोधबाट झुक्क्याउने जाल',
                },
                evidence: 'buchen wir bei Strecken unter fünf Stunden grundsätzlich kein Flugzeug mehr. Ich habe für Sie stattdessen eine direkte ICE-Verbindung mit Sitzplatzreservierung gebucht',
                explain: {
                  en: 'She initially asked for a flight, but under the new company travel policy she is taking a direct ICE train instead.',
                  ne: 'उनले सुरुमा फ्लाइट मागेकी थिइन्, तर कम्पनीको नयाँ नियमअनुसार विमान होइन सीधै ICE ट्रेन बुक गरिएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie werden die Kosten für Mittag- und Abendessen auf der Reise abgerechnet?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Firma überweist einen festen Betrag pro Tag.' },
                  { key: 'b', label: 'b', text: 'Frau Berger muss alle Restaurantquittungen abfotografieren.' },
                  { key: 'c', label: 'c', text: 'Das Hotel rechnet alle Mahlzeiten direkt mit der Firma ab.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Detail-Verwechslungs-Falle',
                  en: 'Expense-Category Swap Trap',
                  ne: 'खर्च शीर्षक साट्ने जाल',
                },
                evidence: 'die Firma zahlt automatisch eine feste Tagespauschale auf Ihr Konto',
                explain: {
                  en: 'Option a matches "feste Tagespauschale" (a fixed daily allowance). The hotel only bills breakfast directly, and photographed receipts are only needed for taxis.',
                  ne: 'a सही छ: कम्पनीले खानाका लागि हरेक दिनको निश्चित रकम ("feste Tagespauschale") सिधै खातामा हालिदिन्छ। होटेलले ब्रेकफास्ट मात्र तिर्छ र फोटो ट्याक्सी बिलको मात्र चाहिन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Hey Tariq, stimmt es, dass unsere Firma wieder Freiwillige für das Patenschaftsprogramm sucht? Du hast doch schon letztes Jahr einen neuen Auszubildenden als Mentor begleitet, oder?',
                marks: [
                  ['Patenschaftsprogramm', 'clue'],
                  ['letztes Jahr einen neuen Auszubildenden als Mentor begleitet', 'clue'],
                ],
              },
              {
                speaker: 'Tariq',
                gender: 'male',
                de: 'Ja genau, das war Leon aus der Lagerlogistik – eine richtig tolle Erfahrung! Anfangs dachte ich, es kostet mich furchtbar viel Zeit, aber eigentlich hat es mir selbst geholfen, unsere Abläufe mal wieder aus neuer Sicht zu sehen.',
                marks: [
                  ['Ja genau, das war Leon aus der Lagerlogistik', 'answer'],
                  ['richtig tolle Erfahrung', 'clue'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Ich überlege nämlich, mich diesen Herbst zum ersten Mal als Mentorin zu melden. Wie oft musstest du dich denn in den ersten drei Monaten mit ihm zusammensetzen?',
                marks: [
                  ['in den ersten drei Monaten', 'clue'],
                ],
              },
              {
                speaker: 'Tariq',
                gender: 'male',
                de: 'Nur in der allerersten Woche haben wir jeden Morgen kurz zusammen Kaffee getrunken. Danach reichte im ersten Quartal ein festes Gespräch einmal pro Woche für eine halbe Stunde am Montagnachmittag. Und nach der Probezeit trifft man sich meist nur noch einmal im Monat.',
                marks: [
                  ['in der allerersten Woche haben wir jeden Morgen', 'trap'],
                  ['im ersten Quartal ein festes Gespräch einmal pro Woche für eine halbe Stunde', 'answer'],
                  ['nach der Probezeit trifft man sich meist nur noch einmal im Monat', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Tariq hat bereits im vergangenen Jahr als Mentor gearbeitet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte-Bestätigung',
                  en: 'Direct-Confirmation Check',
                  ne: 'सीधा पुष्टि जाँच',
                },
                evidence: 'Ja genau, das war Leon aus der Lagerlogistik',
                explain: {
                  en: 'Tariq confirms right away that he mentored a new trainee named Leon in warehouse logistics last year.',
                  ne: 'तारिकले अघिल्लो वर्ष लियोन नामका नयाँ प्रशिक्षार्थीलाई मेन्टर गरेको कुरा सिधै पुष्टि गर्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wie oft treffen sich Mentor und Neuling regulär im ersten Quartal?',
                options: [
                  { key: 'a', label: 'a', text: 'Jeden Morgen vor Arbeitsbeginn.' },
                  { key: 'b', label: 'b', text: 'Einmal pro Woche für dreißig Minuten.' },
                  { key: 'c', label: 'c', text: 'Einmal im Monat am Nachmittag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeitraum-Misch-Falle',
                  en: 'Timeframe-Mix Trap',
                  ne: 'समय अवधि मिसाउने जाल',
                },
                evidence: 'im ersten Quartal ein festes Gespräch einmal pro Woche für eine halbe Stunde',
                explain: {
                  en: 'Option b matches "einmal pro Woche für eine halbe Stunde" (30 minutes). Every morning was only in the very first week, and once a month is after probation.',
                  ne: 'b सही छ: पहिलो तीन महिना (Quartal) मा हप्तामा एकपटक आधा घण्टा भेट्ने नियम छ। हरेक बिहान त पहिलो हप्ता मात्र र महिनामा एकपटक परीक्षणकालपछि हो।',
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
                de: 'Und jetzt ein Hinweis für alle Berufstätigen in Thüringen, die noch einen Hochschulabschluss nachholen möchten: An der Hochschule Erfurt startet im Oktober wieder der berufsbegleitende Studiengang Betriebswirtschaft.',
                marks: [
                  ['berufsbegleitende Studiengang Betriebswirtschaft', 'clue'],
                ],
              },
              {
                speaker: 'Studienberater',
                gender: 'male',
                de: 'Viele Hörerinnen denken ja, ohne Abitur hätten sie an einer Hochschule keine Chance. Das stimmt bei uns aber nicht: Wer eine abgeschlossene Berufsausbildung und mindestens drei Jahre Praxis im Beruf mitbringt, kann sich genauso einschreiben.',
                marks: [
                  ['ohne Abitur hätten sie an einer Hochschule keine Chance. Das stimmt bei uns aber nicht', 'answer'],
                  ['abgeschlossene Berufsausbildung und mindestens drei Jahre Praxis', 'clue'],
                ],
              },
              {
                speaker: 'Studienberater',
                gender: 'male',
                de: 'Auch der Zeitplan lässt sich gut mit einer Vollzeitstelle verbinden. Dienstagabends verfolgen Sie eine Online-Vorlesung bequem von zu Hause. Persönlich auf den Campus kommen die Studierenden nur alle vierzehn Tage am Freitagabend und am Samstag – sonntags bleibt grundsätzlich frei.',
                marks: [
                  ['Dienstagabends verfolgen Sie eine Online-Vorlesung bequem von zu Hause', 'trap'],
                  ['Persönlich auf den Campus kommen die Studierenden nur alle vierzehn Tage am Freitagabend und am Samstag', 'answer'],
                  ['sonntags bleibt grundsätzlich frei', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Für das Abendstudium in Erfurt braucht man unbedingt das Abitur.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-vs.-Realität-Falle',
                  en: 'Myth vs. Rule Trap',
                  ne: 'भ्रम र वास्तविक नियमको जाल',
                },
                evidence: 'ohne Abitur hätten sie an einer Hochschule keine Chance. Das stimmt bei uns aber nicht',
                explain: {
                  en: 'The advisor directly corrects this belief: applicants with completed vocational training and three years of work experience can enroll without an Abitur.',
                  ne: 'सल्लाहकारले यो भ्रम सिधै काट्छन्: Abitur नभए पनि व्यावसायिक तालिम र ३ वर्षको कामको अनुभव भए भर्ना हुन मिल्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wann müssen die Studierenden persönlich an die Hochschule kommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Jeden Dienstagabend nach der Arbeit.' },
                  { key: 'b', label: 'b', text: 'Jeden Sonntag den ganzen Tag über.' },
                  { key: 'c', label: 'c', text: 'Alle zwei Wochen am Freitagabend und Samstag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Online-vs.-Präsenz-Falle',
                  en: 'Online vs. On-Campus Trap',
                  ne: 'अनलाइन र प्रत्यक्ष कक्षाको जाल',
                },
                evidence: 'Persönlich auf den Campus kommen die Studierenden nur alle vierzehn Tage am Freitagabend und am Samstag',
                explain: {
                  en: 'Fourteen days ("alle vierzehn Tage") means every two weeks on Friday evening and Saturday. Tuesday evening is online from home, and Sundays stay free.',
                  ne: '"alle vierzehn Tage" भनेकै हरेक दुई हप्तामा शुक्रबार साँझ र शनिबार कलेज आउने हो। मङ्गलबार साँझ घरैबाट अनलाइन हुन्छ र आइतबार बिदा हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Durchsage (Messe-Shuttle)',
                gender: 'male',
                de: 'Achtung, liebe Besucherinnen und Besucher der Ausbildungsmesse „Zukunft Dual“! Unser kostenloser Pendelbus zum Messegelände fährt heute im Fünfzehn-Minuten-Takt direkt vom Haupteingang Süd des Bahnhofs ab.',
                marks: [
                  ['kostenloser Pendelbus', 'clue'],
                  ['fährt heute im Fünfzehn-Minuten-Takt direkt vom Haupteingang Süd des Bahnhofs ab', 'answer'],
                ],
              },
              {
                speaker: 'Durchsage (Messe-Shuttle)',
                gender: 'male',
                de: 'Bitte beachten Sie, dass die frühere Haltestelle am Ausgang Ost wegen Bauarbeiten gesperrt ist. Ihre Eintrittskarte für die Messe gilt heute übrigens für alle Gäste automatisch auch als S-Bahn-Ticket im gesamten Stadtgebiet.',
                marks: [
                  ['frühere Haltestelle am Ausgang Ost wegen Bauarbeiten gesperrt', 'trap'],
                  ['gilt heute übrigens für alle Gäste automatisch auch als S-Bahn-Ticket', 'trap'],
                ],
              },
              {
                speaker: 'Durchsage (Messe-Shuttle)',
                gender: 'male',
                de: 'Und noch ein Tipp für Jugendliche, die bereits eine Ausbildung machen: Wenn Sie am Stand der Handwerkskammer in Halle vier Ihren Auszubildenden-Ausweis vorzeigen, erstellt eine Fotografin dort kostenlos professionelle Bewerbungsfotos für Sie. Essensgutscheine gibt es an diesem Stand allerdings nur für Aussteller.',
                marks: [
                  ['Ihren Auszubildenden-Ausweis vorzeigen', 'clue'],
                  ['erstellt eine Fotografin dort kostenlos professionelle Bewerbungsfotos für Sie', 'answer'],
                  ['Essensgutscheine gibt es an diesem Stand allerdings nur für Aussteller', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der kostenlose Pendelbus zur Ausbildungsmesse startet heute am Haupteingang Süd.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Alte-vs.-Neue-Haltestelle',
                  en: 'Old Stop vs. Active Stop',
                  ne: 'पुरानो र नयाँ बस स्टप पहिचान',
                },
                evidence: 'fährt heute im Fünfzehn-Minuten-Takt direkt vom Haupteingang Süd des Bahnhofs ab',
                explain: {
                  en: 'The bus departs from Haupteingang Süd every 15 minutes today; only the old stop at Ausgang Ost is closed.',
                  ne: 'आज बस मुख्य दक्षिणी गेट (Haupteingang Süd) बाटै हरेक १५ मिनेटमा छुट्छ; बन्द भएको त पुरानो पूर्वी गेटको स्टप हो।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was erhalten Auszubildende mit ihrem Ausweis am Stand der Handwerkskammer gratis?',
                options: [
                  { key: 'a', label: 'a', text: 'Professionelle Fotos für zukünftige Bewerbungen.' },
                  { key: 'b', label: 'b', text: 'Eine Tageskarte für die städtische S-Bahn.' },
                  { key: 'c', label: 'c', text: 'Gutscheine für das Mittagessen auf der Messe.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zielgruppen-Trenn-Falle',
                  en: 'Audience-Split Trap',
                  ne: 'फरक समूहको सुविधा साट्ने जाल',
                },
                evidence: 'erstellt eine Fotografin dort kostenlos professionelle Bewerbungsfotos für Sie',
                explain: {
                  en: 'Trainees showing their ID at the Handwerkskammer booth get free application photos. The S-Bahn ride comes with every visitor’s entry ticket, and food vouchers are only for exhibitors.',
                  ne: 'प्रशिक्षार्थी कार्ड देखाउँदा निःशुल्क आवेदन फोटो खिचिदिन्छन्। S-Bahn टिकट त सबै आगन्तुकको पासमै हुन्छ, अनि खानाको कुपन स्टल राख्नेहरूका लागि मात्र हो।',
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
          'Sie hören nun eine Einführung und Führung am ersten Tag in einem Industriebetrieb. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Für wen findet die heutige Führung bei NordWerk Energietechnik statt?',
          options: [
            { key: 'a', text: 'Für internationale Kundinnen aus Skandinavien.' },
            { key: 'b', text: 'Für neue Auszubildende und Quereinsteiger.' },
            { key: 'c', text: 'Für Schülerinnen einer benachbarten Grundschule.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Frau Lindholz',
                gender: 'female',
                de: 'Herzlichen Glückwunsch zum Start und willkommen bei NordWerk Energietechnik in Lübeck! Ich bin Petra Lindholz, Ihre Ausbildungsleiterin, und führe heute alle neuen Auszubildenden sowie unsere neuen Quereinsteigerinnen und Quereinsteiger über das Betriebsgelände.',
                marks: [
                  ['NordWerk Energietechnik in Lübeck', 'clue'],
                  ['alle neuen Auszubildenden sowie unsere neuen Quereinsteigerinnen und Quereinsteiger', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindholz',
                gender: 'female',
                de: 'Wir beginnen gleich hier vor unserer Ausbildungswerkstatt. Zu den Arbeitszeiten gibt es eine gute Nachricht: Während die feste Frühschicht in der Serienfertigung pünktlich um sieben Uhr anfängt, gilt für Sie in der Werkstatt Gleitzeit. Sie können morgens flexibel zwischen sieben und neun Uhr beginnen – und freitags schließen wir bereits um vierzehn Uhr.',
                marks: [
                  ['feste Frühschicht in der Serienfertigung pünktlich um sieben Uhr', 'trap'],
                  ['Sie können morgens flexibel zwischen sieben und neun Uhr beginnen', 'answer'],
                  ['freitags schließen wir bereits um vierzehn Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindholz',
                gender: 'female',
                de: 'Niemand muss sich bei uns in den ersten Monaten allein durchfragen. Über unser betriebliches Mentoring-Programm bekommt jede und jeder von Ihnen für das erste halbe Jahr eine erfahrene Fachkraft aus einem anderen Team als persönlichen Paten zur Seite. Dieser Pate beantwortet alle praktischen Alltagsfragen, prüft aber ausdrücklich keine Berufsschulnoten und ist auch nicht Ihr Vorgesetzter.',
                marks: [
                  ['betriebliches Mentoring-Programm', 'clue'],
                  ['für das erste halbe Jahr eine erfahrene Fachkraft aus einem anderen Team als persönlichen Paten', 'answer'],
                  ['prüft aber ausdrücklich keine Berufsschulnoten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindholz',
                gender: 'female',
                de: 'Ein weiterer wichtiger Punkt ist unser Weiterbildungsfonds, auf den wir besonders stolz sind. Nach der Probezeit – also nicht erst nach fünf Jahren – übernimmt NordWerk für alle Mitarbeitenden aus Werkstatt und Büro die Gebühren für anerkannte Fach- oder Sprachkurse bis zu tausend Euro im Jahr.',
                marks: [
                  ['nicht erst nach fünf Jahren', 'trap'],
                  ['übernimmt NordWerk für alle Mitarbeitenden aus Werkstatt und Büro die Gebühren für anerkannte Fach- oder Sprachkurse bis zu tausend Euro im Jahr', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lindholz',
                gender: 'female',
                de: 'Wenn wir gleich weitergehen, werfen wir leider nur durch das Glasfenster einen Blick in die große Montagehalle. Der Hallenboden wurde zwar schon letzte Woche fertig gestrichen, aber heute Vormittag führt die Werkfeuerwehr dort ein verpflichtendes Sicherheitstraining durch, weshalb Besuchergruppen keinen Zutritt haben. Die neue Solaranlage auf dem Dach testen wir erst kommenden Montag.',
                marks: [
                  ['Hallenboden wurde zwar schon letzte Woche fertig gestrichen', 'trap'],
                  ['führt die Werkfeuerwehr dort ein verpflichtendes Sicherheitstraining durch', 'answer'],
                  ['neue Solaranlage auf dem Dach testen wir erst kommenden Montag', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindholz',
                gender: 'female',
                de: 'Kurz vor dem Mittagessen in unserer Kantine noch ein praktischer Hinweis zu Ihrer Ausstattung: Sicherheitsschuhe, Arbeitsjacken und den eigenen Werkzeugkoffer brauchen Sie nicht selbst in der Stadt zu besorgen, und am Hauptempfang liegen sie auch nicht bereit.',
                marks: [
                  ['nicht selbst in der Stadt zu besorgen', 'trap'],
                  ['am Hauptempfang liegen sie auch nicht bereit', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindholz',
                gender: 'female',
                de: 'Direkt nach unserer Tour gehen wir gemeinsam hinunter in die Kleiderkammer im Untergeschoss von Haus B. Dort probieren Sie alles in Ruhe an und nehmen Ihre komplette Ausrüstung sofort mit in Ihren Spind. Folgen Sie mir jetzt bitte zum ersten Prüfstand!',
                marks: [
                  ['Kleiderkammer im Untergeschoss von Haus B', 'answer'],
                  ['nehmen Ihre komplette Ausrüstung sofort mit', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welche Arbeitszeitregel gilt in der Ausbildungswerkstatt?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle müssen jeden Morgen pünktlich um 7:00 Uhr starten.' },
                  { key: 'b', label: 'b', text: 'Man darf morgens flexibel zwischen 7:00 und 9:00 Uhr beginnen.' },
                  { key: 'c', label: 'c', text: 'Am Freitag arbeitet die Gruppe bis 17:00 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abteilungs-Verwechslungs-Falle',
                  en: 'Department-Swap Trap',
                  ne: 'विभाग साट्ने जाल',
                },
                evidence: 'Sie können morgens flexibel zwischen sieben und neun Uhr beginnen',
                explain: {
                  en: 'Trainees in the training workshop have flexible hours between 7:00 and 9:00. The strict 7:00 start is only for the main production early shift, and Fridays end at 14:00.',
                  ne: 'तालिम कार्यशालामा बिहान ७ देखि ९ बजेभित्र अनुकूल समयमा काम सुरु गर्न पाइन्छ। ठ्याक्कै ७ बजे सुरु हुने त मुख्य उत्पादन सिफ्टमा मात्र हो, अनि शुक्रबार दिउँसो २ बजे नै बन्द हुन्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was ist die Aufgabe des persönlichen Paten im Mentoring-Programm?',
                options: [
                  { key: 'a', label: 'a', text: 'Er hilft ein halbes Jahr lang bei allen Fragen im Betriebsalltag.' },
                  { key: 'b', label: 'b', text: 'Er kontrolliert jede Woche die Noten aus der Berufsschule.' },
                  { key: 'c', label: 'c', text: 'Er teilt als direkter Chef die täglichen Arbeitsaufgaben zu.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Rollen-Verneinungs-Falle',
                  en: 'Negated-Role Trap',
                  ne: 'भूमिका उल्ट्याउने जाल',
                },
                evidence: 'für das erste halbe Jahr eine erfahrene Fachkraft aus einem anderen Team als persönlichen Paten zur Seite. Dieser Pate beantwortet alle praktischen Alltagsfragen',
                explain: {
                  en: 'The mentor supports newcomers with everyday practical questions for six months and is explicitly neither a grade checker nor their boss.',
                  ne: 'मेन्टरले सुरुको ६ महिना दैनिक कामकाजका प्रश्नमा सघाउँछन्; उनीहरूले न स्कुलको नतिजा जाँच्छन् न त हाकिम नै हुन्।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was gilt für den Weiterbildungsfonds des Unternehmens?',
                options: [
                  { key: 'a', label: 'a', text: 'Man darf ihn erst nach fünf Jahren im Betrieb nutzen.' },
                  { key: 'b', label: 'b', text: 'Die Firma bezahlt für Fach- oder Sprachkurse bis zu 1.000 Euro pro Jahr.' },
                  { key: 'c', label: 'c', text: 'Nur Mitarbeitende in den Büros können Geld beantragen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Einschränkungs-Falle',
                  en: 'False-Restriction Trap',
                  ne: 'झूटो बन्देजको जाल',
                },
                evidence: 'übernimmt NordWerk für alle Mitarbeitenden aus Werkstatt und Büro die Gebühren für anerkannte Fach- oder Sprachkurse bis zu tausend Euro im Jahr',
                explain: {
                  en: 'NordWerk pays up to 1,000 Euro per year for approved specialist or language courses for both workshop and office staff right after probation.',
                  ne: 'परीक्षणकालपछि नै कार्यशाला र अफिस दुवैतिरका कर्मचारीले वर्षमा १,००० युरोसम्मको सीप वा भाषा कोर्सको खर्च कम्पनीबाट पाउँछन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum darf die Gruppe die große Montagehalle heute nicht betreten?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil dort gerade eine neue Solaranlage getestet wird.' },
                  { key: 'b', label: 'b', text: 'Weil der Boden heute frisch gestrichen wird.' },
                  { key: 'c', label: 'c', text: 'Weil dort ein verpflichtendes Sicherheitstraining läuft.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zeitachsen-Falle',
                  en: 'Past-Present-Future Trap',
                  ne: 'विगत, वर्तमान र भविष्य साट्ने जाल',
                },
                evidence: 'heute Vormittag führt die Werkfeuerwehr dort ein verpflichtendes Sicherheitstraining durch',
                explain: {
                  en: 'Today’s closure is due to a mandatory fire-brigade safety drill. The floor painting finished last week, and the solar test is next Monday.',
                  ne: 'आज बिहान त्यहाँ अनिवार्य सुरक्षा तालिम चलिरहेको छ। भुइँ पोत्ने काम अघिल्लो हप्तै सकियो र सोलार परीक्षण अर्को सोमबार छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wo bekommen die Neuen nach der Führung ihre Arbeitskleidung und Werkzeuge?',
                options: [
                  { key: 'a', label: 'a', text: 'Direkt am Hauptempfang im Erdgeschoss.' },
                  { key: 'b', label: 'b', text: 'In einem Fachgeschäft in der Lübecker Innenstadt.' },
                  { key: 'c', label: 'c', text: 'In der Kleiderkammer im Untergeschoss von Haus B.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Orts-Ausschluss-Falle',
                  en: 'Ruled-Out-Place Trap',
                  ne: 'नभएको ठाउँबाट झुक्क्याउने जाल',
                },
                evidence: 'Direkt nach unserer Tour gehen wir gemeinsam hinunter in die Kleiderkammer im Untergeschoss von Haus B.',
                explain: {
                  en: 'After the tour, the group goes down to the clothing depot in the basement of Building B. Both the city shop and the main reception are ruled out.',
                  ne: 'भ्रमणपछि टोली भवन B को बेसमेन्टमा रहेको लुगा वितरण कक्ष (Kleiderkammer) मा जान्छ। सहरको पसल र मुख्य रिसेप्सन दुवै होइन भनिएको छ।',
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
          'Sie hören ein Gespräch zwischen zwei Bekannten, die sich zufällig am Hauptbahnhof in Stuttgart treffen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Hannes und Selina treffen sich zufällig am Stuttgarter Hauptbahnhof.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Hannes? Mensch, was für ein Zufall! Stehst du hier am Stuttgarter Hauptbahnhof gerade mit einem Rollkoffer? Bist du etwa im Urlaub gewesen?',
                marks: [
                  ['Stuttgarter Hauptbahnhof', 'clue'],
                  ['im Urlaub gewesen', 'trap'],
                ],
              },
              {
                speaker: 'Hannes',
                gender: 'male',
                de: 'Hallo Selina! Nein, schön wär’s – ich komme gerade von einer dreitägigen Geschäftsreise aus Salzburg zurück. Das war tatsächlich meine allererste Dienstreise in meinem neuen Beruf!',
                marks: [
                  ['dreitägigen Geschäftsreise aus Salzburg', 'clue'],
                  ['in meinem neuen Beruf', 'clue'],
                ],
              },
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Stimmt ja, du hast doch letztes Jahr mutig den Quereinstieg gewagt! Du warst vorher jahrelang im Hotel tätig, oder? In welcher Branche arbeitest du jetzt eigentlich genau?',
                marks: [
                  ['vorher jahrelang im Hotel tätig', 'trap'],
                  ['In welcher Branche arbeitest du jetzt', 'clue'],
                ],
              },
              {
                speaker: 'Hannes',
                gender: 'male',
                de: 'Genau, nach acht Jahren an der Hotelrezeption wollte ich geregeltere Arbeitszeiten. Über eine neunmonatige IHK-Weiterbildung bin ich im Einkauf einer Firma für Medizintechnik gelandet. Und ich bin total froh über diesen Wechsel.',
                marks: [
                  ['nach acht Jahren an der Hotelrezeption', 'trap'],
                  ['im Einkauf einer Firma für Medizintechnik gelandet', 'answer'],
                ],
              },
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Medizintechnik, das klingt richtig spannend! Und warst du jetzt schon ganz allein bei den Geschäftspartnern in Salzburg?',
                marks: [
                  ['ganz allein bei den Geschäftspartnern', 'trap'],
                ],
              },
              {
                speaker: 'Hannes',
                gender: 'male',
                de: 'Zum Glück nicht allein! Meine Mentorin Frau Weber hat mich begleitet und mich allen Lieferanten persönlich vorgestellt. Sie macht diesen Job seit zwanzig Jahren und hat mir vor jedem Termin super Tipps gegeben.',
                marks: [
                  ['Zum Glück nicht allein!', 'answer'],
                  ['Meine Mentorin Frau Weber hat mich begleitet', 'answer'],
                ],
              },
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Das ist ja vorbildlich von deiner Firma! Und wie hat dir Salzburg gefallen? Hattest du abends genug Zeit, dir die Altstadt anzuschauen?',
                marks: [
                  ['abends genug Zeit, dir die Altstadt anzuschauen', 'trap'],
                ],
              },
              {
                speaker: 'Hannes',
                gender: 'male',
                de: 'Ach, leider überhaupt nicht! Unsere Gespräche gingen bis neunzehn Uhr, und danach musste ich im Hotelzimmer noch Protokolle schreiben. Von der Stadt habe ich kaum etwas gesehen – aber es war toll, die Lieferanten endlich mal persönlich statt nur am Telefon zu treffen.',
                marks: [
                  ['Ach, leider überhaupt nicht!', 'answer'],
                  ['Von der Stadt habe ich kaum etwas gesehen', 'answer'],
                  ['die Lieferanten endlich mal persönlich statt nur am Telefon zu treffen', 'clue'],
                ],
              },
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Das glaube ich dir sofort. Ich bin übrigens auch gerade auf dem Weg zu meinem Abendstudium in Wirtschaftsinformatik – mein Zug zur Hochschule fährt in zehn Minuten.',
                marks: [
                  ['Abendstudium in Wirtschaftsinformatik', 'clue'],
                ],
              },
              {
                speaker: 'Hannes',
                gender: 'male',
                de: 'Respekt, Selina! Arbeitest du denn weiterhin vierzig Stunden im Verlag, oder konntest du deine Stunden irgendwie verringern?',
                marks: [
                  ['weiterhin vierzig Stunden im Verlag', 'trap'],
                ],
              },
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Vierzig Stunden plus Studium hätte ich niemals gepackt. Meine Chefin war zum Glück total offen: Ich arbeite seit Semesterbeginn nur noch dreißig Stunden pro Woche und habe den Freitagnachmittag komplett frei zum Lernen. Bei den Studiengebühren übernimmt der Verlag immerhin die Hälfte, den Rest zahle ich selbst.',
                marks: [
                  ['Ich arbeite seit Semesterbeginn nur noch dreißig Stunden pro Woche', 'answer'],
                  ['Bei den Studiengebühren übernimmt der Verlag immerhin die Hälfte, den Rest zahle ich selbst.', 'answer'],
                ],
              },
              {
                speaker: 'Hannes',
                gender: 'male',
                de: 'Das ist doch ein sehr faires Angebot! Und wie läuft es bisher mit den Prüfungen? Kommst du mit den Vorlesungen gut mit?',
                marks: [
                  ['Kommst du mit den Vorlesungen gut mit', 'clue'],
                ],
              },
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Die Dozenten erklären wirklich verständlich und meine Lerngruppe ist super hilfsbereit. Am schwersten fällt es mir ehrlich gesagt, nach acht Stunden vor dem Computer abends um halb acht noch konzentriert bei der Sache zu bleiben. Manchmal fallen mir fast die Augen zu!',
                marks: [
                  ['Die Dozenten erklären wirklich verständlich', 'trap'],
                  ['Am schwersten fällt es mir ehrlich gesagt, nach acht Stunden vor dem Computer abends um halb acht noch konzentriert bei der Sache zu bleiben.', 'answer'],
                ],
              },
              {
                speaker: 'Hannes',
                gender: 'male',
                de: 'Verstehe ich gut – wir hatten dazu neulich in meiner Firma ein internes Zeitmanagement-Seminar, leider nur für unsere eigenen Angestellten. Aber sag mal, wollen wir uns nächsten Donnerstagabend mal ganz entspannt beim Thailänder neben deiner Hochschule treffen und in Ruhe weiterreden?',
                marks: [
                  ['internes Zeitmanagement-Seminar, leider nur für unsere eigenen Angestellten', 'trap'],
                  ['nächsten Donnerstagabend mal ganz entspannt beim Thailänder neben deiner Hochschule treffen', 'answer'],
                ],
              },
              {
                speaker: 'Selina',
                gender: 'female',
                de: 'Oh ja, sehr gern! Donnerstag habe ich vorlesungsfrei. Ich schreibe dir morgen die genaue Uhrzeit. Guten Heimweg, Hannes!',
                marks: [
                  ['Oh ja, sehr gern!', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Hannes arbeitet seit seinem Berufswechsel in der Medizintechnikbranche.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Alt-vs.-Neu-Beruf',
                  en: 'Former vs. Current Job Check',
                  ne: 'पुरानो र नयाँ पेशा छुट्याउने जाँच',
                },
                evidence: 'bin ich im Einkauf einer Firma für Medizintechnik gelandet',
                explain: {
                  en: 'He used to work at a hotel reception for eight years, and after retraining he now works in purchasing at a medical technology company.',
                  ne: 'उनी पहिले आठ वर्ष होटेल रिसेप्सनमा काम गर्थे, तर तालिमपछि अहिले मेडिकल टेक्नोलोजी कम्पनीको खरिद विभागमा काम गर्छन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Auf seiner Dienstreise nach Salzburg war Hannes ganz allein unterwegs.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Frage-Echo-Falle',
                  en: 'Question-Echo Trap',
                  ne: 'प्रश्नको शब्दमा फस्ने जाल',
                },
                evidence: 'Zum Glück nicht allein! Meine Mentorin Frau Weber hat mich begleitet',
                explain: {
                  en: 'Selina asks if he went alone, and Hannes immediately says no — his mentor Frau Weber went with him to introduce him to suppliers.',
                  ne: 'सेलिनाले एक्लै गएको हो भनेर सोध्दा हानेसले होइन, मेरी मेन्टर फ्राउ वेबर सँगै गएकी थिइन् भन्छन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Hannes hatte auf der Reise abends reichlich Freizeit, um die Stadt zu besichtigen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Wunsch-vs.-Realität-Falle',
                  en: 'Expectation vs. Reality Trap',
                  ne: 'अपेक्षा र यथार्थको जाल',
                },
                evidence: 'Ach, leider überhaupt nicht! Unsere Gespräche gingen bis neunzehn Uhr, und danach musste ich im Hotelzimmer noch Protokolle schreiben. Von der Stadt habe ich kaum etwas gesehen',
                explain: {
                  en: 'He had meetings until 19:00 and had to write reports afterward, so he barely saw Salzburg at all.',
                  ne: 'बेलुका ७ बजेसम्म बैठक थियो र पछि होटेलमा रिपोर्ट लेख्नुपर्‍यो, त्यसैले उनले सहर लगभग देख्नै पाएनन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Für ihr Abendstudium hat Selina ihre wöchentliche Arbeitszeit verringert.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Stunden-Vergleich',
                  en: 'Reduced-Hours Match',
                  ne: 'कामको घण्टा घटेको मिलान',
                },
                evidence: 'Ich arbeite seit Semesterbeginn nur noch dreißig Stunden pro Woche',
                explain: {
                  en: 'Instead of 40 hours, she reduced her workweek to 30 hours when the semester began, keeping Friday afternoons free.',
                  ne: '४० घण्टाको सट्टा सेमेस्टर सुरु भएदेखि उनी हप्तामा ३० घण्टा मात्र काम गर्छिन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Selinas Arbeitgeber bezahlt die kompletten Gebühren für ihr Studium.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ganz-vs.-Halb-Falle',
                  en: 'All vs. Half Trap',
                  ne: 'पूरा र आधा खर्चको जाल',
                },
                evidence: 'Bei den Studiengebühren übernimmt der Verlag immerhin die Hälfte, den Rest zahle ich selbst.',
                explain: {
                  en: 'Her publisher covers half ("die Hälfte") of the tuition fees, not the complete amount — she pays the rest herself.',
                  ne: 'कम्पनीले पढाइ शुल्कको आधा मात्र ("die Hälfte") तिरिदिन्छ, बाँकी उनी आफैँ तिर्छिन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Selina findet es am schwierigsten, abends nach einem langen Arbeitstag konzentriert zu bleiben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Schwierigkeits-Fokus',
                  en: 'Main-Difficulty Match',
                  ne: 'मुख्य कठिनाइ पहिचान',
                },
                evidence: 'Am schwersten fällt es mir ehrlich gesagt, nach acht Stunden vor dem Computer abends um halb acht noch konzentriert bei der Sache zu bleiben.',
                explain: {
                  en: 'Her professors and study group are great; her toughest challenge is staying focused at 19:30 after eight hours at the screen.',
                  ne: 'शिक्षक र साथीहरू राम्रा छन्; उनका लागि सबैभन्दा गाह्रो कुरा आठ घण्टा कम्प्युटरमा काम गरेपछि साँझ ध्यान टिकाउनु हो।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Hannes und Selina wollen nächste Woche gemeinsam ein Zeitmanagement-Seminar besuchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Plan-Verwechslungs-Falle',
                  en: 'Mixed-Plan Trap',
                  ne: 'योजना साट्ने जाल',
                },
                evidence: 'internes Zeitmanagement-Seminar, leider nur für unsere eigenen Angestellten. Aber sag mal, wollen wir uns nächsten Donnerstagabend mal ganz entspannt beim Thailänder neben deiner Hochschule treffen',
                explain: {
                  en: 'The time-management seminar already happened and was strictly internal for Hannes’s colleagues. Next Thursday they are meeting at a Thai restaurant instead.',
                  ne: 'समय व्यवस्थापन सेमिनार त पहिल्यै सकियो र त्यो हानेसको कम्पनीका कर्मचारीका लागि मात्र थियो। अर्को बिहीबार त उनीहरू थाई रेस्टुरेन्टमा भेट्ने योजना बनाउँछन्।',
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
          'Sie hören nun eine Radiodiskussion zum Thema „Quereinstieg mit 35 oder 45 – Mutiger Neustart oder zu großes Risiko?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Herr Lindner (b) oder Frau Dr. Seidel (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Immer mehr Berufstätige wechseln heute mitten im Arbeitsleben in eine völlig neue Branche.',
          options: [
            { key: 'a', text: 'Moderatorin Anja Bergmann' },
            { key: 'b', text: 'Markus Lindner' },
            { key: 'c', text: 'Dr. Kerstin Seidel' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Willkommen bei „Arbeitswelt im Gespräch“ auf Nordwest-Radio! Immer mehr Berufstätige wechseln heute mitten im Arbeitsleben in eine völlig neue Branche. Darüber diskutiere ich heute mit Markus Lindner, der mit achtunddreißig aus der Bank ausgestiegen ist und heute als Heizungs- und Solartechniker arbeitet, und mit Dr. Kerstin Seidel, Personalleiterin eines Maschinenbauunternehmens in Kassel. Schön, dass Sie hier sind!',
                marks: [
                  ['Immer mehr Berufstätige wechseln heute mitten im Arbeitsleben in eine völlig neue Branche.', 'clue'],
                  ['Heizungs- und Solartechniker', 'clue'],
                ],
              },
              {
                speaker: 'Markus Lindner',
                gender: 'male',
                de: 'Guten Tag! Ich möchte gleich ehrlich sein: Wer noch einmal ganz von vorn anfängt, muss anfangs fast immer finanzielle Einbußen hinnehmen. Während meiner zweijährigen Umschulung habe ich deutlich weniger verdient als zuvor in der Bank – ohne vorherige Ersparnisse wäre das sehr eng geworden.',
                marks: [
                  ['muss anfangs fast immer finanzielle Einbußen hinnehmen', 'answer'],
                  ['deutlich weniger verdient als zuvor', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Kerstin Seidel',
                gender: 'female',
                de: 'Da sprechen Sie eine echte Hürde an, Herr Lindner. Gleichzeitig sehe ich in vielen mittelständischen Firmen noch ein ganz anderes Problem: Personalabteilungen sortieren Bewerbungen mit ungewöhnlichem Lebenslauf oft viel zu schnell aus, nur weil ein klassisches Zeugnis fehlt.',
                marks: [
                  ['Personalabteilungen sortieren Bewerbungen mit ungewöhnlichem Lebenslauf oft viel zu schnell aus', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Dabei ist das Interesse enorm groß! Laut einer aktuellen Umfrage hat fast jeder dritte Beschäftigte in Deutschland schon einmal ernsthaft über einen Berufswechsel nachgedacht.',
                marks: [
                  ['Laut einer aktuellen Umfrage hat fast jeder dritte Beschäftigte in Deutschland schon einmal ernsthaft über einen Berufswechsel nachgedacht.', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Kerstin Seidel',
                gender: 'female',
                de: 'Und genau diese Menschen sollten wir nicht übersehen! In unseren Teams erleben wir nämlich jeden Tag, dass Quereinsteiger wertvolle Lebenserfahrung mitbringen und selbst bei schwierigen Kundengesprächen wunderbar ruhig bleiben. Das fachliche Wissen lässt sich nachlernen, aber diese Haltung ist Gold wert.',
                marks: [
                  ['Quereinsteiger wertvolle Lebenserfahrung mitbringen und selbst bei schwierigen Kundengesprächen wunderbar ruhig bleiben', 'answer'],
                ],
              },
              {
                speaker: 'Markus Lindner',
                gender: 'male',
                de: 'Stimmt, meine Erfahrung im Kundenkontakt aus der Bank hilft mir heute auf jeder Baustelle! Trotzdem warne ich davor, unüberlegt zu kündigen. Ich habe mir vor dem Wechsel zwei Wochen Urlaub genommen und ein kurzes unbezahltes Praktikum bei einem Handwerksbetrieb gemacht – so konnte ich testen, ob der Alltag wirklich zu mir passt.',
                marks: [
                  ['zwei Wochen Urlaub genommen und ein kurzes unbezahltes Praktikum bei einem Handwerksbetrieb gemacht', 'answer'],
                  ['ob der Alltag wirklich zu mir passt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Frau Dr. Seidel, reicht es denn, Quereinsteiger einfach einzustellen, oder müssen Unternehmen auch intern etwas verändern?',
                marks: [
                  ['intern etwas verändern', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Kerstin Seidel',
                gender: 'female',
                de: 'Man muss sie aktiv begleiten! Ohne eine feste Ansprechperson im Betrieb fühlen sich Quereinsteiger in den ersten Monaten schnell überfordert und geben frustriert auf. Deshalb bekommt bei uns jeder Neustarter sechs Monate lang eine erfahrene Mentorin an die Seite.',
                marks: [
                  ['Ohne eine feste Ansprechperson im Betrieb fühlen sich Quereinsteiger in den ersten Monaten schnell überfordert', 'answer'],
                  ['erfahrene Mentorin an die Seite', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Und noch ein Punkt zur Finanzierung, Herr Lindner: Viele unserer Hörerinnen vergessen leider, dass es für eine zweite Ausbildung oder Umschulung oft staatliche Zuschüsse wie den Bildungsgutschein gibt. Man sollte sich vor der Anmeldung unbedingt bei der Arbeitsagentur beraten lassen.',
                marks: [
                  ['für eine zweite Ausbildung oder Umschulung oft staatliche Zuschüsse wie den Bildungsgutschein gibt', 'answer'],
                  ['vor der Anmeldung unbedingt bei der Arbeitsagentur beraten lassen', 'answer'],
                ],
              },
              {
                speaker: 'Markus Lindner',
                gender: 'male',
                de: 'Unbedingt, mir hat diese Beratung damals sehr geholfen! Und wenn mich heute jemand fragt, ob sich das ganze Risiko gelohnt hat, sage ich ganz klar ja: Wenn ich abends eine fertige Solaranlage auf einem Dach sehe, gehe ich zufrieden nach Hause – diesen Schritt habe ich keine Sekunde bereut.',
                marks: [
                  ['Wenn ich abends eine fertige Solaranlage auf einem Dach sehe, gehe ich zufrieden nach Hause – diesen Schritt habe ich keine Sekunde bereut.', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Kerstin Seidel',
                gender: 'female',
                de: 'Das ist das schönste Beispiel dafür, dass Lernen nicht mit fünfundzwanzig endet. Wenn Firmen mutiger einstellen und gute Einarbeitung bieten, gewinnen am Ende beide Seiten.',
                marks: [
                  ['gewinnen am Ende beide Seiten', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Herzlichen Dank an Dr. Kerstin Seidel und Markus Lindner für dieses offene Gespräch! Alle Links zur Weiterbildungsberatung finden Sie ab sofort auf unserer Senderseite.',
                marks: [
                  ['Links zur Weiterbildungsberatung', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Ein beruflicher Neustart bedeutet am Anfang fast immer, dass man weniger Geld verdient.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erfahrungs-Zuordnung',
                  en: 'Personal-Experience Match',
                  ne: 'व्यक्तिगत अनुभव पहिचान',
                },
                evidence: 'Wer noch einmal ganz von vorn anfängt, muss anfangs fast immer finanzielle Einbußen hinnehmen. Während meiner zweijährigen Umschulung habe ich deutlich weniger verdient als zuvor in der Bank',
                explain: {
                  en: 'Markus Lindner opens by stressing that starting over almost always brings lower income at first ("finanzielle Einbußen"), as he experienced during his two-year retraining.',
                  ne: 'नयाँ पेसा थाल्दा सुरुमा आम्दानी घट्छ भनेर मार्कुस लिन्ड्नर सुरुमै बताउँछन्, जसरी उनको दुई वर्षको तालिममा भएको थियो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Viele Firmen lehnen Bewerbungen ohne klassischen Lebenslauf noch zu schnell ab.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kritik-Zuordnung',
                  en: 'Critique Attribution',
                  ne: 'आलोचना पहिचान',
                },
                evidence: 'Personalabteilungen sortieren Bewerbungen mit ungewöhnlichem Lebenslauf oft viel zu schnell aus',
                explain: {
                  en: 'HR director Dr. Kerstin Seidel criticizes HR departments for filtering out unconventional CVs ("ungewöhnlichem Lebenslauf") too quickly.',
                  ne: 'डा. केर्स्टिन साइडलले धेरै कम्पनीका HR विभागले फरक बायोडाटा भएका निवेदकलाई हतारमा अस्वीकार गर्छन् भनेर आलोचना गर्छिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Fast jeder dritte Arbeitnehmende hat schon einmal ernsthaft über einen Jobwechsel nachgedacht.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Studien-Falle',
                  en: 'Host-Survey Trap',
                  ne: 'सञ्चालकले भनेको तथ्याङ्क पहिचान',
                },
                evidence: 'Laut einer aktuellen Umfrage hat fast jeder dritte Beschäftigte in Deutschland schon einmal ernsthaft über einen Berufswechsel nachgedacht.',
                explain: {
                  en: 'Don’t skip the host! Moderatorin Anja Bergmann introduces this survey figure ("fast jeder dritte Beschäftigte").',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्! करिब हरेक तीनमध्ये एक कर्मचारीले पेशा बदल्ने सोचेका छन् भन्ने सर्वेक्षण अन्या बेर्गमानले नै सुनाएकी हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Quereinsteiger bleiben bei anstrengenden Gesprächen mit Kunden oft besonders gelassen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Synonym-Zuordnung',
                  en: 'Synonym Match (ruhig = gelassen)',
                  ne: 'समानार्थी मिलान (ruhig = gelassen)',
                },
                evidence: 'Quereinsteiger wertvolle Lebenserfahrung mitbringen und selbst bei schwierigen Kundengesprächen wunderbar ruhig bleiben',
                explain: {
                  en: 'Dr. Kerstin Seidel highlights that career changers bring life experience and stay calm ("ruhig" = gelassen) during tough customer talks.',
                  ne: 'डा. केर्स्टिन साइडलले नयाँ क्षेत्रबाट आएकाहरू गाह्रो ग्राहक कुराकानीमा पनि शान्त ("ruhig" = gelassen) रहन्छन् भनी प्रशंसा गर्छिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Mit einem kurzen Praktikum während des Urlaubs kann man den Wunschberuf erst einmal testen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Tipp-Zuordnung',
                  en: 'Practical-Tip Match',
                  ne: 'व्यावहारिक सुझाव पहिचान',
                },
                evidence: 'Ich habe mir vor dem Wechsel zwei Wochen Urlaub genommen und ein kurzes unbezahltes Praktikum bei einem Handwerksbetrieb gemacht – so konnte ich testen, ob der Alltag wirklich zu mir passt.',
                explain: {
                  en: 'Markus Lindner advises testing the new job first — he used two weeks of vacation for a short unpaid internship before quitting.',
                  ne: 'मार्कुस लिन्ड्नरले पहिले दुई हप्ता बिदा लिएर छोटो इन्टर्नशिप गरेर नयाँ काम सुहाउँछ कि नाइँ जाँच्न सल्लाह दिन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Fehlt eine feste Begleitung im Betrieb, fühlen sich Quereinsteiger anfangs schnell überfordert.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Question vs. Answer Trap',
                  ne: 'प्रश्न र उत्तर छुट्याउने जाल',
                },
                evidence: 'Ohne eine feste Ansprechperson im Betrieb fühlen sich Quereinsteiger in den ersten Monaten schnell überfordert',
                explain: {
                  en: 'The host only asks what companies should change; it is Dr. Kerstin Seidel who says newcomers quickly feel overwhelmed without a dedicated contact person.',
                  ne: 'सञ्चालकले प्रश्न मात्र सोधेकी हुन्; सहयोगी व्यक्ति नभए नयाँ मान्छे सुरुका महिनामा आत्तिन्छन् भन्ने भनाइ डा. केर्स्टिन साइडलको हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Vor Beginn einer zweiten Ausbildung sollte man sich nach staatlicher Geldhilfe erkundigen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Hinweis-Falle',
                  en: 'Host-Advice Trap',
                  ne: 'सञ्चालकको सुझाव पहिचान',
                },
                evidence: 'dass es für eine zweite Ausbildung oder Umschulung oft staatliche Zuschüsse wie den Bildungsgutschein gibt. Man sollte sich vor der Anmeldung unbedingt bei der Arbeitsagentur beraten lassen.',
                explain: {
                  en: 'Moderatorin Anja Bergmann brings up public grants ("staatliche Zuschüsse") and urges listeners to get advice at the employment agency beforehand; Lindner only agrees afterward.',
                  ne: 'दोस्रो तालिमका लागि सरकारी अनुदान (Bildungsgutschein) बारे पहिले नै बुझ्नुपर्छ भन्ने सुझाव सञ्चालक अन्या बेर्गमानले दिएकी हुन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Wer abends stolz auf seine praktische Arbeit blickt, bereut den Berufswechsel nicht.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Markus Lindner' },
                  { key: 'c', label: 'c', text: 'Dr. Kerstin Seidel' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schlussfazit-Zuordnung',
                  en: 'Closing-Conclusion Match',
                  ne: 'अन्तिम निष्कर्ष पहिचान',
                },
                evidence: 'Wenn ich abends eine fertige Solaranlage auf einem Dach sehe, gehe ich zufrieden nach Hause – diesen Schritt habe ich keine Sekunde bereut.',
                explain: {
                  en: 'Markus Lindner concludes that seeing a finished solar system at the end of the day makes him go home happy and never regret switching careers.',
                  ne: 'बेलुका छतमा तयार भएको सोलार प्रणाली देख्दा सन्तोष लाग्छ र पेशा बदलेकोमा एक सेकेन्ड पनि पछुतो छैन भनेर मार्कुस लिन्ड्नरले भन्छन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über ein berufsbegleitendes Abendstudium. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Nina absolviert ein berufsbegleitendes Abendstudium in Bochum.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'berufswege-blog.de/nina-im-abendstudium',
            subhead: 'Von Nina Kowalski · 14. März · Kategorie: Abendstudium & Praxis',
            paragraphs: [
              {
                de: 'Hallo zusammen! Gestern habe ich meine letzte Klausur im dritten Semester geschrieben und möchte heute endlich ehrlich berichten, wie mein Abendstudium in Wirtschaftsingenieurwesen in Bochum wirklich läuft. Viele fragen mich, ob ich meine Arbeit als Zahntechnikerin gehasst habe. Ganz im Gegenteil: Die feine Handarbeit im Labor macht mir nach wie vor große Freude, aber ich wollte zusätzlich verstehen, wie Produktionsplanung und Projektleitung im Hintergrund funktionieren.',
                marks: [
                  ['ob ich meine Arbeit als Zahntechnikerin gehasst habe. Ganz im Gegenteil: Die feine Handarbeit im Labor macht mir nach wie vor große Freude', 'answer'],
                  ['Produktionsplanung und Projektleitung', 'clue'],
                ],
              },
              {
                de: 'Mein Wochenplan ist natürlich ziemlich eng getaktet. Montag-, Mittwoch- und Donnerstagabend sitze ich jeweils von achtzehn Uhr bis einundzwanzig Uhr fünfzehn im Hörsaal. Ohne das Entgegenkommen meines Chefs hätte das nie geklappt: Zu Beginn des Studiums durfte ich meine reguläre Arbeitszeit im Betrieb von vierzig auf zweiunddreißig Stunden pro Woche reduzieren, damit mir der Dienstagnachmittag komplett für Übungen und Laborberichte bleibt.',
                marks: [
                  ['Montag-, Mittwoch- und Donnerstagabend', 'clue'],
                  ['meine reguläre Arbeitszeit im Betrieb von vierzig auf zweiunddreißig Stunden pro Woche reduzieren', 'answer'],
                ],
              },
              {
                de: 'Trotzdem war das erste Semester ein echter Schock für mich. Da meine Berufsschulzeit schon sechs Jahre zurücklag, rauschten die Mathematik- und Statistikvorlesungen in einem unglaublichen Tempo an mir vorbei. Bei der allerersten Statistikprüfung bin ich sogar knapp durchgefallen – ein ziemlich frustrierender Moment! Erst als ich mich mit drei älteren Kommilitonen zu einer festen Lerngruppe zusammenschloss, platzte der Knoten und ich bestand die Wiederholung locker.',
                marks: [
                  ['Bei der allerersten Statistikprüfung bin ich sogar knapp durchgefallen', 'answer'],
                  ['bestand die Wiederholung locker', 'trap'],
                ],
              },
              {
                de: 'Eine besonders positive Überraschung erlebte ich direkt an meinem Arbeitsplatz. Unser Abteilungsleiter Herr Kramer bot mir von sich aus an, mein betrieblicher Mentor zu werden. Alle zwei Wochen setzen wir uns freitags eine halbe Stunde zusammen und schauen gemeinsam, wie sich die theoretischen Methoden aus meinen Abendseminaren auf echte Kundenaufträge in unserem Labor übertragen lassen.',
                marks: [
                  ['Unser Abteilungsleiter Herr Kramer bot mir von sich aus an, mein betrieblicher Mentor zu werden.', 'clue'],
                  ['schauen gemeinsam, wie sich die theoretischen Methoden aus meinen Abendseminaren auf echte Kundenaufträge in unserem Labor übertragen lassen.', 'answer'],
                ],
              },
              {
                de: 'Natürlich bleibt neben Job und Hochschule deutlich weniger Zeit für Hobbys als früher. Meinen Volleyballverein musste ich während der intensiven Prüfungsmonate schweren Herzens pausieren lassen. Eine goldene Regel breche ich aber niemals: Der Sonntag gehört ganz ohne Fachbücher langen Spaziergängen, meiner Familie oder Treffen mit Freunden – sonst wäre mein Kopf am Montagmorgen komplett leer.',
                marks: [
                  ['Volleyballverein musste ich während der intensiven Prüfungsmonate schweren Herzens pausieren', 'trap'],
                  ['Der Sonntag gehört ganz ohne Fachbücher langen Spaziergängen, meiner Familie oder Treffen mit Freunden', 'answer'],
                ],
              },
              {
                de: 'Wem würde ich ein berufsbegleitendes Studium empfehlen? Allen, die gern konkret weiterkommen und Theorie sofort im Alltag ausprobieren möchten. Gleichzeitig rate ich dringend dazu, schon vor der Anmeldung offen mit dem Arbeitgeber über flexible Arbeitszeiten zu sprechen – ohne Rückhalt im Betrieb wird die Doppelbelastung auf Dauer einfach ungesund.',
                marks: [
                  ['rate ich dringend dazu, schon vor der Anmeldung offen mit dem Arbeitgeber über flexible Arbeitszeiten zu sprechen', 'answer'],
                  ['ohne Rückhalt im Betrieb wird die Doppelbelastung auf Dauer einfach ungesund.', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Nina hat das Abendstudium begonnen, weil ihr die Arbeit im Labor keinen Spaß mehr machte.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Motiv-Umkehr-Falle',
              en: 'Reversed-Motive Trap',
              ne: 'उद्देश्य उल्ट्याउने जाल',
            },
            evidence: 'Ganz im Gegenteil: Die feine Handarbeit im Labor macht mir nach wie vor große Freude',
            explain: {
              en: 'She explicitly says the opposite ("Ganz im Gegenteil"): she still enjoys her hands-on lab work, and simply wanted to learn planning and project management on top.',
              ne: 'उनले ठीक उल्टो कुरा ("Ganz im Gegenteil") लेखेकी छन्: उनलाई ल्याबको काम अझै रमाइलो लाग्छ, थप योजना र व्यवस्थापन सिक्न मात्र पढेकी हुन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Seit Beginn des Abendstudiums arbeitet Nina weniger Stunden pro Woche im Betrieb.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zahlen-Bestätigung',
              en: 'Hours-Reduction Match',
              ne: 'घण्टा घटेको सीधा मिलान',
            },
            evidence: 'Zu Beginn des Studiums durfte ich meine reguläre Arbeitszeit im Betrieb von vierzig auf zweiunddreißig Stunden pro Woche reduzieren',
            explain: {
              en: 'Her boss agreed to cut her weekly work hours from 40 down to 32 at the start of her degree.',
              ne: 'पढाइ सुरु गर्दा हाकिमले उनको कामको समय हप्तामा ४० घण्टाबाट घटाएर ३२ घण्टा गरिदिएका छन्।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Nina bestand ihre allererste Statistikprüfung sofort mit einem guten Ergebnis.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Erstversuch-vs.-Wiederholung-Falle',
              en: 'First Attempt vs. Retake Trap',
              ne: 'पहिलो र दोस्रो प्रयास साट्ने जाल',
            },
            evidence: 'Bei der allerersten Statistikprüfung bin ich sogar knapp durchgefallen',
            explain: {
              en: 'She narrowly failed ("knapp durchgefallen") the very first statistics exam; she only passed easily on the retake after joining a study group.',
              ne: 'पहिलो तथ्याङ्क परीक्षामा त उनी थोरैले फेल भइन् ("knapp durchgefallen"); समूहमा पढेपछि पुनःपरीक्षामा मात्र सजिलै पास भएकी हुन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Ninas Abteilungsleiter hilft ihr regelmäßig dabei, Theorie aus dem Studium praktisch anzuwenden.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Paraphrase-Bestätigung',
              en: 'Paraphrase Match',
              ne: 'समानार्थी मिलान',
            },
            evidence: 'Alle zwei Wochen setzen wir uns freitags eine halbe Stunde zusammen und schauen gemeinsam, wie sich die theoretischen Methoden aus meinen Abendseminaren auf echte Kundenaufträge in unserem Labor übertragen lassen.',
            explain: {
              en: 'Her department head Herr Kramer volunteered as her mentor and meets her every two weeks to connect evening-class theory to real lab orders.',
              ne: 'उनका विभाग प्रमुख हेर क्रामरले हरेक दुई हप्तामा बसेर साँझको कक्षाको सिद्धान्तलाई ल्याबको वास्तविक काममा जोड्न सघाउँछन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Nina nutzt auch die Sonntage regelmäßig, um Fachbücher für ihre Vorlesungen zu lesen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Ohne-Verneinungs-Falle',
              en: 'Without-Negation Trap',
              ne: '"ohne" नकार शब्दको जाल',
            },
            evidence: 'Der Sonntag gehört ganz ohne Fachbücher langen Spaziergängen, meiner Familie oder Treffen mit Freunden',
            explain: {
              en: 'Watch "ganz ohne Fachbücher": Sundays are her strict textbook-free day for walks, family, and friends.',
              ne: '"ganz ohne Fachbücher" (किताबै नछोई) मा ध्यान दिनुहोस्: आइतबार उनी घुम्न, परिवार र साथीभाइका लागि मात्र राख्छिन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Nina empfiehlt, vor Beginn eines Abendstudiums mit der Firma über passende Arbeitszeiten zu sprechen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ratgeber-Übereinstimmung',
              en: 'Advice-Statement Match',
              ne: 'सुझावको सीधा मिलान',
            },
            evidence: 'rate ich dringend dazu, schon vor der Anmeldung offen mit dem Arbeitgeber über flexible Arbeitszeiten zu sprechen',
            explain: {
              en: 'She strongly advises ("rate ich dringend dazu") talking openly with your employer about flexible hours before signing up.',
              ne: 'भर्ना हुनुअगाडि नै कामको लचिलो समयबारे कम्पनीसँग खुलस्त कुरा गर्न उनी कडा सल्लाह दिन्छिन्।',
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
          prompt: 'Wo arbeitet der Ausbildungsleiter Oliver Graf?',
          options: [
            { key: 'a', text: 'In einer städtischen Grundschule.' },
            { key: 'b', text: 'In einem Logistikzentrum bei Ulm.' },
            { key: 'c', text: 'In einem internationalen Reisebüro.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Tandem im Betrieb – Warum immer mehr Firmen auf Mentoring setzen',
            subhead: 'Wirtschaftsblatt Südwest · Arbeitswelt & Ausbildung',
            paragraphs: [
              {
                de: 'Jedes Jahr beenden in Deutschland tausende Auszubildende und Quereinsteiger ihren neuen Job bereits während der ersten sechs Monate. Lange glaubten viele Betriebe, vor allem ein zu niedriges Gehalt oder lange Arbeitswege seien schuld daran. Neuere Befragungen zeigen jedoch ein anderes Bild: Am häufigsten kündigen Neulinge, weil sie sich bei der Einarbeitung mit ungeschriebenen Regeln und komplizierten Abläufen allein gelassen fühlen.',
                marks: [
                  ['ein zu niedriges Gehalt oder lange Arbeitswege seien schuld daran', 'trap'],
                  ['Am häufigsten kündigen Neulinge, weil sie sich bei der Einarbeitung mit ungeschriebenen Regeln und komplizierten Abläufen allein gelassen fühlen.', 'answer'],
                ],
              },
              {
                de: 'Genau deshalb führte Oliver Graf, Ausbildungsleiter in einem großen Logistikzentrum bei Ulm, vor zwei Jahren ein festes Mentoring-Programm ein. Jeder neue Mitarbeitende bekommt eine erfahrene Kollegin oder einen Kollegen als Paten zugeteilt – und zwar bewusst nicht die direkte Vorgesetzte, damit man auch unsichere oder kritische Fragen ganz offen stellen kann, ohne Angst vor einer schlechten Bewertung zu haben.',
                marks: [
                  ['Logistikzentrum bei Ulm', 'clue'],
                  ['bewusst nicht die direkte Vorgesetzte, damit man auch unsichere oder kritische Fragen ganz offen stellen kann, ohne Angst vor einer schlechten Bewertung zu haben.', 'answer'],
                ],
              },
              {
                de: 'Damit das Programm im hektischen Betriebsalltag nicht untergeht, verlangt das Ulmer Unternehmen von seinen Mentoren keine unbezahlten Überstunden. Alle Paten erhalten zwei feste bezahlte Arbeitsstunden pro Woche für Gespräche sowie vorab einen eintägigen Workshop zu hilfreichem Feedback.',
                marks: [
                  ['zwei feste bezahlte Arbeitsstunden pro Woche', 'clue'],
                  ['eintägigen Workshop', 'trap'],
                ],
              },
              {
                de: 'Der Erfolg überraschte sogar anfangs kritische Abteilungsleiter: Die Abbruchquote in der Probezeit sank innerhalb von achtzehn Monaten um mehr als die Hälfte. Gleichzeitig berichten viele ältere Mentorinnen und Mentoren von einem unerwarteten Nebeneffekt: Geldprämien gibt es zwar nicht, aber sie lernen im Austausch mit den jungen Auszubildenden ganz nebenbei nützliche digitale Werkzeuge und neue Computerprogramme kennen.',
                marks: [
                  ['Geldprämien gibt es zwar nicht', 'trap'],
                  ['sie lernen im Austausch mit den jungen Auszubildenden ganz nebenbei nützliche digitale Werkzeuge und neue Computerprogramme kennen.', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Nachtzug statt Kurzstreckenflug – Wie sich Geschäftsreisen verändern',
            subhead: 'Norddeutsche Zeitung · Mobilität & Beruf',
            paragraphs: [
              {
                de: 'Jahrzehntelang galt es im Vertrieb oder in der Beratung als völlig normal, morgens um sechs Uhr von Hamburg nach München zu fliegen und am selben Abend wieder zurückzukehren. Heute verändern gestiegene Ticketpreise, Klimaziele der Unternehmen und zuverlässige Videokonferenzen das geschäftliche Reisen grundlegend.',
                marks: [
                  ['morgens um sechs Uhr von Hamburg nach München zu fliegen', 'clue'],
                  ['verändern gestiegene Ticketpreise, Klimaziele der Unternehmen und zuverlässige Videokonferenzen das geschäftliche Reisen', 'clue'],
                ],
              },
              {
                de: 'Ein klares Beispiel liefert die mittelständische Firma „KlarBlick Beratung“ aus Bremen, die im vergangenen Jahr ihre gesamte Reiserichtlinie überarbeitete. Kurze einstündige Routinebesprechungen finden heute konsequent per Videokonferenz statt. Persönlich ins Auto oder in den Zug steigen die Beraterinnen und Berater nur noch für Projektstarts, mehrtägige Workshops und heikle Vertragsverhandlungen.',
                marks: [
                  ['Kurze einstündige Routinebesprechungen finden heute konsequent per Videokonferenz statt.', 'trap'],
                  ['nur noch für Projektstarts, mehrtägige Workshops und heikle Vertragsverhandlungen.', 'answer'],
                ],
              },
              {
                de: 'Für alle Inlandsstrecken unter sechs Stunden Fahrtzeit ist die Bahn inzwischen Pflicht. Besonders gut kommt bei der Belegschaft eine ungewöhnliche Regel für Ziele wie Wien, Basel oder Amsterdam an: Obwohl Flugverbindungen weiter bestehen, bezahlt die Firma ein eigenes Schlafabteil im Nachtzug, damit die Reisenden am nächsten Morgen ausgeschlafen und ohne Flughafenstress beim Kunden ankommen.',
                marks: [
                  ['Obwohl Flugverbindungen weiter bestehen', 'trap'],
                  ['bezahlt die Firma ein eigenes Schlafabteil im Nachtzug, damit die Reisenden am nächsten Morgen ausgeschlafen und ohne Flughafenstress beim Kunden ankommen.', 'answer'],
                ],
              },
              {
                de: 'Viele Angestellte loben das ruhigere Arbeitstempo unterwegs und die gute WLAN-Verbindung in den Zügen. Dennoch verschweigt die Reisemanagerin von KlarBlick nicht das größte Alltagsproblem: Häufige Zugverspätungen gefährden immer wieder eng geplante Kundentermine am Nachmittag. Deshalb plant das Unternehmen heute grundsätzlich mindestens neunzig Minuten Pufferzeit vor jedem wichtigen Gespräch ein.',
                marks: [
                  ['gute WLAN-Verbindung in den Zügen', 'trap'],
                  ['Häufige Zugverspätungen gefährden immer wieder eng geplante Kundentermine am Nachmittag.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Warum verlassen viele neue Mitarbeitende laut Text 1 den Betrieb schon in der Probezeit?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die Bezahlung deutlich schlechter ist als versprochen.' },
              { key: 'b', label: 'b', text: 'Weil sie bei der Einarbeitung zu wenig persönliche Unterstützung erleben.' },
              { key: 'c', label: 'c', text: 'Weil der Weg zur Arbeit morgens zu lange dauert.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Alte-Annahme-vs.-Studie-Falle',
              en: 'Old-Belief vs. Survey-Fact Trap',
              ne: 'पुरानो अनुमान र नयाँ तथ्यको जाल',
            },
            evidence: 'Am häufigsten kündigen Neulinge, weil sie sich bei der Einarbeitung mit ungeschriebenen Regeln und komplizierten Abläufen allein gelassen fühlen.',
            explain: {
              en: 'Pay and commute were what companies previously assumed; recent surveys show newcomers mostly quit because they feel left alone during onboarding.',
              ne: 'तलब वा टाढाको बाटो त कम्पनीको पुरानो अनुमान मात्र थियो; खासमा सुरुको सिकाइमा एक्लो महसुस भएकाले धेरैले काम छोड्छन्।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Warum übernimmt im Ulmer Betrieb absichtlich nicht die direkte Chefin das Mentoring?',
            options: [
              { key: 'a', label: 'a', text: 'Damit Neulinge frei fragen können, ohne Angst vor einer schlechten Beurteilung.' },
              { key: 'b', label: 'b', text: 'Weil Abteilungsleiterinnen keinen Workshop besuchen dürfen.' },
              { key: 'c', label: 'c', text: 'Weil Vorgesetzte die ungeschriebenen Regeln im Lager nicht kennen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Damit-Zweck-Match',
              en: 'Purpose-Clause Match',
              ne: '"damit" उद्देश्य मिलान',
            },
            evidence: 'bewusst nicht die direkte Vorgesetzte, damit man auch unsichere oder kritische Fragen ganz offen stellen kann, ohne Angst vor einer schlechten Bewertung zu haben.',
            explain: {
              en: 'Option a directly paraphrases "ohne Angst vor einer schlechten Bewertung" (without fear of a bad evaluation).',
              ne: 'नयाँ मान्छेले नराम्रो मूल्याङ्कन होला कि भन्ने डरबिना खुलेर प्रश्न सोध्न सकून् भनेर प्रत्यक्ष हाकिमलाई मेन्टर नराखिएको हो।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Welchen unerwarteten Vorteil haben viele ältere Mentoren durch das Programm?',
            options: [
              { key: 'a', label: 'a', text: 'Sie erhalten jedes Jahr eine hohe Geldprämie.' },
              { key: 'b', label: 'b', text: 'Sie dürfen zwei Stunden früher nach Hause gehen.' },
              { key: 'c', label: 'c', text: 'Sie lernen von den Jüngeren neue digitale Programme kennen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zwar-Aber-Falle',
              en: 'Concession-Pivot Trap',
              ne: '"zwar … aber" मोडको जाल',
            },
            evidence: 'sie lernen im Austausch mit den jungen Auszubildenden ganz nebenbei nützliche digitale Werkzeuge und neue Computerprogramme kennen.',
            explain: {
              en: 'The text explicitly rules out cash bonuses ("Geldprämien gibt es zwar nicht"); the unexpected bonus is picking up useful digital tools and software from younger trainees.',
              ne: 'नगद बोनस त दिइँदैन ("Geldprämien gibt es zwar nicht"), बरु युवा प्रशिक्षार्थीसँगको सिकाइमा नयाँ डिजिटल टुल्स र सफ्टवेयर सिक्न पाइन्छ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Für welche Termine fahren die Berater von „KlarBlick“ heute noch persönlich zu Kunden?',
            options: [
              { key: 'a', label: 'a', text: 'Für Projektstarts, Workshops und wichtige Verhandlungen.' },
              { key: 'b', label: 'b', text: 'Für kurze wöchentliche Routinegespräche von einer Stunde.' },
              { key: 'c', label: 'c', text: 'Ausschließlich für Besuche im europäischen Ausland.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Video-vs.-Präsenz-Falle',
              en: 'Online vs. In-Person Trap',
              ne: 'भिडियो र प्रत्यक्ष भेट साट्ने जाल',
            },
            evidence: 'Persönlich ins Auto oder in den Zug steigen die Beraterinnen und Berater nur noch für Projektstarts, mehrtägige Workshops und heikle Vertragsverhandlungen.',
            explain: {
              en: 'Short one-hour status talks are now strictly online; in-person travel is reserved for project kickoffs, workshops, and delicate contract negotiations.',
              ne: 'एक घण्टाको नियमित बैठक त अनलाइनमै हुन्छ; प्रोजेक्ट सुरुवात, वर्कसप र महत्त्वपूर्ण सम्झौताका लागि मात्र प्रत्यक्ष यात्रा गरिन्छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum bucht das Bremer Unternehmen auf längeren Strecken Schlafabteile im Nachtzug?',
            options: [
              { key: 'a', label: 'a', text: 'Weil es keine Flugverbindungen nach Wien oder Amsterdam mehr gibt.' },
              { key: 'b', label: 'b', text: 'Weil Nachtzüge immer schneller sind als jedes Flugzeug.' },
              { key: 'c', label: 'c', text: 'Damit die Mitarbeitenden ausgeruht und stressfrei beim Kunden ankommen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Obwohl-Falle',
              en: 'Although-Distractor Trap',
              ne: '"Obwohl" विरोधाभासको जाल',
            },
            evidence: 'bezahlt die Firma ein eigenes Schlafabteil im Nachtzug, damit die Reisenden am nächsten Morgen ausgeschlafen und ohne Flughafenstress beim Kunden ankommen.',
            explain: {
              en: 'Flights still exist ("Obwohl Flugverbindungen weiter bestehen"); the firm pays for sleeper compartments so staff arrive rested ("ausgeschlafen") and without airport stress.',
              ne: 'विमान सेवा त अझै चलिरहेकै छ ("Obwohl … bestehen"); कर्मचारी आरामले निदाएर तनावबिना ग्राहककहाँ पुगून् भनेर नाइट ट्रेन बुक गरिन्छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was erschwert laut der Reisemanagerin manchmal die Dienstreisen mit der Bahn?',
            options: [
              { key: 'a', label: 'a', text: 'Das fehlende Internet in den Fernzügen.' },
              { key: 'b', label: 'b', text: 'Verspätete Züge bei knapp geplanten Terminen.' },
              { key: 'c', label: 'c', text: 'Mangelndes Interesse der Mitarbeitenden an Zugreisen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Lob-vs.-Kritik-Falle',
              en: 'Praise vs. Hurdle Trap',
              ne: 'प्रशंसा र समस्या साट्ने जाल',
            },
            evidence: 'Häufige Zugverspätungen gefährden immer wieder eng geplante Kundentermine am Nachmittag.',
            explain: {
              en: 'Staff actually praise the calm pace and good Wi-Fi; the main problem is frequent train delays threatening tightly scheduled afternoon meetings.',
              ne: 'ट्रेनको वाइफाइ र शान्त वातावरणको त तारिफै भएको छ; मुख्य समस्या त ट्रेन ढिलो हुँदा साँघुरो समयमा राखिएको बैठक बिग्रिने डर हो।',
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
          prompt: 'Ihr Kollege sucht ein günstiges, technisch geprüftes Fahrrad für den täglichen Weg zur Arbeit.',
          answer: 'e',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Beruf, Weiterbildung & Karriere',
            cards: [
              {
                key: 'a',
                title: 'IHK-Praxiszentrum – Quereinstieg Buchhaltung am Abend',
                de: 'Neu durchstarten ohne kaufmännische Vorbildung! In sechs Monaten lernen Sie dienstags und donnerstags (18:30–21:00 Uhr) neben dem Beruf alles über Rechnungen, Steuern und Lohnabrechnung. Abschluss mit anerkanntem IHK-Zertifikat. Förderung über Bildungsgutschein möglich.',
                marks: [
                  ['ohne kaufmännische Vorbildung', 'clue'],
                  ['dienstags und donnerstags (18:30–21:00 Uhr) neben dem Beruf', 'answer'],
                  ['anerkanntem IHK-Zertifikat', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Hotel „BahnBlick“ Hannover – Business-Komfort am Gleis',
                de: 'Auf Geschäftsreise mit der Bahn? Nur zwei Gehminuten vom Hauptbahnhof Hannover bieten wir schallisolierte Zimmer mit großem Schreibtisch, schnellem Glasfaser-WLAN und reichhaltigem Frühstück bereits ab 5:30 Uhr morgens. Express-Check-in per App.',
                marks: [
                  ['Nur zwei Gehminuten vom Hauptbahnhof Hannover', 'answer'],
                  ['schallisolierte Zimmer', 'clue'],
                  ['Frühstück bereits ab 5:30 Uhr morgens', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Handwerkskammer Rheinland – Schnupperwoche Duale Ausbildung',
                de: 'Studium zu theoretisch oder noch unschlüssig nach dem Schulabschluss? Junge Erwachsene zwischen 17 und 25 Jahren testen fünf Tage lang praktisch die Bereiche Elektrotechnik, Tischlerei und Heizungsbau. Sicherheitsschuhe stellen wir kostenlos.',
                marks: [
                  ['Studium zu theoretisch', 'clue'],
                  ['zwischen 17 und 25 Jahren testen fünf Tage lang praktisch die Bereiche Elektrotechnik, Tischlerei und Heizungsbau', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Akademie für Fachkräfte – Englisch für Geschäftsreisen (Vollzeit)',
                de: 'Fit für internationale Meetings, Hotels und Verhandlungen! Intensiver Wochenkurs (Montag bis Freitag, 8:30–15:30 Uhr) mit erfahrener Sprachtrainerin und offiziellem Abschlusszertifikat. Niveau B1 vorausgesetzt. Keine Abend- oder Wochenendtermine.',
                marks: [
                  ['Fit für internationale Meetings, Hotels und Verhandlungen!', 'trap'],
                  ['Montag bis Freitag, 8:30–15:30 Uhr', 'trap'],
                  ['Keine Abend- oder Wochenendtermine.', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'PendlerRad-Börse – Geprüfte Fahrräder für den Arbeitsweg',
                de: 'Günstig und klimafreundlich zur Firma! Jeden Samstag von 10:00 bis 14:00 Uhr verkaufen unsere Mechaniker überholte City- und Trekkingräder mit Lichtanlage, Gepäckträger und sechs Monaten Garantie im Hof der Fahrradwerkstatt Süd.',
                marks: [
                  ['überholte City- und Trekkingräder', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'MentorNet e. V. – Ehrenamtliche Paten für Berufseinsteiger gesucht',
                de: 'Sie stehen kurz vor dem Ruhestand oder sind bereits in Rente und möchten Ihr Berufswissen teilen? Begleiten Sie zwei Stunden pro Woche junge Auszubildende bei Prüfungsfragen und im Arbeitsalltag. Kostenloses Einführungsseminar inklusive.',
                marks: [
                  ['kurz vor dem Ruhestand oder sind bereits in Rente und möchten Ihr Berufswissen teilen', 'answer'],
                  ['junge Auszubildende bei Prüfungsfragen und im Arbeitsalltag', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'FernHochschule Ost – Berufsbegleitendes Studium Projektmanagement',
                de: 'Bachelor-Abschluss neben dem Job! Live-Online-Seminare mittwochabends plus ein Präsenzsamstag pro Monat. Zulassung mit Abitur ODER mit abgeschlossener Berufsausbildung und mindestens drei Jahren Berufserfahrung.',
                marks: [
                  ['Bachelor-Abschluss neben dem Job', 'answer'],
                  ['mit abgeschlossener Berufsausbildung und mindestens drei Jahren Berufserfahrung', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Sprachtreff „Global Talk“ – Offener Englisch-Stammtisch',
                de: 'Lust auf entspanntes Englisch nach Feierabend? Jeden Donnerstag ab 19:00 Uhr plaudern wir kostenlos im Café Panorama über Reisen, Filme und Alltag. Hinweis: kein Unterricht, kein Business-Vokabular und kein Zertifikat.',
                marks: [
                  ['Jeden Donnerstag ab 19:00 Uhr', 'trap'],
                  ['kein Unterricht, kein Business-Vokabular und kein Zertifikat.', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Kanzlei Weiß & Partner – Kurzcheck Arbeitsrecht am Telefon',
                de: 'Unsicher bei Überstunden, Kündigungsfristen oder dem neuen Arbeitsvertrag? Unsere Fachanwälte bieten mittwochs eine zwanzigminütige telefonische Erstberatung – ausschließlich für eingetragene Gewerkschaftsmitglieder.',
                marks: [
                  ['ausschließlich für eingetragene Gewerkschaftsmitglieder', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'BüroProfi Lernstudio – Excel & Präsentationen am Wochenende',
                de: 'Sicher starten im Büro! Unser kompakter Einsteigerkurs am Samstag (9:30–16:30 Uhr) zeigt Schritt für Schritt Tabellenkalkulation, Diagramme und klare Folien. Maximal acht Teilnehmende, Leihlaptops inklusive, mit Teilnahmebestätigung.',
                marks: [
                  ['kompakter Einsteigerkurs am Samstag (9:30–16:30 Uhr)', 'answer'],
                  ['Tabellenkalkulation, Diagramme und klare Folien', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr 21-jähriger Cousin überlegt, sein Studium abzubrechen, und möchte eine Woche lang verschiedene technische Handwerksberufe praktisch ausprobieren.',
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
              de: 'Alters-und-Dauer-Match',
              en: 'Age & Duration Match',
              ne: 'उमेर र अवधि मिलान',
            },
            evidence: 'Junge Erwachsene zwischen 17 und 25 Jahren testen fünf Tage lang praktisch die Bereiche Elektrotechnik, Tischlerei und Heizungsbau.',
            explain: {
              en: 'Ad c targets 17–25-year-olds (including students finding university too theoretical) for a five-day hands-on trial across technical crafts.',
              ne: 'विज्ञापन c ले १७–२५ वर्षका युवाहरूलाई ५ दिनसम्म इलेक्ट्रिकल, कार्पेन्ट्री र हिटिङजस्ता प्राविधिक सीप प्रत्यक्ष परीक्षण गर्ने मौका दिन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Eine Bekannte aus der Gastronomie sucht einen anerkannten Abendkurs, um neben ihrem Job als Quereinsteigerin in die Buchhaltung zu wechseln.',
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
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'In sechs Monaten lernen Sie dienstags und donnerstags (18:30–21:00 Uhr) neben dem Beruf alles über Rechnungen, Steuern und Lohnabrechnung. Abschluss mit anerkanntem IHK-Zertifikat.',
            explain: {
              en: 'Ad a checks every single condition: career change into accounting without prior commercial training, evening classes alongside work, and a recognized IHK certificate.',
              ne: 'विज्ञापन a मा सबै शर्त मिल्छन्: पूर्वअनुभवबिनै एकाउन्टिङमा पेशा परिवर्तन, जागिरसँगै साँझको कक्षा र मान्यताप्राप्त IHK प्रमाणपत्र।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihr Kollege hat eine Berufsausbildung und fünf Jahre Praxis, aber kein Abitur, und möchte berufsbegleitend Projektmanagement studieren.',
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
              de: 'Zulassungs-Match',
              en: 'Admission-Rule Match',
              ne: 'भर्ना योग्यता मिलान',
            },
            evidence: 'Zulassung mit Abitur ODER mit abgeschlossener Berufsausbildung und mindestens drei Jahren Berufserfahrung.',
            explain: {
              en: 'Ad g offers a part-time Bachelor in project management and explicitly accepts completed vocational training plus at least three years of experience instead of Abitur.',
              ne: 'विज्ञापन g मा प्रोजेक्ट म्यानेजमेन्टको पार्ट-टाइम डिग्री छ र Abitur नभए पनि तालिम र कम्तीमा ३ वर्षको अनुभवबाट भर्ना मिल्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Sie suchen abends nach der Arbeit einen geführten Englischkurs speziell für Geschäftsreisen, der mit einem offiziellen Zertifikat abschließt.',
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
              en: 'Zero-Match Trap (d & h both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Keine Abend- oder Wochenendtermine.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad d teaches business-travel English with a certificate, but runs strictly daytime Mon–Fri ("Keine Abend- oder Wochenendtermine."); ad h meets Thursday evening, but has no teacher, no business vocabulary, and no certificate.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन d मा बिजनेस अङ्ग्रेजी र प्रमाणपत्र भए पनि दिउँसो मात्र चल्छ ("Keine Abend- oder Wochenendtermine."); अनि h बेलुका भए पनि न शिक्षक छ न प्रमाणपत्र।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihre Schwägerin fängt bald im Büro an und sucht am Wochenende einen kompakten Grundkurs für Tabellenkalkulation und Präsentationen.',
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
              de: 'Inhalts-und-Zeit-Match',
              en: 'Topic & Weekend Match',
              ne: 'विषय र शनिबार समय मिलान',
            },
            evidence: 'Unser kompakter Einsteigerkurs am Samstag (9:30–16:30 Uhr) zeigt Schritt für Schritt Tabellenkalkulation, Diagramme und klare Folien.',
            explain: {
              en: 'Ad j is a compact Saturday beginner seminar covering spreadsheets ("Tabellenkalkulation") and clear slide presentations.',
              ne: 'विज्ञापन j मा शनिबार एकै दिनमा स्प्रेडसिट (Tabellenkalkulation) र स्लाइड प्रस्तुति सिकाउने सुरुवाती कोर्स छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihr Abteilungsleiter reist mit dem ICE nach Hannover und braucht ein ruhiges Hotel direkt am Bahnhof mit besonders frühem Frühstück.',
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
              de: 'Detail-Dreifach-Match',
              en: 'Three-Detail Match',
              ne: 'तीनवटै विवरण मिलान',
            },
            evidence: 'Nur zwei Gehminuten vom Hauptbahnhof Hannover bieten wir schallisolierte Zimmer mit großem Schreibtisch, schnellem Glasfaser-WLAN und reichhaltigem Frühstück bereits ab 5:30 Uhr morgens.',
            explain: {
              en: 'Ad b sits two minutes on foot from Hannover main station, has soundproof quiet rooms, and serves breakfast starting at 5:30 a.m.',
              ne: 'विज्ञापन b ह्यानोभर मुख्य स्टेसनबाट २ मिनेटमै छ, कोठा शान्त छन् र बिहान ५:३० बजेदेखि नै ब्रेकफास्ट पाइन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Onkel geht in wenigen Monaten in Rente und möchte seine Berufserfahrung ehrenamtlich an junge Auszubildende weitergeben.',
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
              de: 'Zielgruppen-Match',
              en: 'Target-Group Match',
              ne: 'लक्षित समूह मिलान',
            },
            evidence: 'Sie stehen kurz vor dem Ruhestand oder sind bereits in Rente und möchten Ihr Berufswissen teilen? Begleiten Sie zwei Stunden pro Woche junge Auszubildende',
            explain: {
              en: 'Ad f specifically looks for near-retirees and retirees to volunteer two hours a week mentoring young trainees.',
              ne: 'विज्ञापन f ले अवकाशको नजिक पुगेका वा अवकाशप्राप्त व्यक्तिलाई स्वयंसेवी रूपमा युवा प्रशिक्षार्थीलाई सघाउन खोजेको छ।',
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
          'In einer Zeitschrift für Beruf und Wirtschaft wird die Frage diskutiert: „Sollten Unternehmen ihren Beschäftigten jedes Jahr mindestens fünf bezahlte Tage für frei wählbare Weiterbildung geben?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person dafür? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Markus dafür, dass Unternehmen jedes Jahr fünf bezahlte Tage für frei wählbare Weiterbildung geben?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Fünf bezahlte Tage für frei wählbare Weiterbildung?',
            cards: [
              {
                key: '20',
                title: 'Sabine, 44, Leipzig',
                de: 'Ich führe eine kleine Bäckerei mit sechs Mitarbeitenden und schätze gute Fortbildungen wirklich sehr. Wenn aber jede Person jedes Jahr eine bezahlte Zusatzwoche für völlig beliebige Kurse wie Yoga oder Kochen nehmen dürfte, müssten wir regelmäßig Schichten schließen. Für kleine Handwerksbetriebe wäre eine solche Pflicht schlicht untragbar.',
                marks: [
                  ['schätze gute Fortbildungen wirklich sehr', 'trap'],
                  ['Für kleine Handwerksbetriebe wäre eine solche Pflicht schlicht untragbar.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Mehmet, 33, Duisburg',
                de: 'In der Lagerlogistik verändern neue Scanner und Programme unsere Arbeit fast jedes Jahr. Wer immer nur im selben Trott bleibt, verliert schnell den Anschluss. Fünf feste bezahlte Weiterbildungstage pro Jahr würden die Motivation deutlich steigern und frische Ideen direkt zurück in die Firma bringen – ich bin absolut dafür.',
                marks: [
                  ['Fünf feste bezahlte Weiterbildungstage pro Jahr würden die Motivation deutlich steigern', 'clue'],
                  ['ich bin absolut dafür.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Katrin, 29, Kiel',
                de: 'Lebenslanges Lernen ist natürlich sinnvoll, und mein Arbeitgeber bezahlt mir glücklicherweise auch Fachseminare. Dass Firmen aber völlig frei wählbare Hobbys oder Themen ohne Bezug zum Beruf finanzieren sollen, geht mir zu weit. Bezahlte Zeit sollte es nur für Kurse geben, die auch dem Arbeitsplatz nutzen.',
                marks: [
                  ['Lebenslanges Lernen ist natürlich sinnvoll', 'trap'],
                  ['Bezahlte Zeit sollte es nur für Kurse geben, die auch dem Arbeitsplatz nutzen.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Lakshmi Shrestha, 20, Dresden',
                de: 'Als junge Auszubildende aus Kathmandu merke ich jeden Tag, wie viel Sicherheit mir zusätzliche Sprach- und Kommunikationskurse im Betrieb geben. Oft profitieren bisher nur Führungskräfte von Seminaren. Fünf garantierte, frei wählbare Tage im Jahr würden allen Beschäftigten faire Chancen eröffnen – das unterstütze ich voll und ganz.',
                marks: [
                  ['Fünf garantierte, frei wählbare Tage im Jahr würden allen Beschäftigten faire Chancen eröffnen', 'clue'],
                  ['das unterstütze ich voll und ganz.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Jürgen, 58, Augsburg',
                de: 'Früher hieß es in meiner Fabrik oft, mit über vierzig lohne sich kein Kurs mehr – was für ein Unsinn! Gerade ältere Kolleginnen und Kollegen trauen sich oft erst dann wieder in ein Seminar, wenn ihnen feste Tage zustehen. Deshalb halte ich fünf jährliche bezahlte Bildungstage nach eigener Wahl für längst überfällig.',
                marks: [
                  ['mit über vierzig lohne sich kein Kurs mehr – was für ein Unsinn!', 'trap'],
                  ['halte ich fünf jährliche bezahlte Bildungstage nach eigener Wahl für längst überfällig.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Elena, 36, Mainz',
                de: 'In unserer Pflegeabteilung wissen wir wegen des Personalmangels schon heute kaum, wie wir den normalen Jahresurlaub abdecken sollen. Wenn jetzt noch jeder Anspruch auf fünf zusätzliche freie Tage für beliebige Kurse hätte, müssten die übrigen Kolleginnen noch mehr Doppelschichten übernehmen. Bevor man neue Rechte schafft, sollte man erst genug Stellen besetzen.',
                marks: [
                  ['müssten die übrigen Kolleginnen noch mehr Doppelschichten übernehmen.', 'clue'],
                  ['Bevor man neue Rechte schafft, sollte man erst genug Stellen besetzen.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Florian, 26, Rostock',
                de: 'Ich habe meinen Quereinstieg in die IT über Abendkurse geschafft und dafür fast ein ganzes Jahr lang meine Wochenenden geopfert. Wer Kinder hat oder Schicht arbeitet, kann das nebenbei kaum leisten. Fünf bezahlte Tage im Jahr wären ein wunderbarer erster Schritt, damit Weiterbildung nicht vom Geldbeutel oder der Freizeit abhängt.',
                marks: [
                  ['Fünf bezahlte Tage im Jahr wären ein wunderbarer erster Schritt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Sabine für fünf jährliche bezahlte Tage für frei wählbare Weiterbildung?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Lob-dann-Ablehnung-Falle',
              en: 'Praise-Then-Reject Trap',
              ne: 'पहिले प्रशंसा अनि अस्वीकार गर्ने जाल',
            },
            evidence: 'Für kleine Handwerksbetriebe wäre eine solche Pflicht schlicht untragbar.',
            explain: {
              en: 'Sabine starts by praising training in general, then pivots with "aber": for small bakeries like hers, such a mandate would be unbearable ("schlicht untragbar").',
              ne: 'साबिनाले सुरुमा तालिम राम्रो हो भने पनि "aber" पछि साना व्यवसायका लागि यो नियम धान्नै नसकिने ("schlicht untragbar") हुन्छ भन्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Mehmet für fünf jährliche bezahlte Tage für frei wählbare Weiterbildung?',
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
            evidence: 'Fünf feste bezahlte Weiterbildungstage pro Jahr würden die Motivation deutlich steigern und frische Ideen direkt zurück in die Firma bringen – ich bin absolut dafür.',
            explain: {
              en: 'Mehmet sees rapid technical change at work and explicitly supports the five paid days ("ich bin absolut dafür").',
              ne: 'मेहमेटले पाँच दिनको तलबसहित तालिमले उत्साह र नयाँ विचार ल्याउँछ भनेर स्पष्ट समर्थन ("absolut dafür") गर्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Katrin für fünf jährliche bezahlte Tage für frei wählbare Weiterbildung?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Frei-wählbar-Kriterium-Falle',
              en: 'Free-Choice Condition Trap',
              ne: '"स्वेच्छाले छान्न मिल्ने" शर्तको जाल',
            },
            evidence: 'Dass Firmen aber völlig frei wählbare Hobbys oder Themen ohne Bezug zum Beruf finanzieren sollen, geht mir zu weit. Bezahlte Zeit sollte es nur für Kurse geben, die auch dem Arbeitsplatz nutzen.',
            explain: {
              en: 'Watch the exact debate question ("frei wählbare Weiterbildung"): Katrin likes job-related seminars, but rejects paying for freely chosen unrelated topics ("geht mir zu weit").',
              ne: 'प्रश्नमा "frei wählbare" (आफूले चाहेको विषय) छ; क्याट्रिनले कामसँग सम्बन्धित बाहेक स्वेच्छिक विषयमा कम्पनीले तिर्नुहुँदैन भन्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Lakshmi für fünf jährliche bezahlte Tage für frei wählbare Weiterbildung?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Chancengleichheits-Argument',
              en: 'Fair-Access Support',
              ne: 'समान अवसरको समर्थन',
            },
            evidence: 'Fünf garantierte, frei wählbare Tage im Jahr würden allen Beschäftigten faire Chancen eröffnen – das unterstütze ich voll und ganz.',
            explain: {
              en: 'Lakshmi fully backs the idea ("unterstütze ich voll und ganz") so that trainees and regular staff get fair learning opportunities too, not just managers.',
              ne: 'प्रशिक्षार्थी र सबै कर्मचारीलाई समान अवसर मिल्छ भनेर लक्ष्मीले पूरै समर्थन ("voll und ganz") गर्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Jürgen für fünf jährliche bezahlte Tage für frei wählbare Weiterbildung?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Früher-Zitat-Falle',
              en: 'Old-Saying Rejection Trap',
              ne: 'पुरानो भनाइ काट्ने जाल',
            },
            evidence: 'Deshalb halte ich fünf jährliche bezahlte Bildungstage nach eigener Wahl für längst überfällig.',
            explain: {
              en: 'Jürgen calls the old attitude about age 40 "nonsense" and says five freely chosen paid training days are long overdue ("längst überfällig" = strongly in favor).',
              ne: 'युर्गेनले उमेर ढल्केपछि पढ्नुपर्दैन भन्ने पुरानो सोचलाई बेकार भन्दै पाँच दिनको स्वेच्छिक तालिम बिदा धेरै पहिले आउनुपर्थ्यो भनी समर्थन गर्छन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Elena für fünf jährliche bezahlte Tage für frei wählbare Weiterbildung?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Personalmangel-Einwand',
              en: 'Staffing-Shortage Objection',
              ne: 'कर्मचारी अभावको तर्कबाट अस्वीकार',
            },
            evidence: 'Bevor man neue Rechte schafft, sollte man erst genug Stellen besetzen.',
            explain: {
              en: 'Elena warns that extra training days would push more double shifts onto remaining nurses and argues against creating this right before fixing staff shortages.',
              ne: 'एलेनाले पहिले नै कर्मचारी कम हुँदा थप बिदाले अरूलाई दोहोरो सिफ्टको भार पर्छ भन्दै यो प्रस्ताव अस्वीकार गर्छिन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Florian für fünf jährliche bezahlte Tage für frei wählbare Weiterbildung?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Erfahrungs-Zustimmung',
              en: 'Experience-Based Support',
              ne: 'आफ्नै अनुभवबाट समर्थन',
            },
            evidence: 'Fünf bezahlte Tage im Jahr wären ein wunderbarer erster Schritt, damit Weiterbildung nicht vom Geldbeutel oder der Freizeit abhängt.',
            explain: {
              en: 'Having sacrificed his own weekends to retrain, Florian calls five paid days a wonderful first step ("ein wunderbarer erster Schritt").',
              ne: 'आफूले शनिबार-आइतबार त्याग गरेर पढ्नुपरेको अनुभव सुनाउँदै फ्लोरियानले पाँच तलबसहितको दिनलाई गजबको सुरुवात भनी समर्थन गर्छन्।',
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
          'Lesen Sie die folgende Reiserichtlinie eines Industrieunternehmens. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Reiserichtlinie & Spesenordnung für Geschäftsreisen',
            subhead: 'TechNova Anlagenbau GmbH · Personal- und Finanzabteilung · Gültig ab Januar',
            paragraphs: [
              {
                de: '1. Genehmigung und Buchung: Jede Geschäftsreise muss spätestens zehn Arbeitstage vor Abreise schriftlich durch die Teamleitung genehmigt werden; nur bei akuten Störungen beim Kunden genügt am selben Tag eine telefonische Zusage. Fahrkarten und Hotels werden ausschließlich über das interne Firmenportal gebucht. Private Buchungen über Vergleichsseiten im Internet werden nur dann erstattet, wenn das interne Reiseportal nachweislich technisch nicht erreichbar ist.',
                marks: [
                  ['telefonische Zusage', 'trap'],
                  ['Private Buchungen über Vergleichsseiten im Internet werden nur dann erstattet, wenn das interne Reiseportal nachweislich technisch nicht erreichbar ist.', 'answer'],
                ],
              },
              {
                de: '2. Bahn, Mietwagen und Dienstfahrzeug: Für Inlandsreisen unter sechshundert Kilometern nutzen Mitarbeitende grundsätzlich die zweite Klasse der Bahn. Die erste Klasse darf ausnahmsweise gebucht werden, wenn die Zugfahrt ohne Umstieg länger als vier Stunden dauert oder wenn unterwegs an vertraulichen Kundenunterlagen gearbeitet wird. Dienst- oder Mietwagen stehen ausschließlich für Ziele bereit, die mit öffentlichen Verkehrsmitteln nicht sinnvoll erreichbar sind.',
                marks: [
                  ['unter sechshundert Kilometern nutzen Mitarbeitende grundsätzlich die zweite Klasse', 'trap'],
                  ['Die erste Klasse darf ausnahmsweise gebucht werden, wenn die Zugfahrt ohne Umstieg länger als vier Stunden dauert oder wenn unterwegs an vertraulichen Kundenunterlagen gearbeitet wird.', 'answer'],
                ],
              },
              {
                de: '3. Hotelübernachtung und Nebenkosten: Übernachtungen werden bis zu 115 Euro pro Nacht in mittelgroßen Städten und bis zu 145 Euro in großen Messestädten (wie München, Frankfurt oder Hamburg) übernommen. Das Frühstück wird zusammen mit dem Zimmer gebucht. Private Ausgaben wie Getränke aus der Minibar, kostenpflichtige Hotel-Filme oder Wellness-Angebote tragen die Reisenden stets selbst.',
                marks: [
                  ['bis zu 115 Euro pro Nacht', 'clue'],
                  ['Private Ausgaben wie Getränke aus der Minibar', 'trap'],
                ],
              },
              {
                de: '4. Reisekostenabrechnung und Fristen: Originalbelege für Taxifahrten, Parkgebühren oder örtliche Nahverkehrstickets müssen innerhalb von vierzehn Tagen nach der Rückkehr über die Finanz-App hochgeladen werden. Für die Verpflegung bei Dienstreisen von mehr als acht Stunden zahlt TechNova automatisch die gesetzliche Tagespauschale – einzelne Restaurantquittungen müssen hierfür nicht eingereicht werden. Anträge, die später als dreißig Tage nach Reiseende eingehen, können nicht mehr erstattet werden.',
                marks: [
                  ['Originalbelege für Taxifahrten, Parkgebühren oder örtliche Nahverkehrstickets', 'trap'],
                  ['Für die Verpflegung bei Dienstreisen von mehr als acht Stunden zahlt TechNova automatisch die gesetzliche Tagespauschale – einzelne Restaurantquittungen müssen hierfür nicht eingereicht werden.', 'answer'],
                ],
              },
              {
                de: '5. Arbeitszeit und Freizeitausgleich: Die Reisezeit im Zug zählt immer dann als bezahlte Arbeitszeit, wenn Mitarbeitende während der Fahrt aktiv dienstliche Aufgaben erledigen – etwa E-Mails beantworten, Präsentationen vorbereiten oder Kundengespräche führen. Wer während der Fahrt schläft oder privat liest, erhält dafür keine reguläre Arbeitszeitgutschrift. Ist aus dringenden Gründen eine Anreise am Sonntag nötig, erhalten Beschäftigte innerhalb von vier Wochen einen vollen freien Ausgleichstag.',
                marks: [
                  ['Die Reisezeit im Zug zählt immer dann als bezahlte Arbeitszeit, wenn Mitarbeitende während der Fahrt aktiv dienstliche Aufgaben erledigen', 'answer'],
                  ['Wer während der Fahrt schläft oder privat liest, erhält dafür keine reguläre Arbeitszeitgutschrift.', 'trap'],
                  ['Anreise am Sonntag', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann erstattet TechNova eine Buchung über eine private Internetseite?',
            options: [
              { key: 'a', label: 'a', text: 'Immer dann, wenn das Hotel dort billiger angeboten wird.' },
              { key: 'b', label: 'b', text: 'Nur wenn das interne Reiseportal wegen einer Störung nicht funktioniert.' },
              { key: 'c', label: 'c', text: 'Sobald die Teamleitung am Telefon kurz zugestimmt hat.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausnahmebedingungs-Falle',
              en: 'Strict-Exception Trap',
              ne: 'कठोर अपवाद शर्तको जाल',
            },
            evidence: 'Private Buchungen über Vergleichsseiten im Internet werden nur dann erstattet, wenn das interne Reiseportal nachweislich technisch nicht erreichbar ist.',
            explain: {
              en: 'Private comparison-site bookings are only refunded if the internal portal is provably down. Phone approval applies to urgent customer emergencies, not private bookings.',
              ne: 'आन्तरिक ट्राभल पोर्टल प्राविधिक रूपमा नचलेको बेला मात्र निजी साइटको बुकिङ खर्च फिर्ता हुन्छ। फोन स्वीकृति त आकस्मिक ग्राहक समस्याका लागि मात्र हो।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Unter welcher Bedingung dürfen Mitarbeitende mit der Bahn in der ersten Klasse fahren?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn sie während der Fahrt vertrauliche Kundenunterlagen bearbeiten.' },
              { key: 'b', label: 'b', text: 'Auf jeder Inlandsreise unter sechshundert Kilometern.' },
              { key: 'c', label: 'c', text: 'Immer dann, wenn kein Dienstfahrzeug mehr frei ist.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Regel-vs.-Ausnahme-Falle',
              en: 'Default vs. Exception Trap',
              ne: 'सामान्य नियम र अपवादको जाल',
            },
            evidence: 'Die erste Klasse darf ausnahmsweise gebucht werden, wenn die Zugfahrt ohne Umstieg länger als vier Stunden dauert oder wenn unterwegs an vertraulichen Kundenunterlagen gearbeitet wird.',
            explain: {
              en: '2nd class is the default under 600 km; 1st class is allowed either for direct trips over four hours or when working on confidential client documents.',
              ne: '६०० किमीभन्दा कममा दोस्रो श्रेणी सामान्य नियम हो; गोप्य ग्राहक कागजातमा काम गर्दा वा नफेरिकन ४ घण्टाभन्दा लामो यात्रामा मात्र पहिलो श्रेणी पाइन्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was gilt für die Essenskosten bei einer zehnstündigen Geschäftsreise?',
            options: [
              { key: 'a', label: 'a', text: 'Jeder Restaurantbon muss binnen vierzehn Tagen eingescannt werden.' },
              { key: 'b', label: 'b', text: 'Alle Mahlzeiten und Minibar-Getränke zahlt die Firma direkt ans Hotel.' },
              { key: 'c', label: 'c', text: 'Das Unternehmen überweist automatisch eine feste Tagespauschale ohne Belege.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Belegpflicht-Falle',
              en: 'Receipt-Rule Swap Trap',
              ne: 'बिल चाहिने र नचाहिने खर्च साट्ने जाल',
            },
            evidence: 'Für die Verpflegung bei Dienstreisen von mehr als acht Stunden zahlt TechNova automatisch die gesetzliche Tagespauschale – einzelne Restaurantquittungen müssen hierfür nicht eingereicht werden.',
            explain: {
              en: 'Ten hours exceeds eight hours, so TechNova pays the statutory daily meal allowance automatically without requiring restaurant receipts. Receipts within 14 days are for taxis, parking, and transit.',
              ne: 'आठ घण्टाभन्दा बढी यात्रामा रेस्टुरेन्टको बिल नबुझाईकनै कम्पनीले स्वतः दैनिक भत्ता दिन्छ। १४ दिनभित्र बिल चाहिने त ट्याक्सी र पार्किङको लागि हो।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Wann wird eine Zugfahrt auf einer Geschäftsreise als bezahlte Arbeitszeit gewertet?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn die reisende Person im Zug aktiv berufliche Aufgaben erledigt.' },
              { key: 'b', label: 'b', text: 'Grundsätzlich immer, selbst wenn man schläft oder privat liest.' },
              { key: 'c', label: 'c', text: 'Nur wenn die Fahrt an einem Sonntag stattfindet.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Immer-vs.-Bedingung-Falle',
              en: 'Always vs. Conditional Trap',
              ne: '"सधैँ" र शर्तयुक्त नियमको जाल',
            },
            evidence: 'Die Reisezeit im Zug zählt immer dann als bezahlte Arbeitszeit, wenn Mitarbeitende während der Fahrt aktiv dienstliche Aufgaben erledigen',
            explain: {
              en: 'Train travel counts as paid work time only when actively working (emails, slides, calls). Sleeping or private reading does not count, and Sunday travel gives a separate day off.',
              ne: 'ट्रेनमा इमेल, प्रस्तुति वा कामकै कल गरे मात्र तलबसहितको कार्यसमय गनिन्छ। सुत्दा वा निजी किताब पढ्दा गनिँदैन।',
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
          'Sie haben vor zwei Monaten als Quereinsteigerin / Quereinsteiger eine neue Stelle in einem mittelständischen Betrieb angefangen und werden dort von einer erfahrenen Mentorin unterstützt. Schreiben Sie Ihrem Freund Lukas eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie Ihre neue Arbeit und wie Ihnen Ihre Mentorin am Anfang hilft.',
            en: 'Describe your new job and how your mentor is helping you get started.',
            ne: 'आफ्नो नयाँ काम र सुरुमा मेन्टरले कसरी सघाइरहेकी छन् वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum Ihnen der Berufswechsel trotz der Umstellung gefällt.',
            en: 'Explain why you enjoy the career change despite the adjustment.',
            ne: 'परिवर्तन भए पनि पेशा बदल्न पाउँदा किन खुसी लागेको छ कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie Lukas ein Treffen am kommenden Wochenende vor, um ihm mehr zu erzählen.',
            en: 'Suggest meeting Lukas this coming weekend to tell him more.',
            ne: 'थप कुरा सुनाउन आउने शनिबार-आइतबार भेट्ने प्रस्ताव लुकासलाई राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered clearly, friendly du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear paragraph structure with smooth B1 connectors (obwohl, weil, außerdem, deshalb).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (obwohl, weil, außerdem, deshalb) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific workplace words (Quereinstieg, Einarbeitung, Mentorin, Abläufe, geregelte Zeiten) instead of repeating "gut".',
            ne: '"gut" दोहोर्‍याउनुको सट्टा कार्यस्थलका ठोस शब्द (Quereinstieg, Einarbeitung, Mentorin, Abläufe)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb-final Nebensätze, clean Perfekt/Präsens forms, and friendly Konjunktiv II ("hättest du Lust").',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया, शुद्ध काल र विनम्र Konjunktiv II ("hättest du Lust")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Lukas,

ich wollte dir endlich erzählen, wie mein Start als Quereinsteigerin in der Logistikfirma läuft! Ich organisiere jetzt Liefertermine und prüfe Bestellungen am Computer. Meine Mentorin Katja erklärt mir jede Woche geduldig alle internen Abläufe, sodass ich mich schon richtig sicher fühle.

Obwohl am Anfang vieles ungewohnt war, bereue ich den Berufswechsel überhaupt nicht, weil ich endlich feste Arbeitszeiten habe und jeden Tag etwas Neues lerne.

Hättest du am Samstagnachmittag gegen 15 Uhr Zeit für einen Kaffee im Stadtpark? Dann erzähle ich dir noch mehr!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Lukas,', 'clue'],
            ['organisiere jetzt Liefertermine und prüfe Bestellungen am Computer. Meine Mentorin Katja erklärt mir jede Woche geduldig alle internen Abläufe', 'answer'],
            ['Obwohl am Anfang vieles ungewohnt war, bereue ich den Berufswechsel überhaupt nicht, weil ich endlich feste Arbeitszeiten habe', 'answer'],
            ['Hättest du am Samstagnachmittag gegen 15 Uhr Zeit für einen Kaffee im Stadtpark?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 89 words: answers all three prompts with concrete details, stays in warm du-register, uses clean verb-final clauses ("sodass ich … fühle", "Obwohl … war", "weil ich … habe"), and proposes an exact day, time, and place.',
            ne: '८९ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा स्पष्ट विवरणसहित पूरा छन्, साथीको शैली मिलेको छ, "sodass", "Obwohl" र "weil" मा क्रिया अन्त्यमा छ अनि मिति, समय र ठाउँसहितको प्रस्ताव छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Lukas,

wie geht es dir? Ich habe seit zwei Monaten eine neue Arbeit in einer Firma und das ist sehr gut dort. Meine Mentorin ist auch sehr nett und hilft mir immer. Ich mag den Wechsel, weil die Arbeit macht mir Spaß und die Kollegen sind freundlich.

Wollen wir uns bald mal treffen? Ich habe dir wirklich viel zu erzählen.

Bis bald
Lakshmi`,
          marks: [
            ['das ist sehr gut dort. Meine Mentorin ist auch sehr nett', 'trap'],
            ['weil die Arbeit macht mir Spaß', 'trap'],
            ['Wollen wir uns bald mal treffen?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40 (64 words): never describes what the new job involves or how the mentor helps (bullet 1 incomplete), repeats flat A1 words ("sehr gut", "sehr nett"), breaks verb-final word order ("weil die Arbeit macht"), and leaves the meeting vague ("bald mal") instead of suggesting this weekend.',
            ne: 'नयाँ काम के हो र मेन्टरले कसरी सघाउँछिन् भन्ने खुलाइएको छैन, "sehr gut / sehr nett" जस्ता सरल शब्द दोहोरिएका छन्, "weil die Arbeit macht" मा क्रियाको क्रम गलत छ र "bald mal" भनी आउने शनिबार-आइतबार छुटाएको छ।',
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
          'In einem Online-Karriereforum diskutieren Berufstätige das Thema „Abendstudium neben dem Beruf – lohnt sich der Aufwand?“. Sie lesen folgenden Beitrag von Timo: „Nach acht Stunden im Büro abends noch zu studieren, macht die Leute nur kaputt. Wer studieren möchte, sollte lieber kündigen und sich ganz auf die Hochschule konzentrieren.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Timos Aussage ein.',
            en: 'Briefly react to Timo’s statement.',
            ne: 'टिमोको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zum berufsbegleitenden Abendstudium.',
            en: 'Give your own clear view on doing a part-time evening degree.',
            ne: 'जागिरसँगै साँझको डिग्री पढाइबारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie einen konkreten Tipp oder ein Beispiel, wie Arbeit und Studium gut zusammenpassen.',
            en: 'Give a concrete tip or example of how work and study can fit well together.',
            ne: 'काम र पढाइ कसरी राम्ररी मिलाउन सकिन्छ एउटा ठोस सुझाव वा उदाहरण दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reaction to Timo, clear personal stance, concrete tip/example, ~80 words, no letter greeting needed.',
            ne: 'टिमोको कुरामा सीधा प्रतिक्रिया, स्पष्ट मत, ठोस सुझाव वा उदाहरण र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear contrast and flow using B1 links (zwar … aber, Meiner Meinung nach, außerdem, deshalb).',
            ne: '"zwar … aber", "Meiner Meinung nach", "außerdem" बाट स्पष्ट र सुसंगत तर्क।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Topic-accurate B1 career terms (finanzielle Sicherheit, Arbeitszeit reduzieren, Praxis, Doppelbelastung).',
            ne: 'विषयसँग मिल्ने B1 शब्दहरू (finanzielle Sicherheit, Arbeitszeit reduzieren, Doppelbelastung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct modal verbs, subordinate clauses ("dass", "wenn"), and clean verb placement.',
            ne: 'शुद्ध सहायक वाक्य ("dass", "wenn"), मोडल क्रिया र सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Timo hat zwar recht, dass ein Abendstudium neben einer Vollzeitstelle sehr anstrengend sein kann. Trotzdem können sich die wenigsten Berufstätigen leisten, einfach ihren sicheren Job zu kündigen.

Meiner Meinung nach ist ein berufsbegleitendes Studium eine großartige Chance, weil man finanziell unabhängig bleibt und das Gelernte sofort in der Praxis anwendet.

Damit die Doppelbelastung nicht ungesund wird, sollte man allerdings rechtzeitig mit der Firma sprechen. Wenn man zum Beispiel seine Arbeitszeit auf dreißig Stunden reduziert oder vor Prüfungen feste Lerntage vereinbart, lassen sich Beruf und Studium sehr gut verbinden.`,
          marks: [
            ['Timo hat zwar recht, dass', 'answer'],
            ['Meiner Meinung nach ist ein berufsbegleitendes Studium eine großartige Chance, weil man finanziell unabhängig bleibt', 'answer'],
            ['Damit die Doppelbelastung nicht ungesund wird, sollte man allerdings rechtzeitig mit der Firma sprechen.', 'clue'],
            ['Wenn man zum Beispiel seine Arbeitszeit auf dreißig Stunden reduziert', 'answer'],
          ],
          why: {
            en: 'Full 40/40 in 88 words: reacts directly to Timo with "zwar … Trotzdem", gives a clear pro-evening-degree stance with practical reasons, adds a realistic workplace tip ("Arbeitszeit auf dreißig Stunden reduziert"), and nails "damit" / "wenn" / "weil" word order.',
            ne: '८८ शब्दमा पूरा ४०/४० अंक: टिमोको भनाइमा "zwar … Trotzdem" बाट प्रतिक्रिया, स्पष्ट विचार, ३० घण्टा काम घटाउने ठोस सुझाव अनि "damit", "wenn" र "weil" को शुद्ध संरचना छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Forum,

ich habe den Text gelesen und das Thema ist heute sehr aktuell für viele Menschen. Abends studieren ist wirklich stressig und man hat leider sehr wenig Freizeit. Aber manche Leute wollen beruflich weiterkommen und brauchen jeden Monat ihr Geld. Deshalb finde ich es okay, wenn man abends studiert. Man muss eben fleißig sein und gut planen, dann geht alles.

Viele Grüße`,
          marks: [
            ['Hallo Forum,', 'trap'],
            ['Deshalb finde ich es okay, wenn man abends studiert.', 'clue'],
            ['Man muss eben fleißig sein und gut planen, dann geht alles.', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (63 words): never mentions Timo by name or reacts to his quit-your-job claim, adds unnecessary email greeting/closing, stays lukewarm ("finde ich es okay"), and gives only a vague cliché ("fleißig sein") instead of a concrete tip or example.',
            ne: 'टिमोको नाम र राजीनामा दिने भनाइमा प्रतिक्रिया छैन, अनावश्यक चिठीको सुरुवात-अन्त्य राखिएको छ, ठोस उदाहरणको सट्टा सामान्य कुरा मात्र छ।',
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
          'Sie sind für kommenden Donnerstag zu dem internen Weiterbildungsseminar „Präsentieren im Beruf“ bei Frau Dr. Weber angemeldet. Wegen einer kurzfristigen Geschäftsreise nach Frankfurt können Sie leider nicht teilnehmen. Schreiben Sie Frau Dr. Weber eine kurze formelle E-Mail (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie den Grund für Ihre Absage.',
            en: 'Apologize politely and state the reason for canceling.',
            ne: 'शिष्ट माफी मागेर सहभागी हुन नसक्ने कारण बताउनुहोस्।',
          },
          {
            de: 'Fragen Sie nach einem Ersatztermin im kommenden Monat.',
            en: 'Ask about an alternative date next month.',
            ne: 'अर्को महिनाको वैकल्पिक मितिबारे सोध्नुहोस्।',
          },
          {
            de: 'Bitten Sie freundlich um eine kurze Bestätigung.',
            en: 'Politely ask for a brief confirmation.',
            ne: 'छोटो पुष्टिको लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets clearly addressed with exact formal salutation ("Sehr geehrte Frau Dr. Weber,") and closing + full name.',
            ne: 'तीनै बुँदा स्पष्ट पूरा, सही औपचारिक सुरुवात ("Sehr geehrte Frau Dr. Weber,") र पूरा नामसहित अन्त्य।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Concise, polite two-paragraph message staying right around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र विनम्र दुई अनुच्छेदको संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Appropriate formal expressions (kurzfristige Geschäftsreise, mich entschuldigen, Ersatztermin, kurze Bestätigung).',
            ne: 'सही औपचारिक शब्दावली (kurzfristige Geschäftsreise, Ersatztermin, kurze Bestätigung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean "da/weil" clause, polite indirect "ob"-question with verb at the end, capitalized "Sie / Ihnen".',
            ne: 'सही "da/weil" वाक्य, अन्त्यमा क्रिया भएको "ob"-प्रश्न र ठूलो अक्षरको "Sie / Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Dr. Weber,

leider kann ich am Donnerstag nicht an Ihrem Seminar teilnehmen, da ich kurzfristig nach Frankfurt reisen muss. Bitte entschuldigen Sie diese Absage.

Könnten Sie mir sagen, ob es im nächsten Monat einen Ersatztermin gibt? Über eine kurze Bestätigung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Dr. Weber,', 'clue'],
            ['da ich kurzfristig nach Frankfurt reisen muss.', 'answer'],
            ['Bitte entschuldigen Sie diese Absage.', 'answer'],
            ['Könnten Sie mir sagen, ob es im nächsten Monat einen Ersatztermin gibt?', 'answer'],
            ['Über eine kurze Bestätigung würde ich mich sehr freuen.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (53 words): exact formal title ("Sehr geehrte Frau Dr. Weber,"), polite apology and clear reason with "da", polite indirect "ob"-question about a replacement date, courteous Konjunktiv II closing, and formal sign-off with full name.',
            ne: '५३ शब्दमा पूरा २०/२० अंक: पदसहितको सही औपचारिक सुरुवात, "da" सहित कारण र माफी, अर्को महिनाको वैकल्पिक मितिबारे विनम्र "ob"-प्रश्न, शिष्ट Konjunktiv II अन्त्य र पूरा नाम छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Liebe Frau Weber,

ich kann am Donnerstag nicht zum Seminar kommen, weil ich muss nach Frankfurt reisen. Geben Sie mir bitte einen anderen Termin nächsten Monat und schreiben Sie mir kurz.

Viele Grüße
Lakshmi`,
          marks: [
            ['Liebe Frau Weber,', 'trap'],
            ['weil ich muss nach Frankfurt reisen.', 'trap'],
            ['Geben Sie mir bitte einen anderen Termin', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (34 words): "Liebe" and "Viele Grüße" break formal Sie-register (and drops "Dr."), omits the apology completely, uses a blunt imperative ("Geben Sie mir"), and puts the verb in position 2 after "weil".',
            ne: '"Liebe" र "Viele Grüße" औपचारिक शैलीमा मिल्दैन ("Dr." पनि छुटेको छ), माफी मागेको छैन, आदेशजस्तो शैली छ र "weil ich muss" मा क्रियाको क्रम गलत छ।',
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
        promptTitle: 'Einen Kennenlerntag für neue Auszubildende und Quereinsteiger organisieren',
        directionsDe:
          'Im September starten sechs neue Auszubildende und zwei Quereinsteiger in Ihrem Ausbildungsbetrieb. Sie und Ihr Kollege / Ihre Kollegin sollen einen gemeinsamen Kennenlerntag organisieren. Planen Sie zusammen alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wie lange?',
            prompt: 'An welchem Tag und zu welcher Uhrzeit soll der Kennenlerntag stattfinden?',
            cue: 'Stichwort: erster Freitag, 9:00–15:00 Uhr (nicht der stressige Montag)',
          },
          {
            head: 'Programm & Rundgang?',
            prompt: 'Welche Stationen, Vorstellungsrunden oder Mentoring-Treffen sind sinnvoll?',
            cue: 'Stichwort: Betriebsführung + Tandem-Runde mit Mentoren',
          },
          {
            head: 'Essen & Pausen?',
            prompt: 'Wie sorgen Sie für Getränke, Pausen und ein gemeinsames Mittagessen?',
            cue: 'Stichwort: Kaffeepause im Seminarraum + Mittagessen in der Kantine',
          },
          {
            head: 'Aufgaben aufteilen?',
            prompt: 'Wer reserviert den Raum, erstellt Namensschilder und informiert die Abteilungen?',
            cue: 'Stichwort: klare Aufteilung zwischen beiden Partnern',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir sollen ja den Kennenlerntag für unsere neuen Auszubildenden und Quereinsteiger planen. Ich schlage vor, wir machen das gleich am allerersten Montag von acht bis siebzehn Uhr. Was meinst du?',
            en: 'Hi Lakshmi! We need to plan the welcome day for our new trainees and career changers. I suggest doing it right on their very first Monday from 8:00 to 17:00. What do you think?',
            ne: 'हाई लक्ष्मी! हामीले नयाँ प्रशिक्षार्थी र पेशा बदलेर आएकाहरूका लागि परिचय दिन योजना बनाउनुपर्नेछ। पहिलो सोमबारै बिहान ८ देखि बेलुका ५ बजेसम्म राख्ने कि? तिमी के भन्छ्यौ?',
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Guter Einwand, der erste Freitag von neun bis fünfzehn Uhr ist viel entspannter! Und wie gestalten wir das Programm? Sollen wir einfach zwei Stunden lang Firmenregeln per PowerPoint vortragen?',
            en: 'Good point, the first Friday from 9:00 to 15:00 is much more relaxed! And how should we shape the program? Should we just present company rules on PowerPoint for two hours?',
            ne: 'राम्रो तर्क हो, पहिलो शुक्रबार ९ देखि ३ बजेसम्म धेरै सहज हुन्छ! अनि कार्यक्रममा के राख्ने? दुई घण्टा पावरपोइन्टबाट कम्पनीका नियम मात्र सुनाउने हो?',
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Stimmt, ein Rundgang und Gespräche mit den Mentoren machen deutlich mehr Spaß! Wie regeln wir das Essen und wer übernimmt welche Vorbereitung?',
            en: 'True, a tour and chats with the mentors are way more engaging! How should we handle food and who takes on which prep tasks?',
            ne: 'हो त, भ्रमण र मेन्टरहरूसँगको कुराकानी धेरै रोचक हुन्छ! खानाको प्रबन्ध कसरी गर्ने र कसले कुन तयारी जिम्मा लिने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir sollen ja den Kennenlerntag für unsere neuen Auszubildenden und Quereinsteiger planen. Ich schlage vor, wir machen das gleich am allerersten Montag von acht bis siebzehn Uhr. Was meinst du?',
            marks: [
              ['am allerersten Montag von acht bis siebzehn Uhr', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Ben! Am ersten Montag haben die Neuen meistens schon so viele Formulare, Ausweise und Sicherheitsbelehrungen, dass neun Stunden Programm einfach zu viel wären. Wie wäre es stattdessen mit dem ersten Freitag von neun bis fünfzehn Uhr? Bis dahin haben alle erste Eindrücke gesammelt und stellen viel bessere Fragen.',
            marks: [
              ['neun Stunden Programm einfach zu viel wären', 'clue'],
              ['Wie wäre es stattdessen mit dem ersten Freitag von neun bis fünfzehn Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Stimmt, das klingt viel entspannter! Und fürs Programm dachte ich, wir zeigen zwei Stunden lang alle Firmenregeln auf Folien.',
            marks: [
              ['zwei Stunden lang alle Firmenregeln auf Folien', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Zwei Stunden Folien sind ehrlich gesagt ziemlich trocken. Ich fände es viel besser, wenn wir zuerst eine lockere Vorstellungsrunde machen und danach in zwei kleinen Gruppen durch Werkstatt, Lager und Büros gehen. Nach einer Kaffeepause könnte jeder Neuling seine persönliche Mentorin kennenlernen und in Ruhe Fragen zum Alltag stellen.',
            marks: [
              ['Ich fände es viel besser, wenn', 'clue'],
              ['lockere Vorstellungsrunde', 'answer'],
              ['durch Werkstatt, Lager und Büros gehen', 'answer'],
              ['seine persönliche Mentorin kennenlernen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Super Idee, das bleibt sicher viel besser im Kopf! Wie machen wir das mit dem Essen, und wie teilen wir die Organisation auf?',
            marks: [
              ['mit dem Essen', 'clue'],
              ['Organisation auf', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für die Pause am Vormittag bestellen wir einfach Kaffee, Wasser und frisches Obst in den Seminarraum, und mittags laden wir die ganze Gruppe zusammen mit den Mentoren auf Firmenkosten in die Kantine ein. Ich buche morgen den Seminarraum und drucke die Namensschilder sowie den Ablaufplan aus. Könntest du die Kantine reservieren und die Abteilungsleitungen per E-Mail informieren? Passt das so für dich?',
            marks: [
              ['Kaffee, Wasser und frisches Obst', 'answer'],
              ['auf Firmenkosten in die Kantine ein', 'answer'],
              ['buche morgen den Seminarraum und drucke die Namensschilder', 'answer'],
              ['Könntest du die Kantine reservieren und die Abteilungsleitungen per E-Mail informieren?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Strong B1 pairs negotiate rather than blindly agreeing: push back politely on Ben’s long Monday + PowerPoint ideas, back each counter-proposal with a clear reason, and finish with an exact task split.',
          ne: 'राम्रो B1 जोडीले सबै कुरामा आँखा चिम्लेर हो भन्दैन: बेनको सोमबार र लामो पावरपोइन्ट प्रस्तावमा विनम्र तर्कसहित राम्रो विकल्प दिनुहोस् र अन्त्यमा काम स्पष्ट बाँड्नुहोस्।',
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
        promptTitle: 'Sollte man nach einigen Jahren im Beruf noch einmal etwas völlig Neues lernen?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die vier Schritte Ihrer Präsentation.',
            cue: 'Begrüßung · Berufswechsel & Weiterbildung · Ablauf',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Welche eigenen Erfahrungen oder Beispiele aus Ihrem Umfeld haben Sie mit Weiterbildung oder Quereinstieg?',
            cue: 'Deutschkurs + dualer Weg · Cousin wechselte mit Abendkurs in die IT',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie gehen Menschen in Nepal mit Berufswechsel und beruflicher Weiterbildung um?',
            cue: 'Früher ein fester Beruf · heute in Kathmandu viele Praxis- und Abendkurse',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vorteile und Risiken hat ein beruflicher Neustart?',
            cue: 'Vorteile: Motivation & Perspektiven · Nachteile: weniger Geld & Zeitdruck',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Lebenslanges Lernen lohnt sich · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Wir kommen nun zu Teil zwei. Bitte präsentieren Sie Ihr Thema mithilfe Ihrer Notizen. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We now come to Part 2. Please present your topic using your notes. You have about three minutes.',
            ne: 'अब हामी भाग २ मा पुग्यौँ। कृपया आफ्नो नोटको मद्दतले विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Sprechen Sie gern direkt Ihren Partner und uns an. Wenn Sie bereit sind, beginnen Sie bitte!',
            en: 'Feel free to speak directly to your partner and to us. Whenever you are ready, please begin!',
            ne: 'आफ्नो साथी र हामी दुवैलाई सम्बोधन गरेर खुलेर बोल्नुहोस्। तयार हुनुहुन्छ भने सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich spreche heute über die Frage: „Sollte man nach einigen Jahren im Beruf noch einmal etwas völlig Neues lernen?“ Zuerst erzähle ich kurz von Erfahrungen aus meinem Umfeld. Danach berichte ich über die Situation in meinem Heimatland Nepal, vergleiche die wichtigsten Vor- und Nachteile und fasse zum Schluss meine eigene Meinung zusammen.',
            marks: [
              ['Ich spreche heute über die Frage:', 'clue'],
              ['Zuerst erzähle ich', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss meine eigene Meinung zusammen.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine persönlichen Erfahrungen betrifft, erlebe ich gerade selbst, wie spannend ein Neuanfang sein kann, da ich neben dem Deutschlernen eine duale Ausbildung in Deutschland plane. Außerdem hat mein älterer Cousin nach sechs Jahren in einem kleinen Reisebüro abends einen neunmonatigen IT-Kurs besucht. Heute arbeitet er als Softwaretester und geht morgens wieder richtig gern ins Büro.',
            marks: [
              ['Was meine persönlichen Erfahrungen betrifft,', 'clue'],
              ['neben dem Deutschlernen eine duale Ausbildung in Deutschland plane', 'answer'],
              ['abends einen neunmonatigen IT-Kurs besucht', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal dachten Familien früher meistens, dass man nach der Schule oder dem College einen einzigen sicheren Beruf wählen und darin bis zur Rente bleiben sollte. Heute verändert sich das aber spürbar: Besonders in Städten wie Kathmandu oder Lalitpur besuchen immer mehr junge Erwachsene neben dem Job abends oder am Wochenende praktische Kurse in Informatik, Buchhaltung oder Fremdsprachen, um in eine bessere Branche zu wechseln.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['einen einzigen sicheren Beruf wählen und darin bis zur Rente bleiben sollte', 'clue'],
              ['in Städten wie Kathmandu oder Lalitpur besuchen immer mehr junge Erwachsene neben dem Job abends oder am Wochenende praktische Kurse', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Natürlich bringt ein solcher Neustart sowohl Vorteile als auch Risiken mit sich. Ein großer Vorteil ist, dass man neue Motivation gewinnt, zusätzliche Fähigkeiten erwirbt und auf dem Arbeitsmarkt deutlich bessere Chancen hat. Andererseits verdient man während einer Umschulung oder zweiten Ausbildung anfangs oft weniger Geld, und ein Abendkurs neben der Arbeit kostet viel Freizeit und Kraft.',
            marks: [
              ['Ein großer Vorteil ist,', 'clue'],
              ['neue Motivation gewinnt, zusätzliche Fähigkeiten erwirbt und auf dem Arbeitsmarkt deutlich bessere Chancen hat', 'answer'],
              ['Andererseits verdient man während einer Umschulung oder zweiten Ausbildung anfangs oft weniger Geld', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach lohnt es sich unbedingt, auch nach einigen Berufsjahren mutig etwas Neues zu lernen – denn die Arbeitswelt bleibt sowieso nicht stehen. Besonders gut gelingt der Wechsel, wenn Betriebe mit Mentoring und flexiblen Zeiten unterstützen. Damit bin ich am Ende meines Vortrags. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach lohnt es sich unbedingt, auch nach einigen Berufsjahren mutig etwas Neues zu lernen', 'answer'],
              ['mit Mentoring und flexiblen Zeiten unterstützen.', 'answer'],
              ['Vielen Dank fürs Zuhören! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Spend roughly 35 seconds per slide so you finish cleanly within 3 minutes. Keep linking smoothly between slides ("Was meine persönlichen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Andererseits…") and never read full sentences off your sheet.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्डको सन्तुलन राखेर ३ मिनेटभित्र सहजै टुङ्ग्याउनुहोस्। स्लाइड बदल्दा स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस् र कागजबाट पूरै वाक्य नपढ्नुहोस्।',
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
        promptTitle: 'Feedback geben, nachfragen und spontan antworten',
        directionsDe:
          'Nach Ihrer Präsentation beantworten Sie spontan Rückfragen Ihres Partners und der Prüfenden. Anschließend geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Sind Geschäftsreisen im Zeitalter von Videokonferenzen noch sinnvoll?“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Rückfragen antworten',
            prompt: 'Antworten Sie klar und mit einem kurzen Beispiel auf Fragen zu Ihrem Vortrag.',
            cue: '„Vielen Dank für deine Frage! Ich denke, dass …“',
          },
          {
            head: '2. Konkretes Lob & eigene Frage',
            prompt: 'Nennen Sie ein genaues Detail aus Bens Vortrag und stellen Sie eine interessierte Frage.',
            cue: '„Mir hat besonders gefallen, wie du … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Vielen Dank für deinen tollen Vortrag, Lakshmi! Das Beispiel von deinem Cousin fand ich super ermutigend. Was glaubst du: Wie können sich Menschen am besten auf einen Berufswechsel vorbereiten, bevor sie kündigen?',
            en: 'Thanks for your great talk, Lakshmi! I found the example of your cousin really encouraging. What do you think: how can people best prepare for a career change before quitting?',
            ne: 'राम्रो प्रस्तुतिको लागि धन्यवाद लक्ष्मी! तिम्रो दाजुको उदाहरण एकदमै प्रेरणादायी लाग्यो। राजीनामा दिनुअगाडि मान्छेले पेशा परिवर्तनको तयारी कसरी गर्दा राम्रो हुन्छ जस्तो लाग्छ?',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Danke sehr, Frau Shrestha! Sollten Arbeitgeber Ihrer Meinung nach Weiterbildungskurse immer komplett bezahlen, oder sollten Beschäftigte einen Teil selbst tragen?',
            en: 'Thank you, Ms. Shrestha! In your opinion, should employers always pay the full cost of training courses, or should employees cover part of it themselves?',
            ne: 'धन्यवाद, सुश्री श्रेष्ठ! तपाईंको विचारमा तालिमको पूरै खर्च कम्पनीले नै तिर्नुपर्छ कि कर्मचारीले पनि केही भाग व्यहोर्नुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Vielen Dank für deinen tollen Vortrag, Lakshmi! Das Beispiel von deinem Cousin fand ich super ermutigend. Was glaubst du: Wie können sich Menschen am besten auf einen Berufswechsel vorbereiten, bevor sie kündigen?',
            marks: [
              ['Wie können sich Menschen am besten auf einen Berufswechsel vorbereiten', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Ben! Ich finde es am klügsten, wenn man zuerst mit Menschen aus dem Wunschberuf spricht und vielleicht ein kurzes Praktikum im Urlaub macht. Außerdem sollte man ein kleines finanzielles Polster ansparen und prüfen, ob es Fördermöglichkeiten gibt, bevor man den alten Vertrag beendet.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['ein kurzes Praktikum im Urlaub macht', 'answer'],
              ['kleines finanzielles Polster ansparen und prüfen, ob es Fördermöglichkeiten gibt', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage: Wenn ein Kurs direkt für die tägliche Arbeit in der Firma gebraucht wird, sollte der Arbeitgeber meiner Meinung nach die vollen Kosten übernehmen. Bei einem langen Abendstudium für einen ganz neuen Bereich finde ich es dagegen fair, wenn sich Betrieb und Mitarbeitende die Gebühren teilen oder der Betrieb freie Lerntage beisteuert.',
            marks: [
              ['direkt für die tägliche Arbeit in der Firma gebraucht wird, sollte der Arbeitgeber meiner Meinung nach die vollen Kosten übernehmen.', 'answer'],
              ['wenn sich Betrieb und Mitarbeitende die Gebühren teilen oder der Betrieb freie Lerntage beisteuert.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ben, deine Präsentation über Geschäftsreisen hat mir übrigens sehr gut gefallen! Besonders überzeugend fand ich deinen Vergleich zwischen schnellen Videokonferenzen und persönlichen Gesprächen beim Projektstart. Mich würde noch interessieren: Würdest du selbst lieber mit dem Nachtzug zu einem entfernten Kundentermin fahren oder doch das Flugzeug wählen?',
            marks: [
              ['Besonders überzeugend fand ich deinen Vergleich zwischen schnellen Videokonferenzen und persönlichen Gesprächen beim Projektstart.', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['lieber mit dem Nachtzug zu einem entfernten Kundentermin fahren oder doch das Flugzeug wählen?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never give generic praise like "Dein Vortrag war interessant." Point to one specific idea Ben raised ("deinen Vergleich zwischen Videokonferenzen und persönlichen Gesprächen"), then ask an open question he can genuinely answer.',
          ne: '"Dein Vortrag war interessant" जस्तो सामान्य तारिफ मात्र नगर्नुहोस्। बेनको प्रस्तुतिबाट मन परेको एउटा ठोस बुँदा औँल्याउनुहोस् र त्यसपछि उनले खुलेर उत्तर दिन मिल्ने प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_16
