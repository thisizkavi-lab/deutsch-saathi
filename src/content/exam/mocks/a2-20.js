// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 20)
// Theme: Musik, Kino & Veranstaltungen (Konzertkasse, Stadttheater-Durchsage, Freiluftkino im Park, Straßenfest-Interview, Kulturzentrum-Programmtext, Kino-Informationstafel, E-Mail über Tickettausch, Kultur- & Workshop-Anzeigen)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_20 = {
  id: 'a2-20',
  level: 'a2',
  title: 'Übungssatz 20 · Musik, Kino & Veranstaltungen',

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
          prompt: 'Bis wann ist die Konzertkasse im Kulturhaus Mitte heute geöffnet?',
          options: [
            { key: 'a', label: 'a', text: 'Bis 17 Uhr.' },
            { key: 'b', label: 'b', text: 'Bis 19 Uhr.' },
            { key: 'c', label: 'c', text: 'Bis 21 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Ansage Konzertkasse Kulturhaus Mitte',
                gender: 'female',
                de: 'Herzlich willkommen beim telefonischen Ticketservice vom Kulturhaus Mitte in Bremen. Für unser großes Akustikkonzert am kommenden Samstag gibt es noch einige freie Plätze.',
                marks: [
                  ['Akustikkonzert am kommenden Samstag', 'clue'],
                ],
              },
              {
                speaker: 'Ansage Konzertkasse Kulturhaus Mitte',
                gender: 'female',
                de: 'Eine normale Karte im Parkett kostet 24 Euro, und die besonderen Plätze ganz vorn in der ersten Reihe kosten 38 Euro. Für Schülerinnen, Schüler und Studierende mit gültigem Ausweis gibt es an der Abendkasse einen tollen Rabatt: Sie bezahlen am Samstag nur 14 Euro!',
                marks: [
                  ['normale Karte im Parkett kostet 24 Euro', 'trap'],
                  ['Plätze ganz vorn in der ersten Reihe kosten 38 Euro', 'trap'],
                  ['Für Schülerinnen, Schüler und Studierende mit gültigem Ausweis gibt es an der Abendkasse einen tollen Rabatt: Sie bezahlen am Samstag nur 14 Euro!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wie viel kostet eine Konzertkarte am Samstag für Studierende?',
                options: [
                  { key: 'a', label: 'a', text: '24 Euro.' },
                  { key: 'b', label: 'b', text: '38 Euro.' },
                  { key: 'c', label: 'c', text: '14 Euro.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Dreifach-Preis-Falle (Normalpreis vs. Studentenrabatt)',
                  en: 'Three-price student-discount trap',
                  ne: 'तीनवटा टिकट मूल्यबीचको विद्यार्थी छुट जाल',
                },
                evidence: 'Für Schülerinnen, Schüler und Studierende mit gültigem Ausweis gibt es an der Abendkasse einen tollen Rabatt: Sie bezahlen am Samstag nur 14 Euro!',
                explain: {
                  en: '24 euros is the standard ticket and 38 euros is for the front row. With a valid student ID, students pay only 14 euros at the evening box office (c).',
                  ne: '२४ युरो सामान्य टिकट हो र ३८ युरो पहिलो लाइनको सिट हो। विद्यार्थी कार्ड देखाउँदा शनिबार १४ युरो मात्र पर्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Durchsage im Stadttheater',
                gender: 'male',
                de: 'Liebe Gäste im Stadttheater am Goetheplatz, bitte achten Sie kurz auf eine wichtige Durchsage zu unserer heutigen Abendvorstellung.',
                marks: [
                  ['heutigen Abendvorstellung', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Stadttheater',
                gender: 'male',
                de: 'Auf Ihren Eintrittskarten steht zwar 19 Uhr 30 in Saal 1, aber wegen einer kurzen Lichtprobe beginnt das Theaterstück heute fünfzehn Minuten später, also erst um 19 Uhr 45 im Kleinen Saal im zweiten Stock. Das Jazzkonzert im Nebenhaus startet wie geplant um 20 Uhr 15. Vielen Dank für Ihre Geduld!',
                marks: [
                  ['Auf Ihren Eintrittskarten steht zwar 19 Uhr 30', 'trap'],
                  ['beginnt das Theaterstück heute fünfzehn Minuten später, also erst um 19 Uhr 45', 'answer'],
                  ['Das Jazzkonzert im Nebenhaus startet wie geplant um 20 Uhr 15.', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wann beginnt das Theaterstück heute Abend?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 19 Uhr 45.' },
                  { key: 'b', label: 'b', text: 'Um 19 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Um 20 Uhr 15.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Uhrzeit-Verschiebungs-Falle (19:30 vs. 19:45 vs. 20:15)',
                  en: 'Delayed-start & other-show time trap',
                  ne: 'समय १५ मिनेट सरेको र अर्को कार्यक्रमको समय झुक्किने जाल',
                },
                evidence: 'beginnt das Theaterstück heute fünfzehn Minuten später, also erst um 19 Uhr 45 im Kleinen Saal im zweiten Stock.',
                explain: {
                  en: '19:30 was the printed time and 20:15 is the jazz concert next door. Because of a lighting check, the play starts 15 minutes later at 19:45 (a).',
                  ne: '१९:३० टिकटमा छापिएको पुरानो समय हो र २०:१५ छेउको ज्याज कन्सर्टको समय हो। बत्ती जाँचका कारण नाटक १५ मिनेट ढिलो १९:४५ बजे सुरु हुन्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Und hier noch ein super Freizeittipp von Radio Weserwelle für heute Abend: Ab 21 Uhr 15 läuft im Bürgerpark wieder das beliebte Sommer-Freiluftkino unter den Sternen!',
                marks: [
                  ['Sommer-Freiluftkino', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Einen eigenen Klappstuhl brauchen Sie nicht mitzuschleppen, denn auf der Wiese stehen schon zweihundert bequeme Holzstühle bereit. Bitte lassen Sie auch große Regenschirme zu Hause, weil sie den Gästen hinter Ihnen die Sicht versperren. Nehmen Sie aber unbedingt eine warme Decke mit – nach 21 Uhr wird es im Park richtig frisch!',
                marks: [
                  ['Einen eigenen Klappstuhl brauchen Sie nicht mitzuschleppen', 'trap'],
                  ['lassen Sie auch große Regenschirme zu Hause', 'trap'],
                  ['Nehmen Sie aber unbedingt eine warme Decke mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Was sollen die Besucher heute Abend ins Freiluftkino mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen eigenen Klappstuhl.' },
                  { key: 'b', label: 'b', text: 'Eine warme Decke.' },
                  { key: 'c', label: 'c', text: 'Einen großen Regenschirm.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausschluss-Falle („nicht brauchen“, „zu Hause lassen“)',
                  en: 'Double-exclusion packing trap',
                  ne: '"ल्याउनु पर्दैन" र "घरमै छोड्नुहोस्" भन्ने जाल',
                },
                evidence: 'Nehmen Sie aber unbedingt eine warme Decke mit – nach 21 Uhr wird es im Park richtig frisch!',
                explain: {
                  en: 'Wooden chairs are already provided and large umbrellas block the view behind you. Visitors should definitely bring a warm blanket ("eine warme Decke", b).',
                  ne: 'बस्ने काठका कुर्सी पहिल्यै छन् र ठूलो छाता ल्याउन मिल्दैन। राति चिसो हुने भएकाले न्यानो ब्ल्याङ्केट ("eine warme Decke") अनिवार्य ल्याउन भनिएको छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Nachricht von Lena',
                gender: 'female',
                de: 'Hey Lakshmi, hier ist Lena! Ich bin schon am Weserufer bei der Konzertbühne, aber hier sind heute wahnsinnig viele Leute unterwegs.',
                marks: [
                  ['am Weserufer bei der Konzertbühne', 'clue'],
                ],
              },
              {
                speaker: 'Nachricht von Lena',
                gender: 'female',
                de: 'Wir wollten uns ja eigentlich direkt am Haupteingang treffen, aber dort steht gerade eine riesige Schlange und man findet niemanden. Der kleine Kiosk am Parkeingang hat heute leider geschlossen. Ich stehe jetzt ganz entspannt vor dem roten Eiswagen neben der Brücke – komm einfach direkt hierher!',
                marks: [
                  ['eigentlich direkt am Haupteingang treffen, aber dort steht gerade eine riesige Schlange', 'trap'],
                  ['Der kleine Kiosk am Parkeingang hat heute leider geschlossen.', 'trap'],
                  ['Ich stehe jetzt ganz entspannt vor dem roten Eiswagen neben der Brücke', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo wartet Lena vor dem Konzert auf Lakshmi?',
                options: [
                  { key: 'a', label: 'a', text: 'Direkt am Haupteingang.' },
                  { key: 'b', label: 'b', text: 'Am kleinen Kiosk am Parkeingang.' },
                  { key: 'c', label: 'c', text: 'Vor dem roten Eiswagen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Treffpunkt-Änderungs-Falle („eigentlich“ vs. „jetzt“)',
                  en: 'Changed meeting-spot trap',
                  ne: 'भेट्ने ठाउँ बदलिएको जाल ("पहिले" बनाम "अहिले")',
                },
                evidence: 'Ich stehe jetzt ganz entspannt vor dem roten Eiswagen neben der Brücke – komm einfach direkt hierher!',
                explain: {
                  en: 'The main entrance has a huge line and the park kiosk is closed. Lena changed the meeting spot and is waiting in front of the red ice cream truck ("vor dem roten Eiswagen", c).',
                  ne: 'मुख्य गेटमा लामो लाइन छ र पार्कको पसल बन्द छ। लेनाले भेट्ने ठाउँ बदलेर पुल छेउको रातो आइसक्रिम गाडीअगाडि पर्खिरहेकी छिन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Liebe Hörerinnen und Hörer, noch eine wichtige Verkehrsinformation für alle Besucher unseres Straßenmusikfestes heute Abend in der Innenstadt.',
                marks: [
                  ['Straßenmusikfestes heute Abend', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Wegen der großen Bühne auf der Hauptstraße fährt die Straßenbahnlinie 4 heute nach 19 Uhr leider nicht mehr durchs Zentrum. Auch das Parkhaus am Markt ist bereits komplett besetzt. Für die Heimfahrt nach den Konzerten nutzen Sie bitte unsere Sonderbuslinie 90 – die Busse fahren alle zehn Minuten ab der Westbrücke.',
                marks: [
                  ['fährt die Straßenbahnlinie 4 heute nach 19 Uhr leider nicht mehr', 'trap'],
                  ['das Parkhaus am Markt ist bereits komplett besetzt', 'trap'],
                  ['Für die Heimfahrt nach den Konzerten nutzen Sie bitte unsere Sonderbuslinie 90', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wie kommen die Besucher heute Abend am besten vom Straßenfest nach Hause?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit der Sonderbuslinie 90.' },
                  { key: 'b', label: 'b', text: 'Mit der Straßenbahnlinie 4.' },
                  { key: 'c', label: 'c', text: 'Mit dem Auto aus dem Parkhaus am Markt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verkehrs-Ausschluss-Falle (Ausfall & voll vs. Sonderbus)',
                  en: 'Cancelled-tram & full-garage trap',
                  ne: 'ट्राम बन्द र पार्किङ भरिएको जानकारीबीचको सही बस जाल',
                },
                evidence: 'Für die Heimfahrt nach den Konzerten nutzen Sie bitte unsere Sonderbuslinie 90 – die Busse fahren alle zehn Minuten ab der Westbrücke.',
                explain: {
                  en: 'Tram line 4 stops running through the center after 19:00 and the market parking garage is full. Visitors should take special bus line 90 every ten minutes (a).',
                  ne: 'ट्राम लाइन ४ बेलुका १९ बजेपछि चल्दैन र बजारको पार्किङ पूरै भरिसक्यो। घर फर्कन हरेक १० मिनेटमा चल्ने विशेष बस लाइन ९० लिन भनिएको छ (a)।',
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
          'Sie hören ein Gespräch zwischen Lena und Lakshmi. Sie hören den Text einmal. Welche Veranstaltung besuchen die Freunde am Wochenende? Wählen Sie für die Aufgaben 6 bis 10 die passende Veranstaltung: a bis g. Eine Veranstaltung passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lena',
          options: [
            { key: 'a', label: 'a', text: 'Ein Klassikkonzert im Stadttheater hören' },
            { key: 'b', label: 'b', text: 'Einen Film im Freiluftkino im Bürgerpark schauen' },
            { key: 'c', label: 'c', text: 'Beim Straßenfest an der Weser tanzen' },
            { key: 'd', label: 'd', text: 'Einen Trommel-Workshop im Kulturhaus besuchen' },
            { key: 'e', label: 'e', text: 'Einen Flohmarkt für alte Schallplatten besuchen' },
            { key: 'f', label: 'f', text: 'Auf der kleinen Bühne im Park Gitarre spielen' },
            { key: 'g', label: 'g', text: 'Eine Fotoausstellung über Rockbands anschauen' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Hi Lakshmi! Hast du schon Pläne für dieses Wochenende? In der Stadt ist ja so viel Kultur los! Ich gehe morgen Abend mit meiner Schwester zum Straßenfest an der Weser und will dort richtig lange tanzen.',
                marks: [
                  ['zum Straßenfest an der Weser und will dort richtig lange tanzen.', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das klingt super, Lena! Bei mir ist am Wochenende auch schon alles geplant.',
                marks: [
                  ['am Wochenende auch schon alles geplant.', 'clue'],
                ],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Lass mich raten: Du hörst doch so gern Geige und Klavier – gehst du ins Klassikkonzert im Stadttheater?',
                marks: [
                  ['ins Klassikkonzert im Stadttheater?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Im Stadttheater war ich schon letzten Monat! Diesmal möchte ich etwas draußen erleben: Ich habe zwei Karten gekauft und schaue am Samstagabend eine französische Komödie im Freiluftkino im Bürgerpark.',
                marks: [
                  ['schon letzten Monat', 'trap'],
                  ['schaue am Samstagabend eine französische Komödie im Freiluftkino im Bürgerpark.', 'answer'],
                ],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Oh, wie gemütlich! Und weißt du, was Klara aus unserem Deutschkurs am Wochenende macht? Geht sie wieder auf den Flohmarkt für alte Schallplatten?',
                marks: [
                  ['Klara', 'clue'],
                  ['Flohmarkt für alte Schallplatten?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, da war sie schon vor zwei Wochen! Dieses Wochenende ist Klara total aufgeregt, weil sie zum ersten Mal selbst auftritt: Sie spielt am Samstag um 16 Uhr auf der kleinen Bühne im Park Gitarre.',
                marks: [
                  ['schon vor zwei Wochen', 'trap'],
                  ['Sie spielt am Samstag um 16 Uhr auf der kleinen Bühne im Park Gitarre.', 'answer'],
                ],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Wie mutig, da muss ich unbedingt zuschauen! Und was ist mit Yusuf? Er wollte sich doch die neue Fotoausstellung über Rockbands anschauen.',
                marks: [
                  ['Yusuf', 'clue'],
                  ['Fotoausstellung über Rockbands anschauen.', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Die Ausstellung hat Yusuf schon gestern nach der Arbeit besucht. Am Samstagnachmittag probiert er etwas ganz Neues aus und besucht einen Trommel-Workshop im Kulturhaus Mitte.',
                marks: [
                  ['schon gestern nach der Arbeit besucht', 'trap'],
                  ['besucht einen Trommel-Workshop im Kulturhaus Mitte.', 'answer'],
                ],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Cool! Und kommt Nora mit dir ins Freiluftkino? Sie lacht doch immer so gern bei Komödien.',
                marks: [
                  ['Nora', 'clue'],
                  ['mit dir ins Freiluftkino?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nora hat leider einen kleinen Schnupfen und will abends nicht draußen in der Kälte sitzen. Deshalb geht sie lieber ins warme Stadttheater und hört sich das Klassikkonzert an. Und mein Nachbar David liebt ja alte Musik – er geht am Sonntagvormittag auf den Flohmarkt für alte Schallplatten.',
                marks: [
                  ['geht sie lieber ins warme Stadttheater und hört sich das Klassikkonzert an.', 'answer'],
                  ['David', 'clue'],
                  ['geht am Sonntagvormittag auf den Flohmarkt für alte Schallplatten.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Klassikkonzert im Stadttheater hören' },
                  { key: 'b', label: 'b', text: 'Einen Film im Freiluftkino im Bürgerpark schauen' },
                  { key: 'c', label: 'c', text: 'Beim Straßenfest an der Weser tanzen' },
                  { key: 'd', label: 'd', text: 'Einen Trommel-Workshop im Kulturhaus besuchen' },
                  { key: 'e', label: 'e', text: 'Einen Flohmarkt für alte Schallplatten besuchen' },
                  { key: 'f', label: 'f', text: 'Auf der kleinen Bühne im Park Gitarre spielen' },
                  { key: 'g', label: 'g', text: 'Eine Fotoausstellung über Rockbands anschauen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Letzter-Monat-vs.-Dieses-Wochenende-Falle',
                  en: 'Last-month vs. this-weekend trap',
                  ne: 'अघिल्लो महिना र यो शनिबार-आइतबार फरक हुने जाल',
                },
                evidence: 'Ich habe zwei Karten gekauft und schaue am Samstagabend eine französische Komödie im Freiluftkino im Bürgerpark.',
                explain: {
                  en: 'Lena guesses the classical concert (a), but Lakshmi already went there last month. This weekend she is watching a French comedy at the open-air cinema in Bürgerpark (b).',
                  ne: 'लेनाले शास्त्रीय कन्सर्ट (a) अनुमान गर्छिन्, तर लक्ष्मी अघिल्लो महिना नै त्यहाँ गइसकेकी थिइन्। यसपालि उनी पार्कको खुला सिनेमामा फिल्म हेर्दै छिन् (b)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Klara',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Klassikkonzert im Stadttheater hören' },
                  { key: 'b', label: 'b', text: 'Einen Film im Freiluftkino im Bürgerpark schauen' },
                  { key: 'c', label: 'c', text: 'Beim Straßenfest an der Weser tanzen' },
                  { key: 'd', label: 'd', text: 'Einen Trommel-Workshop im Kulturhaus besuchen' },
                  { key: 'e', label: 'e', text: 'Einen Flohmarkt für alte Schallplatten besuchen' },
                  { key: 'f', label: 'f', text: 'Auf der kleinen Bühne im Park Gitarre spielen' },
                  { key: 'g', label: 'g', text: 'Eine Fotoausstellung über Rockbands anschauen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Vor-zwei-Wochen-vs.-Samstag-Falle',
                  en: 'Two-weeks-ago vs. Saturday swap',
                  ne: 'दुई हप्ताअघिको र यो शनिबारको कार्यक्रम झुक्किने जाल',
                },
                evidence: 'Sie spielt am Samstag um 16 Uhr auf der kleinen Bühne im Park Gitarre.',
                explain: {
                  en: 'Klara visited the vinyl flea market (e) two weeks ago. This Saturday she is performing live and playing guitar on the small park stage (f).',
                  ne: 'क्लारा दुई हप्ताअगाडि नै रेकर्ड बजार (e) गइसकेकी थिइन्। यो शनिबार उनी पार्कको सानो मञ्चमा गिटार बजाउँदै छिन् (f)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Yusuf',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Klassikkonzert im Stadttheater hören' },
                  { key: 'b', label: 'b', text: 'Einen Film im Freiluftkino im Bürgerpark schauen' },
                  { key: 'c', label: 'c', text: 'Beim Straßenfest an der Weser tanzen' },
                  { key: 'd', label: 'd', text: 'Einen Trommel-Workshop im Kulturhaus besuchen' },
                  { key: 'e', label: 'e', text: 'Einen Flohmarkt für alte Schallplatten besuchen' },
                  { key: 'f', label: 'f', text: 'Auf der kleinen Bühne im Park Gitarre spielen' },
                  { key: 'g', label: 'g', text: 'Eine Fotoausstellung über Rockbands anschauen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Gestern-erledigt-Falle (Fotoausstellung schon gesehen)',
                  en: 'Already-visited-yesterday trap',
                  ne: 'हिजै हेरिसकेको प्रदर्शनीको जाल',
                },
                evidence: 'Am Samstagnachmittag probiert er etwas ganz Neues aus und besucht einen Trommel-Workshop im Kulturhaus Mitte.',
                explain: {
                  en: 'Yusuf already saw the rock-band photo exhibition yesterday (g). On Saturday afternoon he is joining a drum workshop at Kulturhaus Mitte (d).',
                  ne: 'युसुफले रकब्यान्डको फोटो प्रदर्शनी (g) हिजै हेरिसके। शनिबार दिउँसो उनी कुल्टुरहाउसमा ड्रम वर्कसपमा सहभागी हुँदै छन् (d)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Nora',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Klassikkonzert im Stadttheater hören' },
                  { key: 'b', label: 'b', text: 'Einen Film im Freiluftkino im Bürgerpark schauen' },
                  { key: 'c', label: 'c', text: 'Beim Straßenfest an der Weser tanzen' },
                  { key: 'd', label: 'd', text: 'Einen Trommel-Workshop im Kulturhaus besuchen' },
                  { key: 'e', label: 'e', text: 'Einen Flohmarkt für alte Schallplatten besuchen' },
                  { key: 'f', label: 'f', text: 'Auf der kleinen Bühne im Park Gitarre spielen' },
                  { key: 'g', label: 'g', text: 'Eine Fotoausstellung über Rockbands anschauen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wetter- & Erkältungs-Umschwenk (Drinnen statt Draußen)',
                  en: 'Indoor swap due to a cold',
                  ne: 'रुघा लागेर बाहिरको सट्टा भित्रको कार्यक्रम रोज्ने जाल',
                },
                evidence: 'Deshalb geht sie lieber ins warme Stadttheater und hört sich das Klassikkonzert an.',
                explain: {
                  en: 'Because Nora has a slight cold, she does not want to sit outside at the open-air cinema. Instead, she is going inside the warm Stadttheater for the classical concert (a).',
                  ne: 'नोरालाई हल्का रुघा लागेकाले उनी बाहिर चिसोमा खुला सिनेमा हेर्न जान्नन्। बरु न्यानो स्ट्याडथिएटरभित्र शास्त्रीय कन्सर्ट सुन्न जाँदै छिन् (a)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'David',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Klassikkonzert im Stadttheater hören' },
                  { key: 'b', label: 'b', text: 'Einen Film im Freiluftkino im Bürgerpark schauen' },
                  { key: 'c', label: 'c', text: 'Beim Straßenfest an der Weser tanzen' },
                  { key: 'd', label: 'd', text: 'Einen Trommel-Workshop im Kulturhaus besuchen' },
                  { key: 'e', label: 'e', text: 'Einen Flohmarkt für alte Schallplatten besuchen' },
                  { key: 'f', label: 'f', text: 'Auf der kleinen Bühne im Park Gitarre spielen' },
                  { key: 'g', label: 'g', text: 'Eine Fotoausstellung über Rockbands anschauen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence activity match',
                  ne: 'अन्तिम वाक्यमा आउने कार्यक्रमको जानकारी',
                },
                evidence: 'Und mein Nachbar David liebt ja alte Musik – er geht am Sonntagvormittag auf den Flohmarkt für alte Schallplatten.',
                explain: {
                  en: 'In the final sentence, Lakshmi mentions that her neighbor David loves old music and is heading to the vintage vinyl flea market on Sunday morning (e).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले आफ्नो छिमेकी डेभिड पुरानो सङ्गीत मन पराउने भएकाले आइतबार बिहान पुरानो रेकर्डको बजार जाँदै छन् भन्छिन् (e)।',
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
                speaker: 'Mitarbeiterin (Konzertkasse)',
                gender: 'female',
                de: 'Guten Tag an der Konzertkasse! Für welche Veranstaltung möchten Sie Karten kaufen?',
                marks: [
                  ['Konzertkasse', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kramer',
                gender: 'male',
                de: 'Hallo! Ich suche noch eine Eintrittskarte für das Jazzkonzert am Freitagabend. Gibt es noch etwas ganz vorn in der ersten Reihe?',
                marks: [
                  ['ganz vorn in der ersten Reihe?', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiterin (Konzertkasse)',
                gender: 'female',
                de: 'Die erste Reihe ist leider schon seit Montag komplett ausverkauft. Ich hätte aber noch sehr günstige Plätze oben auf dem Balkon für 15 Euro.',
                marks: [
                  ['Die erste Reihe ist leider schon seit Montag komplett ausverkauft.', 'trap'],
                  ['oben auf dem Balkon für 15 Euro.', 'trap'],
                ],
              },
              {
                speaker: 'Herr Kramer',
                gender: 'male',
                de: 'Hm, auf den Balkon muss man so viele Treppen steigen, das schafft mein Knie im Moment nicht gut. Haben Sie noch etwas unten im Saal?',
                marks: [
                  ['auf den Balkon muss man so viele Treppen steigen', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiterin (Konzertkasse)',
                gender: 'female',
                de: 'Ja, genau in der Mitte im Parkett, Reihe acht, habe ich noch einen tollen Platz am Gang für 22 Euro.',
                marks: [
                  ['in der Mitte im Parkett, Reihe acht', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kramer',
                gender: 'male',
                de: 'Wunderbar, da muss ich keine Treppen steigen und sehe gut! Ich nehme den Platz in der Mitte im Parkett.',
                marks: [
                  ['Ich nehme den Platz in der Mitte im Parkett.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welchen Platz kauft Herr Kramer für das Jazzkonzert?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Platz in der ersten Reihe.' },
                  { key: 'b', label: 'b', text: 'Einen Platz in der Mitte im Parkett.' },
                  { key: 'c', label: 'c', text: 'Einen Platz oben auf dem Balkon.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Platzwahl-Ausschluss (Ausverkauft & Treppen)',
                  en: 'Sold-out & stairs seat-elimination trap',
                  ne: 'सिट सकिएको र भर्‍याङ समस्याले अर्को सिट रोज्ने जाल',
                },
                evidence: 'Ich nehme den Platz in der Mitte im Parkett.',
                explain: {
                  en: 'The front row is sold out and the balcony has too many stairs for his knee. He chooses the aisle seat in the middle of the main floor ("Mitte im Parkett", b).',
                  ne: 'पहिलो लाइनको टिकट सकिसक्यो र बाल्कोनीमा धेरै भर्‍याङ चढ्नुपर्ने भएकाले घुँडाले मान्दैन। त्यसैले उनले तल बीच भागको सिट ("Mitte im Parkett") रोजे (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Samira',
                gender: 'female',
                de: 'Schau mal auf den Monitor, Oliver! Welchen Film wollen wir heute Abend im Lichtspielhaus anschauen? Um 21 Uhr 30 läuft der neue Actionfilm.',
                marks: [
                  ['Um 21 Uhr 30 läuft der neue Actionfilm.', 'trap'],
                ],
              },
              {
                speaker: 'Oliver',
                gender: 'male',
                de: 'Oh, halb zehn ist mir heute wirklich zu spät – ich muss morgen schon um sechs Uhr aufstehen! Was läuft denn früher?',
                marks: [
                  ['halb zehn ist mir heute wirklich zu spät', 'trap'],
                ],
              },
              {
                speaker: 'Samira',
                gender: 'female',
                de: 'Um 19 Uhr läuft ein Dokumentarfilm über Bergsteiger im Himalaja. Aber schau mal daneben – da steht ein rotes Schild: leider schon ausverkauft!',
                marks: [
                  ['Dokumentarfilm über Bergsteiger im Himalaja', 'trap'],
                  ['leider schon ausverkauft!', 'trap'],
                ],
              },
              {
                speaker: 'Oliver',
                gender: 'male',
                de: 'Schade! Und was läuft um 19 Uhr 15 in Saal 2?',
                marks: [],
              },
              {
                speaker: 'Samira',
                gender: 'female',
                de: 'Eine spanische Komödie mit deutschen Untertiteln, und da sind noch richtig viele Plätze frei!',
                marks: [
                  ['Eine spanische Komödie mit deutschen Untertiteln', 'clue'],
                ],
              },
              {
                speaker: 'Oliver',
                gender: 'male',
                de: 'Perfekt, dann lachen wir heute ein bisschen und sind vor halb zehn wieder zu Hause. Komm, wir nehmen zwei Karten für die spanische Komödie!',
                marks: [
                  ['wir nehmen zwei Karten für die spanische Komödie!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welchen Film sehen sich Samira und Oliver an?',
                options: [
                  { key: 'a', label: 'a', text: 'Den Actionfilm.' },
                  { key: 'b', label: 'b', text: 'Den Dokumentarfilm über Berge.' },
                  { key: 'c', label: 'c', text: 'Die spanische Komödie.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Drei-Filme-Auswahl (Zu spät & ausverkauft)',
                  en: 'Three-movie elimination trap',
                  ne: 'तीनवटा फिल्ममध्ये ढिलो र टिकट सकिएर अर्को रोज्ने जाल',
                },
                evidence: 'Komm, wir nehmen zwei Karten für die spanische Komödie!',
                explain: {
                  en: 'The 21:30 action film is too late for Oliver and the mountain documentary is sold out. Both decide on the Spanish comedy at 19:15 (c).',
                  ne: '२१:३० को एक्सन फिल्म ओलिभरलाई धेरै ढिलो हुन्छ र हिमालको डकुमेन्ट्रीको टिकट सकिसक्यो। त्यसैले दुवै जना स्पेनिस कमेडी फिल्म हेर्ने निधो गर्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag! Ich möchte in meiner Freizeit gern ein einfaches Musikinstrument lernen, aber ich habe bisher noch nie eines gespielt.',
                marks: [
                  ['einfaches Musikinstrument lernen', 'clue'],
                ],
              },
              {
                speaker: 'Verkäufer (Musikladen)',
                gender: 'male',
                de: 'Sehr schön! Viele Einsteiger beginnen mit einem kleinen Keyboard – da hört man sofort saubere Töne.',
                marks: [
                  ['mit einem kleinen Keyboard', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das stimmt, aber mein Zimmer in der Wohngemeinschaft ist winzig, da passt leider kein Keyboard hinein. Und eine Geige finde ich wunderschön, aber ist die ohne Lehrer nicht viel zu schwer?',
                marks: [
                  ['passt leider kein Keyboard hinein', 'trap'],
                  ['eine Geige finde ich wunderschön, aber ist die ohne Lehrer nicht viel zu schwer?', 'trap'],
                ],
              },
              {
                speaker: 'Verkäufer (Musikladen)',
                gender: 'male',
                de: 'Ja, für die Geige braucht man wirklich viel Geduld und Unterricht. Schauen Sie mal hier drüben: Diese kleine Ukulele hat nur vier weiche Saiten, passt in jeden Rucksack und kostet zusammen mit einem Liederbuch nur 55 Euro.',
                marks: [
                  ['Diese kleine Ukulele hat nur vier weiche Saiten', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, die klingt ja fröhlich und ist total leicht! Super, dann kaufe ich diese Ukulele mit dem Liederbuch!',
                marks: [
                  ['dann kaufe ich diese Ukulele mit dem Liederbuch!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Instrument kauft Lakshmi im Musikgeschäft?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Ukulele.' },
                  { key: 'b', label: 'b', text: 'Ein Keyboard.' },
                  { key: 'c', label: 'c', text: 'Eine Geige.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Instrumenten-Abwägung (Platz & Schwierigkeit)',
                  en: 'Three-instrument suitability trap',
                  ne: 'ठाउँ र सिक्ने सहजताअनुसार बाजा छान्ने जाल',
                },
                evidence: 'Super, dann kaufe ich diese Ukulele mit dem Liederbuch!',
                explain: {
                  en: 'A keyboard will not fit in her tiny room and a violin is too hard without lessons. She buys the compact ukulele with a songbook (a).',
                  ne: 'किबोर्ड सानो कोठामा अटाउँदैन र भाइलिन शिक्षकबिना सिक्न धेरै गाह्रो हुन्छ। त्यसैले लक्ष्मीले गीतको किताबसहित युकुलेले किनिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Hakan',
                gender: 'male',
                de: 'Hallo Frau Lindner! Ich habe gehört, dass Sie den internationalen Chor im Kulturhaus Mitte leiten. Ich würde total gern mitsingen! Proben Sie immer am Montagabend?',
                marks: [
                  ['Proben Sie immer am Montagabend?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Hallo, neue Stimmen sind bei uns immer herzlich willkommen! Aber am Montagabend gehört der große Saal leider der Theatergruppe.',
                marks: [
                  ['am Montagabend gehört der große Saal leider der Theatergruppe.', 'trap'],
                ],
              },
              {
                speaker: 'Hakan',
                gender: 'male',
                de: 'Ach so! Und wie ist es am Mittwoch? Da habe ich nach der Arbeit meistens Zeit.',
                marks: [
                  ['Und wie ist es am Mittwoch?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Am Mittwoch übt dort die Volkstanzgruppe. Unser Chor trifft sich jede Woche am Donnerstag um 18 Uhr 30 im großen Musiksaal. Kommen Sie doch übermorgen einfach zum Schnuppern vorbei!',
                marks: [
                  ['Am Mittwoch übt dort die Volkstanzgruppe.', 'trap'],
                  ['Unser Chor trifft sich jede Woche am Donnerstag um 18 Uhr 30 im großen Musiksaal.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'An welchem Tag probt der Chor im Kulturhaus?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Montag.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstag.' },
                  { key: 'c', label: 'c', text: 'Am Mittwoch.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wochentag-Korrektur-Falle (Theater & Tanz vs. Chor)',
                  en: 'Wrong-weekday correction trap',
                  ne: 'गलत बार सच्याइने जाल (नाटक र नृत्य बनाम समूह गायन)',
                },
                evidence: 'Unser Chor trifft sich jede Woche am Donnerstag um 18 Uhr 30 im großen Musiksaal.',
                explain: {
                  en: 'Monday is for the theater group and Wednesday is for the folk dance group. The choir rehearses every Thursday at 18:30 (b).',
                  ne: 'सोमबार नाटक समूह र बुधबार लोकनृत्य समूहको अभ्यास हुन्छ। गायन समूह (Chor) हरेक बिहीबार १८:३० बजे भेला हुन्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Tessa',
                gender: 'female',
                de: 'Moritz, wir haben noch zwanzig Minuten, bis der Film im Park losgeht. Ich habe total Hunger! Holen wir uns am Imbissstand eine große Tüte süßes Popcorn?',
                marks: [
                  ['eine große Tüte süßes Popcorn?', 'trap'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Gern, aber schau mal auf das Schild am Stand: Die Popcorn-Maschine ist heute leider kaputt! Wie wäre es stattdessen mit einer warmen Bratwurst im Brötchen?',
                marks: [
                  ['Die Popcorn-Maschine ist heute leider kaputt!', 'trap'],
                  ['mit einer warmen Bratwurst im Brötchen?', 'trap'],
                ],
              },
              {
                speaker: 'Tessa',
                gender: 'female',
                de: 'Du weißt doch, dass ich kein Fleisch esse! Aber daneben duftet es richtig lecker nach frischem Gebäck.',
                marks: [
                  ['dass ich kein Fleisch esse!', 'trap'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Stimmt, da gibt es ofenwarme Käsebrezeln! Sollen wir zwei Käsebrezeln und zwei Apfelschorlen nehmen?',
                marks: [
                  ['zwei Käsebrezeln und zwei Apfelschorlen', 'clue'],
                ],
              },
              {
                speaker: 'Tessa',
                gender: 'female',
                de: 'Ja, super Idee! Zwei warme Käsebrezeln sind perfekt für das Freiluftkino – ich stelle mich schon mal an.',
                marks: [
                  ['Zwei warme Käsebrezeln sind perfekt für das Freiluftkino', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was essen Tessa und Moritz vor dem Film im Park?',
                options: [
                  { key: 'a', label: 'a', text: 'Süßes Popcorn.' },
                  { key: 'b', label: 'b', text: 'Eine warme Bratwurst.' },
                  { key: 'c', label: 'c', text: 'Zwei Käsebrezeln.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Snack-Ausschluss (Maschine kaputt & kein Fleisch)',
                  en: 'Broken-machine & vegetarian-choice trap',
                  ne: 'मेसिन बिग्रिएको र शाकाहारी रोजाइको जाल',
                },
                evidence: 'Zwei warme Käsebrezeln sind perfekt für das Freiluftkino – ich stelle mich schon mal an.',
                explain: {
                  en: 'The popcorn machine is broken and Tessa does not eat meat (no bratwurst). They settle on two warm cheese pretzels ("zwei warme Käsebrezeln", c).',
                  ne: 'पपकर्न मेसिन बिग्रिएको छ र टेसा मासु खाँदिनन् (ब्राटभर्स्ट हुँदैन)। त्यसैले दुवैले तातो चिज प्रेट्जेल ("Käsebrezeln") रोज्छन् (c)।',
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
          'Sie hören ein Radiointerview mit Frau Kähler, der Organisatorin des Straßenmusikfestes „Klang am Fluss“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Frau Kähler organisiert das Straßenmusikfest in diesem Jahr schon zum fünften Mal.',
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
                speaker: 'Moderator',
                gender: 'male',
                de: 'Willkommen bei Radio Weserwelle! Heute zu Gast im Studio ist Frau Kähler – Sie organisieren unser beliebtes Straßenmusikfest „Klang am Fluss“ dieses Jahr schon zum fünften Mal. Viele Hörer fragen sich: Findet das Fest wie früher nur am Samstag statt?',
                marks: [
                  ['schon zum fünften Mal', 'clue'],
                  ['nur am Samstag statt?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kähler',
                gender: 'female',
                de: 'Guten Tag! Ja, in den ersten zwei Jahren haben wir nur am Samstag gefeiert, aber inzwischen ist das Fest so gewachsen, dass es das ganze Wochenende dauert – also am Samstag und am Sonntag von elf bis 22 Uhr.',
                marks: [
                  ['in den ersten zwei Jahren haben wir nur am Samstag gefeiert, aber', 'trap'],
                  ['dass es das ganze Wochenende dauert – also am Samstag und am Sonntag', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zwei volle Tage Live-Musik direkt am Fluss! Müssen sich die Besucher vorher Eintrittskarten für die fünf Straßenbühnen kaufen?',
                marks: [
                  ['vorher Eintrittskarten für die fünf Straßenbühnen kaufen?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kähler',
                gender: 'female',
                de: 'Nein, überhaupt nicht! Alle fünf Bühnen draußen am Ufer sind komplett kostenlos. Wer eine Band besonders toll findet, wirft einfach nach dem Konzert ein paar Euro in den Hut der Musiker.',
                marks: [
                  ['Alle fünf Bühnen draußen am Ufer sind komplett kostenlos.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das ist wirklich fair! Und wer steht dieses Jahr auf der Bühne – spielen bei Ihnen ausschließlich junge Bands hier aus Bremen?',
                marks: [
                  ['ausschließlich junge Bands hier aus Bremen?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kähler',
                gender: 'female',
                de: 'Wir haben natürlich viele tolle Gruppen aus Bremen dabei, aber bei Weitem nicht nur aus unserer Stadt! Diesmal reisen Musikerinnen und Musiker aus acht verschiedenen Ländern an – unter anderem aus Polen, Spanien, Japan und sogar eine Folkband aus Nepal.',
                marks: [
                  ['aber bei Weitem nicht nur aus unserer Stadt!', 'answer'],
                  ['Musikerinnen und Musiker aus acht verschiedenen Ländern', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Klingt großartig! Aber wir kennen das norddeutsche Wetter: Was passiert denn, wenn es am Wochenende plötzlich stark regnet? Werden die Konzerte dann abgesagt?',
                marks: [
                  ['Werden die Konzerte dann abgesagt?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kähler',
                gender: 'female',
                de: 'Keine Sorge, bei uns fällt kein einziges Konzert aus! Wenn es stark regnet, ziehen alle Musikgruppen innerhalb von zwanzig Minuten direkt in die große überdachte Markthalle nebenan um, sodass wir trocken weiterfeiern können.',
                marks: [
                  ['Wenn es stark regnet, ziehen alle Musikgruppen innerhalb von zwanzig Minuten direkt in die große überdachte Markthalle nebenan um', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Prima geplant! Und noch eine letzte Frage zum Abendprogramm: Gibt es nach den letzten Konzerten um 22 Uhr noch eine laute Disko-Party bis zwei Uhr nachts?',
                marks: [
                  ['laute Disko-Party bis zwei Uhr nachts?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kähler',
                gender: 'female',
                de: 'Nein, das machen wir aus Rücksicht auf die Anwohner nicht! Punkt 22 Uhr ist draußen komplett Schluss mit der lauten Musik. Wer noch nicht müde ist, kann danach ganz leise mit Kopfhörern einen Stummfilm am Fluss anschauen.',
                marks: [
                  ['Punkt 22 Uhr ist draußen komplett Schluss mit der lauten Musik.', 'answer'],
                  ['ganz leise mit Kopfhörern einen Stummfilm', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Das Straßenmusikfest findet nur an einem einzigen Tag statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Heute-Falle (Nur Samstag vs. ganzes Wochenende)',
                  en: 'Past-vs.-present duration trap',
                  ne: 'पहिले एक दिन र अहिले दुई दिन हुने जाल',
                },
                evidence: 'inzwischen ist das Fest so gewachsen, dass es das ganze Wochenende dauert – also am Samstag und am Sonntag',
                explain: {
                  en: 'It used to be Saturday only in its first two years, but now it lasts both Saturday and Sunday ("das ganze Wochenende"). So the statement is Falsch.',
                  ne: 'सुरुका दुई वर्षमा मात्र शनिबार एक दिन हुन्थ्यो, तर अहिले शनिबार र आइतबार पूरै दुई दिन चल्छ। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Für die Konzerte auf den Straßenbühnen müssen die Besucher keinen Eintritt bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Paar („keinen Eintritt“ = „komplett kostenlos“)',
                  en: 'Free-admission synonym match',
                  ne: 'समानार्थी मिलान (प्रवेश शुल्क नलाग्ने = पूरै निःशुल्क)',
                },
                evidence: 'Alle fünf Bühnen draußen am Ufer sind komplett kostenlos.',
                explain: {
                  en: 'Frau Kähler confirms that all five outdoor stages along the river are completely free ("komplett kostenlos"); tipping into the hat is voluntary. Statement is Richtig.',
                  ne: 'फ्राउ केहलरले नदी किनारका पाँचवटै खुला मञ्च पूरै निःशुल्क ("komplett kostenlos") रहेको बताउँछिन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Auf dem Fest spielen in diesem Jahr ausschließlich Bands aus Bremen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Absolut-Wort-Falle („ausschließlich“ vs. „acht Länder“)',
                  en: 'Extreme-word trap ("only from Bremen")',
                  ne: '"ब्रेमेनका मात्र" बनाम ८ देशका कलाकारको जाल',
                },
                evidence: 'Wir haben natürlich viele tolle Gruppen aus Bremen dabei, aber bei Weitem nicht nur aus unserer Stadt! Diesmal reisen Musikerinnen und Musiker aus acht verschiedenen Ländern an',
                explain: {
                  en: 'Local bands play, "aber bei Weitem nicht nur" — musicians from eight countries including Poland, Spain, Japan, and Nepal are performing. Statement is Falsch.',
                  ne: 'स्थानीय ब्यान्ड भए पनि "nicht nur" भनी पोल्यान्ड, स्पेन, जापान र नेपालसहित ८ देशका कलाकार आउने बताइन्छ। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Wenn es stark regnet, ziehen die Musiker in die Markthalle um.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Schlechtwetter-Plan-Prüfung',
                  en: 'Rain-plan indoor move check',
                  ne: 'पानी पर्दा भित्र सर्ने योजनाको जाँच',
                },
                evidence: 'Wenn es stark regnet, ziehen alle Musikgruppen innerhalb von zwanzig Minuten direkt in die große überdachte Markthalle nebenan um',
                explain: {
                  en: 'No concert is cancelled in heavy rain: all bands move inside the covered Markthalle next door within 20 minutes. Statement is Richtig.',
                  ne: 'ठूलो पानी परेमा कुनै कन्सर्ट रद्द हुँदैन; सबै ब्यान्ड २० मिनेटभित्र छेउको छाना भएको मार्केट हलभित्र सर्छन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Nach 22 Uhr läuft auf dem Fest noch laute Diskomusik bis zwei Uhr nachts.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Lärmschutz-Korrektur (Schluss um 22 Uhr vs. Disko bis 2 Uhr)',
                  en: 'Curfew correction trap (ends at 22:00, no loud disco)',
                  ne: 'राति २२ बजे सङ्गीत बन्द हुने र डिस्को नहुने जाल',
                },
                evidence: 'Punkt 22 Uhr ist draußen komplett Schluss mit der lauten Musik.',
                explain: {
                  en: 'Out of consideration for neighbors, loud music stops completely at 22:00 sharp — afterwards there is only a quiet silent movie with headphones. Statement is Falsch.',
                  ne: 'छिमेकीको सुविधाका लागि ठीक राति २२ बजे ठूलो सङ्गीत पूरै बन्द हुन्छ; त्यसपछि हेडफोन लगाएर चुपचाप फिल्म मात्र हेर्न मिल्छ। त्यसैले Falsch हुन्छ।',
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
          'Lesen Sie den Programmtext und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo befindet sich das Kulturhaus Mitte?',
          options: [
            { key: 'a', label: 'a', text: 'In einer alten Druckerei am Wall.' },
            { key: 'b', label: 'b', text: 'Direkt im Hauptbahnhof.' },
            { key: 'c', label: 'c', text: 'In einem Zelt im Bürgerpark.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Herbstprogramm im Kulturhaus Mitte: Musik, Filmabende und offene Bühne',
            subhead: 'Stadtmagazin „Kultur in Bremen“ · Bericht über die neue Saison · 12. Oktober',
            paragraphs: [
              {
                de: 'Nach drei Monaten Renovierung öffnet das beliebte Kulturhaus Mitte in einer alten Druckerei am Wall endlich wieder seine Türen. Der große Konzertsaal hat jetzt 180 neue Plätze und eine moderne Tonanlage bekommen. Ursprünglich sollte die neue Saison schon am 1. Oktober starten, aber weil die neuen Bühnenlampen zu spät geliefert wurden, beginnt das Herbstprogramm erst am 15. Oktober.',
                marks: [
                  ['in einer alten Druckerei am Wall', 'clue'],
                  ['schon am 1. Oktober starten', 'trap'],
                  ['weil die neuen Bühnenlampen zu spät geliefert wurden, beginnt das Herbstprogramm erst am 15. Oktober.', 'answer'],
                ],
              },
              {
                de: 'Das Herzstück des Programms sind die Live-Konzerte an jedem Freitagabend um 20:00 Uhr: Von Jazz über akustischen Folk bis Indie-Rock ist alles dabei. Eine normale Eintrittskarte kostet 16 Euro, und wer online bucht, spart 2 Euro. Für Studierende und Sprachschülerinnen oder Sprachschüler mit Ausweis gibt es ein besonderes Angebot: Sie zahlen immer nur den halben Normalpreis, also 8 Euro – auch direkt an der Abendkasse!',
                marks: [
                  ['normale Eintrittskarte kostet 16 Euro, und wer online bucht, spart 2 Euro.', 'trap'],
                  ['Für Studierende und Sprachschülerinnen oder Sprachschüler mit Ausweis gibt es ein besonderes Angebot: Sie zahlen immer nur den halben Normalpreis, also 8 Euro', 'answer'],
                ],
              },
              {
                de: 'Ganz neu in diesem Herbst ist der „Weltkino-Dienstag“ im kleinen Saal. Statt großer Hollywood-Actionfilme zeigt das Kulturhaus dort jede Woche internationale Filme in Originalsprache mit deutschen Untertiteln – im Oktober zum Beispiel Filme aus Marokko, Polen und Nepal. Nach dem Film lädt das Haus-Café noch zu einem zwanzigminütigen Gespräch bei kostenlosem Kräutertee ein.',
                marks: [
                  ['Statt großer Hollywood-Actionfilme', 'trap'],
                  ['internationale Filme in Originalsprache mit deutschen Untertiteln', 'answer'],
                ],
              },
              {
                de: 'Wer nicht nur zuhören, sondern selbst Musik machen möchte, ist am ersten Samstag im Monat bei der „Offenen Bühne“ richtig. Jede und jeder darf dort bis zu zehn Minuten lang singen, ein Instrument spielen oder ein kurzes Gedicht vortragen. Man muss kein Profi sein und zahlt keinen Eintritt, aber man muss sich bis spätestens Mittwoch davor per E-Mail anmelden, damit die Techniker die Mikrofone vorbereiten können.',
                marks: [
                  ['Man muss kein Profi sein und zahlt keinen Eintritt', 'trap'],
                  ['man muss sich bis spätestens Mittwoch davor per E-Mail anmelden', 'answer'],
                ],
              },
              {
                de: 'Im Keller des Gebäudes stehen außerdem drei helle Proberäume mit Klavier, Schlagzeug und Mikrofonen bereit. Hobby-Musikerinnen und Hobby-Musiker sowie kleine Bands können einen Raum für günstige 6 Euro pro Stunde mieten. Eine einzige Ausnahme gilt am Sonntagvormittag: Dann sind alle drei Proberäume fest und kostenlos für Jugend-Musikgruppen aus dem Viertel reserviert.',
                marks: [
                  ['für günstige 6 Euro pro Stunde mieten.', 'clue'],
                  ['am Sonntagvormittag: Dann sind alle drei Proberäume fest und kostenlos für Jugend-Musikgruppen aus dem Viertel reserviert.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum beginnt die neue Saison im Kulturhaus Mitte erst am 15. Oktober?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die 180 neuen Stühle noch fehlen.' },
              { key: 'b', label: 'b', text: 'Weil die Tonanlage noch nicht bezahlt wurde.' },
              { key: 'c', label: 'c', text: 'Weil die neuen Bühnenlampen zu spät geliefert wurden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verzögerungsgrund-Prüfung (Stühle fertig vs. Lampen spät)',
              en: 'Delay-reason detail check',
              ne: 'कार्यक्रम ढिलो सुरु हुनुको सही कारण जाँच',
            },
            evidence: 'weil die neuen Bühnenlampen zu spät geliefert wurden, beginnt das Herbstprogramm erst am 15. Oktober.',
            explain: {
              en: 'The 180 seats and sound system are already in place, but the new stage lights ("die neuen Bühnenlampen") arrived late, pushing the opening to 15 October (c).',
              ne: '१८० सिट र साउन्ड सिस्टम तयार भइसके पनि मञ्चका नयाँ बत्तीहरू ("Bühnenlampen") ढिलो आइपुगेकाले कार्यक्रम १५ अक्टोबरदेखि सुरु भयो (c)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wie viel bezahlen Sprachschülerinnen und Sprachschüler mit Ausweis für ein Freitagskonzert?',
            options: [
              { key: 'a', label: 'a', text: '8 Euro.' },
              { key: 'b', label: 'b', text: '14 Euro.' },
              { key: 'c', label: 'c', text: '16 Euro.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Dreifach-Preis-Falle (16 € / 14 € online / 8 € Ausweis)',
              en: 'Three-tier ticket price trap',
              ne: 'तीनवटा टिकट मूल्यबीचको छुट जाल',
            },
            evidence: 'Für Studierende und Sprachschülerinnen oder Sprachschüler mit Ausweis gibt es ein besonderes Angebot: Sie zahlen immer nur den halben Normalpreis, also 8 Euro',
            explain: {
              en: '16 euros is full price and 14 euros is the online discount (saving 2 euros). Students and language-course learners with ID pay half price: 8 euros (a).',
              ne: '१६ युरो सामान्य मूल्य र १४ युरो अनलाइन छुट मूल्य हो। भाषा विद्यार्थीले कार्ड देखाउँदा आधा मूल्य अर्थात् ८ युरो मात्र तिर्छन् (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Welche Filme zeigt das Kulturhaus beim „Weltkino-Dienstag“?',
            options: [
              { key: 'a', label: 'a', text: 'Große Hollywood-Actionfilme auf Englisch.' },
              { key: 'b', label: 'b', text: 'Internationale Filme in Originalsprache mit deutschen Untertiteln.' },
              { key: 'c', label: 'c', text: 'Nur kurze Dokumentarfilme ohne Ton.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kontrast-Falle („Statt Hollywood“ vs. „Originalsprache“)',
              en: '"Instead of Hollywood" contrast trap',
              ne: '"हलिउडको सट्टा" अन्तर्राष्ट्रिय फिल्मको जाल',
            },
            evidence: 'Statt großer Hollywood-Actionfilme zeigt das Kulturhaus dort jede Woche internationale Filme in Originalsprache mit deutschen Untertiteln',
            explain: {
              en: 'The program explicitly says "Statt großer Hollywood-Actionfilme" — instead, they screen international films in their original language with German subtitles (b).',
              ne: 'कार्यक्रममा ठूला हलिउड एक्सन फिल्मको सट्टा जर्मन सबटाइटलसहित मौलिक भाषाका अन्तर्राष्ट्रिय फिल्म देखाइने स्पष्ट लेखिएको छ (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was muss man tun, wenn man bei der „Offenen Bühne“ auftreten möchte?',
            options: [
              { key: 'a', label: 'a', text: 'Man muss eine Berufsausbildung in Musik haben.' },
              { key: 'b', label: 'b', text: 'Man muss 10 Euro Teilnahmegebühr bezahlen.' },
              { key: 'c', label: 'c', text: 'Man muss sich bis Mittwoch davor per E-Mail anmelden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Bedingungs-Check (Kein Profi, kostenlos, aber E-Mail-Frist)',
              en: 'Free-entry but email-deadline rule check',
              ne: 'निःशुल्क भए पनि बुधबारभित्र इमेल दर्ता चाहिने नियम',
            },
            evidence: 'aber man muss sich bis spätestens Mittwoch davor per E-Mail anmelden, damit die Techniker die Mikrofone vorbereiten können.',
            explain: {
              en: 'You do not need to be a pro and entry is free ("zehn Minuten" is the stage time, not 10 euros). You just have to register by email by the Wednesday before (c).',
              ne: 'व्यावसायिक हुनुपर्दैन र शुल्क पनि लाग्दैन ("zehn Minuten" समय हो, १० युरो होइन)। अघिल्लो बुधबारभित्र इमेलबाट नाम दर्ता गराउनुपर्छ (c)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Wann können Hobby-Musiker die Proberäume im Keller nicht mieten?',
            options: [
              { key: 'a', label: 'a', text: 'Am Freitagabend ab 20 Uhr.' },
              { key: 'b', label: 'b', text: 'Am Sonntagvormittag.' },
              { key: 'c', label: 'c', text: 'Am Dienstag nach dem Film.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausnahme-Regel im Schlussabsatz',
              en: 'Exception-time check in final paragraph',
              ne: 'अन्तिम अनुच्छेदको अपवाद समय जाँच',
            },
            evidence: 'Eine einzige Ausnahme gilt am Sonntagvormittag: Dann sind alle drei Proberäume fest und kostenlos für Jugend-Musikgruppen aus dem Viertel reserviert.',
            explain: {
              en: 'Hobby musicians can rent rooms for 6 euros/hour except on Sunday mornings ("am Sonntagvormittag"), when all three rooms are reserved for local youth music groups (b).',
              ne: 'आइतबार बिहान ("Sonntagvormittag") बाहेक अरू बेला ६ युरो प्रतिघण्टामा कोठा भाडामा लिन मिल्छ; आइतबार बिहान युवा सङ्गीत समूहका लागि मात्र छुट्याइएको छ (b)।',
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
          'Lesen Sie die Informationstafel im Programmkino „Lichtspielhaus am Park“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'An welchem Wochentag ist im Lichtspielhaus der günstige Kinotag?',
          options: [
            { key: 'a', label: 'a', text: 'Am Montag.' },
            { key: 'b', label: 'b', text: 'Am Mittwoch.' },
            { key: 'c', label: 'c', text: 'Am Sonntag.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Programmkino „Lichtspielhaus am Park“ · Wegweiser & Besucher-Infos',
            subhead: 'Öffnungszeiten: Mo–Do 15:00–23:00 Uhr · Fr–So 13:30–00:30 Uhr · Günstiger Kinotag: jeden Mittwoch!',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Kostenlose Garderobe (ohne Haftung für Wertsachen), Schließfächer für große Rucksäcke und Taschen (1-Euro-Münze als Pfand nötig), barrierefreie Toiletten sowie Wickelraum für Familien.',
                marks: [
                  ['Schließfächer für große Rucksäcke und Taschen (1-Euro-Münze als Pfand nötig)', 'clue'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Hauptkasse & Abholautomat für Online-Tickets (Ausdrucken bis spätestens 10 Minuten vor Filmbeginn möglich!), Snack-Theke mit Bio-Popcorn, Käsebrezeln und Getränken sowie Saal 1 „Großer Saal“ (240 Plätze, barrierefreier Eingang links neben der Kasse).',
                marks: [
                  ['Abholautomat für Online-Tickets (Ausdrucken bis spätestens 10 Minuten vor Filmbeginn möglich!)', 'answer'],
                  ['Saal 1 „Großer Saal“', 'clue'],
                ],
              },
              {
                de: '1. Stock: Saal 2 „Studio“ (85 Plätze, ausgewählte Filme in Originalsprache mit Untertiteln) und Saal 3 „Kinderkino“ (jeden Samstag und Sonntag um 14:00 Uhr Familienfilme für Kinder ab 6 Jahren). Im Flur liegt das kostenlose Monatsprogramm zum Mitnehmen aus.',
                marks: [
                  ['Saal 3 „Kinderkino“ (jeden Samstag und Sonntag um 14:00 Uhr Familienfilme für Kinder ab 6 Jahren)', 'answer'],
                ],
              },
              {
                de: '2. Stock: Film-Café „Balkon“ mit Blick in den Park (Mo–Sa ab 16:00 Uhr, So schon ab 14:00 Uhr) und kleine Filmbibliothek mit Filmzeitschriften und Büchern zum Lesen vor Ort (Ausleihe nach Hause leider nicht möglich).',
                marks: [
                  ['kleine Filmbibliothek mit Filmzeitschriften und Büchern zum Lesen vor Ort (Ausleihe nach Hause leider nicht möglich).', 'answer'],
                ],
              },
              {
                de: 'Garten-Terrasse (Mai–September): Freiluftkino im Innenhof bei trockenem Wetter (Einlass ab 20:30 Uhr, Filmstart bei Dunkelheit um 21:15 Uhr). Warme Wolldecken können gegen 5 Euro Pfand an der Snack-Theke ausgeliehen werden. Bei starkem Regen wird der Film automatisch drinnen in Saal 1 gezeigt!',
                marks: [
                  ['Warme Wolldecken können gegen 5 Euro Pfand an der Snack-Theke ausgeliehen werden.', 'trap'],
                  ['Bei starkem Regen wird der Film automatisch drinnen in Saal 1 gezeigt!', 'answer'],
                ],
              },
              {
                de: 'Preise & Hausregeln: Normale Karte 11 Euro, ermäßigt (Schüler, Studierende, Senioren) 8,50 Euro, Kinotag am Mittwoch alle Plätze 7 Euro. Bitte bringen Sie keine eigenen warmen Speisen und keine Glasflaschen in die Kinosäle mit (kleine Wasserflaschen aus Plastik sind erlaubt). Bitte schalten Sie Ihr Handy während des Films komplett stumm.',
                marks: [
                  ['keine eigenen warmen Speisen und keine Glasflaschen in die Kinosäle mit', 'trap'],
                  ['(kleine Wasserflaschen aus Plastik sind erlaubt)', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie haben online Karten gekauft und möchten sie am Automaten im Erdgeschoss ausdrucken. Bis wann ist das möglich?',
            options: [
              { key: 'a', label: 'a', text: 'Bis spätestens 10 Minuten vor Filmbeginn.' },
              { key: 'b', label: 'b', text: 'Mindestens eine Stunde vor Filmbeginn.' },
              { key: 'c', label: 'c', text: 'Auch noch nach Beginn des Films.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Klammer-Frist-Prüfung („bis spätestens 10 Minuten“)',
              en: 'Bracketed ticket-pickup deadline check',
              ne: 'कोष्ठकभित्रको टिकट निकाल्ने समयसीमा जाँच',
            },
            evidence: 'Abholautomat für Online-Tickets (Ausdrucken bis spätestens 10 Minuten vor Filmbeginn möglich!)',
            explain: {
              en: 'On the ground floor, the pickup machine prints online tickets up to 10 minutes before the film begins ("bis spätestens 10 Minuten vor Filmbeginn", a).',
              ne: 'भुइँतलाको मेसिनबाट फिल्म सुरु हुनुभन्दा ढिलोमा १० मिनेटअगाडिसम्म मात्र अनलाइन टिकट प्रिन्ट गर्न मिल्छ (a)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten eine Filmzeitschrift aus dem 2. Stock mit nach Hause nehmen. Was steht auf der Tafel?',
            options: [
              { key: 'a', label: 'a', text: 'Man kann Zeitschriften für 5 Euro Pfand ausleihen.' },
              { key: 'b', label: 'b', text: 'Die Filmbibliothek ist nur am Sonntag geöffnet.' },
              { key: 'c', label: 'c', text: 'Man darf die Zeitschriften nur vor Ort lesen, nicht mitnehmen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Pfand-Verwechslung (Decken vs. Filmbibliothek)',
              en: 'Blanket-deposit vs. read-on-site library trap',
              ne: 'ब्ल्याङ्केट धरौटी र पत्रिका घर लैजान नपाइने नियम झुक्किने जाल',
            },
            evidence: 'kleine Filmbibliothek mit Filmzeitschriften und Büchern zum Lesen vor Ort (Ausleihe nach Hause leider nicht möglich).',
            explain: {
              en: 'The 5-euro deposit is for wool blankets on the terrace, not magazines. The film library clearly states magazines are for reading on site only ("Ausleihe nach Hause leider nicht möglich", c).',
              ne: '५ युरो धरौटी त ब्ल्याङ्केटका लागि हो। दोस्रो तलाको फिल्म लाइब्रेरीका पत्रिका त्यहीँ मात्र पढ्न मिल्छ, घर लैजान मिल्दैन (c)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie wollen am Sonntag um 14:00 Uhr mit Ihren Kindern einen Familienfilm anschauen. Wohin gehen Sie?',
            options: [
              { key: 'a', label: 'a', text: 'Ins Erdgeschoss in Saal 1.' },
              { key: 'b', label: 'b', text: 'In den 1. Stock in Saal 3.' },
              { key: 'c', label: 'c', text: 'In den 2. Stock ins Film-Café.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Stockwerk- & Saal-Zuordnung (Kinderkino Saal 3)',
              en: 'Floor & screen lookup (children’s cinema)',
              ne: 'तला र हल नम्बर मिलान (बाल सिनेमा हल ३)',
            },
            evidence: '1. Stock: Saal 2 „Studio“ (85 Plätze, ausgewählte Filme in Originalsprache mit Untertiteln) und Saal 3 „Kinderkino“ (jeden Samstag und Sonntag um 14:00 Uhr Familienfilme für Kinder ab 6 Jahren).',
            explain: {
              en: 'Family movies on Saturday and Sunday at 14:00 are shown in Saal 3 ("Kinderkino") on the 1st floor (b).',
              ne: 'शनिबार र आइतबार दिउँसो १४:०० बजेको पारिवारिक फिल्म पहिलो तलाको हल ३ ("Kinderkino") मा देखाइन्छ (b)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Am Abend des Freiluftkinos regnet es sehr stark. Was passiert dann?',
            options: [
              { key: 'a', label: 'a', text: 'Der Film wird automatisch drinnen in Saal 1 gezeigt.' },
              { key: 'b', label: 'b', text: 'Die Vorstellung wird auf den nächsten Mittwoch verschoben.' },
              { key: 'c', label: 'c', text: 'Alle Gäste bekommen kostenlose Regenschirme an der Theke.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Regen-Regel im Garten-Terrassen-Absatz',
              en: 'Rain-backup rule lookup',
              ne: 'पानी पर्दा भित्र हल १ मा फिल्म सर्ने नियम जाँच',
            },
            evidence: 'Bei starkem Regen wird der Film automatisch drinnen in Saal 1 gezeigt!',
            explain: {
              en: 'In heavy rain, the open-air film is not cancelled or moved to Wednesday — it automatically moves indoors to Saal 1 (a).',
              ne: 'ठूलो पानी परेमा फिल्म रद्द वा अर्को दिन सर्दैन — स्वतः भित्र हल १ ("Saal 1") मा देखाइन्छ (a)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was dürfen die Besucher selbst mit in den Kinosaal nehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Warme Speisen vom Imbiss gegenüber.' },
              { key: 'b', label: 'b', text: 'Eine Glasflasche mit Limonade.' },
              { key: 'c', label: 'c', text: 'Eine kleine Wasserflasche aus Plastik.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verbots-vs.-Ausnahme-Falle in Klammern',
              en: 'Prohibition vs. bracketed exception trap',
              ne: 'निषेधभित्रको कोष्ठक अपवाद जाल',
            },
            evidence: 'Bitte bringen Sie keine eigenen warmen Speisen und keine Glasflaschen in die Kinosäle mit (kleine Wasserflaschen aus Plastik sind erlaubt).',
            explain: {
              en: 'Warm food and glass bottles are forbidden in the screens, while the bracketed note explicitly allows small plastic water bottles (c).',
              ne: 'तातो खाना र सिसाको बोतल लान मनाही छ, तर कोष्ठकभित्र सानो प्लास्टिकको पानी बोतल लान पाइने स्पष्ट लेखिएको छ (c)।',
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
          prompt: 'Warum schreibt Herr Stein diese E-Mail an Frau Shrestha?',
          options: [
            { key: 'a', label: 'a', text: 'Weil das Konzert am Samstag abgesagt wurde.' },
            { key: 'b', label: 'b', text: 'Weil er ihren Tickettausch auf Sonntag bestätigt.' },
            { key: 'c', label: 'c', text: 'Weil sie ihre Karten noch nicht bezahlt hat.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihr Tickettausch für das Herbstkonzert „Klangwelten“ – Bestätigung & Hinweise',
            subhead: 'Von: kasse@kulturhaus-mitte-bremen.de (Thomas Stein) · An: Lakshmi Shrestha',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihre freundliche Nachricht! Gern habe ich Ihre zwei Konzertkarten für „Klangwelten“ von Samstag, dem 18. November, auf Sonntag, den 19. November, umgetauscht. Da Ihre ursprünglichen Plätze in Reihe 5 am Sonntag bereits vergeben waren, habe ich zwei sehr gute Plätze in Reihe 7 (Plätze 12 und 13) in derselben Preiskategorie für Sie reserviert – Sie müssen also keinen Aufpreis zahlen.',
                marks: [
                  ['ursprünglichen Plätze in Reihe 5 am Sonntag bereits vergeben waren', 'trap'],
                  ['zwei sehr gute Plätze in Reihe 7 (Plätze 12 und 13) in derselben Preiskategorie für Sie reserviert – Sie müssen also keinen Aufpreis zahlen.', 'answer'],
                ],
              },
              {
                de: 'Normalerweise berechnen wir für einen späten Umtausch eine Gebühr von 3 Euro pro Karte. Weil Sie uns aber mehr als 48 Stunden vor dem Samstagskonzert geschrieben haben, ist dieser Umtausch für Sie komplett kostenlos! Bitte beachten Sie: Ihre alten Samstagskarten sind ab sofort ungültig. Im Anhang dieser E-Mail finden Sie Ihre neuen Sonntagskarten – am Eingang zeigen Sie das neue Ticket einfach ausgedruckt oder direkt auf Ihrem Handy.',
                marks: [
                  ['Normalerweise berechnen wir für einen späten Umtausch eine Gebühr von 3 Euro pro Karte.', 'trap'],
                  ['Weil Sie uns aber mehr als 48 Stunden vor dem Samstagskonzert geschrieben haben, ist dieser Umtausch für Sie komplett kostenlos!', 'answer'],
                  ['am Eingang zeigen Sie das neue Ticket einfach ausgedruckt oder direkt auf Ihrem Handy.', 'answer'],
                ],
              },
              {
                de: 'Achten Sie bitte auf die geänderte Uhrzeit am Sonntag: Während das Konzert am Samstag erst um 20:00 Uhr beginnt, starten wir am Sonntag schon um 18:00 Uhr! Der Einlass öffnet um 17:15 Uhr. Als kleines Extra stellen die Musiker von 17:20 bis 17:45 Uhr im Foyer ihre traditionellen Instrumente vor – der Eintritt zu dieser Einführung ist in Ihrer Konzertkarte schon enthalten.',
                marks: [
                  ['am Samstag erst um 20:00 Uhr beginnt', 'trap'],
                  ['starten wir am Sonntag schon um 18:00 Uhr!', 'answer'],
                  ['Einlass öffnet um 17:15 Uhr.', 'trap'],
                ],
              },
              {
                de: 'Noch ein praktischer Hinweis zur Anfahrt: Wegen Bauarbeiten an der Zufahrt bleibt unsere Tiefgarage unter dem Kulturhaus am Sonntag leider geschlossen. Am bequemsten kommen Sie mit der Straßenbahnlinie 6 bis zur Haltestelle „Am Wall“ – von dort sind es nur zwei Minuten zu Fuß. Bei Fragen erreichen Sie unsere Kasse am Donnerstag und Freitag von 11:00 bis 17:00 Uhr telefonisch. Herzliche Grüße, Thomas Stein · Kulturhaus Mitte',
                marks: [
                  ['Tiefgarage unter dem Kulturhaus am Sonntag leider geschlossen.', 'trap'],
                  ['Am bequemsten kommen Sie mit der Straßenbahnlinie 6 bis zur Haltestelle „Am Wall“', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wo sitzen Lakshmi und ihre Begleitung beim Konzert am Sonntag?',
            options: [
              { key: 'a', label: 'a', text: 'Auf denselben Plätzen in Reihe 5 wie am Samstag.' },
              { key: 'b', label: 'b', text: 'In Reihe 7 ohne zusätzlichen Aufpreis.' },
              { key: 'c', label: 'c', text: 'Auf Stehplätzen ganz hinten im Foyer.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Reihenwechsel-Falle (Reihe 5 vergeben vs. Reihe 7 gratis)',
              en: 'Seat-row change without extra fee check',
              ne: 'पङ्क्ति ५ भरिएर अतिरिक्त शुल्कबिना पङ्क्ति ७ पाउने जाल',
            },
            evidence: 'habe ich zwei sehr gute Plätze in Reihe 7 (Plätze 12 und 13) in derselben Preiskategorie für Sie reserviert – Sie müssen also keinen Aufpreis zahlen.',
            explain: {
              en: 'Row 5 was already taken on Sunday, so Herr Stein moved her to Row 7 in the same price category with no extra charge ("keinen Aufpreis", b).',
              ne: 'आइतबार पङ्क्ति ५ का सिट पहिल्यै बुक भइसकेकाले हेर स्टाइनले अतिरिक्त पैसा नलिई पङ्क्ति ७ का दुई राम्रा सिट रिजर्भ गरिदिएका छन् (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Warum muss Lakshmi für den Tickettausch keine Gebühr bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie mehr als 48 Stunden vor dem Konzert geschrieben hat.' },
              { key: 'b', label: 'b', text: 'Weil jeder Tickettausch im Kulturhaus immer kostenlos ist.' },
              { key: 'c', label: 'c', text: 'Weil sie ihren Studentenausweis per E-Mail geschickt hat.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gebühren-Bedingungs-Falle (3 € normal vs. 48-Stunden-Frist)',
              en: 'Fee-waiver deadline condition check',
              ne: '४८ घण्टाअगाडि खबर गरेकाले ३ युरो शुल्क मिनाहा हुने नियम',
            },
            evidence: 'Weil Sie uns aber mehr als 48 Stunden vor dem Samstagskonzert geschrieben haben, ist dieser Umtausch für Sie komplett kostenlos!',
            explain: {
              en: 'A late exchange normally costs 3 euros per ticket, so it is not always free. Because Lakshmi emailed more than 48 hours ahead, her exchange is completely free (a).',
              ne: 'ढिलो साट्दा सामान्यतया प्रतिटिकट ३ युरो लाग्छ, तर लक्ष्मीले ४८ घण्टाभन्दा अगाडि नै इमेल गरेकाले पूरै निःशुल्क भयो (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was muss Lakshmi am Sonntag am Eingang des Konzertsaals zeigen?',
            options: [
              { key: 'a', label: 'a', text: 'Ihre alten Samstagskarten zusammen mit dem Ausweis.' },
              { key: 'b', label: 'b', text: 'Unbedingt ausgedruckte Papierkarten – Handy reicht nicht.' },
              { key: 'c', label: 'c', text: 'Die neuen Sonntagskarten ausgedruckt oder auf dem Handy.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Alte-vs.-Neue-Karten- & Format-Prüfung',
              en: 'Invalid old tickets vs. print-or-phone new tickets',
              ne: 'पुरानो टिकट रद्द र नयाँ टिकट कागज वा मोबाइलमा देखाउने जाँच',
            },
            evidence: 'am Eingang zeigen Sie das neue Ticket einfach ausgedruckt oder direkt auf Ihrem Handy.',
            explain: {
              en: 'The old Saturday tickets are invalid, and she does not have to print on paper — either printed out or straight on her phone screen works at the door (c).',
              ne: 'शनिबारको पुरानो टिकट अमान्य भइसक्यो; आइतबारको नयाँ टिकट प्रिन्ट गरेर वा सिधै मोबाइलमा देखाए पुग्छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Wann beginnt das Konzert am Sonntagabend?',
            options: [
              { key: 'a', label: 'a', text: 'Schon um 18:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Erst um 20:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Schon um 17:15 Uhr.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Dreifach-Uhrzeit-Falle (20:00 Sa / 18:00 So / 17:15 Einlass)',
              en: 'Three-time trap (Saturday start vs. doors vs. Sunday start)',
              ne: 'तीनवटा समयको जाल (शनिबार २०:००, ढोका १७:१५, आइतबार सुरु १८:००)',
            },
            evidence: 'Während das Konzert am Samstag erst um 20:00 Uhr beginnt, starten wir am Sonntag schon um 18:00 Uhr!',
            explain: {
              en: '20:00 is Saturday’s start time and 17:15 is when the doors open. The Sunday concert itself begins at 18:00 (a).',
              ne: '२०:०० शनिबारको समय हो र १७:१५ मा ढोका मात्र खुल्छ। आइतबारको कन्सर्ट ठीक १८:०० बजे सुरु हुन्छ (a)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wie empfiehlt Herr Stein, am Sonntag zum Kulturhaus zu fahren?',
            options: [
              { key: 'a', label: 'a', text: 'Mit dem Auto direkt in die Tiefgarage unter dem Haus.' },
              { key: 'b', label: 'b', text: 'Mit der Straßenbahnlinie 6 bis „Am Wall“.' },
              { key: 'c', label: 'c', text: 'Mit dem Taxi über die neue Baustelle.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Anfahrts-Falle (Tiefgarage geschlossen vs. Linie 6)',
              en: 'Closed-garage vs. tram-line recommendation',
              ne: 'पार्किङ बन्द रहेकाले ट्राम लाइन ६ को सल्लाह जाँच',
            },
            evidence: 'Am bequemsten kommen Sie mit der Straßenbahnlinie 6 bis zur Haltestelle „Am Wall“ – von dort sind es nur zwei Minuten zu Fuß.',
            explain: {
              en: 'The underground garage is closed for roadwork on Sunday, so Herr Stein recommends taking tram line 6 to the "Am Wall" stop (b).',
              ne: 'बाटो मर्मतले आइतबार भूमिगत पार्किङ बन्द रहने भएकाले हेर स्टाइनले ट्राम लाइन ६ बाट "Am Wall" सम्म आउन सल्लाह दिएका छन् (b)।',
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
          prompt: 'Moritz (24) fotografiert sehr gern und möchte am Wochenende ehrenamtlich beim Straßenmusikfest Bilder von den Bands machen.',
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
            header: 'Kultur- & Workshop-Anzeigen (a–f): Musik, Kino & Bühne in Bremen',
            cards: [
              {
                key: 'a',
                title: 'Gitarren-Workshop für absolute Anfänger',
                de: 'Sie wollten schon immer Akustikgitarre lernen, haben aber noch nie gespielt? Am Samstag von 14:00 bis 17:30 Uhr zeigen wir Ihnen im Kulturhaus Mitte die ersten einfachen Akkorde und zwei leichte Lieder. Gebühr: 25 Euro inklusive Liederheft. Kein eigenes Instrument? Kein Problem – für den Kurs leihen wir Ihnen kostenlos eine Gitarre!',
                marks: [
                  ['Am Samstag von 14:00 bis 17:30 Uhr', 'answer'],
                  ['für den Kurs leihen wir Ihnen kostenlos eine Gitarre!', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Internationaler Chor „Stimmen der Stadt“ sucht neue Stimmen!',
                de: 'Wir singen Pop, Jazz und Volkslieder aus der ganzen Welt! Wir treffen uns jeden Dienstagabend von 19:00 bis 20:45 Uhr im Stadtteilhaus West. Sie müssen keine Noten lesen können – Freude am Singen reicht völlig aus! Die ersten beiden Proben sind kostenlos zum Ausprobieren, danach 10 Euro im Monat.',
                marks: [
                  ['jeden Dienstagabend von 19:00 bis 20:45 Uhr', 'answer'],
                  ['keine Noten lesen können', 'answer'],
                  ['Die ersten beiden Proben sind kostenlos zum Ausprobieren', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Theaterclub „Bühnenlicht“ (8–14 Jahre)',
                de: 'Lust auf Kostüme, lustige Rollen und ein eigenes Theaterstück auf der großen Bühne? Wir proben jeden Freitag von 15:30 bis 17:30 Uhr im Jugendhaus Nord. (Wichtiger Hinweis: Dieser Club ist nur für Kinder und Jugendliche bis 14 Jahre; alle Theatergruppen für Erwachsene sind dieses Halbjahr leider komplett ausgebucht.)',
                marks: [
                  ['jeden Freitag von 15:30 bis 17:30 Uhr', 'trap'],
                  ['nur für Kinder und Jugendliche bis 14 Jahre; alle Theatergruppen für Erwachsene sind dieses Halbjahr leider komplett ausgebucht.', 'trap'],
                ],
              },
              {
                key: 'd',
                title: 'Großer Schallplatten- & CD-Markt in der Markthalle',
                de: 'Musikfans aufgepasst! Am Sonntag von 10:00 bis 16:00 Uhr bieten über 40 Stände alte Schallplatten, CDs, Konzertposter und Film-DVDs an. Eintritt frei! Möchten Sie eigene alte Platten aus Ihrer Sammlung verkaufen oder direkt mit anderen Sammlern tauschen? Bringen Sie sie einfach mit!',
                marks: [
                  ['Am Sonntag von 10:00 bis 16:00 Uhr', 'answer'],
                  ['eigene alte Platten aus Ihrer Sammlung verkaufen oder direkt mit anderen Sammlern tauschen?', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Filmmusik-Konzertabend im Bürgerpark-Pavillon',
                de: 'Erleben Sie berühmte Melodien aus klassischen und modernen Kinofilmen live unter den Bäumen! Am Freitagabend um 19:30 Uhr spielt unser zwanzigköpfiges Orchester die schönsten Filmmusiken. Eintritt: 12 Euro (ermäßigt 9 Euro). Der Pavillon ist überdacht – das Konzert findet also bei jedem Wetter statt.',
                marks: [
                  ['Am Freitagabend um 19:30 Uhr spielt unser zwanzigköpfiges Orchester die schönsten Filmmusiken.', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Freiwillige Helfer & Fotografen fürs Straßenmusikfest gesucht!',
                de: 'Unser großes Wochenend-Fest „Klang am Fluss“ sucht noch freundliche Helferinnen und Helfer ab 18 Jahren für den Infostand, die Betreuung der Bands und fürs Fotografieren der Konzerte auf allen Bühnen. Als Dank gibt es kostenloses Essen, ein Festival-T-Shirt und einen Backstage-Pass!',
                marks: [
                  ['Helferinnen und Helfer ab 18 Jahren', 'clue'],
                  ['fürs Fotografieren der Konzerte auf allen Bühnen', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Sven sammelt alte Musik-Schallplatten und möchte am Sonntagvormittag einige seiner eigenen Platten verkaufen oder gegen andere tauschen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Tag- & Tausch-Passung (Sonntag + eigene Platten)',
              en: 'Sunday vinyl sell-or-swap match',
              ne: 'आइतबार पुरानो रेकर्ड बेच्न वा साट्न मिल्ने विज्ञापन मिलान',
            },
            evidence: 'Am Sonntag von 10:00 bis 16:00 Uhr bieten über 40 Stände alte Schallplatten ... Möchten Sie eigene alte Platten aus Ihrer Sammlung verkaufen oder direkt mit anderen Sammlern tauschen?',
            explain: {
              en: 'Ad (d) is open Sunday 10:00–16:00 in the Markthalle and invites visitors to bring their own old vinyl records to sell or swap with other collectors.',
              ne: 'विज्ञापन (d) आइतबार १०:००–१६:०० बजे मार्केट हलमा चल्छ र आफ्ना पुराना रेकर्ड ल्याएर बेच्न वा साट्न मिल्ने बताउँछ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Lakshmi hat noch nie Gitarre gespielt und besitzt auch kein eigenes Instrument. Sie sucht einen Samstags-Workshop für Anfänger, bei dem man eine Gitarre leihen kann.',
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
              de: 'Anfänger-, Samstag- & Leihinstrument-Passung',
              en: 'Beginner Saturday workshop with free loaner guitar',
              ne: 'सिकारु, शनिबार र निःशुल्क गिटार सापटी मिलान',
            },
            evidence: 'Am Samstag von 14:00 bis 17:30 Uhr zeigen wir Ihnen im Kulturhaus Mitte die ersten einfachen Akkorde ... für den Kurs leihen wir Ihnen kostenlos eine Gitarre!',
            explain: {
              en: 'Ad (a) is specifically for complete beginners on Saturday afternoon and lends out an acoustic guitar for free during the workshop.',
              ne: 'विज्ञापन (a) शनिबार दिउँसो पूरै सिकारुका लागि हो र कोर्स अवधिमा निःशुल्क गिटार चलाउन दिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Sabine (31) möchte in ihrer Freizeit in einer Theatergruppe für Erwachsene spielen und sucht einen freien Platz am Freitag.',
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
              de: 'Null-Treffer-Falle (Altersgrenze 14 Jahre & Erwachsene ausgebucht)',
              en: 'No-match "0" trap (kids up to 14 only; adult groups full)',
              ne: 'कुनै नमिलेको "0" जाल (१४ वर्षसम्म मात्र, वयस्क समूह भरिएको)',
            },
            evidence: 'Dieser Club ist nur für Kinder und Jugendliche bis 14 Jahre; alle Theatergruppen für Erwachsene sind dieses Halbjahr leider komplett ausgebucht.',
            explain: {
              en: 'Ad (c) rehearses on Fridays, but is strictly for ages 8–14 and warns that all adult theater groups are completely full this half-year. So no ad fits Sabine (0).',
              ne: 'विज्ञापन (c) शुक्रबारको नाटक समूह भए पनि ८–१४ वर्षका लागि मात्र हो र वयस्क समूह पूरै भरिएको लेखिएको छ। त्यसैले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Tariq singt sehr gern Lieder aus verschiedenen Ländern, kann aber keine Noten lesen. Er möchte dienstagabends erst einmal kostenlos ausprobieren, ob ihm ein Chor gefällt.',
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
              de: 'Dienstag-, Keine-Noten- & Schnupperprobe-Treffer',
              en: 'Tuesday, no-sheet-music & free-trial choir match',
              ne: 'मङ्गलबार, नोटेसन नचाहिने र निःशुल्क अभ्यास मिलान',
            },
            evidence: 'Wir treffen uns jeden Dienstagabend von 19:00 bis 20:45 Uhr im Stadtteilhaus West. Sie müssen keine Noten lesen können ... Die ersten beiden Proben sind kostenlos zum Ausprobieren',
            explain: {
              en: 'Ad (b) meets every Tuesday evening, sings international songs without requiring sheet-music reading, and lets newcomers try the first two rehearsals for free.',
              ne: 'विज्ञापन (b) हरेक मङ्गलबार बेलुका भेटिन्छ, विश्वभरका गीत गाउन नोटेसन पढ्न आउनुपर्दैन र सुरुका दुई अभ्यास निःशुल्क छन्।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Frau Becker liebt bekannte Melodien aus dem Kino und möchte am Freitagabend ein Live-Konzert mit einem Orchester im Park besuchen.',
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
              de: 'Filmmusik-, Orchester- & Freitagabend-Passung',
              en: 'Film-music orchestra concert in the park match',
              ne: 'फिल्मी सङ्गीत, अर्केस्ट्रा र शुक्रबार बेलुका पार्क कन्सर्ट मिलान',
            },
            evidence: 'Am Freitagabend um 19:30 Uhr spielt unser zwanzigköpfiges Orchester die schönsten Filmmusiken.',
            explain: {
              en: 'Ad (e) features a 20-piece orchestra playing famous movie melodies live in the Bürgerpark pavilion on Friday evening at 19:30.',
              ne: 'विज्ञापन (e) मा शुक्रबार बेलुका १९:३० बजे ब्युर्गरपार्कमा २० जनाको अर्केस्ट्राले चर्चित फिल्मी धुनहरू प्रत्यक्ष बजाउने बताइएको छ।',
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
          'Sie haben heute zwei Karten für das Freiluftkino im Bürgerpark gekauft und möchten heute Abend mit Ihrer Freundin Lena hingehen. Schreiben Sie eine SMS an Lena (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, was Sie für heute Abend gekauft haben.',
            en: 'Write what you bought for tonight.',
            ne: 'आज बेलुकाका लागि के किन्नुभयो भनेर लेख्नुहोस्।',
          },
          {
            de: 'Sagen Sie, wann der Film beginnt.',
            en: 'Say when the film starts.',
            ne: 'फिल्म कति बजे सुरु हुन्छ भनेर बताउनुहोस्।',
          },
          {
            de: 'Schlagen Sie vor, vor dem Film noch zusammen Snacks zu holen.',
            en: 'Suggest grabbing snacks together before the film.',
            ne: 'फिल्मअघि सँगै खाजा (स्न्याक्स) किन्ने प्रस्ताव राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: the two open-air cinema tickets bought for tonight, the exact start time of the film, and a friendly suggestion to grab snacks beforehand.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: आज बेलुकाका लागि खुला सिनेमाको दुई टिकट किनेको कुरा, फिल्म सुरु हुने ठोस समय, अनि त्यसअघि सँगै स्न्याक्स लिने प्रस्ताव।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Keep natural informal SMS style for a close friend ("Hallo Lena,", "Wollen wir ...", "LG Lakshmi").',
            ne: 'मिल्ने साथीलाई पठाउने स्वाभाविक अनौपचारिक SMS शैली ("Hallo Lena,", "Wollen wir ...", "LG Lakshmi") चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Use clean Perfekt ("habe ... gekauft"), clear clock times, and stay comfortably around 30–35 words.',
            ne: 'शुद्ध भूतकाल ("habe ... gekauft"), स्पष्ट घडीको समय चलाउनुहोस् र करिब ३०–३५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Lena,\nich habe gerade zwei Karten für das Freiluftkino im Bürgerpark heute Abend gekauft! Der Film beginnt um 21:15 Uhr. Wollen wir uns um 20:30 Uhr treffen und vorher noch Snacks holen?\nLG Lakshmi',
          marks: [
            ['Hallo Lena,', 'clue'],
            ['zwei Karten für das Freiluftkino im Bürgerpark heute Abend gekauft!', 'answer'],
            ['Der Film beginnt um 21:15 Uhr.', 'answer'],
            ['Wollen wir uns um 20:30 Uhr treffen und vorher noch Snacks holen?', 'answer'],
            ['LG Lakshmi', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (35 words): Warm informal SMS tone for a friend, clean Perfekt ("habe ... gekauft"), exact start time (21:15), concrete suggestion with time to grab snacks beforehand, and natural friendly sign-off.',
            ne: 'पूरा १०/१० (३५ शब्द): साथीलाई सुहाउने अनौपचारिक SMS शैली, शुद्ध भूतकाल ("habe ... gekauft"), फिल्म सुरु हुने स्पष्ट समय (२१:१५), अगाडि नै भेटेर स्न्याक्स किन्ने ठोस प्रस्ताव र सफा अन्त्य छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrte Lena,\nich habe heute zwei Karten für das Kino im Park gekauft. Wir können vielleicht vorher etwas essen gehen.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrte Lena,', 'trap'],
            ['das Kino im Park gekauft.', 'clue'],
            ['vielleicht vorher etwas essen gehen.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (24 words): Uses stiff formal greeting and closing for a friend, completely leaves out bullet 2 (when the film starts), suggests going to eat rather vaguely without a time, and forgets to write her name.',
            ne: '६,५/१० मा झर्छ (२४ शब्द): साथीलाई धेरै औपचारिक सुरु र अन्त्य लेख्यो, बुँदा २ (फिल्म सुरु हुने समय) पूरै छुटायो, भेट्ने समयबिना अस्पष्ट प्रस्ताव लेख्यो र अन्त्यमा आफ्नो नाम छुटायो।',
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
          'Sie haben zwei Karten für ein Konzert am Samstag im Kulturhaus Mitte gekauft. Am Samstag bekommen Sie aber überraschend Familienbesuch. Schreiben Sie eine E-Mail an Herrn Stein vom Kulturhaus Mitte (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, warum Sie am Samstag nicht zum Konzert kommen können.',
            en: 'Write why you cannot come to the concert on Saturday.',
            ne: 'तपाईं शनिबार कन्सर्टमा किन आउन सक्नुहुन्न भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie darum, Ihre zwei Karten auf Sonntag umzutauschen.',
            en: 'Ask to exchange your two tickets to Sunday.',
            ne: 'आफ्ना दुई टिकट आइतबारका लागि साटिदिन अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob der Umtausch etwas kostet und wann das Konzert am Sonntag beginnt.',
            en: 'Ask whether the exchange costs anything and when Sunday’s concert starts.',
            ne: 'टिकट साट्दा शुल्क लाग्छ कि लाग्दैन र आइतबार कन्सर्ट कति बजे सुरु हुन्छ भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every detail: family visit on Saturday, polite request to switch two tickets from Saturday to Sunday, and both questions (cost of exchange + Sunday start time).',
            ne: 'सबै बुँदा पूरा गर्नुहोस्: शनिबार परिवारका पाहुना आउने कारण, दुई टिकट आइतबार सार्ने अनुरोध, अनि शुल्क र आइतबार सुरु हुने समयबारे दुवै प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite formal "Sie" throughout: "Sehr geehrter Herr Stein," + capital "Sie" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" राख्नुहोस्: "Sehr geehrter Herr Stein," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Put the verb at the end after "weil", "ob", and "wann", use polite "Könnten Sie ...?", and aim for roughly 40–50 words.',
            ne: '"weil", "ob", र "wann" पछि क्रिया अन्त्यमा राख्नुहोस्, विनम्र "Könnten Sie ...?" चलाउनुहोस् र करिब ४०–५० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Stein,\n\nleider kann ich am Samstag nicht zum Konzert kommen, weil ich überraschend Familienbesuch bekomme. Könnten Sie meine zwei Karten bitte auf Sonntag umtauschen? Sagen Sie mir bitte auch, ob der Umtausch etwas kostet und wann das Konzert am Sonntag beginnt.\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Stein,', 'clue'],
            ['weil ich überraschend Familienbesuch bekomme.', 'answer'],
            ['Könnten Sie meine zwei Karten bitte auf Sonntag umtauschen?', 'answer'],
            ['ob der Umtausch etwas kostet und wann das Konzert am Sonntag beginnt.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (49 words): Consistent polite "Sie" register with full-name closing, clean verb-final word order after "weil", "ob", and "wann", polite request "Könnten Sie ... umtauschen?", and every bullet addressed completely.',
            ne: 'पूरा १०/१० (४९ शब्द): पूरा नामसहित सफा औपचारिक "Sie" शैली, "weil", "ob" र "wann" पछि क्रिया अन्त्यमा, विनम्र अनुरोध ("Könnten Sie ... umtauschen?") अनि सबै बुँदा पूर्ण रूपमा समेटिएको छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Stein,\n\nich kann am Samstag nicht zum Konzert kommen, weil ich habe Besuch von meiner Familie. Kannst du meine Karten bitte für Sonntag geben?\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Herr Stein,', 'trap'],
            ['weil ich habe Besuch von meiner Familie.', 'trap'],
            ['Kannst du meine Karten bitte für Sonntag geben?', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (28 words): Mixes "Herr Stein" with informal "Kannst du" and "Tschüss", puts the verb in the wrong spot after "weil", skips bullet 3 completely (neither asks about fees nor Sunday’s start time), and leaves out her surname.',
            ne: '६,५/१० मा झर्छ (२८ शब्द): "Herr Stein" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, "weil" पछि क्रिया अन्त्यमा राखेन, बुँदा ३ (शुल्क र समय) पूरै छुटायो र थर लेखेन।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Musik, Kino & Veranstaltungen“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Musik, Kino & Veranstaltungen',
        cards: [
          {
            head: 'Karte 1 · Musik hören',
            prompt: 'Wann / Wo / Lieblingsmusik',
            cue: 'Wann und wo hören Sie am liebsten Musik?',
          },
          {
            head: 'Karte 2 · Kino / Filme',
            prompt: 'Wie oft / Komödie / Freiluftkino',
            cue: 'Wie oft gehen Sie ins Kino und welche Filme mögen Sie?',
          },
          {
            head: 'Karte 3 · Konzerte & Feste',
            prompt: 'Live-Musik / Straßenfest / Kulturhaus',
            cue: 'Gehen Sie gern auf Konzerte oder Straßenfeste?',
          },
          {
            head: 'Karte 4 · Instrument / Singen',
            prompt: 'Gitarre / Chor / lernen',
            cue: 'Spielen Sie ein Instrument oder singen Sie gern?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo! Ich fange gern mit meiner ersten Karte an: Wann und wo hören Sie am liebsten Musik?',
            en: 'Hello! I’ll gladly start with my first card: When and where do you like listening to music most?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: तपाईं कहिले र कहाँ सङ्गीत सुन्न सबैभन्दा धेरै रुचाउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Und gehen Sie gern auf Live-Konzerte oder Straßenfeste in der Stadt?',
            en: 'And do you enjoy going to live concerts or street festivals in the city?',
            ne: 'अनि तपाईंलाई सहरमा हुने लाइभ कन्सर्ट वा सडक महोत्सवमा जान मन पर्छ?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Spielen Sie selbst ein Musikinstrument oder singen Sie manchmal in einem Chor?',
            en: 'Do you play a musical instrument yourself or sometimes sing in a choir?',
            ne: 'तपाईं आफैँ कुनै बाजा बजाउनुहुन्छ कि कहिलेकाहीँ समूहमा गीत गाउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Guten Tag! Ich starte mit Karte 1: Wann und wo hören Sie am liebsten Musik?',
            marks: [
              ['Wann und wo hören Sie am liebsten Musik?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich höre jeden Morgen auf dem Weg zum Deutschkurs in der Straßenbahn Musik, weil ich dann sofort gute Laune bekomme. Und Sie – wie oft gehen Sie ins Kino und welche Filme mögen Sie am liebsten?',
            marks: [
              ['auf dem Weg zum Deutschkurs in der Straßenbahn Musik', 'answer'],
              ['weil ich dann sofort gute Laune bekomme.', 'answer'],
              ['wie oft gehen Sie ins Kino und welche Filme mögen Sie am liebsten?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Ich gehe ungefähr einmal im Monat ins Kino und sehe am liebsten lustige Komödien oder spannende Krimis. Und gehen Sie gern auf Konzerte oder Straßenfeste?',
            marks: [
              ['gehen Sie gern auf Konzerte oder Straßenfeste?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, sehr gern! Letzten Sommer war ich auf dem Straßenmusikfest am Fluss und fand die Stimmung mit den internationalen Bands fantastisch. Spielen Sie selbst ein Instrument oder singen Sie gern?',
            marks: [
              ['auf dem Straßenmusikfest am Fluss', 'answer'],
              ['Spielen Sie selbst ein Instrument oder singen Sie gern?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Ich habe als Kind zwei Jahre Klavier gelernt, heute singe ich aber nur noch unter der Dusche! Und wie ist es bei Ihnen?',
            marks: [
              ['als Kind zwei Jahre Klavier gelernt', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich spiele noch kein Instrument, aber nächste Woche besuche ich einen Gitarren-Workshop für Anfänger im Kulturhaus, weil ich endlich ein paar Lieder begleiten möchte.',
            marks: [
              ['einen Gitarren-Workshop für Anfänger im Kulturhaus', 'answer'],
              ['weil ich endlich ein paar Lieder begleiten möchte.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn each keyword card into a complete polite question ("Kino / Filme" -> "Wie oft gehen Sie ins Kino?"), answer with two linked sentences plus a "weil"-reason, and keep "Sie" steady from start to finish.',
          ne: 'हरेक कार्डका शब्दबाट पूरा विनम्र प्रश्न बनाउनुहोस् ("Kino / Filme" -> "Wie oft gehen Sie ins Kino?"), २ जोडिएका वाक्यमा "weil" कारणसहित जवाफ दिनुहोस् र पूरै भागमा "Sie" कायम राख्नुहोस्।',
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
        promptTitle: 'Thema: Musik und Kultur in Ihrer Freizeit',
        cards: [
          {
            head: 'Punkt 1 · Lieblingsmusik',
            prompt: 'Folk, Pop, Klassik oder Musik aus der Heimat',
            cue: 'In meiner Freizeit höre ich am liebsten …',
          },
          {
            head: 'Punkt 2 · Kino oder zu Hause',
            prompt: 'Kinosaal, Freiluftkino oder Filme auf dem Laptop',
            cue: 'Filme schaue ich lieber … , weil …',
          },
          {
            head: 'Punkt 3 · Letztes Fest / Konzert',
            prompt: 'Wann, wo und wie war die Musik?',
            cue: 'Vor Kurzem war ich auf …',
          },
          {
            head: 'Punkt 4 · Mit wem?',
            prompt: 'Freunde aus dem Kurs, Mitbewohner oder Familie',
            cue: 'Meistens gehe ich zusammen mit …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Welche Rolle spielen Musik und Kultur in Ihrer Freizeit?',
            en: 'Please tell us: What role do music and culture play in your free time?',
            ne: 'कृपया हामीलाई बताउनुहोस्: तपाईंको फुर्सदको समयमा सङ्गीत र संस्कृतिको कस्तो भूमिका छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine Frage: Hören Sie Musik lieber allein mit Kopfhörern oder lieber live zusammen mit vielen Menschen?',
            en: 'Thank you, Ms. Shrestha! One more question: Do you prefer listening to music alone with headphones, or live together with lots of people?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा थप प्रश्न: तपाईं हेडफोन लगाएर एक्लै सङ्गीत सुन्न रुचाउनुहुन्छ कि धेरै मानिसहरूसँग लाइभ सुन्न?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie sind jetzt an der Reihe. Erzählen Sie uns bitte über Musik und Kultur in Ihrer Freizeit.',
            marks: [
              ['Musik und Kultur in Ihrer Freizeit.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Musik und Kultur in meiner Freizeit“. In meiner Freizeit höre ich am liebsten ruhige Akustikmusik, Indie-Pop und manchmal nepalesische Volkslieder aus meiner Heimat Kathmandu, weil ich dabei gut entspannen kann. Filme schaue ich im Winter oft zu Hause auf dem Laptop, aber im Sommer gehe ich viel lieber ins Kino oder ins Freiluftkino im Bürgerpark, weil die große Leinwand und die Atmosphäre draußen etwas Besonderes sind. Vor zwei Wochen war ich zum Beispiel auf einem tollen Folk-Konzert im Kulturhaus Mitte – die Band hat Gitarre und Trommeln gespielt und alle Gäste haben mitgeklatscht. Meistens besuche ich solche Konzerte und Feste zusammen mit meiner Freundin Lena oder mit Freunden aus meinem Deutschkurs, weil man danach noch gemütlich über die Musik sprechen kann.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['ruhige Akustikmusik, Indie-Pop und manchmal nepalesische Volkslieder', 'answer'],
              ['viel lieber ins Kino oder ins Freiluftkino im Bürgerpark', 'answer'],
              ['auf einem tollen Folk-Konzert im Kulturhaus Mitte', 'answer'],
              ['zusammen mit meiner Freundin Lena oder mit Freunden aus meinem Deutschkurs', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Hören Sie Musik lieber allein mit Kopfhörern oder lieber live zusammen mit vielen Menschen?',
            marks: [
              ['allein mit Kopfhörern oder lieber live zusammen mit vielen Menschen?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Im Alltag auf dem Weg zum Kurs höre ich gern mit Kopfhörern, weil es mich beruhigt. Am Wochenende mag ich aber Live-Musik viel lieber, weil die Energie im Saal einfach wunderbar ist und man neue Leute kennenlernt.',
            marks: [
              ['höre ich gern mit Kopfhörern, weil es mich beruhigt.', 'answer'],
              ['Am Wochenende mag ich aber Live-Musik viel lieber', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With 0 minutes of prep time, open smoothly with "Mein Thema ist …" and cover all four mindmap spokes in one steady flow. In the examiner follow-up, state a clear choice and back it up with a "weil"-clause.',
          ne: 'तयारी समय शून्य हुने भएकाले सीधै "Mein Thema ist …" बाट सुरु गरेर चारै बुँदा नरोकी जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट रोजाइ र "weil" कारण दिनुहोस्।',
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
          'Sie möchten am Samstag gemeinsam mit Ihrer Partnerin oder Ihrem Partner das Straßenmusikfest an der Weser besuchen und abends zusammen das Freiluftkino im Bürgerpark anschauen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Samstag – Straßenmusikfest & Freiluftkino',
        cards: [
          {
            head: '10:00 – 13:00 Uhr · Belegt',
            prompt: 'Wocheneinkauf & WG putzen',
            cue: 'Absagen: Tut mir leid, mittags um 12 Uhr kann ich nicht, weil …',
          },
          {
            head: '14:00 – 17:30 Uhr · Belegt',
            prompt: 'Gitarren-Workshop im Kulturhaus Mitte',
            cue: 'Absagen: Um 16 Uhr geht es leider auch noch nicht, da habe ich …',
          },
          {
            head: '18:00 – 23:00 Uhr · FREI',
            prompt: 'Zeit fürs Straßenmusikfest und das Freiluftkino im Bürgerpark',
            cue: 'Vorschlagen: Wie wäre es ab 18 Uhr oder um 18 Uhr 30?',
          },
          {
            head: '21:15 Uhr · Filmstart',
            prompt: 'Einlass im Bürgerpark ab 20:30 Uhr (warme Decke mitnehmen!)',
            cue: 'Planen: Spätestens um 20 Uhr 30 sollten wir im Bürgerpark sein.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Wir wollen doch am Samstag zusammen aufs Straßenmusikfest gehen und abends ins Freiluftkino! Hast du schon nachmittags um 16 Uhr Zeit?',
            en: 'We want to go to the street music festival and the evening open-air film together on Saturday! Are you free at 4 PM in the afternoon?',
            ne: 'हामी शनिबार सँगै सडक सङ्गीत महोत्सव र बेलुका खुला सिनेमा जाने हो नि! के तिमी दिउँसो ४ बजे नै खाली छौ?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Um 18 Uhr esse ich leider noch kurz mit meiner Schwester zu Abend, aber um 18 Uhr 30 bin ich fertig. Passt 18 Uhr 30 für dich, und wo sollen wir uns treffen?',
            en: 'At 6 PM I’m still having a quick dinner with my sister, but I’m free at 6:30 PM. Does 6:30 PM work for you, and where should we meet?',
            ne: 'बेलुका ६ बजे त दिदीसँग एकछिन खाना खाँदै हुन्छु, तर ६:३० बजे खाली हुन्छु। तिमीलाई ६:३० मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Samstag zum Straßenmusikfest an der Weser gehen und danach ins Freiluftkino? Passt es dir schon nachmittags um 16 Uhr?',
            marks: [
              ['schon nachmittags um 16 Uhr?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 16 Uhr kann ich leider noch nicht! Vormittags muss ich einkaufen und unsere WG putzen, und von 14 Uhr bis 17 Uhr 30 habe ich meinen Gitarren-Workshop im Kulturhaus Mitte. Wie wäre es ab 18 Uhr?',
            marks: [
              ['um 16 Uhr kann ich leider noch nicht!', 'answer'],
              ['von 14 Uhr bis 17 Uhr 30 habe ich meinen Gitarren-Workshop im Kulturhaus Mitte.', 'clue'],
              ['Wie wäre es ab 18 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hm, um 18 Uhr esse ich leider noch kurz mit meiner Schwester zu Abend. Aber um 18 Uhr 30 bin ich fertig! Geht halb sieben für dich?',
            marks: [
              ['um 18 Uhr esse ich leider noch kurz mit meiner Schwester zu Abend.', 'trap'],
              ['um 18 Uhr 30 bin ich fertig!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 18 Uhr 30 passt perfekt! Dann können wir zwei Stunden lang die Bands auf dem Straßenmusikfest hören und danach gemütlich zum Bürgerpark laufen, denn der Einlass fürs Freiluftkino ist ab 20 Uhr 30 und der Film beginnt um 21 Uhr 15. Sollen wir uns um 18 Uhr 30 direkt vor dem Kulturhaus Mitte treffen?',
            marks: [
              ['18 Uhr 30 passt perfekt!', 'answer'],
              ['der Einlass fürs Freiluftkino ist ab 20 Uhr 30', 'clue'],
              ['direkt vor dem Kulturhaus Mitte treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Super Idee, von dort sind wir in fünf Minuten am Fluss! Also Samstag um 18 Uhr 30 vor dem Kulturhaus Mitte. Soll ich noch eine warme Decke fürs Freiluftkino mitbringen?',
            marks: [
              ['Samstag um 18 Uhr 30 vor dem Kulturhaus Mitte.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, unbedingt, nach 21 Uhr wird es im Park kühl! Und ich hole unterwegs zwei Käsebrezeln für uns. Bis Samstag um halb sieben!',
            marks: [
              ['nach 21 Uhr wird es im Park kühl!', 'clue'],
              ['Bis Samstag um halb sieben!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy calendar slot just to end quickly! Politely decline 16:00 with your real workshop reason, offer your open evening window (18:00–23:00), keep the 20:30 cinema entry in mind, and confirm BOTH exact time and meeting spot.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! गिटार वर्कसपको कारण दिएर १६ बजे विनम्र अस्वीकार गर्नुहोस्, बेलुकाको खाली समय (१८:००–२३:००) प्रस्ताव गर्नुहोस्, २०:३० को सिनेमा प्रवेश सम्झनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_20
