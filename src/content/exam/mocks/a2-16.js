// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 16)
// Theme: Amt & Alltag (Bürgeramt city registration, lost-and-found office, post office counter, city museum pass, community service ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_16 = {
  id: 'a2-16',
  level: 'a2',
  title: 'Übungssatz 16 · Amt & Alltag',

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
          prompt: 'Bis wann ist das Bürgeramt Mitte am Donnerstag geöffnet?',
          options: [
            { key: 'a', label: 'a', text: 'Bis 12 Uhr.' },
            { key: 'b', label: 'b', text: 'Bis 18 Uhr.' },
            { key: 'c', label: 'c', text: 'Bis 15 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Brandt (Bürgeramt Mitte)',
                gender: 'female',
                de: 'Guten Tag, Frau Shrestha, hier spricht Frau Brandt vom Bürgeramt Mitte in Münster. Sie haben ja am Dienstag um 9 Uhr 30 Ihren Termin für die Anmeldung Ihrer Wohnung bei uns.',
                marks: [
                  ['Termin für die Anmeldung Ihrer Wohnung', 'clue'],
                ],
              },
              {
                speaker: 'Frau Brandt (Bürgeramt Mitte)',
                gender: 'female',
                de: 'Auf Ihrer Bestätigung steht Zimmer 104, aber dort werden heute und morgen die Wände gestrichen. Kommen Sie deshalb am Dienstag bitte direkt in Zimmer 112 im ersten Stock. Zimmer 208 ist leider nur für Führerscheine zuständig. Die Uhrzeit bleibt gleich – bis Dienstag!',
                marks: [
                  ['steht Zimmer 104, aber dort werden heute und morgen die Wände gestrichen', 'trap'],
                  ['direkt in Zimmer 112 im ersten Stock', 'answer'],
                  ['Zimmer 208 ist leider nur für Führerscheine zuständig', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'In welches Zimmer soll Frau Shrestha am Dienstag für ihre Anmeldung gehen?',
                options: [
                  { key: 'a', label: 'a', text: 'In Zimmer 104.' },
                  { key: 'b', label: 'b', text: 'In Zimmer 112.' },
                  { key: 'c', label: 'c', text: 'In Zimmer 208.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zimmerwechsel- & Zuständigkeits-Falle',
                  en: 'Room change & wrong-desk trap',
                  ne: 'कोठा बदलिएको र अर्को विभागको जाल',
                },
                evidence: 'Kommen Sie deshalb am Dienstag bitte direkt in Zimmer 112 im ersten Stock.',
                explain: {
                  en: 'Room 104 is being painted ("Wände gestrichen") and Room 208 is only for driver’s licenses. For her apartment registration, she should go straight to Room 112 (b).',
                  ne: 'कोठा १०४ मा भित्तामा रङ लगाइँदै छ र कोठा २०८ सवारी लाइसेन्सका लागि मात्र हो। ठेगाना दर्ताका लागि सिधै पहिलो तलाको कोठा ११२ मा जान भनिएको छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Ansage Fundbüro Münster',
                gender: 'male',
                de: 'Herzlich willkommen beim telefonischen Service des Fundbüros der Stadt Münster. Sie haben einen Schlüssel, eine Tasche oder einen Regenschirm verloren?',
                marks: [
                  ['Service des Fundbüros', 'clue'],
                ],
              },
              {
                speaker: 'Ansage Fundbüro Münster',
                gender: 'male',
                de: 'Bitte beachten Sie unsere neuen Öffnungszeiten: Am Montag und Mittwoch ist unser Schalter nur vormittags von 8 Uhr 30 bis 13 Uhr offen. Am Freitag bleibt das Fundbüro wegen Sortierarbeiten den ganzen Tag geschlossen. Am Donnerstag sind wir auch nachmittags bis 17 Uhr 30 für Sie da.',
                marks: [
                  ['Am Montag und Mittwoch ist unser Schalter nur vormittags von 8 Uhr 30 bis 13 Uhr offen.', 'trap'],
                  ['Am Freitag bleibt das Fundbüro wegen Sortierarbeiten den ganzen Tag geschlossen.', 'trap'],
                  ['Am Donnerstag sind wir auch nachmittags bis 17 Uhr 30 für Sie da.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wann kann man im Fundbüro am Nachmittag etwas abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Montag.' },
                  { key: 'b', label: 'b', text: 'Am Freitag.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Tageszeit- & Öffnungstag-Falle',
                  en: 'Morning-only vs. afternoon-hours trap',
                  ne: 'बिहान मात्र खुल्ने र दिउँसो खुल्ने दिनको जाल',
                },
                evidence: 'Am Donnerstag sind wir auch nachmittags bis 17 Uhr 30 für Sie da.',
                explain: {
                  en: 'Monday is morning-only (until 13:00) and Friday is closed all day for sorting. Only Thursday offers afternoon pickup hours until 17:30 (c).',
                  ne: 'सोमबार बिहान १३ बजेसम्म मात्र खुल्छ र शुक्रबार पूरै दिन बन्द रहन्छ। बिहीबार मात्र दिउँसो १७:३० सम्म सामान लिन मिल्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Durchsage Postfiliale Süd',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden in der Postfiliale Süd, eine kurze Information zu unseren Schaltern.',
                marks: [
                  ['Postfiliale Süd', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage Postfiliale Süd',
                gender: 'female',
                de: 'Wegen eines Computerproblems ist Schalter 1 im Moment leider nicht besetzt. Wenn Sie heute ein Paket abholen oder Briefmarken kaufen möchten, gehen Sie bitte direkt zu Schalter 2. An Schalter 3 beraten wir heute ausschließlich zu Bankkonten. Vielen Dank für Ihr Verständnis!',
                marks: [
                  ['Schalter 1 im Moment leider nicht besetzt', 'trap'],
                  ['ein Paket abholen oder Briefmarken kaufen möchten, gehen Sie bitte direkt zu Schalter 2', 'answer'],
                  ['Schalter 3 beraten wir heute ausschließlich zu Bankkonten', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'An welchem Schalter können die Kunden heute ihr Paket abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'An Schalter 2.' },
                  { key: 'b', label: 'b', text: 'An Schalter 1.' },
                  { key: 'c', label: 'c', text: 'An Schalter 3.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schalter-Zuordnungs-Falle',
                  en: 'Counter-redirect & bank-only trap',
                  ne: 'काउन्टर परिवर्तन र बैंक काउन्टरको जाल',
                },
                evidence: 'Wenn Sie heute ein Paket abholen oder Briefmarken kaufen möchten, gehen Sie bitte direkt zu Schalter 2.',
                explain: {
                  en: 'Counter 1 is closed due to a computer problem and Counter 3 is only for bank accounts. Customers picking up a parcel must go to Counter 2 (a).',
                  ne: 'कम्प्युटर समस्याले काउन्टर १ खाली छ र काउन्टर ३ बैंक खाताको सल्लाहका लागि मात्र हो। पार्सल लिन सिधै काउन्टर २ मा जानुपर्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Guten Morgen bei Radio Münster Welle! Am kommenden Sonntag feiert unser Stadtmuseum den „Tag der offenen Museen“ mit vielen Führungen für alle Gäste.',
                marks: [
                  ['Sonntag feiert unser Stadtmuseum', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Eine normale Tageskarte für Erwachsene kostet im Stadtmuseum sonst 9 Euro, und der große Jahres-Museumspass für alle sechs Museen kostet 36 Euro. Doch an diesem Sonntag gibt es ein tolles Sonderangebot: Mit einem Studentenausweis oder einer aktuellen Meldebestätigung kostet der Eintritt am Sonntag nur 4 Euro!',
                marks: [
                  ['normale Tageskarte für Erwachsene kostet im Stadtmuseum sonst 9 Euro', 'trap'],
                  ['Jahres-Museumspass für alle sechs Museen kostet 36 Euro', 'trap'],
                  ['Mit einem Studentenausweis oder einer aktuellen Meldebestätigung kostet der Eintritt am Sonntag nur 4 Euro!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie viel bezahlen Studierende diesen Sonntag im Stadtmuseum?',
                options: [
                  { key: 'a', label: 'a', text: '9 Euro.' },
                  { key: 'b', label: 'b', text: '36 Euro.' },
                  { key: 'c', label: 'c', text: '4 Euro.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Dreifach-Preis-Falle (Normalpreis vs. Rabatt)',
                  en: 'Three-price special-offer trap',
                  ne: 'तीनवटा मूल्यबीचको छुट जाल',
                },
                evidence: 'Mit einem Studentenausweis oder einer aktuellen Meldebestätigung kostet der Eintritt am Sonntag nur 4 Euro!',
                explain: {
                  en: '9 euros is the usual adult ticket and 36 euros is the annual pass for six museums. With a student ID, admission this Sunday is only 4 euros (c).',
                  ne: '९ युरो सामान्य दिनको टिकट हो र ३६ युरो वार्षिक पासको मूल्य हो। विद्यार्थी कार्ड देखाउँदा यो आइतबार प्रवेश शुल्क ४ युरो मात्र पर्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Frau Lindemann (Kulturbüro)',
                gender: 'female',
                de: 'Guten Tag, Herr Alkan, hier ist Frau Lindemann vom Kulturbüro im Stadthaus. Ihr bestellter Jahres-Museumspass liegt jetzt fertig bei uns in Zimmer 210 bereit.',
                marks: [
                  ['bestellter Jahres-Museumspass liegt jetzt fertig', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindemann (Kulturbüro)',
                gender: 'female',
                de: 'Sie müssen kein Bargeld mitnehmen, denn Sie haben die Karte online schon bezahlt. Auch ein neues Passfoto brauchen wir nicht mehr, weil Ihr Foto schon auf der Karte gedruckt ist. Bitte bringen Sie bei der Abholung nur Ihren Personalausweis mit. Bis bald!',
                marks: [
                  ['kein Bargeld mitnehmen', 'trap'],
                  ['Auch ein neues Passfoto brauchen wir nicht mehr', 'trap'],
                  ['bringen Sie bei der Abholung nur Ihren Personalausweis mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Was muss Herr Alkan mitbringen, wenn er den Museumspass abholt?',
                options: [
                  { key: 'a', label: 'a', text: 'Seinen Personalausweis.' },
                  { key: 'b', label: 'b', text: 'Ein neues Passfoto.' },
                  { key: 'c', label: 'c', text: 'Bargeld für die Karte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschluss-Falle („kein Bargeld“, „nicht mehr“, „nur“)',
                  en: 'Double-negation & "only" trap',
                  ne: '"चाहिँदैन" र "मात्र" शब्दको जाल',
                },
                evidence: 'Bitte bringen Sie bei der Abholung nur Ihren Personalausweis mit.',
                explain: {
                  en: 'He already paid online (no cash needed) and his photo is already printed on the pass (no new photo needed). He only needs to bring his ID card ("Personalausweis", a).',
                  ne: 'उनले अनलाइनबाट पहिल्यै पैसा तिरिसके र फोटो पनि कार्डमा छापिइसक्यो। कार्ड लिन जाँदा परिचयपत्र ("Personalausweis") मात्र लिए पुग्छ (a)।',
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
          'Sie hören ein Gespräch zwischen Fabian und Lakshmi. Sie hören den Text einmal. Was erledigen die Freunde diese Woche in der Stadt? Wählen Sie für die Aufgaben 6 bis 10 die passende Erledigung: a bis g. Eine Erledigung passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Fabian',
          options: [
            { key: 'a', label: 'a', text: 'Die neue Wohnung im Bürgeramt anmelden' },
            { key: 'b', label: 'b', text: 'Einen verlorenen Schlüssel im Fundbüro abholen' },
            { key: 'c', label: 'c', text: 'Ein Paket bei der Post abgeben' },
            { key: 'd', label: 'd', text: 'Einen Jahrespass fürs Stadtmuseum kaufen' },
            { key: 'e', label: 'e', text: 'Einen neuen Bibliotheksausweis machen lassen' },
            { key: 'f', label: 'f', text: 'Im Nachbarschaftstreff bei Formularen helfen' },
            { key: 'g', label: 'g', text: 'Passfotos beim Fotografen abholen' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Hi Lakshmi! Hast du heute Nachmittag kurz Zeit für einen Kaffee? Ich muss nur schnell zur Post und ein großes Geburtstagspaket für meine Schwester abgeben.',
                marks: [
                  ['zur Post und ein großes Geburtstagspaket für meine Schwester abgeben', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, gern, aber erst ab vier Uhr! Ich muss vorher selbst noch etwas Wichtiges in der Stadt erledigen.',
                marks: [
                  ['etwas Wichtiges in der Stadt erledigen', 'clue'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Stimmt, du bist ja neu hier! Musst du heute endlich deine Wohnung im Bürgeramt anmelden?',
                marks: [
                  ['deine Wohnung im Bürgeramt anmelden?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, das habe ich zum Glück schon letzten Monat geschafft! Aber mir ist gestern mein Hausschlüssel im Bus aus der Tasche gefallen. Gerade hat das Fundbüro angerufen – ich fahre gleich hin und hole meinen Schlüssel dort ab.',
                marks: [
                  ['schon letzten Monat geschafft', 'trap'],
                  ['hole meinen Schlüssel dort ab', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Was für ein Glück, dass jemand ihn gefunden hat! Und was macht eigentlich Maren aus deinem Deutschkurs heute? Holt sie ihre neuen Passfotos beim Fotografen ab?',
                marks: [
                  ['Maren', 'clue'],
                  ['Holt sie ihre neuen Passfotos beim Fotografen ab?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Die Fotos hat Maren schon letzte Woche abgeholt. Heute ist sie diejenige, die endlich ihren Termin hat: Sie meldet heute Nachmittag ihre neue Wohnung im Bürgeramt an.',
                marks: [
                  ['Fotos hat Maren schon letzte Woche abgeholt', 'trap'],
                  ['Sie meldet heute Nachmittag ihre neue Wohnung im Bürgeramt an.', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Aha, dann drücke ich ihr die Daumen! Und ich habe vorhin Tarek am Bahnhof gesehen. Geht er heute in die Stadtbibliothek, um einen neuen Bibliotheksausweis zu beantragen?',
                marks: [
                  ['Tarek', 'clue'],
                  ['neuen Bibliotheksausweis zu beantragen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nee, Tarek hat seinen Bibliotheksausweis schon lange. Er liebt Geschichte und geht heute ins Kulturbüro, weil er sich den Jahrespass fürs Stadtmuseum kauft.',
                marks: [
                  ['Bibliotheksausweis schon lange', 'trap'],
                  ['er sich den Jahrespass fürs Stadtmuseum kauft', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Gute Idee! Kommt Nadia auch mit ins Museum? Sie interessiert sich doch auch für Kunst.',
                marks: [
                  ['Nadia', 'clue'],
                  ['mit ins Museum?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Heute leider nicht. Nadia spricht sehr gut Deutsch und Arabisch und hilft diese Woche im Nachbarschaftstreff vielen Leuten beim Ausfüllen von Formularen. Und Oskar hat seine alte Karte verloren – er geht gleich in die Stadtbibliothek und lässt sich einen neuen Bibliotheksausweis machen.',
                marks: [
                  ['hilft diese Woche im Nachbarschaftstreff vielen Leuten beim Ausfüllen von Formularen', 'answer'],
                  ['Oskar', 'clue'],
                  ['lässt sich einen neuen Bibliotheksausweis machen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'Die neue Wohnung im Bürgeramt anmelden' },
                  { key: 'b', label: 'b', text: 'Einen verlorenen Schlüssel im Fundbüro abholen' },
                  { key: 'c', label: 'c', text: 'Ein Paket bei der Post abgeben' },
                  { key: 'd', label: 'd', text: 'Einen Jahrespass fürs Stadtmuseum kaufen' },
                  { key: 'e', label: 'e', text: 'Einen neuen Bibliotheksausweis machen lassen' },
                  { key: 'f', label: 'f', text: 'Im Nachbarschaftstreff bei Formularen helfen' },
                  { key: 'g', label: 'g', text: 'Passfotos beim Fotografen abholen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erledigt-in-der-Vergangenheit-Falle',
                  en: 'Already-done-last-month trap',
                  ne: 'अघिल्लो महिना नै सकिसकेको कामको जाल',
                },
                evidence: 'Gerade hat das Fundbüro angerufen – ich fahre gleich hin und hole meinen Schlüssel dort ab.',
                explain: {
                  en: 'Fabian guesses city registration (a), but Lakshmi already finished that last month. Today she is picking up her lost house key at the lost-and-found office (b).',
                  ne: 'फाबियानले ठेगाना दर्ता (a) होला भन्छन्, तर लक्ष्मीले त्यो अघिल्लो महिना नै गरिसकिन्। आज उनी हराएको साँचो लिन फन्डब्युरो (Fundbüro) जाँदै छिन् (b)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Maren',
                options: [
                  { key: 'a', label: 'a', text: 'Die neue Wohnung im Bürgeramt anmelden' },
                  { key: 'b', label: 'b', text: 'Einen verlorenen Schlüssel im Fundbüro abholen' },
                  { key: 'c', label: 'c', text: 'Ein Paket bei der Post abgeben' },
                  { key: 'd', label: 'd', text: 'Einen Jahrespass fürs Stadtmuseum kaufen' },
                  { key: 'e', label: 'e', text: 'Einen neuen Bibliotheksausweis machen lassen' },
                  { key: 'f', label: 'f', text: 'Im Nachbarschaftstreff bei Formularen helfen' },
                  { key: 'g', label: 'g', text: 'Passfotos beim Fotografen abholen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Letzte-Woche-vs.-Heute-Falle (Passfotos schon erledigt)',
                  en: 'Last week vs. today task swap',
                  ne: 'अघिल्लो हप्ता भइसकेको र आज गर्ने कामको जाल',
                },
                evidence: 'Sie meldet heute Nachmittag ihre neue Wohnung im Bürgeramt an.',
                explain: {
                  en: 'Maren already picked up her passport photos last week (g). Today afternoon she is registering her new apartment at the Bürgeramt (a).',
                  ne: 'मारेनले पासपोर्ट फोटो त अघिल्लो हप्ता नै ल्याइसकिन् (g)। आज दिउँसो उनी नागरिक कार्यालय (Bürgeramt) मा आफ्नो नयाँ कोठा दर्ता गर्दै छिन् (a)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Tarek',
                options: [
                  { key: 'a', label: 'a', text: 'Die neue Wohnung im Bürgeramt anmelden' },
                  { key: 'b', label: 'b', text: 'Einen verlorenen Schlüssel im Fundbüro abholen' },
                  { key: 'c', label: 'c', text: 'Ein Paket bei der Post abgeben' },
                  { key: 'd', label: 'd', text: 'Einen Jahrespass fürs Stadtmuseum kaufen' },
                  { key: 'e', label: 'e', text: 'Einen neuen Bibliotheksausweis machen lassen' },
                  { key: 'f', label: 'f', text: 'Im Nachbarschaftstreff bei Formularen helfen' },
                  { key: 'g', label: 'g', text: 'Passfotos beim Fotografen abholen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Abgelehnte Vermutung („Nee, ... schon lange“)',
                  en: 'Rejected guess trap ("already has one")',
                  ne: 'गलत अनुमान अस्वीकार गरिने जाल',
                },
                evidence: 'Er liebt Geschichte und geht heute ins Kulturbüro, weil er sich den Jahrespass fürs Stadtmuseum kauft.',
                explain: {
                  en: 'Fabian guesses a new library card (e), but Tarek has had one for a long time. Today he is buying the annual City Museum pass (d).',
                  ne: 'फाबियानले लाइब्रेरी कार्ड (e) होला भन्छन्, तर तारेकसँग त्यो पहिल्यै छ। आज उनी सिटी म्युजियमको वार्षिक पास किन्न जाँदै छन् (d)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Nadia',
                options: [
                  { key: 'a', label: 'a', text: 'Die neue Wohnung im Bürgeramt anmelden' },
                  { key: 'b', label: 'b', text: 'Einen verlorenen Schlüssel im Fundbüro abholen' },
                  { key: 'c', label: 'c', text: 'Ein Paket bei der Post abgeben' },
                  { key: 'd', label: 'd', text: 'Einen Jahrespass fürs Stadtmuseum kaufen' },
                  { key: 'e', label: 'e', text: 'Einen neuen Bibliotheksausweis machen lassen' },
                  { key: 'f', label: 'f', text: 'Im Nachbarschaftstreff bei Formularen helfen' },
                  { key: 'g', label: 'g', text: 'Passfotos beim Fotografen abholen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Hobby-Falle (Kunstinteresse ≠ heutiger Plan)',
                  en: 'General interest vs. today’s plan trap',
                  ne: 'सामान्य रुचि र आजको काम फरक हुने जाल',
                },
                evidence: 'Nadia spricht sehr gut Deutsch und Arabisch und hilft diese Woche im Nachbarschaftstreff vielen Leuten beim Ausfüllen von Formularen.',
                explain: {
                  en: 'Even though Nadia likes art, she is not going to the museum today. She is helping people fill out forms at the neighborhood center (f).',
                  ne: 'नादियालाई कला मन परे पनि आज उनी म्युजियम जान्नन्। उनी टोलको सामुदायिक केन्द्रमा मानिसहरूलाई फारम भर्न सघाइरहेकी छिन् (f)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Oskar',
                options: [
                  { key: 'a', label: 'a', text: 'Die neue Wohnung im Bürgeramt anmelden' },
                  { key: 'b', label: 'b', text: 'Einen verlorenen Schlüssel im Fundbüro abholen' },
                  { key: 'c', label: 'c', text: 'Ein Paket bei der Post abgeben' },
                  { key: 'd', label: 'd', text: 'Einen Jahrespass fürs Stadtmuseum kaufen' },
                  { key: 'e', label: 'e', text: 'Einen neuen Bibliotheksausweis machen lassen' },
                  { key: 'f', label: 'f', text: 'Im Nachbarschaftstreff bei Formularen helfen' },
                  { key: 'g', label: 'g', text: 'Passfotos beim Fotografen abholen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence task assignment',
                  ne: 'अन्तिम वाक्यमा आउने कामको जानकारी',
                },
                evidence: 'Und Oskar hat seine alte Karte verloren – er geht gleich in die Stadtbibliothek und lässt sich einen neuen Bibliotheksausweis machen.',
                explain: {
                  en: 'In the final sentence, Lakshmi explains that Oskar lost his old card and is getting a new library card at the city library (e).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले ओस्कारको पुरानो कार्ड हराएकाले उनी सिटी लाइब्रेरीमा नयाँ लाइब्रेरी कार्ड बनाउन जाँदै छन् भनी बताउँछिन् (e)।',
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
                speaker: 'Mitarbeiterin (Fundbüro)',
                gender: 'female',
                de: 'Guten Tag im Fundbüro! Wie kann ich Ihnen helfen?',
                marks: [
                  ['Fundbüro', 'clue'],
                ],
              },
              {
                speaker: 'Herr Schäfer',
                gender: 'male',
                de: 'Hallo! Ich vermisse seit heute Morgen meinen grauen Rucksack. Wurde vielleicht einer abgegeben?',
                marks: [
                  ['grauen Rucksack', 'clue'],
                ],
              },
              {
                speaker: 'Mitarbeiterin (Fundbüro)',
                gender: 'female',
                de: 'Ich schaue gleich im Computer nach. Haben Sie ihn vielleicht in der Straßenbahn stehen lassen?',
                marks: [
                  ['in der Straßenbahn stehen lassen?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Schäfer',
                gender: 'male',
                de: 'Nein, ich bin heute zu Fuß gegangen. Zuerst war ich in der Post, da hatte ich den Rucksack sicher noch auf dem Rücken, weil ich dort meine Briefe rausgeholt habe.',
                marks: [
                  ['in der Post, da hatte ich den Rucksack sicher noch', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiterin (Fundbüro)',
                gender: 'female',
                de: 'Und wo waren Sie danach?',
                marks: [],
              },
              {
                speaker: 'Herr Schäfer',
                gender: 'male',
                de: 'Danach war ich im Bürgeramt und habe kurz auf der Bank im Wartebereich gesessen. Da muss ich ihn vergessen haben! Oh, schauen Sie – dort hinten im Regal liegt er ja!',
                marks: [
                  ['Danach war ich im Bürgeramt und habe kurz auf der Bank im Wartebereich gesessen. Da muss ich ihn vergessen haben!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wo hat Herr Schäfer seinen Rucksack vergessen?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Straßenbahn.' },
                  { key: 'b', label: 'b', text: 'In der Post.' },
                  { key: 'c', label: 'c', text: 'Im Bürgeramt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Orts-Ausschluss-Falle (Alle 3 Orte genannt)',
                  en: 'Three-location elimination trap',
                  ne: 'तीनवटा ठाउँमध्ये गलत काटिने जाल',
                },
                evidence: 'Danach war ich im Bürgeramt und habe kurz auf der Bank im Wartebereich gesessen. Da muss ich ihn vergessen haben!',
                explain: {
                  en: 'He walked instead of taking the tram, and he still had his backpack at the post office. He realized he left it on the waiting-area bench at the Bürgeramt (c).',
                  ne: 'उनी ट्राम नचढी हिँडेर आएका थिए र हुलाकमा हुँदा झोला उनीसँगै थियो। पछि नागरिक कार्यालय (Bürgeramt) को कुर्सीमा बिर्सेका रहेछन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag! Ich möchte dieses Paket mit Tee und warmen Socken an meine Cousine nach Hamburg schicken. Was kostet das?',
                marks: [
                  ['Paket', 'clue'],
                ],
              },
              {
                speaker: 'Postmitarbeiter',
                gender: 'male',
                de: 'Mal wiegen … Es wiegt knapp unter zwei Kilo. Als einfaches Päckchen kostet es nur 4,50 Euro, aber da gibt es leider keine Sendungsnummer zum Verfolgen.',
                marks: [
                  ['einfaches Päckchen kostet es nur 4,50 Euro, aber da gibt es leider keine Sendungsnummer', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hm, eine Sendungsnummer wäre mir schon wichtig, damit das Geschenk nicht verloren geht.',
                marks: [
                  ['Sendungsnummer wäre mir schon wichtig', 'clue'],
                ],
              },
              {
                speaker: 'Postmitarbeiter',
                gender: 'male',
                de: 'Dann haben wir das normale Paket für 6,99 Euro – das kommt in zwei Tagen an und ist versichert. Oder das Express-Paket für 14,90 Euro, dann ist es schon morgen früh in Hamburg.',
                marks: [
                  ['normale Paket für 6,99 Euro – das kommt in zwei Tagen an', 'answer'],
                  ['Express-Paket für 14,90 Euro', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ihr Geburtstag ist erst nächsten Freitag, also reichen zwei Tage völlig aus. Ich nehme das normale Paket für 6,99 Euro, bitte!',
                marks: [
                  ['Ich nehme das normale Paket für 6,99 Euro, bitte!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welches Paket nimmt Lakshmi bei der Post?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Paket für 6,99 Euro.' },
                  { key: 'b', label: 'b', text: 'Das Päckchen für 4,50 Euro.' },
                  { key: 'c', label: 'c', text: 'Das Express-Paket für 14,90 Euro.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Drei-Tarife-Abwägung',
                  en: 'Three-tier shipping comparison trap',
                  ne: 'तीनवटा हुलाक शुल्क छनोटको जाल',
                },
                evidence: 'Ich nehme das normale Paket für 6,99 Euro, bitte!',
                explain: {
                  en: 'The 4.50 € small parcel has no tracking number and she does not need the 14.90 € overnight express. She chooses the regular insured 6.99 € parcel (a).',
                  ne: '४.५० युरोको प्याकेटमा ट्र्याकिङ नम्बर छैन र १४.९० युरोको भोलिपल्टै पुग्ने एक्सप्रेस चाहिँदैन। उनले ६.९९ युरोको सामान्य पार्सल रोजिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Mehmet',
                gender: 'male',
                de: 'Guten Morgen! Ich bin letzte Woche nach Münster gezogen und habe um 10 Uhr einen Termin zur Anmeldung.',
                marks: [
                  ['Termin zur Anmeldung', 'clue'],
                ],
              },
              {
                speaker: 'Sachbearbeiter',
                gender: 'male',
                de: 'Guten Morgen, Herr Kaya! Schauen wir kurz zusammen, ob alle Unterlagen komplett sind. Haben Sie Ihren Reisepass dabei?',
                marks: [
                  ['Ihren Reisepass dabei?', 'trap'],
                ],
              },
              {
                speaker: 'Mehmet',
                gender: 'male',
                de: 'Ja, hier bitte! Und meinen neuen Mietvertrag habe ich auch direkt mitgebracht.',
                marks: [
                  ['meinen neuen Mietvertrag habe ich auch direkt mitgebracht', 'trap'],
                ],
              },
              {
                speaker: 'Sachbearbeiter',
                gender: 'male',
                de: 'Sehr gut, der Reisepass stimmt. Aber der Mietvertrag allein reicht bei uns leider nicht aus – ich brauche die unterschriebene Wohnungsgeberbestätigung von Ihrem Vermieter.',
                marks: [
                  ['ich brauche die unterschriebene Wohnungsgeberbestätigung von Ihrem Vermieter.', 'answer'],
                ],
              },
              {
                speaker: 'Mehmet',
                gender: 'male',
                de: 'Oh nein! Die Wohnungsgeberbestätigung liegt noch zu Hause auf meinem Schreibtisch! Kann ich sie heute Nachmittag noch nachreichen?',
                marks: [
                  ['Die Wohnungsgeberbestätigung liegt noch zu Hause auf meinem Schreibtisch!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Dokument fehlt Mehmet im Bürgeramt?',
                options: [
                  { key: 'a', label: 'a', text: 'Der Reisepass.' },
                  { key: 'b', label: 'b', text: 'Die Wohnungsgeberbestätigung.' },
                  { key: 'c', label: 'c', text: 'Der Mietvertrag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Dokumenten-Prüfungs-Falle (Vorhanden vs. Fehlt)',
                  en: 'Brought-vs.-missing document trap',
                  ne: 'ल्याएको र बिर्सेको कागज छुट्ट्याउने जाल',
                },
                evidence: 'Die Wohnungsgeberbestätigung liegt noch zu Hause auf meinem Schreibtisch!',
                explain: {
                  en: 'Mehmet brought both his passport and his rental contract ("Mietvertrag"), but left the landlord confirmation ("Wohnungsgeberbestätigung") on his desk at home (b).',
                  ne: 'मेहमेटले पासपोर्ट र भाडा सम्झौता ("Mietvertrag") दुवै ल्याएका छन्, तर घरबेटीको प्रमाणपत्र ("Wohnungsgeberbestätigung") घरमै टेबुलमा छुटाए (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Bastian',
                gender: 'male',
                de: 'Petra, schau mal an der Kasse: Eine Einzelkarte für das Stadtmuseum kostet 8 Euro. Sollen wir einfach zwei Einzelkarten nehmen?',
                marks: [
                  ['zwei Einzelkarten nehmen?', 'trap'],
                ],
              },
              {
                speaker: 'Petra',
                gender: 'female',
                de: 'Warte mal! Wir wollen doch nächste Woche auch noch ins Kunsthaus und im Dezember ins Naturkundemuseum gehen. Was kostet denn die Tageskarte?',
                marks: [
                  ['die Tageskarte?', 'trap'],
                ],
              },
              {
                speaker: 'Kassiererin',
                gender: 'female',
                de: 'Die Tageskarte kostet 12 Euro, gilt aber wirklich nur heute. Wenn Sie mehrmals im Jahr kommen möchten, lohnt sich unser Jahres-Museumspass für 30 Euro – damit besuchen Sie alle fünf städtischen Museen ein ganzes Jahr lang gratis.',
                marks: [
                  ['Tageskarte kostet 12 Euro, gilt aber wirklich nur heute', 'trap'],
                  ['Jahres-Museumspass für 30 Euro', 'clue'],
                ],
              },
              {
                speaker: 'Bastian',
                gender: 'male',
                de: 'Für heute und nächste Woche bringt die Tageskarte also nichts. Dann kaufen wir doch gleich zweimal den Jahres-Museumspass!',
                marks: [
                  ['kaufen wir doch gleich zweimal den Jahres-Museumspass!', 'answer'],
                ],
              },
              {
                speaker: 'Petra',
                gender: 'female',
                de: 'Super Idee, genau den nehmen wir! Dann können wir auch bei Regen immer spontan ins Museum.',
                marks: [
                  ['genau den nehmen wir!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welche Karte kaufen Petra und Bastian im Stadtmuseum?',
                options: [
                  { key: 'a', label: 'a', text: 'Zwei Einzelkarten.' },
                  { key: 'b', label: 'b', text: 'Eine Tageskarte.' },
                  { key: 'c', label: 'c', text: 'Den Jahres-Museumspass.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Späte-Entscheidung-Falle (Alle 3 Tickets genannt)',
                  en: 'Late ticket-upgrade decision trap',
                  ne: 'अन्तिम छनोटको जाल (तीनवटै टिकट बोलिने)',
                },
                evidence: 'Dann kaufen wir doch gleich zweimal den Jahres-Museumspass!',
                explain: {
                  en: 'Single tickets cost more across several visits, and the day pass only works today. Both agree at the end to buy the annual City Museum pass (c).',
                  ne: 'छुट्टाछुट्टै टिकट महँगो पर्छ र एक दिने पास आजको लागि मात्र हो। अन्त्यमा दुवै जना वार्षिक म्युजियम पास किन्ने पक्का गर्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Hallo Herr Vogt! Sie gehen doch oft in den Nachbarschaftstreff hier um die Ecke. Ich habe einen langen Brief von der Krankenkasse bekommen und brauche Hilfe beim Formular. Ist die Formularhilfe am Dienstagabend?',
                marks: [
                  ['Formularhilfe am Dienstagabend?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogt',
                gender: 'male',
                de: 'Moment, ich habe den aktuellen Wochenplan in meiner Jackentasche. Mal sehen … Nein, am Dienstagabend ist dort immer der Nähkurs.',
                marks: [
                  ['am Dienstagabend ist dort immer der Nähkurs.', 'trap'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Ach so! Und am Mittwoch? Da habe ich nachmittags frei.',
                marks: [
                  ['Und am Mittwoch?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogt',
                gender: 'male',
                de: 'Am Mittwoch ist das Reparatur-Café für Elektrogeräte. Aber hier ganz unten steht es: Die kostenlose Formularhilfe findet jeden Donnerstag von 16 bis 18 Uhr statt.',
                marks: [
                  ['Am Mittwoch ist das Reparatur-Café', 'trap'],
                  ['Die kostenlose Formularhilfe findet jeden Donnerstag von 16 bis 18 Uhr statt.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wann findet die Formularhilfe im Nachbarschaftstreff statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstag.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstag.' },
                  { key: 'c', label: 'c', text: 'Am Mittwoch.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wochentag-Korrektur-Falle',
                  en: 'Wrong-weekday correction trap',
                  ne: 'गलत बार सच्याइने जाल',
                },
                evidence: 'Die kostenlose Formularhilfe findet jeden Donnerstag von 16 bis 18 Uhr statt.',
                explain: {
                  en: 'Tuesday is the sewing class and Wednesday is the repair café. Herr Vogt checks the schedule: free form help is every Thursday from 16:00 to 18:00 (b).',
                  ne: 'मङ्गलबार सिलाइ क्लास र बुधबार मर्मत क्याफे मात्र हुन्छ। हेर फोग्टले तालिका हेरेर निःशुल्क फारम सहयोग हरेक बिहीबार १६ देखि १८ बजेसम्म हुने बताउँछन् (b)।',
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
          'Sie hören ein Radiointerview mit Herrn Zimmermann, dem Leiter des Fundbüros in Münster. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Herr Zimmermann arbeitet seit sechs Jahren im Fundbüro der Stadt Münster.',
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
                de: 'Willkommen bei Radio Münster Welle! Bei mir im Studio sitzt heute Herr Zimmermann. Sie leiten seit sechs Jahren das städtische Fundbüro. Mal ehrlich: Haben Sie im Winter am meisten Arbeit, weil ständig Mützen, Schals und Handschuhe verloren gehen?',
                marks: [
                  ['seit sechs Jahren das städtische Fundbüro', 'clue'],
                  ['im Winter am meisten Arbeit', 'trap'],
                ],
              },
              {
                speaker: 'Herr Zimmermann',
                gender: 'male',
                de: 'Guten Tag! Viele Leute denken das wegen der Handschuhe und Schals, aber tatsächlich ist der Sommer unsere vollste Zeit! Im Juli und August sind alle draußen im Park oder am See und verlieren dauernd Sonnenbrillen, Rucksäcke, Fahrräder und Schlüssel.',
                marks: [
                  ['Viele Leute denken das wegen der Handschuhe und Schals, aber', 'trap'],
                  ['tatsächlich ist der Sommer unsere vollste Zeit!', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das hätte ich nicht gedacht! Wenn ich heute mein Handy verliere, muss ich dann sofort persönlich ins Stadthaus kommen und am Schalter warten?',
                marks: [
                  ['sofort persönlich ins Stadthaus kommen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Zimmermann',
                gender: 'male',
                de: 'Nein, das ist zum Glück nicht mehr nötig. Seit letztem Jahr gibt es auf unserer Internetseite eine praktische Online-Suche. Dort kann man zuerst ganz bequem von zu Hause nachsehen, ob der verlorene Gegenstand schon bei uns liegt.',
                marks: [
                  ['nicht mehr nötig', 'clue'],
                  ['Dort kann man zuerst ganz bequem von zu Hause nachsehen, ob der verlorene Gegenstand schon bei uns liegt.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und wenn ich meine Sachen abhole – wie hoch sind eigentlich die Gebühren im Fundbüro? Kostet das immer mindestens zehn Euro?',
                marks: [
                  ['immer mindestens zehn Euro?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Zimmermann',
                gender: 'male',
                de: 'Nein, keineswegs! Für einfache Dinge unter 25 Euro Wert – zum Beispiel einen normalen Regenschirm oder eine Trinkflasche – bezahlen Sie gar nichts. Erst bei wertvolleren Gegenständen wie Handys oder Fahrrädern nehmen wir eine kleine Gebühr ab 5 Euro.',
                marks: [
                  ['Für einfache Dinge unter 25 Euro Wert – zum Beispiel einen normalen Regenschirm oder eine Trinkflasche – bezahlen Sie gar nichts.', 'answer'],
                  ['eine kleine Gebühr ab 5 Euro', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und wie lange bleiben die gefundenen Sachen bei Ihnen im Lager, wenn sich niemand meldet?',
                marks: [
                  ['wie lange bleiben die gefundenen Sachen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Zimmermann',
                gender: 'male',
                de: 'Das ist gesetzlich genau geregelt: Wir bewahren jedes Fundstück genau sechs Monate lang auf. Wenn nach einem halben Jahr niemand danach fragt, darf der ehrliche Finder den Gegenstand oft behalten – oder die Sache kommt zu unserer Herbst-Versteigerung.',
                marks: [
                  ['Wir bewahren jedes Fundstück genau sechs Monate lang auf.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Stichwort Versteigerung im Oktober! Da stehen ja immer viele Leute Schlange. Kann man dort eigentlich nur gebrauchte Fahrräder kaufen?',
                marks: [
                  ['nur gebrauchte Fahrräder kaufen?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Zimmermann',
                gender: 'male',
                de: 'Unsere Fahrräder sind natürlich am beliebtesten, aber es gibt bei Weitem nicht nur Räder! Auf der Versteigerung verkaufen wir auch Armbanduhren, Kameras, Gitarren, Kinderwagen und gute Reisekoffer zu sehr günstigen Preisen.',
                marks: [
                  ['aber es gibt bei Weitem nicht nur Räder!', 'answer'],
                  ['Armbanduhren, Kameras, Gitarren, Kinderwagen und gute Reisekoffer', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Die meisten verlorenen Sachen werden im Winter im Fundbüro abgegeben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vermutungs-Korrektur (Winter vs. Sommer)',
                  en: 'Common-myth correction trap (winter vs. summer)',
                  ne: 'गलत अनुमान सच्याइने जाल (जाडो बनाम गर्मी)',
                },
                evidence: 'Viele Leute denken das wegen der Handschuhe und Schals, aber tatsächlich ist der Sommer unsere vollste Zeit!',
                explain: {
                  en: 'People assume winter is busiest, but Herr Zimmermann corrects the host: summer ("der Sommer") is actually their busiest season. So the statement is Falsch.',
                  ne: 'धेरैले जाडोमा धेरै सामान हराउँछ भन्ने सोच्छन्, तर हेर सिमरमानले गर्मी मौसम ("der Sommer") नै सबैभन्दा व्यस्त समय हुने बताउँछन्। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Wer einen Gegenstand verloren hat, kann zuerst im Internet nachschauen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Paar („Online-Suche“ = „im Internet“)',
                  en: 'Online-search synonym match',
                  ne: 'समानार्थी मिलान (अनलाइन खोज = इन्टरनेटमा हेर्ने)',
                },
                evidence: 'Seit letztem Jahr gibt es auf unserer Internetseite eine praktische Online-Suche. Dort kann man zuerst ganz bequem von zu Hause nachsehen, ob der verlorene Gegenstand schon bei uns liegt.',
                explain: {
                  en: 'He says there is an online search tool on their website so you can check from home first before going to the counter. Statement is Richtig.',
                  ne: 'उनी भन्छन् कि वेबसाइटमा अनलाइन खोज्ने सुविधा छ, त्यसैले काउन्टरमा जानुअघि घरैबाट इन्टरनेटमा हेर्न मिल्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Das Abholen von verlorenen Sachen kostet immer mindestens zehn Euro.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Absolut-Wort-Falle („immer mindestens 10 €“ vs. „gar nichts“)',
                  en: 'Extreme-word fee trap ("always at least 10 €")',
                  ne: '"सधैँ कम्तीमा १० युरो" बनाम "निःशुल्क" को जाल',
                },
                evidence: 'Für einfache Dinge unter 25 Euro Wert – zum Beispiel einen normalen Regenschirm oder eine Trinkflasche – bezahlen Sie gar nichts.',
                explain: {
                  en: 'Small items worth under 25 euros cost nothing at all ("gar nichts"), and fees for pricier items start at 5 euros — not 10 euros. Statement is Falsch.',
                  ne: '२५ युरोभन्दा कम मूल्यका सामान्य सामान लिन कुनै शुल्क लाग्दैन ("gar nichts"), र महँगो सामानमा पनि ५ युरोबाट मात्र सुरु हुन्छ। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Das Fundbüro hebt gefundene Gegenstände ein halbes Jahr lang auf.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeit-Paraphrase („sechs Monate“ = „ein halbes Jahr“)',
                  en: 'Time paraphrase (6 months = half a year)',
                  ne: 'समय समानार्थी (६ महिना = आधा वर्ष)',
                },
                evidence: 'Wir bewahren jedes Fundstück genau sechs Monate lang auf.',
                explain: {
                  en: '"Aufbewahren" matches "aufheben" (keep/store), and "sechs Monate" equals "ein halbes Jahr" (half a year). Statement is Richtig.',
                  ne: '"aufbewahren" र "aufheben" दुवैको अर्थ सुरक्षित राख्नु हो, अनि "sechs Monate" भनेको आधा वर्ष ("ein halbes Jahr") हो। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Bei der großen Versteigerung im Herbst kann man nur Fahrräder kaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einschränkungs-Falle („nur Fahrräder“ vs. „nicht nur Räder“)',
                  en: 'Restriction trap ("only bikes" vs. "not only bikes")',
                  ne: '"साइकल मात्र" बनाम अरू सामान पनि पाइने जाल',
                },
                evidence: 'Unsere Fahrräder sind natürlich am beliebtesten, aber es gibt bei Weitem nicht nur Räder! Auf der Versteigerung verkaufen wir auch Armbanduhren, Kameras, Gitarren, Kinderwagen und gute Reisekoffer zu sehr günstigen Preisen.',
                explain: {
                  en: 'Bikes are the most popular item, but Herr Zimmermann stresses "nicht nur Räder" — they also auction watches, cameras, guitars, strollers, and suitcases. Statement is Falsch.',
                  ne: 'साइकल सबैभन्दा लोकप्रिय भए पनि "nicht nur Räder" (साइकल मात्र होइन) भनी घडी, क्यामेरा, गिटार र सुटकेस पनि लिलामीमा पाइने बताउँछन्। त्यसैले Falsch हुन्छ।',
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
          prompt: 'Wie lange wohnt Lakshmi schon in Münster?',
          options: [
            { key: 'a', label: 'a', text: 'Seit drei Tagen.' },
            { key: 'b', label: 'b', text: 'Seit zwei Wochen.' },
            { key: 'c', label: 'c', text: 'Seit einem Jahr.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein erster Besuch im Bürgeramt – und warum es am Ende ganz einfach war',
            subhead: 'Stadtblog „Neu in Münster“ · von Lakshmi Shrestha · 9. Oktober',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 20 Jahre alt, komme aus Kathmandu und wohne seit zwei Wochen in einer kleinen WG in Münster. Weil man in Deutschland seine neue Adresse innerhalb von zwei Wochen im Bürgeramt anmelden muss, wollte ich eigentlich einfach am Montagmorgen ohne Termin hingehen. Zum Glück hat mich mein Mitbewohner Fabian vorher gewarnt: Ohne vorherigen Online-Termin bekommt man im Bürgeramt Münster gar keine Wartenummer.',
                marks: [
                  ['seit zwei Wochen', 'clue'],
                  ['am Montagmorgen ohne Termin hingehen', 'trap'],
                  ['Ohne vorherigen Online-Termin bekommt man im Bürgeramt Münster gar keine Wartenummer.', 'answer'],
                ],
              },
              {
                de: 'Als ich auf der Internetseite der Stadt nachgeschaut habe, war ich erst etwas schockiert, denn alle Termine für die nächsten drei Wochen waren schon vergeben. Da hat mir meine Freundin Maren aus dem Deutschkurs einen tollen Trick verraten: Jeden Morgen genau um 7:30 Uhr stellt das Bürgeramt abgesagte Termine wieder ins Internet. Ich habe am Mittwoch pünktlich um halb acht geklickt und sofort einen freien Platz für Freitag um 10:15 Uhr bekommen!',
                marks: [
                  ['alle Termine für die nächsten drei Wochen waren schon vergeben', 'trap'],
                  ['Jeden Morgen genau um 7:30 Uhr stellt das Bürgeramt abgesagte Termine wieder ins Internet.', 'answer'],
                ],
              },
              {
                de: 'Am Abend vor dem Termin habe ich einen ordentlichen Ordner mit allen Papieren gepackt. Viele neue Bewohner denken, dass der Mietvertrag für die Anmeldung reicht, aber das stimmt nicht. Neben meinem Reisepass brauchte ich unbedingt die unterschriebene Wohnungsgeberbestätigung von meiner Vermieterin Frau Hofer. Gut, dass ich sie schon eine Woche vorher freundlich danach gefragt hatte!',
                marks: [
                  ['Mietvertrag für die Anmeldung reicht, aber das stimmt nicht', 'trap'],
                  ['die unterschriebene Wohnungsgeberbestätigung von meiner Vermieterin Frau Hofer', 'answer'],
                ],
              },
              {
                de: 'Am Freitagmorgen war ich ziemlich nervös, weil mein Deutsch noch auf A2-Niveau ist. Im Wartebereich musste ich zum Glück nur zehn Minuten warten, bis meine Nummer auf dem großen Bildschirm erschien. Der Mitarbeiter im Büro, Herr Vogt, sprach sehr langsam und deutlich und fragte zwischendurch, ob ich alles gut verstehe. Nach acht Minuten hielt ich meine Meldebestätigung in der Hand – und die Anmeldung kostete keinen einzigen Cent!',
                marks: [
                  ['nur zehn Minuten warten', 'clue'],
                  ['sprach sehr langsam und deutlich', 'answer'],
                  ['die Anmeldung kostete keinen einzigen Cent!', 'answer'],
                ],
              },
              {
                de: 'Nach dem Termin bin ich noch fünf Minuten weiter zum Kulturbüro gelaufen, weil man in Münster als Neubürgerin ein schönes Willkommensgeschenk bekommt: Gegen Vorlage der frischen Meldebestätigung erhält man einen Gutschein für einen kostenlosen Museumspass für drei Monate! Jetzt freue ich mich schon auf regnerische Sonntage im Stadtmuseum.',
                marks: [
                  ['Gegen Vorlage der frischen Meldebestätigung erhält man einen Gutschein für einen kostenlosen Museumspass für drei Monate!', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum ist Lakshmi am Montagmorgen nicht einfach zum Bürgeramt gegangen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil das Bürgeramt montags geschlossen ist.' },
              { key: 'b', label: 'b', text: 'Weil sie erst online einen Termin buchen musste.' },
              { key: 'c', label: 'c', text: 'Weil sie am Montag ihren Sprachkurs hatte.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Plan-vs.-Regel-Falle („wollte“ vs. „Ohne Online-Termin“)',
              en: 'Walk-in plan vs. booking-rule trap',
              ne: 'सीधै जाने सोच र अनलाइन अपोइन्टमेन्ट नियमको जाल',
            },
            evidence: 'Ohne vorherigen Online-Termin bekommt man im Bürgeramt Münster gar keine Wartenummer.',
            explain: {
              en: 'Lakshmi planned to walk in on Monday morning, but Fabian warned her that you cannot even get a waiting number without booking an appointment online first (b).',
              ne: 'लक्ष्मी सोमबार बिहान सीधै जाने सोचमा थिइन्, तर फाबियानले पहिले अनलाइन अपोइन्टमेन्ट नलिई पर्खने नम्बर नै पाइँदैन भनेर सचेत गराए (b)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wie hat Lakshmi schließlich schnell einen Termin bekommen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hat morgens um 7:30 Uhr nach abgesagten Terminen geschaut.' },
              { key: 'b', label: 'b', text: 'Sie hat beim Bürgeramt angerufen und lange gewartet.' },
              { key: 'c', label: 'c', text: 'Ihr Mitbewohner Fabian hat ihr seinen Termin gegeben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Lösungsweg-Prüfung (Maren-Tipp um 7:30 Uhr)',
              en: 'Appointment-trick detail check',
              ne: 'छिटो अपोइन्टमेन्ट पाउने उपाय पहिचान',
            },
            evidence: 'Jeden Morgen genau um 7:30 Uhr stellt das Bürgeramt abgesagte Termine wieder ins Internet.',
            explain: {
              en: 'Following Maren’s tip, Lakshmi checked the city website at 7:30 a.m. when cancelled appointments are released online, and immediately grabbed a Friday slot (a).',
              ne: 'मारेनको सुझावअनुसार लक्ष्मीले बिहान ठीक ७:३० बजे रद्द भएका अपोइन्टमेन्ट अनलाइनमा हेरिन् र तुरुन्तै शुक्रबारको समय पाइन् (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Welches Papier hat Frau Hofer für Lakshmi unterschrieben?',
            options: [
              { key: 'a', label: 'a', text: 'Einen neuen Mietvertrag.' },
              { key: 'b', label: 'b', text: 'Eine Einladung fürs Stadtmuseum.' },
              { key: 'c', label: 'c', text: 'Die Wohnungsgeberbestätigung.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Dokumenten-Verwechslung (Mietvertrag vs. Bestätigung)',
              en: 'Rental-contract vs. landlord-form trap',
              ne: 'भाडा सम्झौता र घरबेटी प्रमाणपत्र झुक्किने जाल',
            },
            evidence: 'Neben meinem Reisepass brauchte ich unbedingt die unterschriebene Wohnungsgeberbestätigung von meiner Vermieterin Frau Hofer.',
            explain: {
              en: 'The blog explicitly warns that a rental contract is not enough ("das stimmt nicht") — she needed the signed landlord confirmation ("Wohnungsgeberbestätigung") from Frau Hofer (c).',
              ne: 'ब्लगमा भाडा सम्झौता मात्र पुग्दैन भनेर स्पष्ट लेखिएको छ — उनलाई घरबेटी फ्राउ होफरले हस्ताक्षर गरेको "Wohnungsgeberbestätigung" चाहियो (c)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Wie war der Termin im Bürgeramt für Lakshmi?',
            options: [
              { key: 'a', label: 'a', text: 'Sie musste fast eine Stunde warten und 15 Euro bezahlen.' },
              { key: 'b', label: 'b', text: 'Der Mitarbeiter war freundlich und die Anmeldung war kostenlos.' },
              { key: 'c', label: 'c', text: 'Sie durfte nur Englisch sprechen, weil es zu schnell ging.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Paraphrase („keinen einzigen Cent“ = „kostenlos“)',
              en: 'Paraphrase check ("not a single cent" = free)',
              ne: 'समानार्थी जाँच ("एक सेन्ट पनि लागेन" = निःशुल्क)',
            },
            evidence: 'Der Mitarbeiter im Büro, Herr Vogt, sprach sehr langsam und deutlich und fragte zwischendurch, ob ich alles gut verstehe. Nach acht Minuten hielt ich meine Meldebestätigung in der Hand – und die Anmeldung kostete keinen einzigen Cent!',
            explain: {
              en: 'She waited only 10 minutes, Herr Vogt spoke slowly and clearly, and registration cost nothing ("keinen einzigen Cent") (b).',
              ne: 'उनले १० मिनेट मात्र कुर्नुपर्‍यो, हेर फोग्टले बिस्तारै र स्पष्ट बोल्नुभयो, अनि दर्ता पूरै निःशुल्क ("keinen einzigen Cent") थियो (b)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was bekommt man als neuer Bürger in Münster mit der Meldebestätigung?',
            options: [
              { key: 'a', label: 'a', text: 'Eine kostenlose Monatskarte für den Bus.' },
              { key: 'b', label: 'b', text: 'Einen kostenlosen Deutschkurs im Rathaus.' },
              { key: 'c', label: 'c', text: 'Einen Gutschein für drei Monate freien Eintritt ins Museum.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Willkommensgeschenk-Prüfung (Museumspass für 3 Monate)',
              en: 'New-resident welcome gift check',
              ne: 'नयाँ बासिन्दाले पाउने उपहार जाँच',
            },
            evidence: 'Gegen Vorlage der frischen Meldebestätigung erhält man einen Gutschein für einen kostenlosen Museumspass für drei Monate!',
            explain: {
              en: 'Showing the fresh registration certificate at the culture office gives newcomers a voucher for a free 3-month City Museum pass (c).',
              ne: 'ताजा ठेगाना दर्ता प्रमाणपत्र देखाउँदा सांस्कृतिक कार्यालयले तीन महिनाको निःशुल्क म्युजियम पासको भौचर दिन्छ (c)।',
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
          'Lesen Sie die Informationstafel im Stadthaus Mitte und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie haben im Bus Ihren Rucksack verloren. Wohin gehen Sie im Stadthaus?',
          options: [
            { key: 'a', label: 'a', text: 'Ins Erdgeschoss.' },
            { key: 'b', label: 'b', text: 'In den 1. Stock.' },
            { key: 'c', label: 'c', text: 'In den 3. Stock.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Stadthaus Mitte · Wegweiser für Bürgerinnen und Bürger',
            subhead: 'Öffnungszeiten: Mo, Di, Mi 8:00–15:00 Uhr · Do 8:00–18:00 Uhr · Fr 8:00–12:30 Uhr · Sa & So geschlossen',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Wartezone & Service: Fotoautomat für biometrische Passfotos (6 Euro – Zahlung nur mit Karte oder Münzen, keine Geldscheine!), Kopierer (0,20 Euro pro Seite), Schließfächer für große Taschen und barrierefreie Toiletten.',
                marks: [
                  ['Fotoautomat für biometrische Passfotos (6 Euro – Zahlung nur mit Karte oder Münzen, keine Geldscheine!)', 'answer'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Information & Empfang (Schalter A), städtisches Fundbüro (Zimmer 004: Mo–Do 9:00–13:00 Uhr, Fr geschlossen!), Annahmestelle für Behördenpost sowie Ausgabe von fertigen Reisepässen (Schalter B, Abholung ohne Termin möglich).',
                marks: [
                  ['städtisches Fundbüro (Zimmer 004: Mo–Do 9:00–13:00 Uhr, Fr geschlossen!)', 'answer'],
                  ['Ausgabe von fertigen Reisepässen (Schalter B, Abholung ohne Termin möglich)', 'answer'],
                ],
              },
              {
                de: '1. Stock: Bürgeramt – Anmeldung und Ummeldung der Wohnung (Zimmer 101–115, nur mit vorherigem Online-Termin!), Ausstellung von Meldebestätigungen sowie Anträge für neue Personalausweise und Reisepässe.',
                marks: [
                  ['nur mit vorherigem Online-Termin!', 'trap'],
                  ['Anträge für neue Personalausweise und Reisepässe', 'trap'],
                ],
              },
              {
                de: '2. Stock: Kulturbüro & Freizeit – Verkauf des Münster-Museumspasses (Jahreskarte 30 Euro, für Studierende und Rentner 18 Euro), Ausgabe von kostenlosen Stadtplänen und Anmeldung für Stadtführungen (Zimmer 210).',
                marks: [
                  ['Verkauf des Münster-Museumspasses (Jahreskarte 30 Euro, für Studierende und Rentner 18 Euro)', 'clue'],
                ],
              },
              {
                de: '3. Stock: Familien- und Sozialberatung – kostenlose Hilfe beim Ausfüllen von Formularen und Anträgen (jeden Dienstag und Donnerstag von 14:00 bis 17:00 Uhr), Kinder-Spielecke und kleine Cafeteria (Mo–Do bis 14:30 Uhr).',
                marks: [
                  ['kostenlose Hilfe beim Ausfüllen von Formularen und Anträgen (jeden Dienstag und Donnerstag von 14:00 bis 17:00 Uhr)', 'answer'],
                ],
              },
              {
                de: 'Wichtige Hinweise: Die Bezahlung an allen Schaltern und in den Büros erfolgt ausschließlich mit EC-Karte oder Kreditkarte – Bargeld wird in den Büros nicht angenommen (einzige Ausnahme: Fotoautomat im UG). Bitte schalten Sie Ihr Handy im Wartebereich lautlos. Hunde dürfen das Stadthaus leider nicht betreten (Ausnahme: Assistenzhunde).',
                marks: [
                  ['ausschließlich mit EC-Karte oder Kreditkarte – Bargeld wird in den Büros nicht angenommen', 'answer'],
                  ['Fotoautomat im UG', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten im Untergeschoss am Fotoautomaten Passfotos machen und haben nur einen 10-Euro-Schein dabei. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können mit dem 10-Euro-Schein am Automaten bezahlen.' },
              { key: 'b', label: 'b', text: 'Der Automat nimmt keine Geldscheine, nur Karte oder Münzen.' },
              { key: 'c', label: 'c', text: 'Passfotos sind im Stadthaus komplett kostenlos.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Klammer-Hinweis-Falle („keine Geldscheine!“)',
              en: 'Bracketed payment-rule trap ("no banknotes")',
              ne: 'कोष्ठकभित्रको भुक्तानी नियमको जाल ("नोट चल्दैन")',
            },
            evidence: 'Fotoautomat für biometrische Passfotos (6 Euro – Zahlung nur mit Karte oder Münzen, keine Geldscheine!)',
            explain: {
              en: 'The photo booth costs 6 euros and explicitly accepts only cards or coins — no banknotes ("keine Geldscheine!"), so a 10-euro bill will not work (b).',
              ne: 'फोटो मेसिनमा ६ युरो लाग्छ र कार्ड वा सिक्का मात्र चल्छ, कागजी नोट ("keine Geldscheine!") चल्दैन। त्यसैले १० युरोको नोट चल्दैन (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Ihr neuer Reisepass ist fertig und Sie wollen ihn heute abholen. Was müssen Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sie gehen einfach ohne Termin zu Schalter B im Erdgeschoss.' },
              { key: 'b', label: 'b', text: 'Sie müssen zuerst online einen Termin für den 1. Stock buchen.' },
              { key: 'c', label: 'c', text: 'Sie können fertige Pässe nur am Donnerstag abholen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Beantragen-vs.-Abholen-Falle (1. Stock vs. EG)',
              en: 'Applying vs. picking up passport trap',
              ne: 'निवेदन दिने र तयार पासपोर्ट लिने तला झुक्किने जाल',
            },
            evidence: 'Ausgabe von fertigen Reisepässen (Schalter B, Abholung ohne Termin möglich).',
            explain: {
              en: 'You only need an online appointment on the 1st floor to apply for a passport. Picking up a finished passport happens on the ground floor at Counter B with no appointment (a).',
              ne: 'नयाँ पासपोर्टको निवेदन दिन मात्र पहिलो तलामा अनलाइन अपोइन्टमेन्ट चाहिन्छ। तयार भएको पासपोर्ट भुइँतलाको काउन्टर B बाट बिना अपोइन्टमेन्ट लिन मिल्छ (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie möchten am Freitagvormittag um 10 Uhr im Fundbüro nach Ihrer verlorenen Brille fragen. Was erfahren Sie auf der Tafel?',
            options: [
              { key: 'a', label: 'a', text: 'Das Fundbüro ist im 1. Stock neben dem Bürgeramt.' },
              { key: 'b', label: 'b', text: 'Das Fundbüro hat freitags bis 12:30 Uhr geöffnet.' },
              { key: 'c', label: 'c', text: 'Das Fundbüro ist am Freitag geschlossen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kopfzeilen-vs.-Zimmer-Zeiten-Falle',
              en: 'Building hours vs. office-specific hours trap',
              ne: 'भवनको समय र विशेष कोठाको समय फरक हुने जाल',
            },
            evidence: 'städtisches Fundbüro (Zimmer 004: Mo–Do 9:00–13:00 Uhr, Fr geschlossen!)',
            explain: {
              en: 'Even though the Stadthaus itself is open until 12:30 on Fridays, the lost-and-found office in Room 004 clearly warns "Fr geschlossen!" (c).',
              ne: 'भवन शुक्रबार १२:३० सम्म खुले पनि भुइँतलाको कोठा ००४ मा रहेको फन्डब्युरोमा "Fr geschlossen!" (शुक्रबार बन्द) स्पष्ट लेखिएको छ (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie studieren und möchten im 2. Stock den Jahres-Museumspass kaufen. Wie bezahlen Sie die 18 Euro?',
            options: [
              { key: 'a', label: 'a', text: 'Mit EC-Karte oder Kreditkarte.' },
              { key: 'b', label: 'b', text: 'Nur mit Bargeld direkt in Zimmer 210.' },
              { key: 'c', label: 'c', text: 'Mit einem Gutschein aus der Cafeteria.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Querverweis-Falle (2. Stock + „Wichtige Hinweise“)',
              en: 'Cross-section payment rule check',
              ne: 'दुई अनुच्छेद जोडेर नियम जाँच्ने जाल',
            },
            evidence: 'Die Bezahlung an allen Schaltern und in den Büros erfolgt ausschließlich mit EC-Karte oder Kreditkarte – Bargeld wird in den Büros nicht angenommen',
            explain: {
              en: 'The "Wichtige Hinweise" note states that all counters and offices accept only debit ("EC-Karte") or credit cards — cash is not accepted in the offices (a).',
              ne: '"Wichtige Hinweise" मा सबै काउन्टर र अफिसमा EC-कार्ड वा क्रेडिट कार्ड मात्र चल्छ, नगद लिइँदैन भनिएको छ (a)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie brauchen Hilfe beim Ausfüllen eines Antrags. Wann können Sie im 3. Stock zur Beratung kommen?',
            options: [
              { key: 'a', label: 'a', text: 'Jeden Vormittag von 8:00 bis 12:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Am Dienstag- und Donnerstagnachmittag.' },
              { key: 'c', label: 'c', text: 'Am Samstag von 14:00 bis 17:00 Uhr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Beratungszeiten-Abgleich (Di & Do 14–17 Uhr)',
              en: 'Specific counseling-hours lookup',
              ne: 'सल्लाह सेवाको निश्चित दिन र समय मिलान',
            },
            evidence: 'kostenlose Hilfe beim Ausfüllen von Formularen und Anträgen (jeden Dienstag und Donnerstag von 14:00 bis 17:00 Uhr)',
            explain: {
              en: 'Form-filling help on the 3rd floor is offered every Tuesday and Thursday from 14:00 to 17:00 — that is Tuesday and Thursday afternoon (b).',
              ne: 'तेस्रो तलामा फारम भर्न सघाउने सेवा हरेक मङ्गलबार र बिहीबार दिउँसो १४:०० देखि १७:०० बजेसम्म चल्छ (b)।',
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
          'Lesen Sie die E-Mail und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Warum schreibt das Kulturbüro diese E-Mail an Frau Shrestha?',
          options: [
            { key: 'a', label: 'a', text: 'Weil ihr Museumspass nächste Woche abläuft.' },
            { key: 'b', label: 'b', text: 'Weil es wichtige Informationen zum Museumspass gibt.' },
            { key: 'c', label: 'c', text: 'Weil sie einen Termin im Bürgeramt verpasst hat.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihr neuer Münster-Museumspass: Vorteile, Sonderabend & wichtige Änderung',
            subhead: 'Von: service@kulturbuero-muenster.de · An: Lakshmi Shrestha',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, herzlichen Dank, dass Sie Ihren Münster-Museumspass aktiviert haben! Mit dieser Karte haben Sie ab sofort freien Eintritt in alle fünf städtischen Museen sowie in die Stadtbibliothek. Bitte denken Sie daran, beim Besuch immer Ihren Lichtbildausweis mitzubringen, denn der Pass gilt nur für Sie persönlich und darf nicht an Freunde oder Familienmitglieder weitergegeben werden.',
                marks: [
                  ['freien Eintritt in alle fünf städtischen Museen', 'clue'],
                  ['der Pass gilt nur für Sie persönlich und darf nicht an Freunde oder Familienmitglieder weitergegeben werden.', 'answer'],
                ],
              },
              {
                de: 'Eine wichtige Änderung für diesen Monat: Das Stadtmuseum am Prinzipalmarkt wird vom 14. bis 21. November renoviert und bekommt eine neue Beleuchtung. In dieser einen Woche bleibt das Stadtmuseum geschlossen. Alle anderen vier Museen – darunter das Naturkundemuseum und das Kunsthaus – sind aber wie immer von Dienstag bis Sonntag (10:00–18:00 Uhr) für Sie geöffnet.',
                marks: [
                  ['In dieser einen Woche bleibt das Stadtmuseum geschlossen.', 'trap'],
                  ['Alle anderen vier Museen – darunter das Naturkundemuseum und das Kunsthaus – sind aber wie immer von Dienstag bis Sonntag (10:00–18:00 Uhr) für Sie geöffnet.', 'answer'],
                ],
              },
              {
                de: 'Als kleines Dankeschön laden wir alle Inhaberinnen und Inhaber eines Museumspasses am Freitag, dem 24. November, zu unserem „Langen Museumsabend“ ins frisch renovierte Stadtmuseum ein! Von 18:00 bis 21:30 Uhr gibt es kostenlose Kurzführungen in einfachem Deutsch und warme Getränke im Innenhof. An diesem besonderen Abend dürfen Sie außerdem eine Begleitperson gratis mitbringen!',
                marks: [
                  ['Von 18:00 bis 21:30 Uhr', 'trap'],
                  ['An diesem besonderen Abend dürfen Sie außerdem eine Begleitperson gratis mitbringen!', 'answer'],
                ],
              },
              {
                de: 'Wenn Sie am Langen Museumsabend teilnehmen möchten, antworten Sie bitte bis spätestens Montag, den 20. November, kurz auf diese E-Mail und schreiben Sie, ob Sie allein oder zu zweit kommen. Falls Sie Ihren Museumspass einmal verlieren, melden Sie sich bitte sofort im Kulturbüro (Zimmer 210); eine Ersatzkarte kostet dann 5 Euro. Mit freundlichen Grüßen, Ihr Team vom Kulturbüro Münster',
                marks: [
                  ['antworten Sie bitte bis spätestens Montag, den 20. November, kurz auf diese E-Mail', 'answer'],
                  ['melden Sie sich bitte sofort im Kulturbüro (Zimmer 210); eine Ersatzkarte kostet dann 5 Euro.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Darf Lakshmi ihren Museumspass an ihren Mitbewohner Fabian ausleihen?',
            options: [
              { key: 'a', label: 'a', text: 'Ja, wenn Fabian seinen Studentenausweis zeigt.' },
              { key: 'b', label: 'b', text: 'Ja, aber nur am Wochenende.' },
              { key: 'c', label: 'c', text: 'Nein, der Pass gilt nur für Lakshmi persönlich.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausweis- & Weitergabe-Verbot',
              en: 'Personal-use-only rule check',
              ne: 'आफ्नै लागि मात्र चल्ने नियमको जाँच',
            },
            evidence: 'denn der Pass gilt nur für Sie persönlich und darf nicht an Freunde oder Familienmitglieder weitergegeben werden.',
            explain: {
              en: 'The email makes clear the pass is personal ("gilt nur für Sie persönlich") and may not be passed on to friends or family (c).',
              ne: 'इमेलमा यो पास व्यक्तिगत रूपमा लक्ष्मीको आफ्नै लागि मात्र हो र साथी वा परिवारलाई दिन मिल्दैन भनी स्पष्ट लेखिएको छ (c)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Welche Museen sind vom 14. bis 21. November geöffnet?',
            options: [
              { key: 'a', label: 'a', text: 'Alle Museen außer dem Stadtmuseum.' },
              { key: 'b', label: 'b', text: 'Gar keine Museen, weil alle renoviert werden.' },
              { key: 'c', label: 'c', text: 'Nur das Stadtmuseum am Prinzipalmarkt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Umkehr-Falle (Eins geschlossen vs. Vier offen)',
              en: 'Closed-vs.-open reversal trap',
              ne: 'एउटा बन्द र अरू चार खुला हुने उल्टो जाल',
            },
            evidence: 'In dieser einen Woche bleibt das Stadtmuseum geschlossen. Alle anderen vier Museen – darunter das Naturkundemuseum und das Kunsthaus – sind aber wie immer von Dienstag bis Sonntag (10:00–18:00 Uhr) für Sie geöffnet.',
            explain: {
              en: 'Only the Stadtmuseum is closed for new lighting during that week; all four other museums remain open as usual (a).',
              ne: 'त्यो एक हप्ता सिटी म्युजियम मात्र बत्ती फेर्न बन्द हुन्छ; बाँकी अरू चारवटै म्युजियम सधैँझैँ खुला रहन्छन् (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was ist am „Langen Museumsabend“ am 24. November besonders?',
            options: [
              { key: 'a', label: 'a', text: 'Man kann den Pass dort für 5 Euro verlängern.' },
              { key: 'b', label: 'b', text: 'Man darf eine zweite Person kostenlos mitnehmen.' },
              { key: 'c', label: 'c', text: 'Das Museum bleibt bis Mitternacht geöffnet.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Detail-Verwechslung (5 € Ersatzkarte / 21:30 Uhr)',
              en: 'Cross-paragraph number trap (5 € / 21:30)',
              ne: 'अर्को अनुच्छेदको अङ्क मिसाउने जाल (५ युरो / २१:३०)',
            },
            evidence: 'An diesem besonderen Abend dürfen Sie außerdem eine Begleitperson gratis mitbringen!',
            explain: {
              en: 'The event ends at 21:30 (not midnight) and 5 euros is for a lost card. The special bonus on 24 November is bringing one guest along for free ("eine Begleitperson gratis", b).',
              ne: 'कार्यक्रम २१:३० मै सकिन्छ र ५ युरो त कार्ड हराउँदा लाग्ने शुल्क हो। २४ नोभेम्बरको विशेष सुविधा भनेको एक जना साथी निःशुल्क लैजान पाउनु हो (b)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was soll Lakshmi tun, wenn sie am 24. November kommen möchte?',
            options: [
              { key: 'a', label: 'a', text: 'Bis zum 20. November per E-Mail antworten.' },
              { key: 'b', label: 'b', text: 'Am 24. November einfach eine Karte an der Kasse kaufen.' },
              { key: 'c', label: 'c', text: 'Im Zimmer 210 anrufen und eine Nummer abholen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Frist- & Anmeldeweg-Prüfung',
              en: 'RSVP deadline & channel check',
              ne: 'अन्तिम मिति र दर्ता तरिकाको जाँच',
            },
            evidence: 'Wenn Sie am Langen Museumsabend teilnehmen möchten, antworten Sie bitte bis spätestens Montag, den 20. November, kurz auf diese E-Mail und schreiben Sie, ob Sie allein oder zu zweit kommen.',
            explain: {
              en: 'To join the Long Museum Night, she must reply briefly to the email by Monday, 20 November, stating whether she is coming alone or with a guest (a).',
              ne: 'लङ म्युजियम नाइटमा सहभागी हुन उनले सोमबार २० नोभेम्बरभित्र यही इमेलमा छोटो जवाफ पठाउनुपर्छ (a)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was passiert, wenn man den Museumspass verliert?',
            options: [
              { key: 'a', label: 'a', text: 'Man bekommt im Fundbüro kostenlos einen neuen Pass.' },
              { key: 'b', label: 'b', text: 'Man muss den vollen Jahrespreis noch einmal zahlen.' },
              { key: 'c', label: 'c', text: 'Man bekommt im Kulturbüro für 5 Euro eine Ersatzkarte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verlust-Regel im Schlussabsatz',
              en: 'Lost-card fee check in final paragraph',
              ne: 'अन्तिम अनुच्छेदको कार्ड हराएको नियम',
            },
            evidence: 'Falls Sie Ihren Museumspass einmal verlieren, melden Sie sich bitte sofort im Kulturbüro (Zimmer 210); eine Ersatzkarte kostet dann 5 Euro.',
            explain: {
              en: 'If you lose your pass, report it to the culture office (Room 210) and get a replacement card ("Ersatzkarte") for 5 euros (c).',
              ne: 'पास हराएमा तुरुन्तै सांस्कृतिक कार्यालय (कोठा २१०) मा खबर गर्नुपर्छ; ५ युरोमा नयाँ प्रतिलिपि कार्ड ("Ersatzkarte") पाइन्छ (c)।',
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
          prompt: 'Tobias (22) hat dienstags und freitags vormittags frei und möchte älteren Menschen ehrenamtlich bei Wegen zur Post oder zum Bürgeramt helfen.',
          options: [
            { key: 'a', label: 'a', text: '' },
            { key: 'b', label: 'b', text: '' },
            { key: 'c', label: 'c', text: '' },
            { key: 'd', label: 'd', text: '' },
            { key: 'e', label: 'e', text: '' },
            { key: 'f', label: 'f', text: '' },
            { key: '0', label: '0', text: '' },
          ],
          answer: 'f',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Formular-Lotse im Nachbarschaftstreff Süd',
                de: 'Briefe vom Amt, Mietverträge oder Anträge schwer zu verstehen? Unsere ehrenamtlichen Helferinnen und Helfer erklären offizielle Schreiben in ruhiger Atmosphäre und helfen beim Ausfüllen. Jeden Donnerstag von 16:00 bis 19:00 Uhr in der Hammer Straße 42. Komplett kostenlos, ohne Termin – einfach vorbeikommen!',
                marks: [
                  ['helfen beim Ausfüllen', 'answer'],
                  ['Jeden Donnerstag von 16:00 bis 19:00 Uhr', 'answer'],
                  ['Komplett kostenlos, ohne Termin', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Ehrenamtliche gesucht: Lesepaten für die Stadtbibliothek',
                de: 'Sie lesen gern vor und haben am Mittwochnachmittag (15:00–17:00 Uhr) zwei Stunden Zeit? Für unsere Kinderbibliothek suchen wir freundliche Vorleserinnen und Vorleser für Kinder von 5 bis 8 Jahren. Gute Deutschkenntnisse (mindestens B2) nötig. Als Dankeschön erhalten alle Helfer einen kostenlosen Jahres-Bibliotheksausweis!',
                marks: [
                  ['am Mittwochnachmittag (15:00–17:00 Uhr)', 'answer'],
                  ['freundliche Vorleserinnen und Vorleser für Kinder von 5 bis 8 Jahren', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Paket- & Nachbarschafts-Shop „Ecke Nord“',
                de: 'Tagsüber nicht zu Hause, wenn der Postbote klingelt? Lassen Sie Ihre Pakete einfach kostenlos zu uns in die Nordstraße 19 liefern und holen Sie sie entspannt abends ab! Öffnungszeiten: Mo–Fr 7:30–20:30 Uhr, Sa 9:00–16:00 Uhr. Außerdem verkaufen wir Briefmarken und Verpackungskartons.',
                marks: [
                  ['holen Sie sie entspannt abends ab!', 'answer'],
                  ['Mo–Fr 7:30–20:30 Uhr', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Reparatur-Café „Münster hilft“',
                de: 'Kaffeemaschine kaputt, Toaster streikt oder Hose hat ein Loch? Werfen Sie nichts weg! Jeden zweiten Samstag im Monat von 10:00 bis 14:00 Uhr reparieren wir im Bürgerhaus Ost gemeinsam Elektrogeräte, Kleidung und kleine Möbel. Eintritt frei, Kaffee und Kuchen gegen kleine Spende. (Hinweis: keine Handys und keine Fahrräder!)',
                marks: [
                  ['Samstag im Monat von 10:00 bis 14:00 Uhr', 'trap'],
                  ['(Hinweis: keine Handys und keine Fahrräder!)', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Kostenlose Fahrrad-Codierung der Polizei',
                de: 'Schützen Sie Ihr Fahrrad vor Diebstahl! Am Samstag, dem 18. November (10:00–15:00 Uhr), codieren Beamtinnen und Beamte Ihr Rad kostenlos auf dem Rathausplatz – so kann das Fundbüro ein gestohlenes Rad schnell wiederfinden. Bitte bringen Sie Ihren Personalausweis und die Kaufrechnung für das Fahrrad mit.',
                marks: [
                  ['Schützen Sie Ihr Fahrrad vor Diebstahl!', 'answer'],
                  ['so kann das Fundbüro ein gestohlenes Rad schnell wiederfinden.', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Begleitdienst für Senioren „Zeit schenken“',
                de: 'Viele ältere Menschen in unserem Viertel schaffen den Weg zum Arzt, zur Post oder zum Bürgeramt nicht mehr allein. Wir suchen zuverlässige Freiwillige ab 18 Jahren, die ein- bis zweimal pro Woche am Vormittag begleiten und beim Einkaufen helfen. Fahrtkosten werden von der Stadt bezahlt.',
                marks: [
                  ['zuverlässige Freiwillige ab 18 Jahren', 'clue'],
                  ['am Vormittag begleiten', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Gül arbeitet täglich bis 19 Uhr im Krankenhaus und verpasst immer den Postboten. Sie sucht eine Stelle, wo sie ihre Pakete am späten Abend abholen kann.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Öffnungszeiten-Passung (nach 19 Uhr bis 20:30 Uhr)',
              en: 'Late-evening parcel pickup match',
              ne: 'राति १९ बजेपछि पार्सल लिन मिल्ने समय मिलान',
            },
            evidence: 'Lassen Sie Ihre Pakete einfach kostenlos zu uns in die Nordstraße 19 liefern und holen Sie sie entspannt abends ab! Öffnungszeiten: Mo–Fr 7:30–20:30 Uhr',
            explain: {
              en: 'Ad (c) lets Gül have parcels delivered to the neighborhood shop and pick them up after her shift ends at 19:00, since it stays open until 20:30 Mon–Fri.',
              ne: 'विज्ञापन (c) मा गुलले आफ्नो पार्सल त्यहाँ मगाएर ड्युटी सकेपछि राति २०:३० सम्म आरामले लिन सक्छिन्।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Philipp hat ein neues E-Bike gekauft und möchte es gegen Diebstahl sichern lassen, damit das Fundbüro es im Notfall schnell zuordnen kann.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Schutz- & Fundbüro-Passung',
              en: 'Anti-theft coding & lost-and-found match',
              ne: 'चोरी सुरक्षा र फन्डब्युरो पहिचान मिलान',
            },
            evidence: 'Schützen Sie Ihr Fahrrad vor Diebstahl! Am Samstag, dem 18. November (10:00–15:00 Uhr), codieren Beamtinnen und Beamte Ihr Rad kostenlos auf dem Rathausplatz – so kann das Fundbüro ein gestohlenes Rad schnell wiederfinden.',
            explain: {
              en: 'Ad (e) offers free police bike coding so a stolen bike can be quickly matched back to its owner by the lost-and-found office.',
              ne: 'विज्ञापन (e) मा प्रहरीले निःशुल्क साइकल कोडिङ गरिदिन्छ, जसले गर्दा हराएको वा चोरी भएको साइकल फन्डब्युरोले तुरुन्तै पहिचान गर्न सक्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Lakshmi hat einen komplizierten Brief von der Stadt bekommen und braucht am Donnerstagnachmittag kostenlos Hilfe beim Ausfüllen eines Formulars.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Tag-, Thema- & Kostenlos-Treffer',
              en: 'Thursday, official-letter & free-help match',
              ne: 'बिहीबार, सरकारी चिठी र निःशुल्क सहयोग मिलान',
            },
            evidence: 'Unsere ehrenamtlichen Helferinnen und Helfer erklären offizielle Schreiben in ruhiger Atmosphäre und helfen beim Ausfüllen. Jeden Donnerstag von 16:00 bis 19:00 Uhr in der Hammer Straße 42. Komplett kostenlos',
            explain: {
              en: 'Ad (a) matches every detail: free help explaining official city letters and filling out forms, every Thursday afternoon from 16:00 to 19:00.',
              ne: 'विज्ञापन (a) सबै कुरामा मिल्छ: सरकारी चिठी बुझ्न र फारम भर्न हरेक बिहीबार दिउँसो १६:००–१९:०० बजेसम्म पूरै निःशुल्क सहयोग पाइन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Heike möchte am Samstag im Reparatur-Café das kaputte Display ihres Smartphones reparieren lassen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Treffer-Falle („keine Handys“ in Klammern)',
              en: 'No-match "0" trap ("no phones" note in brackets)',
              ne: 'कुनै नमिलेको "0" जाल (कोष्ठकमा "मोबाइल हुँदैन")',
            },
            evidence: '(Hinweis: keine Handys und keine Fahrräder!)',
            explain: {
              en: 'Ad (d) is a Saturday repair café for appliances, clothes, and small furniture, but explicitly excludes mobile phones ("keine Handys"). So no ad fits (0).',
              ne: 'विज्ञापन (d) शनिबारको मर्मत क्याफे भए पनि कोष्ठकभित्र मोबाइल ("keine Handys") मर्मत नहुने स्पष्ट लेखिएको छ। त्यसैले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Herr Weber ist Rentner, spricht sehr gut Deutsch und möchte am Mittwochnachmittag ehrenamtlich kleinen Kindern in der Bibliothek vorlesen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ehrenamt-, Zeit- & Sprach-Passung',
              en: 'Volunteer reading & Wednesday-afternoon match',
              ne: 'स्वयंसेवी कथा वाचन र बुधबार दिउँसो मिलान',
            },
            evidence: 'Sie lesen gern vor und haben am Mittwochnachmittag (15:00–17:00 Uhr) zwei Stunden Zeit? Für unsere Kinderbibliothek suchen wir freundliche Vorleserinnen und Vorleser für Kinder von 5 bis 8 Jahren.',
            explain: {
              en: 'Ad (b) looks for volunteer readers with strong German on Wednesday afternoons (15:00–17:00) for children aged 5 to 8 at the city library.',
              ne: 'विज्ञापन (b) मा बुधबार दिउँसो (१५:००–१७:००) सिटी लाइब्रेरीमा ५–८ वर्षका बालबालिकालाई कथा पढेर सुनाउने स्वयंसेवक खोजिएको छ।',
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
          'Ihr Mitbewohner Fabian hat Sie gebeten, heute Nachmittag sein Paket bei der Postfiliale Süd abzuholen und danach zusammen einen Kaffee zu trinken. Sie warten aber noch lange im Bürgeramt. Schreiben Sie eine SMS an Fabian (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, warum Sie das Paket noch nicht abholen können.',
            en: 'Write why you cannot pick up the parcel yet.',
            ne: 'तपाईं अहिले नै पार्सल किन लिन सक्नुहुन्न भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Sagen Sie, wann Sie wahrscheinlich zur Post gehen.',
            en: 'Say when you will probably go to the post office.',
            ne: 'तपाईं लगभग कति बजे हुलाकमा जानुहुन्छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie eine neue Uhrzeit und einen Treffpunkt für den Kaffee vor.',
            en: 'Suggest a new time and meeting spot for coffee.',
            ne: 'कफी पिउन भेट्ने नयाँ समय र ठाउँ प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: why you are delayed at the Bürgeramt, when you expect to reach the post office, and both a new time and meeting spot.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: नागरिक कार्यालयमा ढिलो हुनुको कारण, हुलाक जाने अनुमानित समय, र भेट्ने नयाँ समय तथा ठाउँ दुवै।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use natural friendly SMS style for a roommate ("Hallo Fabian,", "dein Paket", "LG Lakshmi").',
            ne: 'रुममेटलाई पठाउने स्वाभाविक अनौपचारिक SMS शैली ("Hallo Fabian,", "dein Paket", "LG Lakshmi") चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the verb at the end after "weil", keep sentences crisp and clear, and stay close to 25–35 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा राख्नुहोस्, वाक्य सफा राख्नुहोस् र करिब २५–३५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Fabian,\nich kann dein Paket leider noch nicht holen, weil es im Bürgeramt heute sehr voll ist. Ich gehe um 16:30 Uhr zur Post. Treffen wir uns um 17 Uhr am Bahnhofscafé?\nLG Lakshmi',
          marks: [
            ['Hallo Fabian,', 'clue'],
            ['weil es im Bürgeramt heute sehr voll ist.', 'answer'],
            ['Ich gehe um 16:30 Uhr zur Post.', 'answer'],
            ['um 17 Uhr am Bahnhofscafé?', 'answer'],
            ['LG Lakshmi', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (35 words): Natural informal SMS style, correct verb-final order after "weil" ("ist"), exact time for the post office (16:30), and both a clear new clock time (17:00) and meeting place (station café).',
            ne: 'पूरा १०/१० (३५ शब्द): साथीलाई मिल्ने स्वाभाविक SMS शैली, "weil" पछि क्रिया अन्त्यमा ("ist"), हुलाक जाने स्पष्ट समय (१६:३०), अनि भेट्ने समय (१७ बजे) र ठाउँ (स्टेसन क्याफे) सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Fabian,\nich kann das Paket nicht holen, weil ich bin noch im Bürgeramt. Wir können später einen Kaffee trinken.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Fabian,', 'trap'],
            ['weil ich bin noch im Bürgeramt.', 'trap'],
            ['später einen Kaffee trinken.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (24 words): Uses overly formal greeting and sign-off for a roommate, gets word order wrong after "weil" ("bin" belongs at the end), leaves out bullet 2 (when she goes to the post office), writes vague "später" without a time or spot, and forgets her name.',
            ne: '६,५/१० मा झर्छ (२४ शब्द): रुममेटलाई धेरै औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, बुँदा २ (कति बजे हुलाक जाने) छुटायो, ठोस समय र ठाउँबिना "später" मात्र लेख्यो र आफ्नो नाम लेखेन।',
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
          'Sie haben gestern im Bus Linie 11 Ihren Rucksack vergessen. Schreiben Sie eine E-Mail an Herrn Zimmermann vom Fundbüro Münster (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, was Sie verloren haben und wann das passiert ist.',
            en: 'Write what you lost and when it happened.',
            ne: 'तपाईंले के हराउनुभयो र कहिले हरायो भनेर लेख्नुहोस्।',
          },
          {
            de: 'Beschreiben Sie den Gegenstand kurz (Farbe und Inhalt).',
            en: 'Briefly describe the item (color and what is inside).',
            ne: 'हराएको सामानको छोटो विवरण (रङ र भित्र के छ) लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, wann Sie vorbeikommen können und ob die Abholung etwas kostet.',
            en: 'Ask when you can come by and whether picking it up costs anything.',
            ne: 'कहिले लिन आउन मिल्छ र फिर्ता लिँदा शुल्क लाग्छ कि लाग्दैन भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every detail: item + bus/day lost, color + concrete contents inside, and both pickup timing and fee question.',
            ne: 'सबै बुँदा स्पष्ट पूरा गर्नुहोस्: हराएको सामान र कहिले हरायो, रङ तथा भित्रको सामान, अनि लिन आउने समय र शुल्कबारे दुवै प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite formal "Sie" from start to finish: "Sehr geehrter Herr Zimmermann," + capital "Sie" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" राख्नुहोस्: "Sehr geehrter Herr Zimmermann," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite indirect questions ("wann ich ... kann und ob ... kostet"), clean A2 Perfekt ("habe ... vergessen"), and around 40–45 words.',
            ne: '"wann ich ... kann und ob ... kostet" जस्तो विनम्र प्रश्न, शुद्ध A2 भूतकाल ("habe ... vergessen"), र करिब ४०–४५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Zimmermann,\n\ngestern Nachmittag habe ich im Bus Linie 11 meinen Rucksack vergessen. Er ist dunkelblau und darin liegen mein Deutschbuch und ein roter Regenschirm. Könnten Sie mir bitte sagen, wann ich vorbeikommen kann und ob die Abholung etwas kostet?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Zimmermann,', 'clue'],
            ['gestern Nachmittag habe ich im Bus Linie 11 meinen Rucksack vergessen.', 'answer'],
            ['Er ist dunkelblau und darin liegen mein Deutschbuch und ein roter Regenschirm.', 'answer'],
            ['wann ich vorbeikommen kann und ob die Abholung etwas kostet?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (47 words): Consistent polite "Sie" register with full-name closing, exact time and bus line, clear color and contents, and both indirect questions ("wann ... kann" and "ob ... kostet") in clean verb-final order.',
            ne: 'पूरा १०/१० (४७ शब्द): पूरा नामसहित सफा औपचारिक "Sie" शैली, हराएको दिन र बस नम्बर, स्पष्ट रङ र भित्रका सामान, अनि समय र शुल्क दुवै सोध्ने शुद्ध अप्रत्यक्ष प्रश्न छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Zimmermann,\n\nich habe gestern meine Tasche im Bus Linie 11 verloren. Hast du sie vielleicht gefunden? Wann kann ich morgen kommen und sie abholen?\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Herr Zimmermann,', 'trap'],
            ['meine Tasche', 'trap'],
            ['Hast du sie vielleicht gefunden?', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (28 words): Mixes "Herr Zimmermann" with informal "Hast du" and "Tschüss", writes "Tasche" instead of "Rucksack", completely skips bullet 2 (no color or contents), forgets to ask whether pickup costs money, and omits her surname.',
            ne: '६,५/१० मा झर्छ (२८ शब्द): "Herr Zimmermann" सँग अनौपचारिक "Hast du" र "Tschüss" मिसायो, "Rucksack" को सट्टा "Tasche" लेख्यो, बुँदा २ (रङ र भित्रको सामान) पूरै छुटायो, शुल्क लाग्छ कि सोधेन र थर छुटायो।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Amt & Alltag in der Stadt“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Amt & Alltag',
        cards: [
          {
            head: 'Karte 1 · Post & Pakete',
            prompt: 'Briefe / Pakete / Filiale',
            cue: 'Wie oft gehen Sie zur Post oder bekommen Sie Pakete?',
          },
          {
            head: 'Karte 2 · Bürgeramt',
            prompt: 'Anmeldung / Termin / Ausweis',
            cue: 'Waren Sie schon einmal im Bürgeramt? Wie war Ihr Termin?',
          },
          {
            head: 'Karte 3 · Museum',
            prompt: 'Stadtmuseum / Museumspass',
            cue: 'Gehen Sie gern ins Museum? Haben Sie einen Museumspass?',
          },
          {
            head: 'Karte 4 · Sachen verlieren',
            prompt: 'Schlüssel / Schirm / Fundbüro',
            cue: 'Haben Sie schon einmal etwas Wichtiges verloren?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Hallo! Ich fange gern mit meiner ersten Karte an: Wie oft gehen Sie zur Post oder holen Sie Pakete ab?',
            en: 'Hello! I’ll start with my first card: How often do you go to the post office or pick up parcels?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: तपाईं कति पटक हुलाक जानुहुन्छ वा पार्सल लिनुहुन्छ?',
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Und haben Sie schon einmal etwas Wichtiges verloren – zum Beispiel Ihren Schlüssel oder Ihren Regenschirm?',
            en: 'And have you ever lost something important — like your keys or umbrella?',
            ne: 'अनि तपाईंले कहिल्यै कुनै महत्त्वपूर्ण सामान – जस्तै साँचो वा छाता – हराउनुभएको छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Guten Tag! Ich starte mit Karte 1: Wie oft gehen Sie zur Post oder bekommen Sie Pakete?',
            marks: [
              ['Wie oft gehen Sie zur Post oder bekommen Sie Pakete?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ungefähr zweimal im Monat gehe ich zur Postfiliale in meiner Straße, weil ich manchmal Pakete für meine Familie verschicke oder Online-Bestellungen abhole. Und Sie – waren Sie schon einmal im Bürgeramt und wie war Ihr Termin?',
            marks: [
              ['Ungefähr zweimal im Monat gehe ich zur Postfiliale', 'answer'],
              ['weil ich manchmal Pakete für meine Familie verschicke', 'answer'],
              ['waren Sie schon einmal im Bürgeramt und wie war Ihr Termin?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Ja, letztes Jahr musste ich dort meinen neuen Personalausweis beantragen. Mit Online-Termin ging es zum Glück sehr schnell! Haben Sie schon einmal etwas Wichtiges verloren?',
            marks: [
              ['Haben Sie schon einmal etwas Wichtiges verloren?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, leider habe ich letzten Monat meinen Hausschlüssel im Bus vergessen. Zum Glück hat ihn jemand im Fundbüro abgegeben, und ich konnte ihn am nächsten Tag abholen! Gehen Sie eigentlich gern ins Museum?',
            marks: [
              ['meinen Hausschlüssel im Bus vergessen', 'answer'],
              ['im Fundbüro abgegeben', 'clue'],
              ['Gehen Sie eigentlich gern ins Museum?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Sehr gern! Besonders im Herbst besuche ich oft das Stadtmuseum oder das Kunsthaus, weil es drinnen schön ruhig ist.',
            marks: [
              ['das Stadtmuseum oder das Kunsthaus', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das finde ich auch super! Mit dem Museumspass kann man sogar alle fünf Museen kostenlos besuchen.',
            marks: [
              ['Mit dem Museumspass kann man sogar alle fünf Museen kostenlos besuchen.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a full, natural question ("Bürgeramt" -> "Waren Sie schon einmal im Bürgeramt?"), reply with 2 connected sentences (add a "weil"-reason or short past story), and keep "Sie" steady across all four cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Bürgeramt" -> "Waren Sie schon einmal im Bürgeramt?"), २ जोडिएका वाक्यमा कारण ("weil") वा सानो अनुभवसहित जवाफ दिनुहोस्, अनि चारै कार्डमा "Sie" एकरूप राख्नुहोस्।',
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
          'Sie bekommen eine Aufgabenkarte mit einem Thema und vier Punkten. Erzählen Sie etwas über sich zu allen vier Punkten. Danach stellt Ihnen die Prüferin eine Frage.',
        promptTitle: 'Thema: Was erledigen Sie in einer normalen Woche in der Stadt?',
        cards: [
          {
            head: 'Punkt 1 · Post & Einkäufe',
            prompt: 'Pakete abholen, Briefmarken, Supermarkt',
            cue: 'Nach dem Kurs erledige ich meistens …',
          },
          {
            head: 'Punkt 2 · Termine & Ämter',
            prompt: 'Bürgeramt, Bibliothek oder wichtige Dokumente',
            cue: 'Wenn ich einen Termin im Stadthaus habe, …',
          },
          {
            head: 'Punkt 3 · Hilfe im Alltag',
            prompt: 'Nachbarn, Freunde oder Beratungsstelle',
            cue: 'Wenn ich einen Brief nicht gut verstehe, frage ich …',
          },
          {
            head: 'Punkt 4 · Kultur & Pause',
            prompt: 'Stadtmuseum, Park oder Café nach den Terminen',
            cue: 'Wenn alles erledigt ist, gehe ich gern …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Was erledigen Sie in einer normalen Woche in der Stadt?',
            en: 'Please tell us: What errands do you take care of in town during a normal week?',
            ne: 'कृपया हामीलाई भन्नुहोस्: सामान्य हप्तामा तपाईं सहरमा के-के कामहरू मिलाउनुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine kurze Frage: Erledigen Sie Termine lieber online oder sprechen Sie lieber persönlich mit jemandem am Schalter?',
            en: 'Thank you, Ms. Shrestha! One quick question: Do you prefer handling appointments online, or talking to someone in person at the counter?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा छोटो प्रश्न: तपाईं कामकाज अनलाइन गर्न रुचाउनुहुन्छ कि काउन्टरमा मान्छेसँग प्रत्यक्ष बोल्न?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie sind jetzt dran. Erzählen Sie bitte: Was erledigen Sie in einer normalen Woche in der Stadt?',
            marks: [
              ['Was erledigen Sie in einer normalen Woche in der Stadt?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Was ich in einer normalen Woche in der Stadt erledige“. Nach dem Deutschkurs gehe ich meistens zweimal pro Woche zum Supermarkt und hole ab und zu ein Paket in der Postfiliale Süd ab. Manchmal muss ich auch wichtige Termine im Stadthaus erledigen – zum Beispiel meine Anmeldung im Bürgeramt – oder ich leihe neue Bücher in der Stadtbibliothek aus. Wenn ich einmal einen schwierigen Brief von einer Behörde bekomme, frage ich meinen Mitbewohner Fabian oder gehe donnerstags zur kostenlosen Formularhilfe im Nachbarschaftstreff. Und wenn alle Pflichten geschafft sind, mache ich mir eine schöne Pause und besuche mit meinem Museumspass kurz das Stadtmuseum oder trinke einen Tee im Café.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['hole ab und zu ein Paket in der Postfiliale Süd ab.', 'answer'],
              ['wichtige Termine im Stadthaus erledigen', 'answer'],
              ['zur kostenlosen Formularhilfe im Nachbarschaftstreff.', 'answer'],
              ['besuche mit meinem Museumspass kurz das Stadtmuseum', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Erledigen Sie Termine lieber online oder sprechen Sie lieber persönlich mit jemandem am Schalter?',
            marks: [
              ['lieber online oder sprechen Sie lieber persönlich mit jemandem am Schalter?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für einfache Sachen wie einen Termin buchen nutze ich lieber das Internet, weil es schnell geht und man nicht warten muss. Aber bei komplizierten Formularen spreche ich lieber persönlich mit einem Mitarbeiter, weil ich dann sofort nachfragen kann.',
            marks: [
              ['nutze ich lieber das Internet, weil es schnell geht', 'answer'],
              ['bei komplizierten Formularen spreche ich lieber persönlich', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With 0 minutes of prep time, begin cleanly with "Mein Thema ist …" and walk around all 4 mindmap spokes without stopping. In the examiner’s follow-up, give a clear preference and back it up with a "weil"-clause.',
          ne: 'तयारी समय शून्य हुने भएकाले सीधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा नरोकी जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट रोजाइ र "weil" कारण दिनुहोस्।',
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
          'Sie möchten am Donnerstag gemeinsam mit Ihrer Partnerin oder Ihrem Partner im Kulturbüro den neuen Museumspass kaufen und danach zusammen die Fotoausstellung im Stadtmuseum besuchen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Donnerstag – Kulturbüro & Stadtmuseum',
        cards: [
          {
            head: '09:00 – 12:30 Uhr · Belegt',
            prompt: 'Deutschkurs in der Sprachschule',
            cue: 'Absagen: Tut mir leid, vormittags um 11 Uhr kann ich nicht, weil …',
          },
          {
            head: '13:00 – 14:30 Uhr · Belegt',
            prompt: 'Termin im Bürgeramt & Paket bei der Post abholen',
            cue: 'Absagen: Um 14 Uhr geht es leider noch nicht, da habe ich …',
          },
          {
            head: '15:00 – 17:30 Uhr · FREI',
            prompt: 'Zeit für das Kulturbüro und das Stadtmuseum',
            cue: 'Vorschlagen: Wie wäre es ab 15 Uhr oder um 15:30 Uhr?',
          },
          {
            head: 'Ab 18:00 Uhr · Belegt',
            prompt: 'Formular-Hilfetag im Nachbarschaftstreff',
            cue: 'Grenze nennen: Ab 18 Uhr muss ich leider schon im Nachbarschaftstreff sein.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Wir wollen doch am Donnerstag zusammen den Museumspass holen und ins Stadtmuseum gehen! Passt es dir schon vormittags um 11 Uhr?',
            en: 'We want to pick up the museum pass and visit the City Museum together on Thursday! Does 11 AM in the morning work for you?',
            ne: 'हामी बिहीबार सँगै म्युजियम पास किन्न र सिटी म्युजियम घुम्न जाने हो नि! के तिमीलाई बिहान ११ बजे नै मिल्छ?',
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Um 15 Uhr muss ich leider noch schnell ein Paket bei der Post abgeben, aber um 15:30 Uhr bin ich frei. Passt 15:30 Uhr für dich, und wo treffen wir uns?',
            en: 'At 3 PM I still have to drop off a parcel at the post office, but I’m free at 3:30 PM. Does 3:30 PM work for you, and where should we meet?',
            ne: 'दिउँसो ३ बजे त मैले हुलाकमा एउटा पार्सल बुझाउनुपर्छ, तर ३:३० बजे खाली छु। तिमीलाई ३:३० मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Donnerstag den Museumspass kaufen und ins Stadtmuseum gehen? Hast du schon vormittags um 11 Uhr Zeit?',
            marks: [
              ['schon vormittags um 11 Uhr Zeit?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 11 Uhr kann ich leider nicht, weil ich bis halb eins Deutschkurs habe. Und von 13 Uhr bis 14:30 Uhr habe ich meinen Termin im Bürgeramt und muss noch zur Post. Wie wäre es um 15 Uhr?',
            marks: [
              ['um 11 Uhr kann ich leider nicht', 'answer'],
              ['weil ich bis halb eins Deutschkurs habe.', 'clue'],
              ['Wie wäre es um 15 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Hm, um 15 Uhr stehe ich leider noch kurz bei der Postfiliale Süd. Aber um 15:30 Uhr bin ich fertig! Geht halb vier für dich?',
            marks: [
              ['um 15 Uhr stehe ich leider noch kurz bei der Postfiliale Süd.', 'trap'],
              ['um 15:30 Uhr bin ich fertig!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15:30 Uhr passt perfekt! Ab 18 Uhr muss ich zwar zum Formular-Hilfetag im Nachbarschaftstreff, aber zwei Stunden reichen locker für das Kulturbüro und die Ausstellung. Sollen wir uns direkt vor dem Haupteingang vom Stadthaus Mitte treffen?',
            marks: [
              ['15:30 Uhr passt perfekt!', 'answer'],
              ['Ab 18 Uhr muss ich zwar zum Formular-Hilfetag', 'clue'],
              ['direkt vor dem Haupteingang vom Stadthaus Mitte treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Super Idee, dann gehen wir gleich hoch in den zweiten Stock zum Kulturbüro! Also Donnerstag um 15:30 Uhr vor dem Haupteingang vom Stadthaus Mitte.',
            marks: [
              ['Donnerstag um 15:30 Uhr vor dem Haupteingang vom Stadthaus Mitte.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt, abgemacht! Vergiss deine EC-Karte nicht – im Stadthaus nehmen sie kein Bargeld. Bis Donnerstag um halb vier!',
            marks: [
              ['Perfekt, abgemacht!', 'clue'],
              ['Bis Donnerstag um halb vier!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never say yes to a busy slot just to finish fast! Turn down busy times politely with your calendar reason ("weil ..."), propose your open afternoon window (15:00–17:30), state your 18:00 limit, and confirm BOTH final clock time and exact meeting place.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण ("weil ...") दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१५:००–१७:३०) प्रस्ताव गर्नुहोस्, १८ बजेको सीमा बताउनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_16
