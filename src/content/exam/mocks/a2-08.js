// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 08)
// Theme: Schule & Kurse (VHS German evening class, city library directory, study partner email, tutoring & language course ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_08 = {
  id: 'a2-08',
  level: 'a2',
  title: 'Übungssatz 08 · Schule & Kurse',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 4 Teile · 20 Aufgaben (30 min + 3 min Übertragungszeit)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 30,
    transferMin: 3,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Radio & Durchsagen (2×, Aufgaben 1–5)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Radio & Durchsagen',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann öffnet das Anmeldebüro der Volkshochschule heute?',
          options: [
            { key: 'a', label: 'a', text: 'Um 9:00 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 11:00 Uhr.' },
            { key: 'c', label: 'c', text: 'Um 14:00 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Lorenz (VHS-Büro)',
                gender: 'female',
                de: 'Guten Tag! Hier ist der automatische Hinweis der Volkshochschule Göttingen für alle Teilnehmerinnen und Teilnehmer am Abendkurs Deutsch A2.2.',
                marks: [
                  ['Abendkurs Deutsch A2.2', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lorenz (VHS-Büro)',
                gender: 'female',
                de: 'Unser gewohnter Raum 104 wird heute frisch gestrichen und bleibt deshalb zu. In der Aula im Erdgeschoss findet heute Abend ein kleines Klavierkonzert statt. Ihr Deutschkurs zieht deshalb für heute um und findet in Raum 212 im zweiten Stock statt. Die Uhrzeit bleibt gleich: 18 Uhr 15.',
                marks: [
                  ['Raum 104 wird heute frisch gestrichen und bleibt deshalb zu', 'trap'],
                  ['In der Aula im Erdgeschoss findet heute Abend ein kleines Klavierkonzert statt', 'trap'],
                  ['findet in Raum 212 im zweiten Stock statt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'In welchem Raum findet der Deutschkurs A2.2 heute Abend statt?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Aula im Erdgeschoss.' },
                  { key: 'b', label: 'b', text: 'In Raum 212.' },
                  { key: 'c', label: 'c', text: 'In Raum 104.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Raumwechsel- & Fremdveranstaltungs-Falle',
                  en: 'Room-change & other-event trap',
                  ne: 'कोठा बदलिएको र अर्को कार्यक्रमको जाल',
                },
                evidence: 'Ihr Deutschkurs zieht deshalb für heute um und findet in Raum 212 im zweiten Stock statt.',
                explain: {
                  en: 'Room 104 is closed for painting and the ground-floor hall (Aula) has a piano concert. The A2.2 German class moves to Room 212 (b).',
                  ne: 'कोठा १०४ मा रङ लगाइँदै भएकाले बन्द छ र भुइँतलाको औलामा पियानो कन्सर्ट छ। आजको जर्मन क्लास कोठा २१२ मा हुन्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radio-Moderator',
                gender: 'male',
                de: 'Und jetzt ein Tipp für alle Sprachfans in Göttingen! Am kommenden Samstag lädt die Volkshochschule wieder zum kostenlosen Schnuppertag im Kurshaus Mitte ein.',
                marks: [
                  ['kostenlosen Schnuppertag', 'clue'],
                ],
              },
              {
                speaker: 'Radio-Moderator',
                gender: 'male',
                de: 'Wenn Sie eine neue Sprache ausprobieren möchten, sollten Sie schnell sein: Die Probestunde für Spanisch ist leider schon komplett ausgebucht, und Italienisch gab es nur gestern Abend online. Für den Anfängerkurs Französisch am Samstag um 11 Uhr sind aber noch zehn Plätze frei – einfach ohne Anmeldung vorbeikommen!',
                marks: [
                  ['Spanisch ist leider schon komplett ausgebucht', 'trap'],
                  ['Italienisch gab es nur gestern Abend online', 'trap'],
                  ['Für den Anfängerkurs Französisch am Samstag um 11 Uhr sind aber noch zehn Plätze frei', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welche Sprache kann man am Samstag beim Schnuppertag noch testen?',
                options: [
                  { key: 'a', label: 'a', text: 'Spanisch.' },
                  { key: 'b', label: 'b', text: 'Italienisch.' },
                  { key: 'c', label: 'c', text: 'Französisch.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgebucht- & Vergangenheits-Falle',
                  en: 'Sold-out & yesterday-event trap',
                  ne: 'सिट भरिएको र हिजो सकिएको क्लासको जाल',
                },
                evidence: 'Für den Anfängerkurs Französisch am Samstag um 11 Uhr sind aber noch zehn Plätze frei',
                explain: {
                  en: 'Spanish is completely full ("ausgebucht") and Italian already happened online yesterday. Only the beginner French trial class still has 10 open seats on Saturday (c).',
                  ne: 'स्पेनिसको सिट पूरै भरिसक्यो र इटालियन हिजो बेलुका अनलाइनमै सकियो। शनिबारका लागि फ्रेन्च क्लासमा मात्र १० सिट खाली छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Frau Vogt (Stadtbibliothek)',
                gender: 'female',
                de: 'Guten Tag, Herr Aydın, hier spricht Frau Vogt von der Stadtbibliothek „Lesehaus“. Ihr vorbestelltes Grammatik-Übungsbuch für Deutsch A2 liegt ab sofort an der Ausleihe für Sie bereit.',
                marks: [
                  ['vorbestelltes Grammatik-Übungsbuch', 'clue'],
                ],
              },
              {
                speaker: 'Frau Vogt (Stadtbibliothek)',
                gender: 'female',
                de: 'Normalerweise halten wir reservierte Bücher sieben Tage lang bis Montag zurück. Weil unsere Bibliothek aber von Freitag bis Montag wegen der jährlichen Inventur geschlossen bleibt, holen Sie das Buch bitte spätestens am Donnerstag bis 18 Uhr ab. Danach geht es leider an den nächsten Leser weiter.',
                marks: [
                  ['Normalerweise halten wir reservierte Bücher sieben Tage lang bis Montag zurück', 'trap'],
                  ['von Freitag bis Montag wegen der jährlichen Inventur geschlossen bleibt', 'trap'],
                  ['holen Sie das Buch bitte spätestens am Donnerstag bis 18 Uhr ab', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Bis wann muss Herr Aydın das reservierte Buch abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis Donnerstag um 18 Uhr.' },
                  { key: 'b', label: 'b', text: 'Bis Freitagabend.' },
                  { key: 'c', label: 'c', text: 'Bis nächsten Montag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Regelfrist-vs.-Sonderfrist-Falle',
                  en: 'Usual deadline vs. inventory exception trap',
                  ne: 'सामान्य म्याद र यस हप्ताको विशेष म्यादको जाल',
                },
                evidence: 'holen Sie das Buch bitte spätestens am Donnerstag bis 18 Uhr ab.',
                explain: {
                  en: 'Monday is only the usual 7-day hold ("Normalerweise"), and this week the library is closed from Friday through Monday for inventory. He must collect the book by Thursday at 18:00 at the latest (a).',
                  ne: 'सोमबार त सामान्य ७ दिने म्याद मात्र हो र यसपालि किताब गन्तीका लागि शुक्रबारदेखि सोमबारसम्म लाइब्रेरी बन्द छ। त्यसैले बिहीबार बेलुका १८ बजेभित्रै किताब लैजानुपर्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Durchsage im Bildungszentrum',
                gender: 'male',
                de: 'Liebe Kursteilnehmerinnen und Kursteilnehmer im Haus am Wall, eine kurze Information zu Ihrer Kaffeepause.',
                marks: [
                  ['Information zu Ihrer Kaffeepause', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Bildungszentrum',
                gender: 'male',
                de: 'Unsere Cafeteria im ersten Stock hat heute wegen einer Reparatur in der Küche geschlossen. Leider ist auch der Kaffeeautomat unten im Keller seit heute Morgen defekt. Frischen Kaffee, Tee und belegte Brötchen bekommen Sie stattdessen an unserem kleinen Stand im Erdgeschoss direkt neben dem Haupteingang.',
                marks: [
                  ['Cafeteria im ersten Stock hat heute wegen einer Reparatur in der Küche geschlossen', 'trap'],
                  ['Kaffeeautomat unten im Keller seit heute Morgen defekt', 'trap'],
                  ['an unserem kleinen Stand im Erdgeschoss direkt neben dem Haupteingang', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo bekommen die Kursteilnehmer heute in der Pause Kaffee und Brötchen?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Cafeteria im 1. Stock.' },
                  { key: 'b', label: 'b', text: 'Am Automaten im Keller.' },
                  { key: 'c', label: 'c', text: 'Am Stand im Erdgeschoss.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Doppel-Ausfall- & „stattdessen“-Falle',
                  en: 'Double-outage & "instead" trap',
                  ne: 'दुई ठाउँ बन्द र "stattdessen" को जाल',
                },
                evidence: 'Frischen Kaffee, Tee und belegte Brötchen bekommen Sie stattdessen an unserem kleinen Stand im Erdgeschoss direkt neben dem Haupteingang.',
                explain: {
                  en: 'The 1st-floor cafeteria is closed for kitchen repairs and the basement coffee machine is broken ("defekt"). Drinks and rolls are sold at the small stand on the ground floor (c).',
                  ne: 'पहिलो तलाको क्याफेटेरिया मर्मतका लागि बन्द छ र बेस्मेन्टको कफी मेसिन बिग्रिएको छ। त्यसको सट्टा भुइँतलाको मुख्य ढोकाछेउको सानो स्टलमा कफी र पाउरोटी पाइन्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Katrin Brandt (Kursleiterin)',
                gender: 'female',
                de: 'Hallo Lakshmi, hier ist deine Deutschlehrerin Katrin Brandt. Morgen Abend machen wir im Kurs ja die offizielle Anmeldung für die A2-Prüfung fertig.',
                marks: [
                  ['offizielle Anmeldung für die A2-Prüfung', 'clue'],
                ],
              },
              {
                speaker: 'Katrin Brandt (Kursleiterin)',
                gender: 'female',
                de: 'Ein eigenes Wörterbuch brauchst du morgen nicht mitzunehmen – wir haben genug Bücher im Kursraum. Und bring bitte auch kein Bargeld mit, denn die Prüfungsgebühr überweist du erst nächste Woche. Wichtig ist nur: Denk morgen unbedingt an das unterschriebene Anmeldeformular und an deinen Ausweis!',
                marks: [
                  ['Ein eigenes Wörterbuch brauchst du morgen nicht mitzunehmen', 'trap'],
                  ['bring bitte auch kein Bargeld mit', 'trap'],
                  ['Denk morgen unbedingt an das unterschriebene Anmeldeformular und an deinen Ausweis!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Was soll Lakshmi morgen Abend in den Abendkurs mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Das unterschriebene Formular und ihren Ausweis.' },
                  { key: 'b', label: 'b', text: 'Ein eigenes Wörterbuch.' },
                  { key: 'c', label: 'c', text: 'Die Prüfungsgebühr in bar.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Negations-Filter („nicht“ / „kein“ vs. „unbedingt“)',
                  en: 'Double-negation filter ("not / no" vs. "definitely")',
                  ne: 'दुई नकार र "unbedingt" छुट्याउने जाल',
                },
                evidence: 'Denk morgen unbedingt an das unterschriebene Anmeldeformular und an deinen Ausweis!',
                explain: {
                  en: 'She does not need her own dictionary and should not bring cash ("kein Bargeld"). She must bring the signed registration form and her ID (a).',
                  ne: 'आफ्नै डिक्सनरी र नगद पैसा लैजानु पर्दैन ("nicht" / "kein Bargeld")। सही गरेको दर्ता फारम र परिचयपत्र मात्र अनिवार्य लैजानुपर्छ (a)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Zusammenhängendes Gespräch (1×, Aufgaben 6–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zusammenhängendes Gespräch',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch zwischen Lakshmi und ihrem Kursfreund Timo. Sie hören den Text einmal. Welche Kurse oder Angebote besuchen die Personen in diesem Semester an der Volkshochschule? Wählen Sie für die Aufgaben 6 bis 10 die passende Antwort: a bis g (a: einen Kochkurs besuchen · b: einen Computerkurs für Tabellen machen · c: Gitarre lernen · d: an einer Lerngruppe für die Prüfung teilnehmen · e: einen Fotokurs am Wochenende machen · f: einen Schreibkurs für Bewerbungen besuchen · g: Spanisch für den Urlaub lernen). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'einen Kochkurs besuchen' },
            { key: 'b', label: 'b', text: 'einen Computerkurs für Tabellen machen' },
            { key: 'c', label: 'c', text: 'Gitarre lernen' },
            { key: 'd', label: 'd', text: 'an einer Lerngruppe für die Prüfung teilnehmen' },
            { key: 'e', label: 'e', text: 'einen Fotokurs am Wochenende machen' },
            { key: 'f', label: 'f', text: 'einen Schreibkurs für Bewerbungen besuchen' },
            { key: 'g', label: 'g', text: 'Spanisch für den Urlaub lernen' },
          ],
          answer: 'd',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Hi Lakshmi! Das neue Programmheft der Volkshochschule ist da. Du machst neben unserem Abendkurs ja schon bei der Lerngruppe für die A2-Prüfung mit, oder?',
                marks: [
                  ['Du machst neben unserem Abendkurs ja schon bei der Lerngruppe für die A2-Prüfung mit', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja genau, die Lerngruppe hilft mir total! Und was machst du dieses Semester, Timo? Wolltest du nicht den Fotokurs am Wochenende buchen?',
                marks: [
                  ['was machst du dieses Semester, Timo?', 'clue'],
                  ['den Fotokurs am Wochenende buchen', 'trap'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Wollte ich eigentlich, aber als ich mich anmelden wollte, waren alle Plätze weg. Jetzt mache ich stattdessen dienstags einen Computerkurs für Tabellen – das brauche ich bald für meine Ausbildung im Büro.',
                marks: [
                  ['waren alle Plätze weg', 'trap'],
                  ['mache ich stattdessen dienstags einen Computerkurs für Tabellen', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Clevere Entscheidung! Ich habe gestern auch kurz mit Hannah gesprochen. Du hast doch gedacht, sie lernt jetzt Spanisch für ihren Sommerurlaub?',
                marks: [
                  ['mit Hannah gesprochen', 'clue'],
                  ['lernt jetzt Spanisch für ihren Sommerurlaub', 'trap'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Ja, das hatte sie im letzten Monat mal erwähnt. Macht sie das jetzt nicht?',
                marks: [
                  ['Macht sie das jetzt nicht?', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nee, Spanisch spricht sie ja schon ganz gut aus der Schule. Sie hat sich stattdessen ein neues Hobby ausgesucht und will dieses Semester endlich Gitarre lernen.',
                marks: [
                  ['Spanisch spricht sie ja schon ganz gut aus der Schule', 'trap'],
                  ['will dieses Semester endlich Gitarre lernen', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Cool! Und was ist mit Mehmet aus unserer zweiten Reihe? Er hat doch immer so begeistert vom Kochkurs erzählt.',
                marks: [
                  ['mit Mehmet', 'clue'],
                  ['begeistert vom Kochkurs erzählt', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stimmt, aber der Kochkurs ist leider am Dienstagabend, und da muss Mehmet immer arbeiten. Deshalb besucht er am Donnerstagabend einen Schreibkurs für Bewerbungen, weil er eine neue Stelle sucht.',
                marks: [
                  ['der Kochkurs ist leider am Dienstagabend, und da muss Mehmet immer arbeiten', 'trap'],
                  ['besucht er am Donnerstagabend einen Schreibkurs für Bewerbungen', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Oh, viel Erfolg für Mehmet! Dann sucht Nadia sicher auch einen Bewerbungskurs, oder? Sie hat mir vor Kurzem ihre neuen Pläne gezeigt.',
                marks: [
                  ['Nadia', 'clue'],
                  ['auch einen Bewerbungskurs', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, Nadia hat letzte Woche schon einen festen Job bekommen! Sie hatte riesiges Glück und hat den allerletzten freien Platz im Fotokurs am Wochenende bekommen. Und stell dir vor: Unser älterer Kursfreund Herr Baumann wollte ja erst Spanisch für eine Reise nach Madrid lernen, aber die Reise ist erst nächstes Jahr. Jetzt besucht er mit seiner Frau den vegetarischen Kochkurs!',
                marks: [
                  ['hat den allerletzten freien Platz im Fotokurs am Wochenende bekommen', 'answer'],
                  ['Herr Baumann wollte ja erst Spanisch für eine Reise nach Madrid lernen', 'trap'],
                  ['besucht er mit seiner Frau den vegetarischen Kochkurs!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Timo',
                options: [
                  { key: 'a', label: 'a', text: 'einen Kochkurs besuchen' },
                  { key: 'b', label: 'b', text: 'einen Computerkurs für Tabellen machen' },
                  { key: 'c', label: 'c', text: 'Gitarre lernen' },
                  { key: 'd', label: 'd', text: 'an einer Lerngruppe für die Prüfung teilnehmen' },
                  { key: 'e', label: 'e', text: 'einen Fotokurs am Wochenende machen' },
                  { key: 'f', label: 'f', text: 'einen Schreibkurs für Bewerbungen besuchen' },
                  { key: 'g', label: 'g', text: 'Spanisch für den Urlaub lernen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgebucht-Plan & „stattdessen“-Wende',
                  en: 'Full-course fallback ("instead")',
                  ne: 'सिट भरिएर अर्को कोर्स रोजेको जाल',
                },
                evidence: 'Jetzt mache ich stattdessen dienstags einen Computerkurs für Tabellen – das brauche ich bald für meine Ausbildung im Büro.',
                explain: {
                  en: 'Timo wanted the weekend photo course (e), but all spots were gone. Instead he takes a spreadsheet computer course (b).',
                  ne: 'टिमोले फोटो कोर्स (e) गर्न खोजेका थिए, तर सिट भरिसक्यो। त्यसको सट्टा उनी टेबल सफ्टवेयरको कम्प्युटर कोर्स गर्दै छन् (b)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Hannah',
                options: [
                  { key: 'a', label: 'a', text: 'einen Kochkurs besuchen' },
                  { key: 'b', label: 'b', text: 'einen Computerkurs für Tabellen machen' },
                  { key: 'c', label: 'c', text: 'Gitarre lernen' },
                  { key: 'd', label: 'd', text: 'an einer Lerngruppe für die Prüfung teilnehmen' },
                  { key: 'e', label: 'e', text: 'einen Fotokurs am Wochenende machen' },
                  { key: 'f', label: 'f', text: 'einen Schreibkurs für Bewerbungen besuchen' },
                  { key: 'g', label: 'g', text: 'Spanisch für den Urlaub lernen' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Falsche Vermutung (Spanisch schon gekonnt)',
                  en: 'Wrong guess trap (already speaks Spanish)',
                  ne: 'गलत अनुमानको जाल (स्पेनिस पहिल्यै आउँछ)',
                },
                evidence: 'Sie hat sich stattdessen ein neues Hobby ausgesucht und will dieses Semester endlich Gitarre lernen.',
                explain: {
                  en: 'Timo thought Hannah was taking Spanish (g), but she already speaks it from school. This semester she is learning guitar (c).',
                  ne: 'टिमोले हान्ना स्पेनिस (g) सिक्दै छिन् भन्ने सोचेका थिए, तर उनले स्कुलमै सिकेकी हुन्। यसपालि उनी गिटार सिक्दै छिन् (c)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Mehmet',
                options: [
                  { key: 'a', label: 'a', text: 'einen Kochkurs besuchen' },
                  { key: 'b', label: 'b', text: 'einen Computerkurs für Tabellen machen' },
                  { key: 'c', label: 'c', text: 'Gitarre lernen' },
                  { key: 'd', label: 'd', text: 'an einer Lerngruppe für die Prüfung teilnehmen' },
                  { key: 'e', label: 'e', text: 'einen Fotokurs am Wochenende machen' },
                  { key: 'f', label: 'f', text: 'einen Schreibkurs für Bewerbungen besuchen' },
                  { key: 'g', label: 'g', text: 'Spanisch für den Urlaub lernen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Zeitkonflikt-Falle (Dienstag Arbeit)',
                  en: 'Schedule-conflict switch trap',
                  ne: 'समय नमिलेर अर्को कोर्स रोजेको जाल',
                },
                evidence: 'Deshalb besucht er am Donnerstagabend einen Schreibkurs für Bewerbungen, weil er eine neue Stelle sucht.',
                explain: {
                  en: 'Mehmet liked the idea of the cooking class (a), but he works Tuesday evenings. Instead he attends a job-application writing course (f) on Thursdays.',
                  ne: 'मेहमेतलाई कुकिङ क्लास (a) मन परेको थियो, तर मङ्गलबार बेलुका काम परेकाले उनी बिहीबार जागिरको निवेदन लेख्ने कोर्स (f) जान्छन्।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Nadia',
                options: [
                  { key: 'a', label: 'a', text: 'einen Kochkurs besuchen' },
                  { key: 'b', label: 'b', text: 'einen Computerkurs für Tabellen machen' },
                  { key: 'c', label: 'c', text: 'Gitarre lernen' },
                  { key: 'd', label: 'd', text: 'an einer Lerngruppe für die Prüfung teilnehmen' },
                  { key: 'e', label: 'e', text: 'einen Fotokurs am Wochenende machen' },
                  { key: 'f', label: 'f', text: 'einen Schreibkurs für Bewerbungen besuchen' },
                  { key: 'g', label: 'g', text: 'Spanisch für den Urlaub lernen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Verworfenes Ziel (Bewerbungskurs nicht mehr nötig)',
                  en: 'Outdated guess (already found a job)',
                  ne: 'पुरानो अनुमानको जाल (जागिर पाइसकिन्)',
                },
                evidence: 'Sie hatte riesiges Glück und hat den allerletzten freien Platz im Fotokurs am Wochenende bekommen.',
                explain: {
                  en: 'Nadia already landed a permanent job so she does not need the application course (f). She snagged the last seat in the weekend photography course (e).',
                  ne: 'नादियाले गत हप्ता नै पक्का जागिर पाइसकिन्, त्यसैले आवेदन कोर्स (f) चाहिँदैन। उनले शनिबार–आइतबारको फोटो कोर्स (e) को अन्तिम सिट पाइन्।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Herr Baumann',
                options: [
                  { key: 'a', label: 'a', text: 'einen Kochkurs besuchen' },
                  { key: 'b', label: 'b', text: 'einen Computerkurs für Tabellen machen' },
                  { key: 'c', label: 'c', text: 'Gitarre lernen' },
                  { key: 'd', label: 'd', text: 'an einer Lerngruppe für die Prüfung teilnehmen' },
                  { key: 'e', label: 'e', text: 'einen Fotokurs am Wochenende machen' },
                  { key: 'f', label: 'f', text: 'einen Schreibkurs für Bewerbungen besuchen' },
                  { key: 'g', label: 'g', text: 'Spanisch für den Urlaub lernen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verschobener Reiseplan (Spanisch → nächstes Jahr)',
                  en: 'Postponed trip plan trap',
                  ne: 'अर्को वर्ष सरेको यात्राको जाल',
                },
                evidence: 'Jetzt besucht er mit seiner Frau den vegetarischen Kochkurs!',
                explain: {
                  en: 'Herr Baumann pushed his Madrid trip (and Spanish, g) to next year. Right now he and his wife are taking the vegetarian cooking class (a).',
                  ne: 'हेर बाउमानको म्याड्रिड यात्रा अर्को वर्ष सर्यो, त्यसैले स्पेनिस (g) होइन। अहिले उनी श्रीमतीसँग शाकाहारी कुकिङ कोर्स (a) गर्दै छन्।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Fünf Einzelgespräche (1×, Aufgaben 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Fünf Einzelgespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung: a, b oder c.',
        clips: [
          {
            label: 'Gespräch 1',
            turns: [
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Philipp, morgen Nachmittag müssen wir endlich die neuen Vokabeln für den Test wiederholen. Wollen wir uns im Café direkt gegenüber der Sprachschule treffen?',
                marks: [
                  ['im Café direkt gegenüber der Sprachschule', 'trap'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Hm, dort läuft nachmittags immer laute Musik und das WLAN fällt ständig aus. Da kann ich mich schlecht konzentrieren.',
                marks: [
                  ['immer laute Musik und das WLAN fällt ständig aus', 'clue'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Stimmt auch wieder. Können wir dann vielleicht bei dir in der Wohnung lernen?',
                marks: [
                  ['bei dir in der Wohnung lernen', 'trap'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Morgen geht das leider nicht, weil mein Mitbewohner neue Möbel aufbaut und den ganzen Nachmittag bohrt. Aber im dritten Stock der Stadtbibliothek ist es wunderbar leise und wir haben kostenloses WLAN!',
                marks: [
                  ['Morgen geht das leider nicht', 'clue'],
                  ['im dritten Stock der Stadtbibliothek ist es wunderbar leise', 'answer'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Super Idee, dann treffen wir uns um drei Uhr in der Stadtbibliothek!',
                marks: [
                  ['um drei Uhr in der Stadtbibliothek!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wo wollen Philipp und Svenja morgen Nachmittag zusammen lernen?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Café gegenüber.' },
                  { key: 'b', label: 'b', text: 'In Philipps Wohnung.' },
                  { key: 'c', label: 'c', text: 'In der Stadtbibliothek.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausschluss-Falle (Alle 3 Orte genannt)',
                  en: 'Elimination trap (all 3 places named)',
                  ne: 'तीनवटै ठाउँ बोलेर अन्त्यमा छान्ने जाल',
                },
                evidence: 'Super Idee, dann treffen wir uns um drei Uhr in der Stadtbibliothek!',
                explain: {
                  en: 'The café is noisy with bad Wi-Fi, and Philipp’s roommate is drilling furniture in his flat tomorrow. They choose the quiet city library (c).',
                  ne: 'क्याफेमा हल्ला र वाइफाइ समस्या छ, अनि फिलिपको कोठामा रुममेटले फर्निचर बनाउँदै छन्। अन्त्यमा उनीहरू शान्त लाइब्रेरीमा पढ्ने पक्का गर्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Daria',
                gender: 'female',
                de: 'Guten Tag! Ich suche für meinen Abendkurs das neue Deutsch-Kursbuch „Schritte zum Ziel A2“. Haben Sie das gerade da?',
                marks: [
                  ['Deutsch-Kursbuch „Schritte zum Ziel A2“', 'trap'],
                ],
              },
              {
                speaker: 'Buchhändler',
                gender: 'male',
                de: 'Einen Moment, ich schaue im Computer nach … Tut mir leid, das Kursbuch ist heute Morgen ausverkauft worden. Die neue Lieferung kommt erst nächsten Dienstag.',
                marks: [
                  ['heute Morgen ausverkauft worden', 'clue'],
                ],
              },
              {
                speaker: 'Daria',
                gender: 'female',
                de: 'Oh schade! Mein Kurs hat aber schon angefangen, ich wollte heute Abend unbedingt etwas üben.',
                marks: [
                  ['heute Abend unbedingt etwas üben', 'clue'],
                ],
              },
              {
                speaker: 'Buchhändler',
                gender: 'male',
                de: 'Vielleicht möchten Sie unser kleines Grammatikbuch mitnehmen? Oder hier habe ich das passende Übungsheft mit Hörtexten auf CD und per App.',
                marks: [
                  ['kleines Grammatikbuch', 'trap'],
                  ['das passende Übungsheft mit Hörtexten auf CD und per App', 'answer'],
                ],
              },
              {
                speaker: 'Daria',
                gender: 'female',
                de: 'Ein Grammatikbuch habe ich schon zu Hause, aber genau die Hörtexte brauche ich dringend! Ich nehme das Übungsheft sofort mit und bestelle das Kursbuch für Dienstag vor.',
                marks: [
                  ['Ein Grammatikbuch habe ich schon zu Hause', 'trap'],
                  ['Ich nehme das Übungsheft sofort mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was kauft die Kundin heute in der Buchhandlung?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Übungsheft mit Hörtexten.' },
                  { key: 'b', label: 'b', text: 'Das Kursbuch „Schritte zum Ziel“.' },
                  { key: 'c', label: 'c', text: 'Ein kleines Grammatikbuch.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausverkauft- & Vorbestellungs-Falle',
                  en: 'Sold-out & pre-order trap',
                  ne: 'सकिएको र पहिले नै घरमा भएको किताबको जाल',
                },
                evidence: 'Ich nehme das Übungsheft sofort mit und bestelle das Kursbuch für Dienstag vor.',
                explain: {
                  en: 'The coursebook is sold out until Tuesday (only pre-ordered) and she already owns a grammar book. Today she buys the workbook with listening tracks (a).',
                  ne: 'कोर्सबुक मङ्गलबारसम्म सकिएको छ र ग्रामर किताब घरमै छ। आज उनले सुन्ने अभ्यास भएको किताब ("Übungsheft mit Hörtexten") किनिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Mina, meine kleine Schwester hat nächste Woche eine Mathearbeit und versteht die Aufgaben gar nicht. Ich überlege, ob ich Einzelunterricht zu Hause für sie buche.',
                marks: [
                  ['Einzelunterricht zu Hause', 'trap'],
                ],
              },
              {
                speaker: 'Mina',
                gender: 'female',
                de: 'Einzelunterricht ist toll, aber im Lernstudio kostet eine Stunde dreißig Euro – das wird schnell sehr teuer. Habt ihr es schon mit kostenlosen Lernvideos im Internet probiert?',
                marks: [
                  ['wird schnell sehr teuer', 'clue'],
                  ['kostenlosen Lernvideos im Internet', 'trap'],
                ],
              },
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Ja, gestern Abend! Aber bei einem Video kann sie keine Fragen stellen, wenn sie einen Schritt nicht kapiert.',
                marks: [
                  ['bei einem Video kann sie keine Fragen stellen', 'clue'],
                ],
              },
              {
                speaker: 'Mina',
                gender: 'female',
                de: 'Dann schau mal im Lernstudio „Klartext“ vorbei: Die bieten kleine Lerngruppen mit höchstens vier Schülern für zwölf Euro pro Stunde an. Da erklärt eine Studentin alles ganz in Ruhe.',
                marks: [
                  ['kleine Lerngruppen mit höchstens vier Schülern für zwölf Euro pro Stunde', 'answer'],
                ],
              },
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Zwölf Euro ist super fair, und zu viert kann sie jederzeit nachfragen! Da melde ich sie gleich heute Nachmittag an.',
                marks: [
                  ['Da melde ich sie gleich heute Nachmittag an.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Art von Nachhilfe wählt Oskar für seine Schwester?',
                options: [
                  { key: 'a', label: 'a', text: 'Einzelunterricht zu Hause.' },
                  { key: 'b', label: 'b', text: 'Eine kleine Lerngruppe.' },
                  { key: 'c', label: 'c', text: 'Nur Lernvideos im Internet.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Preis- & Rückfrage-Ausschluss',
                  en: 'Price & interaction elimination trap',
                  ne: 'महँगो विकल्प र भिडियो अस्वीकारको जाल',
                },
                evidence: 'Die bieten kleine Lerngruppen mit höchstens vier Schülern für zwölf Euro pro Stunde an.',
                explain: {
                  en: 'Private lessons are too expensive (30 €) and online videos do not let her ask questions. Oskar signs her up for the small study group of at most 4 students (b).',
                  ne: 'एकल ट्युसन ३० युरो महँगो भयो र अनलाइन भिडियोमा प्रश्न सोध्न मिल्दैन। त्यसैले ओस्कारले बढीमा ४ जना हुने सानो ग्रुप ट्युसन रोजे (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Herr Öztürk',
                gender: 'male',
                de: 'Guten Tag! Ich möchte mich für den Abendkurs „Englisch für den Beruf“ anmelden. Kann ich die 85 Euro gleich hier mit meiner Bankkarte zahlen?',
                marks: [
                  ['mit meiner Bankkarte zahlen', 'trap'],
                ],
              },
              {
                speaker: 'VHS-Mitarbeiter',
                gender: 'male',
                de: 'Herzlich willkommen! Leider funktioniert unser Kartenleser heute nicht, der Techniker kommt erst morgen früh. Haben Sie den Betrag vielleicht in bar dabei?',
                marks: [
                  ['funktioniert unser Kartenleser heute nicht', 'clue'],
                  ['in bar dabei', 'trap'],
                ],
              },
              {
                speaker: 'Herr Öztürk',
                gender: 'male',
                de: 'Oh, ich habe leider nur zwanzig Euro im Portemonnaie. Muss ich jetzt erst zur Bank laufen und Geld holen?',
                marks: [
                  ['leider nur zwanzig Euro im Portemonnaie', 'clue'],
                ],
              },
              {
                speaker: 'VHS-Mitarbeiter',
                gender: 'male',
                de: 'Nein, das ist überhaupt kein Problem! Ich drucke Ihnen sofort die Rechnung mit unserer Kontonummer aus, und Sie bezahlen ganz bequem innerhalb von sieben Tagen per Überweisung.',
                marks: [
                  ['innerhalb von sieben Tagen per Überweisung', 'answer'],
                ],
              },
              {
                speaker: 'Herr Öztürk',
                gender: 'male',
                de: 'Das ist ja wunderbar, dann überweise ich das Geld heute Abend direkt vom Computer aus. Vielen Dank!',
                marks: [
                  ['überweise ich das Geld heute Abend direkt vom Computer aus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie bezahlt Herr Öztürk seinen Englischkurs?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit einer Überweisung.' },
                  { key: 'b', label: 'b', text: 'Direkt mit der Bankkarte.' },
                  { key: 'c', label: 'c', text: 'Sofort in bar am Schalter.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlungsart-Wechsel (Defekt & zu wenig Bargeld)',
                  en: 'Payment-method fallback trap',
                  ne: 'भुक्तानी तरिका बदलिएको जाल',
                },
                evidence: 'Das ist ja wunderbar, dann überweise ich das Geld heute Abend direkt vom Computer aus.',
                explain: {
                  en: 'The card machine is broken and he only carries 20 euros in cash. He takes the invoice and pays by bank transfer ("Überweisung") that evening (a).',
                  ne: 'कार्ड मेसिन बिग्रिएको छ र उनीसँग नगद २० युरो मात्र छ। त्यसैले आज बेलुका कम्प्युटरबाट बैंक ट्रान्सफर ("Überweisung") गरेर तिर्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Greta',
                gender: 'female',
                de: 'Lakshmi, wir wollten doch diese Woche noch einmal den Teil „Sprechen“ zusammen üben! Hast du am Mittwoch um 17 Uhr Zeit?',
                marks: [
                  ['am Mittwoch um 17 Uhr Zeit', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Mittwoch wird leider richtig knapp, weil um 18 Uhr 15 mein Deutschkurs an der VHS anfängt. Wie sieht es bei dir am Donnerstagabend aus?',
                marks: [
                  ['Mittwoch wird leider richtig knapp', 'clue'],
                  ['am Donnerstagabend', 'trap'],
                ],
              },
              {
                speaker: 'Greta',
                gender: 'female',
                de: 'Donnerstags habe ich immer von sieben bis neun Chorprobe im Bürgerhaus. Hast du am Freitag schon früh Feierabend?',
                marks: [
                  ['Donnerstags habe ich immer von sieben bis neun Chorprobe', 'clue'],
                  ['am Freitag', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, freitags arbeite ich nur bis halb zwei! Wir könnten uns um 15 Uhr treffen und zwei Stunden lang alle Themenkarten durchspielen.',
                marks: [
                  ['um 15 Uhr treffen', 'answer'],
                ],
              },
              {
                speaker: 'Greta',
                gender: 'female',
                de: 'Perfekt, am Freitag um 15 Uhr bin ich komplett frei! Ich trage es mir sofort in den Kalender ein.',
                marks: [
                  ['am Freitag um 15 Uhr bin ich komplett frei!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wann treffen sich Lakshmi und Greta zum Üben?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Mittwoch um 17 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstagabend.' },
                  { key: 'c', label: 'c', text: 'Am Freitag um 15 Uhr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Termin-Aushandlungs-Falle (3 Tage genannt)',
                  en: 'Schedule-negotiation trap (3 days mentioned)',
                  ne: 'तीनवटा बार बोलेर अन्त्यमा समय मिल्ने जाल',
                },
                evidence: 'Perfekt, am Freitag um 15 Uhr bin ich komplett frei!',
                explain: {
                  en: 'Wednesday clashes with Lakshmi’s VHS class and Thursday evening clashes with Greta’s choir practice. Both are free on Friday at 15:00 (c).',
                  ne: 'बुधबार लक्ष्मीको VHS क्लास छ र बिहीबार बेलुका ग्रेटाको गायन अभ्यास छ। दुवै जना शुक्रबार दिउँसो १५ बजे भेट्ने पक्का गर्छन् (c)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiointerview (2×, Aufgaben 16–20)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Radiointerview mit Katrin Brandt, der Leiterin der Sprachabteilung an der Volkshochschule Göttingen. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Katrin Brandt arbeitet seit sechs Jahren an der Volkshochschule.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Radiointerview',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Guten Nachmittag bei „Welle Göttingen“! Heute sprechen wir über das Sprachenlernen nach Feierabend. Bei mir im Studio ist Katrin Brandt – Sie arbeiten seit sechs Jahren an der Volkshochschule Göttingen und leiten dort die Sprachabteilung. Frau Brandt, viele Berufstätige besuchen Ihre Deutsch-Abendkurse. Treffen sich die Gruppen eigentlich nur einmal pro Woche?',
                marks: [
                  ['seit sechs Jahren an der Volkshochschule Göttingen', 'clue'],
                  ['nur einmal pro Woche?', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Brandt',
                gender: 'female',
                de: 'Hallo und vielen Dank für die Einladung! Das denken tatsächlich viele am Anfang, aber einmal pro Woche reicht beim Sprachenlernen oft nicht für schnelle Fortschritte. Deshalb finden unsere Deutsch-Abendkurse zweimal pro Woche statt, immer montags und mittwochs oder dienstags und donnerstags ab 18 Uhr 15.',
                marks: [
                  ['Das denken tatsächlich viele am Anfang', 'trap'],
                  ['finden unsere Deutsch-Abendkurse zweimal pro Woche statt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Viele Interessierte sind ja unsicher, ob sie besser in A1, A2 oder schon in B1 einsteigen sollen. Wie findet man vor der Anmeldung den passenden Kurs?',
                marks: [
                  ['vor der Anmeldung den passenden Kurs', 'clue'],
                ],
              },
              {
                speaker: 'Katrin Brandt',
                gender: 'female',
                de: 'Niemand muss einfach raten! Jeden Dienstagnachmittag von 14 bis 17 Uhr bieten wir eine kostenlose Einstufungsberatung an. Eine Lehrkraft spricht zehn Minuten locker mit Ihnen, schaut sich ein paar kurze Aufgaben an und empfiehlt dann genau das richtige Niveau – komplett gratis und ohne Pflicht zur Anmeldung.',
                marks: [
                  ['bieten wir eine kostenlose Einstufungsberatung an', 'answer'],
                  ['empfiehlt dann genau das richtige Niveau', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das nimmt sicher vielen die Nervosität. Und wie sieht es mit den Kosten aus? Sind die Lehrbücher in der normalen Kursgebühr schon mit dabei?',
                marks: [
                  ['Sind die Lehrbücher in der normalen Kursgebühr schon mit dabei?', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Brandt',
                gender: 'female',
                de: 'Gute Frage! Alle Kopien und extra Arbeitsblätter von den Lehrkräften sind im Preis natürlich enthalten. Das eigentliche Lehrbuch ist aber nicht im Kurspreis dabei – das kauft jede Teilnehmerin und jeder Teilnehmer selbst in der Buchhandlung, weil viele gern eigene Notizen hineinschreiben.',
                marks: [
                  ['Kopien und extra Arbeitsblätter von den Lehrkräften sind im Preis natürlich enthalten', 'trap'],
                  ['Das eigentliche Lehrbuch ist aber nicht im Kurspreis dabei', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Am Freitagabend gibt es bei Ihnen ja auch das beliebte Sprachcafé. Dürfen da nur die Schülerinnen und Schüler aus Ihren VHS-Kursen kommen?',
                marks: [
                  ['nur die Schülerinnen und Schüler aus Ihren VHS-Kursen', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Brandt',
                gender: 'female',
                de: 'Überhaupt nicht! Unser Sprachcafé am Freitagabend steht wirklich allen offen – auch Menschen, die gar keinen Kurs bei uns gebucht haben. Bei einer Tasse Tee oder Kaffee sitzen Deutsche und Lernende aus vielen Ländern an einem Tisch und plaudern ganz ohne Noten oder Prüfungsdruck.',
                marks: [
                  ['steht wirklich allen offen – auch Menschen, die gar keinen Kurs bei uns gebucht haben', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Noch eine letzte Frage zum Sommer: Wenn in den Schulen sechs Wochen Sommerferien sind, macht dann auch die gesamte Volkshochschule sechs Wochen lang Pause?',
                marks: [
                  ['macht dann auch die gesamte Volkshochschule sechs Wochen lang Pause?', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Brandt',
                gender: 'female',
                de: 'Nein, das wäre schade! Unsere regulären Abendkurse machen in den Schulferien zwar eine kurze Pause, aber die Volkshochschule bleibt geöffnet. Gerade im Juli und August bieten wir sehr beliebte zweiwöchige Sommer-Intensivkurse und Grammatik-Workshops an.',
                marks: [
                  ['regulären Abendkurse machen in den Schulferien zwar eine kurze Pause', 'trap'],
                  ['aber die Volkshochschule bleibt geöffnet', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Die Abendkurse für Deutsch finden nur einmal pro Woche statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Häufigkeits-Falle („einmal“ vs. „zweimal pro Woche“)',
                  en: 'Frequency trap (once vs. twice a week)',
                  ne: 'हप्तामा एक पटक बनाम दुई पटकको जाल',
                },
                evidence: 'Deshalb finden unsere Deutsch-Abendkurse zweimal pro Woche statt, immer montags und mittwochs oder dienstags und donnerstags ab 18 Uhr 15.',
                explain: {
                  en: 'The host guesses once a week, but Katrin clarifies that the German evening courses take place twice a week ("zweimal pro Woche"). So the statement is Falsch.',
                  ne: 'प्रस्तोताले हप्तामा एक पटक होला भनेर सोध्छिन्, तर क्याट्रिनले जर्मन बेलुकाको क्लास हप्तामा दुई पटक ("zweimal pro Woche") चल्छ भन्छिन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Vor der Anmeldung hilft die Volkshochschule kostenlos bei der Wahl des richtigen Kurses.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase („kostenlose Einstufungsberatung“)',
                  en: 'Free placement advice paraphrase',
                  ne: 'निःशुल्क स्तर छनोट सल्लाहको समानार्थी',
                },
                evidence: 'Jeden Dienstagnachmittag von 14 bis 17 Uhr bieten wir eine kostenlose Einstufungsberatung an.',
                explain: {
                  en: 'Every Tuesday afternoon the VHS offers a free placement check ("kostenlose Einstufungsberatung") to recommend the right level before you register. So Richtig.',
                  ne: 'हरेक मङ्गलबार दिउँसो दर्ता गर्नुअघि सही स्तर छान्न निःशुल्क सल्लाह ("kostenlose Einstufungsberatung") दिइन्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Die Lehrbücher sind im Kurspreis schon enthalten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Teiltreffer-Falle (Arbeitsblätter ja, Lehrbuch nein)',
                  en: 'Partial-inclusion trap (worksheets yes, textbook no)',
                  ne: 'आंशिक मिलान जाल (फोटोकपी समावेश, किताब होइन)',
                },
                evidence: 'Das eigentliche Lehrbuch ist aber nicht im Kurspreis dabei – das kauft jede Teilnehmerin und jeder Teilnehmer selbst in der Buchhandlung',
                explain: {
                  en: 'Worksheets and copies are included, but the actual textbook is NOT included in the course fee ("nicht im Kurspreis dabei"); learners buy it themselves. So Falsch.',
                  ne: 'शिक्षकले दिने फोटोकपी र अभ्यास पाना मात्र शुल्कमा पर्छ, मुख्य किताब ("Lehrbuch") पर्दैन—विद्यार्थीले आफैँ किन्नुपर्छ। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Im Sprachcafé am Freitagabend können auch Menschen mitmachen, die keinen VHS-Kurs besuchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zugangs-Bestätigung („steht wirklich allen offen“)',
                  en: 'Open-access confirmation',
                  ne: 'सबैका लागि खुला भएको स्पष्ट पुष्टि',
                },
                evidence: 'Unser Sprachcafé am Freitagabend steht wirklich allen offen – auch Menschen, die gar keinen Kurs bei uns gebucht haben.',
                explain: {
                  en: 'Katrin explicitly confirms that the Friday evening language café is open to everyone, including people who have not booked a VHS course. So Richtig.',
                  ne: 'क्याट्रिनले शुक्रबार साँझको भाषा क्याफे सबैका लागि खुला रहेको र VHS मा कोर्स नलिएका मान्छे पनि आउन सक्ने स्पष्ट भन्छिन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'In den Sommerferien bleibt die ganze Volkshochschule sechs Wochen lang geschlossen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: '„zwar … aber“-Falle (Abendkurse Pause, VHS offen)',
                  en: 'Concession trap (evening classes pause, VHS stays open)',
                  ne: '"zwar … aber" को जाल (बेलुकाको क्लास ब्रेक, VHS खुलै)',
                },
                evidence: 'Unsere regulären Abendkurse machen in den Schulferien zwar eine kurze Pause, aber die Volkshochschule bleibt geöffnet.',
                explain: {
                  en: 'Only the regular evening courses take a break during school holidays; the VHS itself stays open and runs two-week summer intensive courses and grammar workshops. So Falsch.',
                  ne: 'नियमित बेलुकाको क्लासमा मात्र छोटो बिदा हुन्छ, पूरै VHS बन्द हुँदैन—जुलाई र अगस्टमा दुई हप्ते समर कोर्स र ग्रामर वर्कसप चल्छन्। त्यसैले Falsch हो।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 4 Teile · 20 Aufgaben (30 min)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: {
    minutes: 30,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Medientext / Blog (ca. 8 min, Aufgaben 1–5)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Medientext / Blog',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie den Blog-Text und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann arbeitet Lakshmi in der Buchhandlung?',
          options: [
            { key: 'a', label: 'a', text: 'Am Vormittag.' },
            { key: 'b', label: 'b', text: 'Am Nachmittag.' },
            { key: 'c', label: 'c', text: 'Nur am Wochenende.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Deutsch lernen nach Feierabend – meine Erfahrungen im VHS-Abendkurs',
            subhead: 'Lernblog „Klare Worte“ · von Lakshmi Shrestha · 19. November',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 20 Jahre alt, komme aus Kathmandu und wohne seit neun Monaten in Göttingen. Vormittags mache ich ein Praktikum in einer kleinen Buchhandlung im Zentrum. Weil ich morgens arbeite, konnte ich keinen Intensivkurs am Vormittag besuchen. Deshalb habe ich mich vor drei Monaten für den Abendkurs Deutsch A2 an der Volkshochschule angemeldet. Zuerst hatte ich Sorge, abends zu müde zu sein, aber in unserer kleinen Gruppe mit elf Lernenden vergeht die Zeit immer wie im Flug.',
                marks: [
                  ['Vormittags mache ich ein Praktikum in einer kleinen Buchhandlung', 'answer'],
                  ['konnte ich keinen Intensivkurs am Vormittag besuchen', 'clue'],
                  ['Abendkurs Deutsch A2 an der Volkshochschule', 'clue'],
                ],
              },
              {
                de: 'Unser Unterricht findet jeden Montag und Mittwoch von 18:15 bis 20:30 Uhr im Kurshaus nahe dem Bahnhof statt. In den ersten zwei Wochen hatte ich vor allem beim Hörverstehen Probleme: Wenn die Sprecher auf der CD schnell redeten, verstand ich oft nur die Hälfte. Lange Texte im Lehrbuch zu lesen fiel mir dagegen schon viel leichter, und auch kurze E-Mails konnte ich gut schreiben. Seit ich morgens im Bus jeden Tag zehn Minuten einen langsamen deutschen Podcast höre, verstehe ich im Unterricht deutlich mehr.',
                marks: [
                  ['vor allem beim Hörverstehen Probleme: Wenn die Sprecher auf der CD schnell redeten, verstand ich oft nur die Hälfte.', 'answer'],
                  ['Lange Texte im Lehrbuch zu lesen fiel mir dagegen schon viel leichter', 'trap'],
                  ['auch kurze E-Mails konnte ich gut schreiben', 'trap'],
                ],
              },
              {
                de: 'Mein Lieblingsteil am Abendkurs ist die fünfzehnminütige Pause um 19:15 Uhr. Bei uns gilt eine lustige Regel: In der Pause spricht niemand Englisch! Stattdessen unterhalten sich unsere Teilnehmer aus Nepal, Polen, Syrien und Brasilien am Teetisch auf einfachem Deutsch über Rezepte, Arbeit und Pläne fürs Wochenende. Genau dort am Teetisch habe ich übrigens auch meine Lernpartnerin Hannah kennengelernt. Sie besucht im Nachbarraum einen Spanischkurs, und seit Oktober treffen wir uns einmal pro Woche zum Üben.',
                marks: [
                  ['In der Pause spricht niemand Englisch!', 'clue'],
                  ['Genau dort am Teetisch habe ich übrigens auch meine Lernpartnerin Hannah kennengelernt.', 'answer'],
                  ['Sie besucht im Nachbarraum einen Spanischkurs', 'trap'],
                ],
              },
              {
                de: 'Besonders toll finde ich die Hausaufgaben bei unserer Lehrerin Frau Brandt. Sie gibt uns nie fünf Seiten trockene Grammatiktabellen auf, sondern wir schreiben eine kurze echte Nachricht oder schicken ihr eine Sprachnachricht über unseren Tag. Letzten Mittwoch haben wir im Kurs einen kompletten Probetest mit echter Uhr geschrieben. Ich war richtig froh, weil ich beim Lesen am Ende noch zehn Minuten Zeit übrig hatte. Nur beim zweiten Hörtext habe ich eine Antwort verpasst, weil ich die Auswahlmöglichkeiten zu spät gelesen habe.',
                marks: [
                  ['nie fünf Seiten trockene Grammatiktabellen', 'trap'],
                  ['weil ich beim Lesen am Ende noch zehn Minuten Zeit übrig hatte.', 'answer'],
                  ['beim zweiten Hörtext habe ich eine Antwort verpasst', 'trap'],
                ],
              },
              {
                de: 'Im Februar möchte ich endlich die Prüfung für das Goethe-Zertifikat A2 bestehen. Wenn alles klappt, will ich direkt im März mit dem B1-Abendkurs an der Volkshochschule weitermachen – eine lange Pause möchte ich lieber nicht einlegen, sonst vergesse ich wieder zu viele Wörter. Mein wichtigster Tipp für neue Lernende: Wartet nicht, bis euer Deutsch perfekt ist! Fehler sind im Abendkurs völlig normal, und genau durch das Sprechen wird man jede Woche sicherer.',
                marks: [
                  ['will ich direkt im März mit dem B1-Abendkurs an der Volkshochschule weitermachen', 'answer'],
                  ['eine lange Pause möchte ich lieber nicht einlegen', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum besucht Lakshmi einen Abendkurs und keinen Intensivkurs am Vormittag?',
            options: [
              { key: 'a', label: 'a', text: 'Weil der Abendkurs viel günstiger ist.' },
              { key: 'b', label: 'b', text: 'Weil sie vormittags ein Praktikum macht.' },
              { key: 'c', label: 'c', text: 'Weil alle Vormittagskurse schon voll waren.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Direkte Ursachen-Prüfung („Weil ich morgens arbeite“)',
              en: 'Direct cause check (morning internship)',
              ne: 'स्पष्ट कारण चिन्ने जाँच (बिहानको इन्टर्नसिप)',
            },
            evidence: 'Vormittags mache ich ein Praktikum in einer kleinen Buchhandlung im Zentrum. Weil ich morgens arbeite, konnte ich keinen Intensivkurs am Vormittag besuchen.',
            explain: {
              en: 'Lakshmi works in the morning as an intern at a small bookshop ("Vormittags mache ich ein Praktikum"), so she could not join a morning intensive class (b).',
              ne: 'लक्ष्मी बिहान सानो किताब पसलमा इन्टर्नसिप ("Praktikum") गर्छिन्, त्यसैले बिहानको इन्टेन्सिभ कोर्स जान पाइनन् र बेलुकाको क्लास रोजिन् (b)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Was fand Lakshmi in den ersten zwei Wochen am schwierigsten?',
            options: [
              { key: 'a', label: 'a', text: 'Kurze E-Mails auf Deutsch zu schreiben.' },
              { key: 'b', label: 'b', text: 'Lange Texte im Lehrbuch zu lesen.' },
              { key: 'c', label: 'c', text: 'Schnelle Gespräche gut zu verstehen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kontrast-Falle („dagegen viel leichter“)',
              en: 'Contrast-word trap ("much easier" vs. main difficulty)',
              ne: 'तुलना शब्दको जाल (पढ्न र लेख्न सजिलो, सुन्न गाह्रो)',
            },
            evidence: 'In den ersten zwei Wochen hatte ich vor allem beim Hörverstehen Probleme: Wenn die Sprecher auf der CD schnell redeten, verstand ich oft nur die Hälfte.',
            explain: {
              en: 'Reading textbook passages and writing short emails were already easier for her. Her biggest struggle was listening comprehension when speakers talked fast (c).',
              ne: 'किताब पढ्न र छोटो इमेल लेख्न उनलाई सजिलै लाग्यो। सुरुका दुई हप्तामा छिटो बोलेको सुनेर बुझ्न ("Hörverstehen") सबैभन्दा गाह्रो भयो (c)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Wie hat Lakshmi ihre Lernpartnerin Hannah kennengelernt?',
            options: [
              { key: 'a', label: 'a', text: 'In der Pause am Teetisch der Volkshochschule.' },
              { key: 'b', label: 'b', text: 'Im selben Deutschkurs A2.' },
              { key: 'c', label: 'c', text: 'Bei der Arbeit in der Buchhandlung.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Nachbarraum-Falle (Spanischkurs ≠ Deutschkurs)',
              en: 'Room-next-door trap (Spanish class, not German class)',
              ne: 'छेउको कोठाको जाल (स्पेनिस क्लास, एउटै जर्मन क्लास होइन)',
            },
            evidence: 'Genau dort am Teetisch habe ich übrigens auch meine Lernpartnerin Hannah kennengelernt. Sie besucht im Nachbarraum einen Spanischkurs',
            explain: {
              en: 'Hannah takes a Spanish course in the room next door (not the A2 German class). Lakshmi met her at the VHS tea table during the break (a).',
              ne: 'हान्ना एउटै जर्मन क्लासमा होइन, छेउको कोठामा स्पेनिस क्लास लिन्छिन्। लक्ष्मीले उनलाई ब्रेकको समयमा VHS को चिया टेबलमा चिनेकी हुन् (a)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was hat Lakshmi bei dem Probetest am letzten Mittwoch gemerkt?',
            options: [
              { key: 'a', label: 'a', text: 'Die Grammatiktabellen waren viel zu lang.' },
              { key: 'b', label: 'b', text: 'Sie hatte beim Lesen genug Zeit.' },
              { key: 'c', label: 'c', text: 'Sie konnte alle Hörtexte gar nicht verstehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zahlen-Paraphrase („noch zehn Minuten Zeit übrig“)',
              en: 'Time-left paraphrase ("10 minutes to spare")',
              ne: 'समय बाँकी रहेको समानार्थी मिलान',
            },
            evidence: 'Ich war richtig froh, weil ich beim Lesen am Ende noch zehn Minuten Zeit übrig hatte.',
            explain: {
              en: 'Having 10 minutes left at the end of reading means she had plenty of time for the reading section (b). In listening she only missed one single answer.',
              ne: 'पढाइ खण्डको अन्त्यमा अझै १० मिनेट समय बाँकी रह्यो, त्यसैले पढ्न मज्जाले समय पुग्यो (b)। सुनाइमा त एउटा मात्र उत्तर छुटेको थियो।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was plant Lakshmi nach ihrer A2-Prüfung im Februar?',
            options: [
              { key: 'a', label: 'a', text: 'Sie möchte eine lange Pause vom Deutschlernen machen.' },
              { key: 'b', label: 'b', text: 'Sie will ab März einen Spanischkurs besuchen.' },
              { key: 'c', label: 'c', text: 'Sie möchte ab März den B1-Kurs an der VHS machen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinungs-Falle („Pause lieber nicht einlegen“)',
              en: 'Negation trap ("would rather not take a break")',
              ne: 'नकार शब्दको जाल (लामो ब्रेक नलिई B1 गर्ने)',
            },
            evidence: 'Wenn alles klappt, will ich direkt im März mit dem B1-Abendkurs an der Volkshochschule weitermachen',
            explain: {
              en: 'She specifically does NOT want a long break ("lieber nicht") and plans to move straight into the VHS B1 evening course in March (c).',
              ne: 'उनले लामो ब्रेक नलिई सिधै मार्च महिनादेखि VHS को B1 बेलुकाको कोर्स सुरु गर्ने योजना बनाएकी छिन् (c)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Informationstafel (ca. 7 min, Aufgaben 6–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Informationstafel',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die Informationstafel der Stadtbibliothek „Lesehaus“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie möchten am Montag ein Buch ausleihen. Was stimmt?',
          options: [
            { key: 'a', label: 'a', text: 'Die Bibliothek öffnet um 10 Uhr.' },
            { key: 'b', label: 'b', text: 'Die Bibliothek ist montags geschlossen.' },
            { key: 'c', label: 'c', text: 'Nur der Lesesaal ist geöffnet.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Stadtbibliothek „Lesehaus“ · Wegweiser & Service',
            subhead: 'Öffnungszeiten: Di–Fr 10:00–19:00 Uhr · Sa 10:00–15:00 Uhr · Sonntag und Montag geschlossen',
            paragraphs: [
              {
                de: 'Erdgeschoss (EG): Information, Anmeldung & neuer Bibliotheksausweis (Jahresgebühr 15 Euro; für Schüler, Auszubildende und Studierende unter 25 Jahren kostenlos – bitte gültigen Ausweis mitbringen!), Ausleih- und Rückgabeautomaten, Tageszeitungen, Zeitschriften sowie Garderobe mit Schließfächern (1 Euro Pfand – Taschen und Jacken müssen eingeschlossen werden).',
                marks: [
                  ['Jahresgebühr 15 Euro', 'trap'],
                  ['für Schüler, Auszubildende und Studierende unter 25 Jahren kostenlos', 'answer'],
                  ['1 Euro Pfand', 'trap'],
                ],
              },
              {
                de: '1. Stock: Kinder- und Jugendbibliothek, Bilderbücher, Comics, Hörbücher und Brettspiele zum Ausleihen (Ausleihfrist für Spiele: 2 Wochen; für normale Bücher: 4 Wochen). Gemütliche Familien-Leseecke mit Sitzsäcken.',
                marks: [
                  ['Brettspiele zum Ausleihen', 'clue'],
                  ['für normale Bücher: 4 Wochen', 'trap'],
                ],
              },
              {
                de: '2. Stock: Sprachlern-Abteilung „Welt & Wort“: Lehrbücher für Deutsch als Fremdsprache (A1 bis C1), Übungsbücher für Goethe-Prüfungen, Wörterbücher und Filme mit Untertiteln. Achtung: Prüfungs-Übungsbücher können nur 2 Wochen ausgeliehen und nicht verlängert werden!',
                marks: [
                  ['Übungsbücher für Goethe-Prüfungen', 'clue'],
                  ['Prüfungs-Übungsbücher können nur 2 Wochen ausgeliehen und nicht verlängert werden!', 'answer'],
                ],
              },
              {
                de: '3. Stock: Ruhiger Lern- und Arbeitssaal (60 Arbeitsplätze mit Stromanschluss und kostenlosem WLAN). Zwei kleine Gruppenräume für 3 bis 6 Personen – kostenlose Reservierung mindestens einen Tag vorher an der Information im Erdgeschoss oder online nötig! Im 3. Stock gilt absolute Ruhe; Essen ist verboten, Wasser in verschließbaren Flaschen ist erlaubt.',
                marks: [
                  ['Zwei kleine Gruppenräume für 3 bis 6 Personen – kostenlose Reservierung mindestens einen Tag vorher', 'answer'],
                  ['Wasser in verschließbaren Flaschen ist erlaubt.', 'trap'],
                ],
              },
              {
                de: '4. Stock: Digital-Werkstatt & Kopierbereich: 12 Computer mit Internet, Drucker und Scanner (Druck/Kopie: Schwarz-Weiß 0,10 Euro, Farbe 0,40 Euro; Bezahlung nur mit Kopierkarte, kein Bargeld!). Jeden Donnerstag von 16:00 bis 18:00 Uhr kostenlose Computer-Hilfe ohne Anmeldung.',
                marks: [
                  ['Bezahlung nur mit Kopierkarte, kein Bargeld!', 'answer'],
                  ['Jeden Donnerstag von 16:00 bis 18:00 Uhr kostenlose Computer-Hilfe', 'trap'],
                ],
              },
              {
                de: 'Rückgabebox & Gebühren: Außen neben dem Haupteingang steht eine 24-Stunden-Rückgabebox für Bücher und CDs (Achtung: Brettspiele bitte nicht einwerfen, sondern nur direkt während der Öffnungszeiten im Erdgeschoss abgeben!). Bei verspäteter Rückgabe beträgt die Gebühr 0,50 Euro pro Medium und Woche.',
                marks: [
                  ['24-Stunden-Rückgabebox für Bücher und CDs', 'trap'],
                  ['Brettspiele bitte nicht einwerfen, sondern nur direkt während der Öffnungszeiten im Erdgeschoss abgeben!', 'answer'],
                  ['Gebühr 0,50 Euro pro Medium und Woche.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie sind 20 Jahre alt, studieren und möchten einen Bibliotheksausweis machen. Was müssen Sie bezahlen?',
            options: [
              { key: 'a', label: 'a', text: '15 Euro pro Jahr.' },
              { key: 'b', label: 'b', text: '1 Euro Pfand für den Ausweis.' },
              { key: 'c', label: 'c', text: 'Nichts, der Ausweis ist kostenlos.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Tarif-Ausnahme-Falle (15 € vs. Studierende unter 25)',
              en: 'Fee-exemption trap (free for students under 25)',
              ne: 'शुल्क छुटको जाल (२५ वर्षमुनिका विद्यार्थीलाई निःशुल्क)',
            },
            evidence: 'für Schüler, Auszubildende und Studierende unter 25 Jahren kostenlos – bitte gültigen Ausweis mitbringen!',
            explain: {
              en: 'The 15-euro fee is for regular adults and the 1-euro deposit is only for lockers. Students under 25 get the library card free (c).',
              ne: '१५ युरो सामान्य शुल्क हो र १ युरो लकरको धरौटी मात्र हो। २५ वर्षमुनिका विद्यार्थीका लागि लाइब्रेरी कार्ड निःशुल्क छ (c)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie haben ein Übungsbuch für die A2-Prüfung ausgeliehen und möchten es nach zwei Wochen verlängern. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Prüfungs-Übungsbücher kann man nicht verlängern.' },
              { key: 'b', label: 'b', text: 'Alle Bücher darf man vier Wochen behalten und verlängern.' },
              { key: 'c', label: 'c', text: 'Die Verlängerung kostet 0,50 Euro extra.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sonderregel-Falle (Normale Bücher vs. Prüfungsbücher)',
              en: 'Special-rule trap (normal books vs. exam prep books)',
              ne: 'विशेष नियमको जाल (सामान्य किताब बनाम परीक्षा अभ्यास किताब)',
            },
            evidence: 'Achtung: Prüfungs-Übungsbücher können nur 2 Wochen ausgeliehen und nicht verlängert werden!',
            explain: {
              en: 'Regular books have a 4-week loan period, and 0.50 € is a late fine. Exam practice books on the 2nd floor are loaned for 2 weeks only and cannot be renewed (a).',
              ne: 'सामान्य किताब ४ हप्ता राख्न मिल्छ र ०.५० युरो ढिलो फिर्ता गर्दाको जरिवाना हो। परीक्षा अभ्यास किताब २ हप्ता मात्र पाइन्छ र म्याद थप्न मिल्दैन (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie möchten mit drei Freunden aus dem Deutschkurs einen Gruppenraum im 3. Stock nutzen. Worauf müssen Sie achten?',
            options: [
              { key: 'a', label: 'a', text: 'Gruppenräume sind erst ab sechs Personen erlaubt.' },
              { key: 'b', label: 'b', text: 'Sie müssen den Raum mindestens einen Tag vorher reservieren.' },
              { key: 'c', label: 'c', text: 'Sie dürfen im 3. Stock gar nichts trinken.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zahlen- & Verbots-Prüfung („3 bis 6“ + Wasser erlaubt)',
              en: 'Group-size & drink-rule check',
              ne: 'संख्या सीमा र पानी पिउने नियमको जाल',
            },
            evidence: 'Zwei kleine Gruppenräume für 3 bis 6 Personen – kostenlose Reservierung mindestens einen Tag vorher an der Information im Erdgeschoss oder online nötig!',
            explain: {
              en: 'You plus three friends is 4 people (inside 3–6), and water in closed bottles IS allowed. You must book the room at least one day ahead (b).',
              ne: 'तपाईं र तीन साथी जम्मा ४ जना हुनुहुन्छ (३ देखि ६ भित्र), अनि बिर्को भएको बोतलमा पानी पिउन मिल्छ। कोठा कम्तीमा एक दिनअगाडि बुक गर्नुपर्छ (b)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie wollen im 4. Stock fünf Arbeitsblätter ausdrucken. Wie können Sie bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Direkt mit Münzen am Drucker.' },
              { key: 'b', label: 'b', text: 'Das Drucken ist am Donnerstag kostenlos.' },
              { key: 'c', label: 'c', text: 'Nur mit einer Kopierkarte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zahlungs- & Gratis-Verwechslung (Computer-Hilfe ≠ Drucken)',
              en: 'Free-service mix-up (PC help is free, not printing)',
              ne: 'निःशुल्क सेवा झुक्किने जाल (कम्प्युटर सहायता निःशुल्क, प्रिन्ट होइन)',
            },
            evidence: 'Druck/Kopie: Schwarz-Weiß 0,10 Euro, Farbe 0,40 Euro; Bezahlung nur mit Kopierkarte, kein Bargeld!',
            explain: {
              en: 'Thursday’s free offer is computer help, not printing, and cash is not accepted ("kein Bargeld!"). You can only pay with a copy card (c).',
              ne: 'बिहीबार निःशुल्क पाइने कम्प्युटर सहायता मात्र हो, प्रिन्ट होइन; अनि नगद चल्दैन ("kein Bargeld!")। फोटोकपी कार्डबाट मात्र तिर्न मिल्छ (c)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Es ist Sonntagabend und Sie möchten ein geliehenes Brettspiel zurückgeben. Was sollen Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sie geben das Spiel erst ab Dienstag im Erdgeschoss ab.' },
              { key: 'b', label: 'b', text: 'Sie werfen das Spiel in die 24-Stunden-Rückgabebox.' },
              { key: 'c', label: 'c', text: 'Sie geben das Spiel am Montagmorgen an der Information ab.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Doppel-Regel-Falle (Box-Ausnahme + Montag zu)',
              en: 'Two-rule trap (no games in dropbox + closed Mondays)',
              ne: 'दोहोरो नियमको जाल (बक्समा हाल्न नमिल्ने + सोमबार बन्द)',
            },
            evidence: 'Achtung: Brettspiele bitte nicht einwerfen, sondern nur direkt während der Öffnungszeiten im Erdgeschoss abgeben!',
            explain: {
              en: 'Combine two facts: board games must NOT go into the 24-hour dropbox (must be handed in during opening hours on the ground floor), AND the header says the library is closed Sunday and Monday — so Tuesday is the earliest day (a).',
              ne: 'दुई नियम जोड्नुहोस्: बोर्ड गेम २४ घण्टे बक्समा हाल्न मनाही छ (खुलेको बेला भुइँतलामै बुझाउनुपर्छ), अनि आइतबार र सोमबार लाइब्रेरी बन्द हुन्छ। त्यसैले मङ्गलबारदेखि मात्र बुझाउन मिल्छ (a)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · E-Mail (ca. 8 min, Aufgaben 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'E-Mail',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie die E-Mail von Hannah und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'An welchem Tag wollen Hannah und Lakshmi zusammen lernen?',
          options: [
            { key: 'a', label: 'a', text: 'Am Freitag.' },
            { key: 'b', label: 'b', text: 'Am Samstag.' },
            { key: 'c', label: 'c', text: 'Am Sonntag.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Unser Lerntreffen am Samstag & neue Lernkarten!',
            subhead: 'Von: hannah.krueger@postfach-goettingen.de · An: lakshmi.shrestha@lernmail.de',
            paragraphs: [
              {
                de: 'Liebe Lakshmi, ich freue mich schon sehr auf unser nächstes Lerntreffen am Samstag! Eigentlich wollten wir ja um 10:00 Uhr in der Stadtbibliothek anfangen. Leider muss ich am Samstagmorgen bis halb elf meinen kleinen Bruder zum Fußballtraining fahren, weil meine Eltern übers Wochenende verreist sind. Können wir uns deshalb erst um 11:00 Uhr treffen? Wenn wir bis 13:30 Uhr lernen, schaffen wir trotzdem alle Themen für die A2-Prüfung.',
                marks: [
                  ['um 10:00 Uhr', 'trap'],
                  ['muss ich am Samstagmorgen bis halb elf meinen kleinen Bruder zum Fußballtraining fahren', 'answer'],
                  ['erst um 11:00 Uhr treffen?', 'clue'],
                ],
              },
              {
                de: 'Noch eine kleine Planänderung zum Ort: Im 3. Stock der Bibliothek waren gestern schon alle Gruppenräume für Samstag ausgebucht, und im großen Lesesaal dürfen wir ja nicht laut sprechen. Ich habe stattdessen im Café „Lesezeichen“ direkt gegenüber der Bibliothek einen ruhigen Tisch hinten am Fenster für uns reserviert. Dort können wir in Ruhe das Sprechen üben und dabei einen heißen Tee trinken.',
                marks: [
                  ['waren gestern schon alle Gruppenräume für Samstag ausgebucht, und im großen Lesesaal dürfen wir ja nicht laut sprechen.', 'answer'],
                  ['im Café „Lesezeichen“ direkt gegenüber der Bibliothek', 'clue'],
                ],
              },
              {
                de: 'Für den Teil „Sprechen“ habe ich gestern Abend zwanzig neue Themenkarten geschrieben – vor allem zu Terminen, Schule und Freizeit. Mein altes Grammatikbuch bringe ich auch mit, falls wir noch Fragen zu „weil“ und „dass“ haben. Kannst du bitte deinen Laptop und die Kopien vom letzten Probetest mitbringen? Ich habe meine Testblätter nämlich gestern im Spanischkurs vergessen und bekomme sie erst am Montag zurück.',
                marks: [
                  ['zwanzig neue Themenkarten geschrieben', 'answer'],
                  ['Mein altes Grammatikbuch bringe ich auch mit', 'answer'],
                  ['deinen Laptop und die Kopien vom letzten Probetest mitbringen', 'trap'],
                  ['Ich habe meine Testblätter nämlich gestern im Spanischkurs vergessen', 'answer'],
                ],
              },
              {
                de: 'Nach dem Lernen habe ich ab 14:00 Uhr noch Zeit. Wenn du Lust hast, können wir zusammen in der neuen Suppenbar am Alten Markt zu Mittag essen – dort gibt es auch tolle vegetarische Linsensuppe! Gib mir bitte bis Freitagabend kurz per SMS Bescheid, ob 11:00 Uhr im Café für dich passt. Ich freue mich schon auf dich! Liebe Grüße, deine Hannah',
                marks: [
                  ['in der neuen Suppenbar am Alten Markt zu Mittag essen', 'trap'],
                  ['Gib mir bitte bis Freitagabend kurz per SMS Bescheid', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum möchte Hannah das Treffen am Samstag auf 11 Uhr verschieben?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie selbst am Morgen Fußball spielt.' },
              { key: 'b', label: 'b', text: 'Weil sie ihren kleinen Bruder zum Training bringen muss.' },
              { key: 'c', label: 'c', text: 'Weil die Stadtbibliothek erst um 11 Uhr öffnet.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Personen-Vertauschung (Hannah vs. ihr Bruder)',
              en: 'Person-swap trap (Hannah vs. little brother)',
              ne: 'व्यक्ति साटिने जाल (हान्ना होइन, उनको सानो भाइ)',
            },
            evidence: 'Leider muss ich am Samstagmorgen bis halb elf meinen kleinen Bruder zum Fußballtraining fahren, weil meine Eltern übers Wochenende verreist sind.',
            explain: {
              en: 'Hannah is not playing football herself — she has to drive her little brother to football practice until 10:30 because her parents are away (b).',
              ne: 'हान्ना आफैँ फुटबल खेल्ने होइन, आमाबाबु बाहिर गएकाले उनले आफ्नो सानो भाइलाई फुटबल अभ्यासमा पुर्‍याउनुपर्छ (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Warum lernen Hannah und Lakshmi am Samstag nicht in der Stadtbibliothek?',
            options: [
              { key: 'a', label: 'a', text: 'Weil alle Gruppenräume besetzt sind und man im Lesesaal leise sein muss.' },
              { key: 'b', label: 'b', text: 'Weil die Bibliothek am Samstag geschlossen hat.' },
              { key: 'c', label: 'c', text: 'Weil sie im Café „Lesezeichen“ kostenloses Mittagessen bekommen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Doppel-Grund-Abgleich (ausgebucht + nicht laut sprechen)',
              en: 'Two-part reason check (booked rooms + quiet hall)',
              ne: 'दुवै कारण मिल्ने जाँच (कोठा भरिएको + चुप लाग्नुपर्ने)',
            },
            evidence: 'Im 3. Stock der Bibliothek waren gestern schon alle Gruppenräume für Samstag ausgebucht, und im großen Lesesaal dürfen wir ja nicht laut sprechen.',
            explain: {
              en: 'Every group room was already booked for Saturday, and speaking out loud is not allowed in the main reading room — so they reserved a quiet table in the café across the street (a).',
              ne: 'तेस्रो तलाका सबै ग्रुप कोठा शनिबारका लागि बुक भइसके र मुख्य हलमा ठुलो आवाजले बोल्न पाइँदैन। त्यसैले पारिपट्टिको क्याफेमा बस्ने भए (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Warum bittet Hannah Lakshmi, die Kopien vom Probetest mitzubringen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Lakshmi die neuen Themenkarten geschrieben hat.' },
              { key: 'b', label: 'b', text: 'Weil der Kopierer in der Bibliothek kaputt ist.' },
              { key: 'c', label: 'c', text: 'Weil Hannah ihre eigenen Blätter im Spanischkurs vergessen hat.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Begründungs-Signalwort („nämlich“)',
              en: 'Reason marker check ("nämlich")',
              ne: 'कारण जनाउने शब्द ("nämlich") को जाँच',
            },
            evidence: 'Ich habe meine Testblätter nämlich gestern im Spanischkurs vergessen und bekomme sie erst am Montag zurück.',
            explain: {
              en: 'Hannah left her own practice-test sheets in her Spanish class yesterday and will not get them back until Monday (c).',
              ne: 'हान्नाले आफ्ना नमुना परीक्षाका पाना हिजो स्पेनिस क्लासमा बिर्सिन् र सोमबार मात्र फिर्ता पाउँछिन् (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was bringt Hannah selbst zum Treffen mit?',
            options: [
              { key: 'a', label: 'a', text: 'Ihren Laptop und die Kopien vom Probetest.' },
              { key: 'b', label: 'b', text: 'Neue Themenkarten fürs Sprechen und ein Grammatikbuch.' },
              { key: 'c', label: 'c', text: 'Selbst gekochte Linsensuppe für die Mittagspause.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wer-bringt-was-Falle (Hannah vs. Lakshmi)',
              en: 'Who-brings-what swap trap',
              ne: 'कसले के ल्याउने भन्ने साटिने जाल',
            },
            evidence: 'Für den Teil „Sprechen“ habe ich gestern Abend zwanzig neue Themenkarten geschrieben – vor allem zu Terminen, Schule und Freizeit. Mein altes Grammatikbuch bringe ich auch mit',
            explain: {
              en: 'Lakshmi is asked to bring her laptop and test copies, and lentil soup is at the soup bar. Hannah brings 20 new speaking topic cards and her old grammar book (b).',
              ne: 'ल्यापटप र टेस्ट कपी लक्ष्मीले ल्याउनुपर्ने हो, र दालको सुप पसलमा खाने हो। हान्ना आफैँले २० वटा नयाँ स्पिकिङ कार्ड र पुरानो ग्रामर किताब ल्याउँछिन् (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wie soll Lakshmi auf die E-Mail antworten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie soll bis Freitagabend eine kurze SMS schreiben.' },
              { key: 'b', label: 'b', text: 'Sie soll Hannah erst am Samstagmorgen anrufen.' },
              { key: 'c', label: 'c', text: 'Sie soll direkt beim Café „Lesezeichen“ anrufen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kontaktweg- & Frist-Prüfung (SMS bis Freitagabend)',
              en: 'Channel & deadline check (SMS by Friday evening)',
              ne: 'सम्पर्क तरिका र समय सीमा जाँच (शुक्रबार साँझसम्म SMS)',
            },
            evidence: 'Gib mir bitte bis Freitagabend kurz per SMS Bescheid, ob 11:00 Uhr im Café für dich passt.',
            explain: {
              en: 'Hannah clearly asks Lakshmi to let her know by Friday evening with a quick text message ("kurz per SMS") whether 11:00 at the café works (a).',
              ne: 'हान्नाले शुक्रबार बेलुकासम्म छोटो SMS पठाएर ११ बजे क्याफेमा मिल्छ कि मिल्दैन जानकारी दिन भनेकी छिन् (a)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Anzeigen zuordnen (ca. 7 min, Aufgaben 16–20)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Anzeigen zuordnen',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die sechs Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Yusuf hat ab Mai vier Wochen Urlaub und möchte jeden Vormittag in einer kleinen Gruppe schnell Deutsch A2 lernen.',
          options: [
            { key: 'a', label: 'a', text: 'Sprachzentrum „Wortbrücke“ · Intensivkurs' },
            { key: 'b', label: 'b', text: 'Lernstudio „Klartext“ · Nachhilfe' },
            { key: 'c', label: 'c', text: 'Tandem-Treff „Sprachen-Brücke“' },
            { key: 'd', label: 'd', text: 'Online-Prüfungstraining „Goethe Fit A2“' },
            { key: 'e', label: 'e', text: 'Musik- & Kunstschule „Klangfarbe“' },
            { key: 'f', label: 'f', text: 'Büro- & Textverarbeitung · VHS Mitte' },
            { key: '0', label: '0', text: 'Keine Anzeige passt' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Sprachzentrum „Wortbrücke“ · Intensivkurs Deutsch A2 & B1',
                de: 'Montag bis Freitag, 9:00–12:15 Uhr (4 Wochen, kleine Gruppen mit maximal 10 Personen). Ideal für alle, die schnell Fortschritte machen wollen! Kursgebühr: 290 Euro inklusive Lehrbuch. Nächster Start: 5. Mai. Anmeldung persönlich im Büro oder online.',
                marks: [
                  ['Montag bis Freitag, 9:00–12:15 Uhr (4 Wochen, kleine Gruppen mit maximal 10 Personen)', 'clue'],
                  ['Nächster Start: 5. Mai.', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Lernstudio „Klartext“ · Mathe- & Physik-Nachhilfe für Schüler',
                de: 'Hilfe vor Klassenarbeiten für die Klassen 5 bis 10! Einzelunterricht oder 3er-Gruppen nach der Schule (Mo–Fr 14:30–18:30 Uhr). Eine kostenlose Probestunde zum Kennenlernen. Monatspreis ab 68 Euro, keine lange Vertragsbindung.',
                marks: [
                  ['Hilfe vor Klassenarbeiten für die Klassen 5 bis 10!', 'answer'],
                  ['Mo–Fr 14:30–18:30 Uhr', 'answer'],
                  ['Eine kostenlose Probestunde zum Kennenlernen.', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Tandem-Treff „Sprachen-Brücke“ im Bürgerhaus Nord',
                de: 'Du möchtest Deutsch üben und kannst jemandem deine Muttersprache beibringen? Jeden Mittwoch von 18:30 bis 20:30 Uhr treffen sich Menschen aus aller Welt bei Tee und Keksen. Kein Kurs, keine Grammatiktests – einfach frei sprechen! Eintritt komplett kostenlos, ohne Anmeldung.',
                marks: [
                  ['Jeden Mittwoch von 18:30 bis 20:30 Uhr', 'answer'],
                  ['Kein Kurs, keine Grammatiktests – einfach frei sprechen!', 'answer'],
                  ['Eintritt komplett kostenlos', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Online-Prüfungstraining „Goethe Fit A2“ am Wochenende',
                de: 'In vier Wochenenden fit für die A2-Prüfung! Immer samstags und sonntags von 10:00 bis 13:00 Uhr live per Video. Wir üben alle vier Teile (Hören, Lesen, Schreiben, Sprechen) mit echten Modelltests und persönlicher Korrektur. Preis: 95 Euro für das gesamte Paket.',
                marks: [
                  ['Immer samstags und sonntags von 10:00 bis 13:00 Uhr live per Video.', 'answer'],
                  ['Wir üben alle vier Teile (Hören, Lesen, Schreiben, Sprechen)', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Musik- und Kunstschule „Klangfarbe“ · Abendkurse für Erwachsene',
                de: 'Gitarre, Klavier oder Aquarellmalen – nach der Arbeit einfach kreativ werden! Immer dienstags und donnerstags von 19:00 bis 20:30 Uhr für Anfänger ohne Vorkenntnisse. Instrumente können gegen eine kleine Gebühr ausgeliehen werden.',
                marks: [
                  ['Gitarre, Klavier oder Aquarellmalen', 'clue'],
                  ['dienstags und donnerstags von 19:00 bis 20:30 Uhr', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'Büro- & Textverarbeitung für Wiedereinsteiger · VHS-Kurshaus Mitte',
                de: 'Sicher arbeiten mit Briefen, E-Mails und Kalendern am PC! Ideal für alle, die nach einer Pause wieder ins Büro zurückkehren. Dienstags und donnerstags von 9:30 bis 11:30 Uhr. Maximal 8 Teilnehmer, Computer stehen im Kursraum bereit. Gebühr: 48 Euro (inkl. Skript).',
                marks: [
                  ['Sicher arbeiten mit Briefen, E-Mails und Kalendern am PC!', 'answer'],
                  ['nach einer Pause wieder ins Büro zurückkehren', 'answer'],
                  ['Dienstags und donnerstags von 9:30 bis 11:30 Uhr.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Frau Hartmann (52) möchte nach einer längeren Familienpause wieder im Büro arbeiten und sucht am Vormittag einen kleinen PC-Kurs für Briefe und E-Mails.',
            options: [
              { key: 'a', label: 'a', text: 'Sprachzentrum „Wortbrücke“ · Intensivkurs' },
              { key: 'b', label: 'b', text: 'Lernstudio „Klartext“ · Nachhilfe' },
              { key: 'c', label: 'c', text: 'Tandem-Treff „Sprachen-Brücke“' },
              { key: 'd', label: 'd', text: 'Online-Prüfungstraining „Goethe Fit A2“' },
              { key: 'e', label: 'e', text: 'Musik- & Kunstschule „Klangfarbe“' },
              { key: 'f', label: 'f', text: 'Büro- & Textverarbeitung · VHS Mitte' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Zielgruppen- & Inhalts-Passung (Wiedereinstieg + Vormittag)',
              en: 'Return-to-office & morning PC course match',
              ne: 'अफिस फर्किने र बिहानको कम्प्युटर कोर्स मिलान',
            },
            evidence: 'Sicher arbeiten mit Briefen, E-Mails und Kalendern am PC! Ideal für alle, die nach einer Pause wieder ins Büro zurückkehren. Dienstags und donnerstags von 9:30 bis 11:30 Uhr.',
            explain: {
              en: 'Ad (f) fits every detail: aimed at people returning to office work after a break, covers letters and emails on the PC, runs in the morning (9:30–11:30), and has at most 8 learners.',
              ne: 'विज्ञापन (f) सबै कुरामा मिल्छ: ब्रेकपछि अफिस काममा फर्कनेका लागि, चिठी र इमेल सिकाउने, बिहान ९:३०–११:३० चल्ने र सानो समूह (बढीमा ८ जना) भएको।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'David arbeitet von Montag bis Freitag bis 18 Uhr. Er will sich von zu Hause aus am Wochenende gezielt auf alle vier Teile der A2-Prüfung vorbereiten.',
            options: [
              { key: 'a', label: 'a', text: 'Sprachzentrum „Wortbrücke“ · Intensivkurs' },
              { key: 'b', label: 'b', text: 'Lernstudio „Klartext“ · Nachhilfe' },
              { key: 'c', label: 'c', text: 'Tandem-Treff „Sprachen-Brücke“' },
              { key: 'd', label: 'd', text: 'Online-Prüfungstraining „Goethe Fit A2“' },
              { key: 'e', label: 'e', text: 'Musik- & Kunstschule „Klangfarbe“' },
              { key: 'f', label: 'f', text: 'Büro- & Textverarbeitung · VHS Mitte' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Format- & Zeit-Passung (Online + Wochenende + A2)',
              en: 'Online weekend A2 exam-prep match',
              ne: 'शनिबार–आइतबार अनलाइन A2 परीक्षा तयारी मिलान',
            },
            evidence: 'Immer samstags und sonntags von 10:00 bis 13:00 Uhr live per Video. Wir üben alle vier Teile (Hören, Lesen, Schreiben, Sprechen)',
            explain: {
              en: 'Ad (a) is weekday mornings only, while ad (d) runs live online on Saturdays and Sundays and trains all four A2 exam skills from home.',
              ne: 'विज्ञापन (a) कामका दिन बिहान मात्र चल्छ, तर विज्ञापन (d) शनिबार–आइतबार घरैबाट लाइभ भिडियोमा A2 का चारै खण्ड अभ्यास गराउँछ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Paulinas Sohn (13, 7. Klasse) hat Probleme in Mathematik und braucht nachmittags Hilfe vor der nächsten Klassenarbeit. Paulina möchte den Unterricht erst einmal gratis testen.',
            options: [
              { key: 'a', label: 'a', text: 'Sprachzentrum „Wortbrücke“ · Intensivkurs' },
              { key: 'b', label: 'b', text: 'Lernstudio „Klartext“ · Nachhilfe' },
              { key: 'c', label: 'c', text: 'Tandem-Treff „Sprachen-Brücke“' },
              { key: 'd', label: 'd', text: 'Online-Prüfungstraining „Goethe Fit A2“' },
              { key: 'e', label: 'e', text: 'Musik- & Kunstschule „Klangfarbe“' },
              { key: 'f', label: 'f', text: 'Büro- & Textverarbeitung · VHS Mitte' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Fach-, Klassenstufen- & Probestunden-Passung',
              en: 'Math tutoring, grade 7 & free trial match',
              ne: 'गणित ट्युसन, कक्षा ७ र निःशुल्क ट्रायल मिलान',
            },
            evidence: 'Hilfe vor Klassenarbeiten für die Klassen 5 bis 10! Einzelunterricht oder 3er-Gruppen nach der Schule (Mo–Fr 14:30–18:30 Uhr). Eine kostenlose Probestunde zum Kennenlernen.',
            explain: {
              en: 'Ad (b) offers math tutoring for grades 5–10 in the afternoon (14:30–18:30), helps prepare for class tests, and includes one free trial lesson ("kostenlose Probestunde").',
              ne: 'विज्ञापन (b) मा कक्षा ५ देखि १० का लागि दिउँसो गणित ट्युसन, क्लास टेस्टको तयारी र एउटा निःशुल्क ट्रायल क्लास ("kostenlose Probestunde") छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Janek (24) arbeitet tagsüber bis 17 Uhr und sucht einen Abendkurs für das Tabellenprogramm Excel, um Zahlen für seinen Bürojob schneller zu berechnen.',
            options: [
              { key: 'a', label: 'a', text: 'Sprachzentrum „Wortbrücke“ · Intensivkurs' },
              { key: 'b', label: 'b', text: 'Lernstudio „Klartext“ · Nachhilfe' },
              { key: 'c', label: 'c', text: 'Tandem-Treff „Sprachen-Brücke“' },
              { key: 'd', label: 'd', text: 'Online-Prüfungstraining „Goethe Fit A2“' },
              { key: 'e', label: 'e', text: 'Musik- & Kunstschule „Klangfarbe“' },
              { key: 'f', label: 'f', text: 'Büro- & Textverarbeitung · VHS Mitte' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Treffer-Falle (PC-Kurs nur vormittags & ohne Excel)',
              en: 'No-match trap (PC course is mornings only, no Excel)',
              ne: 'कुनै नमिलेको जाल (कम्प्युटर कोर्स बिहान मात्र र Excel छैन)',
            },
            evidence: 'Sicher arbeiten mit Briefen, E-Mails und Kalendern am PC! Ideal für alle, die nach einer Pause wieder ins Büro zurückkehren. Dienstags und donnerstags von 9:30 bis 11:30 Uhr.',
            explain: {
              en: 'Watch ad (f) carefully! It is the only PC course, but it runs mornings (9:30–11:30, while Janek works until 17:00) and teaches letters/emails/calendars rather than Excel. So no ad fits (0).',
              ne: 'विज्ञापन (f) ध्यान दिएर हेर्नुहोस्! यो एक्लो कम्प्युटर कोर्स हो, तर बिहान ९:३०–११:३० मात्र चल्छ (यानेक १७ बजेसम्म काम गर्छन्) र यसमा Excel होइन चिठी/इमेल मात्र सिकाइन्छ। त्यसैले कुनै मिल्दैन (0)।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Amina lernt Deutsch und möchte ohne Geld zu bezahlen am Mittwochabend mit anderen Menschen locker auf Deutsch sprechen – ganz ohne Tests.',
            options: [
              { key: 'a', label: 'a', text: 'Sprachzentrum „Wortbrücke“ · Intensivkurs' },
              { key: 'b', label: 'b', text: 'Lernstudio „Klartext“ · Nachhilfe' },
              { key: 'c', label: 'c', text: 'Tandem-Treff „Sprachen-Brücke“' },
              { key: 'd', label: 'd', text: 'Online-Prüfungstraining „Goethe Fit A2“' },
              { key: 'e', label: 'e', text: 'Musik- & Kunstschule „Klangfarbe“' },
              { key: 'f', label: 'f', text: 'Büro- & Textverarbeitung · VHS Mitte' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vier-Filter-Treffer (Mittwochabend, gratis, locker, ohne Tests)',
              en: '4-filter match (Wednesday evening, free, casual, no tests)',
              ne: 'चारवटै सर्त मिलान (बुधबार साँझ, निःशुल्क, सहज, टेस्टबिना)',
            },
            evidence: 'Jeden Mittwoch von 18:30 bis 20:30 Uhr treffen sich Menschen aus aller Welt bei Tee und Keksen. Kein Kurs, keine Grammatiktests – einfach frei sprechen! Eintritt komplett kostenlos',
            explain: {
              en: 'Ad (c) matches all four requirements: Wednesday evening (18:30–20:30), completely free ("komplett kostenlos"), casual conversation, and explicitly no grammar tests ("keine Grammatiktests").',
              ne: 'विज्ञापन (c) मा चारवटै सर्त मिल्छन्: बुधबार साँझ १८:३०–२०:३०, पूरै निःशुल्क, सहजै जर्मन बोल्ने मौका र कुनै ग्रामर टेस्ट नहुने।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (30 min · Teil 1: SMS · Teil 2: Halbformelle E-Mail)
  // ═══════════════════════════════════════════════════════════════════════════
  schreiben: {
    minutes: 30,
    parts: [
      {
        teil: 1,
        taskType: 'message',
        title: 'SMS / Kurznachricht',
        suggestedMin: 12,
        targetWords: 25,
        minWordsKillSwitch: 13,
        pointsLabel: '10 Punkte',
        register: 'du',
        directionsDe:
          'Sie wollten heute Nachmittag mit Ihrer Lernpartnerin Hannah in der Stadtbibliothek für die Deutschprüfung lernen. Sie müssen aber heute länger in der Buchhandlung arbeiten. Schreiben Sie eine SMS an Hannah (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Entschuldigen Sie sich und erklären Sie, warum Sie nicht kommen können.',
            en: 'Apologize and explain why you cannot come.',
            ne: 'माफी माग्नुहोस् र किन आउन नसक्ने हो कारण लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie einen neuen Tag und eine Uhrzeit vor.',
            en: 'Suggest a new day and clock time.',
            ne: 'भेट्ने नयाँ दिन र समय प्रस्ताव गर्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Hannah ihre Lernkarten mitbringen kann.',
            en: 'Ask if Hannah can bring her flashcards.',
            ne: 'हान्नाले आफ्ना अभ्यास कार्ड ल्याउन सक्छिन् कि भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every bullet clearly: apology + work reason, concrete new day and clock time, and the question about flashcards.',
            ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस्: माफी र कामको कारण, ठोस नयाँ बार र समय, अनि अभ्यास कार्ड ल्याउने प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use friendly informal SMS tone for a study partner ("Hallo Hannah,", "du/dir", "Bis bald!" + first name).',
            ne: 'पढ्ने साथीलाई मिल्ने अनौपचारिक SMS शैली ("Hallo Hannah,", "du/dir", "Bis bald!" + पहिलो नाम) चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Keep the conjugated verb at the end after "weil", use natural A2 phrasing, and stay close to 25–32 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा राख्नुहोस्, सहज A2 वाक्य बनाउनुहोस् र करिब २५–३२ शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Hannah,\ntut mir leid, ich kann heute nicht kommen, weil ich länger arbeiten muss. Passt dir Freitag um 16 Uhr in der Bibliothek? Kannst du deine Lernkarten mitbringen?\nBis bald!\nLakshmi',
          marks: [
            ['Hallo Hannah,', 'clue'],
            ['weil ich länger arbeiten muss.', 'answer'],
            ['Freitag um 16 Uhr', 'answer'],
            ['Kannst du deine Lernkarten mitbringen?', 'answer'],
            ['Bis bald!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (32 words): Warm informal SMS tone, clean "weil"-clause with verb-final order ("arbeiten muss"), exact new day and clock time (Friday at 16:00), polite question about the flashcards, and friendly sign-off.',
            ne: 'पूरा १०/१० (३२ शब्द): साथीलाई मिल्ने अनौपचारिक SMS शैली, "weil" पछि क्रिया अन्त्यमा ("arbeiten muss"), ठ्याक्कै नयाँ दिन र समय (शुक्रबार १६ बजे), अभ्यास कार्डबारे स्पष्ट प्रश्न र सहज अन्त्य सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrte Hannah,\nich kann heute nicht kommen, weil ich muss arbeiten. Wir lernen einfach am Freitag zusammen.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrte Hannah,', 'trap'],
            ['weil ich muss arbeiten.', 'trap'],
            ['am Freitag zusammen.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (21 words): Uses stiff formal greeting and closing for a close study partner, puts the verb in the wrong place after "weil" ("muss" belongs at the end), forgets to give a clock time for Friday, skips bullet 3 (asking about flashcards), and leaves out her name.',
            ne: '६,५/१० मा झर्छ (२१ शब्द): मिल्ने साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन ("muss" अन्त्यमा जानुपर्छ), शुक्रबारको ठोस समय लेखेन, बुँदा ३ (अभ्यास कार्ड) पूरै छुटायो र आफ्नो नाम पनि लेखेन।',
          },
        },
      },
      {
        teil: 2,
        taskType: 'email',
        title: 'Halbformelle E-Mail',
        suggestedMin: 18,
        targetWords: 35,
        minWordsKillSwitch: 18,
        pointsLabel: '10 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie besuchen einen Deutsch-Abendkurs (A2) an der Volkshochschule Göttingen. Nächste Woche können Sie am Mittwoch wegen eines wichtigen Termins nicht zum Unterricht kommen. Schreiben Sie eine E-Mail an Ihre Lehrerin Frau Brandt (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, an welchem Tag Sie fehlen und warum.',
            en: 'Write which day you will miss and why.',
            ne: 'कुन दिन क्लासमा आउन नसक्ने हो र किन भनेर लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie nach den Hausaufgaben und den Seiten im Kursbuch.',
            en: 'Ask about the homework and the textbook pages.',
            ne: 'गृहकार्य र कोर्सबुकका पानाहरू कुन हुन् भनेर सोध्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, wann Sie wieder zum Kurs kommen.',
            en: 'Write when you will return to class.',
            ne: 'कहिलेदेखि फेरि क्लासमा आउनुहुन्छ भनेर लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Answer all 3 bullets clearly: exact day + reason for absence, both textbook pages and homework, and the concrete return day.',
            ne: 'तीनै बुँदा स्पष्ट पूरा गर्नुहोस्: छुट्टिने दिन र कारण, किताबका पाना र गृहकार्य दुवैबारे प्रश्न, अनि फेरि आउने दिन।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Stay polite and consistent in "Sie"-form: "Sehr geehrte Frau Brandt," + capital "Sie" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" रूप राख्नुहोस्: "Sehr geehrte Frau Brandt," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite indirect phrasing ("Könnten Sie mir bitte schreiben, welche …?"), accurate verb placement, and ~35–47 words.',
            ne: '"Könnten Sie mir bitte schreiben, welche …?" जस्तो विनम्र वाक्य, शुद्ध क्रिया स्थान र करिब ३५–४७ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Brandt,\n\nam kommenden Mittwoch kann ich leider nicht zum Deutschkurs kommen, weil ich einen wichtigen Termin beim Bürgeramt habe. Könnten Sie mir bitte schreiben, welche Seiten im Kursbuch und welche Hausaufgaben wir machen? Am Montag bin ich wieder da.\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Brandt,', 'clue'],
            ['am kommenden Mittwoch kann ich leider nicht zum Deutschkurs kommen, weil ich einen wichtigen Termin beim Bürgeramt habe.', 'answer'],
            ['welche Seiten im Kursbuch und welche Hausaufgaben wir machen?', 'answer'],
            ['Am Montag bin ich wieder da.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (47 words): Consistent polite "Sie"-register from greeting to full-name sign-off, accurate verb-final order after "weil" and in the indirect question ("welche … wir machen"), and every single bullet point is clearly answered.',
            ne: 'पूरा १०/१० (४७ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म शुद्ध विनम्र "Sie" शैली, "weil" र अप्रत्यक्ष प्रश्न ("welche … wir machen") मा सही क्रिया स्थान, अनि तीनै बुँदा पूरा समेटिएको छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Brandt,\n\nich komme am Mittwoch nicht in den Kurs, weil ich habe keine Zeit. Bitte schick mir die Hausaufgaben per E-Mail.\n\nViele Grüße\nLakshmi',
          marks: [
            ['Hallo Frau Brandt,', 'trap'],
            ['weil ich habe keine Zeit.', 'trap'],
            ['Bitte schick mir', 'trap'],
            ['Lakshmi', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (26 words, short of the 30-word target): Mixes "Frau Brandt" with informal "schick" (du-form) and drops her surname, breaks word order after "weil" ("habe" must go at the end), forgets to ask about textbook pages, and completely skips bullet 3 (when she returns to class).',
            ne: '६,५/१० मा झर्छ (२६ शब्द, ३० भन्दा कम): "Frau Brandt" सँग अनौपचारिक "schick" (du-रूप) मिसायो र थर लेखेन, "weil" पछि क्रिया अन्त्यमा राखेन, किताबका पाना सोध्न भुल्यो र बुँदा ३ (फेरि कहिले आउने) पूरै छुटायो।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: Fragen · T2: Erzählen · T3: Aushandeln)
  // ═══════════════════════════════════════════════════════════════════════════
  sprechen: {
    prepMin: 0,
    parts: [
      {
        teil: 1,
        title: 'Fragen zur Person',
        cardType: 'word-cards',
        prepMin: 0,
        speakMin: 4,
        modeLabel: {
          en: '4 topic cards',
          ne: '४ विषय कार्ड',
        },
        directionsDe:
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Schule & Lernen“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Schule & Kurse',
        cards: [
          {
            head: 'Karte 1 · Sprachkurs',
            prompt: 'Volkshochschule / Abendkurs / Gruppe',
            cue: 'Besuchen Sie zurzeit einen Sprachkurs? Wann haben Sie Unterricht?',
          },
          {
            head: 'Karte 2 · Bibliothek',
            prompt: 'Lernen / Bücher ausleihen',
            cue: 'Gehen Sie oft in die Bibliothek? Was machen Sie dort?',
          },
          {
            head: 'Karte 3 · Hausaufgaben',
            prompt: 'Wann / wie lange / womit?',
            cue: 'Wann machen Sie Ihre Hausaufgaben für den Kurs?',
          },
          {
            head: 'Karte 4 · Prüfung',
            prompt: 'Vorbereitung / Tipps',
            cue: 'Wie bereiten Sie sich auf eine Sprachprüfung vor?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Guten Tag! Ich starte mal mit der Karte „Sprachkurs“: Besuchen Sie im Moment einen Deutschkurs, und an welchen Tagen haben Sie Unterricht?',
            en: 'Hello! I will start with the "language course" card: Are you taking a German course right now, and on which days do you have class?',
            ne: 'नमस्ते! म "Sprachkurs" कार्डबाट सुरु गर्छु: तपाईं अहिले जर्मन कोर्स गर्दै हुनुहुन्छ, र कुन–कुन दिन क्लास हुन्छ?',
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Und wann machen Sie normalerweise Ihre Hausaufgaben für den Kurs?',
            en: 'And when do you usually do your homework for the course?',
            ne: 'अनि तपाईं प्रायः कोर्सको गृहकार्य कुन बेला गर्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Guten Tag! Ich fange mit meiner ersten Karte an: Besuchen Sie gerade einen Sprachkurs, und wann haben Sie Unterricht?',
            marks: [
              ['Besuchen Sie gerade einen Sprachkurs, und wann haben Sie Unterricht?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, ich besuche seit drei Monaten einen Abendkurs für Deutsch A2 an der Volkshochschule. Unser Unterricht ist immer montags und mittwochs von 18 Uhr 15 bis halb neun. Gehen Sie eigentlich oft in die Stadtbibliothek?',
            marks: [
              ['einen Abendkurs für Deutsch A2 an der Volkshochschule.', 'answer'],
              ['montags und mittwochs von 18 Uhr 15 bis halb neun.', 'answer'],
              ['Gehen Sie eigentlich oft in die Stadtbibliothek?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Ja, fast jeden Samstag! Ich leihe mir dort Übungsbücher aus und sitze gern im ruhigen Lesesaal im dritten Stock. Und wann machen Sie meistens Ihre Hausaufgaben?',
            marks: [
              ['im ruhigen Lesesaal im dritten Stock.', 'clue'],
              ['wann machen Sie meistens Ihre Hausaufgaben?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich mache meine Hausaufgaben meistens am Nachmittag direkt nach meinem Praktikum, weil ich abends nach dem Kurs zu müde bin. Und wie bereiten Sie sich auf eine Sprachprüfung vor?',
            marks: [
              ['am Nachmittag direkt nach meinem Praktikum', 'answer'],
              ['weil ich abends nach dem Kurs zu müde bin.', 'answer'],
              ['wie bereiten Sie sich auf eine Sprachprüfung vor?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Ich übe am liebsten mit einer Lernpartnerin, höre kurze Podcasts und mache vor der Prüfung zwei Modelltests mit einer Uhr.',
            marks: [
              ['mache vor der Prüfung zwei Modelltests mit einer Uhr.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das ist ein super Tipp – Modelltests mit einer Uhr helfen mir auch immer sehr!',
            marks: [
              ['helfen mir auch immer sehr!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a full, clear question ("Bibliothek" → "Gehen Sie oft in die Bibliothek?") and answer in 2 full sentences with one extra detail or "weil"-reason. Keep "Sie" steady across all 4 cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Bibliothek" → "Gehen Sie oft in die Bibliothek?") र २ पूरा वाक्यमा एउटा अतिरिक्त कारण ("weil...") सहित उत्तर दिनुहोस्। चारै कार्डमा "Sie" रूप एकनास राख्नुहोस्।',
        },
      },
      {
        teil: 2,
        title: 'Von sich erzählen',
        cardType: 'mindmap',
        prepMin: 0,
        speakMin: 5,
        modeLabel: {
          en: 'Personal monologue',
          ne: 'व्यक्तिगत वर्णन',
        },
        directionsDe:
          'Sie bekommen eine Aufgabenkarte mit einem Thema und vier Punkten. Erzählen Sie etwas über sich zu allen vier Punkten. Danach stellt Ihnen die Prüferin eine oder zwei Fragen.',
        promptTitle: 'Thema: Wie lernen Sie Deutsch?',
        cards: [
          {
            head: 'Punkt 1 · Kurs & Unterricht',
            prompt: 'Volkshochschule, Lehrerin, Gruppe',
            cue: 'Ich besuche zweimal pro Woche …',
          },
          {
            head: 'Punkt 2 · Lernort & Materialien',
            prompt: 'Bibliothek, Bücher, Podcasts, Karten',
            cue: 'Am liebsten lerne ich in … und benutze …',
          },
          {
            head: 'Punkt 3 · Leicht & schwer',
            prompt: 'Was klappt gut? Was fällt Ihnen schwer?',
            cue: 'Lesen fällt mir leicht, aber …',
          },
          {
            head: 'Punkt 4 · Ziele für die Zukunft',
            prompt: 'Prüfung, B1-Kurs, Beruf oder Studium',
            cue: 'Nach der A2-Prüfung möchte ich …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns, Frau Shrestha: Wie lernen Sie Deutsch?',
            en: 'Please tell us, Ms. Shrestha: How do you learn German?',
            ne: 'कृपया हामीलाई भन्नुहोस्, श्रेष्ठ जी: तपाईं जर्मन भाषा कसरी सिक्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine Frage: Lernen Sie lieber allein zu Hause oder zusammen mit anderen Menschen in einer Gruppe?',
            en: 'Thank you! One more question: Do you prefer studying alone at home or together with other people in a group?',
            ne: 'धन्यवाद! एउटा अर्को प्रश्न: तपाईं घरमा एक्लै पढ्न रुचाउनुहुन्छ कि अरूसँग समूहमा मिलेर पढ्न?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, jetzt sind Sie an der Reihe. Erzählen Sie bitte: Wie lernen Sie Deutsch?',
            marks: [
              ['Wie lernen Sie Deutsch?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich Deutsch lerne“. Seit drei Monaten besuche ich montags und mittwochs einen Abendkurs an der Volkshochschule in Göttingen, weil ich vormittags ein Praktikum mache. Außerhalb des Unterrichts lerne ich am liebsten in der Stadtbibliothek mit Übungsbüchern, kleinen Lernkarten und langsamen Podcasts im Bus. Texte zu lesen und kurze Nachrichten zu schreiben fällt mir schon ziemlich leicht, aber bei schnellen Gesprächen im Hörverstehen muss ich mich noch sehr konzentrieren. Mein Ziel ist es, im Februar die A2-Prüfung zu bestehen und ab März direkt mit dem B1-Kurs weiterzumachen.',
            marks: [
              ['Mein Thema ist „Wie ich Deutsch lerne“.', 'clue'],
              ['besuche ich montags und mittwochs einen Abendkurs an der Volkshochschule', 'answer'],
              ['lerne ich am liebsten in der Stadtbibliothek mit Übungsbüchern', 'answer'],
              ['bei schnellen Gesprächen im Hörverstehen muss ich mich noch sehr konzentrieren.', 'answer'],
              ['im Februar die A2-Prüfung zu bestehen und ab März direkt mit dem B1-Kurs weiterzumachen.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Lernen Sie lieber allein zu Hause oder zusammen mit anderen Menschen in einer Gruppe?',
            marks: [
              ['lieber allein zu Hause oder zusammen mit anderen Menschen in einer Gruppe?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich mache gern beides, aber am liebsten lerne ich in einer kleinen Gruppe oder mit meiner Lernpartnerin, weil wir dann viel laut sprechen und uns gegenseitig freundlich korrigieren können. Nur neue Vokabeln wiederhole ich lieber allein in Ruhe.',
            marks: [
              ['am liebsten lerne ich in einer kleinen Gruppe oder mit meiner Lernpartnerin', 'answer'],
              ['weil wir dann viel laut sprechen und uns gegenseitig freundlich korrigieren können.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'You have 0 minutes of prep time here, so open with "Mein Thema ist …" and walk smoothly through all 4 mindmap points in connected sentences. In the follow-up answer, state a clear preference plus one "weil"-reason.',
          ne: 'यहाँ तयारी समय शून्य हुन्छ, त्यसैले सिधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट रोजाइ र एउटा "weil" कारण दिनुहोस्।',
        },
      },
      {
        teil: 3,
        title: 'Etwas aushandeln',
        cardType: 'calendar',
        prepMin: 0,
        speakMin: 6,
        modeLabel: {
          en: 'Calendar negotiation',
          ne: 'क्यालेन्डर मिलाउने',
        },
        directionsDe:
          'Sie möchten am Samstag mit Ihrem Kursfreund Timo zusammen für die mündliche A2-Prüfung üben. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen ruhigen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Samstag – Gemeinsam für die A2-Prüfung üben',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Wocheneinkauf auf dem Markt & Zimmer aufräumen',
            cue: 'Absagen: Tut mir leid, um 10 Uhr kann ich leider nicht, weil …',
          },
          {
            head: '11:30 – 13:00 Uhr · Belegt',
            prompt: 'Mittagessen & Telefonat mit den Eltern in Kathmandu',
            cue: 'Absagen: Um 12 Uhr geht es auch nicht, da telefoniere ich …',
          },
          {
            head: '13:30 – 17:00 Uhr · FREI',
            prompt: 'Zeit zum Üben für die A2-Prüfung',
            cue: 'Vorschlagen: Wie wäre es ab 13 Uhr 30 oder um 14 Uhr 30?',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'Geburtstagsfeier einer Kursfreundin',
            cue: 'Grenze nennen: Um 17 Uhr 30 muss ich leider schon los.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir wollten doch am Samstag zusammen das Sprechen für die Prüfung üben. Passt es dir gleich am Vormittag um 10 Uhr?',
            en: 'Hi Lakshmi! We wanted to practice speaking for the exam together on Saturday. Does 10 AM in the morning work for you?',
            ne: 'हेलो लक्ष्मी! हामी शनिबार परीक्षाको स्पिकिङ सँगै अभ्यास गर्ने हो नि। तिमीलाई बिहान १० बजे नै मिल्छ?',
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Um 13 Uhr 30 bin ich leider noch beim Sportverein, aber um 14 Uhr 30 habe ich Zeit. Geht 14 Uhr 30 für dich, und wo sollen wir üben?',
            en: 'At 1:30 PM I am still at my sports club, but at 2:30 PM I am free. Does 2:30 PM work for you, and where should we practice?',
            ne: 'दिउँसो १:३० बजे म अझै खेल क्लबमै हुन्छु, तर २:३० बजे खाली छु। तिमीलाई २:३० बजे मिल्छ, अनि हामी कहाँ अभ्यास गर्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Samstag zusammen für die A2-Prüfung üben? Hast du schon vormittags um 10 Uhr Zeit?',
            marks: [
              ['schon vormittags um 10 Uhr Zeit?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich auf dem Markt einkaufe und mein Zimmer aufräume. Und von halb zwölf bis eins telefoniere ich mit meinen Eltern in Kathmandu. Wie wäre es um 13 Uhr 30?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich auf dem Markt einkaufe und mein Zimmer aufräume.', 'clue'],
              ['Wie wäre es um 13 Uhr 30?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Hm, um 13 Uhr 30 bin ich noch beim Training im Sportverein. Aber um 14 Uhr 30 bin ich fertig und habe frei! Passt dir halb drei?',
            marks: [
              ['um 13 Uhr 30 bin ich noch beim Training', 'trap'],
              ['um 14 Uhr 30 bin ich fertig und habe frei!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 14 Uhr 30 passt super! Um halb sechs muss ich zwar zur Geburtstagsfeier einer Kursfreundin, aber zwei bis zweieinhalb Stunden reichen locker. Sollen wir uns im Café „Lesezeichen“ gegenüber der Stadtbibliothek treffen, weil wir dort laut sprechen dürfen?',
            marks: [
              ['14 Uhr 30 passt super!', 'answer'],
              ['Um halb sechs muss ich zwar zur Geburtstagsfeier', 'clue'],
              ['im Café „Lesezeichen“ gegenüber der Stadtbibliothek treffen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Gute Idee, da ist es gemütlich und die Stadtbibliothek schließt samstags ja schon um 15 Uhr! Also am Samstag um 14 Uhr 30 im Café „Lesezeichen“. Ich bringe meine Themenkarten mit.',
            marks: [
              ['am Samstag um 14 Uhr 30 im Café „Lesezeichen“.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt, abgemacht! Ich bringe das Übungsbuch mit – bis Samstag um halb drei!',
            marks: [
              ['Perfekt, abgemacht!', 'clue'],
              ['bis Samstag um halb drei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never accept a busy time slot just to finish quickly! Turn down busy hours politely with your calendar reason ("weil …"), offer your free window (13:30–17:00), mention your 17:30 limit, and confirm BOTH the agreed clock time and meeting spot.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै हुन्छ नभन्नुहोस्! क्यालेन्डरको कारण दिएर ("weil …") विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१३:३०–१७:००) भन्नुहोस्, १७:३० को सीमा बताउनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_08
