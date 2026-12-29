// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 11 · Freundschaft & Familie).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_11 = {
  id: 'b1-11',
  level: 'b1',
  title: 'Übungssatz 11 · Freundschaft & Familie',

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
            prompt: 'Das Familiencafé in der Innenstadt hat am Montag geöffnet.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wann beginnt das gemeinsame Familienfrühstück am Sonntag?',
            options: [
              { key: 'a', text: 'Um acht Uhr.' },
              { key: 'b', text: 'Um neun Uhr dreißig.' },
              { key: 'c', text: 'Um zehn Uhr.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Baumann (Familienzentrum)',
                gender: 'female',
                de: 'Guten Tag, Herr Seidel, hier spricht Claudia Baumann vom Familienzentrum Regensburg. Sie haben für die goldene Hochzeit Ihrer Eltern am kommenden Samstag unser kleines Gartenzimmer im Erdgeschoss reserviert.',
                marks: [
                  ['unser kleines Gartenzimmer im Erdgeschoss reserviert', 'trap'],
                ],
              },
              {
                speaker: 'Frau Baumann (Familienzentrum)',
                gender: 'female',
                de: 'Leider gab es dort gestern Abend einen Wasserrohrbruch, sodass der Boden bis zum Wochenende nicht trocknen wird. Deshalb müssen wir Ihre Feier am Samstag leider in unseren großen Lichtsaal im ersten Stock verlegen – selbstverständlich ohne Aufpreis, und ein Aufzug ist vorhanden.',
                marks: [
                  ['Wasserrohrbruch', 'clue'],
                  ['müssen wir Ihre Feier am Samstag leider in unseren großen Lichtsaal im ersten Stock verlegen', 'answer'],
                  ['ohne Aufpreis', 'clue'],
                ],
              },
              {
                speaker: 'Frau Baumann (Familienzentrum)',
                gender: 'female',
                de: 'Noch eine kurze Info zum Essen: Das warme Abendbuffet bereitet wie besprochen unsere Hausküche vor, und alle alkoholfreien Getränke stellen wir gekühlt bereit. Die Festtagstorte müssten Sie allerdings selbst von einer Bäckerei mitbringen, weil unsere Konditorin diese Woche im Urlaub ist. Rufen Sie mich gern kurz zurück!',
                marks: [
                  ['Das warme Abendbuffet bereitet wie besprochen unsere Hausküche vor', 'trap'],
                  ['alle alkoholfreien Getränke stellen wir gekühlt bereit', 'trap'],
                  ['Die Festtagstorte müssten Sie allerdings selbst von einer Bäckerei mitbringen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Die Familienfeier von Herrn Seidel findet am Samstag wie geplant im Gartenzimmer statt.',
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
                evidence: 'müssen wir Ihre Feier am Samstag leider in unseren großen Lichtsaal im ersten Stock verlegen',
                explain: {
                  en: 'The garden room was only the original booking. Because of a burst water pipe, the celebration moves upstairs to the large sunlit hall.',
                  ne: 'बगैँचा कोठा त पहिलेको बुकिङ मात्र थियो। पानीको पाइप फुटेकाले शनिबारको भोज पहिलो तलाको ठूलो हलमा सारिएको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was muss die Familie selbst zur Feier mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Das warme Abendbuffet.' },
                  { key: 'b', label: 'b', text: 'Die alkoholfreien Getränke.' },
                  { key: 'c', label: 'c', text: 'Die Festtagstorte.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Inklusive-vs.-Selbst-Falle',
                  en: 'Provided vs. Bring-Your-Own Trap',
                  ne: 'हलले दिने र आफैँ ल्याउने जाल',
                },
                evidence: 'Die Festtagstorte müssten Sie allerdings selbst von einer Bäckerei mitbringen',
                explain: {
                  en: 'The house kitchen prepares the warm buffet and supplies cold non-alcoholic drinks; only the celebration cake has to be brought by the family.',
                  ne: 'बेलुकाको तातो खाना र चिसो पेय हलकै भान्साले तयार पार्छ; भोजको केक ("Festtagstorte") मात्र परिवारले आफैँ ल्याउनुपर्छ।',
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
                de: 'Liebe Hörerinnen und Hörer von Radio Mainwelle, am kommenden Sonntag dreht sich in der Würzburger Kulturhalle alles um junge Familien: Von zehn bis sechzehn Uhr findet wieder der große Tag der Kinderbetreuung statt.',
                marks: [
                  ['Tag der Kinderbetreuung', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Genau, dort stellen sich Tagesmütter, Kindergärten und Familienvereine aus der ganzen Region vor. Besonders praktisch für Eltern: Während Sie in Ruhe Gespräche führen, betreuen ausgebildete Erzieherinnen Ihre Kinder kostenlos in einer großen Spielecke direkt neben der Bühne.',
                marks: [
                  ['betreuen ausgebildete Erzieherinnen Ihre Kinder kostenlos in einer großen Spielecke', 'answer'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Wer zusätzlich eine persönliche zwanzigminütige Beratung zu Elterngeld und Kita-Plätzen wünscht, muss sich übrigens nicht vorher im Internet anmelden oder beim Jugendamt anrufen. Holen Sie sich bitte am Sonntag direkt ab zehn Uhr eine Wartenummer am Empfang – die Plätze werden der Reihe nach vergeben.',
                marks: [
                  ['nicht vorher im Internet anmelden oder beim Jugendamt anrufen', 'trap'],
                  ['Holen Sie sich bitte am Sonntag direkt ab zehn Uhr eine Wartenummer am Empfang', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Beim Familientag am Sonntag können Eltern ihre Kinder vor Ort kostenlos betreuen lassen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte-Bestätigung',
                  en: 'Direct Confirmation',
                  ne: 'सीधा पुष्टि',
                },
                evidence: 'betreuen ausgebildete Erzieherinnen Ihre Kinder kostenlos in einer großen Spielecke',
                explain: {
                  en: 'Trained educators look after children for free in a large play corner right next to the stage so parents can talk calmly.',
                  ne: 'तालिमप्राप्त शिक्षिकाहरूले मञ्चछेउको खेलकुद कुनामा बच्चाहरूलाई निःशुल्क हेरचाह गर्छन् भनेर सिधै भनिएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie bekommt man einen Termin für die persönliche Beratung zum Elterngeld?',
                options: [
                  { key: 'a', label: 'a', text: 'Man holt sich am Sonntag ab zehn Uhr eine Nummer am Empfang.' },
                  { key: 'b', label: 'b', text: 'Man reserviert den Termin vorab über das Internet.' },
                  { key: 'c', label: 'c', text: 'Man ruft vor dem Wochenende beim Jugendamt an.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negated-Option Trap',
                  ne: 'नकारात्मक शब्दको जाल',
                },
                evidence: 'Holen Sie sich bitte am Sonntag direkt ab zehn Uhr eine Wartenummer am Empfang',
                explain: {
                  en: 'Option a matches: pick up a numbered ticket at the entrance desk on Sunday from 10:00. Online sign-up and calling the youth office are both ruled out.',
                  ne: 'a सही छ: आइतबार बिहान १० बजेदेखि रिसेप्सनमा पालो नम्बर लिनुपर्छ। अनलाइन दर्ता र अफिसमा फोन दुवै गर्नुपर्दैन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Meike',
                gender: 'female',
                de: 'Sag mal, Lukas, hörst du eigentlich noch regelmäßig von Timo, seit er vor zwei Jahren für seine neue Stelle nach Basel gezogen ist?',
                marks: [
                  ['nach Basel gezogen', 'clue'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Na klar! Am Anfang haben wir uns noch lange E-Mails geschrieben, aber im stressigen Alltag schlief das schnell ein. Stattdessen telefonieren wir jeden Sonntagabend beim Kochen eine halbe Stunde per Video – das klappt super.',
                marks: [
                  ['lange E-Mails geschrieben', 'trap'],
                  ['schlief das schnell ein', 'clue'],
                  ['Stattdessen telefonieren wir jeden Sonntagabend beim Kochen eine halbe Stunde per Video', 'answer'],
                ],
              },
              {
                speaker: 'Meike',
                gender: 'female',
                de: 'Das klingt total schön! Ich habe neulich gedacht, wir könnten ihn im Sommer mal überraschend zu seinem Geburtstag besuchen, aber ich weiß gar nicht, ob er Zeit hat.',
                marks: [
                  ['überraschend zu seinem Geburtstag besuchen', 'trap'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Eine Überraschung brauchen wir gar nicht: Timo hat uns schon fest zur Hochzeit seiner Schwester im Juni eingeladen, und die Sparpreise für den Zug werden bald teurer. Lass uns die Fahrkarten am besten gleich diese Woche buchen!',
                marks: [
                  ['Timo hat uns schon fest zur Hochzeit seiner Schwester im Juni eingeladen, und die Sparpreise für den Zug werden bald teurer', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Lukas und Timo halten zurzeit vor allem über lange E-Mails Kontakt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Jetzt-Falle',
                  en: 'At-First vs. Now Trap',
                  ne: 'पहिले र अहिलेको जाल',
                },
                evidence: 'Stattdessen telefonieren wir jeden Sonntagabend beim Kochen eine halbe Stunde per Video',
                explain: {
                  en: 'Long emails only happened at first and quickly faded out ("schlief das schnell ein"). Now they stay in touch through a fixed Sunday-evening video call.',
                  ne: 'लामो इमेल त सुरुमा मात्र थियो र छिट्टै हरायो। अहिलेचाहिँ हरेक आइतबार साँझ खाना पकाउँदै आधा घण्टा भिडियो कल गर्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Warum möchte Lukas schon diese Woche Zugtickets nach Basel buchen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sie Timo heimlich zum Geburtstag überraschen wollen.' },
                  { key: 'b', label: 'b', text: 'Weil sie zu einer Hochzeit fahren und günstige Tickets bald teurer werden.' },
                  { key: 'c', label: 'c', text: 'Weil Timo seine Arbeitsstelle in Basel bald wieder aufgibt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorschlag-vs.-Grund-Falle',
                  en: 'Rejected-Idea vs. Real-Reason Trap',
                  ne: 'अस्वीकार गरिएको प्रस्तावको जाल',
                },
                evidence: 'Timo hat uns schon fest zur Hochzeit seiner Schwester im Juni eingeladen, und die Sparpreise für den Zug werden bald teurer',
                explain: {
                  en: 'Meike mentions a surprise birthday trip, but Lukas rejects it: they are already invited to Timo’s sister’s wedding in June, and saver train fares will go up soon.',
                  ne: 'माइकेले जन्मदिनमा सरप्राइज दिने कुरा गरे पनि लुकासले जुनमा टिमोकी बहिनीको बिहेमा निम्तो भइसकेको र सस्तो रेल टिकट छिट्टै महँगो हुने कारण बताउँछन्।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage (Kita Sonnenblume)',
                gender: 'female',
                de: 'Guten Tag, liebe Eltern der Kindertagesstätte „Sonnenblume“ in Lübeck. Hier spricht Frau Berger mit einer wichtigen Nachricht für die kommende Woche.',
                marks: [
                  ['wichtigen Nachricht für die kommende Woche', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Kita Sonnenblume)',
                gender: 'female',
                de: 'Am kommenden Mittwoch nimmt unser gesamtes Team an einer Erste-Hilfe-Schulung teil. Deshalb schließt unser Haupthaus ausnahmsweise schon um dreizehn Uhr statt wie sonst um siebzehn Uhr.',
                marks: [
                  ['schließt unser Haupthaus ausnahmsweise schon um dreizehn Uhr statt wie sonst um siebzehn Uhr', 'answer'],
                ],
              },
              {
                speaker: 'Ansage (Kita Sonnenblume)',
                gender: 'female',
                de: 'Falls Sie berufstätig sind und Ihr Kind mittags nicht abholen können, melden Sie Ihr Kind bitte bis spätestens Montag um zwölf Uhr für unsere Notgruppe in der Partner-Kita „Seestern“ an – eine spontane Abgabe am Mittwochmorgen ist leider nicht möglich. Unser großes Sommerfest am Freitag findet übrigens ganz normal ab fünfzehn Uhr im Hof statt.',
                marks: [
                  ['melden Sie Ihr Kind bitte bis spätestens Montag um zwölf Uhr für unsere Notgruppe in der Partner-Kita „Seestern“ an', 'answer'],
                  ['spontane Abgabe am Mittwochmorgen ist leider nicht möglich', 'trap'],
                  ['Sommerfest am Freitag findet übrigens ganz normal', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Am nächsten Mittwoch schließt die Kita „Sonnenblume“ vier Stunden früher als normal.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Uhrzeit-Rechen-Prüfung',
                  en: 'Time-Difference Check (17:00 → 13:00)',
                  ne: 'समय अन्तर हिसाब जाँच (५ बजे → १ बजे)',
                },
                evidence: 'schließt unser Haupthaus ausnahmsweise schon um dreizehn Uhr statt wie sonst um siebzehn Uhr',
                explain: {
                  en: 'Normally the daycare closes at 17:00, and next Wednesday it closes at 13:00 — exactly four hours earlier.',
                  ne: 'सामान्यतया साँझ ५ बजे बन्द हुने किटा आगामी बुधबार दिउँसो १ बजे नै बन्द हुन्छ — ठ्याक्कै चार घण्टा छिटो।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was müssen Eltern tun, wenn sie am Mittwoch eine Betreuung nach dreizehn Uhr brauchen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihr Kind erst am Freitag wieder in die Kita bringen.' },
                  { key: 'b', label: 'b', text: 'Ihr Kind bis Montagmittag für die Notgruppe anmelden.' },
                  { key: 'c', label: 'c', text: 'Ihr Kind einfach am Mittwochmorgen zur Partner-Kita bringen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frist-vs.-Spontan-Falle',
                  en: 'Deadline vs. Drop-In Trap',
                  ne: 'समयसीमा र सिधै जाने जाल',
                },
                evidence: 'melden Sie Ihr Kind bitte bis spätestens Montag um zwölf Uhr für unsere Notgruppe in der Partner-Kita „Seestern“ an',
                explain: {
                  en: 'Parents must register their child by Monday 12:00 ("bis spätestens Montag um zwölf Uhr") for the emergency group; showing up unannounced on Wednesday morning is ruled out.',
                  ne: 'सोमबार मध्याह्न १२ बजेसम्म आपतकालीन समूह ("Notgruppe") मा नाम टिपाउनुपर्छ; बुधबार बिहान सिधै लैजान मिल्दैन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Veranstaltungsansage',
                gender: 'male',
                de: 'Liebe Nachbarinnen, liebe Familien, herzlich willkommen zu unserem großen Generationen-Brunch hier im Mehrgenerationenhaus „Lindenhof“ in Kassel!',
                marks: [
                  ['Generationen-Brunch', 'clue'],
                ],
              },
              {
                speaker: 'Veranstaltungsansage',
                gender: 'male',
                de: 'Eine kleine Programmänderung wegen des herrlichen Wetters: Weil heute so schön die Sonne scheint, haben wir die Familien-Fotobox aus dem Eingangsbereich nach draußen auf die Sonnenterrasse gestellt. Der Spiele-Tisch für Jung und Alt bleibt wie angekündigt im Lesezimmer.',
                marks: [
                  ['haben wir die Familien-Fotobox aus dem Eingangsbereich nach draußen auf die Sonnenterrasse gestellt', 'answer'],
                  ['Spiele-Tisch für Jung und Alt bleibt wie angekündigt im Lesezimmer', 'trap'],
                ],
              },
              {
                speaker: 'Veranstaltungsansage',
                gender: 'male',
                de: 'Und noch ein Hinweis zum großen Kuchenbuffet ab vierzehn Uhr: Viele Großeltern und Eltern haben wunderbare Kuchen gebacken. Anders als im letzten Jahr gibt es keine festen Preise – werfen Sie einfach eine freiwillige Spende in das Glas auf dem Tresen. Mit dem Erlös kaufen wir neue Bilderbücher für unsere Krabbelgruppe.',
                marks: [
                  ['Anders als im letzten Jahr gibt es keine festen Preise – werfen Sie einfach eine freiwillige Spende in das Glas auf dem Tresen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Die Fotobox für Familienbilder befindet sich heute im Eingangsbereich des Hauses.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ortswechsel-Falle',
                  en: 'Location-Move Trap',
                  ne: 'ठाउँ सारिएको जाल',
                },
                evidence: 'haben wir die Familien-Fotobox aus dem Eingangsbereich nach draußen auf die Sonnenterrasse gestellt',
                explain: {
                  en: 'Because of the sunny weather, the photo booth was moved out of the entrance area onto the outdoor sun terrace.',
                  ne: 'घाम लागेकाले फोटोबक्स प्रवेशद्वारबाट बाहिर घमाइलो टेरेसमा सारिएको छ, भित्र छैन।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie bezahlt man heute für den Kuchen am Buffet?',
                options: [
                  { key: 'a', label: 'a', text: 'Man gibt freiwillig einen beliebigen Betrag als Spende.' },
                  { key: 'b', label: 'b', text: 'Man zahlt für jedes Stück denselben festen Preis wie im Vorjahr.' },
                  { key: 'c', label: 'c', text: 'Man tauscht am Eingang gekaufte Wertmarken ein.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorjahr-vs.-Heute-Falle',
                  en: 'Last-Year vs. Today Trap',
                  ne: 'पोहोर र आजको फरक जाल',
                },
                evidence: 'Anders als im letzten Jahr gibt es keine festen Preise – werfen Sie einfach eine freiwillige Spende in das Glas auf dem Tresen',
                explain: {
                  en: 'Unlike last year, there are no fixed prices today: guests drop any voluntary donation into the jar on the counter.',
                  ne: 'पोहोरको जस्तो निश्चित मूल्य छैन — काउन्टरको सिसाको भाँडोमा आफूले चाहेको स्वैच्छिक सहयोग राख्ने हो।',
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
          'Sie hören nun eine Einführung und Hausführung durch das Mehrgenerationen-Wohnprojekt „Hof am Bach“ in Tübingen. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viele Wohnungen gehören insgesamt zum Wohnprojekt „Hof am Bach“?',
          options: [
            { key: 'a', text: 'Vierzehn Wohnungen.' },
            { key: 'b', text: 'Zweiunddreißig Wohnungen.' },
            { key: 'c', text: 'Über achtzig Wohnungen.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Hausvorstellung',
            turns: [
              {
                speaker: 'Sabine Vogt (Hauskoordinatorin)',
                gender: 'female',
                de: 'Schönen guten Nachmittag und herzlich willkommen in unserem Mehrgenerationen-Wohnprojekt „Hof am Bach“ hier in Tübingen! Mein Name ist Sabine Vogt. In den nächsten vierzig Minuten zeige ich Ihnen unsere Anlage mit insgesamt zweiunddreißig Wohnungen, in denen Menschen zwischen einem Jahr und vierundachtzig Jahren unter einem Dach leben.',
                marks: [
                  ['Hof am Bach', 'clue'],
                  ['zweiunddreißig Wohnungen', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Vogt (Hauskoordinatorin)',
                gender: 'female',
                de: 'Viele Besucher fragen zuerst, wer hier eigentlich einziehen darf. Wir nehmen bewusst weder nur junge Familien noch nur Rentnerinnen auf, sondern achten auf eine bunte Mischung aus allen Altersgruppen. Eine wichtige Regel gilt allerdings für alle: Jeder erwachsene Haushalt übernimmt pro Monat vier Stunden freiwillige Mithilfe für die Hausgemeinschaft – ob beim Vorlesen, bei kleinen Reparaturen oder bei der Gartenpflege.',
                marks: [
                  ['weder nur junge Familien noch nur Rentnerinnen', 'trap'],
                  ['Jeder erwachsene Haushalt übernimmt pro Monat vier Stunden freiwillige Mithilfe für die Hausgemeinschaft', 'answer'],
                ],
              },
              {
                speaker: 'Sabine Vogt (Hauskoordinatorin)',
                gender: 'female',
                de: 'Gehen wir nun in unsere Gemeinschaftsräume im Erdgeschoss. Links sehen Sie unsere große Gemeinschaftsküche mit langem Holztisch. Alle Bewohner können diesen Raum am Wochenende kostenlos für private Familienfeiern wie Geburtstage oder Einschulungen reservieren. Rechts nebenan liegt das stille Lesezimmer – dort wird konzentriert gearbeitet oder Hausaufgaben gemacht, weshalb Feiern und Telefonate dort tabu sind.',
                marks: [
                  ['Alle Bewohner können diesen Raum am Wochenende kostenlos für private Familienfeiern wie Geburtstage oder Einschulungen reservieren', 'answer'],
                  ['stille Lesezimmer', 'trap'],
                  ['Hausaufgaben gemacht', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Vogt (Hauskoordinatorin)',
                gender: 'female',
                de: 'Ein echtes Highlight befindet sich oben im dritten Stock: Dort haben wir zwei kleine, voll möblierte Gästewohnungen eingerichtet. Viele Familien und ältere Nachbarn bekommen ja oft Besuch von Kindern oder engen Freunden aus weiter Ferne. Dank dieser Gästezimmer muss niemand dauerhaft eine riesige, teure Wohnung mit leerem Extrazimmer mieten – Besuch übernachtet dort einfach bis zu zehn Nächte für kleines Geld.',
                marks: [
                  ['zwei kleine, voll möblierte Gästewohnungen', 'clue'],
                  ['Dank dieser Gästezimmer muss niemand dauerhaft eine riesige, teure Wohnung mit leerem Extrazimmer mieten', 'answer'],
                  ['bis zu zehn Nächte', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Vogt (Hauskoordinatorin)',
                gender: 'female',
                de: 'Besonders stolz sind wir auf die gegenseitige Entlastung im Alltag. Wir arbeiten dafür nicht mit einer bezahlten Vermittlungsagentur und verteilen auch keine festen Schichten über den Hausmeister. Stattdessen hängt im Flur unsere große Tauschwand: Dort tragen rüstige Senioren ein, wann sie bei einem leicht erkälteten Kind kurz einspringen können, und junge Eltern bieten im Gegenzug Hilfe beim schweren Einkauf oder bei Computerfragen an.',
                marks: [
                  ['nicht mit einer bezahlten Vermittlungsagentur', 'trap'],
                  ['keine festen Schichten über den Hausmeister', 'trap'],
                  ['Stattdessen hängt im Flur unsere große Tauschwand', 'answer'],
                ],
              },
              {
                speaker: 'Sabine Vogt (Hauskoordinatorin)',
                gender: 'female',
                de: 'Schauen Sie auch gern durch das Fenster in unseren Innenhof. Ursprünglich waren hier zwanzig Parkplätze geplant, aber die Gemeinschaft hat entschieden, alle Autos in die Tiefgarage am Straßenrand zu verbannen. So können kleine Kinder sicher spielen, während Großeltern und Nachbarn neben den Kräuterbeeten ihren Nachmittagskaffee trinken.',
                marks: [
                  ['Ursprünglich waren hier zwanzig Parkplätze geplant', 'trap'],
                  ['alle Autos in die Tiefgarage am Straßenrand', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Vogt (Hauskoordinatorin)',
                gender: 'female',
                de: 'Falls Sie sich am Ende unserer Runde für unsere Warteliste interessieren: Bitte rufen Sie nicht einfach beim Hausmeister an und überweisen Sie auch noch nichts. Der erste Schritt ist immer der Besuch eines unserer monatlichen Kennenlern-Abende – der nächste findet heute in zwei Wochen am Donnerstag statt. Danach können Sie ganz unverbindlich Ihren Bewerbungsbogen abgeben. Folgen Sie mir jetzt bitte in den Hof!',
                marks: [
                  ['Bitte rufen Sie nicht einfach beim Hausmeister an', 'trap'],
                  ['Der erste Schritt ist immer der Besuch eines unserer monatlichen Kennenlern-Abende', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was wird von allen Bewohnerinnen und Bewohnern im Wohnprojekt erwartet?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen mindestens ein Kind im Kindergartenalter haben.' },
                  { key: 'b', label: 'b', text: 'Sie leisten jeden Monat einige Stunden freiwillige Hilfe im Haus.' },
                  { key: 'c', label: 'c', text: 'Sie müssen bereits im Ruhestand sein.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-Noch-Falle',
                  en: 'Neither-Nor Trap',
                  ne: 'न यो न त्यो जाल',
                },
                evidence: 'Jeder erwachsene Haushalt übernimmt pro Monat vier Stunden freiwillige Mithilfe für die Hausgemeinschaft',
                explain: {
                  en: 'The project welcomes all age groups (neither only families nor only retirees), and every adult household commits to four volunteer hours a month.',
                  ne: 'सबै उमेर समूहलाई स्वागत छ, र हरेक वयस्क परिवारले महिनाको चार घण्टा घर समुदायका लागि स्वैच्छिक सहयोग गर्नुपर्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wofür dürfen Bewohner die Gemeinschaftsküche am Wochenende kostenlos reservieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Für eigene Familienfeste wie Geburtstage.' },
                  { key: 'b', label: 'b', text: 'Als stillen Raum für Hausaufgaben und Büroarbeit.' },
                  { key: 'c', label: 'c', text: 'Für kostenpflichtige Kochkurse für fremde Besucher.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Raum-Verwechslungs-Falle',
                  en: 'Room-Swap Trap',
                  ne: 'कोठा साट्ने जाल',
                },
                evidence: 'Alle Bewohner können diesen Raum am Wochenende kostenlos für private Familienfeiern wie Geburtstage oder Einschulungen reservieren',
                explain: {
                  en: 'Residents can book the shared kitchen free for private family celebrations on weekends; homework belongs in the quiet reading room next door.',
                  ne: 'साझा भान्छा शनिबार-आइतबार जन्मदिनजस्ता पारिवारिक भोजका लागि निःशुल्क बुक गर्न पाइन्छ; गृहकार्य त छेउको शान्त पढ्ने कोठामा गर्ने हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welchen Hauptvorteil haben die zwei Gästewohnungen im dritten Stock?',
                options: [
                  { key: 'a', label: 'a', text: 'Studierende können dort günstig für ein ganzes Jahr wohnen.' },
                  { key: 'b', label: 'b', text: 'Bewohner sparen sich eine unnötig große Wohnung nur für seltenen Besuch.' },
                  { key: 'c', label: 'c', text: 'Handwerker übernachten dort kostenlos bei Reparaturen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zweck-Paraphrase',
                  en: 'Purpose Paraphrase',
                  ne: 'उद्देश्य बुझ्ने प्रश्न',
                },
                evidence: 'Dank dieser Gästezimmer muss niemand dauerhaft eine riesige, teure Wohnung mit leerem Extrazimmer mieten',
                explain: {
                  en: 'Because visiting relatives or friends can stay up to ten nights in the guest flats, residents don’t need to pay rent for an empty spare room all year.',
                  ne: 'टाढाबाट आउने आफन्त र साथीलाई पाहुना कोठामा राख्न मिल्ने भएकाले सधैँभरि महँगो ठूलो फ्ल्याट भाडामा लिनु पर्दैन।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie organisieren Eltern und ältere Nachbarn ihre gegenseitige Hilfe im Alltag?',
                options: [
                  { key: 'a', label: 'a', text: 'Über eine bezahlte Agentur der Stadt Tübingen.' },
                  { key: 'b', label: 'b', text: 'Nach einem festen Dienstplan des Hausmeisters.' },
                  { key: 'c', label: 'c', text: 'Über eine gemeinsame Tauschwand im Flur.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-Sondern-Falle',
                  en: 'Not-A-Instead-C Trap',
                  ne: 'यो होइन बरु त्यो जाल',
                },
                evidence: 'Stattdessen hängt im Flur unsere große Tauschwand',
                explain: {
                  en: 'Paid agencies and caretaker schedules are explicitly ruled out; instead residents swap babysitting, shopping, and tech help via a big notice board in the hall.',
                  ne: 'पैसा तिर्ने एजेन्सी र केयरटेकरको ड्युटी तालिका दुवै होइनन्; बरु करिडोरमा झुन्ड्याइएको साझा "Tauschwand" (साटासाट बोर्ड) बाट सहयोग मिलाइन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was muss man als Erstes tun, um auf die Warteliste des Wohnprojekts zu kommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen der monatlichen Kennenlern-Abende besuchen.' },
                  { key: 'b', label: 'b', text: 'Direkt beim Hausmeister anrufen.' },
                  { key: 'c', label: 'c', text: 'Sofort eine Kaution auf das Hauskonto überweisen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Reihenfolge-Falle',
                  en: 'First-Step Trap',
                  ne: 'पहिलो चरणको जाल',
                },
                evidence: 'Der erste Schritt ist immer der Besuch eines unserer monatlichen Kennenlern-Abende',
                explain: {
                  en: 'Sabine Vogt clearly states the first step is attending a monthly get-to-know-you evening; calling the caretaker or transferring money beforehand is ruled out.',
                  ne: 'पहिलो कदम नै मासिक चिनजान साँझ ("Kennenlern-Abend") मा सहभागी हुनु हो; केयरटेकरलाई फोन गर्न वा पहिल्यै पैसा पठाउन मनाही छ।',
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
          'Sie hören ein Gespräch zwischen zwei langjährigen Freunden, Katja und Florian, die sich in einem Café in Mainz treffen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Katja und Florian sitzen gemeinsam in einem Café in Mainz.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Mensch Katja, wie schön, mal wieder richtig mit dir hier im Café in Mainz zu sitzen! Vier Jahre Hamburg sind wie im Flug vergangen. Wie läuft es denn bei dir mit zwei kleinen Kindern und deinem Job in der Grafikagentur?',
                marks: [
                  ['hier im Café in Mainz', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Ach Florian, schön, dass du da bist! Es ist lebhaft, aber wir haben endlich einen guten Rhythmus gefunden. Nach der Geburt unserer zweiten Tochter wollte ich bewusst nicht wieder in Vollzeit zurückkehren – ich arbeite jetzt fünfundzwanzig Stunden pro Woche in Teilzeit.',
                marks: [
                  ['wollte ich bewusst nicht wieder in Vollzeit zurückkehren', 'trap'],
                  ['arbeite jetzt fünfundzwanzig Stunden pro Woche in Teilzeit', 'answer'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Das klingt entspannter. Und schafft ihr das mit den Kita-Zeiten gut, wenn du mal länger an einem Kundenprojekt sitzt?',
                marks: [
                  ['mit den Kita-Zeiten', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Zum Glück zieht mein Mann Ben voll mit! Er hat seine Arbeitszeit auch auf dreißig Stunden reduziert. Jeden Dienstag und Donnerstag macht er um fünfzehn Uhr dreißig Feierabend und holt beide Kinder aus der Kita ab, damit ich in Ruhe länger arbeiten oder mal zum Sport gehen kann.',
                marks: [
                  ['Jeden Dienstag und Donnerstag macht er um fünfzehn Uhr dreißig Feierabend und holt beide Kinder aus der Kita ab', 'answer'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Stark, dass ihr euch das so fair aufteilt! Wohnen deine Schwiegereltern nicht auch ganz in der Nähe und können im Alltag oft einspringen?',
                marks: [
                  ['ganz in der Nähe', 'trap'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Nein, leider gar nicht! Bens Eltern leben über zwei Stunden entfernt in Saarbrücken, deshalb kommen sie höchstens in den Schulferien für ein paar Tage zu Besuch. Im normalen Alltag müssen Ben und ich die Betreuung komplett allein stemmen – und manchmal hilft eine liebe Nachbarin aus.',
                marks: [
                  ['Bens Eltern leben über zwei Stunden entfernt in Saarbrücken', 'answer'],
                  ['kommen sie höchstens in den Schulferien', 'clue'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Da habe ich es als Single in Hamburg organisatorisch deutlich leichter. Trotzdem muss ich ehrlich sagen: Seit ich vor vier Jahren weggezogen bin, finde ich es richtig schade, dass wir uns nur noch zwei- oder dreimal im Jahr persönlich sehen.',
                marks: [
                  ['finde ich es richtig schade, dass wir uns nur noch zwei- oder dreimal im Jahr persönlich sehen', 'answer'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Geht mir genauso! Früher sind wir einfach spontan abends eine Pizza essen gegangen. Aber ich finde, wir halten unsere Fernfreundschaft trotzdem erstaunlich gut am Laufen.',
                marks: [
                  ['Fernfreundschaft trotzdem erstaunlich gut am Laufen', 'clue'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Total! Lange Briefe oder E-Mails zu schreiben hasse ich ja wie die Pest, da komme ich nie dazu. Aber deine kleinen Sprachnachrichten auf dem Weg zur Arbeit liebe ich – ich höre mir deine Geschichten in der S-Bahn an und spreche dir direkt eine Antwort zurück.',
                marks: [
                  ['Lange Briefe oder E-Mails zu schreiben hasse ich ja wie die Pest', 'trap'],
                  ['deine kleinen Sprachnachrichten auf dem Weg zur Arbeit liebe ich', 'answer'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Stimmt, so weiß man immer, was beim anderen gerade los ist! Übrigens freue ich mich riesig, dass du morgen für den siebzigsten Geburtstag meines Vaters extra angereist bist. Statt eines steifen Essens im Restaurant haben wir ja für alle achtzehn Verwandten eine große Holzhütte im Taunus für das ganze Wochenende gemietet.',
                marks: [
                  ['Statt eines steifen Essens im Restaurant', 'trap'],
                  ['haben wir ja für alle achtzehn Verwandten eine große Holzhütte im Taunus für das ganze Wochenende gemietet', 'answer'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Ich fand die Idee genial, als du sie mir erzählt hast – dein Vater liebt die Natur ja viel mehr als schicke Säle. Gibt es noch irgendwas, wobei ich morgen helfen kann?',
                marks: [
                  ['wobei ich morgen helfen kann', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Oh ja, eine große Bitte hätte ich tatsächlich: Du machst doch immer so tolle, natürliche Fotos! Könntest du morgen deine gute Kamera mitbringen und für unser Familienalbum fotografieren?',
                marks: [
                  ['für unser Familienalbum fotografieren', 'clue'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Aber klar doch, meine Kamera liegt schon mit vollem Akku in meinem Rucksack! Ich übernehme sehr gern die Fotos für das Album – da wird sich dein Vater riesig freuen.',
                marks: [
                  ['Ich übernehme sehr gern die Fotos für das Album', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Katja arbeitet nach der Geburt ihrer zweiten Tochter wieder in Vollzeit.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vollzeit-vs.-Teilzeit-Falle',
                  en: 'Full-Time vs. Part-Time Trap',
                  ne: 'फुल-टाइम र पार्ट-टाइमको जाल',
                },
                evidence: 'arbeite jetzt fünfundzwanzig Stunden pro Woche in Teilzeit',
                explain: {
                  en: 'Katja consciously decided against returning full-time and works 25 hours a week part-time ("in Teilzeit").',
                  ne: 'कात्याले फुल-टाइम नफर्किने निर्णय गरिन् र अहिले हप्ताको २५ घण्टा पार्ट-टाइम ("Teilzeit") काम गर्छिन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Katjas Mann holt die Kinder zweimal pro Woche aus der Kita ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Tage-Zähl-Bestätigung',
                  en: 'Day-Count Match (Tue & Thu = 2x)',
                  ne: 'बार गन्ने पुष्टि (मङ्गलबार र बिहीबार = २ पटक)',
                },
                evidence: 'Jeden Dienstag und Donnerstag macht er um fünfzehn Uhr dreißig Feierabend und holt beide Kinder aus der Kita ab',
                explain: {
                  en: 'Ben finishes at 15:30 every Tuesday and Thursday — twice a week — to pick up both kids from daycare.',
                  ne: 'बेन हरेक मङ्गलबार र बिहीबार (हप्ताको २ दिन) दिउँसो ३:३० बजे काम सकेर दुवै बच्चालाई किटाबाट ल्याउँछन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Katjas Schwiegereltern wohnen in derselben Stadt und helfen jede Woche bei der Betreuung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Entfernungs-Falle',
                  en: 'Distance-Assumption Trap',
                  ne: 'दूरीको गलत अनुमान जाल',
                },
                evidence: 'Bens Eltern leben über zwei Stunden entfernt in Saarbrücken',
                explain: {
                  en: 'Florian guesses they live nearby, but Katja corrects him: her in-laws live over two hours away in Saarbrücken and only visit during school holidays.',
                  ne: 'फ्लोरियानले नजिकै बस्छन् कि भन्ठानेका थिए, तर कात्याले सासू-ससुरा दुई घण्टा पर जारब्रुकेनमा बस्ने र स्कुल बिदामा मात्र आउने बताउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Florian bedauert es, dass er Katja seit seinem Umzug seltener persönlich trifft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Gefühls-Synonym',
                  en: 'Emotion Synonym (schade finden = bedauern)',
                  ne: 'भावना समानार्थी (schade finden = bedauern)',
                },
                evidence: 'finde ich es richtig schade, dass wir uns nur noch zwei- oder dreimal im Jahr persönlich sehen',
                explain: {
                  en: 'Florian openly says he finds it a real pity ("richtig schade" = bedauert) that they only see each other in person two or three times a year now.',
                  ne: 'फ्लोरियानले वर्षमा २–३ पटक मात्र प्रत्यक्ष भेट हुने कुरालाई साँच्चै नरमाइलो ("richtig schade") लाग्छ भनेर स्पष्ट भन्छन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Florian mag keine Sprachnachrichten und schreibt stattdessen lieber lange Briefe.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Exact-Opposite Trap',
                  ne: 'ठ्याक्कै उल्टो जाल',
                },
                evidence: 'deine kleinen Sprachnachrichten auf dem Weg zur Arbeit liebe ich',
                explain: {
                  en: 'It is the exact opposite: Florian hates writing long letters or emails and loves exchanging short voice messages on his train commute.',
                  ne: 'कुरा ठ्याक्कै उल्टो छ: फ्लोरियानलाई लामा चिठी-इमेल लेख्न पटक्कै मन पर्दैन, बरु काममा जाँदा छोटा भ्वाइस मेसेज आदानप्रदान गर्न धेरै मन पराउँछन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Zum siebzigsten Geburtstag von Katjas Vater verbringt die Familie ein Wochenende in einer Hütte.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Stattdessen-Bestätigung',
                  en: 'Alternative-Plan Match',
                  ne: 'वैकल्पिक योजना मिलान',
                },
                evidence: 'haben wir ja für alle achtzehn Verwandten eine große Holzhütte im Taunus für das ganze Wochenende gemietet',
                explain: {
                  en: 'Instead of a formal restaurant meal, the family rented a big wooden lodge in the Taunus for all 18 relatives for the entire weekend.',
                  ne: 'औपचारिक रेस्टुरेन्टको सट्टा १८ जना आफन्तका लागि पूरै शनिबार-आइतबार ताउनुसमा ठूलो काठको कटेज भाडामा लिइएको छ।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Florian hat zugesagt, bei der Geburtstagsfeier die Fotos für das Familienalbum zu machen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zusage-Prüfung',
                  en: 'Agreement Check',
                  ne: 'सहमति जाँच',
                },
                evidence: 'Ich übernehme sehr gern die Fotos für das Album',
                explain: {
                  en: 'Florian already has his charged camera in his backpack and gladly agrees to take the photos for the family album.',
                  ne: 'फ्लोरियानको झोलामा क्यामेरा पहिले नै तयार छ र उनले एल्बमका लागि फोटो खिच्ने जिम्मा खुसीसाथ लिन्छन्।',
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
          'Sie hören nun eine Gesprächsrunde im Radio zum Thema „Beruf und Familie unter einem Hut – was brauchen Eltern heute wirklich?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Herr Brandt (b) oder Frau Dr. Demir (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Beruf und Familie täglich gut zu verbinden ist heute für Millionen Eltern eine große Aufgabe.',
          options: [
            { key: 'a', text: 'Moderatorin Anja Seifert' },
            { key: 'b', text: 'Henrik Brandt' },
            { key: 'c', text: 'Dr. Leyla Demir' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Anja Seifert)',
                gender: 'female',
                de: 'Willkommen beim „Familienforum am Nachmittag“! Beruf und Familie täglich gut zu verbinden ist heute für Millionen Eltern eine große Aufgabe. Was hilft dabei am meisten – flexiblere Firmen oder mehr Kinderbetreuung? Darüber diskutiere ich mit Henrik Brandt, Personalleiter in einem mittelständischen Betrieb und Vater von drei Kindern, sowie mit der Familienberaterin Dr. Leyla Demir. Herzlich willkommen!',
                marks: [
                  ['Beruf und Familie täglich gut zu verbinden ist heute für Millionen Eltern eine große Aufgabe', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Leyla Demir',
                gender: 'female',
                de: 'Vielen Dank für die Einladung! In meiner täglichen Beratung sehe ich ein Problem immer wieder: In vielen Büros werden wichtige Besprechungen einfach auf siebzehn Uhr dreißig gelegt. Solche späten Pflichttermine schließen Mütter und Väter, die ihre Kinder abholen müssen, praktisch von wichtigen Entscheidungen aus.',
                marks: [
                  ['Solche späten Pflichttermine schließen Mütter und Väter, die ihre Kinder abholen müssen, praktisch von wichtigen Entscheidungen aus', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Brandt',
                gender: 'male',
                de: 'Da gebe ich Frau Dr. Demir absolut recht – bei uns gibt es seit drei Jahren keine regulären Sitzungen mehr nach fünfzehn Uhr. Seit wir außerdem flexible Arbeitszeiten und zwei Homeoffice-Tage pro Woche anbieten, hat sich ein unerwarteter Nebeneffekt gezeigt: Es melden sich deutlich weniger Beschäftigte kurzfristig krank, weil der tägliche Stress enorm gesunken ist.',
                marks: [
                  ['Seit wir außerdem flexible Arbeitszeiten und zwei Homeoffice-Tage pro Woche anbieten', 'clue'],
                  ['Es melden sich deutlich weniger Beschäftigte kurzfristig krank', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Seifert)',
                gender: 'female',
                de: 'Das klingt ermutigend! Trotzdem zeigen die Zahlen ein ernstes Bild: In einer großen Elternumfrage aus diesem Frühjahr gaben über sechzig Prozent an, dass vor allem plötzliche Kita-Schließungen wegen Personalmangels ihren gesamten Arbeitsalltag durcheinanderbringen.',
                marks: [
                  ['In einer großen Elternumfrage aus diesem Frühjahr gaben über sechzig Prozent an, dass vor allem plötzliche Kita-Schließungen wegen Personalmangels ihren gesamten Arbeitsalltag durcheinanderbringen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Leyla Demir',
                gender: 'female',
                de: 'Genau, und wer bleibt in solchen Notfällen noch immer am häufigsten zu Hause? Meistens die Mütter! Solange wir das nicht ändern, geraten Frauen beruflich ins Hintertreffen. Deshalb plädiere ich dafür, dass auch Väter ganz selbstverständlich längere Elternzeit nehmen und die Betreuung wirklich halbe-halbe geteilt wird.',
                marks: [
                  ['dass auch Väter ganz selbstverständlich längere Elternzeit nehmen und die Betreuung wirklich halbe-halbe geteilt wird', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Brandt',
                gender: 'male',
                de: 'Einverstanden, das fördere ich bei meinen eigenen Mitarbeitern aktiv. Man sollte aber nicht so tun, als wäre Homeoffice die Lösung für alle Berufe. Eine Bäckerei, ein Pflegeheim oder eine Werkstatt können Arbeitsplätze eben nicht ins Wohnzimmer verlegen – für diese Menschen sind verlässliche und längere Öffnungszeiten der Kindergärten schlicht unersetzlich.',
                marks: [
                  ['Eine Bäckerei, ein Pflegeheim oder eine Werkstatt können Arbeitsplätze eben nicht ins Wohnzimmer verlegen – für diese Menschen sind verlässliche und längere Öffnungszeiten der Kindergärten schlicht unersetzlich', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Seifert)',
                gender: 'female',
                de: 'Wenn die Kita ausfällt, springen in vielen Familien ja zum Glück Oma und Opa ein. Frau Dr. Demir, ist die Großfamilie also doch die beste Lösung?',
                marks: [
                  ['springen in vielen Familien ja zum Glück Oma und Opa ein', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Leyla Demir',
                gender: 'female',
                de: 'Nur wenn alle das freiwillig möchten! Ich spreche in meinen Gruppen häufig mit Großeltern, die sich heimlich völlig überfordert fühlen, weil sie neben eigenen Hobbys oder gesundheitlichen Sorgen ständig als kostenlose Notbetreuung eingeplant werden und sich nicht trauen, Nein zu sagen.',
                marks: [
                  ['mit Großeltern, die sich heimlich völlig überfordert fühlen, weil sie neben eigenen Hobbys oder gesundheitlichen Sorgen ständig als kostenlose Notbetreuung eingeplant werden', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Seifert)',
                gender: 'female',
                de: 'Eine sehr wichtige Perspektive! In den Zuschriften vor unserer Sendung haben übrigens viele Hörerinnen und Hörer noch einen ganz konkreten Wunsch an Chefinnen und Chefs genannt: Vorgesetzte sollten selbst mit gutem Beispiel vorangehen, pünktlich Feierabend machen und abends keine dienstlichen E-Mails mehr verschicken.',
                marks: [
                  ['Vorgesetzte sollten selbst mit gutem Beispiel vorangehen, pünktlich Feierabend machen und abends keine dienstlichen E-Mails mehr verschicken', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Brandt',
                gender: 'male',
                de: 'Da ertappe ich mich selbst manchmal noch, aber die Kritik trifft ins Schwarze! Denn eines merken wir in der Personalabteilung längst: Familienfreundliche Arbeitsbedingungen sind kein teurer Luxus, sondern zahlen sich langfristig wirtschaftlich aus, weil zufriedene Fachkräfte dem Betrieb treu bleiben und viel seltener kündigen.',
                marks: [
                  ['Familienfreundliche Arbeitsbedingungen sind kein teurer Luxus, sondern zahlen sich langfristig wirtschaftlich aus, weil zufriedene Fachkräfte dem Betrieb treu bleiben und viel seltener kündigen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Leyla Demir',
                gender: 'female',
                de: 'Und am Ende gewinnen vor allem die Kinder, wenn ihre Eltern abends noch Energie zum Vorlesen und Spielen haben statt völlig erschöpft am Esstisch zu sitzen.',
                marks: [
                  ['gewinnen vor allem die Kinder', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Seifert)',
                gender: 'female',
                de: 'Ein wunderschönes Schlusswort! Herzlichen Dank an Frau Dr. Demir und Herrn Brandt für dieses offene Gespräch. Alle Beratungsadressen finden Sie wie immer auf unserer Internetseite.',
                marks: [
                  ['Alle Beratungsadressen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Wichtige Besprechungen am späten Nachmittag benachteiligen berufstätige Eltern.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'Solche späten Pflichttermine schließen Mütter und Väter, die ihre Kinder abholen müssen, praktisch von wichtigen Entscheidungen aus',
                explain: {
                  en: 'Dr. Leyla Demir raises this point right at the start: scheduling key meetings at 17:30 locks out parents who have to pick up their children.',
                  ne: 'डा. लैला डेमिरले सुरुमै भन्छिन् कि साँझ ५:३० को अनिवार्य बैठकले बच्चा लिन जानुपर्ने आमाबुबालाई महत्त्वपूर्ण निर्णयबाट बाहिर पार्छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Durch flexible Arbeitsmodelle sind die kurzfristigen Krankmeldungen im Betrieb zurückgegangen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxisbericht-Zuordnung',
                  en: 'Company-Experience Match',
                  ne: 'कम्पनीको अनुभव पहिचान',
                },
                evidence: 'Es melden sich deutlich weniger Beschäftigte kurzfristig krank',
                explain: {
                  en: 'HR manager Henrik Brandt reports this direct result from his own company after introducing flexible hours and two home-office days.',
                  ne: 'हेनरिक ब्रान्टले आफ्नो कम्पनीमा लचिलो समय र होमअफिस सुरु गरेपछि अचानक बिरामी बिदा लिने कर्मचारी घटेको अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Laut einer Umfrage stören unerwartete Kita-Schließungen den Berufsalltag sehr vieler Eltern.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Fakt-Falle',
                  en: 'Host-Survey Trap',
                  ne: 'सञ्चालकको सर्वेक्षण तथ्य',
                },
                evidence: 'In einer großen Elternumfrage aus diesem Frühjahr gaben über sechzig Prozent an, dass vor allem plötzliche Kita-Schließungen wegen Personalmangels ihren gesamten Arbeitsalltag durcheinanderbringen',
                explain: {
                  en: 'Moderatorin Anja Seifert cites this spring survey showing over 60% of parents are disrupted by sudden daycare closures.',
                  ne: '६०% भन्दा बढी अभिभावकलाई अचानक किटा बन्द हुँदा काम बिग्रिने गरेको सर्वेक्षण तथ्य सञ्चालक आन्जा साइफर्टले नै राखेकी हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Väter sollten ebenso selbstverständlich längere Elternzeit übernehmen wie Mütter.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Forderungs-Zuordnung',
                  en: 'Advocacy Match',
                  ne: 'सुझाव पहिचान',
                },
                evidence: 'dass auch Väter ganz selbstverständlich längere Elternzeit nehmen und die Betreuung wirklich halbe-halbe geteilt wird',
                explain: {
                  en: 'Dr. Leyla Demir argues that fathers should naturally take longer parental leave so childcare is truly shared fifty-fifty.',
                  ne: 'डा. लैला डेमिरले बुबाहरूले पनि स्वाभाविक रूपमा लामो अभिभावक बिदा लिएर हेरचाह आधा-आधा बाँड्नुपर्छ भन्छिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Da viele praktische Berufe kein Homeoffice erlauben, sind verlässliche Kindergartenzeiten unverzichtbar.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Beispiel-Paraphrase',
                  en: 'Trade-Example Paraphrase',
                  ne: 'उदाहरणबाट समानार्थी पहिचान',
                },
                evidence: 'Eine Bäckerei, ein Pflegeheim oder eine Werkstatt können Arbeitsplätze eben nicht ins Wohnzimmer verlegen – für diese Menschen sind verlässliche und längere Öffnungszeiten der Kindergärten schlicht unersetzlich',
                explain: {
                  en: 'Henrik Brandt gives the examples of bakeries, care homes, and workshops that cannot move into home office and therefore rely on dependable daycare hours.',
                  ne: 'हेनरिक ब्रान्टले बेकरी, केयर होम र कार्यशालाजस्ता काम घरबाट नहुने भएकाले भरपर्दो किटा समय नभई नहुने बताउँछन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Manche Großeltern leiden still darunter, dauernd als kostenlose Notlösung eingeplant zu werden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Question vs. Answer Trap',
                  ne: 'प्रश्न र उत्तरको जाल',
                },
                evidence: 'mit Großeltern, die sich heimlich völlig überfordert fühlen, weil sie neben eigenen Hobbys oder gesundheitlichen Sorgen ständig als kostenlose Notbetreuung eingeplant werden',
                explain: {
                  en: 'The host asks about grandparents, but Dr. Leyla Demir shares this observation from her counseling groups ("heimlich völlig überfordert" = leiden still darunter).',
                  ne: 'सञ्चालकले प्रश्न मात्र सोधेकी हुन्; हजुरबुबा-हजुरआमा भित्रभित्रै थाक्ने र नाइँ भन्न नसक्ने कुरा डा. लैला डेमिरले बताएकी हुन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Zuhörerinnen und Zuhörer erwarten, dass Führungskräfte selbst pünktlich Schluss machen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zuschriften-Falle',
                  en: 'Listener-Mail Attribution',
                  ne: 'श्रोताको सन्देश पहिचान',
                },
                evidence: 'Vorgesetzte sollten selbst mit gutem Beispiel vorangehen, pünktlich Feierabend machen und abends keine dienstlichen E-Mails mehr verschicken',
                explain: {
                  en: 'Moderatorin Anja Seifert reads out this wish from listeners who wrote in before the broadcast.',
                  ne: 'हाकिमहरू आफैँ समयमै छुट्टी लिएर उदाहरण बन्नुपर्छ भन्ने श्रोताको अपेक्षा सञ्चालक आन्जा साइफर्टले सुनाएकी हुन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Familienfreundliche Regeln lohnen sich für Unternehmen auch finanziell, weil Personal länger bleibt.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Seifert' },
                  { key: 'b', label: 'b', text: 'Henrik Brandt' },
                  { key: 'c', label: 'c', text: 'Dr. Leyla Demir' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wirtschafts-Argument',
                  en: 'Business-Case Match',
                  ne: 'आर्थिक फाइदाको तर्क पहिचान',
                },
                evidence: 'Familienfreundliche Arbeitsbedingungen sind kein teurer Luxus, sondern zahlen sich langfristig wirtschaftlich aus, weil zufriedene Fachkräfte dem Betrieb treu bleiben und viel seltener kündigen',
                explain: {
                  en: 'Henrik Brandt concludes that family-friendly policies pay off economically ("zahlen sich … wirtschaftlich aus") because happy specialists rarely quit.',
                  ne: 'हेनरिक ब्रान्टले परिवारमैत्री वातावरणले सन्तुष्ट दक्ष कर्मचारी कम्पनीमै टिकिरहने भएकाले आर्थिक रूपमा फाइदा हुन्छ भन्छन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über das Leben in einem Mehrgenerationenhaus in Leipzig. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Maren wohnt seit diesem Sommer gemeinsam mit ihrer Mutter in einem Haus in Leipzig.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'familienalltag-unterwegs.de/unser-erster-sommer-im-mehrgenerationenhaus',
            subhead: 'Von Maren Scholz · 14. September · Kategorie: Wohnen & Familie',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! Seit genau vier Monaten leben mein Mann Jens, unser vierjähriger Sohn Leo und ich gemeinsam mit meiner 69-jährigen Mutter Ingrid in einem alten Dreifamilienhaus in Leipzig. Vor dem Umzug waren fast alle meine Freunde ziemlich skeptisch und warnten mich, dass es unter einem Dach mit der eigenen Mutter bestimmt jeden Tag Streit geben würde. Ehrlich gesagt hatte ich selbst ein bisschen Bammel, obwohl wir uns vorher bei Wochenendbesuchen immer prima verstanden hatten.',
                marks: [
                  ['fast alle meine Freunde ziemlich skeptisch und warnten mich', 'answer'],
                  ['bei Wochenendbesuchen immer prima verstanden', 'trap'],
                ],
              },
              {
                de: 'Damit niemandem die Decke auf den Kopf fällt, haben wir vor dem Einzug eine entscheidende Regel umgesetzt: Wir und meine Mutter bewohnen zwei völlig getrennte Wohnungen mit eigenen Eingangstüren, eigenen Badezimmern und jeweils einer eigenen Küche. Nur den großen Hinterhofgarten und die Waschküche im Keller teilen wir uns. So kann jeder die Tür hinter sich schließen, wenn er einfach mal Ruhe braucht.',
                marks: [
                  ['zwei völlig getrennte Wohnungen mit eigenen Eingangstüren, eigenen Badezimmern und jeweils einer eigenen Küche', 'answer'],
                  ['Nur den großen Hinterhofgarten und die Waschküche im Keller teilen wir uns', 'trap'],
                ],
              },
              {
                de: 'Für unseren Berufsalltag ist dieses Modell ein echter Segen. Wenn Leos Kita früher schließt oder Jens im Krankenhaus Spätdienst hat, holt Oma Ingrid ihren Enkel strahlend ab und liest ihm Geschichten vor. Wichtig war uns aber von Anfang an, dass meine Mutter nicht rund um die Uhr abrufbar sein muss: Welche Nachmittage sie übernimmt, tragen wir jede Woche fest in einen gemeinsamen Kalender im Flur ein.',
                marks: [
                  ['nicht rund um die Uhr abrufbar sein muss', 'clue'],
                  ['Welche Nachmittage sie übernimmt, tragen wir jede Woche fest in einen gemeinsamen Kalender im Flur ein', 'answer'],
                ],
              },
              {
                de: 'Die schönste Überraschung wohnt übrigens ganz oben unter dem Dach: In die frisch renovierte Dachwohnung sind im Juni zwei Studierende eingezogen, Tariq und Nina. Vorher hatte ich kurz befürchtet, wir würden jedes Wochenende von lauter Musik und Studentenpartys geweckt werden. Das Gegenteil ist passiert – die beiden sind extrem rücksichtsvoll, trinken sonntags gern Kaffee mit uns im Garten und helfen meiner Mutter regelmäßig bei Videotelefonaten mit ihrer Schwester in Wien.',
                marks: [
                  ['Vorher hatte ich kurz befürchtet, wir würden jedes Wochenende von lauter Musik und Studentenpartys geweckt werden', 'trap'],
                  ['Das Gegenteil ist passiert – die beiden sind extrem rücksichtsvoll', 'answer'],
                ],
              },
              {
                de: 'Natürlich lief nicht alles von der ersten Minute an perfekt. Im Juli gab es tatsächlich unseren ersten richtigen Krach – ausgerechnet wegen des Gartens! Meine Mutter träumte von ordentlichen Rosenbeeten, während ich eine wilde Blumenwiese und einen großen Sandkasten für Leo anlegen wollte. Nach einem langen, ehrlichen Gespräch bei Eiskaffee haben wir die Fläche einfach in zwei Bereiche aufgeteilt: Links blühen jetzt Ingrids Rosen, rechts spielt Leo im Sand, und beide Seiten sind rundum zufrieden.',
                marks: [
                  ['unseren ersten richtigen Krach – ausgerechnet wegen des Gartens', 'clue'],
                  ['haben wir die Fläche einfach in zwei Bereiche aufgeteilt', 'answer'],
                ],
              },
              {
                de: 'Mein persönliches Fazit nach dem ersten gemeinsamen Sommer? Viele denken, Mehrgenerationenwohnen funktioniere von selbst, sobald man sich gernhat. Nach meiner Erfahrung stimmt das nicht: Ohne klare Absprachen über Privatsphäre, feste Aufgaben und offene Gespräche bei Ärger geht es schief. Wenn aber alle Seiten ehrlich miteinander reden, gewinnt jede Generation enorm viel Lebensfreude.',
                marks: [
                  ['Viele denken, Mehrgenerationenwohnen funktioniere von selbst', 'trap'],
                  ['Ohne klare Absprachen über Privatsphäre, feste Aufgaben und offene Gespräche bei Ärger geht es schief', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Marens Freundeskreis war von Anfang an begeistert von ihrer Idee, mit ihrer Mutter zusammenzuziehen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Reaktions-Gegenteil-Falle',
              en: 'Flipped-Reaction Trap',
              ne: 'प्रतिक्रिया उल्ट्याउने जाल',
            },
            evidence: 'fast alle meine Freunde ziemlich skeptisch und warnten mich',
            explain: {
              en: 'Almost all of Maren’s friends were skeptical and warned her that living with her mother would cause daily arguments — the opposite of enthusiastic.',
              ne: 'मारेनका प्रायः सबै साथी शङ्कालु थिए र सँगै बस्दा दिनहुँ झगडा हुन्छ भनेर सचेत गराएका थिए — कोही पनि उत्साहित थिएनन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Maren und ihre Mutter teilen sich im neuen Haus eine gemeinsame Küche.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Waschküche-vs.-Küche-Falle',
              en: 'Shared-Room Swap Trap',
              ne: 'साझा कोठा साट्ने जाल',
            },
            evidence: 'zwei völlig getrennte Wohnungen mit eigenen Eingangstüren, eigenen Badezimmern und jeweils einer eigenen Küche',
            explain: {
              en: 'Each apartment has its own separate kitchen; they only share the backyard garden and the basement laundry room ("Waschküche").',
              ne: 'दुवै फ्ल्याटमा आफ्नै छुट्टाछुट्टै भान्छा छ; साझा त पछाडिको बगैँचा र लुगा धुने कोठा ("Waschküche") मात्र हो।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Wann Oma Ingrid ihren Enkel betreut, halten alle vorher in einem Kalender fest.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Alltags-Bestätigung',
              en: 'Direct Detail Match',
              ne: 'सीधा विवरण मिलान',
            },
            evidence: 'Welche Nachmittage sie übernimmt, tragen wir jede Woche fest in einen gemeinsamen Kalender im Flur ein',
            explain: {
              en: 'Every week they write the exact afternoons Grandma Ingrid covers into a shared hallway calendar so she is not on call nonstop.',
              ne: 'हजुरआमाले कुन-कुन दिउँसो नाति हेर्ने भन्ने कुरा हरेक हप्ता करिडोरको साझा क्यालेन्डरमा पहिल्यै लेखिन्छ।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Die beiden Studierenden in der Dachwohnung stören das Haus häufig durch laute Partys.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Befürchtung-vs.-Realität-Falle',
              en: 'Fear vs. Reality Trap',
              ne: 'अनुमान र वास्तविकताको जाल',
            },
            evidence: 'Das Gegenteil ist passiert – die beiden sind extrem rücksichtsvoll',
            explain: {
              en: 'Loud parties were only Maren’s fear beforehand ("hatte ich kurz befürchtet"). In reality the opposite happened: Tariq and Nina are very considerate.',
              ne: 'हल्ला र पार्टी हुन्छ कि भन्ने त मारेनको पहिलेको डर मात्र थियो। वास्तविकतामा ठीक उल्टो भयो — दुवैजना एकदम शिष्ट र सहयोगी छन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Den Konflikt über die Gartengestaltung lösten Maren und ihre Mutter, indem sie den Garten aufteilten.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Lösungs-Synonym',
              en: 'Solution Match (Krach = Konflikt)',
              ne: 'समाधान मिलान (Krach = Konflikt)',
            },
            evidence: 'haben wir die Fläche einfach in zwei Bereiche aufgeteilt',
            explain: {
              en: 'After talking honestly, they divided the yard into two zones — roses on the left for Ingrid and a sandbox on the right for Leo.',
              ne: 'खुलेर कुरा गरेपछि उनीहरूले बगैँचालाई दुई भागमा बाँडे — एकातिर गुलाफ र अर्कोतिर बालुवा खेल्ने ठाउँ।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Laut Marens Fazit gelingt das Zusammenleben mehrerer Generationen nicht ohne klare Vereinbarungen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Doppelte-Verneinung',
              en: 'Double-Negative Confirmation',
              ne: 'दोहोरो नकारात्मक पुष्टि',
            },
            evidence: 'Ohne klare Absprachen über Privatsphäre, feste Aufgaben und offene Gespräche bei Ärger geht es schief',
            explain: {
              en: 'Maren concludes that without clear agreements ("Ohne klare Absprachen" = nicht ohne klare Vereinbarungen), multigenerational living fails ("geht es schief").',
              ne: 'स्पष्ट सहमति र नियमबिना बहु-पुस्ता बसाइ बिग्रिन्छ ("geht es schief") भन्ने मारेनको निष्कर्ष वाक्यसँग ठ्याक्कै मिल्छ।',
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
          prompt: 'Wie viele Erwachsene hat die Psychologin Dr. Kerstin Lange für ihre Studie befragt?',
          options: [
            { key: 'a', text: 'Einhundertachtzig Erwachsene.' },
            { key: 'b', text: 'Zweihundert Erwachsene.' },
            { key: 'c', text: 'Vierzig Erwachsene.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Freundschaft über hunderte Kilometer – Warum Nähe heute anders entsteht',
            subhead: 'Kultur & Gesellschaft · Wochenjournal',
            paragraphs: [
              {
                de: 'Wer heute studiert, eine Ausbildung beginnt oder eine neue Arbeitsstelle annimmt, zieht deutlich häufiger in eine andere Stadt als noch die Generation der eigenen Eltern. Dadurch werden viele enge Jugend- und Studienfreundschaften zu Fernfreundschaften. Lange galt das Vorurteil, solche Beziehungen würden fast automatisch zerbrechen – neuere Beobachtungen zeigen jedoch, dass Freundschaften über große Entfernungen sehr stabil bleiben können, wenn beide Seiten ihre Gewohnheiten anpassen.',
                marks: [
                  ['dass Freundschaften über große Entfernungen sehr stabil bleiben können, wenn beide Seiten ihre Gewohnheiten anpassen', 'answer'],
                ],
              },
              {
                de: 'Die Psychologin Dr. Kerstin Lange aus Münster hat dafür einhundertachtzig Erwachsene befragt, deren beste Freunde mehr als zweihundert Kilometer entfernt wohnen. Ihr wichtigstes Ergebnis überraschte viele: Nicht tägliches Chatten oder flüchtige Klicks in sozialen Netzwerken halten eine Freundschaft lebendig, sondern verlässliche kleine Rituale – etwa ein fester monatlicher Anruf beim Spazierengehen oder eine echte Postkarte mitten aus dem Alltag.',
                marks: [
                  ['Nicht tägliches Chatten oder flüchtige Klicks in sozialen Netzwerken', 'trap'],
                  ['sondern verlässliche kleine Rituale – etwa ein fester monatlicher Anruf beim Spazierengehen', 'answer'],
                ],
              },
              {
                de: 'Eine besonders tückische Falle nennt Lange das „schlechte Gewissen“. Viele Menschen schieben einen Anruf wochenlang vor sich her, weil sie glauben, erst dann telefonieren zu dürfen, wenn sie zwei ruhige Stunden am Stück frei haben. Danach schämen sie sich für die lange Funkstille und melden sich gar nicht mehr. Besser sei es, die Erwartung zu senken: Eine dreiminütige Sprachnachricht von der Bushaltestelle wirkt oft herzlicher als wochenlanges Warten auf den perfekten Abend.',
                marks: [
                  ['weil sie glauben, erst dann telefonieren zu dürfen, wenn sie zwei ruhige Stunden am Stück frei haben', 'answer'],
                  ['Eine dreiminütige Sprachnachricht', 'clue'],
                ],
              },
              {
                de: 'Dennoch können digitale Kontakte echte Begegnungen nicht völlig ersetzen. Paare von Freunden, die mindestens ein- oder zweimal im Jahr ein gemeinsames Wochenende planen – manchmal sogar genau auf halber Strecke in einer dritten Stadt, um Reisezeit zu sparen –, berichten von deutlich tieferem Vertrauen als jene, die nur Nachrichten schreiben.',
                marks: [
                  ['mindestens ein- oder zweimal im Jahr ein gemeinsames Wochenende planen', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Leihgroßeltern gesucht – Wenn Wahlfamilie den Alltag rettet',
            subhead: 'Norddeutsche Familienzeitung · Reportage',
            paragraphs: [
              {
                de: 'Wenn junge Eltern für den Beruf in eine Großstadt ziehen, leben die eigenen Großeltern oft hunderte Kilometer weit weg. In Bremen bringt der gemeinnützige Verein „Herzbrücke“ deshalb seit sechs Jahren Familien ohne Verwandte vor Ort mit aktiven Seniorinnen und Senioren zusammen, die gern Zeit mit Kindern verbringen – sogenannte Leihgroßeltern.',
                marks: [
                  ['Familien ohne Verwandte vor Ort mit aktiven Seniorinnen und Senioren zusammen', 'clue'],
                ],
              },
              {
                de: 'Ein glückliches Beispiel sind der 71-jährige frühere Tischler Dieter Kuhn und Familie Weber. Seit dem letzten Herbst holt Dieter die sechsjährige Emilia jeden Mittwochnachmittag aus der Grundschule ab, baut mit ihr kleine Vogelhäuschen und übt Lesen, während Emilias Mutter Spätschicht im Krankenhaus hat. Die Vermittlung ist streng ehrenamtlich: Die Seniorinnen und Senioren erhalten keinen Stundenlohn, lediglich Fahrtkosten oder Eintritte bei gemeinsamen Ausflügen übernehmen die Eltern.',
                marks: [
                  ['Die Seniorinnen und Senioren erhalten keinen Stundenlohn, lediglich Fahrtkosten oder Eintritte bei gemeinsamen Ausflügen übernehmen die Eltern', 'answer'],
                ],
              },
              {
                de: 'Damit sich alle Beteiligten von Anfang an sicher fühlen, prüft der Verein jede Paarung sorgfältig. Interessierte ältere Menschen führen zunächst ein persönliches Einführungsgespräch, legen ein erweitertes polizeiliches Führungszeugnis vor und treffen die Familie zweimal unverbindlich im Park oder im Café, bevor regelmäßige Nachmittage vereinbart werden.',
                marks: [
                  ['führen zunächst ein persönliches Einführungsgespräch, legen ein erweitertes polizeiliches Führungszeugnis vor und treffen die Familie zweimal unverbindlich im Park oder im Café', 'answer'],
                ],
              },
              {
                de: 'Inzwischen übersteigt die Nachfrage das Angebot bei Weitem: Über vierzig Bremer Familien stehen derzeit auf der Warteliste. Projektleiterin Petra Niemann stellt im Gespräch mit neuen Eltern aber immer eines klar: „Leihgroßeltern sind keine billige Haushaltshilfe und kein Babysitter auf Abruf. Entscheidend ist eine echte, herzliche Beziehung, aus der beide Generationen Freude und Geborgenheit schöpfen.“',
                marks: [
                  ['Über vierzig Bremer Familien stehen derzeit auf der Warteliste', 'trap'],
                  ['Leihgroßeltern sind keine billige Haushaltshilfe und kein Babysitter auf Abruf. Entscheidend ist eine echte, herzliche Beziehung', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Was erklärt Text 1 vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Warum junge Berufstätige heute seltener den Wohnort wechseln.' },
              { key: 'b', label: 'b', text: 'Wie enge Freundschaften trotz großer Entfernung dauerhaft funktionieren können.' },
              { key: 'c', label: 'c', text: 'Welche Messenger-Apps sich am besten für Gruppenchats eignen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'dass Freundschaften über große Entfernungen sehr stabil bleiben können, wenn beide Seiten ihre Gewohnheiten anpassen',
            explain: {
              en: 'Text 1 focuses on how long-distance friendships stay strong through small habits, short messages, and occasional in-person weekends.',
              ne: 'पाठ १ को मुख्य विषय नै टाढा बसे पनि स-साना बानी र भेटघाटबाट गहिरो मित्रता कसरी टिकाइराख्न सकिन्छ भन्ने हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was hält eine Fernfreundschaft laut Dr. Kerstin Lange am besten lebendig?',
            options: [
              { key: 'a', label: 'a', text: 'Tägliche kurze Kommentare und Klicks in sozialen Medien.' },
              { key: 'b', label: 'b', text: 'Zweistündige Videokonferenzen an jedem einzelnen Wochenende.' },
              { key: 'c', label: 'c', text: 'Verlässliche kleine Rituale wie ein monatliches Telefonat beim Spazieren.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nicht-Sondern-Falle',
              en: 'Not-A-But-C Trap',
              ne: 'यो होइन बरु त्यो जाल',
            },
            evidence: 'sondern verlässliche kleine Rituale – etwa ein fester monatlicher Anruf beim Spazierengehen',
            explain: {
              en: 'Lange explicitly rejects daily chatting and social-media clicks ("Nicht tägliches Chatten") and highlights reliable small rituals like a monthly walking call.',
              ne: 'दैनिक च्याट वा लाइक होइन, महिनामा एकपटक हिँड्दै फोन गर्नेजस्ता भरपर्दा स-साना बानीले मित्रता जीवित राख्छ भनिएको छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Warum melden sich manche weit entfernte Freunde oft wochenlang nicht?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie meinen, sie bräuchten dafür sehr viel ungestörte Zeit.' },
              { key: 'b', label: 'b', text: 'Weil ihnen die Handykosten für lange Anrufe zu teuer sind.' },
              { key: 'c', label: 'c', text: 'Weil sie keinen Spaß mehr an Gesprächen über den Alltag haben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ursachen-Paraphrase',
              en: 'Cause Paraphrase',
              ne: 'कारणको समानार्थी रूप',
            },
            evidence: 'weil sie glauben, erst dann telefonieren zu dürfen, wenn sie zwei ruhige Stunden am Stück frei haben',
            explain: {
              en: 'Many keep postponing a call because they assume they need two quiet uninterrupted hours ("zwei ruhige Stunden am Stück") before picking up the phone.',
              ne: 'लगातार दुई घण्टा फुर्सद भए मात्र फोन गर्नुपर्छ भन्ने सोचले गर्दा धेरैले हप्तौँसम्म फोन सार्छन् भनिएको छ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was gilt für die finanzielle Regelung bei den „Leihgroßeltern“ in Bremen?',
            options: [
              { key: 'a', label: 'a', text: 'Die älteren Helfer bekommen einen festen Stundenlohn von den Eltern.' },
              { key: 'b', label: 'b', text: 'Die Senioren müssen alle Eintrittskarten für Ausflüge selbst bezahlen.' },
              { key: 'c', label: 'c', text: 'Die Hilfe ist unbezahlt, aber Ausgaben für gemeinsame Ausflüge tragen die Eltern.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausnahme-Falle',
              en: 'Volunteer-Plus-Expenses Trap',
              ne: 'स्वयंसेवा र खर्चको अपवाद जाल',
            },
            evidence: 'Die Seniorinnen und Senioren erhalten keinen Stundenlohn, lediglich Fahrtkosten oder Eintritte bei gemeinsamen Ausflügen übernehmen die Eltern',
            explain: {
              en: 'It is strictly volunteer work with no hourly wage ("keinen Stundenlohn"), while parents reimburse travel fares and entrance fees for joint outings.',
              ne: 'उनीहरूले तलब पाउँदैनन्, तर घुम्न जाँदाको भाडा र टिकट खर्चचाहिँ अभिभावकले व्यहोर्छन्।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Welche Schritte gehören beim Verein „Herzbrücke“ zur Vorbereitung vor festen Treffen?',
            options: [
              { key: 'a', label: 'a', text: 'Ein persönliches Gespräch, ein Führungszeugnis und zwei Kennenlerntreffen.' },
              { key: 'b', label: 'b', text: 'Ein mehrwöchiges Praktikum in einer Bremer Grundschule.' },
              { key: 'c', label: 'c', text: 'Eine schriftliche Empfehlung durch die eigenen Großeltern der Familie.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Aufzählungs-Treffer',
              en: 'Three-Step Checklist Match',
              ne: 'तीन चरणको मिलान',
            },
            evidence: 'führen zunächst ein persönliches Einführungsgespräch, legen ein erweitertes polizeiliches Führungszeugnis vor und treffen die Familie zweimal unverbindlich im Park oder im Café',
            explain: {
              en: 'Paragraph 3 lists all three safeguards: an introduction talk, an extended police clearance certificate, and two casual meetings in a park or café.',
              ne: 'तेस्रो अनुच्छेदमा तीनै चरण स्पष्ट छन्: परिचय कुराकानी, प्रहरी चारित्रिक प्रमाणपत्र र पार्क वा क्याफेमा दुईपटक सामान्य भेटघाट।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was hebt Projektleiterin Petra Niemann im letzten Abschnitt besonders hervor?',
            options: [
              { key: 'a', label: 'a', text: 'Dass es derzeit mehr freiwillige Seniorinnen und Senioren als suchende Familien gibt.' },
              { key: 'b', label: 'b', text: 'Dass eine herzliche Beziehung im Mittelpunkt steht und keine billige Haushaltshilfe.' },
              { key: 'c', label: 'c', text: 'Dass Eltern die Leihgroßeltern jederzeit kurzfristig als Babysitter rufen dürfen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Umkehrungs-Falle',
              en: 'Demand-Flip & Role-Boundary Trap',
              ne: 'माग उल्ट्याउने र भूमिका सीमाको जाल',
            },
            evidence: 'Leihgroßeltern sind keine billige Haushaltshilfe und kein Babysitter auf Abruf. Entscheidend ist eine echte, herzliche Beziehung',
            explain: {
              en: 'Option a flips the demand (over 40 families are waiting), and c contradicts "kein Babysitter auf Abruf". Option b directly matches Petra Niemann’s quote.',
              ne: 'a मा माग उल्ट्याइएको छ (४० परिवार पर्खाइमा छन्) र c मा आकस्मिक बेबीसिटर होइन भनिएको कुरा काटिन्छ। b पेट्रा निमानको भनाइसँग ठ्याक्कै मिल्छ।',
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
          prompt: 'Ihre Schwester möchte am Samstagabend ins Theater gehen und sucht eine geprüfte Babysitterin für ihren dreijährigen Sohn.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Familie, Kinderbetreuung & gemeinsame Zeit',
            cards: [
              {
                key: 'a',
                title: 'Familienhotel „Bergblick“ im Allgäu – Drei-Generationen-Woche',
                de: 'Gemeinsam verreisen mit Großeltern, Eltern und Enkeln! Großzügige Familienzimmer mit Verbindungstür, komplett barrierefreie Spazierwege für Rollator und Kinderwagen sowie tägliches Bauernhof-Programm für Kinder. Halbpension inklusive!',
                marks: [
                  ['Großeltern, Eltern und Enkeln', 'clue'],
                  ['komplett barrierefreie Spazierwege', 'answer'],
                  ['tägliches Bauernhof-Programm für Kinder', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Stadtteilzentrum „Buntes Haus“ – Offenes Eltern-Kind-Café',
                de: 'Frisch gebackene Eltern aufgepasst! Montag bis Freitag von 9:30 bis 12:00 Uhr treffen sich Mütter und Väter mit Babys und Kleinkindern bis 3 Jahre bei Kaffee und Tee. Großer Krabbelteppich und kostenlose Tauschecke für Babykleidung – einfach vorbeikommen!',
                marks: [
                  ['Montag bis Freitag von 9:30 bis 12:00 Uhr', 'clue'],
                  ['Mütter und Väter mit Babys', 'answer'],
                  ['kostenlose Tauschecke für Babykleidung', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Festservice „Tafelrund“ – Catering & Geschirrverleih',
                de: 'Sie planen eine Hochzeit, einen runden Geburtstag oder ein Gartenfest für 20 bis 120 Gäste? Wir liefern frische warme und kalte Buffets (auch vegetarisch und kindgerecht) und verleihen Teller, Gläser sowie Besteck – die wir ungespült wieder abholen!',
                marks: [
                  ['für 20 bis 120 Gäste', 'clue'],
                  ['liefern frische warme und kalte Buffets', 'answer'],
                  ['verleihen Teller, Gläser sowie Besteck', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Babysitter-Agentur „Kleine Eule“ – Geprüfte Abendbetreuung',
                de: 'Endlich mal wieder entspannt ins Kino oder Theater? Unsere geschulten Studierenden mit Erste-Hilfe-Kurs betreuen Kinder zwischen 1 und 10 Jahren zuverlässig an Werktags- und Wochenendabenden bei Ihnen zu Hause (bis maximal 23:00 Uhr, keine Übernachtungs- oder Nachtschichtbetreuung).',
                marks: [
                  ['an Werktags- und Wochenendabenden bei Ihnen zu Hause', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Wohnberatung „Zusammenleben e. V.“ – Infoabend Mehrgenerationenwohnen',
                de: 'Sie möchten im Alter nicht allein wohnen und interessieren sich für ein gemeinschaftliches Wohnprojekt? Bei unserem kostenlosen Informationsabend am Donnerstag um 19:00 Uhr erklären Experten alles zu Finanzierung, Mietmodellen und Hausregeln.',
                marks: [
                  ['kostenlosen Informationsabend', 'answer'],
                  ['Finanzierung, Mietmodellen und Hausregeln', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Ferienbetreuung „Abenteuerwald“ – Naturwoche für Grundschulkinder',
                de: 'Berufstätige Eltern können aufatmen: In den Sommer- und Herbstferien betreuen unsere Naturpädagogen Schulkinder von 6 bis 10 Jahren von Montag bis Freitag (8:00 bis 16:00 Uhr). Gemeinsames Stockbrot, Waldspiele und warmes Mittagessen sind im Preis enthalten.',
                marks: [
                  ['Sommer- und Herbstferien', 'answer'],
                  ['Schulkinder von 6 bis 10 Jahren von Montag bis Freitag (8:00 bis 16:00 Uhr)', 'answer'],
                  ['warmes Mittagessen sind im Preis enthalten', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Familienberatung „Brücke“ – Konflikte gemeinsam klären',
                de: 'Spannungen zwischen Geschwistern, Eltern oder Generationen belasten oft die ganze Familie – etwa rund um Pflege oder Erbschaft. Unsere neutralen Mediatorinnen begleiten klärende Gespräche vor Ort oder per Video, auf Wunsch auch abends nach der Arbeit.',
                marks: [
                  ['Spannungen zwischen Geschwistern, Eltern oder Generationen', 'answer'],
                  ['rund um Pflege', 'clue'],
                  ['auch abends nach der Arbeit', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Kinder-Schwimmschule „Seepferdchen“ – Wochenendkurse',
                de: 'Spielerisch sicher schwimmen lernen! Kleine Gruppen für Kinder von 5 bis 9 Jahren immer samstags im warmen Lehrschwimmbecken. Eltern können bequem vom Cafébereich aus zusehen.',
                marks: [
                  ['immer samstags', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Tagespflege-Büro „Sonnenstrahl“ – Kleinkinder (1–3 Jahre)',
                de: 'Qualifizierte Tagesmütter und Tagesväter betreuen Kinder von 1 bis 3 Jahren in familiären Kleingruppen. Betreuungszeiten sind ausschließlich Montag bis Freitag von 7:30 bis 15:30 Uhr; keine Abend-, Wochenend- oder Übernachtungsbetreuung.',
                marks: [
                  ['Kinder von 1 bis 3 Jahren', 'trap'],
                  ['ausschließlich Montag bis Freitag von 7:30 bis 15:30 Uhr', 'trap'],
                  ['keine Abend-, Wochenend- oder Übernachtungsbetreuung', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'Nachbarschafts-App „KiezHelfer“ – Einkaufshilfe & Besuchsdienst',
                de: 'Ehrenamtliche Nachbarinnen helfen Senioren beim Einkaufen, bei Arztwegen oder gemeinsamen Spaziergängen – rund um die Uhr planbar und komplett gebührenfrei. Hinweis: Wir vermitteln keine Kinderbetreuung und keine medizinische Pflege.',
                marks: [
                  ['rund um die Uhr planbar', 'trap'],
                  ['keine Kinderbetreuung', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihre Eltern feiern bald Silberhochzeit mit 50 Gästen im Garten und suchen einen Anbieter, der das Essen liefert und auch Geschirr verleiht.',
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
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'Wir liefern frische warme und kalte Buffets (auch vegetarisch und kindgerecht) und verleihen Teller, Gläser sowie Besteck',
            explain: {
              en: 'Ad c covers garden parties for 20–120 guests (fits 50), delivers warm and cold buffets, and rents out plates, glasses, and cutlery.',
              ne: 'विज्ञापन c ले २०–१२० पाहुनाको बगैँचा भोजका लागि खाना पुर्‍याउने र थाल-गिलास-चम्चा भाडामा दिने दुवै सेवा दिन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Sie möchten mit Ihren Kindern und Ihren älteren Eltern in den Bergen Urlaub machen; wichtig sind barrierefreie Wege und Kinderprogramm.',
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
              de: 'Mehrgenerationen-Match',
              en: 'Three-Generation Holiday Match',
              ne: 'तीन पुस्ताको बिदा मिलान',
            },
            evidence: 'komplett barrierefreie Spazierwege für Rollator und Kinderwagen sowie tägliches Bauernhof-Programm für Kinder',
            explain: {
              en: 'Ad a (Familienhotel „Bergblick“ in the Allgäu mountains) is built specifically for three generations with step-free paths and a daily farm program for kids.',
              ne: 'विज्ञापन a पहाडको होटेलमा हजुरबुबा-हजुरआमा, आमाबुबा र बच्चा तीनै पुस्ताका लागि बाधा-रहित बाटो र दैनिक बाल कार्यक्रम छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Eine Bekannte streitet seit Monaten mit ihren Geschwistern über die Pflege der Mutter und sucht abends professionelle Hilfe für ein Gespräch.',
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
              de: 'Themen-und-Zeit-Match',
              en: 'Topic & Evening-Slot Match',
              ne: 'विषय र साँझको समय मिलान',
            },
            evidence: 'Spannungen zwischen Geschwistern, Eltern oder Generationen belasten oft die ganze Familie – etwa rund um Pflege oder Erbschaft. Unsere neutralen Mediatorinnen begleiten klärende Gespräche vor Ort oder per Video, auf Wunsch auch abends nach der Arbeit.',
            explain: {
              en: 'Ad g offers neutral mediation for sibling conflicts over caregiving ("rund um Pflege"), including evening appointments after work.',
              ne: 'विज्ञापन g मा दाजुभाइ-दिदीबहिनीबीच आमाबुबाको स्याहारबारे हुने विवाद मिलाउन बेलुकासमेत परामर्श उपलब्ध छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Nachbarin muss in den Sommerferien arbeiten und sucht von Montag bis Freitag eine Ganztagsbetreuung mit Mittagessen für ihren achtjährigen Sohn.',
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
              de: 'Alters-und-Ferien-Match',
              en: 'Age & Holiday Care Match',
              ne: 'उमेर र बिदा हेरचाह मिलान',
            },
            evidence: 'In den Sommer- und Herbstferien betreuen unsere Naturpädagogen Schulkinder von 6 bis 10 Jahren von Montag bis Freitag (8:00 bis 16:00 Uhr). Gemeinsames Stockbrot, Waldspiele und warmes Mittagessen sind im Preis enthalten.',
            explain: {
              en: 'Ad f covers ages 6–10 (fits an 8-year-old) during summer holidays, Monday to Friday 8:00–16:00, with warm lunch included.',
              ne: 'विज्ञापन f मा गर्मी बिदाभरि सोमबारदेखि शुक्रबार ८–४ बजेसम्म ६–१० वर्षका बच्चाका लागि तातो खाजासहित पूरा दिनको हेरचाह छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihr Cousin ist gerade Vater geworden und möchte vormittags andere Eltern mit Babys treffen und kostenlos Babykleidung tauschen.',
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
              de: 'Vormittags-und-Tausch-Match',
              en: 'Morning & Clothing-Swap Match',
              ne: 'बिहान र लुगा साटासाट मिलान',
            },
            evidence: 'Montag bis Freitag von 9:30 bis 12:00 Uhr treffen sich Mütter und Väter mit Babys und Kleinkindern bis 3 Jahre bei Kaffee und Tee. Großer Krabbelteppich und kostenlose Tauschecke für Babykleidung',
            explain: {
              en: 'Ad b runs weekday mornings 9:30–12:00 for mothers and fathers with babies and offers a free swap corner for baby clothes.',
              ne: 'विज्ञापन b बिहान ९:३०–१२:०० बजे साना बच्चा भएका आमाबुबाको भेटघाट र निःशुल्क लुगा साटासाट गर्ने ठाउँ हो।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Eine alleinerziehende Krankenschwester sucht dringend eine Kinderbetreuung, die ihre zweijährige Tochter auch nachts während ihrer Nachtschichten betreut.',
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
              en: 'Zero-Match Trap (i & j both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'keine Abend-, Wochenend- oder Übernachtungsbetreuung',
            explain: {
              en: 'This is the required "0" (no match)! Ad i cares for ages 1–3 only until 15:30 with no overnight care; ad d is only for evening outings, and ad j explicitly offers no childcare.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन i दिउँसो ३:३० सम्म मात्र हो र राति हेरचाह गर्दैन; d साँझको छोटो समयका लागि मात्र हो र j ले बाल हेरचाह गर्दैन।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Onkel überlegt, im Ruhestand in ein Mehrgenerationenhaus zu ziehen, und sucht eine kostenlose Infoveranstaltung zu Finanzierung und Hausregeln.',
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
              de: 'Direktes-Themen-Match',
              en: 'Direct Topic Match',
              ne: 'सीधा विषय मिलान',
            },
            evidence: 'Bei unserem kostenlosen Informationsabend am Donnerstag um 19:00 Uhr erklären Experten alles zu Finanzierung, Mietmodellen und Hausregeln.',
            explain: {
              en: 'Ad e offers a free Thursday info evening covering financing, rent models, and house rules for multigenerational housing.',
              ne: 'विज्ञापन e मा बहु-पुस्ता आवासको आर्थिक पक्ष, भाडा र घरका नियमबारे निःशुल्क जानकारी साँझ उपलब्ध छ।',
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
          'In einer Familienzeitschrift wird die Frage diskutiert: „Sollten Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person dafür, dass Großeltern regelmäßig fest auf ihre Enkelkinder aufpassen? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Klaus dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
          answer: 'Nein',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Großeltern fest in die Kinderbetreuung einbinden?',
            cards: [
              {
                key: '20',
                title: 'Sabine, 67, Kiel',
                de: 'Ich liebe meine drei Enkel über alles und fahre mit ihnen gern mal spontan in den Tierpark. Aber eine feste wöchentliche Pflicht möchte ich auf keinen Fall übernehmen! Nach vierzig Arbeitsjahren genieße ich endlich meine Freiheit, verreise gern und singe im Chor. Großeltern sollten liebevolle Begleiter bleiben, keine unbezahlten Ersatzeltern mit festem Dienstplan.',
                marks: [
                  ['Ich liebe meine drei Enkel über alles', 'trap'],
                  ['Aber eine feste wöchentliche Pflicht möchte ich auf keinen Fall übernehmen!', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Lakshmi Shrestha, 20, Heidelberg',
                de: 'In meiner Heimatstadt Kathmandu bin ich in einer lebendigen Großfamilie aufgewachsen, in der meine Großeltern nach der Schule immer da waren. Diese feste gemeinsame Zeit hat mir unglaublich viel Ruhe und Geborgenheit gegeben und meine berufstätigen Eltern spürbar entlastet. Wenn alle Seiten herzlich zustimmen, finde ich regelmäßige Großeltern-Nachmittage absolut wunderbar.',
                marks: [
                  ['Wenn alle Seiten herzlich zustimmen, finde ich regelmäßige Großeltern-Nachmittage absolut wunderbar.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Markus, 38, Dortmund',
                de: 'Bei uns hat das leider gar nicht funktioniert. Sobald meine Eltern jeden Dienstag und Donnerstag auf die Kinder aufpassten, gab es ständig Reibereien über Süßigkeiten, Fernsehzeiten und Schlafenszeiten. Seit wir auf professionelle Kita-Betreuung setzen und Oma und Opa wieder entspannt sonntags zu Besuch kommen, ist unser Familienfrieden viel besser.',
                marks: [
                  ['Bei uns hat das leider gar nicht funktioniert.', 'clue'],
                  ['Seit wir auf professionelle Kita-Betreuung setzen und Oma und Opa wieder entspannt sonntags zu Besuch kommen, ist unser Familienfrieden viel besser.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Elke, 71, Regensburg',
                de: 'Seit meine beiden Enkelsöhne in der Grundschule sind, hole ich sie jeden Dienstag und Donnerstag fest ab, koche ihr Lieblingsessen und wir erledigen zusammen die Hausaufgaben. Dieser feste Rhythmus hält mich im Ruhestand körperlich und geistig fit, vertreibt jede Einsamkeit und schenkt mir ein tiefes Vertrauen zu den Kindern. Ich kann das anderen Großeltern nur wärmstens empfehlen!',
                marks: [
                  ['Ich kann das anderen Großeltern nur wärmstens empfehlen!', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Farah, 34, Frankfurt',
                de: 'Natürlich träumen viele Eltern von mehr familiärer Rückendeckung, aber man muss realistisch bleiben: Heute arbeiten viele Menschen selbst bis siebenundsechzig oder wohnen weit entfernt in einer anderen Stadt. Zu erwarten, dass Großeltern regelmäßig Lücken stopfen, setzt ältere Angehörige nur unter Druck – stattdessen brauchen wir endlich genügend verlässliche Kita-Plätze für alle.',
                marks: [
                  ['träumen viele Eltern von mehr familiärer Rückendeckung', 'trap'],
                  ['Zu erwarten, dass Großeltern regelmäßig Lücken stopfen, setzt ältere Angehörige nur unter Druck – stattdessen brauchen wir endlich genügend verlässliche Kita-Plätze für alle.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Jochen, 45, Dresden',
                de: 'Kinder lernen bei Oma und Opa eine Geduld, alte Geschichten und praktische Handgriffe, die keine Einrichtung der Welt ersetzen kann. Wenn Großeltern fest einen Tag pro Woche übernehmen, freuen sich die Enkel die ganze Woche auf diesen besonderen Tag, und die Eltern gewinnen verlässlichen Freiraum für Arbeit und Partnerschaft. Deshalb bin ich klar für eine feste Einbindung.',
                marks: [
                  ['Deshalb bin ich klar für eine feste Einbindung.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Tanja, 29, Oldenburg',
                de: 'Im seltenen Notfall mal kurz einzuspringen ist natürlich großartig. Aber sobald man Großeltern dauerhaft und fest in den Wochenplan einrechnet, entsteht ein riskantes System: Wird die Großmutter krank oder braucht selbst Erholung, bricht der ganze Alltag zusammen und viele Ältere plagt ein schlechtes Gewissen. Besser bleibt es bei freiwilligen Besuchen ohne feste Verpflichtung.',
                marks: [
                  ['Im seltenen Notfall mal kurz einzuspringen ist natürlich großartig.', 'trap'],
                  ['Besser bleibt es bei freiwilligen Besuchen ohne feste Verpflichtung.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Sabine dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Liebe-Ja-Pflicht-Nein-Falle',
              en: 'Love-Kids-But-No-Duty Trap',
              ne: 'माया गरे पनि नियमित ड्युटी हुँदैन भन्ने जाल',
            },
            evidence: 'Aber eine feste wöchentliche Pflicht möchte ich auf keinen Fall übernehmen!',
            explain: {
              en: 'Sabine adores her grandchildren and enjoys spontaneous zoo trips, but firmly rejects ("auf keinen Fall") a fixed weekly duty after 40 years of working.',
              ne: 'साबिनालाई नातिनातिना धेरै प्यारा लाग्छन्, तर "Aber" पछि उनले साप्ताहिक नियमित जिम्मेवारी कुनै हालतमा लिन्नँ ("auf keinen Fall") भन्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Lakshmi dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Warm Support from Experience',
              ne: 'आफ्नै अनुभवबाट स्पष्ट समर्थन',
            },
            evidence: 'Wenn alle Seiten herzlich zustimmen, finde ich regelmäßige Großeltern-Nachmittage absolut wunderbar.',
            explain: {
              en: 'Drawing on her childhood in Kathmandu, Lakshmi calls regular grandparent afternoons wonderful ("absolut wunderbar") because they comfort children and help working parents.',
              ne: 'काठमाडौँको आफ्नै बाल्यकाल सम्झँदै लक्ष्मीले सबै राजी हुँदा हजुरबुबा-हजुरआमासँगको नियमित समय एकदम गजब हुन्छ भनेर समर्थन गर्छिन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Markus dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Erfahrungs-Ablehnung',
              en: 'Bad-Experience Rejection',
              ne: 'नराम्रो अनुभवबाट अस्वीकार',
            },
            evidence: 'Seit wir auf professionelle Kita-Betreuung setzen und Oma und Opa wieder entspannt sonntags zu Besuch kommen, ist unser Familienfrieden viel besser.',
            explain: {
              en: 'Regular grandparent care caused constant clashes over sweets, TV, and bedtimes; Markus prefers professional Kita care and relaxed Sunday visits.',
              ne: 'नियमित हेरचाहमा नियमका कुरामा विवाद बढेकाले मार्कुस व्यावसायिक किटा र आरामदायी आइतबारको भेट नै ठीक ठान्छन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Elke dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Empfehlungs-Zustimmung',
              en: 'Enthusiastic Endorsement',
              ne: 'उत्साहपूर्ण सिफारिस',
            },
            evidence: 'Ich kann das anderen Großeltern nur wärmstens empfehlen!',
            explain: {
              en: 'Elke loves picking up her grandsons every Tuesday and Thursday — it keeps her active and connected — and warmly recommends it to other grandparents.',
              ne: 'एल्केले हरेक मङ्गलबार र बिहीबार नातिहरू हेर्दा आफू सक्रिय र खुसी रहने बताउँदै अरूलाई पनि सिफारिस गर्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Farah dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Alternativ-Forderung',
              en: 'Kita-Instead-of-Grandparents Trap',
              ne: 'हजुरआमा होइन किटा चाहिन्छ भन्ने जाल',
            },
            evidence: 'Zu erwarten, dass Großeltern regelmäßig Lücken stopfen, setzt ältere Angehörige nur unter Druck – stattdessen brauchen wir endlich genügend verlässliche Kita-Plätze für alle.',
            explain: {
              en: 'Farah points out many grandparents still work or live far away, so expecting regular care puts unfair pressure on them; society needs reliable Kita places instead.',
              ne: 'धेरै हजुरबुबा-हजुरआमा आफैँ काम गर्ने वा टाढा बस्ने भएकाले उनीहरूलाई दबाब दिनुहुँदैन, बरु भरपर्दो किटा चाहिन्छ भन्छिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Jochen dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Direktes-Fazit',
              en: 'Explicit Conclusion Match',
              ne: 'स्पष्ट निष्कर्ष मिलान',
            },
            evidence: 'Deshalb bin ich klar für eine feste Einbindung.',
            explain: {
              en: 'Jochen closes explicitly with "Deshalb bin ich klar für eine feste Einbindung" after praising the patience and breathing room a fixed weekly day brings.',
              ne: 'योखेनले हप्ताको एक दिन हजुरबुबा-हजुरआमासँग बस्दा बालबालिका र अभिभावक दुवैलाई फाइदा हुने भन्दै स्पष्ट समर्थन गर्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Tanja dafür, dass Großeltern regelmäßig fest in die Kinderbetreuung eingebunden werden?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Notfall-vs.-Regelmäßig-Falle',
              en: 'Emergency vs. Regular-Duty Trap',
              ne: 'आपतकाल र नियमित जिम्मेवारीको जाल',
            },
            evidence: 'Besser bleibt es bei freiwilligen Besuchen ohne feste Verpflichtung.',
            explain: {
              en: 'Tanja likes rare emergency help, but warns that relying on fixed grandparent schedules is risky when illness hits and leaves visits best without obligation.',
              ne: 'आपतमा कहिलेकाहीँ सघाउनु ठीक भए पनि नियमित बाध्यता नराखी स्वैच्छिक भेटघाटमै सीमित राख्नुपर्छ भन्छिन्।',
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
          'Lesen Sie die folgende Nutzungsordnung eines Familien- und Nachbarschaftshauses. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung & Familienregeln · Familienhaus „Sonnenhof“',
            subhead: 'Gemeinnütziger Trägerverein Sonnenhof e. V. · Stand: Oktober',
            paragraphs: [
              {
                de: '1. Raumvermietung für Familienfeiern: Anwohnerinnen des Viertels und Vereinsmitglieder können unseren hellen Festsaal bis zu drei Monate im Voraus für private Familienfeste reservieren. Bei der Schlüsselübergabe im Büro muss eine Kaution von 100 Euro in bar hinterlegt werden, die Sie nach ordnungsgemäßer Abnahme vollständig zurückerhalten. Kommerzielle Werbe- oder Verkaufsveranstaltungen von Firmen sind grundsätzlich nicht gestattet.',
                marks: [
                  ['bis zu drei Monate im Voraus', 'trap'],
                  ['Bei der Schlüsselübergabe im Büro muss eine Kaution von 100 Euro in bar hinterlegt werden', 'answer'],
                  ['Kommerzielle Werbe- oder Verkaufsveranstaltungen von Firmen sind grundsätzlich nicht gestattet', 'trap'],
                ],
              },
              {
                de: '2. Offener Kinderspielraum: Unser Spielraum für Kinder unter acht Jahren darf während der Öffnungszeiten kostenfrei genutzt werden. Bitte beachten Sie jedoch ausdrücklich, dass unser Hauspersonal dort keine Aufsichtspflicht übernimmt: Mindestens eine erwachsene Begleitperson muss während der gesamten Spielzeit im Gebäude bleiben. Straßenschuhe werden im Flur abgestellt; im Spielraum sind Hausschuhe oder rutschfeste Socken Pflicht.',
                marks: [
                  ['keine Aufsichtspflicht übernimmt', 'trap'],
                  ['Mindestens eine erwachsene Begleitperson muss während der gesamten Spielzeit im Gebäude bleiben', 'answer'],
                  ['Straßenschuhe werden im Flur abgestellt', 'trap'],
                ],
              },
              {
                de: '3. Nachtruhe, Musik und Aufräumen: Aus Rücksicht auf die Seniorenwohnungen direkt über dem Festsaal müssen laute Musik und Lautsprecher auch am Freitag- und Samstagabend pünktlich um 22:00 Uhr ausgeschaltet werden. Ruhige Gespräche bei geschlossenen Fenstern sind danach noch bis 23:30 Uhr erlaubt. Vor dem Verlassen sind alle Tische abzuwischen und der Müll getrennt in die Hofbehälter zu bringen; andernfalls werden 40 Euro Reinigungspauschale von der Kaution abgezogen.',
                marks: [
                  ['müssen laute Musik und Lautsprecher auch am Freitag- und Samstagabend pünktlich um 22:00 Uhr ausgeschaltet werden. Ruhige Gespräche bei geschlossenen Fenstern sind danach noch bis 23:30 Uhr erlaubt', 'answer'],
                  ['40 Euro Reinigungspauschale von der Kaution abgezogen', 'trap'],
                ],
              },
              {
                de: '4. Speisen, Allergien und Getränke: Familien dürfen gern eigene Kuchen und kalte Buffets mitbringen sowie die Teeküche und das Hausgeschirr kostenlos mitbenutzen. Wegen schwerer Allergien in unseren Krabbelgruppen sind Erdnüsse im Kinderspielraum streng verboten; im separaten Festsaal bitten wir lediglich um eine sichtbare Beschriftung. Hochprozentiger Alkohol ist im gesamten Haus untersagt; ein Glas Sekt oder Wein zum Anstoßen ist im Festsaal für Erwachsene erlaubt.',
                marks: [
                  ['Erdnüsse im Kinderspielraum streng verboten', 'clue'],
                  ['Hochprozentiger Alkohol ist im gesamten Haus untersagt', 'clue'],
                ],
              },
              {
                de: '5. Absage, Umbuchung und Fundsachen: Eine bestehende Saalbuchung kann bis spätestens sieben Tage vor dem Veranstaltungstermin kostenfrei per E-Mail storniert werden. Bei einer kurzfristigeren Absage stellen wir die Hälfte der Raumpauschale in Rechnung, es sei denn, eine andere Familie von der Warteliste übernimmt den Termin. Vergessene Jacken, Spielsachen oder Kuchenplatten bewahren wir vier Wochen im Büro auf und geben sie danach an die örtliche Kleiderkammer weiter.',
                marks: [
                  ['bis spätestens sieben Tage vor dem Veranstaltungstermin kostenfrei per E-Mail storniert werden', 'answer'],
                  ['Bei einer kurzfristigeren Absage stellen wir die Hälfte der Raumpauschale in Rechnung', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Was gilt, wenn man den Festsaal für eine Familienfeier bucht?',
            options: [
              { key: 'a', label: 'a', text: 'Beim Abholen der Schlüssel zahlt man eine Kaution in bar.' },
              { key: 'b', label: 'b', text: 'Auch Unternehmen können den Saal für Werbeabende mieten.' },
              { key: 'c', label: 'c', text: 'Der Raum lässt sich frühestens drei Tage vor der Feier reservieren.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Regel-Detail-Falle',
              en: 'Deposit & Eligibility Check',
              ne: 'धरौटी र नियम जाँच',
            },
            evidence: 'Bei der Schlüsselübergabe im Büro muss eine Kaution von 100 Euro in bar hinterlegt werden',
            explain: {
              en: 'A 100 Euro cash deposit is required when picking up the key. Company sales events are forbidden, and bookings open up to three months in advance.',
              ne: 'चाबी लिँदा अफिसमा १०० युरो नगद धरौटी राख्नुपर्छ। कम्पनीको प्रचार कार्यक्रम मनाही छ र तीन महिनाअगावै बुक गर्न मिल्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Welche Regel müssen Eltern im offenen Kinderspielraum einhalten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können ihre Kinder bis zu zwei Stunden allein beim Personal lassen.' },
              { key: 'b', label: 'b', text: 'Eine erwachsene Begleitperson muss die ganze Zeit im Haus bleiben.' },
              { key: 'c', label: 'c', text: 'Alle Kinder müssen dort feste Straßenschuhe tragen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Aufsichtspflicht-Falle',
              en: 'Supervision-Rule Trap',
              ne: 'अभिभावक उपस्थिति नियमको जाल',
            },
            evidence: 'Mindestens eine erwachsene Begleitperson muss während der gesamten Spielzeit im Gebäude bleiben',
            explain: {
              en: 'Staff do not supervise children ("keine Aufsichtspflicht"), so at least one adult must stay inside the building the entire time; street shoes stay in the hallway.',
              ne: 'कर्मचारीले बच्चाको जिम्मा लिँदैनन्, त्यसैले कम्तीमा एकजना वयस्क पूरै समय भवनभित्रै बस्नुपर्छ; बाहिरी जुत्ता करिडोरमै खोल्नुपर्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was gilt bei einer Geburtstagsfeier am Samstagabend ab 22:00 Uhr?',
            options: [
              { key: 'a', label: 'a', text: 'Alle Gäste müssen das Familienhaus spätestens um 22:00 Uhr verlassen.' },
              { key: 'b', label: 'b', text: 'Am Wochenende darf laute Musik ausnahmsweise bis 23:30 Uhr laufen.' },
              { key: 'c', label: 'c', text: 'Laute Musik muss ausgemacht werden, ruhige Gespräche bleiben bis 23:30 Uhr erlaubt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Wochenend-Ausnahme-Falle',
              en: 'Weekend-Exception Trap',
              ne: 'विकेन्ड अपवादको जाल',
            },
            evidence: 'müssen laute Musik und Lautsprecher auch am Freitag- und Samstagabend pünktlich um 22:00 Uhr ausgeschaltet werden. Ruhige Gespräche bei geschlossenen Fenstern sind danach noch bis 23:30 Uhr erlaubt',
            explain: {
              en: 'Even on Fridays and Saturdays ("auch am Freitag- und Samstagabend"), loud music stops at 22:00 sharp, while quiet talking indoors is allowed until 23:30.',
              ne: 'शुक्रबार र शनिबार साँझसमेत ठीक १० बजे ठूलो संगीत बन्द गर्नुपर्छ, तर झ्याल बन्द गरेर शान्त कुराकानीचाहिँ ११:३० सम्म गर्न पाइन्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Wann entstehen bei einer Stornierung des Festsaals keine Kosten?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn man mindestens sieben Tage vorher schriftlich per E-Mail absagt.' },
              { key: 'b', label: 'b', text: 'Immer wenn man am Vortag telefonisch im Büro Bescheid gibt.' },
              { key: 'c', label: 'c', text: 'Nur wenn man sofort einen neuen Termin im nächsten Jahr bucht.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Frist-und-Weg-Falle',
              en: 'Deadline & Channel Check',
              ne: 'समयसीमा र माध्यम जाँच',
            },
            evidence: 'bis spätestens sieben Tage vor dem Veranstaltungstermin kostenfrei per E-Mail storniert werden',
            explain: {
              en: 'Cancelling by email at least seven days before the event is completely free; later cancellations cost half the room fee unless someone from the waiting list takes the date.',
              ne: 'कार्यक्रमभन्दा कम्तीमा ७ दिनअगाडि इमेलबाट रद्द गर्दा कुनै शुल्क लाग्दैन; त्योभन्दा ढिलो गर्दा आधा शुल्क लाग्छ।',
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
          'Ihre gute Freundin Sophie ist vor einem Jahr nach Wien gezogen, deshalb sehen Sie sich nur noch selten. Letztes Wochenende haben Sie mit Ihrer ganzen Familie den 75. Geburtstag Ihrer Großmutter gefeiert. Schreiben Sie Sophie eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Berichten Sie kurz, wie die Geburtstagsfeier Ihrer Großmutter war und was Ihnen besonders gefallen hat.',
            en: 'Briefly tell Sophie what your grandmother’s birthday party was like and what you enjoyed most.',
            ne: 'हजुरआमाको जन्मदिनको भोज कस्तो रह्यो र के कुरा सबैभन्दा मन पर्‍यो छोटकरीमा लेख्नुहोस्।',
          },
          {
            de: 'Erklären Sie, warum Sie trotz der großen Entfernung gern regelmäßiger mit Sophie in Kontakt bleiben möchten.',
            en: 'Explain why you want to stay in regular touch with Sophie despite the long distance.',
            ne: 'टाढा भए पनि सोफीसँग नियमित सम्पर्कमा रहन किन चाहनुहुन्छ कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie einen konkreten Termin für ein Videogespräch oder ein gemeinsames Treffen vor.',
            en: 'Suggest a concrete date and time for a video call or meeting up.',
            ne: 'भिडियो कल वा सँगै भेटघाटको लागि एउटा निश्चित मिति र समय प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets answered with concrete details, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा ठोस विवरणसहित पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clean paragraph breaks with smooth B1 connectors (obwohl, weil, damit, dass).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (obwohl, weil, damit, dass) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Vivid family and friendship words (Kinderfotos, feste Zeiten, lebendig bleiben, Videogespräch) instead of repeating "schön".',
            ne: '"schön" दोहोर्‍याउनुको सट्टा सान्दर्भिक शब्द (Kinderfotos, feste Zeiten, lebendig bleiben, Videogespräch)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb-final Nebensätze, clean Perfekt/Präteritum mix, and polite Konjunktiv II ("Hättest du … Lust").',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया, शुद्ध काल र विनम्र Konjunktiv II ("Hättest du … Lust")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Liebe Sophie,

am Wochenende haben wir endlich den 75. Geburtstag meiner Großmutter gefeiert, und ich musste oft an dich denken! Die ganze Familie kam zusammen, wir haben zusammen gekocht und abends sogar alte Kinderfotos angeschaut. Besonders schön fand ich, dass meine Oma so viel gelacht hat.

Obwohl du jetzt in Wien wohnst, fehlst du mir hier sehr. Weil der Alltag oft so voll ist, möchte ich gern feste Zeiten einplanen, damit unsere Freundschaft lebendig bleibt.

Hättest du am nächsten Sonntag um 18 Uhr Lust auf ein langes Videogespräch?

Liebe Grüße
Lakshmi`,
          marks: [
            ['Liebe Sophie,', 'clue'],
            ['Besonders schön fand ich, dass meine Oma so viel gelacht hat.', 'answer'],
            ['Obwohl du jetzt in Wien wohnst, fehlst du mir hier sehr. Weil der Alltag oft so voll ist, möchte ich gern feste Zeiten einplanen, damit unsere Freundschaft lebendig bleibt.', 'answer'],
            ['Hättest du am nächsten Sonntag um 18 Uhr Lust auf ein langes Videogespräch?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 91 words: vivid celebration detail, heartfelt reason with clean B1 clauses ("Obwohl …", "Weil …", "damit …"), exact day/time video-call invite using Konjunktiv II, and warm du-register throughout.',
            ne: '९१ शब्दमा पूरा ४०/४० अंक: भोजको रमाइलो विवरण, "Obwohl", "Weil" र "damit" सहित स्पष्ट कारण, आइतबार साँझ ६ बजेको ठोस प्रस्ताव र साथीसँगको आत्मीय शैली मिलेको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Sophie,

wie geht es dir in Wien? Letzte Woche war der Geburtstag von meiner Oma. Es war sehr schön und wir haben viel gegessen. Alle waren da. Ich möchte mehr mit dir reden, weil wir sind gute Freunde und wohnen weit weg.

Wir müssen bald mal telefonieren oder du kommst zu Besuch. Schreib mir einfach, wann du Zeit hast!

Tschüss
Lakshmi`,
          marks: [
            ['Es war sehr schön und wir haben viel gegessen.', 'trap'],
            ['weil wir sind gute Freunde', 'trap'],
            ['Wir müssen bald mal telefonieren', 'clue'],
          ],
          why: {
            en: 'Only 26/40 (62 words): stays very vague on what made the party special, breaks verb-final order after "weil" ("weil wir sind"), and gives no concrete day or time for bullet 3.',
            ne: '६२ शब्दमा २६/४० अंक: भोजमा के विशेष मन पर्‍यो खुलेको छैन, "weil wir sind" मा क्रिया अन्त्यमा नगएको गल्ती छ र भेट वा फोनको निश्चित दिन-समय प्रस्ताव गरिएको छैन।',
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
          'In einem Online-Familienforum wird das Thema „Mehrgenerationenwohnen – eine gute Lösung für die Zukunft?“ diskutiert. Sie lesen folgenden Beitrag von Jonas: „Ich glaube nicht, dass mehrere Generationen gut unter einem Dach leben können, weil Jung und Alt völlig verschiedene Gewohnheiten haben und es schnell Streit gibt.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Jonas’ Aussage ein.',
            en: 'Briefly respond to Jonas’s point of view.',
            ne: 'योनासको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zum Zusammenleben mehrerer Generationen.',
            en: 'State your own clear opinion on multigenerational living.',
            ne: 'धेरै पुस्ता सँगै बस्नेबारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Ansicht mit einem konkreten Beispiel aus dem Alltag.',
            en: 'Back up your view with a concrete everyday example.',
            ne: 'दैनिक जीवनको एउटा ठोस उदाहरणसहित आफ्नो तर्क पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reaction to Jonas, clear stance, realistic everyday example, ~80 words, no letter greeting or sign-off.',
            ne: 'योनासको विचारमा सीधा प्रतिक्रिया, स्पष्ट धारणा, व्यावहारिक उदाहरण र करिब ८० शब्द (चिठीको सुरुवात-अन्त्य चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Natural B1 contrast and reasoning links (zwar … Trotzdem, Meiner Meinung nach, Gleichzeitig, während).',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "während" बाट सुसंगत तर्क प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Strong housing and community vocabulary (Wohnform, Partei, klare Regeln, umgekehrt, profitieren) without copying Jonas.',
            ne: 'योनासका शब्द नक्कल नगरी सान्दर्भिक B1 शब्द (Wohnform, klare Regeln, profitieren)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean subordinate clauses, passive forms ("vereinbart werden", "mitgebracht werden"), and accurate verb placement.',
            ne: 'शुद्ध सहायक वाक्य, कर्मवाच्य ("werden") र सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Jonas hat zwar recht, dass verschiedene Generationen im Alltag oft unterschiedliche Gewohnheiten haben. Trotzdem halte ich Mehrgenerationenwohnen für eine großartige Wohnform für unsere Zukunft.

Meiner Meinung nach lassen sich Konflikte leicht vermeiden, wenn jede Partei eine eigene Wohnung hat und klare Regeln vereinbart werden. Gleichzeitig entstehen im Alltag enorme Vorteile für alle.

Wenn junge Eltern zum Beispiel unerwartet länger arbeiten müssen, können ältere Nachbarn kurz auf die Kinder aufpassen, während umgekehrt schwere Einkäufe für Senioren mitgebracht werden. So wird niemand allein gelassen und das ganze Haus profitiert.`,
          marks: [
            ['Jonas hat zwar recht, dass', 'answer'],
            ['Trotzdem halte ich Mehrgenerationenwohnen für eine großartige Wohnform für unsere Zukunft.', 'answer'],
            ['wenn jede Partei eine eigene Wohnung hat und klare Regeln vereinbart werden.', 'clue'],
            ['können ältere Nachbarn kurz auf die Kinder aufpassen, während umgekehrt schwere Einkäufe für Senioren mitgebracht werden.', 'answer'],
          ],
          why: {
            en: 'Full 40/40 in 87 words: opens directly on Jonas with "zwar … Trotzdem", explains how clear rules prevent conflict, gives a vivid two-way mutual-help example, and uses natural passive constructions.',
            ne: '८७ शब्दमा पूरा ४०/४० अंक: योनासको तर्कमा "zwar … Trotzdem" बाट सिधै प्रतिक्रिया, स्पष्ट मत, बच्चा हेरचाह र किनमेल साटासाटको ठोस उदाहरण अनि शुद्ध कर्मवाच्य प्रयोग छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo alle,

ich finde das Thema interessant. Alte und junge Leute zusammen in einem Haus ist gut, aber es kann auch laut sein. Manchmal gibt es Streit, weil die alten Menschen wollen Ruhe und die Kinder spielen gern. Aber zusammen wohnen ist auch nett, weil man ist nicht allein. Es hat also gute und schlechte Seiten für alle Menschen.

Liebe Grüße`,
          marks: [
            ['Hallo alle,', 'trap'],
            ['weil die alten Menschen wollen Ruhe', 'trap'],
            ['weil man ist nicht allein.', 'trap'],
            ['Es hat also gute und schlechte Seiten', 'trap'],
          ],
          why: {
            en: 'Only 26/40 (61 words): ignores Jonas completely, adds an unneeded email greeting and sign-off, gives no real stance or concrete example, and repeats the verb-order mistake after "weil" twice.',
            ne: '६१ शब्दमा २६/४० अंक: योनासको भनाइ पूरै छुट्यो, फोरममा नचाहिने सुरुवात-अन्त्य राखियो, स्पष्ट धारणा र उदाहरण छैन, अनि दुई ठाउँमा "weil" पछि क्रियाको स्थान गलत छ।',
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
          'Sie haben sich im Familienzentrum „Rathausplatz“ für einen Informationsabend zum Thema Kinderbetreuung bei Frau Keller angemeldet. Da Ihr Cousin am Donnerstag unerwartet aus dem Ausland zu Besuch kommt, können Sie leider nicht teilnehmen. Schreiben Sie eine kurze formelle E-Mail an Frau Keller (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie kurz den Grund für Ihre Absage.',
            en: 'Apologize politely and briefly give the reason for cancelling.',
            ne: 'शिष्ट माफी मागेर आउन नसक्नुको कारण छोटकरीमा लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Sie am nächsten Termin im November teilnehmen können.',
            en: 'Ask whether you can attend the next session in November.',
            ne: 'नोभेम्बरको अर्को मितिमा सहभागी हुन मिल्छ कि मिल्दैन भनेर सोध्नुहोस्।',
          },
          {
            de: 'Bitten Sie freundlich um eine kurze Bestätigung.',
            en: 'Politely ask for a brief confirmation.',
            ne: 'छोटो पुष्टिका लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 points clearly addressed with formal greeting ("Sehr geehrte Frau Keller,") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, सही औपचारिक सुरुवात-अन्त्य र पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Concise two-paragraph layout right around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र स्पष्ट दुई अनुच्छेदको बनोट।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Appropriate formal expressions (sich entschuldigen, teilnehmen, kurze Bestätigung) with zero informal slang.',
            ne: 'उपयुक्त औपचारिक शब्द (sich entschuldigen, teilnehmen, kurze Bestätigung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct "da"-clause, polite Konjunktiv II ("Wäre es möglich, dass …"), and capitalized "Sie / Ihnen".',
            ne: 'शुद्ध "da"-वाक्य, विनम्र Konjunktiv II ("Wäre es möglich, dass …") र ठूलो अक्षरको "Sie / Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Keller,

leider kann ich am Donnerstag nicht zum Infoabend kommen, da mein Cousin unerwartet aus dem Ausland zu Besuch kommt. Dafür möchte ich mich bei Ihnen entschuldigen.

Wäre es möglich, dass ich am nächsten Termin im November teilnehme? Über eine kurze Bestätigung freue ich mich sehr.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Keller,', 'clue'],
            ['da mein Cousin unerwartet aus dem Ausland zu Besuch kommt.', 'answer'],
            ['möchte ich mich bei Ihnen entschuldigen.', 'answer'],
            ['Wäre es möglich, dass ich am nächsten Termin im November teilnehme?', 'answer'],
            ['Über eine kurze Bestätigung freue ich mich sehr.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 in 54 words: proper formal salutation and full name, clean "da"-reason + apology, polite Konjunktiv II question for the November date, and friendly request for confirmation.',
            ne: '५४ शब्दमा पूरा २०/२० अंक: सही औपचारिक सुरुवात र पूरा नाम, "da" सहित कारण र माफी, नोभेम्बरको मितिका लागि विनम्र प्रश्न र छोटो पुष्टिको अनुरोध स्पष्ट छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Keller,

ich kann am Donnerstag leider nicht kommen, weil mein Cousin besucht mich. Ich möchte aber im November zu Ihrem Infoabend kommen. Bitte schreiben Sie mir bald eine E-Mail zurück!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Keller,', 'trap'],
            ['weil mein Cousin besucht mich.', 'trap'],
            ['Bitte schreiben Sie mir bald eine E-Mail zurück!', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (35 words): "Hallo" and "Viele Grüße" break formal Sie-register, misses the apology completely, uses a pushy imperative with "!", and puts the verb in position 2 after "weil".',
            ne: '३५ शब्दमा १३/२० अंक: "Hallo" र "Viele Grüße" औपचारिक शैलीमा मिल्दैन, माफी माग्ने बुँदा पूरै छुटेको छ, आदेशजस्तो स्वर छ र "weil mein Cousin besucht" मा क्रिया स्थान गलत छ।',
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
        promptTitle: 'Ein Überraschungsfest zum Abschied einer gemeinsamen Freundin organisieren',
        directionsDe:
          'Ihre enge Freundin Hannah zieht nächsten Monat für eine neue Arbeitsstelle nach Zürich. Sie und Ihr Partner / Ihre Partnerin möchten ein kleines Überraschungsfest zum Abschied organisieren. Planen Sie gemeinsam alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wo feiern?',
            prompt: 'An welchem Tag, zu welcher Uhrzeit und an welchem Ort passt es am besten?',
            cue: 'Stichwort: Samstag ab 17:00 Uhr · Gemeinschaftsraum oder Garten',
          },
          {
            head: 'Wen einladen & wie geheim halten?',
            prompt: 'Wer soll kommen und wie verhindern Sie, dass Hannah vorher etwas merkt?',
            cue: 'Stichwort: 12 enge Freunde + Schwester · geheime Chatgruppe',
          },
          {
            head: 'Essen, Getränke & Musik?',
            prompt: 'Wie organisieren Sie das Buffet und eine schöne Stimmung?',
            cue: 'Stichwort: Mitbring-Buffet · gemeinsame Lieblings-Playlist',
          },
          {
            head: 'Abschiedsgeschenk für die Ferne?',
            prompt: 'Welches persönliche Geschenk erinnert Hannah in Zürich an ihren Freundeskreis?',
            cue: 'Stichwort: Fotoalbum mit Grüßen + Zugticket-Gutschein',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wie schön, dass wir für Hannah ein Abschiedsfest planen. Ich dachte, wir könnten einfach am Freitagabend in einem schicken Restaurant im Zentrum einen großen Tisch reservieren. Was meinst du?',
            en: 'Hi Lakshmi! Great that we’re planning a farewell party for Hannah. I thought we could just book a big table at a fancy restaurant downtown on Friday evening. What do you think?',
            ne: 'हाई लक्ष्मी! हानाको लागि बिदाइ पार्टी योजना बनाउन पाउँदा रमाइलो लाग्यो। शुक्रबार साँझ सहरको राम्रो रेस्टुरेन्टमा ठूलो टेबल बुक गरौँ कि भन्ने सोचेको थिएँ। तिमीलाई कस्तो लाग्छ?',
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Stimmt, ein Gemeinschaftsraum am Samstag ist viel gemütlicher und günstiger! Sollen wir dreißig Leute einladen und ein Catering bestellen, damit niemand kochen muss?',
            en: 'True, a community room on Saturday is much cozier and cheaper! Should we invite thirty people and order catering so nobody has to cook?',
            ne: 'हो त, शनिबार सामुदायिक हल धेरै आरामदायी र सस्तो हुन्छ! तीस जनालाई बोलाएर खाना बाहिरबाट मगाऔँ कि कसैले पकाउनु नपरोस् भनेर?',
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Ein Mitbring-Buffet ist echt persönlicher! Und was schenken wir ihr zum Abschied nach Zürich? Hast du schon eine Idee, wie wir die Aufgaben aufteilen?',
            en: 'A potluck buffet is way more personal! And what should we give her as a farewell gift for Zurich? Any idea how we should split the tasks?',
            ne: 'सबैले घरबाट खाना ल्याउने विचार झन् आत्मीय भयो! अनि जुरिख जाँदा बिदाइ उपहार के दिने? काम कसरी बाँड्ने केही सोचेकी छ्यौ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wie schön, dass wir für Hannah ein Abschiedsfest planen. Ich dachte, wir könnten einfach am Freitagabend in einem schicken Restaurant im Zentrum einen großen Tisch reservieren. Was meinst du?',
            marks: [
              ['am Freitagabend in einem schicken Restaurant', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Philipp! Die Idee, zusammen zu feiern, finde ich super, aber ein schickes Restaurant am Freitagabend wird für viele ziemlich teuer – außerdem arbeiten manche bis spät. Wie wäre es stattdessen mit Samstag ab siebzehn Uhr im kleinen Gemeinschaftsraum unseres Nachbarschaftshauses? Dort können wir in Ruhe reden, Fotos zeigen und ihre Lieblingsmusik spielen.',
            marks: [
              ['Wie wäre es stattdessen mit Samstag ab siebzehn Uhr im kleinen Gemeinschaftsraum unseres Nachbarschaftshauses?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Das stimmt, das ist viel entspannter und passt zu Hannah! Sollen wir alle dreißig Leute aus ihrem alten Verein einladen und ein Catering-Buffet bestellen?',
            marks: [
              ['alle dreißig Leute', 'trap'],
              ['Catering-Buffet bestellen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Dreißig Gäste wären mir für eine Überraschung fast zu groß – da rutscht leicht jemandem etwas heraus! Ich schlage vor, wir laden zwölf ihrer engsten Freunde plus ihre Schwester ein und eröffnen eine geheime Chatgruppe ohne Hannah. Statt teurem Catering bringt einfach jeder sein Lieblingsgericht mit, und wir stellen eine gemeinsame Playlist mit Liedern aus unserer gemeinsamen Zeit zusammen.',
            marks: [
              ['zwölf ihrer engsten Freunde plus ihre Schwester', 'answer'],
              ['geheime Chatgruppe ohne Hannah', 'answer'],
              ['bringt einfach jeder sein Lieblingsgericht mit', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Genial, ihre Schwester kann Hannah am Samstag unter einem Vorwand dorthin locken! Was meinst du zum Abschiedsgeschenk für die Zeit in Zürich?',
            marks: [
              ['Abschiedsgeschenk für die Zeit in Zürich', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Da wir ja bald eine Fernfreundschaft führen, fände ich ein selbst gestaltetes Fotoalbum wunderbar, in das jeder eine persönliche Seite klebt. Dazu legen wir zusammen für einen Zugticket-Gutschein, damit sie uns bald in Deutschland besuchen kann. Ich reserviere morgen den Raum und sammle alle Fotos ein – könntest du die geheime Chatgruppe starten und dich um Getränke und Musikbox kümmern? Einverstanden?',
            marks: [
              ['selbst gestaltetes Fotoalbum', 'answer'],
              ['Zugticket-Gutschein', 'answer'],
              ['Ich reserviere morgen den Raum und sammle alle Fotos ein', 'answer'],
              ['könntest du die geheime Chatgruppe starten', 'clue'],
              ['Einverstanden?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Examiners look for real back-and-forth teamwork: react warmly before countering ("finde ich super, aber …"), give practical reasons (cost, secrecy, personal touch), and finish by splitting tasks clearly ("Ich reserviere …, könntest du …?").',
          ne: 'परीक्षकले साँचो आपसी छलफल हेर्छन्: साथीको विचारमा नम्र प्रतिक्रिया दिएपछि विकल्प र कारण दिनुहोस्, अनि अन्त्यमा काम स्पष्ट बाँडफाँड गर्नुहोस्।',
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
        promptTitle: 'Beruf und Familie vereinbaren – wie gelingt das heute?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Machen Sie sich nur kurze Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die Punkte Ihrer Präsentation.',
            cue: 'Begrüßung · Beruf & Familie · Ablauf in 4 Schritten',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Welche Erfahrungen haben Sie selbst oder in Ihrem Umfeld mit Familie und Beruf gemacht?',
            cue: 'Beide Eltern berufstätig · feste Familienessen & Aufgaben teilen',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie organisieren Familien in Nepal meistens Arbeit und Kinderbetreuung?',
            cue: 'Großfamilie & Großeltern im Alltag · in Kathmandu immer mehr Kitas',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche Chancen und Schwierigkeiten entstehen, wenn beide Eltern arbeiten?',
            cue: 'Mehr Unabhängigkeit & Einkommen vs. Zeitdruck & fehlende Kita-Plätze',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre persönliche Meinung zusammen, danken Sie und laden Sie zu Fragen ein.',
            cue: 'Faire Aufteilung + flexible Arbeit · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir kommen nun zu Teil zwei. Bitte halten Sie Ihre Präsentation zum Thema „Beruf und Familie vereinbaren“. Sie haben etwa drei Minuten Zeit.',
            en: 'We now come to Part 2. Please give your presentation on balancing work and family. You have about three minutes.',
            ne: 'अब हामी भाग २ मा आइपुग्यौँ। कृपया "काम र परिवारको सन्तुलन" विषयमा आफ्नो प्रस्तुति दिनुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Nutzen Sie Ihre Notizen gern als Stütze, aber sprechen Sie bitte möglichst frei. Bitte beginnen Sie!',
            en: 'Feel free to glance at your notes for support, but please speak as freely as possible. Please go ahead!',
            ne: 'सहाराका लागि आफ्नो नोट हेर्न सक्नुहुन्छ, तर सकेसम्म खुलेर बोल्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Beruf und Familie vereinbaren – wie gelingt das heute?“ sprechen. Zuerst erzähle ich kurz von meinen persönlichen Erfahrungen. Danach beschreibe ich die Situation in meinem Heimatland Nepal, nenne wichtige Vor- und Nachteile und fasse zum Schluss meine eigene Meinung zusammen.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss meine eigene Meinung zusammen.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine eigenen Erfahrungen angeht, haben meine Eltern beide schon immer gearbeitet – mein Vater im technischen Bereich und meine Mutter in einem kleinen Laden. Obwohl unser Alltag manchmal ziemlich voll war, gab es zwei klare Regeln: Alle halfen im Haushalt mit, und abends aßen wir immer gemeinsam ohne Handys am Tisch. Außerdem helfe ich hier in Deutschland manchmal einer befreundeten Familie beim Babysitten und sehe, wie wichtig flexible Arbeitszeiten sind.',
            marks: [
              ['Was meine eigenen Erfahrungen angeht,', 'clue'],
              ['Alle halfen im Haushalt mit, und abends aßen wir immer gemeinsam', 'answer'],
              ['wie wichtig flexible Arbeitszeiten sind.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal spielt das familiäre Netzwerk dabei traditionell eine riesige Rolle. Viele Familien leben noch als Großfamilie unter einem Dach oder in direkter Nachbarschaft, sodass Großeltern, Tanten und Onkel nach der Schule ganz selbstverständlich auf die Kinder aufpassen. In schnell wachsenden Städten wie Kathmandu ziehen junge Paare heute allerdings öfter in kleinere eigene Wohnungen – deshalb werden dort immer mehr Kindergärten und Tagesbetreuungen genutzt, genau wie hier in Deutschland.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['Viele Familien leben noch als Großfamilie unter einem Dach', 'answer'],
              ['In schnell wachsenden Städten wie Kathmandu ziehen junge Paare heute allerdings öfter in kleinere eigene Wohnungen', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Wenn beide Eltern berufstätig sind, hat das klare Vor- und Nachteile. Ein großer Vorteil ist die finanzielle Sicherheit und Unabhängigkeit beider Partner; außerdem lernen Kinder früh, selbstständig zu sein und dass Mütter wie Väter Berufe ausüben. Auf der anderen Seite entsteht oft starker Zeitdruck, wenn ein Kind plötzlich krank wird oder ein Kita-Platz fehlt. Manchmal bleibt abends kaum noch Ruhe für gemeinsame Gespräche oder für enge Freundschaften.',
            marks: [
              ['Ein großer Vorteil ist die finanzielle Sicherheit und Unabhängigkeit beider Partner', 'answer'],
              ['Auf der anderen Seite entsteht oft starker Zeitdruck', 'answer'],
              ['wenn ein Kind plötzlich krank wird oder ein Kita-Platz fehlt.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach gelingt die Vereinbarkeit von Beruf und Familie nur im Team: Mütter und Väter sollten die Kinderbetreuung fair teilen, Arbeitgeber sollten flexible Zeiten oder Teilzeit ohne Karrierenachteile anbieten, und gute Kitas müssen verlässlich geöffnet sein. Damit bin ich am Ende meines Vortrags. Herzlichen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach gelingt die Vereinbarkeit von Beruf und Familie nur im Team:', 'answer'],
              ['Mütter und Väter sollten die Kinderbetreuung fair teilen', 'answer'],
              ['Herzlichen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Keep steady pacing (~35 seconds per slide) so Slide 3 (Nepal) and Slide 4 (pros/cons) both get full detail. Clear signpost phrases ("Was meine eigenen Erfahrungen angeht…", "Auf der anderen Seite…") lift your coherence score straight to top marks.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्डको सन्तुलन राख्नुहोस् ताकि स्लाइड ३ (नेपालको अवस्था) र स्लाइड ४ (फाइदा-बेफाइदा) दुवै राम्ररी समेटिऊन्। स्पष्ट जोड्ने वाक्य प्रयोग गर्दा प्रवाहको अंक उच्च आउँछ।',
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
          'Nach Ihrer Präsentation beantworten Sie spontan die Rückfragen Ihres Partners und der Prüfenden. Danach geben Sie Ihrem Partner Philipp ein kurzes, freundliches Feedback zu seinem Vortrag (Thema: „Fernfreundschaften pflegen – hilft das Smartphone wirklich?“) und stellen eine passende Anschlussfrage.',
        cards: [
          {
            head: '1. Spontan auf Fragen antworten',
            prompt: 'Reagieren Sie freundlich auf Fragen zu Ihrem Vortrag und begründen Sie kurz Ihre Antwort.',
            cue: '„Vielen Dank für deine Frage! Für mich persönlich ist besonders wichtig, …“',
          },
          {
            head: '2. Feedback & Rückfrage geben',
            prompt: 'Loben Sie ein konkretes Detail aus Philipps Vortrag und stellen Sie eine interessierte Frage.',
            cue: '„Dein Vortrag war sehr anschaulich, besonders … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich, wie sich das Familienleben in Kathmandu gerade verändert. Glaubst du, dass die Großfamilie in Nepal bald ganz verschwindet?',
            en: 'Thanks for your engaging talk, Lakshmi! I found it really interesting how family life in Kathmandu is changing right now. Do you think extended families in Nepal will disappear completely soon?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँमा पारिवारिक जीवन कसरी बदलिँदै छ भन्ने कुरा एकदम चाखलाग्दो लाग्यो। के नेपालमा संयुक्त परिवार छिट्टै पूरै हराउँछ जस्तो लाग्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Frau Shrestha, könnten Sie sich später persönlich vorstellen, selbst einmal in einem Mehrgenerationenhaus zu leben?',
            en: 'Thank you! Ms. Shrestha, could you personally imagine living in a multigenerational house yourself later on?',
            ne: 'धन्यवाद! सुश्री श्रेष्ठ, के तपाईं भविष्यमा आफैँ बहु-पुस्ता घरमा बस्ने कल्पना गर्न सक्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Philipp)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich, wie sich das Familienleben in Kathmandu gerade verändert. Glaubst du, dass die Großfamilie in Nepal bald ganz verschwindet?',
            marks: [
              ['dass die Großfamilie in Nepal bald ganz verschwindet?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Vielen Dank für dein freundliches Feedback, Philipp! Nein, ich glaube nicht, dass die Großfamilie in Nepal ganz verschwindet. Selbst wenn junge Paare in der Stadt eine eigene Wohnung mieten, bleiben der Kontakt und die gegenseitige Hilfe enorm eng – man besucht sich fast jede Woche und feiert alle großen Feste wie Dashain und Tihar gemeinsam mit der ganzen Verwandtschaft.',
            marks: [
              ['Vielen Dank für dein freundliches Feedback', 'clue'],
              ['ich glaube nicht, dass die Großfamilie in Nepal ganz verschwindet.', 'answer'],
              ['feiert alle großen Feste wie Dashain und Tihar gemeinsam', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage, Frau Prüferin: Ja, das kann ich mir sogar sehr gut vorstellen – unter einer Bedingung! Ich möchte gern meine eigene abgeschlossene Wohnung für Ruhe und Privatsphäre haben, aber im selben Haus mit älteren Nachbarn und Familien zusammenzuleben und sich im Alltag gegenseitig zu helfen fände ich wunderschön.',
            marks: [
              ['das kann ich mir sogar sehr gut vorstellen – unter einer Bedingung!', 'answer'],
              ['meine eigene abgeschlossene Wohnung für Ruhe und Privatsphäre', 'answer'],
              ['sich im Alltag gegenseitig zu helfen', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Philipp, deine Präsentation über Fernfreundschaften hat mir übrigens sehr gut gefallen! Besonders einleuchtend fand ich deinen Punkt, dass kurze Sprachnachrichten oft besser funktionieren als langes Warten auf ein stundenlanges Telefonat. Mich würde noch interessieren: Wie oft pro Jahr sollte man sich deiner Meinung nach mindestens persönlich sehen, damit eine Freundschaft wirklich eng bleibt?',
            marks: [
              ['hat mir übrigens sehr gut gefallen!', 'clue'],
              ['dass kurze Sprachnachrichten oft besser funktionieren', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['Wie oft pro Jahr sollte man sich deiner Meinung nach mindestens persönlich sehen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Give a genuine two-sentence answer to each question (never just "Ja, genau"), then give specific praise on your partner’s talk before asking a thoughtful open question.',
          ne: 'हरेक प्रश्नमा केवल "Ja" मात्र नभई कारणसहित २ वाक्यमा जवाफ दिनुहोस्, अनि साथीको प्रस्तुतिको कुनै ठोस बुँदा प्रशंसा गरेर खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_11
