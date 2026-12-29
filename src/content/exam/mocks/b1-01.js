// Goethe-Zertifikat B1 — Full Official-Length Examination (Übungssatz 01)
// Theme: Alltag & Gemeinschaft (neighborhood projects, volunteering, local events, city library, repair café)
// 100% original exam-calibrated B1 German (post-1996 Duden ß/ss) with forensic EN + Kathmandu NE decoding.

export const MOCK_B1_01 = {
  id: 'b1-01',
  level: 'b1',
  title: 'Übungssatz 01 · Alltag & Gemeinschaft',

  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Fünf kurze Texte (2×, Items 1–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Fünf kurze Texte',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'In diesem Prüfungsteil hören Sie fünf kurze Alltagstexte, jeweils zweimal. Prüfen Sie zu jedem Text zuerst die Aussage (Richtig oder Falsch) und wählen Sie danach die passende Lösung a, b oder c.',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Am Lindenplatz gibt es seit dieser Woche einen neuen Bücherschrank.',
            answer: 'Richtig',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Was sollen Besucher beim Bücherschrank beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Man muss für jedes Buch einen Euro einwerfen.' },
              { key: 'b', label: 'b', text: 'Man soll nur gut erhaltene Bücher hineinstellen.' },
              { key: 'c', label: 'c', text: 'Man darf Bücher höchstens eine Woche behalten.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Lindner (Nachbarschaftstreff)',
                gender: 'female',
                de: 'Hallo Herr Kaya, hier spricht Sabine Lindner vom Nachbarschaftstreff Süd. Ich rufe wegen unseres Hofflohmarkts am Samstag an.',
                marks: [['Hofflohmarkts am Samstag', 'clue']],
              },
              {
                speaker: 'Frau Lindner (Nachbarschaftstreff)',
                gender: 'female',
                de: 'Eigentlich wollten wir die Stände im Garten hinter dem Haus aufbauen, aber für das ganze Wochenende ist starker Regen gemeldet. Deshalb ziehen wir komplett in den großen Gemeindesaal nebenan um.',
                marks: [
                  ['im Garten hinter dem Haus', 'trap'],
                  ['starker Regen gemeldet', 'clue'],
                  ['in den großen Gemeindesaal nebenan um', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lindner (Nachbarschaftstreff)',
                gender: 'female',
                de: 'Sie müssen Ihren eigenen Klapptisch also nicht mitbringen, denn im Saal stehen genug Tische bereit. Kommen Sie aber bitte schon um acht Uhr dreißig statt um neun, damit wir vor der Kuchenlieferung fertig sind. Danke und bis Samstag!',
                marks: [
                  ['eigenen Klapptisch also nicht mitbringen', 'trap'],
                  ['schon um acht Uhr dreißig statt um neun', 'answer'],
                  ['Kuchenlieferung', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der Flohmarkt findet wegen des Wetters in einem geschlossenen Raum statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Planänderung („eigentlich … aber“)',
                  en: 'Changed plan pivot',
                  ne: 'योजना परिवर्तन (पहिले… तर अहिले)',
                },
                evidence: 'für das ganze Wochenende ist starker Regen gemeldet. Deshalb ziehen wir komplett in den großen Gemeindesaal nebenan um.',
                explain: {
                  en: 'She first mentions the garden as the old plan ("eigentlich"), then moves everything indoors to the parish hall because heavy rain is forecast. That matches "in einem geschlossenen Raum".',
                  ne: 'उनले पहिले बगैँचाको पुरानो योजना सुनाइन्, तर धेरै पानी पर्ने खबर भएकाले पूरै कार्यक्रम नजिकैको हल (Gemeindesaal) भित्र सारिएको बताइन्। त्यसैले उत्तर Richtig हुन्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was soll Herr Kaya am Samstagmorgen tun?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen eigenen Klapptisch mitbringen.' },
                  { key: 'b', label: 'b', text: 'Schon um halb neun zum Aufbauen kommen.' },
                  { key: 'c', label: 'c', text: 'Kuchen bei der Bäckerei abholen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Uhrzeit-Umschreibung (8:30 = halb neun)',
                  en: 'Time paraphrase & negated noun trap',
                  ne: 'समयको अर्को रूप (८:३० = halb neun)',
                },
                evidence: 'Kommen Sie aber bitte schon um acht Uhr dreißig statt um neun',
                explain: {
                  en: '"Acht Uhr dreißig" is "halb neun" (b). Option (a) is explicitly cancelled ("nicht mitbringen"), and (c) twists the cake delivery into a task for him.',
                  ne: '"Acht Uhr dreißig" भनेको "halb neun" हो, त्यसैले (b) सही छ। टेबल ल्याउनुपर्दैन भनिएको छ (a गलत), र केक त डेलिभरी आउने हो, उनले लिन जानुपर्ने होइन (c गलत)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiosprecher',
                gender: 'male',
                de: 'Und jetzt noch eine gute Nachricht für alle Leseratten aus dem Westen unserer Stadt: Die Stadtbücherei West ändert ab dem ersten Mai ihre Öffnungszeiten am Samstag.',
                marks: [['Stadtbücherei West', 'clue'], ['Öffnungszeiten am Samstag', 'clue']],
              },
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Bisher schloss das Haus samstags bereits um dreizehn Uhr. Künftig können Sie bis sechzehn Uhr Bücher ausleihen, im Lesecafé arbeiten oder Brettspiele testen.',
                marks: [
                  ['Bisher schloss das Haus samstags bereits um dreizehn Uhr', 'trap'],
                  ['bis sechzehn Uhr', 'answer'],
                ],
              },
              {
                speaker: 'Radiosprecher',
                gender: 'male',
                de: 'Auch für Familien gibt es eine Neuerung: Die beliebte Vorlesestunde für Kinder findet nicht mehr am Freitagnachmittag statt, sondern immer samstags um vierzehn Uhr dreißig im Erdgeschoss.',
                marks: [
                  ['nicht mehr am Freitagnachmittag', 'trap'],
                  ['immer samstags um vierzehn Uhr dreißig', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die Stadtbücherei West schließt ab Mai samstags früher als bisher.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Richtungs-Falle (früher vs. länger)',
                  en: 'Direction swap (earlier vs. later)',
                  ne: 'दिशा उल्ट्याउने जाल (छिटो कि ढिलो)',
                },
                evidence: 'Bisher schloss das Haus samstags bereits um dreizehn Uhr. Künftig können Sie bis sechzehn Uhr Bücher ausleihen',
                explain: {
                  en: 'It used to close at 13:00 and will now stay open until 16:00 — that is three hours later, not earlier.',
                  ne: 'पहिले दिउँसो १ बजे (१३ बजे) बन्द हुन्थ्यो, अब ४ बजे (१६ बजे) सम्म खुल्छ। पहिलेभन्दा छिटो होइन, अझ ढिलोसम्म खुल्ने भएकाले उत्तर Falsch हो।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wann findet die Vorlesestunde für Kinder künftig statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Freitagnachmittag.' },
                  { key: 'b', label: 'b', text: 'Am Samstagvormittag.' },
                  { key: 'c', label: 'c', text: 'Am Samstagnachmittag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Alt vs. Neu + Tageszeit',
                  en: 'Old slot vs. new time of day',
                  ne: 'पुरानो समय बनाम नयाँ समय',
                },
                evidence: 'nicht mehr am Freitagnachmittag statt, sondern immer samstags um vierzehn Uhr dreißig',
                explain: {
                  en: 'Friday afternoon is explicitly cancelled ("nicht mehr"). Saturday at 14:30 is Saturday afternoon ("Samstagnachmittag"), which rules out morning (b).',
                  ne: 'शुक्रबार दिउँसो अब हुँदैन ("nicht mehr")। शनिबार १४:३० बजे भनेको शनिबार दिउँसो (Samstagnachmittag) हो, त्यसैले (c) सही हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Frau Engel',
                gender: 'female',
                de: 'Guten Tag! Ich bin zum ersten Mal hier im Repair-Café. Mein Toaster heizt nicht mehr richtig. Ich vermute, dass das Kabel kaputt ist.',
                marks: [['Kabel kaputt', 'trap']],
              },
              {
                speaker: 'Tobias (Helfer)',
                gender: 'male',
                de: 'Herzlich willkommen! Zeigen Sie mal her … Nein, das Kabel sieht völlig in Ordnung aus, aber der kleine Schalter klemmt. Das lässt sich gut reparieren.',
                marks: [['kleine Schalter klemmt', 'clue'], ['lässt sich gut reparieren', 'clue']],
              },
              {
                speaker: 'Frau Engel',
                gender: 'female',
                de: 'Das klingt super! Was kostet das denn bei Ihnen?',
                marks: [['Was kostet das', 'clue']],
              },
              {
                speaker: 'Tobias (Helfer)',
                gender: 'male',
                de: 'Die Hilfe kostet nichts, wir arbeiten alle ehrenamtlich. Wer möchte, wirft am Ende einfach eine kleine Spende für Werkzeug in unsere Kasse. Haben Sie etwa zwanzig Minuten Zeit? Mein Kollege beendet gerade noch eine Nähmaschine, danach schauen wir uns Ihren Toaster sofort an.',
                marks: [
                  ['Die Hilfe kostet nichts', 'answer'],
                  ['kleine Spende', 'trap'],
                  ['beendet gerade noch eine Nähmaschine', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Frau Engel muss im Repair-Café einen festen Preis für die Reparatur bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Freiwillige Spende vs. fester Preis',
                  en: 'Voluntary donation vs. fixed fee',
                  ne: 'स्वेच्छिक सहयोग बनाम निश्चित शुल्क',
                },
                evidence: 'Die Hilfe kostet nichts, wir arbeiten alle ehrenamtlich. Wer möchte, wirft am Ende einfach eine kleine Spende',
                explain: {
                  en: 'The volunteers work for free and any donation is completely optional ("wer möchte"). So there is no fixed price.',
                  ne: 'मर्मत निःशुल्क छ र सहयोग रकम दिन मन लाग्नेले मात्र ("wer möchte") दिन्छन्। निश्चित मूल्य तिर्नुपर्दैन, त्यसैले Falsch हो।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Warum muss Frau Engel noch etwa zwanzig Minuten warten?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil zuerst ein neues Kabel besorgt werden muss.' },
                  { key: 'b', label: 'b', text: 'Weil ein Helfer gerade noch ein anderes Gerät repariert.' },
                  { key: 'c', label: 'c', text: 'Weil der Schalter nicht mehr zu retten ist.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Oberbegriff (Nähmaschine = anderes Gerät)',
                  en: 'Category paraphrase (sewing machine = another device)',
                  ne: 'अर्को शब्दमा सार (सिलाइ मेसिन = अर्को उपकरण)',
                },
                evidence: 'Mein Kollege beendet gerade noch eine Nähmaschine, danach schauen wir uns Ihren Toaster sofort an.',
                explain: {
                  en: 'The colleague is finishing a sewing machine ("ein anderes Gerät"). Both (a) and (c) contradict Tobias, who said the cable is fine and the switch can be fixed.',
                  ne: 'अर्का सहयोगी अहिले एउटा सिलाइ मेसिन बनाउँदै छन् ("ein anderes Gerät"), त्यसैले (b) सही छ। तार ठीक छ र स्विच बनाउन मिल्छ भनिएकाले (a) र (c) गलत हुन्।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Besucherin',
                gender: 'female',
                de: 'Entschuldigung, ich suche den Raum für das offene Sprachcafé. Auf dem Plakat draußen stand Raum zwölf im ersten Stock, aber dort ist abgeschlossen.',
                marks: [['Raum zwölf im ersten Stock', 'trap']],
              },
              {
                speaker: 'Hausmeister',
                gender: 'male',
                de: 'Ja, tut mir leid, der Zettel an der Tür ist wohl abgefallen. In Raum zwölf werden diese Woche die Wände frisch gestrichen.',
                marks: [['Wände frisch gestrichen', 'clue']],
              },
              {
                speaker: 'Hausmeister',
                gender: 'male',
                de: 'Die Gruppe sitzt heute Abend direkt unten im kleinen Café im Erdgeschoss. Gehen Sie einfach die Treppe runter und rechts am Empfang vorbei. Eine Anmeldung brauchen Sie übrigens nicht, jeder kann spontan dazukommen.',
                marks: [
                  ['im kleinen Café im Erdgeschoss', 'answer'],
                  ['Eine Anmeldung brauchen Sie übrigens nicht', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Wer das Sprachcafé besuchen möchte, muss sich vorher anmelden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verneinung am Schluss („brauchen Sie nicht“)',
                  en: 'End-of-clip negation',
                  ne: 'अन्त्यतिरको नकार ("चाहिँदैन")',
                },
                evidence: 'Eine Anmeldung brauchen Sie übrigens nicht, jeder kann spontan dazukommen.',
                explain: {
                  en: 'The caretaker clearly says no registration is needed and anyone can drop in spontaneously.',
                  ne: 'हाउसमाइस्टरले पहिले दर्ता (Anmeldung) चाहिँदैन, जो कोही सिधै आउन सक्छन् भनेका छन्। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wo findet das Sprachcafé heute Abend statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Raum zwölf im ersten Stock.' },
                  { key: 'b', label: 'b', text: 'Im Garten hinter dem Empfang.' },
                  { key: 'c', label: 'c', text: 'Im Café im Erdgeschoss.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Veralteter Aushang vs. aktueller Ort',
                  en: 'Outdated poster vs. actual location',
                  ne: 'पुरानो सूचना बनाम आजको ठाउँ',
                },
                evidence: 'Die Gruppe sitzt heute Abend direkt unten im kleinen Café im Erdgeschoss.',
                explain: {
                  en: 'Room 12 on the first floor (a) is being painted and locked. The group meets downstairs in the ground-floor café (c).',
                  ne: 'पहिलो तलाको कोठा १२ मा रङ लगाइँदैछ र ताला लगाइएको छ (a गलत)। समूह भुइँतलाको सानो क्याफे (Erdgeschoss) मा बसेको छ, त्यसैले (c) सही छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Hi Stefan, danke noch mal, dass du während meiner Reise nach Graz auf meine Wohnung achtest! Die fünf Tage vergehen bestimmt schnell.',
                marks: [['fünf Tage', 'clue']],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Klar, kein Problem! Wo finde ich den Ersatzschlüssel? Wie letztes Jahr unter der Fußmatte?',
                marks: [['unter der Fußmatte', 'trap']],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Nein, das war mir diesmal zu unsicher. Ich habe ihn in einem Umschlag in der Bäckerei unten im Haus abgegeben. Frau Beck kennt dich ja schon.',
                marks: [
                  ['war mir diesmal zu unsicher', 'clue'],
                  ['in der Bäckerei unten im Haus abgegeben', 'answer'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ach, und bei den Pflanzen auf dem Balkon: Den Kaktus bitte gar nicht gießen, der verträgt kein Wasser. Nur die Tomaten brauchen jeden zweiten Abend eine kleine Kanne.',
                marks: [
                  ['Den Kaktus bitte gar nicht gießen', 'trap'],
                  ['die Tomaten brauchen jeden zweiten Abend', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Stefan soll den Wohnungsschlüssel unter der Fußmatte abholen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Frage-Annahme wird abgelehnt',
                  en: 'Rejected guess from speaker 2',
                  ne: 'अर्को मान्छेको अनुमान अस्वीकार',
                },
                evidence: 'Nein, das war mir diesmal zu unsicher. Ich habe ihn in einem Umschlag in der Bäckerei unten im Haus abgegeben.',
                explain: {
                  en: 'Stefan guesses "under the doormat" like last year, but Miriam rejects it and says she left the key at the bakery downstairs.',
                  ne: 'स्टेफानले पोहोरजस्तै ढोकाको म्याटमुनि होला भनी सोधे, तर मिरियामले यसपटक असुरक्षित लाग्यो भन्दै तलको बेकरीमा छोडेको बताइन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie oft soll Stefan die Tomaten auf dem Balkon gießen?',
                options: [
                  { key: 'a', label: 'a', text: 'Jeden Abend.' },
                  { key: 'b', label: 'b', text: 'Alle zwei Tage am Abend.' },
                  { key: 'c', label: 'c', text: 'Nur einmal während der ganzen Woche.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Häufigkeits-Synonym („jeden zweiten Abend“)',
                  en: 'Frequency synonym (every second evening = every two days)',
                  ne: 'बारम्बारताको समानार्थी (एक दिन बिराएर साँझ)',
                },
                evidence: 'Nur die Tomaten brauchen jeden zweiten Abend eine kleine Kanne.',
                explain: {
                  en: '"Jeden zweiten Abend" means every second evening — i.e., every two days in the evening (b), not every single evening (a).',
                  ne: '"Jeden zweiten Abend" भन्नाले हरेक दुई दिनमा एकपटक साँझपख ("Alle zwei Tage am Abend") भन्ने बुझिन्छ, त्यसैले (b) सही छ।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Information / Führung (1×, Items 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Einführung bei einer Führung durch einen Gemeinschaftsgarten. Diesen Text hören Sie nur einmal. Entscheiden Sie während des Hörens, welche Lösung a, b oder c richtig ist.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert der Rundgang durch den Stadtgarten?',
          options: [
            { key: 'a', label: 'a', text: 'Etwa eine halbe Stunde.' },
            { key: 'b', label: 'b', text: 'Ungefähr eine Stunde.' },
            { key: 'c', label: 'c', text: 'Fast zwei Stunden.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung im Gemeinschaftsgarten',
            turns: [
              {
                speaker: 'Katrin Berg (Gartenleiterin)',
                gender: 'female',
                de: 'Schönen guten Tag zusammen! Ich bin Katrin Berg und freue mich sehr, dass Sie heute unseren Nachbarschaftsgarten am alten Güterbahnhof kennenlernen möchten. Unser Rundgang dauert etwa eine Stunde.',
                marks: [['Nachbarschaftsgarten am alten Güterbahnhof', 'clue']],
              },
              {
                speaker: 'Katrin Berg (Gartenleiterin)',
                gender: 'female',
                de: 'Viele glauben ja, dass die Stadt hier einfach einen normalen Park angelegt hat. Tatsächlich lag dieses Gelände jahrelang leer, weil die Bahn dort früher nur alte Kisten gelagert hatte. Vor sechs Jahren haben dann rund dreißig Anwohner die Initiative ergriffen, die Fläche gepachtet und selbst die ersten Hochbeete gebaut.',
                marks: [
                  ['normalen Park angelegt hat', 'trap'],
                  ['rund dreißig Anwohner die Initiative ergriffen', 'answer'],
                  ['selbst die ersten Hochbeete gebaut', 'clue'],
                ],
              },
              {
                speaker: 'Katrin Berg (Gartenleiterin)',
                gender: 'female',
                de: 'Kommen Sie bitte kurz mit hier nach links zum blauen Geräteschuppen. Wer bei uns mitmacht, muss weder Spaten noch Gießkanne kaufen und zahlt auch keine Leihgebühr. Sie nehmen einmal an einer kurzen Einführung teil, erhalten dann den Zahlencode für das Schloss und stellen die Geräte nach der Arbeit einfach sauber wieder zurück.',
                marks: [
                  ['zahlt auch keine Leihgebühr', 'trap'],
                  ['einmal an einer kurzen Einführung teil', 'answer'],
                  ['erhalten dann den Zahlencode für das Schloss', 'answer'],
                ],
              },
              {
                speaker: 'Katrin Berg (Gartenleiterin)',
                gender: 'female',
                de: 'Jetzt stehen wir zwischen den großen Holzbeeten. Bitte achten Sie genau auf die Schilder: Die nummerierten Familienbeete gehören festen Gruppen, dort darf man nichts abschneiden. Direkt daneben sehen Sie aber unser offenes Naschbeet mit den gelben Schildern – dort dürfen auch Tagesgäste gerne frische Minze, Basilikum oder ein paar Erdbeeren probieren.',
                marks: [
                  ['nummerierten Familienbeete', 'trap'],
                  ['dort darf man nichts abschneiden', 'clue'],
                  ['offenes Naschbeet mit den gelben Schildern', 'answer'],
                  ['Tagesgäste gerne frische Minze, Basilikum oder ein paar Erdbeeren probieren', 'answer'],
                ],
              },
              {
                speaker: 'Katrin Berg (Gartenleiterin)',
                gender: 'female',
                de: 'Auf dem Weg nach hinten werfen wir noch einen Blick auf unsere Regenwassertanks und die drei Kompostkisten. Der Kompost funktioniert wunderbar, solange nur rohe Pflanzenreste, Laub und Kaffeesatz hineinkommen. Gekochte Speisen oder Brot gehören da auf keinen Fall rein, weil sie sofort Ratten anlocken würden.',
                marks: [
                  ['rohe Pflanzenreste, Laub und Kaffeesatz', 'clue'],
                  ['Gekochte Speisen oder Brot gehören da auf keinen Fall rein', 'answer'],
                  ['weil sie sofort Ratten anlocken würden', 'answer'],
                ],
              },
              {
                speaker: 'Katrin Berg (Gartenleiterin)',
                gender: 'female',
                de: 'Ganz hinten an der Mauer stehen unsere beiden Bienenkästen – keine Sorge, unsere Honigbienen sind sehr friedlich, wir halten trotzdem zwei Meter Abstand. Ein Imker aus der Nachbarschaft schaut zweimal pro Woche nach ihnen.',
                marks: [['zwei Meter Abstand', 'clue'], ['Imker aus der Nachbarschaft', 'clue']],
              },
              {
                speaker: 'Katrin Berg (Gartenleiterin)',
                gender: 'female',
                de: 'Zum Abschluss treffen wir uns gleich vorne am Holzpavillon. Dort schenken wir gekühlte Apfelschorle aus eigener Ernte aus. Außerdem liegt dort eine Liste aus, in die Sie sich eintragen können, wenn Sie nächsten Monat beim großen Herbst-Pflanztag mithelfen möchten.',
                marks: [
                  ['am Holzpavillon', 'clue'],
                  ['gekühlte Apfelschorle aus eigener Ernte', 'answer'],
                  ['beim großen Herbst-Pflanztag mithelfen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie ist der Gemeinschaftsgarten entstanden?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Stadtverwaltung hat ihn als öffentlichen Park geplant.' },
                  { key: 'b', label: 'b', text: 'Nachbarn haben ein ehemaliges Bahngelände selbst umgestaltet.' },
                  { key: 'c', label: 'c', text: 'Die Bahn hat dort vor sechs Jahren Beete für ihre Mitarbeiter gebaut.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Falsche Vermutung („Viele glauben … Tatsächlich …“)',
                  en: 'Myth vs. reality contrast',
                  ne: 'भ्रम बनाम वास्तविकता',
                },
                evidence: 'Vor sechs Jahren haben dann rund dreißig Anwohner die Initiative ergriffen, die Fläche gepachtet und selbst die ersten Hochbeete gebaut.',
                explain: {
                  en: 'She corrects the common myth about a city park (a) and explains that local residents ("Anwohner") leased the former railway storage area and built the beds themselves (b).',
                  ne: 'धेरैले नगरपालिकाले बनाएको पार्क ठान्छन् (a गलत), तर वास्तवमा ६ वर्षअघि त्यहाँका बासिन्दा (Anwohner) आफैँले पुरानो रेल्वेको खाली जग्गा भाडामा लिएर बगैँचा बनाएका हुन् (b सही)।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie bekommt man Zugang zum Geräteschuppen?',
                options: [
                  { key: 'a', label: 'a', text: 'Man besucht einmal eine kurze Einführung und erhält dann den Code.' },
                  { key: 'b', label: 'b', text: 'Man bezahlt eine kleine monatliche Gebühr für das Werkzeug.' },
                  { key: 'c', label: 'c', text: 'Man bringt erst eigenes Werkzeug mit, bevor man den Schlüssel bekommt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte Gebühr („keine Leihgebühr“)',
                  en: 'Negated fee distractor',
                  ne: 'शुल्क नलाग्ने कुरामा जाल',
                },
                evidence: 'Sie nehmen einmal an einer kurzen Einführung teil, erhalten dann den Zahlencode für das Schloss',
                explain: {
                  en: 'Tool use is free ("keine Leihgebühr", killing b) and you do not need to buy your own tools (killing c). One short briefing unlocks the keypad code (a).',
                  ne: 'औजारको भाडा लाग्दैन (b गलत) र आफैँ किन्नु पनि पर्दैन (c गलत)। एकपटक छोटो परिचय (Einführung) लिएपछि तालाको कोड पाइन्छ, त्यसैले (a) सही छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wo dürfen Tagesgäste heute etwas ernten?',
                options: [
                  { key: 'a', label: 'a', text: 'In allen Beeten, die eine Nummer tragen.' },
                  { key: 'b', label: 'b', text: 'Überall im Garten, solange sie nur wenig mitnehmen.' },
                  { key: 'c', label: 'c', text: 'Im offenen Naschbeet mit den gelben Schildern.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Erlaubnis vs. Verbot direkt nebeneinander',
                  en: 'Allowed bed vs. forbidden bed',
                  ne: 'मिल्ने र नमिल्ने क्यारीको फरक',
                },
                evidence: 'unser offenes Naschbeet mit den gelben Schildern – dort dürfen auch Tagesgäste gerne frische Minze, Basilikum oder ein paar Erdbeeren probieren.',
                explain: {
                  en: 'Numbered family beds are off-limits ("darf man nichts abschneiden", killing a and b). Only the sharing bed with yellow signs is open to day visitors (c).',
                  ne: 'नम्बर लेखिएका पारिवारिक क्यारीबाट टिप्न मनाही छ (a र b गलत)। पहेँलो बोर्ड भएको खुला "Naschbeet" बाट मात्र पाहुनाले टिपेर चाख्न मिल्छ (c सही)।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was darf NICHT in die Kompostkisten geworfen werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Herbstlaub und Kaffeesatz.' },
                  { key: 'b', label: 'b', text: 'Gekochte Essensreste und Brot.' },
                  { key: 'c', label: 'c', text: 'Rohe Gemüseschalen und abgeschnittene Zweige.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'NICHT-Frage (Verbot suchen)',
                  en: 'Negative prompt ("NICHT")',
                  ne: '"नमिल्ने" (NICHT) प्रश्नमा ध्यान',
                },
                evidence: 'Gekochte Speisen oder Brot gehören da auf keinen Fall rein, weil sie sofort Ratten anlocken würden.',
                explain: {
                  en: 'Raw plant scraps, leaves, and coffee grounds are allowed (ruling out a and c). Cooked food and bread are strictly banned because they attract rats (b).',
                  ne: 'पात, कफीको छोक्रा र काँचो बिरुवाको भाग हाल्न मिल्छ (a र c होइन)। पकाएको खाना र रोटीले मुसा तान्ने भएकाले हाल्न मनाही छ, त्यसैले (b) सही उत्तर हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was erwartet die Gruppe am Ende des Rundgangs am Holzpavillon?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Getränk und eine Anmeldeliste für eine Aktion im nächsten Monat.' },
                  { key: 'b', label: 'b', text: 'Ein Vortrag des Imkers über Honigbienen.' },
                  { key: 'c', label: 'c', text: 'Der Verkauf von frischem Obst und Werkzeug.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zusammenfassung am Schluss',
                  en: 'Paraphrased closing details',
                  ne: 'अन्त्यको जानकारीको सार',
                },
                evidence: 'Dort schenken wir gekühlte Apfelschorle aus eigener Ernte aus. Außerdem liegt dort eine Liste aus, in die Sie sich eintragen können, wenn Sie nächsten Monat beim großen Herbst-Pflanztag mithelfen möchten.',
                explain: {
                  en: 'Cold apple spritzer ("ein Getränk") plus a sign-up sheet for next month’s autumn planting day matches (a). The beekeeper is only mentioned earlier and does not give a talk today (b).',
                  ne: 'अन्त्यमा स्याउको जुस (Apfelschorle) र अर्को महिनाको बिरुवा रोप्ने कार्यक्रमको नाम लेखाउने सूची हुन्छ, त्यसैले (a) मिल्छ। मौरीपालकको भाषण वा बेचबिखनको कुरा छैन।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Alltagsgespräch (1×, Items 16–22)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei Bekannten in einem Café. Dieses Gespräch hören Sie einmal. Entscheiden Sie bei jeder Aussage, ob sie richtig oder falsch ist.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Hanna und Markus wohnen im selben Stadtteil.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Schön, dass wir es endlich mal wieder auf einen Kaffee hier bei uns im Viertel geschafft haben, Hanna! Wie läuft eigentlich dein neues Ehrenamt bei der Lernhilfe?',
                marks: [['hier bei uns im Viertel', 'clue'], ['neues Ehrenamt bei der Lernhilfe', 'clue']],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Richtig gut! Meine Freundin Lena macht das ja schon seit zwei Jahren und hat mich immer wieder eingeladen. Ich bin jetzt erst seit zwei Monaten dabei, aber die Kinder sind total motiviert.',
                marks: [
                  ['Lena macht das ja schon seit zwei Jahren', 'trap'],
                  ['Ich bin jetzt erst seit zwei Monaten dabei', 'answer'],
                ],
              },
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Das klingt schön. Ich habe auch überlegt, mich irgendwo im Stadtteil zu engagieren. Mit Kindern zu üben ist allerdings nicht so mein Ding – ich habe zu wenig Geduld für Mathe-Hausaufgaben.',
                marks: [['Mit Kindern zu üben ist allerdings nicht so mein Ding', 'clue']],
              },
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Viel lieber würde ich mittwochs in der digitalen Sprechstunde helfen und älteren Nachbarn zeigen, wie man auf dem Smartphone Fahrkarten kauft oder Fotos verschickt.',
                marks: [
                  ['mittwochs in der digitalen Sprechstunde helfen', 'clue'],
                  ['älteren Nachbarn zeigen, wie man auf dem Smartphone', 'answer'],
                ],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Oh, dafür suchen sie wirklich dringend Leute! Und sag mal, du denkst sicher, unsere Lernhilfe ist noch in der Grundschule an der Ecke, oder?',
                marks: [['noch in der Grundschule an der Ecke', 'trap']],
              },
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Ja, genau, im Erdgeschoss neben der Turnhalle.',
                marks: [['neben der Turnhalle', 'trap']],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Stimmt nicht mehr! Seit dem Winter treffen wir uns im ruhigen Gruppenraum der Stadtbibliothek, weil die Schule die Klassenzimmer jetzt selbst für den Nachmittagsclub braucht. Dort haben wir sogar viel bessere Wörterbücher.',
                marks: [
                  ['Stimmt nicht mehr!', 'clue'],
                  ['im ruhigen Gruppenraum der Stadtbibliothek', 'answer'],
                ],
              },
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Gut zu wissen! Apropos Viertel: Hast du schon die Plakate für die große Nachbarschaftstafel im Juni gesehen? Angeblich will die Stadt dafür die ganze Hauptstraße sperren.',
                marks: [['die ganze Hauptstraße sperren', 'trap']],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Ach, das war ein Gerücht aus dem Internet. Auf der Hauptstraße fahren doch die Busse! Gesperrt wird nur der kleine Ulmenweg zwischen der Kirche und dem Spielplatz. Dort passen trotzdem zwanzig lange Tische hin.',
                marks: [
                  ['war ein Gerücht', 'clue'],
                  ['Gesperrt wird nur der kleine Ulmenweg', 'answer'],
                ],
              },
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Ah, das macht viel mehr Sinn. Und wie läuft das mit dem Essen? Müssen die Gäste vorher Karten kaufen?',
                marks: [['vorher Karten kaufen', 'trap']],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Nein, der Eintritt ist frei. Die Idee ist ganz einfach: Jeder Gast bringt ein selbstgekochtes Gericht oder einen Salat für das gemeinsame Buffet mit. Nur Wasser und Saft stellt der Bürgerverein bereit.',
                marks: [
                  ['Jeder Gast bringt ein selbstgekochtes Gericht oder einen Salat', 'answer'],
                  ['Wasser und Saft stellt der Bürgerverein bereit', 'clue'],
                ],
              },
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Super, dann mache ich meinen Linsensalat! Leider habe ich an dem Samstag Frühschicht und arbeite bis fünfzehn Uhr, also schaffe ich es beim Aufbau am Mittag nicht. Ab vier Uhr kann ich aber beim Servieren und später beim Aufräumen anpacken.',
                marks: [
                  ['arbeite bis fünfzehn Uhr', 'answer'],
                  ['schaffe ich es beim Aufbau am Mittag nicht', 'answer'],
                ],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Das hilft enorm, gerade beim Aufräumen fehlen oft Hände! Am Donnerstag um achtzehn Uhr dreißig ist das nächste Planungstreffen im Bürgerzentrum. Wollen wir zusammen hingehen?',
                marks: [['Am Donnerstag um achtzehn Uhr dreißig ist das nächste Planungstreffen', 'clue']],
              },
              {
                speaker: 'Markus',
                gender: 'male',
                de: 'Ja, sehr gerne! Ich hole dich um Viertel nach sechs unten vor deinem Haus ab.',
                marks: [['Ja, sehr gerne! Ich hole dich um Viertel nach sechs', 'answer']],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Hanna arbeitet schon seit zwei Jahren bei der Lernhilfe mit.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslung (Lena vs. Hanna)',
                  en: 'Person swap (Lena vs. Hanna)',
                  ne: 'मान्छे सटासट जाल (लेना कि हाना)',
                },
                evidence: 'Meine Freundin Lena macht das ja schon seit zwei Jahren … Ich bin jetzt erst seit zwei Monaten dabei',
                explain: {
                  en: 'It is her friend Lena who has volunteered for two years. Hanna herself only joined two months ago.',
                  ne: 'दुई वर्षदेखि काम गर्ने त उसकी साथी लेना हुन्। हाना त दुई महिनाअघि मात्र जोडिएकी हुन्, त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Markus möchte älteren Menschen lieber bei Fragen rund ums Handy helfen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kontrast-Bestätigung („nicht … Viel lieber …“)',
                  en: 'Preference contrast',
                  ne: 'रोजाइको तुलना',
                },
                evidence: 'Viel lieber würde ich mittwochs in der digitalen Sprechstunde helfen und älteren Nachbarn zeigen, wie man auf dem Smartphone Fahrkarten kauft',
                explain: {
                  en: 'He skips tutoring children and says he would much rather help older neighbors use their smartphones.',
                  ne: 'उनलाई बच्चाहरूलाई पढाउनुभन्दा ज्येष्ठ छिमेकीलाई स्मार्टफोन चलाउन सिकाउन मन पर्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Die Lernhilfe findet zurzeit in einer Grundschule statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Veralteter Ort wird korrigiert',
                  en: 'Outdated location corrected',
                  ne: 'पुरानो ठेगाना सच्याइएको',
                },
                evidence: 'Stimmt nicht mehr! Seit dem Winter treffen wir uns im ruhigen Gruppenraum der Stadtbibliothek',
                explain: {
                  en: 'Markus assumes it is still at the primary school, but Hanna corrects him: since winter they meet in the city library.',
                  ne: 'मार्कुसले अझै प्राइमरी स्कुलमै होला भन्ने ठाने, तर हानाले जाडोयामदेखि सिटी लाइब्रेरीको समूह कोठामा सारिएको बताइन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Für die Nachbarschaftstafel wird die Hauptstraße für den Verkehr gesperrt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht vs. Tatsache',
                  en: 'Rumor corrected immediately',
                  ne: 'अफवाह बनाम साँचो कुरा',
                },
                evidence: 'Ach, das war ein Gerücht aus dem Internet. … Gesperrt wird nur der kleine Ulmenweg',
                explain: {
                  en: 'Closing the main road was only an online rumor because buses run there. Only the small side street Ulmenweg will be closed.',
                  ne: 'मुख्य सडक बन्द गर्ने कुरा त हल्ला मात्र रहेछ। सानो Ulmenweg गल्ली मात्र बन्द गरिन्छ, त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Alle Teilnehmenden bringen für das gemeinsame Essen selbst etwas zu essen mit.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase (Jeder Gast = Alle Teilnehmenden)',
                  en: 'Simple synonym match',
                  ne: 'समानार्थी मेल',
                },
                evidence: 'Jeder Gast bringt ein selbstgekochtes Gericht oder einen Salat für das gemeinsame Buffet mit.',
                explain: {
                  en: 'There are no tickets; instead, every guest brings a homemade dish or salad for the shared table.',
                  ne: 'टिकट काट्नुपर्दैन, हरेक सहभागीले घरमै बनाएको परिकार वा सलाद साझा टेबलका लागि ल्याउँछन्। त्यसैले Richtig हो।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Markus hat am Tag der Nachbarschaftstafel den ganzen Nachmittag frei.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Absolut-Wort („den ganzen Nachmittag“)',
                  en: 'Extreme scope word ("all afternoon")',
                  ne: '"पूरै दिउँसो" भन्ने कडा शब्द',
                },
                evidence: 'Leider habe ich an dem Samstag Frühschicht und arbeite bis fünfzehn Uhr, also schaffe ich es beim Aufbau am Mittag nicht.',
                explain: {
                  en: 'He works until 15:00 and cannot help until 16:00, so he is NOT free the entire afternoon.',
                  ne: 'उनको दिउँसो ३ बजे (१५ बजे) सम्म काम छ र ४ बजेदेखि मात्र आउन भ्याउँछन्। पूरै दिउँसो खाली नभएकोले Falsch हुन्छ।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Hanna und Markus verabreden sich für das Planungstreffen am Donnerstag.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zustimmung am Gesprächsende',
                  en: 'Confirmed plan at the end',
                  ne: 'अन्त्यमा पक्का भएको भेटघाट',
                },
                evidence: 'Am Donnerstag um achtzehn Uhr dreißig ist das nächste Planungstreffen im Bürgerzentrum. Wollen wir zusammen hingehen? — Ja, sehr gerne!',
                explain: {
                  en: 'Hanna suggests going together on Thursday at 18:30, and Markus agrees right away and offers to pick her up at 18:15.',
                  ne: 'हानाले बिहीबारको योजना बैठकमा सँगै जाऔँ भन्छिन् र मार्कुसले खुसीसाथ मानेर सवा ६ बजे लिन आउने पक्का गर्छन्। त्यसैले Richtig सही छ।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiodiskussion (2×, Items 23–30)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiodiskussion',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Diskussionssendung im Radio. Eine Moderatorin spricht mit zwei Gästen über Reparatur-Cafés und Werkzeug-Leihstellen im Stadtviertel. Sie hören den Beitrag zweimal. Ordnen Sie jede Aussage der richtigen Person zu.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Im Stadtteil eröffnen immer mehr Initiativen zum Teilen und Reparieren.',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
            { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
            { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin Sabine Wolf',
                gender: 'female',
                de: 'Willkommen zu unserem Stadtgespräch! Immer mehr Viertel bekommen eigene Reparatur-Cafés und kleine Leihstellen für Werkzeug. Darüber spreche ich heute mit Martin Kraus, Elektriker im Ruhestand und ehrenamtlicher Helfer, sowie mit Nadia Benali, Inhaberin eines kleinen Haushaltswarengeschäfts.',
                marks: [['eigene Reparatur-Cafés und kleine Leihstellen für Werkzeug', 'clue']],
              },
              {
                speaker: 'Moderatorin Sabine Wolf',
                gender: 'female',
                de: 'Bevor wir einsteigen, möchte ich kurz erwähnen, dass uns vor der Sendung ungewöhnlich viele Sprachnachrichten von jungen Hörerinnen und Hörern erreicht haben – das Thema scheint gerade unter Zwanzig- bis Dreißigjährigen riesig zu sein.',
                marks: [['ungewöhnlich viele Sprachnachrichten von jungen Hörerinnen und Hörern', 'answer']],
              },
              {
                speaker: 'Herr Martin Kraus',
                gender: 'male',
                de: 'Das freut mich total! Wissen Sie, was mich jede Woche am meisten ärgert? Viele moderne Kleingeräte gehen nach zwei Jahren kaputt und sind so verklebt, dass man sie fast nicht mehr aufbekommt. Früher reichte ein einfacher Schraubenzieher.',
                marks: [
                  ['Viele moderne Kleingeräte gehen nach zwei Jahren kaputt', 'answer'],
                  ['so verklebt, dass man sie fast nicht mehr aufbekommt', 'answer'],
                ],
              },
              {
                speaker: 'Frau Nadia Benali',
                gender: 'female',
                de: 'Da gebe ich Ihnen teilweise recht, Herr Kraus. Trotzdem sehe ich die Entwicklung mit gemischten Gefühlen. Ehrenamtliche Treffs sind toll, aber sie dürfen kein Ersatz für professionelle Fachgeschäfte und bezahlte Werkstätten im Viertel werden. Wir zahlen Miete und Steuern und müssen davon leben.',
                marks: [
                  ['gebe ich Ihnen teilweise recht', 'trap'],
                  ['dürfen kein Ersatz für professionelle Fachgeschäfte und bezahlte Werkstätten im Viertel werden', 'answer'],
                ],
              },
              {
                speaker: 'Herr Martin Kraus',
                gender: 'male',
                de: 'Moment, Frau Benali, wir wollen Ihnen wirklich keine Kunden wegnehmen! Zu uns kommen meist Leute mit einem alten Föhn oder einer zwanzig Jahre alten Lampe, die sich im Laden gar nicht mehr lohnen würde.',
                marks: [['keine Kunden wegnehmen', 'clue']],
              },
              {
                speaker: 'Herr Martin Kraus',
                gender: 'male',
                de: 'Und für mich ist der soziale Effekt mindestens genauso wichtig: An unserem Tisch sitzen Rentner neben Studierenden. Beim gemeinsamen Schrauben entstehen Gespräche zwischen Generationen, die sich im Alltag sonst kaum begegnen.',
                marks: [
                  ['An unserem Tisch sitzen Rentner neben Studierenden', 'clue'],
                  ['Gespräche zwischen Generationen, die sich im Alltag sonst kaum begegnen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Sabine Wolf',
                gender: 'female',
                de: 'Frau Benali, wenn wir jetzt auf die Werkzeug-Leihstellen schauen: Viele Menschen leben heute in kleinen Stadtwohnungen und haben gar keinen Platz im Keller für eine Bohrmaschine, die sie zweimal im Jahr brauchen. Ist Ausleihen da nicht logisch?',
                marks: [
                  ['in kleinen Stadtwohnungen und haben gar keinen Platz im Keller', 'answer'],
                  ['Bohrmaschine, die sie zweimal im Jahr brauchen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Nadia Benali',
                gender: 'female',
                de: 'Absolut, gegen eine gut organisierte Leihstelle spricht nichts! Im Gegenteil: Ich finde, die Stadt sollte leerstehende Ladenlokale zu bezahlbaren Mieten an solche Nachbarschaftsprojekte vergeben. Das belebt die Straße, und am Ende profitieren auch die umliegenden Läden davon.',
                marks: [
                  ['die Stadt sollte leerstehende Ladenlokale zu bezahlbaren Mieten an solche Nachbarschaftsprojekte vergeben', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Sabine Wolf',
                gender: 'female',
                de: 'Ein interessanter Vorschlag! Herr Kraus, viele junge Leute sagen ja, sie würden gern selbst reparieren, wissen aber gar nicht, wo sie anfangen sollen.',
                marks: [['junge Leute sagen ja', 'trap']],
              },
              {
                speaker: 'Herr Martin Kraus',
                gender: 'male',
                de: 'Genau da müssen wir früher ansetzen! Meiner Meinung nach sollten schon Kinder und Jugendliche in der Schule praktisch üben, wie man einen Fahrradreifen flickt oder einen lockeren Stecker prüft. Wer das einmal gelernt hat, wirft später viel weniger weg.',
                marks: [
                  ['schon Kinder und Jugendliche in der Schule praktisch üben', 'answer'],
                  ['Fahrradreifen flickt oder einen lockeren Stecker prüft', 'clue'],
                ],
              },
              {
                speaker: 'Frau Nadia Benali',
                gender: 'female',
                de: 'Ein Punkt wird bei freiwilligen Reparatur-Cafés aber oft vergessen: Was passiert, wenn ein repariertes Gerät zu Hause einen Kurzschluss auslöst? Deshalb halte ich eine klare Regelung zur Haftung für extrem wichtig – sie schützt sowohl die freiwilligen Helfer als auch die Besucher.',
                marks: [
                  ['klare Regelung zur Haftung für extrem wichtig', 'answer'],
                  ['schützt sowohl die freiwilligen Helfer als auch die Besucher', 'answer'],
                ],
              },
              {
                speaker: 'Herr Martin Kraus',
                gender: 'male',
                de: 'Stimmt, bei uns unterschreiben die Gäste am Eingang tatsächlich einen kurzen Hinweis, und bei heiklen Hochvolt-Geräten schicken wir die Leute immer direkt in einen Fachbetrieb.',
                marks: [['unterschreiben die Gäste am Eingang', 'trap'], ['Fachbetrieb', 'clue']],
              },
              {
                speaker: 'Moderatorin Sabine Wolf',
                gender: 'female',
                de: 'Das klingt nach einer fairen Zusammenarbeit zwischen Ehrenamt und Handwerk. Vielen Dank Ihnen beiden für diese lebendige Runde!',
                marks: [['fairen Zusammenarbeit', 'clue']],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Viele heutige Geräte lassen sich kaum noch öffnen und reparieren.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Teilweise Zustimmung nicht verwechseln',
                  en: 'Originator vs. partial agreement',
                  ne: 'पहिलो पाहुना बनाम आंशिक सहमति',
                },
                evidence: 'Viele moderne Kleingeräte gehen nach zwei Jahren kaputt und sind so verklebt, dass man sie fast nicht mehr aufbekommt.',
                explain: {
                  en: 'Martin Kraus brings up this complaint about glued-shut modern appliances. Frau Benali only says she partly agrees before shifting to her own point.',
                  ne: 'आजकलका सानोतिनो मेसिनहरू ग्लुले टाँसेर खोल्नै नमिल्ने बनाइन्छ भन्ने गुनासो मार्टिन क्राउसले राखेका हुन् (b सही)।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Freiwillige Initiativen dürfen normale Fachgeschäfte nicht verdrängen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Berufsperspektive erkennen',
                  en: 'Role-matched viewpoint',
                  ne: 'पाहुनाको पेसाअनुसारको तर्क',
                },
                evidence: 'Ehrenamtliche Treffs sind toll, aber sie dürfen kein Ersatz für professionelle Fachgeschäfte und bezahlte Werkstätten im Viertel werden.',
                explain: {
                  en: 'As a local shop owner, Nadia Benali argues that volunteer cafés must not replace paid specialist shops that pay rent and taxes.',
                  ne: 'स्थानीय पसल सञ्चालिका नादिया बेनालीले स्वयंसेवी केन्द्रले भाडा र कर तिर्ने व्यावसायिक पसलको ठाउँ लिनुहुँदैन भनिन् (c सही)।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Zu dieser Sendung haben sich besonders viele junge Leute gemeldet.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderations-Aussage nicht übersehen!',
                  en: 'Host makes an explicit claim',
                  ne: 'प्रस्तोताको भनाइ नछुटाउनुहोस्',
                },
                evidence: 'dass uns vor der Sendung ungewöhnlich viele Sprachnachrichten von jungen Hörerinnen und Hörern erreicht haben',
                explain: {
                  en: 'In Goethe Teil 4, the host (a) always owns 1–2 items! Here Sabine Wolf notes the unusually high number of voice messages from young listeners.',
                  ne: 'गोएथे Teil 4 मा प्रस्तोता (a) का पनि प्रश्न पर्छन्। यहाँ सबिने वोल्फले युवा श्रोताबाट धेरै भ्वाइस मेसेज आएको बताइन् (a सही)।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Beim gemeinsamen Reparieren kommen Jung und Alt miteinander ins Gespräch.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Paraphrase (Rentner + Studierende = Jung und Alt)',
                  en: 'Group paraphrase',
                  ne: 'समानार्थी रूप (वृद्ध र विद्यार्थी = युवा र वृद्ध)',
                },
                evidence: 'An unserem Tisch sitzen Rentner neben Studierenden. Beim gemeinsamen Schrauben entstehen Gespräche zwischen Generationen',
                explain: {
                  en: 'Herr Kraus highlights the social effect: retirees sit next to students and different generations talk while fixing things.',
                  ne: 'हेर क्राउसले रिपेयर टेबलमा अवकाशप्राप्त वृद्ध र विद्यार्थी सँगै बसेर पुस्ताबीच कुराकानी हुने सामाजिक फाइदा सुनाए (b सही)।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Die Gemeinde sollte ungenutzte Läden günstig an Nachbarschaftsprojekte vermieten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Unerwartete Zustimmung der Kritikerin',
                  en: 'Critic makes a positive proposal',
                  ne: 'आलोचककै सकारात्मक प्रस्ताव',
                },
                evidence: 'Ich finde, die Stadt sollte leerstehende Ladenlokale zu bezahlbaren Mieten an solche Nachbarschaftsprojekte vergeben.',
                explain: {
                  en: 'Don’t guess by stereotype! Even though Frau Benali sounded skeptical earlier, she is the one suggesting affordable rents for empty storefronts (c).',
                  ne: 'अनुमानको भरमा टिक नलगाउनुहोस्! सुरुमा शङ्का गरे पनि खाली पसल सस्तो भाडामा सामुदायिक परियोजनालाई दिनुपर्छ भन्ने प्रस्ताव नादिया बेनालीकै हो (c सही)।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wer in einer kleinen Wohnung lebt, hat oft keinen Platz für eigenes Werkzeug.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Argument steckt in der Moderationsfrage',
                  en: 'Point introduced inside the host’s question',
                  ne: 'प्रस्तोताको प्रश्नभित्रै लुकेको तर्क',
                },
                evidence: 'Viele Menschen leben heute in kleinen Stadtwohnungen und haben gar keinen Platz im Keller für eine Bohrmaschine',
                explain: {
                  en: 'The host Sabine Wolf introduces the small-apartment storage point herself when asking about tool libraries. Frau Benali only responds "Absolut".',
                  ne: 'सानो कोठामा बस्नेसँग ड्रिलजस्ता औजार राख्ने ठाउँ हुँदैन भन्ने तर्क प्रस्तोता सबिने वोल्फ आफैँले राखिन् (a सही)।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Schülerinnen und Schüler sollten einfache Reparaturen im Unterricht lernen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Themenstichwort beim Moderator, Meinung beim Gast',
                  en: 'Prompt vs. actual opinion',
                  ne: 'प्रस्तोताको विषय प्रवेश बनाम पाहुनाको विचार',
                },
                evidence: 'Meiner Meinung nach sollten schon Kinder und Jugendliche in der Schule praktisch üben, wie man einen Fahrradreifen flickt',
                explain: {
                  en: 'The host mentions young people wanting to repair things, but it is Martin Kraus who proposes practical repair lessons in school (b).',
                  ne: 'प्रस्तोताले युवाको प्रसंग मात्र निकालिन्, तर स्कुलमै साइकलको टायर टाल्ने वा प्लग जाँच्ने जस्ता मर्मत सिकाउनुपर्छ भन्ने विचार हेर क्राउसको हो (b सही)।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Klare Haftungsregeln geben Helfern und Gästen mehr Sicherheit.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Wolf' },
                  { key: 'b', label: 'b', text: 'Herr Martin Kraus' },
                  { key: 'c', label: 'c', text: 'Frau Nadia Benali' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Echo-Falle am Ende (Kraus bestätigt danach)',
                  en: 'Follow-up echo trap',
                  ne: 'अर्का पाहुनाले पछि समर्थन गरेको जाल',
                },
                evidence: 'Deshalb halte ich eine klare Regelung zur Haftung für extrem wichtig – sie schützt sowohl die freiwilligen Helfer als auch die Besucher.',
                explain: {
                  en: 'Frau Benali raises the liability rule and explains that it protects both volunteers and guests. Herr Kraus only adds afterward how his café already signs a note.',
                  ne: 'जिम्मेवारी (Haftung) सम्बन्धी स्पष्ट नियमले स्वयंसेवक र आगन्तुक दुवैलाई सुरक्षित बनाउँछ भन्ने मुख्य कुरा नादिया बेनालीले उठाइन् (c सही)।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  lesen: {
    minutes: 65,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Blog / Tagebuch (Items 1–6)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den folgenden Blogeintrag und die sechs Aussagen dazu. Prüfen Sie bei jeder Aussage, ob sie laut Text richtig oder falsch ist.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi schreibt über eine Veranstaltung in ihrem Wohnhaus.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'viertel-tagebuch.de/blog/sonntag-kleidertausch-im-hof',
            subhead: 'Veröffentlicht von Lakshmi Shrestha · Sonntag, 14. April',
            paragraphs: [
              {
                de: 'Seit genau acht Monaten lebe ich nun zum Studieren in München, nachdem ich aus Kathmandu hierhergezogen bin. Obwohl ich mich an den Uni-Alltag schnell gewöhnt habe, kannte ich in meinem großen Mehrfamilienhaus bisher fast niemanden – im Treppenhaus grüßte man sich kurz und schloss sofort die Wohnungstür. Umso neugieriger war ich, als letzte Woche ein handgeschriebener Zettel am schwarzen Brett hing: „Sonntag ab 10 Uhr: Kleidertausch und Hoffrühstück für alle Hausbewohner!“',
                marks: [
                  ['Seit genau acht Monaten lebe ich nun zum Studieren in München', 'answer'],
                  ['handgeschriebener Zettel am schwarzen Brett', 'clue'],
                ],
              },
              {
                de: 'Zuerst wollte ich gar nicht hingehen. Ich dachte nämlich, man müsse mindestens zehn gut erhaltene Kleidungsstücke mitbringen, und mein kleiner Schrank in der WG gibt so viel gar nicht her. Zum Glück traf ich am Freitagabend meine Nachbarin Frau Meier an den Briefkästen. Sie lachte und beruhigte mich sofort: Zwei saubere Teile reichten völlig aus – und wer nichts zum Tauschen habe, könne einfach eine Kanne Tee oder Brötchen beisteuern.',
                marks: [
                  ['dachte nämlich, man müsse mindestens zehn gut erhaltene Kleidungsstücke mitbringen', 'trap'],
                  ['Zwei saubere Teile reichten völlig aus', 'answer'],
                ],
              },
              {
                de: 'Am Sonntagmorgen um zehn war es zwar noch recht frisch, aber trotzdem standen schon rund fünfundzwanzig Nachbarn im Innenhof. Zwischen zwei Kirschbäumen spannten wir lange Wäscheleinen für Mäntel, Hemden und Pullover. Alles wurde ordentlich nach Größen sortiert, Preisschilder gab es natürlich keine, denn beim Tausch kostete kein einziges Stück auch nur einen Cent.',
                marks: [
                  ['rund fünfundzwanzig Nachbarn im Innenhof', 'clue'],
                  ['Preisschilder gab es natürlich keine', 'answer'],
                  ['kostete kein einziges Stück auch nur einen Cent', 'answer'],
                ],
              },
              {
                de: 'Ich hatte einen bunten Schal und eine Übergangsjacke mitgebracht, die mir an den Schultern zu eng geworden war. Schon nach zehn Minuten entdeckte ich eine dunkelgrüne Strickjacke aus reiner Wolle und sogar fast neue Wanderschuhe genau in meiner Größe – beides habe ich natürlich sofort mitgenommen! Noch schöner war aber, dass ich beim Kaffeetrinken mit Lukas und Samira aus dem vierten Stock ins Gespräch kam. Die beiden laden jeden Dienstagabend zum Brettspiel-Treff ein und fragten gleich, ob ich diese Woche vorbeischauen möchte.',
                marks: [
                  ['dunkelgrüne Strickjacke aus reiner Wolle', 'answer'],
                  ['fast neue Wanderschuhe genau in meiner Größe', 'answer'],
                  ['jeden Dienstagabend zum Brettspiel-Treff', 'clue'],
                ],
              },
              {
                de: 'Gegen halb zwei begannen wir gemeinsam aufzuräumen. Ein paar Kisten mit Pullovern und Hosen blieben übrig, doch weggeworfen wurde selbstverständlich nichts: Zwei Freiwillige luden die Kartons in einen kleinen Transporter und fuhren sie direkt zu einem gemeinnützigen Sozialkaufhaus im Stadtteil. Für den nächsten Kleidertausch im Oktober habe ich meinen Namen schon fest in die Helferliste eingetragen – diesmal möchte ich beim Aufbauen der Tische mit anpacken!',
                marks: [
                  ['weggeworfen wurde selbstverständlich nichts', 'answer'],
                  ['fuhren sie direkt zu einem gemeinnützigen Sozialkaufhaus', 'answer'],
                  ['Namen schon fest in die Helferliste eingetragen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Lakshmi wohnt seit acht Monaten in München.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Direkte Zeitangabe im ersten Satz',
              en: 'Direct time match in opening line',
              ne: 'पहिलो वाक्यकै सिधा समय मिलान',
            },
            evidence: 'Seit genau acht Monaten lebe ich nun zum Studieren in München',
            explain: {
              en: 'The very first sentence confirms she has been living in Munich for exactly eight months.',
              ne: 'पहिलो वाक्यमै उनी म्युनिखमा बसेको ठ्याक्कै आठ महिना भयो भनेर स्पष्ट लेखिएको छ। त्यसैले Richtig हो।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Auf dem Aushang stand, dass jeder Gast mindestens zehn Kleidungsstücke mitbringen muss.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Falsche Vermutung („Ich dachte …“) vs. Regel',
              en: 'Wrong assumption vs. actual rule',
              ne: 'आफ्नै अनुमान बनाम वास्तविक नियम',
            },
            evidence: 'Ich dachte nämlich, man müsse mindestens zehn gut erhaltene Kleidungsstücke mitbringen … Zwei saubere Teile reichten völlig aus',
            explain: {
              en: 'Ten items was only Lakshmi’s own wrong guess ("Ich dachte"), not a rule on the flyer. Her neighbor clarifies that two clean pieces—or just tea or bread rolls—are plenty.',
              ne: 'दसवटा लुगा ल्याउनुपर्छ भन्ने त लक्ष्मीको आफ्नै गलत अनुमान ("Ich dachte") मात्र थियो। छिमेकीले दुइटा सफा लुगा वा चिया–पाउरोटी भए पुग्छ भनिन्, त्यसैले Falsch हुन्छ।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Für die Kleidungsstücke im Hof musste man einen kleinen Betrag bezahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verstärkte Verneinung („keinen einzigen Cent“)',
              en: 'Zero-cost confirmation',
              ne: 'एक पैसा पनि नलाग्ने स्पष्ट प्रमाण',
            },
            evidence: 'Preisschilder gab es natürlich keine, denn beim Tausch kostete kein einziges Stück auch nur einen Cent.',
            explain: {
              en: 'There were no price tags and not a single item cost even one cent — everything was a free swap.',
              ne: 'त्यहाँ मूल्यको ट्याग थिएन र कुनै पनि लुगाको एक सेन्ट पनि परेन। त्यसैले Falsch सही छ।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Lakshmi hat eine warme Strickjacke und passende Wanderschuhe mit nach Hause genommen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Mitgebracht vs. Gefunden unterscheiden',
              en: 'Brought vs. found check',
              ne: 'ल्याएको र पाएको कुराको फरक',
            },
            evidence: 'Schon nach zehn Minuten entdeckte ich eine dunkelgrüne Strickjacke aus reiner Wolle und sogar fast neue Wanderschuhe genau in meiner Größe – beides habe ich natürlich sofort mitgenommen!',
            explain: {
              en: 'She brought a scarf and tight jacket, and found both a pure-wool cardigan ("Strickjacke") and nearly new hiking boots in her exact size.',
              ne: 'उनले स्कार्फ र ज्याकेट लगेकी थिइन् र त्यहाँबाट उनकै साइजको ऊनी कार्डिगन (Strickjacke) र लगभग नयाँ हाइकिङ जुत्ता पाइन्। त्यसैले Richtig हो।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Die übrig gebliebenen Sachen wurden am Ende weggeworfen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Wort-Falle („weggeworfen wurde … nichts“)',
              en: 'Keyword trap with negation',
              ne: 'शब्द उस्तै भए पनि नकार ("केही फ्याँकिएन")',
            },
            evidence: 'doch weggeworfen wurde selbstverständlich nichts: Zwei Freiwillige luden die Kartons in einen kleinen Transporter und fuhren sie direkt zu einem gemeinnützigen Sozialkaufhaus',
            explain: {
              en: 'The word "weggeworfen" appears right next to "nichts"! Volunteers drove all leftover boxes straight to a local charity shop.',
              ne: 'अनुच्छेदमा "weggeworfen" शब्दसँगै "nichts" (केही फ्याँकिएन) छ। बाँकी लुगाहरू सामाजिक पसल (Sozialkaufhaus) मा पुर्‍याइए, त्यसैले Falsch हुन्छ।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Lakshmi will beim nächsten Kleidertausch im Herbst aktiv mithelfen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Monats-Paraphrase (Oktober = Herbst)',
              en: 'Month-to-season match (October = autumn)',
              ne: 'महिना र ऋतुको मिलान (अक्टोबर = शरद ऋतु)',
            },
            evidence: 'Für den nächsten Kleidertausch im Oktober habe ich meinen Namen schon fest in die Helferliste eingetragen – diesmal möchte ich beim Aufbauen der Tische mit anpacken!',
            explain: {
              en: 'October is in autumn ("Herbst"), and she already signed the volunteer list to help set up tables next time.',
              ne: 'अक्टोबर महिना शरद ऋतु (Herbst) मा पर्छ र उनले अर्कोपटक टेबल मिलाउन सहयोग गर्ने सूचीमा नाम लेखाइसकिन्। त्यसैले Richtig सही छ।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Zwei Pressetexte (Items 7–12)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden kurzen Zeitungsberichte und die dazugehörigen Aufgaben. Wählen Sie bei jeder Nummer (7–9 zu Text 1, 10–12 zu Text 2) die zutreffende Lösung a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo gibt es in Deutschland bereits Angebote zum Ausleihen von Alltagsgeräten?',
          options: [
            { key: 'a', label: 'a', text: 'In mehr als hundertzwanzig öffentlichen Bibliotheken.' },
            { key: 'b', label: 'b', text: 'Ausschließlich in der Stadt Leipzig.' },
            { key: 'c', label: 'c', text: 'Nur in privaten Baumärkten.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: „Bibliothek der Dinge“ – Bohrmaschine statt Roman ausleihen',
            subhead: 'Stadtzeitung · Lokales & Alltag',
            paragraphs: [
              {
                de: 'Wer heute eine öffentliche Bücherei betritt, findet in den Regalen längst nicht mehr nur Romane, Sachbücher und Zeitschriften. Inzwischen bieten über einhundertzwanzig Stadtbibliotheken in Deutschland eine sogenannte „Bibliothek der Dinge“ an. Mit dem ganz normalen Bibliotheksausweis lassen sich dort Nähmaschinen, Waffeleisen, Campingzelte, Akustikgitarren oder Beamer für zwei Wochen kostenlos ausleihen.',
                marks: [
                  ['über einhundertzwanzig Stadtbibliotheken', 'clue'],
                  ['ganz normalen Bibliotheksausweis', 'trap'],
                  ['Nähmaschinen, Waffeleisen, Campingzelte, Akustikgitarren oder Beamer', 'answer'],
                  ['für zwei Wochen kostenlos ausleihen', 'trap'],
                ],
              },
              {
                de: 'In der Stadtteilbibliothek Leipzig-Plagwitz läuft das Projekt seit drei Jahren besonders erfolgreich. Leiter Martin Scholz erzählt, dass vor allem Motiv-Backformen für Kindergeburtstage und kleine Strommessgeräte oft wochenlang im Voraus reserviert sind. Viele Familien wollten ein Gerät erst einmal im Alltag testen, bevor sie viel Geld dafür ausgeben, und gleichzeitig Platz in kleinen Wohnungen sparen.',
                marks: [
                  ['Motiv-Backformen für Kindergeburtstage und kleine Strommessgeräte oft wochenlang im Voraus reserviert', 'answer'],
                  ['erst einmal im Alltag testen', 'clue'],
                ],
              },
              {
                de: 'Ganz ohne Aufwand funktioniert das Teilen allerdings nicht: Manchmal fehlt ein Ladekabel oder ein Waffeleisen kommt mit Teigresten zurück. Um solchen Ärger zu vermeiden, prüft das Team jedes zurückgegebene Gerät direkt am Schalter zusammen mit der Ausleiherin oder dem Ausleiher anhand einer kurzen Prüfliste. Eine Kaution verlangt das Haus bewusst nicht, damit wirklich alle das Angebot nutzen können – und die Bilanz gibt ihnen recht: Weniger als zwei Prozent der Gegenstände werden pro Jahr beschädigt.',
                marks: [
                  ['prüft das Team jedes zurückgegebene Gerät direkt am Schalter zusammen mit der Ausleiherin oder dem Ausleiher anhand einer kurzen Prüfliste', 'answer'],
                  ['Eine Kaution verlangt das Haus bewusst nicht', 'trap'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Gemeinsamer Mittagstisch gegen Einsamkeit im Viertel',
            subhead: 'Wochenblatt · Gesellschaft & Nachbarschaft',
            paragraphs: [
              {
                de: 'Jeden Mittwoch kurz vor zwölf Uhr zieht der Duft von frischer Gemüsesuppe und warmem Brot durch den Saal des Kulturtreffs Lindenhof in Hannover. An langen Holztischen sitzen Rentnerinnen, Menschen im Homeoffice, Eltern mit Kinderwagen und Studierende nebeneinander. Gekocht wird ein warmes Drei-Gänge-Menü von einem wechselnden Team aus zehn ehrenamtlichen Nachbarn.',
                marks: [
                  ['Jeden Mittwoch', 'clue'],
                  ['Rentnerinnen, Menschen im Homeoffice, Eltern mit Kinderwagen und Studierende nebeneinander', 'answer'],
                  ['zehn ehrenamtlichen Nachbarn', 'clue'],
                ],
              },
              {
                de: 'Statt einer Speisekarte mit festen Preisen steht am Ausgang lediglich eine schlichte Holzbox. Jeder Gast wirft so viel Geld ein, wie es die eigene Haushaltskasse erlaubt: Wer gut verdient, gibt oft zehn Euro und ermöglicht so stillschweigend eine warme Mahlzeit für jemanden mit kleinem Budget. Einen großen Teil des Gemüses spenden zudem Händler vom Wochenmarkt, die ihre unverkauften Kisten am Dienstagabend vorbeibringen.',
                marks: [
                  ['Jeder Gast wirft so viel Geld ein, wie es die eigene Haushaltskasse erlaubt', 'answer'],
                  ['gibt oft zehn Euro', 'trap'],
                  ['Einen großen Teil des Gemüses spenden zudem Händler vom Wochenmarkt', 'answer'],
                ],
              },
              {
                de: 'Für Projektleiterin Fatma Yılmaz ist das Essen aber nur die halbe Geschichte: „Viele Alleinlebende essen die ganze Woche über stumm vor dem Bildschirm. Hier entsteht wieder echte Nähe.“ Schon nach einem halben Jahr zeigten sich konkrete Ergebnisse: Regelmäßige Gäste gründeten eine Spaziergruppe, unterstützen sich gegenseitig beim Ausfüllen schwieriger Behördenbriefe und organisieren Fahrgemeinschaften zu Arztterminen.',
                marks: [
                  ['Hier entsteht wieder echte Nähe', 'answer'],
                  ['Spaziergruppe, unterstützen sich gegenseitig beim Ausfüllen schwieriger Behördenbriefe und organisieren Fahrgemeinschaften', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'In Text 1 geht es vor allem darum, …',
            options: [
              { key: 'a', label: 'a', text: 'warum gedruckte Bücher in Bibliotheken immer unbeliebter werden.' },
              { key: 'b', label: 'b', text: 'dass Stadtbibliotheken neben Büchern auch nützliche Alltagsgeräte verleihen.' },
              { key: 'c', label: 'c', text: 'wie man kaputte Haushaltsgeräte zu Hause selbst repariert.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Globalverstehen (Hauptthema des Artikels)',
              en: 'Main idea vs. invented claims',
              ne: 'लेखको मुख्य विषय पहिचान',
            },
            evidence: 'Inzwischen bieten über einhundertzwanzig Stadtbibliotheken in Deutschland eine sogenannte „Bibliothek der Dinge“ an.',
            explain: {
              en: 'Text 1 explains how over 120 municipal libraries now lend practical everyday items alongside books (b). Neither declining book reading (a) nor home repairs (c) is the topic.',
              ne: 'Text 1 ले १२० भन्दा बढी नगर पुस्तकालयले किताबसँगै दैनिक उपकरणहरू पनि उधारो दिन थालेको कुरा बताउँछ (b सही)। किताब नपढ्ने वा घरमै मर्मत गर्ने विषय होइन।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was erfährt man in Text 1 über die Bibliothek in Leipzig-Plagwitz?',
            options: [
              { key: 'a', label: 'a', text: 'Besonders Backformen und Strommessgeräte sind sehr beliebt.' },
              { key: 'b', label: 'b', text: 'Für Alltagsgeräte benötigt man einen kostenpflichtigen Sonderausweis.' },
              { key: 'c', label: 'c', text: 'Man darf ausgeliehene Gegenstände höchstens zwei Tage behalten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Detail-Dreher (2 Wochen vs. 2 Tage; normaler Ausweis)',
              en: 'Number & condition distortion',
              ne: 'संख्या र सर्त बदल्ने जाल',
            },
            evidence: 'dass vor allem Motiv-Backformen für Kindergeburtstage und kleine Strommessgeräte oft wochenlang im Voraus reserviert sind.',
            explain: {
              en: 'Cake tins and power meters are booked weeks ahead (a). You only need a normal library card (killing b) and the loan period is two weeks, not two days (killing c).',
              ne: 'केक बनाउने भाँडो र बिजुली नाप्ने मिटर हप्तौँअघि नै बुक हुन्छन् (a सही)। सामान्य कार्डले नै दुई हप्ताका लागि निःशुल्क पाइन्छ, त्यसैले (b) र (c) गलत हुन्।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Wie beugt das Bibliotheksteam Problemen bei der Rückgabe vor? (Text 1)',
            options: [
              { key: 'a', label: 'a', text: 'Alle Nutzer müssen beim Ausleihen eine Geld-Kaution hinterlegen.' },
              { key: 'b', label: 'b', text: 'Wer ein schmutziges Gerät abgibt, verliert seinen Bibliotheksausweis.' },
              { key: 'c', label: 'c', text: 'Die Geräte werden bei der Rückgabe gemeinsam mithilfe einer Liste kontrolliert.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinte Option („Eine Kaution verlangt das Haus bewusst nicht“)',
              en: 'Negated deposit trap',
              ne: '"धरौटी नलिने" वाक्यमा झुक्काउने विकल्प',
            },
            evidence: 'prüft das Team jedes zurückgegebene Gerät direkt am Schalter zusammen mit der Ausleiherin oder dem Ausleiher anhand einer kurzen Prüfliste.',
            explain: {
              en: 'Staff inspect every returned object together with the borrower using a short checklist (c). The article explicitly states they do NOT charge a deposit (killing a).',
              ne: 'फिर्ता गर्दा काउन्टरमै प्रयोगकर्तासँग मिलेर छोटो सूची (Prüfliste) अनुसार जाँच गरिन्छ (c सही)। धरौटी (Kaution) लिइँदैन भनेर स्पष्ट लेखिएको छ (a गलत)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Worum geht es in Text 2 hauptsächlich?',
            options: [
              { key: 'a', label: 'a', text: 'Um ein neues Restaurant mit besonders günstiger Speisekarte.' },
              { key: 'b', label: 'b', text: 'Um ein wöchentliches Nachbarschaftsessen, das Begegnung im Viertel fördert.' },
              { key: 'c', label: 'c', text: 'Um einen professionellen Kochkurs für Senioren in Hannover.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Textsorte & Zweck erkennen',
              en: 'Community lunch vs. restaurant/class',
              ne: 'सामुदायिक भोजन र रेस्टुरेन्टको फरक',
            },
            evidence: 'An langen Holztischen sitzen Rentnerinnen, Menschen im Homeoffice, Eltern mit Kinderwagen und Studierende nebeneinander. … Hier entsteht wieder echte Nähe.',
            explain: {
              en: 'Text 2 describes a weekly Wednesday neighborhood lunch run by volunteers that brings diverse residents together (b), not a commercial restaurant (a) or cooking class (c).',
              ne: 'Text 2 ले हरेक बुधबार स्वयंसेवकले चलाउने सामुदायिक दिवाभोजको बारेमा बताउँछ जसले टोलका मानिसलाई जोड्छ (b सही)। यो रेस्टुरेन्ट वा कुकिङ क्लास होइन।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wie werden Kosten und Zutaten für das Essen geregelt? (Text 2)',
            options: [
              { key: 'a', label: 'a', text: 'Gäste zahlen nach eigenen Möglichkeiten und Marktstände spenden Gemüse.' },
              { key: 'b', label: 'b', text: 'Jeder Gast bezahlt den festen Einheitspreis von zehn Euro.' },
              { key: 'c', label: 'c', text: 'Alle Besucher bringen ihr eigenes Gemüse von zu Hause mit.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Beispielzahl-Falle („oft zehn Euro“ ≠ fester Preis)',
              en: 'Example amount twisted into fixed price',
              ne: 'उदाहरण रकमलाई निश्चित मूल्य बनाउने जाल',
            },
            evidence: 'Jeder Gast wirft so viel Geld ein, wie es die eigene Haushaltskasse erlaubt … Einen großen Teil des Gemüses spenden zudem Händler vom Wochenmarkt',
            explain: {
              en: 'Guests pay whatever fits their budget into a wooden box, and market stalls donate unsold vegetables (a). Ten euros is just an example of what higher earners often give, not a fixed fee (b).',
              ne: 'पाहुनाले आफ्नो क्षमताअनुसार बक्समा पैसा हाल्छन् र साप्ताहिक बजारका व्यापारीले बाँकी तरकारी सहयोग गर्छन् (a सही)। १० युरो त उदाहरण मात्र हो, निश्चित मूल्य होइन (b गलत)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was hat sich durch das Projekt laut Fatma Yılmaz entwickelt? (Text 2)',
            options: [
              { key: 'a', label: 'a', text: 'Viele Teilnehmende haben neue Jobs in der Gastronomie gefunden.' },
              { key: 'b', label: 'b', text: 'Die Besucher kommen meistens nur zum Essen und gehen sofort wieder.' },
              { key: 'c', label: 'c', text: 'Aus dem Mittagstisch sind im Alltag gegenseitige Hilfen und Gruppen entstanden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Konkrete Beispiele → Oberbegriff',
              en: 'Specific examples summarized as mutual help',
              ne: 'ठोस उदाहरणहरूको एकमुष्ट सार',
            },
            evidence: 'Regelmäßige Gäste gründeten eine Spaziergruppe, unterstützen sich gegenseitig beim Ausfüllen schwieriger Behördenbriefe und organisieren Fahrgemeinschaften zu Arztterminen.',
            explain: {
              en: 'Regular guests started a walking group, help each other with official letters, and share rides to doctors — real everyday mutual support (c).',
              ne: 'नियमित आउनेहरूले घुम्ने समूह बनाए, सरकारी चिठी भर्न एकअर्कालाई सघाउन थाले र डाक्टरकहाँ सँगै जाने व्यवस्था मिलाए (c सही)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · Anzeigen zuordnen (Items 13–19 · EXACTLY ONE '0'!)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die sieben Alltagssituationen (13–19) und die zehn Anzeigen (a–j) vom schwarzen Brett eines Stadtteils. Welche Anzeige passt zu welcher Situation? Für genau eine Situation gibt es keine passende Anzeige – wählen Sie dort die 0.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Ihre Freundin sucht günstige gebrauchte Kochbücher und Romane für das Wochenende.',
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Schwarzes Brett · Angebote & Initiativen im Viertel (a–j)',
            cards: [
              {
                key: 'a',
                title: 'Fahrrad-Selbsthilfewerkstatt „Speiche“',
                de: 'Platter Reifen oder lockeres Licht? Jeden Donnerstag von 17 bis 20 Uhr stehen in unserem Hof Werkzeug, Montageständer und erfahrene Helfer kostenlos bereit. Keine Anmeldung nötig – bezahlt werden nur neue Ersatzteile zum Einkaufspreis.',
                marks: [['Werkzeug, Montageständer und erfahrene Helfer kostenlos', 'clue']],
              },
              {
                key: 'b',
                title: 'Vorlesepaten für Kita-Kinder gesucht!',
                de: 'Die Bürgerstiftung sucht freundliche Freiwillige, die unter der Woche vormittags ein bis zwei Stunden Zeit haben, um drei- bis fünfjährigen Kindern in unseren Stadtteil-Kitas Bilderbücher vorzulesen. Kurzer kostenloser Einführungskurs inklusive.',
                marks: [
                  ['unter der Woche vormittags ein bis zwei Stunden Zeit', 'answer'],
                  ['drei- bis fünfjährigen Kindern in unseren Stadtteil-Kitas Bilderbücher vorzulesen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Großer Bücherflohmarkt im Bürgerhaus',
                de: 'Diesen Samstag von 10 bis 15 Uhr! Hunderte gebrauchte Romane, Kinderbücher und Kochbücher für 1 bis 3 Euro pro Stück. Der gesamte Erlös geht an den offenen Jugendtreff im Viertel.',
                marks: [['gebrauchte Romane, Kinderbücher und Kochbücher für 1 bis 3 Euro', 'clue']],
              },
              {
                key: 'd',
                title: 'Sprachcafé „Hallo Nachbarschaft“',
                de: 'Deutsch im Alltag flüssiger sprechen – ganz ohne Prüfungsdruck! Wir treffen uns jeden Dienstagabend von 18:00 bis 19:30 Uhr im Café der Stadtbibliothek. Offen für alle ab Niveau A2, Eintritt frei, Tee und Kaffee gibt es vor Ort.',
                marks: [
                  ['jeden Dienstagabend von 18:00 bis 19:30 Uhr', 'answer'],
                  ['ab Niveau A2, Eintritt frei', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Leihladen Süd · Werkzeug & Garten',
                de: 'Warum teuer kaufen, wenn man teilen kann? Bei uns leihen Mitglieder Bohrmaschinen, Heckenscheren, Leitern und Teppichreiniger aus. Jahresbeitrag nur 20 Euro. Ausgabe immer mittwochs und samstags am Marktplatz.',
                marks: [['Bohrmaschinen, Heckenscheren, Leitern', 'clue']],
              },
              {
                key: 'f',
                title: 'Einkaufshilfe für ältere Nachbarn',
                de: 'Wir vermitteln verlässliche Ehrenamtliche, die Seniorinnen und Senioren einmal pro Woche beim Einkaufen helfen oder sie zum Arzt begleiten. Flexible Zeiteinteilung, Fahrtkosten werden erstattet. Kontakt über das Stadtteilbüro.',
                marks: [['Seniorinnen und Senioren einmal pro Woche beim Einkaufen helfen', 'clue']],
              },
              {
                key: 'g',
                title: 'Wochenendkurs: Alte Möbel neu gestalten',
                de: 'In der Volkshochschule lernen Sie am Samstag und Sonntag unter fachkundiger Leitung, wie man einen kleinen Holzstuhl oder Beistelltisch richtig abschleift, ausbessert und umweltfreundlich lackiert. Kursgebühr 45 € inklusive Farbe und Schleifpapier.',
                marks: [
                  ['am Samstag und Sonntag unter fachkundiger Leitung', 'answer'],
                  ['kleinen Holzstuhl oder Beistelltisch richtig abschleift, ausbessert und umweltfreundlich lackiert', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Offener Näh-Treff im Stadtteilzentrum',
                de: 'Hose zu lang, Loch im Ärmel oder Reißverschluss kaputt? Jeden Freitag von 15 bis 18 Uhr können Sie bei uns kostenlos eine von sechs Nähmaschinen benutzen. Geübte Hobbyschneiderinnen helfen Schritt für Schritt – bringen Sie einfach das Kleidungsstück mit.',
                marks: [
                  ['Reißverschluss kaputt', 'answer'],
                  ['kostenlos eine von sechs Nähmaschinen benutzen', 'answer'],
                  ['Geübte Hobbyschneiderinnen helfen Schritt für Schritt', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Stadtteilchor „Klangfarben“ sucht Stimmen',
                de: 'Lust auf gemeinsames Singen? Wir proben jeden Montagabend ab 19:30 Uhr im Gemeindesaal und singen Pop, Volkslieder und Stücke aus aller Welt. Vorsingen oder Notenkenntnisse sind nicht nötig – einfach vorbeikommen und mitsingen!',
                marks: [
                  ['jeden Montagabend ab 19:30 Uhr', 'answer'],
                  ['Vorsingen oder Notenkenntnisse sind nicht nötig', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Mitmach-Aktion: Sauberer Stadtpark',
                de: 'Am kommenden Samstag von 9:30 bis 12:30 Uhr befreien wir gemeinsam Wege, Wiesen und das Flussufer von Plastikmüll. Handschuhe, Greifzangen und Müllsäcke stellen wir bereit; danach gibt es für alle Helferinnen und Helfer warme Suppe.',
                marks: [
                  ['Am kommenden Samstag von 9:30 bis 12:30 Uhr', 'answer'],
                  ['befreien wir gemeinsam Wege, Wiesen und das Flussufer von Plastikmüll', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr Nachbar Herr Brandt hat eine Jeans mit kaputtem Reißverschluss und möchte sie mit etwas Hilfe günstig selbst reparieren.',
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
              de: 'Konkretes Problem-Match (Reißverschluss → Näh-Treff)',
              en: 'Exact task + free help match',
              ne: 'समस्या र निःशुल्क सहयोगको ठ्याक्क मिलान',
            },
            evidence: 'Reißverschluss kaputt? … kostenlos eine von sechs Nähmaschinen benutzen. Geübte Hobbyschneiderinnen helfen Schritt für Schritt',
            explain: {
              en: 'Ad (h) directly addresses broken zippers, offers free sewing machines, and provides step-by-step guidance from experienced hobby tailors.',
              ne: 'विज्ञापन (h) मा बिग्रिएको जिपर (Reißverschluss) बनाउन निःशुल्क सिलाइ मेसिन र अनुभवी सहयोगी पाइने कुरा स्पष्ट छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihre Kollegin Amira lernt Deutsch auf B1-Niveau und sucht eine kostenlose Gruppe am Abend, um locker das Sprechen zu üben.',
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
            answer: 'd',
            trapTag: {
              de: 'Alle 3 Bedingungen prüfen (B1, kostenlos, Abend)',
              en: 'Triple constraint match (level, free, evening)',
              ne: 'तीनवटै सर्त मिलान (स्तर, निःशुल्क, साँझ)',
            },
            evidence: 'jeden Dienstagabend von 18:00 bis 19:30 Uhr … Offen für alle ab Niveau A2, Eintritt frei',
            explain: {
              en: 'Ad (d) hits every condition: relaxed German speaking, open from A2 up (so B1 fits), Tuesday evenings, and free entry.',
              ne: 'विज्ञापन (d) ले सबै सर्त पूरा गर्छ: A2 माथिका लागि खुला (B1 मिल्छ), मंगलबार साँझ र प्रवेश निःशुल्क।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihr Freund Jonas möchte am Samstagvormittag draußen im Stadtteil mit anderen Leuten Müll einsammeln und etwas für die Umwelt tun.',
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
              de: 'Zeit + Aktion-Match (Samstag 9:30–12:30)',
              en: 'Time + outdoor cleanup match',
              ne: 'समय र सरसफाइ अभियानको मिलान',
            },
            evidence: 'Am kommenden Samstag von 9:30 bis 12:30 Uhr befreien wir gemeinsam Wege, Wiesen und das Flussufer von Plastikmüll.',
            explain: {
              en: 'Ad (j) is a Saturday morning (9:30–12:30) group park cleanup collecting plastic litter outdoors.',
              ne: 'विज्ञापन (j) मा शनिबार बिहान ९:३०–१२:३० सम्म पार्क र खोला किनारमा सँगै फोहोर टिप्ने कार्यक्रम छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Tante sucht eine Fachperson, die zu ihr nach Hause kommt und ihr altes Klavier stimmt und repariert.',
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
              de: 'Goethe-Null-Falle (Keine passende Anzeige = 0)',
              en: 'Mandatory no-match ("0") situation',
              ne: 'कुनै विज्ञापन नमिल्ने अनिवार्य "0" जाल',
            },
            evidence: 'Keine Anzeige bietet eine Klavierstimmung oder Klavierreparatur im Haus an.',
            explain: {
              en: 'Watch out for partial traps: (i) is a choir, (g) is a wooden furniture course, and (a) fixes bikes. No ad offers piano tuning or home instrument repair, so the answer is 0.',
              ne: 'धोकामा नपर्नुहोस्: (i) गायन समूह हो, (g) काठको कुर्सी बनाउने कोर्स हो र (a) साइकलको हो। पियानो मिलाउने वा मर्मत गर्ने कुनै विज्ञापन छैन, त्यसैले उत्तर 0 हो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Studentin Paula hat vormittags unter der Woche regelmäßig zwei Stunden frei und möchte kleinen Kindern ehrenamtlich vorlesen.',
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
              de: 'Genaue Zielgruppe & Tageszeit (Kita + vormittags)',
              en: 'Exact target group & schedule match',
              ne: 'लक्षित समूह र बिहानको समय मिलान',
            },
            evidence: 'Freiwillige, die unter der Woche vormittags ein bis zwei Stunden Zeit haben, um drei- bis fünfjährigen Kindern in unseren Stadtteil-Kitas Bilderbücher vorzulesen.',
            explain: {
              en: 'Ad (b) seeks weekday-morning volunteers with 1–2 hours free to read picture books to young kindergarten children.',
              ne: 'विज्ञापन (b) ले हप्ताको बिहान १–२ घण्टा फुर्सद हुने स्वयंसेवकलाई साना बच्चाहरूलाई चित्रकथा पढिदिन बोलाएको छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihr Bruder möchte einen alten Holzstuhl abschleifen und neu streichen und sucht dafür einen betreuten Kurs am Wochenende.',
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
              de: 'Kurs vs. reiner Werkzeugverleih (g vs. e)',
              en: 'Guided weekend course vs. tool lending',
              ne: 'प्रशिक्षकसहितको कोर्स बनाम औजार भाडा',
            },
            evidence: 'am Samstag und Sonntag unter fachkundiger Leitung, wie man einen kleinen Holzstuhl oder Beistelltisch richtig abschleift, ausbessert und umweltfreundlich lackiert.',
            explain: {
              en: 'Ad (e) only lends tools with no instruction, whereas ad (g) is a guided Saturday–Sunday workshop specifically for sanding and painting a wooden chair.',
              ne: 'विज्ञापन (e) मा औजार मात्र सापटी पाइन्छ, तर विज्ञापन (g) मा शनिबार–आइतबार प्रशिक्षकको सहयोगमा काठको कुर्सी घोटेर रङ लगाउने कोर्स नै छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihre Mitbewohnerin liebt Musik und möchte abends in einer Gruppe singen, obwohl sie keine Noten lesen kann.',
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
              de: 'Hürde ausgeräumt („Notenkenntnisse nicht nötig“)',
              en: 'Removed barrier match',
              ne: '"नोट पढ्न नजान्दा पनि मिल्ने" स्पष्ट मिलान',
            },
            evidence: 'Wir proben jeden Montagabend ab 19:30 Uhr … Vorsingen oder Notenkenntnisse sind nicht nötig',
            explain: {
              en: 'Ad (i) is a neighborhood choir rehearsing Monday evenings where neither auditions nor music-reading skills are required.',
              ne: 'विज्ञापन (i) सोमबार साँझ अभ्यास गर्ने टोलको गायन समूह हो, जहाँ संगीतको नोट पढ्न नजाने पनि गाउन पाइन्छ।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Leserbriefe (Items 20–26)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einer Stadtzeitung diskutieren Leserinnen und Leser über die Frage: „Soll die Stadt für alle Erwachsenen einen verpflichtenden jährlichen Gemeinschaftstag im Stadtteil einführen?“ Lesen Sie die sieben Zuschriften (20–26) und entscheiden Sie jeweils: Ist die Person dafür (Ja) oder dagegen (Nein)?',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Sonja für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
          answer: 'Nein',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Pflicht-Gemeinschaftstag im Viertel – ja oder nein?',
            cards: [
              {
                key: '20',
                title: 'Timo, 27, Freiburg',
                de: 'Ich helfe fast jedes Wochenende freiwillig in unserem Sportverein und finde starken Zusammenhalt im Viertel wunderbar. Aber sobald eine Stadt Menschen per Regel zur Mithilfe zwingt, verliert das Ehrenamt seinen eigentlichen Wert. Gute Nachbarschaft entsteht aus Überzeugung und nicht durch Druck.',
                marks: [
                  ['finde starken Zusammenhalt im Viertel wunderbar', 'trap'],
                  ['Aber sobald eine Stadt Menschen per Regel zur Mithilfe zwingt', 'clue'],
                  ['verliert das Ehrenamt seinen eigentlichen Wert', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Sabine, 54, Bremen',
                de: 'Natürlich haben die meisten von uns unter der Woche schon genug um die Ohren. Trotzdem fände ich einen festen Gemeinschaftstag einmal im Jahr großartig! Wenn alle zusammen im Frühling Spielplätze streichen oder Blumen pflanzen, gehen die Menschen danach viel sorgfältiger mit ihrem eigenen Stadtteil um.',
                marks: [
                  ['unter der Woche schon genug um die Ohren', 'trap'],
                  ['Trotzdem fände ich einen festen Gemeinschaftstag einmal im Jahr großartig!', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Farid, 31, Bochum',
                de: 'Saubere Parks und schöne Straßen wünscht sich doch jeder. Doch wer passt an so einem Pflicht-Tag auf kleine Kinder oder pflegebedürftige Eltern auf? Außerdem zahlen wir alle monatlich Steuern, damit ausgebildete Fachkräfte der Stadt genau diese Aufgaben zuverlässig erledigen.',
                marks: [
                  ['Saubere Parks und schöne Straßen wünscht sich doch jeder', 'trap'],
                  ['Doch wer passt an so einem Pflicht-Tag auf kleine Kinder', 'clue'],
                  ['zahlen wir alle monatlich Steuern, damit ausgebildete Fachkräfte der Stadt genau diese Aufgaben zuverlässig erledigen', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Clara, 19, Leipzig',
                de: 'Als unsere Schule damals einen verpflichtenden Umwelttag im Viertel organisierte, haben erst mal alle gestöhnt. Am Ende waren aber fast alle begeistert, weil man beim gemeinsamen Anpacken Leute trifft, mit denen man sonst kein Wort wechselt. Genau deshalb unterstütze ich die Idee eines festen Mitmachtags für alle Erwachsenen voll und ganz.',
                marks: [
                  ['haben erst mal alle gestöhnt', 'trap'],
                  ['Am Ende waren aber fast alle begeistert', 'clue'],
                  ['unterstütze ich die Idee eines festen Mitmachtags für alle Erwachsenen voll und ganz', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Dieter, 68, Kassel',
                de: 'Klar ist, dass ältere oder gesundheitlich eingeschränkte Bürger keine schweren Kisten schleppen können. Wenn aber jeder nach seinen eigenen Stärken beitragen darf – zum Beispiel Kaffee ausschenken oder Kindern etwas vorlesen –, dann ist ein jährlicher Gemeinschaftstag für alle ein echter Gewinn. Ich wäre sofort dafür!',
                marks: [
                  ['keine schweren Kisten schleppen können', 'trap'],
                  ['dann ist ein jährlicher Gemeinschaftstag für alle ein echter Gewinn. Ich wäre sofort dafür!', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Maren, 42, Kiel',
                de: 'Ich arbeite im Schichtdienst in einer Klinik und bin froh über jeden freien Tag mit meiner Familie. Eine zusätzliche Pflicht von oben würde mich ehrlich gesagt nur verärgern. Viel sinnvoller wäre es, bestehende Nachbarschaftsvereine finanziell besser zu fördern, statt allen Bürgern neue Termine vorzuschreiben.',
                marks: [
                  ['Eine zusätzliche Pflicht von oben würde mich ehrlich gesagt nur verärgern', 'answer'],
                  ['statt allen Bürgern neue Termine vorzuschreiben', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Lukas, 24, Augsburg',
                de: 'In großen Städten wissen viele nicht einmal, wer direkt gegenüber wohnt, obwohl sie sich eigentlich mehr Kontakt wünschen. Ohne einen verbindlichen Termin im Kalender schiebt man es aus Bequemlichkeit immer weiter auf. Ein jährlicher Gemeinschaftstag gäbe genau den nötigen Anstoß für lebendige Viertel.',
                marks: [
                  ['Ohne einen verbindlichen Termin im Kalender schiebt man es aus Bequemlichkeit immer weiter auf', 'clue'],
                  ['Ein jährlicher Gemeinschaftstag gäbe genau den nötigen Anstoß für lebendige Viertel', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Timo für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Erster-Satz-Köder + „Aber“-Wende',
              en: 'Positive opener flipped by "Aber"',
              ne: 'सकारात्मक सुरुवात तर "Aber" पछि उल्टो विचार',
            },
            evidence: 'Aber sobald eine Stadt Menschen per Regel zur Mithilfe zwingt, verliert das Ehrenamt seinen eigentlichen Wert.',
            explain: {
              en: 'Timo volunteers happily himself (line-1 bait!), but after "Aber" he clearly rejects making it mandatory because forced volunteering loses its real value.',
              ne: 'टिमो आफैँ स्वयंसेवा गर्न मन पराउँछन् (पहिलो वाक्यको जाल), तर "Aber" पछि नियम लगाएर जबरजस्ती गराउँदा स्वयंसेवाको अर्थ हराउँछ भनी विरोध गर्छन्। उत्तर Nein हो।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Sabine für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Einwand + „Trotzdem“-Zustimmung',
              en: 'Concession flipped by "Trotzdem"',
              ne: 'समस्या स्वीकारे पनि "Trotzdem" पछि समर्थन',
            },
            evidence: 'Trotzdem fände ich einen festen Gemeinschaftstag einmal im Jahr großartig!',
            explain: {
              en: 'She acknowledges busy workweeks first, then flips with "Trotzdem" to strongly endorse one fixed community day per year.',
              ne: 'सुरुमा व्यस्तता स्वीकारे पनि "Trotzdem" भन्दै वर्षमा एकपटक यस्तो दिन एकदमै राम्रो हुन्छ भनी समर्थन गर्छिन्। उत्तर Ja हो।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Farid für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Zustimmung zum Ziel, Ablehnung der Pflicht („Doch“)',
              en: 'Agrees with goal, rejects mandatory day',
              ne: 'लक्ष्य राम्रो लागे पनि अनिवार्यताको विरोध',
            },
            evidence: 'Doch wer passt an so einem Pflicht-Tag auf kleine Kinder oder pflegebedürftige Eltern auf? Außerdem zahlen wir alle monatlich Steuern',
            explain: {
              en: 'Everyone wants clean parks, but after "Doch" Farid argues it burdens caregivers and duplicates work paid for by taxes.',
              ne: 'सफा पार्क सबैलाई चाहिन्छ, तर "Doch" पछि फरिदले बालबच्चा वा वृद्धको हेरचाह गर्ने समस्या र कर तिरेको तर्क दिँदै विरोध गर्छन्। उत्तर Nein हो।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Clara für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Negativer Einstieg dreht sich ins Positive',
              en: 'Negative memory turns into full support',
              ne: 'नकारात्मक सुरुवातबाट पूर्ण समर्थनमा मोड',
            },
            evidence: 'Genau deshalb unterstütze ich die Idee eines festen Mitmachtags für alle Erwachsenen voll und ganz.',
            explain: {
              en: 'Even though classmates complained at first, the experience won everyone over — so Clara backs the idea wholeheartedly.',
              ne: 'सुरुमा साथीहरूले गुनासो गरे पनि पछि सबै रमाएका थिए, त्यसैले क्लारा यो प्रस्तावको पूरा समर्थन गर्छिन्। उत्तर Ja हो।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Dieter für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Bedingte Zustimmung („Wenn … dann … Ich wäre sofort dafür!“)',
              en: 'Conditional "Yes" still counts as Ja',
              ne: 'सर्तसहितको समर्थन पनि "Ja" नै हुन्छ',
            },
            evidence: 'Wenn aber jeder nach seinen eigenen Stärken beitragen darf … dann ist ein jährlicher Gemeinschaftstag für alle ein echter Gewinn. Ich wäre sofort dafür!',
            explain: {
              en: 'In Goethe Lesen Teil 4, a "Yes, provided it’s fair" stance is always Ja! Dieter concludes explicitly with "Ich wäre sofort dafür!"',
              ne: 'गोएथे Lesen Teil 4 मा सर्तसहित समर्थन गर्नु पनि "Ja" नै हुन्छ। डिटरले अन्त्यमा "Ich wäre sofort dafür!" भनेर स्पष्ट समर्थन जनाएका छन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Maren für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Gegenvorschlag („statt …“ = Nein zur Frage)',
              en: 'Counter-proposal signals Nein',
              ne: 'वैकल्पिक प्रस्ताव राख्नु भनेको मूल प्रस्तावमा "Nein"',
            },
            evidence: 'Eine zusätzliche Pflicht von oben würde mich ehrlich gesagt nur verärgern. … statt allen Bürgern neue Termine vorzuschreiben.',
            explain: {
              en: 'Maren says an extra mandate would only frustrate shift workers like her and suggests funding clubs instead of forcing citizens.',
              ne: 'शिफ्टमा काम गर्ने भएकाले नयाँ अनिवार्य नियमले रिस मात्र उठाउँछ भन्दै मारेनले बाध्य पार्नुको सट्टा क्लबलाई बजेट दिन सुझाएकी छन्। उत्तर Nein हो।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Lukas für einen verpflichtenden Gemeinschaftstag im Stadtteil?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Indirektes Pro-Argument („gäbe genau den nötigen Anstoß“)',
              en: 'Indirect endorsement without saying "dafür"',
              ne: 'प्रत्यक्ष "dafür" नभनीकनै गरिएको समर्थन',
            },
            evidence: 'Ein jährlicher Gemeinschaftstag gäbe genau den nötigen Anstoß für lebendige Viertel.',
            explain: {
              en: 'Lukas never uses the word "dafür", but argues that without a fixed date people postpone connecting — so a mandatory annual day gives the needed push (Ja).',
              ne: 'लुकासले सिधै "dafür" शब्द नलेखे पनि निश्चित मितिबिना मान्छेले टार्दै जान्छन् र यस्तो दिनले टोलमा मेलमिलापको आवश्यक सुरुवात दिन्छ भनी समर्थन गरेका छन्। उत्तर Ja हो।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 5 · Regeln & Hinweise (Items 27–30)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die Haus- und Nutzungsordnung des Bürgerhauses „Alte Mühle“ und beantworten Sie die vier Fragen (27–30). Wählen Sie jeweils a, b oder c.',
        documents: [
          {
            docType: 'rules',
            header: 'Haus- und Nutzungsordnung · Bürgerhaus „Alte Mühle“',
            subhead: 'Gültig für alle Besucherinnen, Initiativen und Gruppen · Stand: Januar',
            paragraphs: [
              {
                de: '1. Öffnungszeiten und Zutritt: Das Bürgerhaus ist von Dienstag bis Sonntag zwischen 09:00 und 21:00 Uhr geöffnet. Montags bleibt das Haus wegen Reinigungs- und Wartungsarbeiten geschlossen. Gruppen, die einen Raum für Treffen nach 18:00 Uhr gebucht haben, holen den elektronischen Transponder-Chip bitte bis spätestens 17:30 Uhr gegen ein Pfand von 20 Euro am Empfang ab. Bei der Rückgabe des Chips wird der Betrag sofort erstattet.',
                marks: [
                  ['Montags bleibt das Haus wegen Reinigungs- und Wartungsarbeiten geschlossen', 'clue'],
                  ['Transponder-Chip bitte bis spätestens 17:30 Uhr gegen ein Pfand von 20 Euro am Empfang ab', 'answer'],
                ],
              },
              {
                de: '2. Raumreservierung und Absagen: Gemeinnützige Vereine und Nachbarschaftsinitiativen aus dem Viertel nutzen die Gruppenräume kostenfrei und können Termine bis zu vier Wochen im Voraus reservieren. Private Familienfeiern sind ausschließlich samstags gegen eine Nutzungsgebühr möglich. Kann ein reservierter Termin nicht stattfinden, muss die Absage mindestens 48 Stunden vorher per E-Mail erfolgen; bei kurzfristigeren Absagen berechnen wir eine Verwaltungspauschale von 25 Euro.',
                marks: [
                  ['Private Familienfeiern sind ausschließlich samstags', 'trap'],
                  ['Absage mindestens 48 Stunden vorher per E-Mail erfolgen', 'answer'],
                  ['bei kurzfristigeren Absagen berechnen wir eine Verwaltungspauschale von 25 Euro', 'answer'],
                ],
              },
              {
                de: '3. Gemeinschaftsküche und Verpflegung: Besucherinnen und Gruppen dürfen eigene kalte Speisen und Getränke mitbringen sowie die Kaffeemaschine und die Spülmaschine in der Gemeinschaftsküche kostenlos mitbenutzen. Aus Brandschutzgründen ist das Braten in Pfannen sowie der Umgang mit offenem Feuer oder Kerzen im gesamten Gebäude untersagt. Benutztes Geschirr ist vor dem Verlassen vollständig in die Spülmaschine einzuräumen.',
                marks: [
                  ['eigene kalte Speisen und Getränke mitbringen', 'trap'],
                  ['Kaffeemaschine und die Spülmaschine in der Gemeinschaftsküche kostenlos mitbenutzen', 'trap'],
                  ['Braten in Pfannen sowie der Umgang mit offenem Feuer oder Kerzen im gesamten Gebäude untersagt', 'answer'],
                ],
              },
              {
                de: '4. Lärmschutz und Hofnutzung: Aus Rücksicht auf die umliegenden Wohnhäuser müssen Musik und Mikrofone im Innenhof pünktlich um 20:00 Uhr ausgeschaltet werden. Veranstaltungen in den Innenräumen dürfen bei geschlossenen Fenstern bis 21:00 Uhr weiterlaufen. Das Rauchen ist ausschließlich an der gekennzeichneten Bank neben dem Fahrradständer gestattet.',
                marks: [
                  ['im Innenhof pünktlich um 20:00 Uhr ausgeschaltet', 'clue'],
                  ['Innenräumen dürfen bei geschlossenen Fenstern bis 21:00 Uhr', 'clue'],
                ],
              },
              {
                de: '5. Sicherheit, Fundsachen und Barrierefreiheit: Das Erdgeschoss und der Aufzug ins erste Obergeschoss sind stufenlos erreichbar. Kinderwagen und Fahrräder dürfen keinesfalls in Fluren oder vor Notausgängen abgestellt werden. Liegengebliebene Gegenstände bewahren wir vier Wochen lang am Empfang auf; danach werden sie an das städtische Fundbüro weitergegeben.',
                marks: [
                  ['Liegengebliebene Gegenstände bewahren wir vier Wochen lang am Empfang auf', 'answer'],
                  ['danach werden sie an das städtische Fundbüro weitergegeben', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann muss eine Gruppe den Transponder-Chip für ein Abendtreffen abholen?',
            options: [
              { key: 'a', label: 'a', text: 'Bis spätestens 17:30 Uhr am Empfang.' },
              { key: 'b', label: 'b', text: 'Pünktlich um 18:00 Uhr beim Hausmeister.' },
              { key: 'c', label: 'c', text: 'Mindestens zwei Tage vor dem geplanten Treffen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Uhrzeit-Paar trennen (nach 18:00 vs. bis 17:30)',
              en: 'Event time vs. pickup deadline',
              ne: 'कार्यक्रमको समय बनाम चिप लिने अन्तिम समय',
            },
            evidence: 'Gruppen, die einen Raum für Treffen nach 18:00 Uhr gebucht haben, holen den elektronischen Transponder-Chip bitte bis spätestens 17:30 Uhr gegen ein Pfand von 20 Euro am Empfang ab.',
            explain: {
              en: '18:00 is when evening meetings start (trap b), but the deadline to pick up the chip at reception is 17:30 (a). The 48-hour rule belongs to cancellations in §2, not chip pickup (c).',
              ne: '१८:०० बजेपछि बैठक हुने समूहले रिसेप्सनबाट चिप लिने अन्तिम समय १७:३० बजेसम्म हो (a सही)। १८:०० बजे बैठकको समय हो (b गलत) र ४८ घण्टाको नियम रद्द गर्ने बेलाको हो (c गलत)।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was gilt, wenn man eine Raumreservierung absagen muss?',
            options: [
              { key: 'a', label: 'a', text: 'Private Familienfeiern dürfen grundsätzlich nicht abgesagt werden.' },
              { key: 'b', label: 'b', text: 'Bei einer Absage weniger als 48 Stunden vorher fallen 25 Euro an.' },
              { key: 'c', label: 'c', text: 'Die Absage muss persönlich am Empfang erfolgen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bürokratendeutsch übersetzen („kurzfristigere Absagen“)',
              en: 'Official phrasing decoded',
              ne: 'कार्यालयको औपचारिक भाषाको अर्थ',
            },
            evidence: 'muss die Absage mindestens 48 Stunden vorher per E-Mail erfolgen; bei kurzfristigeren Absagen berechnen wir eine Verwaltungspauschale von 25 Euro.',
            explain: {
              en: '"Kurzfristigere Absagen" means cancelling with less than 48 hours’ notice, which triggers the 25 € fee (b). Cancellations must be sent by email, not in person (killing c).',
              ne: '"kurzfristigere Absagen" भनेको ४८ घण्टाभन्दा कम समय बाँकी छँदा रद्द गर्नु हो, जसमा २५ युरो शुल्क लाग्छ (b सही)। रद्द इमेलबाट गर्नुपर्छ, आफैँ गएर होइन (c गलत)।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was ist in der Gemeinschaftsküche NICHT gestattet?',
            options: [
              { key: 'a', label: 'a', text: 'Eigene kalte Snacks und Getränke mitzubringen.' },
              { key: 'b', label: 'b', text: 'Die Kaffeemaschine und Spülmaschine kostenlos zu verwenden.' },
              { key: 'c', label: 'c', text: 'Speisen in der Pfanne zu braten oder Kerzen anzuzünden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'NICHT-Frage + Amtswort „untersagt“ (= verboten)',
              en: 'Negative prompt + formal verb "untersagt"',
              ne: '"नमिल्ने" प्रश्न र औपचारिक शब्द "untersagt" (= निषेध)',
            },
            evidence: 'Aus Brandschutzgründen ist das Braten in Pfannen sowie der Umgang mit offenem Feuer oder Kerzen im gesamten Gebäude untersagt.',
            explain: {
              en: 'Cold snacks (a) and the coffee machine/dishwasher (b) are explicitly allowed. "Untersagt" means forbidden: frying in pans and open flames/candles are banned for fire safety (c).',
              ne: 'चिसो खाजा (a) र कफी/भाँडा धुने मेसिन (b) चलाउन पाइन्छ। "untersagt" भनेको मनाही हो: प्यानमा तार्न र मैनबत्ती वा आगो बाल्न निषेध छ (c सही)।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was geschieht mit vergessenen Sachen im Bürgerhaus?',
            options: [
              { key: 'a', label: 'a', text: 'Sie werden am nächsten Montag bei der Reinigung entsorgt.' },
              { key: 'b', label: 'b', text: 'Sie liegen vier Wochen am Empfang und gehen dann ans städtische Fundbüro.' },
              { key: 'c', label: 'c', text: 'Sie werden nur am selben Abend aufbewahrt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Cross-Paragraph-Köder (Montag-Reinigung aus §1)',
              en: 'Cross-section keyword trap',
              ne: 'अर्को अनुच्छेदको शब्द मिसाएर बनाएको जाल',
            },
            evidence: 'Liegengebliebene Gegenstände bewahren wir vier Wochen lang am Empfang auf; danach werden sie an das städtische Fundbüro weitergegeben.',
            explain: {
              en: 'Section 5 states that forgotten items ("liegengebliebene Gegenstände") stay at reception for four weeks before going to the city lost-property office (b).',
              ne: 'बुँदा ५ अनुसार बिर्सिएका सामान चार हप्तासम्म रिसेप्सनमा राखिन्छ र त्यसपछि नगरपालिकाको हराएको सामान राख्ने कार्यालय (Fundbüro) मा पठाइन्छ (b सही)।',
            },
          },
        ],
      },
    ],
  },

  schreiben: {
    minutes: 60,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (du · ~80 Wörter · 40 Punkte)
      // ────────────────────────────────────────────────────────────────────────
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
          'Am vergangenen Samstag waren Sie mit Ihrer Mitbewohnerin bei einem Nachbarschaftsfest mit Repair-Café in Ihrem Stadtteil. Ihr Freund Jonas konnte wegen einer Erkältung leider nicht mitkommen. Schreiben Sie ihm eine E-Mail (ca. 80 Wörter) und gehen Sie auf alle drei Punkte ein.',
        bullets: [
          {
            de: 'Beschreiben Sie: Wie war das Fest und was wurde im Repair-Café repariert?',
            en: 'Describe the neighborhood festival and what got fixed at the repair café.',
            ne: 'टोलको मेला कस्तो रह्यो र रिपेयर क्याफेमा के मर्मत गरियो भनेर वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie: Warum finden Sie solche Treffen im Stadtteil besonders wichtig?',
            en: 'Explain why you think neighborhood projects like this matter so much.',
            ne: 'यस्ता सामुदायिक भेटघाट किन महत्त्वपूर्ण छन् भनेर कारण दिनुहोस्।',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für ein Treffen am nächsten Wochenende.',
            en: 'Suggest a concrete plan to meet next weekend.',
            ne: 'अर्को शनिबार–आइतबार भेट्ने एउटा ठोस योजना प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung',
            en: 'All 3 bullets answered clearly with enough detail (~80 words; under 40 words risks 0 points).',
            ne: 'तीनै बुँदा स्पष्ट विवरणसहित लेखिएको (~८० शब्द; ४० शब्दभन्दा कम भए ० अंकको जोखिम)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Natural greeting/closing for a friend plus smooth B1 links (weil, obwohl, deshalb).',
            ne: 'साथीलाई सुहाउने सुरुवात–अन्त्य र B1 जोड्ने शब्द (weil, obwohl, deshalb) को सहज प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Everyday B1 words about community events, repairing, and meeting up — consistent "du" tone.',
            ne: 'मेला, मर्मत र भेटघाटसम्बन्धी विविध B1 शब्द र सुरुदेखि अन्त्यसम्म "du" शैली।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct verb-final order in weil/obwohl clauses, accurate Perfekt, and clean spelling.',
            ne: 'weil/obwohl वाक्यमा क्रिया अन्त्यमा, सही Perfekt र शुद्ध हिज्जे।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Jonas,

wie geht es dir inzwischen? Ich hoffe, deine Erkältung ist endlich weg!

Am Samstag war ich mit Samira auf dem Nachbarschaftsfest bei uns im Hof. Die Stimmung war super, weil es Livemusik und selbstgebackenen Kuchen gab. Im Repair-Café hat mir ein netter Rentner geholfen, meinen alten Wasserkocher zu reparieren – jetzt funktioniert er wieder perfekt!

Ich finde solche Projekte im Viertel extrem wichtig, obwohl viele im Alltag wenig Zeit haben. Man spart Geld, produziert weniger Müll und lernt endlich seine Nachbarn kennen.

Hast du nächsten Sonntag ab 15 Uhr Lust, zusammen im Park spazieren zu gehen und Kaffee zu trinken?

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Jonas,', 'clue'],
            ['weil es Livemusik und selbstgebackenen Kuchen gab', 'answer'],
            ['meinen alten Wasserkocher zu reparieren', 'answer'],
            ['obwohl viele im Alltag wenig Zeit haben', 'answer'],
            ['nächsten Sonntag ab 15 Uhr Lust, zusammen im Park spazieren zu gehen', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Hits 104 natural words in warm "du" style, answers all 3 bullets with concrete details (live music, kettle repair, three reasons, exact Sunday 15:00 plan), and packs B1 connectors (weil, obwohl) cleanly.',
            ne: 'न्यानो "du" शैलीमा १०४ स्वाभाविक शब्द छन्, तीनै बुँदा ठोस विवरणसहित पूरा भएका छन् (सङ्गीत, कित्ली मर्मत, तीन कारण, आइतबार १५ बजेको योजना) र weil/obwohl सही रूपमा जोडिएका छन्।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Jonas,

am Samstag war ich auf dem Fest. Es war sehr schön und viele Leute waren da. Ich habe meinen Wasserkocher mitgebracht und ein Mann hat ihn repariert. Das war gut.

Solche Feste sind wichtig, weil es ist gut für die Nachbarn. Man kann sprechen und Kuchen essen.

Wir können uns bald treffen. Sag mir bitte Bescheid, wann du Zeit hast.

Viele Grüße
Lakshmi`,
          marks: [
            ['Es war sehr schön und viele Leute waren da.', 'trap'],
            ['weil es ist gut für die Nachbarn', 'trap'],
            ['Wir können uns bald treffen.', 'trap'],
          ],
          why: {
            en: 'Short (65 words) and repetitive ("gut", "schön", "und"). Contains a classic B1 verb-position error ("weil es ist gut" instead of "weil es gut ist"), gives a thin reason, and misses a concrete proposal for next weekend.',
            ne: 'छोटो (६५ शब्द) छ र सरल शब्द बारम्बार दोहोरिएका छन्। "weil es ist gut" मा क्रिया अन्त्यमा नराख्दा B1 व्याकरण गल्ती भयो, कारण कमजोर छ र अर्को हप्ताको ठोस भेट्ने योजना पनि छुटेको छ।',
          },
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SCHREIBEN TEIL 2 · Forumsbeitrag (Meinung · ~80 Wörter · 40 Punkte)
      // ────────────────────────────────────────────────────────────────────────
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
          'Im Online-Forum Ihres Stadtteils wird diskutiert, ob die Stadtbibliothek eine „Bibliothek der Dinge“ (Werkzeuge und Haushaltsgeräte zum Ausleihen) eröffnen soll. Eva schreibt dort: „Ich finde es viel praktischer, wenn jeder seine eigenen Geräte zu Hause hat. Wenn ich eine Bohrmaschine brauche, will ich nicht erst warten, bis ein Nachbar sie zurückbringt.“ Schreiben Sie Ihre Meinung als Forumsbeitrag (ca. 80 Wörter).',
        bullets: [
          {
            de: 'Gehen Sie direkt auf Evas Argument im Forum ein.',
            en: 'Respond directly to Eva’s argument from the forum post.',
            ne: 'फोरममा एभाले राखेको तर्कमा सिधै प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Nennen Sie einen Vorteil und einen Nachteil einer „Bibliothek der Dinge“.',
            en: 'Give one clear advantage and one drawback of a "Library of Things".',
            ne: '"Bibliothek der Dinge" को एउटा फाइदा र एउटा बेफाइदा लेख्नुहोस्।',
          },
          {
            de: 'Beschreiben Sie kurz eine eigene Erfahrung mit dem Ausleihen oder Teilen.',
            en: 'Share a short personal example of borrowing or sharing something.',
            ne: 'कुनै सामान सापटी लिएको वा बाँडेको आफ्नै सानो अनुभव सुनाउनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Textsorte Forum',
            en: 'Starts straight into the topic — no formal letter header like "Sehr geehrte Damen und Herren".',
            ne: 'सिधै विषयबाट सुरु गर्ने — चिठीजस्तो "Sehr geehrte Damen und Herren" नलेख्ने।',
          },
          {
            criterion: 'Meinung & Bezug',
            en: 'Engages with Eva’s point ("zwar … trotzdem") and takes a clear personal stance.',
            ne: 'एभाको भनाइलाई समेट्दै ("zwar … trotzdem") आफ्नो स्पष्ट धारणा राख्ने।',
          },
          {
            criterion: 'Argumente & Beispiel',
            en: 'Balances one pro, one con, and one vivid real-life sharing experience.',
            ne: 'एउटा फाइदा, एउटा बेफाइदा र एउटा सजीव व्यक्तिगत अनुभव सन्तुलित राख्ने।',
          },
          {
            criterion: 'Sprache & Korrektheit',
            en: 'Varied B1 linking words (einerseits … andererseits, deshalb, wenn) with accurate verb placement.',
            ne: 'einerseits… andererseits, deshalb, wenn जस्ता B1 जोड्ने शब्द र शुद्ध व्याकरण।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Ich kann Evas Wunsch nach sofort verfügbaren Geräten zwar gut verstehen, trotzdem halte ich eine „Bibliothek der Dinge“ in unserem Viertel für eine tolle Idee.

Einerseits spart man damit viel Geld und Platz in kleinen Wohnungen, weil man eine Bohrmaschine oder ein Zelt meistens nur zweimal im Jahr nutzt. Andererseits stimmt es natürlich, dass beliebte Geräte manchmal reserviert sind und man etwas vorausplanen muss.

Ich selbst habe mir letzten Sommer bei einer Nachbarin eine Nähmaschine ausgeliehen, um meine Vorhänge zu kürzen. Das hat wunderbar geklappt und wir sind sogar ins Gespräch gekommen. Deshalb unterstütze ich das Projekt klar!`,
          marks: [
            ['Evas Wunsch nach sofort verfügbaren Geräten zwar gut verstehen, trotzdem', 'answer'],
            ['Einerseits spart man damit viel Geld und Platz', 'answer'],
            ['Andererseits stimmt es natürlich, dass beliebte Geräte manchmal reserviert sind', 'answer'],
            ['letzten Sommer bei einer Nachbarin eine Nähmaschine ausgeliehen', 'answer'],
            ['Deshalb unterstütze ich das Projekt klar!', 'clue'],
          ],
          why: {
            en: 'Pure forum format (no letter greeting), addresses Eva right away with "zwar … trotzdem", balances pro/con with "Einerseits … Andererseits", and adds a specific personal sewing-machine story.',
            ne: 'फोरमको ठीक ढाँचामा छ (चिठीको सम्बोधन छैन), "zwar … trotzdem" बाट एभाको कुरामा प्रतिक्रिया दिइएको छ, "Einerseits … Andererseits" ले फाइदा–बेफाइदा छुट्याएको छ र सिलाइ मेसिनको ठोस अनुभव जोडिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Sehr geehrte Damen und Herren,

ich finde die Idee von der Bibliothek sehr gut. Viele Menschen haben nicht genug Geld und können keine teuren Maschinen kaufen. Deshalb ist Teilen gut für die Umwelt. Ich habe einmal ein Buch und ein Fahrrad von meinem Freund ausgeliehen. Das war sehr praktisch. Ich meine, wir sollen das machen.

Mit freundlichen Grüßen`,
          marks: [
            ['Sehr geehrte Damen und Herren,', 'trap'],
            ['Deshalb ist Teilen gut für die Umwelt.', 'clue'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Uses a formal letter greeting and sign-off in a casual online forum (format mismatch), never responds to Eva’s waiting-time objection, and completely forgets to mention a disadvantage.',
            ne: 'अनलाइन फोरममा औपचारिक चिठीको सुरुवात र अन्त्य लेख्नु गलत ढाँचा हो। साथै एभाको तर्कमा कुनै जवाफ छैन र बेफाइदाको बुँदा पनि पूरै छुटेको छ।',
          },
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SCHREIBEN TEIL 3 · Formelle E-Mail (Sie · ~40 Wörter · 20 Punkte)
      // ────────────────────────────────────────────────────────────────────────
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
          'Sie helfen ehrenamtlich bei der Vorlesestunde für Kinder in der Stadtbibliothek Mitte. Diesen Samstag können Sie jedoch wegen eines wichtigen privaten Termins leider nicht kommen. Schreiben Sie eine kurze, höfliche E-Mail (ca. 40 Wörter) an die Leiterin Frau Keller.',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie den Grund für Ihre Absage.',
            en: 'Apologize politely and state why you cannot come this Saturday.',
            ne: 'विनम्र रूपमा माफी माग्नुहोस् र यो शनिबार आउन नसक्ने कारण लेख्नुहोस्।',
          },
          {
            de: 'Bieten Sie an, am nächsten Samstag einzuspringen oder später zu helfen.',
            en: 'Offer to help next Saturday instead.',
            ne: 'अर्को शनिबार वा पछि सहयोग गर्ने प्रस्ताव राख्नुहोस्।',
          },
          {
            de: 'Achten Sie auf eine korrekte formelle Anrede, großgeschriebenes „Sie / Ihnen“ und eine Grußformel.',
            en: 'Use formal greeting, capitalized "Sie / Ihnen", and a formal sign-off.',
            ne: 'औपचारिक सम्बोधन, ठूलो अक्षरमा "Sie / Ihnen" र औपचारिक समापन प्रयोग गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Register (Sie)',
            en: 'Correct formal opening ("Sehr geehrte Frau Keller,"), capitalized Sie/Ihnen, and "Mit freundlichen Grüßen".',
            ne: '"Sehr geehrte Frau Keller,", ठूलो अक्षरमा Sie/Ihnen र "Mit freundlichen Grüßen" सही प्रयोग।',
          },
          {
            criterion: 'Inhalt komplett',
            en: 'Polite apology, clear reason, and concrete replacement offer in ~40–55 concise words.',
            ne: 'विनम्र माफी, स्पष्ट कारण र अर्को शनिबारको विकल्प करिब ४०–५५ शब्दमा।',
          },
          {
            criterion: 'Höflichkeit',
            en: 'Softened wording ("Leider muss ich …", "Ich könnte stattdessen …", "Vielen Dank für Ihr Verständnis").',
            ne: 'विनम्र अभिव्यक्ति ("Leider muss ich …", "Ich könnte …", "Vielen Dank für Ihr Verständnis")।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Clean punctuation (comma after greeting, lowercase next line) and accurate spelling.',
            ne: 'सम्बोधनपछि कमा, अर्को हरफ सानो अक्षरबाट सुरु र शुद्ध हिज्जे।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Keller,

leider muss ich meine Mithilfe bei der Vorlesestunde an diesem Samstag kurzfristig absagen, da ich einen dringenden privaten Termin wahrnehmen muss. Dafür möchte ich mich vielmals bei Ihnen entschuldigen.

Gerne könnte ich stattdessen am kommenden Samstag eine Stunde früher kommen und beim Aufbau helfen.

Vielen Dank für Ihr Verständnis!

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Keller,', 'clue'],
            ['leider muss ich meine Mithilfe bei der Vorlesestunde an diesem Samstag kurzfristig absagen', 'answer'],
            ['da ich einen dringenden privaten Termin wahrnehmen muss', 'answer'],
            ['könnte ich stattdessen am kommenden Samstag eine Stunde früher kommen', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: '58 crisp words with spotless formal register: capitalized "Ihnen/Ihr", polite Konjunktiv II ("könnte"), clear reason ("da …"), and a helpful replacement offer.',
            ne: '५८ सटिक शब्दमा निर्दोष औपचारिक शैली छ: ठूलो अक्षरमा Ihnen/Ihr, विनम्र Konjunktiv II ("könnte"), स्पष्ट कारण र अर्को शनिबार चाँडै आएर सघाउने ठोस प्रस्ताव छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Keller,

es tut mir leid, aber ich kann am Samstag nicht kommen. Ich habe einen Termin. Bitte finden sie jemand anderen für die Kinder. Wir sehen uns bald!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Keller,', 'trap'],
            ['Bitte finden sie jemand anderen', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Breaks formal register with "Hallo" and "Liebe Grüße", forgets to capitalize "Sie", sounds abrupt by telling Frau Keller to find someone else, and skips offering an alternative date.',
            ne: '"Hallo" र "Liebe Grüße" औपचारिक इमेलमा मिल्दैन, "sie" सानो अक्षरमा लेखिएको छ, अर्को मान्छे खोज्नुहोस् भन्नु अलि रूखो सुनियो र अर्को मितिको प्रस्ताव पनि छुट्यो।',
          },
        },
      },
    ],
  },

  sprechen: {
    prepMin: 15,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // SPRECHEN TEIL 1 · Gemeinsam planen (prep 15m · speak ~3m)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Gemeinsam planen',
        prepMin: 15,
        speakMin: 3,
        modeLabel: { en: 'Pair planning', ne: 'जोडी योजना' },
        cardType: 'cards',
        directionsDe:
          'In Ihr Mehrfamilienhaus sind vor Kurzem mehrere neue Nachbarinnen und Nachbarn eingezogen. Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten ein kleines Willkommensfest im Innenhof organisieren. Planen Sie gemeinsam alle vier Punkte.',
        promptTitle: 'Ein kleines Willkommensfest für neue Nachbarn im Innenhof planen',
        cards: [
          {
            head: '1. Wann & wie lange?',
            prompt: 'Welcher Tag und welche Uhrzeit passen für die meisten Hausbewohner?',
            cue: 'Samstagnachmittag? 15:00–19:00 Uhr?',
          },
          {
            head: '2. Essen & Getränke',
            prompt: 'Was soll es geben und wer besorgt oder bringt etwas mit?',
            cue: 'Mitbring-Buffet, Kaffee, Apfelsaft',
          },
          {
            head: '3. Einladung im Haus',
            prompt: 'Wie informieren Sie alle Nachbarn rechtzeitig über das Fest?',
            cue: 'Aushang im Treppenhaus + Zettel in Briefkästen',
          },
          {
            head: '4. Wetterplan & Aufräumen',
            prompt: 'Was machen Sie bei Regen und wie teilen Sie das Aufräumen auf?',
            cue: 'Gemeinschaftsraum reservieren? Müllbeutel mitbringen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Tobias (Partner)',
            gender: 'male',
            de: 'Super Idee mit dem Willkommensfest! Wollen wir das vielleicht am Freitagabend ab 19 Uhr machen, oder passt der Samstagnachmittag besser?',
            en: 'Great idea about the welcome party! Should we do Friday evening at 7 p.m., or is Saturday afternoon better?',
            ne: 'स्वागत कार्यक्रमको विचार गज्जब छ! शुक्रबार साँझ ७ बजे गरौँ कि शनिबार दिउँसो ठीक होला?',
          },
          {
            speaker: 'Tobias (Partner)',
            gender: 'male',
            de: 'Und was machen wir, falls es plötzlich regnet? Unser Innenhof hat ja gar kein Dach.',
            en: 'And what do we do if it suddenly rains? Our courtyard has no roof at all.',
            ne: 'अनि अचानक पानी पर्‍यो भने के गर्ने? हाम्रो आँगनमा त छत पनि छैन नि।',
          },
          {
            speaker: 'Tobias (Partner)',
            gender: 'male',
            de: 'Soll ich die Einladungen ausdrucken und in die Briefkästen werfen, während du dich um Getränke kümmerst?',
            en: 'Should I print the invitations and put them in the mailboxes while you handle drinks?',
            ne: 'म निमन्त्रणा प्रिन्ट गरेर सबैको मेलबक्समा हालिदिऊँ, अनि तिमी पिउने कुराको जिम्मा लिन्छ्यौ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Tobias! Ich freue mich total, dass wir das Willkommensfest zusammen planen. Was hältst du davon, wenn wir den nächsten Samstagnachmittag nehmen, zum Beispiel von 15 bis 19 Uhr?',
            marks: [
              ['Was hältst du davon, wenn wir den nächsten Samstagnachmittag nehmen', 'answer'],
            ],
          },
          {
            speaker: 'Tobias',
            gender: 'male',
            de: 'Ja, das finde ich viel besser als Freitagabend, weil samstags auch Familien mit Kindern und ältere Nachbarn gut Zeit haben. Außerdem stören wir abends niemanden mit Musik.',
            marks: [['weil samstags auch Familien mit Kindern und ältere Nachbarn gut Zeit haben', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Genau! Kommen wir zum Essen und den Getränken. Wie wäre es mit einem einfachen Mitbring-Buffet? Jeder bringt einen Salat oder Kuchen mit, und wir beide besorgen zusammen Wasser, Apfelsaft und Thermoskannen mit Tee und Kaffee.',
            marks: [
              ['Wie wäre es mit einem einfachen Mitbring-Buffet?', 'answer'],
              ['wir beide besorgen zusammen Wasser, Apfelsaft und Thermoskannen', 'clue'],
            ],
          },
          {
            speaker: 'Tobias',
            gender: 'male',
            de: 'Einverstanden! Ich kann außerdem zwei Klapptische aus meinem Keller hochholen. Wie sollen wir alle im Haus einladen, damit es wirklich niemand übersieht?',
            marks: [['Einverstanden!', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Am besten hängen wir ein buntes Plakat ans schwarze Brett im Erdgeschoss und werfen zusätzlich kleine Zettel in alle Briefkästen. Wenn du die Zettel heute Abend gestaltest, kann ich sie morgen früh in der Bibliothek ausdrucken und verteilen.',
            marks: [
              ['Am besten hängen wir ein buntes Plakat ans schwarze Brett', 'answer'],
              ['werfen zusätzlich kleine Zettel in alle Briefkästen', 'answer'],
            ],
          },
          {
            speaker: 'Tobias',
            gender: 'male',
            de: 'Perfekte Aufteilung! Eine Sache noch: Was machen wir, wenn es am Samstag regnet? Und wer hilft am Ende beim Aufräumen?',
            marks: [['Was machen wir, wenn es am Samstag regnet?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Dafür sollten wir sicherheitshalber den kleinen Gemeinschaftsraum im Erdgeschoss beim Hausmeister anfragen – ich rufe ihn gleich morgen an. Und fürs Aufräumen schreiben wir einfach auf die Einladung, dass wir um 18:45 Uhr alle zusammen fünf Minuten anpacken. Ich bringe auch Müllbeutel mit.',
            marks: [
              ['sicherheitshalber den kleinen Gemeinschaftsraum im Erdgeschoss beim Hausmeister anfragen', 'answer'],
              ['ich rufe ihn gleich morgen an', 'clue'],
              ['dass wir um 18:45 Uhr alle zusammen fünf Minuten anpacken', 'answer'],
            ],
          },
          {
            speaker: 'Tobias',
            gender: 'male',
            de: 'Super, dann steht unser Plan! Ich schicke dir heute Abend den Entwurf für die Einladung aufs Handy. Bis dann!',
            marks: [['dann steht unser Plan!', 'clue']],
          },
        ],
        examinerWatch: {
          en: 'Examiners award top marks for real give-and-take: react to your partner first ("Ja, das finde ich besser, weil…"), propose with Konjunktiv II ("Wie wäre es mit…"), divide tasks clearly, and cover all 4 bullets naturally.',
          ne: 'परीक्षकले वास्तविक दोहोरो कुराकानी हेर्छन्: पहिला साथीको कुरामा प्रतिक्रिया दिनुहोस्, विनम्र प्रस्ताव राख्नुहोस् ("Wie wäre es mit…"), काम स्पष्ट बाँड्नुहोस् र चारै बुँदा समेट्नुहोस्।',
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 slides · prep 15m · speak ~3m)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Ein Thema präsentieren',
        prepMin: 15,
        speakMin: 3,
        modeLabel: { en: '5-slide presentation', ne: '५-स्लाइड प्रस्तुति' },
        cardType: 'slides5',
        directionsDe:
          'Halten Sie eine kurze, gut strukturierte Präsentation (ca. 3 Minuten) mithilfe der fünf Folien. Sprechen Sie frei anhand kurzer Stichwörter und verbinden Sie die einzelnen Folien flüssig.',
        promptTitle: 'Ehrenamtliche Arbeit im Stadtteil – lohnt sich der Einsatz?',
        cards: [
          {
            head: 'Folie 1 · Thema & Aufbau',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die Punkte Ihrer Präsentation.',
            cue: 'Begrüßung · Thema · 4 Schritte',
          },
          {
            head: 'Folie 2 · Persönliche Erfahrung',
            prompt: 'Berichten Sie, wo Sie selbst schon freiwillig geholfen oder ein Projekt erlebt haben.',
            cue: 'Kleidertausch / Sprachcafé · erste Kontakte',
          },
          {
            head: 'Folie 3 · Situation im Heimatland Nepal',
            prompt: 'Wie funktioniert gegenseitige Hilfe im Stadtteil oder Dorf in Nepal?',
            cue: 'Kathmandu · Nachbarschaftshilfe am Samstag · Tole-Gruppen',
          },
          {
            head: 'Folie 4 · Vor- und Nachteile',
            prompt: 'Welche Vorteile bringt das Ehrenamt und welche Schwierigkeiten gibt es?',
            cue: '+ Kontakte, Praxis, Sinn · − Zeitdruck, feste Termine',
          },
          {
            head: 'Folie 5 · Eigene Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre Meinung zusammen und bedanken Sie sich bei den Zuhörern.',
            cue: 'Fazit · Dank · Offen für Fragen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie dürfen jetzt gerne mit Ihrer Präsentation beginnen. Wir hören Ihnen aufmerksam zu.',
            en: 'Ms. Shrestha, please go ahead and start your presentation now. We are listening carefully.',
            ne: 'श्रेष्ठजी, अब तपाईं आफ्नो प्रस्तुति सुरु गर्न सक्नुहुन्छ। हामी ध्यान दिएर सुन्दै छौँ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank für Ihren Vortrag! Kommen wir nun zu den Rückmeldungen und Fragen.',
            en: 'Thank you very much for your talk! Let us now move on to feedback and questions.',
            ne: 'तपाईंको प्रस्तुतिको लागि धेरै धन्यवाद! अब प्रतिक्रिया र प्रश्नोत्तरमा जाऔँ।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha (Folie 1)',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Ehrenamtliche Arbeit im Stadtteil – lohnt sich der Einsatz?“ sprechen. Zuerst erzähle ich kurz von meinen eigenen Erfahrungen, dann beschreibe ich die Situation in meinem Heimatland Nepal. Danach nenne ich Vor- und Nachteile und schließe mit meiner persönlichen Meinung ab.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Zuerst erzähle ich kurz von meinen eigenen Erfahrungen', 'clue'],
              ['und schließe mit meiner persönlichen Meinung ab.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 2)',
            gender: 'female',
            de: 'Kommen wir zu meinen persönlichen Erfahrungen. Als ich vor einigen Monaten zum Studieren nach Deutschland kam, kannte ich zuerst kaum jemanden. Dann habe ich angefangen, einmal im Monat im Nachbarschaftstreff beim Kleidertausch und im Sprachcafé zu helfen. Dadurch habe ich nicht nur mein Deutsch verbessert, sondern mich zum ersten Mal wirklich zu Hause gefühlt.',
            marks: [
              ['Kommen wir zu meinen persönlichen Erfahrungen.', 'clue'],
              ['Dadurch habe ich nicht nur mein Deutsch verbessert, sondern mich zum ersten Mal wirklich zu Hause gefühlt.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 3)',
            gender: 'female',
            de: 'Jetzt möchte ich kurz auf die Situation in meinem Heimatland Nepal eingehen. In Kathmandu und in vielen Dörfern ist gegenseitige Hilfe ganz selbstverständlich, auch wenn sie oft nicht über formelle Vereine läuft. Bei uns gibt es lokale Nachbarschaftsgruppen im Viertel, die an freien Samstagen gemeinsam Straßen reinigen, Bäume pflanzen oder ältere Familien bei Festen und im Notfall unterstützen.',
            marks: [
              ['Jetzt möchte ich kurz auf die Situation in meinem Heimatland Nepal eingehen.', 'clue'],
              ['lokale Nachbarschaftsgruppen im Viertel, die an freien Samstagen gemeinsam Straßen reinigen', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 4)',
            gender: 'female',
            de: 'Natürlich hat ehrenamtliches Engagement sowohl Vorteile als auch Nachteile. Ein großer Vorteil ist, dass man sinnvolle Arbeit leistet, neue Freunde findet und praktische Fähigkeiten lernt. Auf der anderen Seite kostet ein Ehrenamt regelmäßig Zeit. Wenn man studiert oder Schicht arbeitet, kann es manchmal stressig werden, alle Termine einzuhalten.',
            marks: [
              ['sowohl Vorteile als auch Nachteile', 'clue'],
              ['Ein großer Vorteil ist, dass man sinnvolle Arbeit leistet', 'answer'],
              ['Auf der anderen Seite kostet ein Ehrenamt regelmäßig Zeit.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 5)',
            gender: 'female',
            de: 'Zusammenfassend bin ich überzeugt, dass sich der Einsatz auf jeden Fall lohnt – vor allem, wenn man selbst bestimmt, wie viele Stunden man geben kann. Selbst zwei Stunden im Monat verändern ein Viertel spürbar. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen zu meinem Vortrag?',
            marks: [
              ['Zusammenfassend bin ich überzeugt, dass sich der Einsatz auf jeden Fall lohnt', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak smoothly for ~35 seconds per slide using signposts ("Zuerst…", "Kommen wir zu…", "Auf der anderen Seite…", "Zusammenfassend…"). Concrete details from Nepal make Slide 3 vivid and memorable.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्ड सहजै बोल्नुहोस् र जोड्ने वाक्य ("Zuerst…", "Kommen wir zu…", "Auf der anderen Seite…", "Zusammenfassend…") प्रयोग गर्नुहोस्। नेपालको ठोस उदाहरणले स्लाइड ३ लाई प्रभावकारी बनाउँछ।',
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ~2m)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Über ein Thema sprechen (Feedback & Fragen)',
        prepMin: 0,
        speakMin: 2,
        modeLabel: { en: 'Feedback & Q&A', ne: 'प्रतिक्रिया र प्रश्नोत्तर' },
        cardType: 'cards',
        directionsDe:
          'Nach der Präsentation geben Sie eine kurze, höfliche Rückmeldung und stellen eine passende Frage. Danach beantworten Sie spontan die Rückfragen Ihrer Partnerin / Ihres Partners und der Prüfenden.',
        promptTitle: 'Rückmeldung geben und spontan auf Anschlussfragen reagieren',
        cards: [
          {
            head: '1. Rückmeldung geben',
            prompt: 'Nennen Sie konkret ein Detail, das Ihnen an der Präsentation besonders gefallen hat.',
            cue: 'Mir hat besonders gefallen, wie du … erklärt hast.',
          },
          {
            head: '2. Rückfrage & spontane Antwort',
            prompt: 'Stellen Sie eine offene Frage zum Thema und reagieren Sie auf Nachfragen flüssig.',
            cue: 'Das ist eine gute Frage! Bei mir ist es so, dass …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Tobias (Partner)',
            gender: 'male',
            de: 'Vielen Dank für deinen interessanten Vortrag, Lakshmi! Mir hat besonders dein Beispiel aus Kathmandu gefallen. Mich würde interessieren: Wie viel Zeit pro Woche investierst du aktuell in dein Ehrenamt, ohne dass dein Studium darunter leidet?',
            en: 'Thanks for your interesting talk, Lakshmi! I especially liked your Kathmandu example. I’d like to know: how much time per week do you put into volunteering right now without hurting your studies?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँको उदाहरण मलाई खुब मन पर्‍यो। मलाई जान्न मन लाग्यो: पढाइमा असर नपर्ने गरी तिमी अहिले हप्तामा कति समय स्वयंसेवामा दिन्छ्यौ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Und noch eine kurze Frage von mir: Sollten Universitäten oder Arbeitgeber ehrenamtliche Arbeit offiziell anerkennen?',
            en: 'And one quick question from me: should universities or employers officially recognize volunteer work?',
            ne: 'मेरो तर्फबाट एउटा छोटो प्रश्न: के कलेज वा रोजगारदाताले स्वयंसेवी कामलाई औपचारिक मान्यता दिनुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Tobias (Partner)',
            gender: 'male',
            de: 'Vielen Dank für deine klare Präsentation, Lakshmi! Ich fand es spannend zu hören, wie Nachbarschaftsgruppen in Nepal am Samstag zusammenarbeiten. Wie schaffst du es denn zeitlich neben dem Studium?',
            marks: [['Ich fand es spannend zu hören', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für die nette Rückmeldung, Tobias! Das ist eine sehr gute Frage. Ich achte darauf, höchstens zwei bis drei Stunden alle zwei Wochen einzuplanen, meistens am Wochenende. Vor meinen Klausuren mache ich einfach eine kurze Pause, und im Team verstehen das alle sofort.',
            marks: [
              ['Danke für die nette Rückmeldung', 'clue'],
              ['höchstens zwei bis drei Stunden alle zwei Wochen einzuplanen', 'answer'],
              ['Vor meinen Klausuren mache ich einfach eine kurze Pause', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Eine letzte Frage noch: Finden Sie, dass Hochschulen oder Firmen freiwilliges Engagement im Lebenslauf stärker belohnen sollten?',
            marks: [['freiwilliges Engagement im Lebenslauf stärker belohnen', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, unbedingt! Denn wer sich ehrenamtlich engagiert, lernt Teamarbeit, Organisation und Verantwortung – genau das braucht man später im Beruf. Eine kurze Bescheinigung motiviert außerdem noch mehr junge Leute mitzumachen.',
            marks: [
              ['Denn wer sich ehrenamtlich engagiert, lernt Teamarbeit, Organisation und Verantwortung', 'answer'],
              ['Eine kurze Bescheinigung motiviert außerdem noch mehr junge Leute mitzumachen.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never give one-word answers ("Ja, genau"). Thank the speaker specifically, buy 2 natural seconds with "Das ist eine sehr gute Frage", and answer in 2–3 clear sentences with a reason ("denn / weil").',
          ne: 'कहिल्यै एक शब्दमा उत्तर नदिनुहोस् ("Ja, genau")। सुरुमा धन्यवाद दिनुहोस्, "Das ist eine sehr gute Frage" भन्दै स्वाभाविक समय लिनुहोस् र कारणसहित २–३ स्पष्ट वाक्यमा उत्तर दिनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_01
