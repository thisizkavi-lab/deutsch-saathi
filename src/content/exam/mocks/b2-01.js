// Goethe-Zertifikat B2 (2025 Format) — Übungssatz 01 · Arbeitswelt & Digitales
// 100% original official-length exam: 30 Hören · 30 Lesen · 2 Schreiben · 2 Sprechen
// Themes: 4-day workweek, remote leadership, AI in offices, coworking, digital detox

export const MOCK_B2_01 = {
  id: 'b2-01',
  level: 'b2',
  title: 'Übungssatz 01 · Arbeitswelt & Digitales',

  // ===========================================================================
  // MODUL HÖREN · 40 Minuten (+ 5 Minuten Übertragungszeit) · 30 Aufgaben
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Gespräche (1× · 5 Clips × 2 Aufgaben = 10 Items)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Gespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören nun fünf kurze Gespräche aus dem Berufsalltag. Sie hören jeden Text nur EINMAL. Zu jedem Text lösen Sie zwei Aufgaben: Wählen Sie bei der ersten Aufgabe „Richtig“ oder „Falsch“ und bei der zweiten Aufgabe die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel.',
        beispiel: [
          {
            num: '0a',
            format: 'rf',
            prompt: 'Im Konferenzraum funktioniert der Beamer wieder einwandfrei.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wo findet die Projektbesprechung stattdessen statt?',
            options: [
              { key: 'a', label: 'a', text: 'In der Kantine im Erdgeschoss.' },
              { key: 'b', label: 'b', text: 'Im kleinen Seminarraum im dritten Stock.' },
              { key: 'c', label: 'c', text: 'Ausschließlich online per Videokonferenz.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          // Text 1 · 4-Tage-Woche im Architekturbüro (Items 1–2)
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Sag mal, Miriam, hast du schon den Plan für unsere dreimonatige Testphase mit der Viertagewoche gesehen? Angeblich machen wir ab Mai jeden Freitag komplett dicht.',
                marks: [
                  ['jeden Freitag komplett dicht', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Nein, genau das ist ein Missverständnis, das gerade über den Flur geht. Die Geschäftsführung will das Büro selbstverständlich fünf Tage besetzt halten, damit Bauherren und Behörden uns weiter erreichen. Die eine Hälfte nimmt montags frei, die andere freitags.',
                marks: [
                  ['genau das ist ein Missverständnis', 'clue'],
                  ['das Büro selbstverständlich fünf Tage besetzt halten', 'answer'],
                  ['Die eine Hälfte nimmt montags frei, die andere freitags', 'clue'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Ah, das klingt schon realistischer. Ich habe überlegt, ob ich mich für den freien Montag eintrage, weil die S-Bahn am Freitagabend ohnehin total voll ist – obwohl mir das Pendeln eigentlich wenig ausmacht.',
                marks: [
                  ['die S-Bahn am Freitagabend ohnehin total voll ist', 'trap'],
                  ['obwohl mir das Pendeln eigentlich wenig ausmacht', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Und warum zögerst du dann beim Montag? Kürzungen beim Gehalt gibt es während des Versuchs doch gar nicht.',
                marks: [
                  ['Kürzungen beim Gehalt gibt es während des Versuchs doch gar nicht', 'trap'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Das Gehalt bleibt gleich, stimmt. Mein Problem ist nur, dass montags immer unsere große Baustellenabstimmung mit den Statikern läuft. Wenn ich die jede Woche verpasse, renne ich den Infos tagelang hinterher.',
                marks: [
                  ['Mein Problem ist nur', 'clue'],
                  ['dass montags immer unsere große Baustellenabstimmung mit den Statikern läuft', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Während der Testphase bleibt das Architekturbüro freitags für Kunden geschlossen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht-Korrektur-Falle',
                  en: 'Rumor-correction trap',
                  ne: 'हल्ला सच्याउने जाल',
                },
                evidence: 'Die Geschäftsführung will das Büro selbstverständlich fünf Tage besetzt halten, damit Bauherren und Behörden uns weiter erreichen.',
                explain: {
                  en: 'Lukas repeats the rumor that the office closes every Friday (“komplett dicht”), but Miriam immediately corrects him: staff split into Monday-off and Friday-off groups so the office stays open all five days.',
                  ne: 'Lukas ले शुक्रबार अफिस पूरै बन्द हुन्छ भन्ने हल्ला सुनाउँछन्, तर Miriam ले तुरुन्तै काट्दै कर्मचारी दुई समूहमा बाँडिने र अफिस पाँचै दिन खुला रहने बताउँछिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Warum möchte Lukas ungern den Montag als freien Tag wählen?',
                options: [
                  { key: 'a', label: 'a', text: 'Wegen der überfüllten S-Bahn auf dem Arbeitsweg.' },
                  { key: 'b', label: 'b', text: 'Weil er dadurch weniger Lohn erhalten würde.' },
                  { key: 'c', label: 'c', text: 'Weil an diesem Tag eine wichtige Projektbesprechung stattfindet.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Ruled-out reasons trap',
                  ne: 'हटाइएका कारणको जाल',
                },
                evidence: 'Mein Problem ist nur, dass montags immer unsere große Baustellenabstimmung mit den Statikern läuft.',
                explain: {
                  en: 'Both commuting (“macht mir wenig aus”) and salary cuts (“bleibt gleich”) are explicitly dismissed. His real reason is the weekly Monday coordination meeting with structural engineers.',
                  ne: 'यात्रा र तलब घट्ने कुरा दुवै होइनन् भनेर स्पष्ट खारेज गरिन्छ; असली कारण हरेक सोमबार हुने इन्जिनियरहरूसँगको मुख्य मिटिङ हो।',
                },
              },
            ],
          },

          // Text 2 · Remote-Einarbeitung & Videokonferenzen (Items 3–4)
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Weber',
                gender: 'female',
                de: 'Hallo Daniel, wie lief denn deine erste Woche im Homeoffice? Kommst du mit unseren Projektprogrammen und den neuen Kollegen schon gut zurecht?',
                marks: [
                  ['erste Woche im Homeoffice', 'clue'],
                ],
              },
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Die Leute sind super hilfsbereit, wirklich. Ehrlich gesagt war ich am Freitagabend aber völlig erschlagen, weil ich fast sechs Stunden täglich in Videokonferenzen saß und kaum eine ruhige Minute hatte, um die Handbücher in Ruhe durchzugehen.',
                marks: [
                  ['Die Leute sind super hilfsbereit', 'trap'],
                  ['völlig erschlagen, weil ich fast sechs Stunden täglich in Videokonferenzen saß', 'answer'],
                  ['kaum eine ruhige Minute hatte', 'clue'],
                ],
              },
              {
                speaker: 'Frau Weber',
                gender: 'female',
                de: 'Danke für deine Offenheit, das kennen wir bei neuen Mitarbeitenden leider. Manche schlagen dann vor, lieber zweimal pro Woche nach München in die Zentrale zu fahren oder einen zweiten Paten dazuzuholen – aber das schafft nur noch mehr Termine.',
                marks: [
                  ['zweimal pro Woche nach München in die Zentrale zu fahren', 'trap'],
                  ['einen zweiten Paten dazuzuholen', 'trap'],
                  ['das schafft nur noch mehr Termine', 'clue'],
                ],
              },
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Ja, genau das wäre mir gerade zu viel. Mir fehlen einfach feste Blöcke ohne Kamera.',
                marks: [
                  ['feste Blöcke ohne Kamera', 'clue'],
                ],
              },
              {
                speaker: 'Frau Weber',
                gender: 'female',
                de: 'Dann machen wir Folgendes: Ab Montag stellen wir die tägliche Morgenrunde auf ein kurzes schriftliches Update im Teamkanal um. So sparst du dir direkt zwei Stunden Bildschirmzeit am Vormittag.',
                marks: [
                  ['Ab Montag stellen wir die tägliche Morgenrunde auf ein kurzes schriftliches Update im Teamkanal um', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Daniel fühlte sich in seiner ersten Woche durch die vielen Online-Besprechungen stark belastet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Lob-vor-Kritik-Falle',
                  en: 'Praise-before-complaint trap',
                  ne: 'प्रशंसापछि गुनासो आउने जाल',
                },
                evidence: 'Ehrlich gesagt war ich am Freitagabend aber völlig erschlagen, weil ich fast sechs Stunden täglich in Videokonferenzen saß',
                explain: {
                  en: 'Daniel begins by praising his helpful colleagues, then uses “ehrlich gesagt … aber” to admit that six hours of video calls a day left him exhausted with no quiet reading time.',
                  ne: 'Daniel सुरुमा सहकर्मी सहयोगी छन् भन्छन्, अनि “ehrlich gesagt … aber” पछि दिनको ६ घण्टा भिडियो कलले पूरै थकित भएको स्विकार्छन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Lösung schlägt Frau Weber für die kommende Woche vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Die morgendlichen Abstimmungen schriftlich im Chat zu erledigen.' },
                  { key: 'b', label: 'b', text: 'Zweimal wöchentlich persönlich im Münchner Büro zu arbeiten.' },
                  { key: 'c', label: 'c', text: 'Eine zusätzliche Ansprechperson für die Einarbeitung einzusetzen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verworfene-Alternativen-Falle',
                  en: 'Rejected-options echo trap',
                  ne: 'अस्वीकृत विकल्प दोहोरिने जाल',
                },
                evidence: 'Ab Montag stellen wir die tägliche Morgenrunde auf ein kurzes schriftliches Update im Teamkanal um.',
                explain: {
                  en: 'Frau Weber mentions commuting to Munich and adding a second mentor only to reject both as extra scheduling clutter. Her actual plan is moving the morning check-in to a brief written chat update.',
                  ne: 'Frau Weber ले Munich जाने र दोस्रो मेन्टर राख्ने दुवै विचारले झन् व्यस्त बनाउँछ भन्दै अस्वीकार गर्छिन्। उनको समाधान बिहानको अपडेट च्याटमा छोटकरीमा लेख्ने हो।',
                },
              },
            ],
          },

          // Text 3 · KI-Assistent für Sitzungsprotokolle (Items 5–6)
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Hey Mehmet, du testest doch seit zwei Wochen diese neue KI-Software, die unsere Besprechungen automatisch mitschreibt. Läuft das Ding so zuverlässig, dass wir die Protokolle direkt rausjagen können?',
                marks: [
                  ['die Protokolle direkt rausjagen können', 'trap'],
                ],
              },
              {
                speaker: 'Mehmet',
                gender: 'male',
                de: 'Die Zeitersparnis ist echt beeindruckend, vor allem beim Sortieren der Aufgabenliste. Aber blind an Kunden weiterschicken würde ich die Zusammenfassung auf keinen Fall! Gestern hat das Programm einen ironischen Witz von mir als verbindlichen Rabatt verstanden und eine falsche Budgetzahl eingetragen.',
                marks: [
                  ['Die Zeitersparnis ist echt beeindruckend', 'trap'],
                  ['blind an Kunden weiterschicken würde ich die Zusammenfassung auf keinen Fall', 'answer'],
                  ['einen ironischen Witz von mir als verbindlichen Rabatt verstanden', 'clue'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Ach du meine Güte, gut, dass du das vorher gelesen hast! Die Einrichtung auf dem Laptop ging ja überraschend flott, und die Lizenzgebühr übernimmt sowieso die Firma.',
                marks: [
                  ['Die Einrichtung auf dem Laptop ging ja überraschend flott', 'trap'],
                  ['die Lizenzgebühr übernimmt sowieso die Firma', 'trap'],
                ],
              },
              {
                speaker: 'Mehmet',
                gender: 'male',
                de: 'Stimmt, technisch läuft es stabil. Hast du denn trotzdem noch Bedenken?',
                marks: [
                  ['trotzdem noch Bedenken', 'clue'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Allerdings. Niemand konnte mir bisher schriftlich bestätigen, auf welchen Servern die Tonaufnahmen unserer vertraulichen Kundengespräche landen. Bevor der Datenschutz nicht hundertprozentig geklärt ist, bleibt das Programm bei mir aus.',
                marks: [
                  ['auf welchen Servern die Tonaufnahmen unserer vertraulichen Kundengespräche landen', 'answer'],
                  ['Bevor der Datenschutz nicht hundertprozentig geklärt ist', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Mehmet hält die KI-Protokolle für so fehlerfrei, dass er sie ungeprüft an Kunden verschicken würde.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Teilzustimmung-Falle',
                  en: 'Partial-praise trap',
                  ne: 'आंशिक प्रशंसाको जाल',
                },
                evidence: 'Aber blind an Kunden weiterschicken würde ich die Zusammenfassung auf keinen Fall!',
                explain: {
                  en: 'Although Mehmet praises the time saved, he firmly refuses (“auf keinen Fall”) to send drafts unchecked because the AI turned a joke into a discount and inserted a wrong budget number.',
                  ne: 'Mehmet समय बचत भएकोमा खुसी भए पनि ग्राहकलाई नहेरी पठाउन कदापि मिल्दैन (“auf keinen Fall”) भन्छन्, किनभने AI ले ठट्टालाई छुट र गलत बजेट लेखिदियो।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hält Jana derzeit noch davon ab, das KI-Programm selbst zu nutzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die monatlichen Kosten für die Softwarelizenz.' },
                  { key: 'b', label: 'b', text: 'Unklare Angaben zur sicheren Speicherung sensibler Gesprächsdaten.' },
                  { key: 'c', label: 'c', text: 'Technische Probleme bei der Installation auf ihrem Dienstgerät.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Entkräftete-Punkte-Falle',
                  en: 'Cleared-hurdles trap',
                  ne: 'सल्टिसकेका कुराको जाल',
                },
                evidence: 'Niemand konnte mir bisher schriftlich bestätigen, auf welchen Servern die Tonaufnahmen unserer vertraulichen Kundengespräche landen.',
                explain: {
                  en: 'Jana says setup was quick and the company pays for the license. Her actual barrier is privacy: nobody has confirmed in writing where confidential client audio recordings are stored.',
                  ne: 'Jana भन्छिन् इन्स्टल सजिलै भयो र शुल्क कम्पनीले नै तिर्छ; उनको चिन्ता गोप्य ग्राहक संवादको रेकर्ड कुन सर्भरमा राखिन्छ भन्ने डाटा सुरक्षामा छ।',
                },
              },
            ],
          },

          // Text 4 · Wechsel in einen Coworking-Space (Items 7–8)
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Hallo Nadine, schön dich hier in der Kaffeeküche zu treffen! Du hast dir jetzt also wirklich einen Platz im Coworking-Space gemietet, statt weiter allein in der Wohnung zu sitzen?',
                marks: [
                  ['einen Platz im Coworking-Space gemietet', 'clue'],
                ],
              },
              {
                speaker: 'Nadine',
                gender: 'female',
                de: 'Ja, das beste Upgrade seit Jahren! Ein eigenes abgeschlossenes Einzelbüro wäre für mich als freie Grafikerin deutlich zu teuer gewesen, aber mit dem flexiblen Schreibtisch-Tarif zahle ich fast ein Drittel weniger und habe trotzdem genug Ruhe zum Zeichnen.',
                marks: [
                  ['Ein eigenes abgeschlossenes Einzelbüro wäre für mich als freie Grafikerin deutlich zu teuer gewesen', 'clue'],
                  ['mit dem flexiblen Schreibtisch-Tarif zahle ich fast ein Drittel weniger', 'answer'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Das stimmt, preislich ist das Modell fair, und der Espresso hier ist sogar kostenlos im Tarif enthalten. Auch die Glasfaserleitung hat mich noch nie im Stich gelassen.',
                marks: [
                  ['der Espresso hier ist sogar kostenlos', 'trap'],
                  ['die Glasfaserleitung hat mich noch nie im Stich gelassen', 'trap'],
                ],
              },
              {
                speaker: 'Nadine',
                gender: 'female',
                de: 'Klingt ja fast perfekt – gibt es denn überhaupt etwas, das dich hier nervt?',
                marks: [
                  ['etwas, das dich hier nervt', 'clue'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Ein Punkt treibt mich manchmal wirklich zur Verzweiflung: Gerade zwischen elf und vierzehn Uhr sind sämtliche schalldichten Telefonkabinen dauerhaft besetzt. Für vertrauliche Kundengespräche musste ich letzte Woche zweimal vor die Tür auf den Hof ausweichen.',
                marks: [
                  ['treibt mich manchmal wirklich zur Verzweiflung', 'clue'],
                  ['sind sämtliche schalldichten Telefonkabinen dauerhaft besetzt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Nadine spart Kosten, weil sie sich statt eines eigenen Büros für einen flexiblen Arbeitsplatz entschieden hat.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase-Erkennung',
                  en: 'Paraphrase match',
                  ne: 'अर्को शब्दमा उही अर्थ चिन्ने',
                },
                evidence: 'mit dem flexiblen Schreibtisch-Tarif zahle ich fast ein Drittel weniger',
                explain: {
                  en: 'Nadine explains that a locked private office was too expensive, whereas the flexible desk plan saves her nearly a third of the cost.',
                  ne: 'Nadine का अनुसार आफ्नै छुट्टै कोठा महँगो पथ्र्यो, त्यसैले फ्लेक्सिबल डेस्क लिँदा करिब एक तिहाइ खर्च बचेको छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Worüber ärgert sich Florian in dem Coworking-Space am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Über häufige Unterbrechungen bei der Internetverbindung.' },
                  { key: 'b', label: 'b', text: 'Über die zusätzlichen Kosten für Getränke in der Küche.' },
                  { key: 'c', label: 'c', text: 'Über zu wenige freie Kabinen für vertrauliche Anrufe zur Mittagszeit.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Positiv-als-Negativ-Falle',
                  en: 'Praised-detail flip trap',
                  ne: 'राम्रो कुरालाई समस्या बनाउने जाल',
                },
                evidence: 'Gerade zwischen elf und vierzehn Uhr sind sämtliche schalldichten Telefonkabinen dauerhaft besetzt.',
                explain: {
                  en: 'Florian praises both the reliable fiber internet and the free espresso. What frustrates him is that every soundproof phone booth is occupied between 11 a.m. and 2 p.m.',
                  ne: 'Florian ले फास्ट इन्टरनेट र निःशुल्क कफीको प्रशंसा गर्छन्। उनलाई सताउने कुरा ११ देखि २ बजेसम्म फोन बुथ सधैँ भरिनु हो।',
                },
              },
            ],
          },

          // Text 5 · Digital Detox & Diensthandy am Wochenende (Items 9–10)
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Endlich Freitag, vier Uhr! Sag mal, Stefan, nimmst du dein Diensthandy übers Wochenende wieder mit nach Hause, um samstagmorgens kurz die E-Mails zu überfliegen?',
                marks: [
                  ['samstagmorgens kurz die E-Mails zu überfliegen', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Früher habe ich das jahrelang gemacht, stimmt, weil ich sonst montags Panik vor dem Postfach hatte. Aber seit unsere neue Vereinbarung zur Erreichbarkeit gilt, schalte ich das Gerät freitags komplett aus und schließe es hier im Rollcontainer ein.',
                marks: [
                  ['Früher habe ich das jahrelang gemacht', 'trap'],
                  ['schalte ich das Gerät freitags komplett aus und schließe es hier im Rollcontainer ein', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Stark! Ich mache seit dem Frühjahr sogar meinen kompletten Sonntag bildschirmfrei – also auch privat ohne Smartphone und Laptop.',
                marks: [
                  ['meinen kompletten Sonntag bildschirmfrei', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Hut ab! Hat dein Hausarzt dir das empfohlen oder ist dir im Urlaub mal der Akku kaputtgegangen?',
                marks: [
                  ['Hat dein Hausarzt dir das empfohlen', 'trap'],
                  ['ist dir im Urlaub mal der Akku kaputtgegangen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Weder noch. Den Anstoß gab tatsächlich dieses Seminar zum Stressabbau, das unsere Personalabteilung im März angeboten hat. Die Trainerin schlug einen festen analogen Tag pro Woche vor, und seitdem schlafe ich deutlich tiefer.',
                marks: [
                  ['Weder noch', 'clue'],
                  ['dieses Seminar zum Stressabbau, das unsere Personalabteilung im März angeboten hat', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Stefan kontrolliert am Samstagmorgen noch regelmäßig seine dienstlichen Nachrichten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vergangenheit-vs.-Gegenwart-Falle',
                  en: 'Past-habit vs. present trap',
                  ne: 'पुरानो बानी र अहिलेको अवस्थाको जाल',
                },
                evidence: 'Aber seit unsere neue Vereinbarung zur Erreichbarkeit gilt, schalte ich das Gerät freitags komplett aus und schließe es hier im Rollcontainer ein.',
                explain: {
                  en: 'Stefan admits he USED to check emails on Saturdays (“Früher”), but now turns his work phone off every Friday and locks it in his office drawer.',
                  ne: 'Stefan पहिला शनिबार इमेल हेर्थे (“Früher”), तर नयाँ नियमपछि अहिले हरेक शुक्रबार फोन अफ गरेर अफिसको दराजमै ताल्चा लगाउँछन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wodurch kam Lakshmi auf die Idee, sonntags ganz auf Bildschirme zu verzichten?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch eine betriebliche Fortbildung zum Thema Stressbewältigung.' },
                  { key: 'b', label: 'b', text: 'Auf ausdrücklichen Rat ihres Hausarztes.' },
                  { key: 'c', label: 'c', text: 'Nach einem technischen Defekt ihres Smartphones im Urlaub.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-guess (“Weder noch”) trap',
                  ne: 'दुवै अनुमान काटिने (“Weder noch”) जाल',
                },
                evidence: 'Den Anstoß gab tatsächlich dieses Seminar zum Stressabbau, das unsere Personalabteilung im März angeboten hat.',
                explain: {
                  en: 'Stefan guesses a doctor’s advice or a dead vacation battery, and Lakshmi rejects both (“Weder noch”). Her actual trigger was an HR stress-management workshop in March.',
                  ne: 'Stefan ले डाक्टरको सल्लाह र ब्याट्री बिग्रिएको अनुमान गर्छन्, तर Lakshmi “Weder noch” भनेर दुवै काट्छिन्; उनलाई यो उपाय अफिसको HR सेमिनारबाट आएको हो।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Radiointerview (2× · 12 Turns · 6 Aufgaben: 11–16)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören im Radio ein Interview mit dem Organisationspsychologen Dr. Martin Hoffmann über erfolgreiche Führung in verteilten und hybriden Teams. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel und die Aufgaben 11 bis 16.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worüber forscht Dr. Martin Hoffmann seit acht Jahren?',
          options: [
            { key: 'a', label: 'a', text: 'Über neue Software für die Lohnabrechnung.' },
            { key: 'b', label: 'b', text: 'Über Zusammenarbeit und Führung in räumlich getrennten Teams.' },
            { key: 'c', label: 'c', text: 'Über die Einrichtung von Großraumbüros.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Guten Tag, Herr Dr. Hoffmann! Seit acht Jahren begleiten Sie Unternehmen beim Übergang zu mobiler Arbeit. Welchen typischen Fehler beobachten Sie bei Führungskräften zuerst, wenn ein Team plötzlich überwiegend aus dem Homeoffice arbeitet?',
                marks: [
                  ['typischen Fehler', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hoffmann',
                gender: 'male',
                de: 'Viele denken ja, das Hauptproblem sei fehlende Technik oder langsame Server. Tatsächlich scheitern die meisten am eigenen Kontrollreflex: Weil Vorgesetzte ihre Leute nicht mehr am Schreibtisch sehen, achten sie plötzlich auf grüne Statuspunkte im Chat, statt klare Arbeitsergebnisse zu vereinbaren. Dieses Misstrauen bremst die Motivation sofort aus.',
                marks: [
                  ['fehlende Technik oder langsame Server', 'trap'],
                  ['achten sie plötzlich auf grüne Statuspunkte im Chat, statt klare Arbeitsergebnisse zu vereinbaren', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Sie haben kürzlich vierzig mittelständische Betriebe über ein ganzes Jahr hinweg untersucht. Was war das auffälligste Ergebnis dieser Studie?',
                marks: [
                  ['vierzig mittelständische Betriebe', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hoffmann',
                gender: 'male',
                de: 'Bei reinen Routineaufgaben blieben die Zahlen stabil oder stiegen sogar leicht. Was jedoch drastisch einbrach, war der ungeplante Austausch über Abteilungsgrenzen hinweg. Gerade jene zufälligen Fünf-Minuten-Gespräche an der Kaffeemaschine, aus denen oft neue Produktideen entstehen, verschwinden im Homeoffice fast völlig, wenn man sie nicht gezielt ersetzt.',
                marks: [
                  ['Bei reinen Routineaufgaben blieben die Zahlen stabil', 'trap'],
                  ['Was jedoch drastisch einbrach, war der ungeplante Austausch über Abteilungsgrenzen hinweg', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Manche Abteilungsleiter reagieren darauf, indem sie in jeder Videokonferenz eine strenge Kamerapflicht einführen, um mehr Nähe zu erzeugen. Befürworten Sie diese Regel?',
                marks: [
                  ['strenge Kamerapflicht', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hoffmann',
                gender: 'male',
                de: 'Bei heiklen Konfliktgesprächen oder kleinen Kreativrunden hilft das Bild natürlich enorm. Aber eine pauschale Pflicht für jedes Status-Meeting bewirkt genau das Gegenteil: Wer sich sechs Stunden lang selbst in einem kleinen Fenster beobachtet, ermüdet geistig viel schneller. Statt echter Aufmerksamkeit entsteht bloß Erschöpfung.',
                marks: [
                  ['Bei heiklen Konfliktgesprächen oder kleinen Kreativrunden hilft das Bild', 'trap'],
                  ['ermüdet geistig viel schneller. Statt echter Aufmerksamkeit entsteht bloß Erschöpfung', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Besonders schwierig wird Distanz oft dann, wenn ganz neue Kolleginnen und Kollegen eingestellt werden. Reicht ein gut geschriebenes digitales Handbuch für den Start nicht aus?',
                marks: [
                  ['ein gut geschriebenes digitales Handbuch', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Hoffmann',
                gender: 'male',
                de: 'Ein Handbuch erklärt Programme, aber keine ungeschriebenen Spielregeln im Team. Am besten bewährt haben sich feste Tandems: Jede neue Kraft bekommt in den ersten acht Wochen eine erfahrene Kollegin oder einen Kollegen zur Seite, mit der sie täglich kurz ohne Chef sprechen und auch vermeintlich banale Fragen stellen kann.',
                marks: [
                  ['erklärt Programme, aber keine ungeschriebenen Spielregeln', 'clue'],
                  ['feste Tandems: Jede neue Kraft bekommt in den ersten acht Wochen eine erfahrene Kollegin oder einen Kollegen zur Seite', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Ein echter Dauerbrenner sind hybride Sitzungen, bei denen die Hälfte vor Ort am Tisch sitzt und die andere Hälfte zugeschaltet ist. Warum klagen Online-Teilnehmende dabei so oft?',
                marks: [
                  ['hybride Sitzungen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hoffmann',
                gender: 'male',
                de: 'Weil im Konferenzraum schnell Nebengespräche laufen, die das Mikrofon kaum überträgt, und die Personen auf der Leinwand übersehen werden. Unsere einfachste Regel lautet: Sobald auch nur eine Person digital dabei ist, wählt sich im Zweifel jeder über den eigenen Laptop ein oder eine feste Moderatorin gibt den Online-Stimmen konsequent zuerst das Wort.',
                marks: [
                  ['wählt sich im Zweifel jeder über den eigenen Laptop ein oder eine feste Moderatorin gibt den Online-Stimmen konsequent zuerst das Wort', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wenn wir fünf Jahre nach vorn blicken: Werden wir alle wieder zurück ins klassische Präsenzbüro kehren, oder verändert sich die Rolle der Führung dauerhaft?',
                marks: [
                  ['fünf Jahre nach vorn', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hoffmann',
                gender: 'male',
                de: 'Eine vollständige Rückkehr zur alten Anwesenheitskultur halte ich für ausgeschlossen, schon wegen des Fachkräftemangels. Erfolgreich führen wird künftig nicht mehr, wer am lautesten anweist oder am längsten im Büro bleibt, sondern wer Ziele glasklar formuliert, Konflikte früh erkennt und auf Distanz echtes Vertrauen aufbaut.',
                marks: [
                  ['vollständige Rückkehr zur alten Anwesenheitskultur halte ich für ausgeschlossen', 'trap'],
                  ['wer Ziele glasklar formuliert, Konflikte früh erkennt und auf Distanz echtes Vertrauen aufbaut', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worin sieht Dr. Hoffmann den häufigsten Anfängerfehler bei der Führung von Homeoffice-Teams?',
                options: [
                  { key: 'a', label: 'a', text: 'Führungskräfte investieren zu wenig in schnelle Dienstcomputer.' },
                  { key: 'b', label: 'b', text: 'Sie überwachen Online-Zeiten statt klarer Arbeitsergebnisse.' },
                  { key: 'c', label: 'c', text: 'Sie überlassen den Teams zu viele freie Entscheidungen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Scheinproblem-Falle',
                  en: 'Decoy-problem trap',
                  ne: 'नक्कली समस्याको जाल',
                },
                evidence: 'achten sie plötzlich auf grüne Statuspunkte im Chat, statt klare Arbeitsergebnisse zu vereinbaren.',
                explain: {
                  en: 'Dr. Hoffmann dismisses technical issues as a popular misconception. The real mistake is watching green chat status dots instead of agreeing on concrete results.',
                  ne: 'Dr. Hoffmann प्रविधिको समस्या होइन भन्छन्; मुख्य गल्ती स्पष्ट नतिजा तोक्नुको सट्टा च्याटको हरियो स्ट्याटस निगरानी गर्नु हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was zeigte die Jahresstudie in den vierzig untersuchten Betrieben vor allem?',
                options: [
                  { key: 'a', label: 'a', text: 'Spontane Gespräche zwischen verschiedenen Abteilungen gingen stark zurück.' },
                  { key: 'b', label: 'b', text: 'Die Leistung bei täglichen Routinearbeiten brach spürbar ein.' },
                  { key: 'c', label: 'c', text: 'Viele Beschäftigte kündigten wegen fehlender Kontakte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-result trap',
                  ne: 'उल्टो नतिजाको जाल',
                },
                evidence: 'Was jedoch drastisch einbrach, war der ungeplante Austausch über Abteilungsgrenzen hinweg.',
                explain: {
                  en: 'Routine output stayed stable or even rose (ruling out b), while resignations are never mentioned (c). What dropped sharply was unplanned cross-department exchange.',
                  ne: 'दैनिक नियमित कामको नतिजा स्थिर वा अझ राम्रो रह्यो (b गलत), तर विभिन्न विभागबीचको अनौपचारिक कुराकानी ह्वात्तै घट्यो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Warum lehnt Dr. Hoffmann eine allgemeine Kamerapflicht in Videokonferenzen ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sie die Internetleitungen im Betrieb zu stark belastet.' },
                  { key: 'b', label: 'b', text: 'Weil Mitarbeitende ihre private Wohnung nicht zeigen möchten.' },
                  { key: 'c', label: 'c', text: 'Weil ständige Selbstbeobachtung vor der Kamera geistig erschöpft.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weltwissen-Falle',
                  en: 'Outside-knowledge trap',
                  ne: 'बाहिरी अनुमानको जाल',
                },
                evidence: 'Wer sich sechs Stunden lang selbst in einem kleinen Fenster beobachtet, ermüdet geistig viel schneller.',
                explain: {
                  en: 'Bandwidth and private living rooms sound plausible in real life but are never mentioned. He warns that watching yourself in a tiny window for hours causes mental fatigue.',
                  ne: 'इन्टरनेट वा निजी कोठाको कुरा बाहिर सुन्दा ठीक लागे पनि पाठमा छैन; उनले लामो समय क्यामेरामा आफूलाई हेर्दा मानसिक थकान बढ्छ भनेका छन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie gelingt laut Dr. Hoffmann die Einarbeitung neuer Remote-Mitarbeitender am besten?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch ein besonders ausführliches digitales Nachschlagewerk.' },
                  { key: 'b', label: 'b', text: 'Durch eine erfahrene Bezugsperson für tägliche kurze Fragen.' },
                  { key: 'c', label: 'c', text: 'Durch tägliche Einzelgespräche direkt mit der Abteilungsleitung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs-Detail-Falle',
                  en: 'Negated-detail trap (“ohne Chef”)',
                  ne: 'नकारिएको विवरणको जाल (“ohne Chef”)',
                },
                evidence: 'Jede neue Kraft bekommt in den ersten acht Wochen eine erfahrene Kollegin oder einen Kollegen zur Seite, mit der sie täglich kurz ohne Chef sprechen',
                explain: {
                  en: 'He says handbooks miss unwritten team norms (a) and specifies talking WITHOUT the boss (“ohne Chef”, ruling out c). Pairing with an experienced peer works best.',
                  ne: 'ह्यान्डबुकले अलिखित नियम सिकाउँदैन (a गलत) र हाकिमबिना (“ohne Chef”) अनुभवी सहकर्मीसँग दैनिक छोटो कुरा गर्दा सजिलो हुन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was empfiehlt der Experte, damit hybride Meetings für Online-Gäste fair bleiben?',
                options: [
                  { key: 'a', label: 'a', text: 'Online-Stimmen gezielt zuerst aufzurufen oder alle per Laptop zuzuschalten.' },
                  { key: 'b', label: 'b', text: 'Hybride Runden grundsätzlich durch schriftliche Rundmails zu ersetzen.' },
                  { key: 'c', label: 'c', text: 'Bessere Raummikrofone für alle großen Konferenztische anzuschaffen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Stichwort-Falle (Mikrofon)',
                  en: 'Keyword-echo trap (“Mikrofon”)',
                  ne: 'शब्द दोहोरिने जाल (“Mikrofon”)',
                },
                evidence: 'wählt sich im Zweifel jeder über den eigenen Laptop ein oder eine feste Moderatorin gibt den Online-Stimmen konsequent zuerst das Wort.',
                explain: {
                  en: 'He mentions room microphones only to explain the problem, not as his fix. His solution is either everyone joining on their own laptop or a moderator giving remote voices priority.',
                  ne: 'माइक्रोफोनको कुरा समस्या बुझाउन मात्र आएको हो; समाधानचाहिँ सबै आफ्नै ल्यापटपबाट जोडिने वा सहजकर्ताले अनलाइन सहभागीलाई पहिला बोल्न दिने हो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was wird laut Dr. Hoffmann in den nächsten fünf Jahren für gute Führung entscheidend sein?',
                options: [
                  { key: 'a', label: 'a', text: 'Die konsequente Rückkehr zu fester täglicher Anwesenheit im Büro.' },
                  { key: 'b', label: 'b', text: 'Strengere Arbeitszeiterfassung durch automatische Kontrollsysteme.' },
                  { key: 'c', label: 'c', text: 'Klare Zielvorgaben, frühe Konfliktlösung und Vertrauensaufbau.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Zukunft-Falle',
                  en: 'Ruled-out forecast trap',
                  ne: 'अस्वीकृत भविष्यवाणीको जाल',
                },
                evidence: 'sondern wer Ziele glasklar formuliert, Konflikte früh erkennt und auf Distanz echtes Vertrauen aufbaut.',
                explain: {
                  en: 'He explicitly rules out a full return to office-only culture (“ausgeschlossen”). Future leadership depends on crystal-clear goals, early conflict awareness, and trust across distance.',
                  ne: 'पुरानो अफिसमै बस्ने संस्कृतिमा फर्किन सम्भव छैन (“ausgeschlossen”) भन्दै उनले स्पष्ट लक्ष्य, छिटो विवाद समाधान र विश्वासलाई मुख्य आधार भनेका छन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Gesprächsrunde (1× · 3 Sprecher · 12 Turns · Items 17–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Gesprächsrunde',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Gesprächsrunde im Radio zum Thema „Die Viertagewoche – Zukunftsmodell oder Risiko für die Wirtschaft?“. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: der Moderator Herr König (a), die Arbeitsmarktforscherin Frau Dr. Berger (b) oder der Handwerksunternehmer Herr Aydin (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer stellt zu Beginn eine aktuelle Umfrage unter Berufstätigen vor?',
          options: [
            { key: 'a', label: 'a', text: 'Herr König (Moderator)' },
            { key: 'b', label: 'b', text: 'Frau Dr. Berger (Forscherin)' },
            { key: 'c', label: 'c', text: 'Herr Aydin (Unternehmer)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Herr König (a)',
                gender: 'male',
                de: 'Willkommen zur Wirtschaftsrunde! Laut einer aktuellen Umfrage wünschen sich fast siebzig Prozent der Beschäftigten in Deutschland eine Viertagewoche. Herr Aydin, Sie leiten einen Betrieb für Heizungs- und Klimatechnik – klingt das aus Unternehmenssicht nicht nach reinem Wunschdenken?',
                marks: [
                  ['fast siebzig Prozent der Beschäftigten', 'clue'],
                ],
              },
              {
                speaker: 'Herr Aydin (c)',
                gender: 'male',
                de: 'Das hätte ich vor drei Jahren selbst noch gesagt! Heute sehe ich es ganz anders: Seit wir vor achtzehn Monaten auf vier Tage bei gleichem Gehalt umgestellt haben, bekommen wir plötzlich wieder qualifizierte Bewerbungen von Fachkräften, die wir vorher jahrelang vergeblich gesucht haben.',
                marks: [
                  ['Das hätte ich vor drei Jahren selbst noch gesagt', 'trap'],
                  ['bekommen wir plötzlich wieder qualifizierte Bewerbungen von Fachkräften', 'answer'],
                ],
              },
              {
                speaker: 'Frau Dr. Berger (b)',
                gender: 'female',
                de: 'Diesen Effekt bei der Personalgewinnung sehen wir tatsächlich in vielen Pilotbetrieben. Entscheidend ist aber, wie man die Stunden verteilt: Wenn Unternehmen einfach vierzig Stunden auf vier Zehnstundentage pressen, steigt ab der neunten Stunde die Fehlerquote messbar an – die Produktivität hält dieses Tempo dauerhaft nicht aus.',
                marks: [
                  ['Diesen Effekt bei der Personalgewinnung sehen wir', 'trap'],
                  ['steigt ab der neunten Stunde die Fehlerquote messbar an – die Produktivität hält dieses Tempo dauerhaft nicht aus', 'answer'],
                ],
              },
              {
                speaker: 'Herr König (a)',
                gender: 'male',
                de: 'Einen Moment, Frau Berger: Selbst bei gekürzter Wochenarbeitszeit bleibt doch ein riesiges Alltagsproblem. Krankenhäuser, Pflegeheime oder die Feuerwehr können am Freitag schlecht ein Schild an die Tür hängen und erst am Montag wieder öffnen!',
                marks: [
                  ['Krankenhäuser, Pflegeheime oder die Feuerwehr können am Freitag schlecht ein Schild an die Tür hängen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Dr. Berger (b)',
                gender: 'female',
                de: 'Völlig richtig, in der Daseinsvorsorge geht es nie um geschlossene Türen, sondern um kluge Schichtpläne. Genau dort stoßen aber gerade kleinere Betriebe schnell an Grenzen, weil ihnen schlicht das Geld fehlt, um zusätzliche Stellen zur Abdeckung der Lücken zu finanzieren.',
                marks: [
                  ['gerade kleinere Betriebe schnell an Grenzen, weil ihnen schlicht das Geld fehlt, um zusätzliche Stellen zur Abdeckung der Lücken zu finanzieren', 'answer'],
                ],
              },
              {
                speaker: 'Herr Aydin (c)',
                gender: 'male',
                de: 'Das Finanzierungsargument kann ich gut nachvollziehen, bei uns im Team von achtzehn Leuten war anfangs auch kein Cent für Neueinstellungen da. Unser Schlüssel war ein radikaler Blick auf unsere Zeitfresser: Allein dadurch, dass wir ausufernde Montagsbesprechungen und doppelte Papierlisten gestrichen haben, gewannen wir pro Person fast vier Stunden in der Woche.',
                marks: [
                  ['Das Finanzierungsargument kann ich gut nachvollziehen', 'trap'],
                  ['ausufernde Montagsbesprechungen und doppelte Papierlisten gestrichen haben, gewannen wir pro Person fast vier Stunden', 'answer'],
                ],
              },
              {
                speaker: 'Herr König (a)',
                gender: 'male',
                de: 'Vier Stunden allein durch weniger Bürokratie, das ist bemerkenswert! Kritiker aus den Arbeitgeberverbänden werfen allerdings noch etwas anderes ein: Erholen sich die Leute am freien fünften Tag wirklich – oder nutzen manche ihn heimlich für einen Nebenjob?',
                marks: [
                  ['oder nutzen manche ihn heimlich für einen Nebenjob', 'answer'],
                ],
              },
              {
                speaker: 'Herr Aydin (c)',
                gender: 'male',
                de: 'Bei uns im Betrieb ist mir kein einziger Fall bekannt. Die Kollegen verbringen die Zeit mit ihren Kindern, erledigen Arzttermine ohne Stress oder bilden sich weiter. Am Montag kommen alle spürbar ausgeruhter auf die Baustelle.',
                marks: [
                  ['kein einziger Fall bekannt', 'trap'],
                  ['spürbar ausgeruhter', 'clue'],
                ],
              },
              {
                speaker: 'Frau Dr. Berger (b)',
                gender: 'female',
                de: 'Die Sorge vor Nebenjobs lässt sich wissenschaftlich bisher tatsächlich kaum belegen. Größer finde ich ein anderes Risiko: Wenn der Druck wächst, dasselbe Pensum in weniger Tagen zu schaffen, verzichten manche freiwillig auf Pausen.',
                marks: [
                  ['lässt sich wissenschaftlich bisher tatsächlich kaum belegen', 'trap'],
                  ['verzichten manche freiwillig auf Pausen', 'clue'],
                ],
              },
              {
                speaker: 'Herr König (a)',
                gender: 'male',
                de: 'Heißt das am Ende, dass die Viertagewoche kein Gesetz für alle werden sollte, sondern eher ein Werkzeug im Wettbewerb um Talente?',
                marks: [
                  ['kein Gesetz für alle', 'clue'],
                ],
              },
              {
                speaker: 'Frau Dr. Berger (b)',
                gender: 'female',
                de: 'Genau so sehe ich es. Eine starre politische Vorgabe wäre unklug, aber flexible branchenspezifische Tarifmodelle werden in den kommenden Jahren deutlich zunehmen.',
                marks: [
                  ['Eine starre politische Vorgabe wäre unklug', 'clue'],
                ],
              },
              {
                speaker: 'Herr Aydin (c)',
                gender: 'male',
                de: 'Dem schließe ich mich an – jeder Betrieb muss selbst testen, was zu seinen Kunden passt, statt pauschal nein zu sagen.',
                marks: [
                  ['jeder Betrieb muss selbst testen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer berichtet, dass das neue Arbeitszeitmodell endlich wieder geeignete Bewerber angezogen hat?',
                options: [
                  { key: 'a', label: 'a', text: 'Herr König (Moderator)' },
                  { key: 'b', label: 'b', text: 'Frau Dr. Berger (Forscherin)' },
                  { key: 'c', label: 'c', text: 'Herr Aydin (Unternehmer)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rollenklischee-Falle',
                  en: 'Role-stereotype trap',
                  ne: 'पेशागत अनुमानको जाल',
                },
                evidence: 'bekommen wir plötzlich wieder qualifizierte Bewerbungen von Fachkräften, die wir vorher jahrelang vergeblich gesucht haben.',
                explain: {
                  en: 'Surprisingly for a trades company owner, Herr Aydin reports that switching to four days brought qualified skilled applicants back. Dr. Berger only comments on his point afterward.',
                  ne: 'व्यवसायी भएर पनि Herr Aydin आफैँले चार-दिने काम लागू गरेपछि बल्ल दक्ष उम्मेदवारका आवेदन आउन थालेको अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer bezweifelt, dass Arbeitstage mit zehn Stunden dauerhaft produktiv bleiben?',
                options: [
                  { key: 'a', label: 'a', text: 'Herr König (Moderator)' },
                  { key: 'b', label: 'b', text: 'Frau Dr. Berger (Forscherin)' },
                  { key: 'c', label: 'c', text: 'Herr Aydin (Unternehmer)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker-attribution check',
                  ne: 'बोल्ने मान्छे पहिचान',
                },
                evidence: 'Wenn Unternehmen einfach vierzig Stunden auf vier Zehnstundentage pressen, steigt ab der neunten Stunde die Fehlerquote messbar an',
                explain: {
                  en: 'Dr. Berger warns that cramming 40 hours into four 10-hour days causes error rates to climb after hour eight so productivity drops.',
                  ne: 'Frau Dr. Berger का अनुसार ४० घण्टालाई ४ दिनमा १०-१० घण्टा कोच्दा नवौँ घण्टापछि गल्ती बढ्छ र उत्पादकता टिक्दैन।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer wendet ein, dass Einrichtungen wie Kliniken oder Feuerwehr freitags nicht einfach schließen können?',
                options: [
                  { key: 'a', label: 'a', text: 'Herr König (Moderator)' },
                  { key: 'b', label: 'b', text: 'Frau Dr. Berger (Forscherin)' },
                  { key: 'c', label: 'c', text: 'Herr Aydin (Unternehmer)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-übersehen-Falle',
                  en: 'Overlooked-host trap',
                  ne: 'प्रस्तोतालाई बिर्सने जाल',
                },
                evidence: 'Krankenhäuser, Pflegeheime oder die Feuerwehr können am Freitag schlecht ein Schild an die Tür hängen und erst am Montag wieder öffnen!',
                explain: {
                  en: 'Candidates often ignore the host in Part 3, yet Herr König himself raises the objection about hospitals, care homes, and fire brigades.',
                  ne: 'धेरैले भाग ३ मा प्रस्तोतालाई ध्यान दिँदैनन्, तर अस्पताल र दमकल शुक्रबार बन्द गर्न मिल्दैन भन्ने तर्क Herr König आफैँले उठाउँछन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer erklärt, dass man durch das Streichen überflüssiger Sitzungen jede Woche viel Zeit sparte?',
                options: [
                  { key: 'a', label: 'a', text: 'Herr König (Moderator)' },
                  { key: 'b', label: 'b', text: 'Frau Dr. Berger (Forscherin)' },
                  { key: 'c', label: 'c', text: 'Herr Aydin (Unternehmer)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Echo-im-Nachsatz-Falle',
                  en: 'Next-speaker echo trap',
                  ne: 'अर्को मान्छेले दोहोर्‍याउने जाल',
                },
                evidence: 'Allein dadurch, dass wir ausufernde Montagsbesprechungen und doppelte Papierlisten gestrichen haben, gewannen wir pro Person fast vier Stunden in der Woche.',
                explain: {
                  en: 'Herr Aydin explains how cutting bloated Monday meetings and duplicate paper lists saved nearly four hours per person. Herr König merely repeats “Vier Stunden” in surprise afterward.',
                  ne: 'अनावश्यक सोमबारको मिटिङ र दोहोरो कागजी सूची हटाएर हप्तामा ४ घण्टा बचाएको अनुभव Herr Aydin ले सुनाउँछन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer warnt davor, dass kleinen Betrieben oft das Geld für zusätzliches Personal fehlt?',
                options: [
                  { key: 'a', label: 'a', text: 'Herr König (Moderator)' },
                  { key: 'b', label: 'b', text: 'Frau Dr. Berger (Forscherin)' },
                  { key: 'c', label: 'c', text: 'Herr Aydin (Unternehmer)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollenwechsel-Falle',
                  en: 'Swapped-role trap',
                  ne: 'भूमिका साटिने जाल',
                },
                evidence: 'Genau dort stoßen aber gerade kleinere Betriebe schnell an Grenzen, weil ihnen schlicht das Geld fehlt, um zusätzliche Stellen zur Abdeckung der Lücken zu finanzieren.',
                explain: {
                  en: 'Listeners guess the business owner (c) for budget worries, but it is researcher Frau Dr. Berger who raises the funding warning; Herr Aydin only agrees with her afterward.',
                  ne: 'बजेटको चिन्ता व्यवसायी (c) ले गर्छन् भन्ने लाग्न सक्छ, तर यो चेतावनी शोधकर्ता Frau Dr. Berger ले दिन्छिन्; Herr Aydin पछि समर्थन मात्र गर्छन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer bringt die Frage auf, ob Beschäftigte den freien fünften Tag für einen zweiten Job nutzen könnten?',
                options: [
                  { key: 'a', label: 'a', text: 'Herr König (Moderator)' },
                  { key: 'b', label: 'b', text: 'Frau Dr. Berger (Forscherin)' },
                  { key: 'c', label: 'c', text: 'Herr Aydin (Unternehmer)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Antwort-vs.-Frage-Falle',
                  en: 'Raised-by vs. answered-by trap',
                  ne: 'कसले उठायो बनाम कसले जवाफ दियो जाल',
                },
                evidence: 'Erholen sich die Leute am freien fünften Tag wirklich – oder nutzen manche ihn heimlich für einen Nebenjob?',
                explain: {
                  en: 'Herr König introduces the moonlighting concern (“Nebenjob”); both guests only respond by saying it rarely happens in practice.',
                  ne: 'पाँचौँ दिन दोस्रो जागिर (“Nebenjob”) गर्ने हो कि भन्ने प्रश्न प्रस्तोता Herr König ले उठाउँछन्; अरू दुईले त्यो खासै नदेखिएको जवाफ दिन्छन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Vortrag (2× · 10 Turns · 8 Aufgaben: 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen Fachvortrag der Arbeitspsychologin Prof. Dr. Sabine Kröger über ständige digitale Erreichbarkeit und wirksamen Digital Detox im Berufsalltag. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel und die Aufgaben 23 bis 30.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worauf richtet Prof. Dr. Kröger heute ihren Schwerpunkt?',
          options: [
            { key: 'a', label: 'a', text: 'Auf konkrete Wege zu mehr Konzentration trotz digitaler Arbeitsmittel.' },
            { key: 'b', label: 'b', text: 'Auf den vollständigen Verzicht auf Computer in Unternehmen.' },
            { key: 'c', label: 'c', text: 'Auf neue Spielregeln für soziale Netzwerke von Jugendlichen.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Guten Abend, meine Damen und Herren. In den nächsten Minuten möchte ich zeigen, wie wir trotz Messenger, E-Mail und Smartphone unsere Konzentrationsfähigkeit im Beruf schützen können – und zwar ohne den Computer aus dem Büro zu verbannen.',
                marks: [
                  ['unsere Konzentrationsfähigkeit im Beruf schützen können', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Beginnen wir mit einem erstaunlich hartnäckigen Irrtum: Viele Büroangestellte denken, ein kurzer Blick auf eine aufblinkende Nachricht koste sie höchstens fünf Sekunden. Messungen aus der Hirnforschung zeigen jedoch ein ganz anderes Bild. Nach jeder Unterbrechung braucht unser Gehirn im Schnitt fünfzehn bis zwanzig Minuten, um wieder genauso tief in eine anspruchsvolle Aufgabe einzutauchen wie zuvor.',
                marks: [
                  ['koste sie höchstens fünf Sekunden', 'trap'],
                  ['Nach jeder Unterbrechung braucht unser Gehirn im Schnitt fünfzehn bis zwanzig Minuten, um wieder genauso tief in eine anspruchsvolle Aufgabe einzutauchen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Eng damit verbunden ist der Mythos vom erfolgreichen Multitasking. Wer gleichzeitig einen Vertrag prüft und im Chat antwortet, erledigt die beiden Aufgaben keineswegs parallel. Tatsächlich springt die Aufmerksamkeit extrem rasch hin und her, was wertvolle mentale Energie verbraucht und die Zahl kleiner Flüchtigkeitsfehler nach oben treibt.',
                marks: [
                  ['erledigt die beiden Aufgaben keineswegs parallel', 'clue'],
                  ['springt die Aufmerksamkeit extrem rasch hin und her', 'answer'],
                  ['Zahl kleiner Flüchtigkeitsfehler nach oben treibt', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Noch überraschender fiel ein bekanntes Laborexperiment mit Studierenden und Berufstätigen aus. Die Teilnehmenden mussten knifflige Denkaufgaben lösen, während ihr Smartphone lautlos und mit dem Display nach unten direkt neben der Tastatur lag. Allein die sichtbare Nähe des ausgeschalteten oder stummen Geräts verringerte die Leistung des Arbeitsgedächtnisses deutlich gegenüber der Gruppe, deren Handys im Nebenraum lagen.',
                marks: [
                  ['lautlos und mit dem Display nach unten', 'trap'],
                  ['Allein die sichtbare Nähe des ausgeschalteten oder stummen Geräts verringerte die Leistung des Arbeitsgedächtnisses deutlich', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Angesichts dieser Befunde buchen manche erschöpfte Menschen eine komplette Woche „Digital Detox“ in einem Berghotel ohne WLAN. Kurzfristig fühlt sich so eine Auszeit wunderbar erholsam an. Für den beruflichen Alltag löst sie das Problem aber selten nachhaltig, weil am ersten Montag zurück im Büro innerhalb weniger Stunden sämtliche alten Reflexe und Dauermeldungen wiederkehren.',
                marks: [
                  ['Kurzfristig fühlt sich so eine Auszeit wunderbar erholsam an', 'trap'],
                  ['weil am ersten Montag zurück im Büro innerhalb weniger Stunden sämtliche alten Reflexe und Dauermeldungen wiederkehren', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Was wirkt im Arbeitsalltag also wirklich? Ein erstaunlich wirksamer erster Hebel ist der Umgang mit dem E-Mail-Postfach. Statt das Programm den ganzen Tag geöffnet im Hintergrund laufen zu lassen, sollten wir Nachrichten zu zwei oder drei festen Zeitfenstern gebündelt bearbeiten – zum Beispiel um neun, um dreizehn und um sechzehn Uhr.',
                marks: [
                  ['das Programm den ganzen Tag geöffnet im Hintergrund laufen zu lassen', 'trap'],
                  ['Nachrichten zu zwei oder drei festen Zeitfenstern gebündelt bearbeiten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Allerdings stößt individuelle Disziplin schnell an Grenzen, wenn die Unternehmenskultur nicht mitzieht. Wer als Einziger im Team den Chat stummschaltet, befürchtet rasch, als unkollegial oder langsam wahrgenommen zu werden. Deshalb sind verbindliche Teamabsprachen weit wirksamer als gute Vorsätze einzelner Personen.',
                marks: [
                  ['befürchtet rasch, als unkollegial oder langsam wahrgenommen zu werden', 'clue'],
                  ['Deshalb sind verbindliche Teamabsprachen weit wirksamer als gute Vorsätze einzelner Personen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Wie gut das funktionieren kann, zeigt das Praxisbeispiel einer mittelständischen Versicherungsgesellschaft in Hannover. Dort wurden tägliche „Fokus-Vormittage“ zwischen acht Uhr dreißig und elf Uhr ohne interne Chats und Besprechungen eingeführt. Innerhalb eines halben Jahres gingen kostspielige Bearbeitungsfehler spürbar zurück, und auch die Überstunden sanken um fast ein Fünftel.',
                marks: [
                  ['tägliche „Fokus-Vormittage“', 'clue'],
                  ['gingen kostspielige Bearbeitungsfehler spürbar zurück, und auch die Überstunden sanken um fast ein Fünftel', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Manche fürchteten vor diesem Versuch, dass Kunden sich über längere Wartezeiten beschweren würden. Das Gegenteil trat ein: Weil dringende Telefonnummern weiterhin besetzt blieben, erhielten Kunden nachmittags sogar gründlichere und schnellere Antworten.',
                marks: [
                  ['dass Kunden sich über längere Wartezeiten beschweren würden', 'trap'],
                  ['gründlichere und schnellere Antworten', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kröger',
                gender: 'female',
                de: 'Zum Abschluss möchte ich Ihnen keinen radikalen Technikverzicht mitgeben, sondern eine kleine, realistische Regel: Suchen Sie sich ab morgen genau eine klare Grenze aus – etwa handyfreie Mahlzeiten oder ein konsequentes Abschalten beruflicher Kanäle ab neunzehn Uhr – und halten Sie diese Gewohnheit vier Wochen lang durch. Vielen Dank für Ihre Aufmerksamkeit!',
                marks: [
                  ['keinen radikalen Technikverzicht', 'trap'],
                  ['genau eine klare Grenze aus – etwa handyfreie Mahlzeiten oder ein konsequentes Abschalten beruflicher Kanäle ab neunzehn Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Warum schaden kurze Push-Nachrichten der Konzentration laut Prof. Dr. Kröger so stark?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die Rückkehr zur ursprünglichen Aufgabe sehr viel Zeit kostet.' },
                  { key: 'b', label: 'b', text: 'Weil das Lesen einzelner Kurznachrichten meist länger als fünf Minuten dauert.' },
                  { key: 'c', label: 'c', text: 'Weil die akustischen Signale das Gehör dauerhaft überlasten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlen-Verwechslungs-Falle',
                  en: 'Misplaced-number trap',
                  ne: 'संख्या मिसाउने जाल',
                },
                evidence: 'Nach jeder Unterbrechung braucht unser Gehirn im Schnitt fünfzehn bis zwanzig Minuten, um wieder genauso tief in eine anspruchsvolle Aufgabe einzutauchen wie zuvor.',
                explain: {
                  en: 'A glance may take five seconds, not five minutes (b), and hearing damage (c) is never mentioned. The real cost is the 15–20 minutes your brain needs to regain deep focus.',
                  ne: 'म्यासेज हेर्न ५ मिनेट होइन ५ सेकेन्ड मात्र लाग्छ, तर ध्यान भंग भएपछि फेरि गहिरो काममा फर्किन दिमागलाई १५–२० मिनेट लाग्छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Was stellt die Referentin über das sogenannte Multitasking klar?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit ausreichend Übung lassen sich zwei schwere Aufgaben problemlos parallel lösen.' },
                  { key: 'b', label: 'b', text: 'Es spart im Büroalltag zwar Energie, senkt aber die Arbeitsgeschwindigkeit.' },
                  { key: 'c', label: 'c', text: 'Das Gehirn wechselt dabei lediglich sehr schnell zwischen den Aufgaben hin und her.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Mythos-vs.-Fakt-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम बनाम तथ्यको जाल',
                },
                evidence: 'Tatsächlich springt die Aufmerksamkeit extrem rasch hin und her, was wertvolle mentale Energie verbraucht',
                explain: {
                  en: 'She debunks true parallel processing (“keineswegs parallel”) and explains that attention jumps rapidly back and forth, draining mental energy and raising errors.',
                  ne: 'एकैसाथ दुई गम्भीर काम हुँदैनन् (“keineswegs parallel”); दिमाग केवल छिटो-छिटो यताउता उफ्रिन्छ र मानसिक ऊर्जा खेर जान्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was ergab das Laborexperiment mit den umgedrehten Smartphones auf dem Tisch?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur klingelnde Geräte störten die Denkaufgaben der Teilnehmenden.' },
                  { key: 'b', label: 'b', text: 'Bereits die sichtbare Anwesenheit des stummen Handys minderte die Merkleistung.' },
                  { key: 'c', label: 'c', text: 'Studierende schnitten im Test deutlich besser ab als Berufstätige.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Detail-Verzerrungs-Falle',
                  en: 'Detail-distortion trap',
                  ne: 'विवरण बंग्याउने जाल',
                },
                evidence: 'Allein die sichtbare Nähe des ausgeschalteten oder stummen Geräts verringerte die Leistung des Arbeitsgedächtnisses deutlich',
                explain: {
                  en: 'Even silent, face-down phones reduced working-memory scores compared to phones kept in another room. No comparison between students and workers (c) is stated.',
                  ne: 'साइलेन्ट गरेर घोप्टो पारेको फोन नजिक देखिनुले नै काम गर्ने स्मरणशक्ति घटायो; विद्यार्थी र जागिरेको तुलना पाठमा छैन।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Warum lösen einwöchige Offline-Urlaube den digitalen Stress im Beruf laut Vortrag meist nicht dauerhaft?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil nach der Rückkehr ins Büro sofort wieder die alten Gewohnheiten einsetzen.' },
                  { key: 'b', label: 'b', text: 'Weil sich die meisten Urlauber ohne WLAN schon am zweiten Tag langweilen.' },
                  { key: 'c', label: 'c', text: 'Weil solche Angebote für normale Beschäftigte finanziell unbezahlbar sind.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zwar-aber-Wende',
                  en: 'Short-term vs. long-term pivot',
                  ne: 'क्षणिक फाइदापछि आउने मोड',
                },
                evidence: 'weil am ersten Montag zurück im Büro innerhalb weniger Stunden sämtliche alten Reflexe und Dauermeldungen wiederkehren.',
                explain: {
                  en: 'She acknowledges offline mountain retreats feel refreshing short-term, yet on Monday morning back at work all old notification habits bounce right back.',
                  ne: 'एक हप्ताको अफलाइन बिदा छोटो समयलाई रमाइलो भए पनि सोमबार अफिस फर्किनेबित्तिकै पुराना बानी र नोटिफिकेसन फेरि सुरु हुन्छन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wie sollte man nach Empfehlung von Prof. Dr. Kröger mit geschäftlichen E-Mails umgehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie nur noch einmal am späten Nachmittag vor Feierabend beantworten.' },
                  { key: 'b', label: 'b', text: 'Das Postfach offen lassen, aber alle Hinweistöne ausschalten.' },
                  { key: 'c', label: 'c', text: 'Nachrichten gesammelt in wenigen festgelegten Zeitfenstern pro Tag bearbeiten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Teilrichtige-Regel-Falle',
                  en: 'Half-right routine trap',
                  ne: 'आधा मिल्ने नियमको जाल',
                },
                evidence: 'sollten wir Nachrichten zu zwei oder drei festen Zeitfenstern gebündelt bearbeiten – zum Beispiel um neun, um dreizehn und um sechzehn Uhr.',
                explain: {
                  en: 'She explicitly advises AGAINST leaving the inbox open all day (b) and recommends batching emails in 2–3 fixed daily slots (e.g., 9:00, 13:00, 16:00), not just once late in the day (a).',
                  ne: 'इनबक्स दिनभरि खुला नराखी (b गलत) दिनमा २–३ वटा निश्चित समय (जस्तै ९, १ र ४ बजे) तोकेर इमेल हेर्न सुझाव दिइएको छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Weshalb sind gemeinsame Regeln im Team laut Referentin wichtiger als persönliche Disziplin?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die IT-Abteilung sonst keine Filter auf dem Server einrichten darf.' },
                  { key: 'b', label: 'b', text: 'Weil Einzelne sonst befürchten, durch Stummschalten negativ aufzufallen.' },
                  { key: 'c', label: 'c', text: 'Weil Vorgesetzte individuelle Pausen sonst rechtlich verbieten können.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erfindungs-Falle',
                  en: 'Invented-policy trap',
                  ne: 'काल्पनिक नियमको जाल',
                },
                evidence: 'Wer als Einziger im Team den Chat stummschaltet, befürchtet rasch, als unkollegial oder langsam wahrgenommen zu werden.',
                explain: {
                  en: 'Neither IT servers nor legal bans are mentioned. Solo muting fails because one person fears seeming slow or unhelpful without shared team norms.',
                  ne: 'IT सर्भर वा कानुनी प्रतिबन्धको कुरा छैन; एक्लैले च्याट म्युट गर्दा अरूले अल्छी वा असहयोगी ठान्लान् भन्ने डर हुने भएकाले टिम नियम चाहिन्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welches Ergebnis brachte die Einführung der „Fokus-Vormittage“ bei der Versicherung in Hannover?',
                options: [
                  { key: 'a', label: 'a', text: 'Sowohl die Fehlerquote als auch die Zahl der Überstunden sanken deutlich.' },
                  { key: 'b', label: 'b', text: 'Viele Kunden beschwerten sich über schlechtere telefonische Erreichbarkeit.' },
                  { key: 'c', label: 'c', text: 'Die Mitarbeitenden mussten alle internen Meetings auf das Wochenende legen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Befürchtung-vs.-Realität-Falle',
                  en: 'Fear-vs.-outcome trap',
                  ne: 'डर बनाम वास्तविक नतिजाको जाल',
                },
                evidence: 'Innerhalb eines halben Jahres gingen kostspielige Bearbeitungsfehler spürbar zurück, und auch die Überstunden sanken um fast ein Fünftel.',
                explain: {
                  en: 'Customer complaints were only a pre-trial fear that turned out false (“Das Gegenteil trat ein”). The actual gains were fewer costly errors and nearly 20% less overtime.',
                  ne: 'ग्राहक रिसाउँछन् भन्ने डर मात्र थियो, उल्टो राम्रो जवाफ पाए; वास्तविक नतिजामा महँगा गल्ती र ओभरटाइम दुवै घटे।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welchen abschließenden Rat gibt Prof. Dr. Kröger ihrem Publikum mit auf den Weg?',
                options: [
                  { key: 'a', label: 'a', text: 'Private Smartphones für mindestens einen Monat komplett abzuschaffen.' },
                  { key: 'b', label: 'b', text: 'Jede Woche eine andere Digital-Detox-Methode auszuprobieren.' },
                  { key: 'c', label: 'c', text: 'Eine einzige überschaubare Offline-Regel konsequent vier Wochen lang einzuüben.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Extrem-Falle',
                  en: 'All-or-nothing extreme trap',
                  ne: 'अतिवादी विकल्पको जाल',
                },
                evidence: 'Suchen Sie sich ab morgen genau eine klare Grenze aus – etwa handyfreie Mahlzeiten oder ein konsequentes Abschalten beruflicher Kanäle ab neunzehn Uhr – und halten Sie diese Gewohnheit vier Wochen lang durch.',
                explain: {
                  en: 'She explicitly advises against radical tech bans (“keinen radikalen Technikverzicht”). Instead, pick ONE concrete boundary and stick to it consistently for four weeks.',
                  ne: 'उनले पूरै प्रविधि त्याग्न होइन, बरु एउटै सानो स्पष्ट सीमा (जस्तै खाने बेला फोन नचलाउने वा साँझ ७ बजे अफ गर्ने) ४ हप्ता लगातार अभ्यास गर्न सुझाउँछिन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL LESEN · 65 Minuten · 5 Teile · 30 Aufgaben (1–30)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Vier Standpunkte (4 Blogbeiträge a–d · Items 1–9)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vier Standpunkte',
        suggestedMin: 18,
        directionsDe:
          'Sie lesen in einem Berufsforum vier Blogbeiträge (a–d) zum Thema „Künstliche Intelligenz im Büroalltag“. Welche Person (a, b, c oder d) äußert welche Ansicht? Sie können jeden Buchstaben mehrmals wählen. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person erstellt mithilfe von KI erste Gliederungen für Werbetexte?',
          options: [
            { key: 'a', label: 'a', text: 'Katrin' },
            { key: 'b', label: 'b', text: 'Lakshmi' },
            { key: 'c', label: 'c', text: 'Bernd' },
            { key: 'd', label: 'd', text: 'Samira' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Künstliche Intelligenz im Büroalltag',
            cards: [
              {
                key: 'a',
                title: 'Katrin (34, Marketing-Redakteurin)',
                de: 'In unserer Agentur nutze ich KI-Textprogramme fast täglich, etwa um erste Gliederungen für Newsletter oder Ideen für kurze Kampagnen zu sammeln. Bei lästigen Routineentwürfen spart mir das locker mehrere Stunden pro Woche. Trotzdem übernehme ich keinen Absatz unbearbeitet: Ohne menschliches Feingefühl klingen die Formulierungen merkwürdig austauschbar und glattgebügelt, als kämen alle Marken aus derselben Schablone. Was mir langfristig echte Sorgen bereitet, betrifft unseren Nachwuchs. Wenn Berufseinsteiger schon ihre ersten Texte fast nur noch generieren lassen, üben sie das präzise Formulieren nie von Grund auf – und können später gar nicht mehr beurteilen, ob ein Entwurf wirklich überzeugt.',
                marks: [
                  ['erste Gliederungen für Newsletter', 'clue'],
                  ['Ohne menschliches Feingefühl klingen die Formulierungen merkwürdig austauschbar und glattgebügelt', 'answer'],
                  ['Wenn Berufseinsteiger schon ihre ersten Texte fast nur noch generieren lassen, üben sie das präzise Formulieren nie von Grund auf', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (29, Projektkoordinatorin in einer IT-Beratung)',
                de: 'Als unsere Geschäftsleitung letztes Jahr erste KI-Assistenten testete, stand ich dem Hype ehrlich gesagt sehr skeptisch gegenüber und habe die Werkzeuge monatelang ignoriert. Meine Meinung hat sich erst geändert, als ich ein internationales Softwareprojekt mit Partnern aus drei Ländern übernahm: Für das Zusammenfassen englischer Protokolle und das strukturierte Übersetzen technischer Anforderungen ist die Technik eine riesige Entlastung. Entscheidend bleibt für mich aber ein strenger Datenschutz. Ich gebe niemals Kundennamen oder Vertragsdetails in offene Webdienste ein. Genau deshalb fordere ich von Arbeitgebern verbindliche Richtlinien für den Umgang mit vertraulichen Daten, statt die Verantwortung stillschweigend auf einzelne Mitarbeitende abzuwälzen.',
                marks: [
                  ['stand ich dem Hype ehrlich gesagt sehr skeptisch gegenüber', 'answer'],
                  ['Meine Meinung hat sich erst geändert', 'clue'],
                  ['strukturierte Übersetzen technischer Anforderungen', 'answer'],
                  ['fordere ich von Arbeitgebern verbindliche Richtlinien für den Umgang mit vertraulichen Daten', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Bernd (52, Sachbearbeiter in der öffentlichen Verwaltung)',
                de: 'Seit dem Frühjahr setzt unsere Behörde ein automatisiertes System ein, das eingehende Anträge vorsortiert und fehlende Anlagen markiert. Auf dem Papier klang das nach spürbarer Entlastung. In der Praxis bleiben jedoch sämtliche komplizierten Sonderfälle an uns hängen, während die Hausleitung gleichzeitig die monatlichen Fallzahlen hochgesetzt hat – unter dem Strich hetzen wir heute mehr als früher. Besonders ärgert mich, wie wenig Rücksicht auf langjährige Beschäftigte genommen wird. Statt eines dreißigminütigen Werbevideos bräuchten gerade ältere Kolleginnen und Kollegen praxisnahe Schulungen in kleinen Gruppen, damit niemand das Gefühl bekommt, technisch abgehängt zu werden.',
                marks: [
                  ['während die Hausleitung gleichzeitig die monatlichen Fallzahlen hochgesetzt hat', 'answer'],
                  ['bräuchten gerade ältere Kolleginnen und Kollegen praxisnahe Schulungen in kleinen Gruppen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Samira (41, Teamleiterin im Kundenservice)',
                de: 'In unserem Servicecenter beantwortet seit Herbst ein KI-Assistent wiederkehrende Standardfragen zu Lieferzeiten und Rechnungen. Anfangs herrschte im Team große Unruhe, weil etliche Mitarbeitende fürchteten, ihre Stellen könnten bald wegrationalisiert werden. Heute ist die Stimmung völlig anders: Durch die Entlastung bei Routinetickets haben meine Leute endlich wieder die Ruhe für ausführliche, einfühlsame Telefonate mit verärgerten Kunden. Leicht war die Einführung trotzdem nicht. Bevor das Programm überhaupt sinnvoll arbeiten konnte, mussten wir drei Monate lang unsere veralteten internen Datenbanken aufräumen und widersprüchliche Produktinfos korrigieren – ohne saubere Datenbasis liefert selbst die beste KI nur Unsinn.',
                marks: [
                  ['weil etliche Mitarbeitende fürchteten, ihre Stellen könnten bald wegrationalisiert werden', 'answer'],
                  ['endlich wieder die Ruhe für ausführliche, einfühlsame Telefonate mit verärgerten Kunden', 'answer'],
                  ['mussten wir drei Monate lang unsere veralteten internen Datenbanken aufräumen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Für welche Person war vor dem erfolgreichen KI-Einsatz zunächst eine gründliche Pflege alter Firmendaten nötig?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Daten-Verwechslungs-Falle (Datenschutz vs. Datenbasis)',
              en: 'Data-topic confusion trap (privacy vs. databases)',
              ne: 'डाटा सुरक्षा र डाटाबेस सफाइ झुक्किने जाल',
            },
            evidence: 'Bevor das Programm überhaupt sinnvoll arbeiten konnte, mussten wir drei Monate lang unsere veralteten internen Datenbanken aufräumen',
            explain: {
              en: 'Lakshmi (b) talks about data privacy (“Datenschutz”), NOT cleaning old data. Samira (d) spent three months cleaning outdated internal databases before her AI tool worked properly.',
              ne: 'Lakshmi (b) ले डाटा गोपनीयताको कुरा गर्छिन्, पुरानो डाटा सुधार्ने होइन। Samira (d) को टिमले ३ महिना पुरानो डाटाबेस सफा गरेपछि मात्र AI ले सही काम गर्‍यो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer befürchtet, dass junge Berufstätige wichtige sprachliche Grundfertigkeiten nicht mehr richtig erlernen?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Altersgruppen-Falle (Nachwuchs vs. Ältere)',
              en: 'Age-group swap trap (juniors vs. older staff)',
              ne: 'उमेर समूह साटिने जाल (नयाँ बनाम पुराना)',
            },
            evidence: 'Wenn Berufseinsteiger schon ihre ersten Texte fast nur noch generieren lassen, üben sie das präzise Formulieren nie von Grund auf',
            explain: {
              en: 'Bernd (c) worries about older colleagues getting left behind, whereas Katrin (a) worries that young newcomers (“Nachwuchs / Berufseinsteiger”) never practice writing cleanly from scratch.',
              ne: 'Bernd (c) पुराना कर्मचारीको चिन्ता गर्छन्, तर Katrin (a) नयाँ प्रवेश गर्नेहरूले मौलिक लेखन सीप नै सिक्दैनन् भनेर डराउँछिन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer beklagt, dass die Führungsebene trotz der neuen Software höhere Arbeitspensen verlangt?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Paraphrase-Erkennung (Fallzahlen)',
              en: 'Paraphrase match (“Fallzahlen hochgesetzt”)',
              ne: 'समानार्थी पहिचान (“Fallzahlen hochgesetzt”)',
            },
            evidence: 'während die Hausleitung gleichzeitig die monatlichen Fallzahlen hochgesetzt hat – unter dem Strich hetzen wir heute mehr als früher.',
            explain: {
              en: 'Bernd (c) explains that management raised monthly case targets (“monatlichen Fallzahlen hochgesetzt”), leaving staff rushing more than before.',
              ne: 'Bernd (c) का अनुसार कार्यालय प्रमुखले मासिक केस संख्या बढाएका छन्, जसले गर्दा पहिलेभन्दा झन् हतार बढेको छ।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer verlangt klare betriebliche Vorgaben, damit sensible Informationen geschützt bleiben?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Synonym-Brücke (Vorgaben = Richtlinien)',
              en: 'Synonym bridge (“Vorgaben” = “Richtlinien”)',
              ne: 'समानार्थी जडान (“Vorgaben” = “Richtlinien”)',
            },
            evidence: 'Genau deshalb fordere ich von Arbeitgebern verbindliche Richtlinien für den Umgang mit vertraulichen Daten',
            explain: {
              en: 'Lakshmi (b) refuses to enter client names into public tools and calls on employers to issue binding guidelines (“verbindliche Richtlinien”) for confidential data.',
              ne: 'Lakshmi (b) गोप्य जानकारी सुरक्षित राख्न कम्पनीले स्पष्ट र बाध्यकारी नियम (“verbindliche Richtlinien”) बनाउनुपर्छ भन्छिन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer berichtet, dass Kolleginnen und Kollegen anfangs Angst um ihre Arbeitsplätze hatten?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Stimmungs-Falle (Unruhe vs. Ärger)',
              en: 'Mood-confusion trap (layoff fear vs. frustration)',
              ne: 'जागिर गुम्ने डर बनाम असन्तुष्टिको जाल',
            },
            evidence: 'Anfangs herrschte im Team große Unruhe, weil etliche Mitarbeitende fürchteten, ihre Stellen könnten bald wegrationalisiert werden.',
            explain: {
              en: 'Bernd (c) feels stressed by quotas, not job cuts. Samira (d) directly reports early anxiety that positions might be eliminated (“wegrationalisiert werden”).',
              ne: 'Bernd (c) कामको चापबाट दिक्क छन्, तर जागिर कटौतीको डर सुरुमा Samira (d) को टिममा देखिएको थियो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer findet, dass maschinell erstellte Texte ohne Überarbeitung zu gleichförmig wirken?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bildsprache-Paraphrase (Schablone)',
              en: 'Idiom-to-plain paraphrase (“Schablone”)',
              ne: 'रूपकको सरल रूपान्तरण (“Schablone”)',
            },
            evidence: 'Ohne menschliches Feingefühl klingen die Formulierungen merkwürdig austauschbar und glattgebügelt, als kämen alle Marken aus derselben Schablone.',
            explain: {
              en: 'Katrin (a) never publishes raw AI drafts because they sound interchangeable and overly polished (“austauschbar und glattgebügelt”), as if stamped from one mold.',
              ne: 'Katrin (a) का अनुसार मानवीय सम्पादनबिना AI का लेख एउटै साँचाबाट निस्केका जस्ता उस्तै र नीरस (“austauschbar”) सुनिन्छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer wünscht sich für erfahrene Mitarbeitende deutlich bessere praktische Weiterbildungen?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Umschreibungs-Falle (erfahren = langjährig)',
              en: 'Paraphrase match (“langjährige Beschäftigte”)',
              ne: 'समानार्थी मिलान (“langjährige Beschäftigte”)',
            },
            evidence: 'Statt eines dreißigminütigen Werbevideos bräuchten gerade ältere Kolleginnen und Kollegen praxisnahe Schulungen in kleinen Gruppen',
            explain: {
              en: 'Bernd (c) criticizes a short promo video and calls for practical small-group training especially for older, long-serving staff.',
              ne: 'Bernd (c) ले ३० मिनेटको भिडियोको सट्टा अनुभवी तथा पुराना कर्मचारीलाई सानो समूहमा व्यावहारिक तालिम दिनुपर्ने माग गर्छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer hat eine ursprünglich ablehnende Haltung durch positive Erfahrungen in mehrsprachigen Projekten revidiert?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Meinungswechsel-Falle (eigenes Ich vs. Team)',
              en: 'Personal-change vs. team-change trap',
              ne: 'व्यक्तिगत धारणा परिवर्तन बनाम टिमको धारणा जाल',
            },
            evidence: 'stand ich dem Hype ehrlich gesagt sehr skeptisch gegenüber und habe die Werkzeuge monatelang ignoriert. Meine Meinung hat sich erst geändert, als ich ein internationales Softwareprojekt mit Partnern aus drei Ländern übernahm',
            explain: {
              en: 'Samira’s team changed its mood, but Lakshmi (b) personally reversed her own skepticism after seeing how well AI summarized and translated specs across three countries.',
              ne: 'Samira को टिमको माहौल फेरिएको हो, तर बहुभाषिक अन्तर्राष्ट्रिय प्रोजेक्टपछि आफ्नो सुरुवाती शंका बदल्ने व्यक्ति Lakshmi (b) हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer stellt fest, dass durch die Automatisierung mehr Zeit für anspruchsvolle Kundengespräche bleibt?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi' },
              { key: 'c', label: 'c', text: 'Bernd' },
              { key: 'd', label: 'd', text: 'Samira' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Zeitersparnis-Falle (Texte vs. Gespräche)',
              en: 'Time-savings mismatch trap',
              ne: 'समय बचतको फरक उपयोग जाल',
            },
            evidence: 'Durch die Entlastung bei Routinetickets haben meine Leute endlich wieder die Ruhe für ausführliche, einfühlsame Telefonate mit verärgerten Kunden.',
            explain: {
              en: 'Katrin (a) saves time on marketing drafts, whereas Samira (d) notes that handing routine tickets to AI gave her agents time for deeper, empathetic phone calls with upset customers.',
              ne: 'Katrin (a) ले लेखनमा समय बचाउँछिन्, तर नियमित प्रश्न AI ले हेर्दा रिसाएका ग्राहकसँग शान्त भएर लामो कुरा गर्ने समय Samira (d) को टिमले पाएको छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Sätze einfügen (Artikel mit [10]–[15] + 8 Sätze a–h)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Sätze einfügen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer Wirtschaftszeitschrift einen Artikel über Coworking-Spaces in ländlichen Regionen. Welcher Satz (a–h) passt in welche Lücke ([10]–[15])? Zwei Sätze passen nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel (Prinzip): Achten Sie auf Verweiswörter vor und nach der Lücke („dieses Problem“ → „Deshalb“).',
          answer: 'Verweiswörter prüfen',
        },
        documents: [
          {
            docType: 'article',
            header: 'Coworking auf dem Land: Warum Dorfbüros ganze Regionen beleben',
            subhead: 'Wie Gemeinschaftsbüros fernab der Metropolen Pendelzeiten verkürzen und Ortskerne retten',
            paragraphs: [
              {
                de: 'Jahrelang galten Coworking-Spaces als typisches Phänomen großer Szeneviertel in Berlin, Hamburg oder München, wo Start-ups zwischen Kaffeeröstereien und Galerien arbeiteten. Inzwischen entsteht jedoch ein bemerkenswerter Gegentrend in Kleinstädten und Dörfern. Immer mehr Berufstätige ziehen wegen steigender Großstadtmieten ins Umland, arbeiten aber weiterhin für weit entfernte Unternehmen. [10] Ein vollwertiges Arbeitszimmer lässt sich in vielen Wohnungen zudem kaum einrichten, sodass der Wunsch nach einem professionellen Arbeitsplatz vor Ort rasant wächst.',
                marks: [
                  ['wegen steigender Großstadtmieten ins Umland', 'clue'],
                  ['weiterhin für weit entfernte Unternehmen', 'clue'],
                  ['Ein vollwertiges Arbeitszimmer lässt sich in vielen Wohnungen zudem kaum einrichten', 'clue'],
                ],
              },
              {
                de: 'Genau diese Lücke füllen sogenannte Dorfbüros, die oft an überraschenden Orten eröffnet werden. Viele Gemeinden kämpfen seit Jahrzehnten damit, dass alte Bahnhöfe, ehemalige Postfilialen oder kleine Grundschulen im Ortskern ungenutzt verfallen. [11] Nach einem behutsamen Umbau ziehen dort statt Aktenordnern plötzlich höhenverstellbare Schreibtische, schnelles WLAN und abschließbare Telefonboxen ein.',
                marks: [
                  ['alte Bahnhöfe, ehemalige Postfilialen oder kleine Grundschulen im Ortskern ungenutzt verfallen', 'clue'],
                  ['Nach einem behutsamen Umbau ziehen dort', 'answer'],
                ],
              },
              {
                de: 'Für die Nutzerinnen und Nutzer bedeutet das neue Angebot weit mehr als nur einen ruhigen Stuhl und einen funktionsfähigen Drucker. Wer monatelang allein in den eigenen vier Wänden arbeitet, verliert leicht den sozialen Anschluss und die klare Trennung zwischen Arbeit und Feierabend. [12] Beim gemeinsamen Mittagessen entstehen nicht selten spontane Kooperationen zwischen Programmierern, Übersetzerinnen und lokalen Handwerksbetrieben.',
                marks: [
                  ['verliert leicht den sozialen Anschluss und die klare Trennung zwischen Arbeit und Feierabend', 'clue'],
                  ['Beim gemeinsamen Mittagessen entstehen nicht selten spontane Kooperationen', 'answer'],
                ],
              },
              {
                de: 'Doch die positiven Folgen enden nicht an der Eingangstür des Gemeinschaftsbüros. Wer früher frühmorgens mit dem Auto in die nächste Großstadt fuhr, kaufte auch dort ein und kehrte erst nach Ladenschluss in sein Heimatdorf zurück. [13] In mehreren Modellgemeinden konnten kleine Bäckereien, Buchhandlungen und Mittagstische dadurch ihre Umsätze spürbar stabilisieren und tagsüber wieder mehr Leben auf den Marktplatz bringen.',
                marks: [
                  ['kaufte auch dort ein und kehrte erst nach Ladenschluss in sein Heimatdorf zurück', 'clue'],
                  ['kleine Bäckereien, Buchhandlungen und Mittagstische dadurch ihre Umsätze spürbar stabilisieren', 'answer'],
                ],
              },
              {
                de: 'Trotz aller Euphorie zeigt die Praxis, dass ein ländliches Coworking-Projekt kein Selbstläufer ist. Die höchste Hürde liegt häufig in der technischen Infrastruktur, denn abgelegene Ortsteile warten mancherorts noch immer auf einen stabilen Glasfaseranschluss. [14] Selbst das gemütlichste Fachwerkhaus bleibt leer, sobald während einer wichtigen Kundenpräsentation regelmäßig die Leitung abbricht.',
                marks: [
                  ['abgelegene Ortsteile warten mancherorts noch immer auf einen stabilen Glasfaseranschluss', 'clue'],
                  ['sobald während einer wichtigen Kundenpräsentation regelmäßig die Leitung abbricht', 'answer'],
                ],
              },
              {
                de: 'Auch die Finanzierung verlangt von den Betreibern einen langen Atem, da die Auslastung in den ersten zwölf Monaten selten alle Miet- und Heizkosten deckt. Einige Bundesländer unterstützen Neugründungen daher mit gezielten Anschubprogrammen für Ausstattung und Beratung. [15] Viele erfolgreiche Standorte kombinieren deshalb flexible Tageskarten mit festen Firmenkontingenten oder vermieten ihre Seminarräume abends an örtliche Vereine.',
                marks: [
                  ['unterstützen Neugründungen daher mit gezielten Anschubprogrammen', 'clue'],
                  ['kombinieren deshalb flexible Tageskarten mit festen Firmenkontingenten oder vermieten ihre Seminarräume abends an örtliche Vereine', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Bleiben die Pendler hingegen im Ort, geben sie ihr Geld für Frühstück, Besorgungen und Dienstleistungen wieder direkt vor der Haustür aus.',
              },
              {
                key: 'b',
                de: 'Diese leer stehenden Gebäude bieten oft genau die zentrale Lage und den Charme, die ein lebendiger Treffpunkt braucht.',
              },
              {
                key: 'c',
                de: 'Deshalb errichten internationale Technologiekonzerne neuerdings wieder gläserne Hochhäuser direkt an den Autobahnkreuzen.',
              },
              {
                key: 'd',
                de: 'Auf Dauer müssen sich die Häuser allerdings ohne staatliche Zuschüsse selbst tragen und verlässliche Einnahmen erwirtschaften.',
              },
              {
                key: 'e',
                de: 'Wer jeden Morgen neunzig Minuten im Stau steht, sucht daher bald nach einer alltagstauglichen Alternative zum täglichen Pendeln.',
              },
              {
                key: 'f',
                de: 'Ohne eine solche verlässliche Datenverbindung lassen sich Berufstätige mit häufigen Videokonferenzen jedoch kaum dauerhaft gewinnen.',
              },
              {
                key: 'g',
                de: 'Aus diesem Grund verbieten fast alle deutschen Arbeitgeber ihren Teams inzwischen strikt jede Tätigkeit außerhalb der Zentrale.',
              },
              {
                key: 'h',
                de: 'Anders als am heimischen Küchentisch trifft man im Dorfbüro täglich auf Menschen aus ganz unterschiedlichen Branchen.',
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
            answer: 'e',
            trapTag: {
              de: 'Ursache-Folge-Brücke (Pendeln → zudem)',
              en: 'Cause-effect bridge (“daher” → “zudem”)',
              ne: 'कारण-परिणाम जडान (“daher” → “zudem”)',
            },
            evidence: 'arbeiten aber weiterhin für weit entfernte Unternehmen. [10] Ein vollwertiges Arbeitszimmer lässt sich in vielen Wohnungen zudem kaum einrichten',
            explain: {
              en: 'Sentence e picks up working for distant employers (90-minute traffic jams → seeking an alternative to commuting), and “zudem” right after [10] adds a second reason (no home office room).',
              ne: 'वाक्य e ले टाढाको अफिस जान दैनिक ट्राफिकमा फस्ने समस्या जोड्दै विकल्प खोज्ने कारण दिन्छ, अनि [10] पछिको “zudem” ले दोस्रो कारण (घरमा काम गर्ने कोठा नहुनु) थप्छ।',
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
            answer: 'b',
            trapTag: {
              de: 'Demonstrativ-Referenz (Diese leer stehenden Gebäude)',
              en: 'Pointer-phrase match (“Diese leer stehenden Gebäude”)',
              ne: 'संकेत शब्द मिलान (“Diese leer stehenden Gebäude”)',
            },
            evidence: 'alte Bahnhöfe, ehemalige Postfilialen oder kleine Grundschulen im Ortskern ungenutzt verfallen. [11] Nach einem behutsamen Umbau ziehen dort',
            explain: {
              en: '“Diese leer stehenden Gebäude” in b refers straight back to the unused stations, post offices, and schools before [11], and sets up “Nach einem behutsamen Umbau ziehen dort” right after.',
              ne: 'वाक्य b को “Diese leer stehenden Gebäude” ले [11] अघिका खाली स्टेशन, हुलाक र स्कुललाई सिधै जनाउँछ र त्यसपछिको मर्मत (“Umbau”) सँग जोडिन्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Kontrast-Brücke (allein → Anders als)',
              en: 'Contrast bridge (“allein” → “Anders als”)',
              ne: 'तुलनात्मक जडान (“allein” → “Anders als”)',
            },
            evidence: 'verliert leicht den sozialen Anschluss und die klare Trennung zwischen Arbeit und Feierabend. [12] Beim gemeinsamen Mittagessen entstehen nicht selten spontane Kooperationen',
            explain: {
              en: 'Sentence h contrasts working alone at home (“Anders als am heimischen Küchentisch”) with meeting people from diverse fields, naturally leading into spontaneous collaborations over lunch.',
              ne: 'वाक्य h ले घरमा एक्लै काम गर्नुको विपरीत गाउँको अफिसमा विभिन्न क्षेत्रका मान्छे भेटिने कुरा गर्छ, जुन लगत्तै आउने लन्चको सहकार्यसँग मिल्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Gegensatz-Signal (früher → hingegen → dadurch)',
              en: 'Contrast chain (“früher” → “hingegen” → “dadurch”)',
              ne: 'विपरीत क्रम (“früher” → “hingegen” → “dadurch”)',
            },
            evidence: 'kaufte auch dort ein und kehrte erst nach Ladenschluss in sein Heimatdorf zurück. [13] In mehreren Modellgemeinden konnten kleine Bäckereien, Buchhandlungen und Mittagstische dadurch ihre Umsätze spürbar stabilisieren',
            explain: {
              en: 'Before [13], commuters spent money in the city. Sentence a flips this with “hingegen” (spending money locally), which explains “dadurch” for bakeries and lunch spots right after.',
              ne: '[13] अघि यात्रुले सहरमै किनमेल गर्थे; वाक्य a ले “hingegen” भन्दै गाउँमै खर्च गर्ने बताएर लगत्तै आउने बेकरी र पसलको बिक्री (“dadurch”) सँग जोड्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Verweis-Falle (eine solche verlässliche Datenverbindung)',
              en: 'Back-reference lock (“eine solche … Datenverbindung”)',
              ne: 'अघिल्लो शब्द समात्ने ताल्चा (“eine solche … Datenverbindung”)',
            },
            evidence: 'abgelegene Ortsteile warten mancherorts noch immer auf einen stabilen Glasfaseranschluss. [14] Selbst das gemütlichste Fachwerkhaus bleibt leer, sobald während einer wichtigen Kundenpräsentation regelmäßig die Leitung abbricht.',
            explain: {
              en: '“eine solche verlässliche Datenverbindung” in f refers straight back to “stabilen Glasfaseranschluss” and leads directly into dropped lines during client presentations.',
              ne: 'वाक्य f को “eine solche verlässliche Datenverbindung” अघिल्लो फाइबर इन्टरनेटसँग ठ्याक्कै जोडिन्छ र लगत्तै भिडियो प्रस्तुतिमा लाइन काटिने कुरासँग मिल्छ।',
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
            answer: 'd',
            trapTag: {
              de: 'Einwand-Folge-Brücke (Anschubprogramme → allerdings → deshalb)',
              en: 'Subsidy-to-revenue chain (“allerdings” → “deshalb”)',
              ne: 'अनुदानबाट आम्दानीतिर मोडिने जडान (“allerdings” → “deshalb”)',
            },
            evidence: 'unterstützen Neugründungen daher mit gezielten Anschubprogrammen für Ausstattung und Beratung. [15] Viele erfolgreiche Standorte kombinieren deshalb flexible Tageskarten mit festen Firmenkontingenten',
            explain: {
              en: 'Sentence d introduces the pivot “Auf Dauer … allerdings ohne staatliche Zuschüsse selbst tragen”, which directly explains “deshalb” in the final sentence about combining day passes and corporate packages.',
              ne: 'सुरुमा सरकारी अनुदान पाए पनि दीर्घकालमा आफैँ चल्नुपर्छ भन्ने वाक्य d ले नै अन्तिम वाक्यको “deshalb” (दैनिक पास र कम्पनी प्याकेज मिलाउने उपाय) लाई स्पष्ट पार्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Presseartikel (6 Absätze · 6 MC3-Aufgaben: 16–21)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Presseartikel',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer überregionalen Zeitung einen Artikel über Pilotprojekte zur Viertagewoche. Wählen Sie bei jeder Aufgabe (16–21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Abschied von der Stechuhr? Was die großen Praxistests zur Viertagewoche wirklich lehren',
            subhead: 'Nach mehrmonatigen Versuchen in Deutschland und Großbritannien ziehen Betriebe und Forscher eine differenzierte Bilanz',
            paragraphs: [
              {
                de: 'Kaum ein arbeitsmarktpolitisches Thema löst derzeit so hitzige Wortgefechte aus wie die Viertagewoche bei vollem Gehalt. Während Befürworter vom längst überfälligen Fortschritt für Gesundheit und Lebensqualität sprechen, warnen Wirtschaftsverbände vor einem Wohlstandsverlust. Um die Debatte aus dem Bauchgefühl zu holen, startete in Deutschland vor kurzem ein wissenschaftlich begleitetes Pilotprojekt mit fünfundvierzig Unternehmen. Anders als frühere Meinungsumfragen verließ sich das Forschungsteam diesmal nicht allein auf Fragebögen zur Zufriedenheit, sondern erhob zugleich harte Umsatzkennzahlen sowie körperliche Messwerte wie Schlafdauer, Puls und Haarproben zur Stressanalyse.',
                marks: [
                  ['nicht allein auf Fragebögen zur Zufriedenheit', 'trap'],
                  ['erhob zugleich harte Umsatzkennzahlen sowie körperliche Messwerte wie Schlafdauer, Puls und Haarproben', 'answer'],
                ],
              },
              {
                de: 'Das erste Ergebnis überraschte selbst skeptische Beobachter: Mehr als zwei Drittel der beteiligten Firmen wollten das Modell nach den sechs Testmonaten fortführen oder sogar dauerhaft verankern. Entgegen dem weit verbreiteten Vorurteil arbeiteten die Teams keineswegs einfach zehn Stunden pro Tag durch, um den freien Freitag herauszuholen. Stattdessen durchforsteten sie ihre internen Abläufe, verkürzten endlose Statusrunden von einer Stunde auf fünfzehn Minuten und führten störungsfreie Arbeitsphasen ein, in denen E-Mails und Telefone ruhten.',
                marks: [
                  ['keineswegs einfach zehn Stunden pro Tag durch', 'trap'],
                  ['verkürzten endlose Statusrunden von einer Stunde auf fünfzehn Minuten und führten störungsfreie Arbeitsphasen ein', 'answer'],
                ],
              },
              {
                de: 'Dennoch verlief der Versuch längst nicht in jeder Branche reibungslos. Vor allem Betriebe mit festen Ladenöffnungszeiten, Pflegedienste sowie kleine Handwerksfirmen mussten ihr Konzept nach wenigen Wochen abändern oder das Projekt vorzeitig beenden. Wenn Kunden an fünf oder sechs Tagen persönliche Betreuung erwarten, lässt sich die fehlende Präsenzzeit nicht allein durch schlankere Besprechungen ausgleichen – hier wären zusätzliche Arbeitskräfte nötig, die auf dem angespannten Arbeitsmarkt kaum zu finden sind.',
                marks: [
                  ['ihr Konzept nach wenigen Wochen abändern oder das Projekt vorzeitig beenden', 'clue'],
                  ['Wenn Kunden an fünf oder sechs Tagen persönliche Betreuung erwarten, lässt sich die fehlende Präsenzzeit nicht allein durch schlankere Besprechungen ausgleichen', 'answer'],
                ],
              },
              {
                de: 'Auch innerhalb erfolgreicher Büroteams meldeten Beschäftigte eine unerwartete Kehrseite des strafferen Takts. Weil das gewohnte Wochenpensum in deutlich knapperer Zeit bewältigt werden musste, nahm die Arbeitsverdichtung spürbar zu. Besonders vor Projektfristen klagten einige Mitarbeitende über erhöhten Zeitdruck und bemerkten, dass lockere Gespräche zwischen den Schreibtischen fast vollständig verschwanden. Wer sich nach einer Krankheit mehrere Tage vertreten lassen musste, spürte die knappe Personaldecke sofort.',
                marks: [
                  ['eine unerwartete Kehrseite', 'clue'],
                  ['nahm die Arbeitsverdichtung spürbar zu. Besonders vor Projektfristen klagten einige Mitarbeitende über erhöhten Zeitdruck', 'answer'],
                ],
              },
              {
                de: 'Der Arbeitsökonom Prof. Henrik Lindner mahnt deshalb zu realistischer Einordnung der Daten. Da sich für den Versuch nur Betriebe freiwillig beworben hatten, die dem Konzept ohnehin offen gegenüberstanden, dürfe man die positiven Resultate nicht blind auf die gesamte Volkswirtschaft hochrechnen. Ein gesetzlicher Zwang für alle Branchen wäre aus seiner Sicht verfehlt; die Viertagewoche eigne sich nicht als starre Schablone, die überall identisch passt.',
                marks: [
                  ['freiwillig beworben hatten', 'clue'],
                  ['dürfe man die positiven Resultate nicht blind auf die gesamte Volkswirtschaft hochrechnen', 'answer'],
                  ['eigne sich nicht als starre Schablone', 'clue'],
                ],
              },
              {
                de: 'Am Ende könnte der größte Gewinn der Experimente ganz woanders liegen als in einem landesweiten freien Freitag. Die Versuche haben unzähligen Betrieben vor Augen geführt, wie viel Arbeitszeit täglich in unproduktiven Routinen versickert. Vieles spricht daher dafür, dass künftig kein einheitliches Gesetz den Takt vorgibt, sondern maßgeschneiderte Arbeitszeitmodelle je nach Team, Lebensphase und Auftragslage an Boden gewinnen.',
                marks: [
                  ['kein einheitliches Gesetz den Takt vorgibt', 'trap'],
                  ['maßgeschneiderte Arbeitszeitmodelle je nach Team, Lebensphase und Auftragslage an Boden gewinnen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was unterschied das deutsche Pilotprojekt laut Absatz 1 von früheren Umfragen?',
            options: [
              { key: 'a', label: 'a', text: 'Es nahmen ausschließlich Großkonzerne aus dem Ausland teil.' },
              { key: 'b', label: 'b', text: 'Neben Zufriedenheitsdaten wurden auch Geschäftszahlen und körperliche Stresswerte gemessen.' },
              { key: 'c', label: 'c', text: 'Die Beteiligten verzichteten bewusst auf jede schriftliche Befragung.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-allein-Falle',
              en: '“Not only” misread trap',
              ne: '“मात्र होइन” लाई “पटक्कै होइन” बुझ्ने जाल',
            },
            evidence: 'verließ sich das Forschungsteam diesmal nicht allein auf Fragebögen zur Zufriedenheit, sondern erhob zugleich harte Umsatzkennzahlen sowie körperliche Messwerte wie Schlafdauer, Puls und Haarproben zur Stressanalyse.',
            explain: {
              en: 'Surveys were STILL used (“nicht allein auf Fragebögen”, ruling out c), but the study combined them with hard revenue metrics and biological stress markers like sleep, pulse, and hair samples.',
              ne: 'प्रश्नावली पूरै हटाइएको होइन (“nicht allein”), बरु त्यससँगै वास्तविक कारोबार र निद्रा, नाडी तथा तनावको शारीरिक मापन पनि गरियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie gelang es vielen teilnehmenden Unternehmen, trotz weniger Tagen ihre Leistung zu halten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie kürzten Besprechungen drastisch und schufen ruhige Konzentrationsphasen.' },
              { key: 'b', label: 'b', text: 'Sie verlängerten die verbleibenden vier Arbeitstage auf jeweils zehn Stunden.' },
              { key: 'c', label: 'c', text: 'Sie lagerten einfache Verwaltungsaufgaben komplett an externe Dienstleister aus.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Vorurteil-Widerlegung',
              en: 'Refuted-assumption trap',
              ne: 'खण्डन गरिएको पूर्वधारणाको जाल',
            },
            evidence: 'verkürzten endlose Statusrunden von einer Stunde auf fünfzehn Minuten und führten störungsfreie Arbeitsphasen ein',
            explain: {
              en: 'Paragraph 2 explicitly refutes 10-hour shifts (“keineswegs einfach zehn Stunden”) and never mentions outsourcing. Teams kept output up by trimming meetings from 60 to 15 minutes and protecting quiet blocks.',
              ne: 'अनुच्छेद २ ले १० घण्टा काम गरेको कुरा स्पष्ट काट्छ (“keineswegs”); टिमहरूले मिटिङ १ घण्टाबाट १५ मिनेटमा झारे र शान्त फोकस समय बनाए।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Warum mussten einige Betriebe den Test abbrechen oder stark anpassen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die Mehrheit ihrer Beschäftigten wieder fünf Tage arbeiten wollte.' },
              { key: 'b', label: 'b', text: 'Weil die begleitenden Wissenschaftler ihre Unterstützung zurückzogen.' },
              { key: 'c', label: 'c', text: 'Weil feste Öffnungs- und Betreuungszeiten kaum ohne neues Personal abzudecken waren.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ursachen-Erfindungs-Falle',
              en: 'Invented-cause trap',
              ne: 'काल्पनिक कारणको जाल',
            },
            evidence: 'Wenn Kunden an fünf oder sechs Tagen persönliche Betreuung erwarten, lässt sich die fehlende Präsenzzeit nicht allein durch schlankere Besprechungen ausgleichen – hier wären zusätzliche Arbeitskräfte nötig',
            explain: {
              en: 'Neither employee opposition nor researchers pulling out appears in the article. Service, care, and trades firms needed continuous customer coverage, which required scarce extra hires.',
              ne: 'कर्मचारी वा शोधकर्ताको विरोध कतै छैन; ५–६ दिन नै प्रत्यक्ष सेवा दिनुपर्ने पसल, केयर र प्राविधिक फर्ममा अतिरिक्त जनशक्ति नपाएकाले समस्या आयो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welche unerwünschte Nebenwirkung beobachteten manche Büromitarbeitende während des Versuchs?',
            options: [
              { key: 'a', label: 'a', text: 'Unfaire Gehaltsunterschiede zwischen Vollzeit- und Teilzeitkräften.' },
              { key: 'b', label: 'b', text: 'Stärkeren Zeitdruck vor Abgabeterminen und weniger informellen Austausch.' },
              { key: 'c', label: 'c', text: 'Einen spürbaren Anstieg von Langzeiterkrankungen im gesamten Team.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Stichwort-Falle (Krankheit)',
              en: 'Keyword-twist trap (“Krankheit”)',
              ne: 'शब्द मोडिने जाल (“Krankheit”)',
            },
            evidence: 'Besonders vor Projektfristen klagten einige Mitarbeitende über erhöhten Zeitdruck und bemerkten, dass lockere Gespräche zwischen den Schreibtischen fast vollständig verschwanden.',
            explain: {
              en: 'Illness (“Krankheit”) is only mentioned to show thin staffing when someone is out sick, NOT rising illness rates (c). The actual downside was higher time pressure before deadlines and fewer casual chats.',
              ne: '“Krankheit” बिरामी बढ्यो भन्न होइन, कोही बिरामी पर्दा सट्टा गर्ने मान्छे कम पर्छ भन्न आएको हो; वास्तविक असरचाहिँ समयको चाप र अनौपचारिक कुराकानी घट्नु हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wovor warnt der Arbeitsökonom Prof. Henrik Lindner bei der Auswertung der Ergebnisse?',
            options: [
              { key: 'a', label: 'a', text: 'Davor, die Studienergebnisse ungeprüft auf alle Wirtschaftszweige zu übertragen.' },
              { key: 'b', label: 'b', text: 'Davor, künftig überhaupt noch freiwillige Modellversuche zuzulassen.' },
              { key: 'c', label: 'c', text: 'Davor, den Einfluss der Arbeitszeit auf die Produktivität zu untersuchen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ursache-vs.-Verbot-Falle',
              en: 'Selection-bias vs. ban trap',
              ne: 'सीमा उल्लेख बनाम प्रतिबन्धको जाल',
            },
            evidence: 'dürfe man die positiven Resultate nicht blind auf die gesamte Volkswirtschaft hochrechnen. Ein gesetzlicher Zwang für alle Branchen wäre aus seiner Sicht verfehlt',
            explain: {
              en: 'Because only already-willing firms volunteered, Prof. Lindner warns against blindly projecting those wins onto the whole economy or forcing one rigid template on all industries.',
              ne: 'इच्छुक कम्पनी मात्र स्वेच्छाले सहभागी भएकाले ती नतिजालाई पूरै अर्थतन्त्रमा आँखा चिम्लेर लागू गर्न नहुने चेतावनी Prof. Lindner ले दिएका छन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel am Ende für die Zukunft der Arbeitszeit?',
            options: [
              { key: 'a', label: 'a', text: 'Die Bundesregierung wird bald einen gesetzlich freien Freitag für alle beschließen.' },
              { key: 'b', label: 'b', text: 'Nach dem Ende der Tests werden fast alle Firmen zur klassischen Stechuhr zurückkehren.' },
              { key: 'c', label: 'c', text: 'Flexible, auf jeweilige Teams und Lebenslagen abgestimmte Modelle dürften sich ausbreiten.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Schluss-Gegensatz-Falle',
              en: 'Closing contrast trap (“kein … sondern”)',
              ne: 'अन्तिम विरोधाभासको जाल (“kein … sondern”)',
            },
            evidence: 'dass künftig kein einheitliches Gesetz den Takt vorgibt, sondern maßgeschneiderte Arbeitszeitmodelle je nach Team, Lebensphase und Auftragslage an Boden gewinnen.',
            explain: {
              en: 'The final sentence explicitly rejects a uniform national law (a) and predicts tailored models adapted to team needs, life stage, and workload.',
              ne: 'अन्तिम वाक्यले एउटै राष्ट्रिय कानुन नआउने (a गलत) तर टिम, जीवनचरण र कामको चापअनुसार लचिलो समय मोडेल फैलिने निष्कर्ष निकाल्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Acht Meinungen (8 Leserkommentare a–h · Items 22–27)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Acht Meinungen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einem Wirtschaftsmagazin acht kurze Lesermeinungen (a–h) zur Frage „Sollen Führungskräfte nach Feierabend keine dienstlichen Nachrichten mehr verschicken dürfen?“. Ordnen Sie jeder Aussage (22–27) die passende Person zu. Jede Person kann nur einmal gewählt werden. Eine Meinung bleibt übrig. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person glaubt, dass nur eine automatische Serverpause echte Erholung sicherstellt?',
          options: [
            { key: 'a', label: 'a', text: 'Sven' },
            { key: 'b', label: 'b', text: 'Beate' },
            { key: 'c', label: 'c', text: 'Tobias' },
            { key: 'd', label: 'd', text: 'Miriam' },
            { key: 'e', label: 'e', text: 'Klara' },
            { key: 'f', label: 'f', text: 'Helmut' },
            { key: 'g', label: 'g', text: 'Nadia' },
            { key: 'h', label: 'h', text: 'Jörg' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Recht auf Nichterreichbarkeit nach Feierabend?',
            cards: [
              {
                key: 'a',
                title: 'Sven (38, Softwareentwickler)',
                de: 'In unserer Branche arbeiten wir täglich mit Partnerteams in Nordamerika und Asien zusammen. Wenn der Firmenserver punkt achtzehn Uhr sämtliche E-Mails blockiert, stehen internationale Abstimmungen sofort still. Viel sinnvoller als eine starre Sperre finde ich die klare Ansage, dass niemand vor dem nächsten Morgen antworten muss.',
                marks: [
                  ['mit Partnerteams in Nordamerika und Asien zusammen', 'clue'],
                  ['Wenn der Firmenserver punkt achtzehn Uhr sämtliche E-Mails blockiert, stehen internationale Abstimmungen sofort still', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Beate (49, Betriebsrätin)',
                de: 'Freiwillige Appelle an die Vernunft klingen nett, versagen im Alltag aber regelmäßig, weil ehrgeizige Mitarbeitende trotzdem heimlich aufs Handy schauen. Erst wenn der Mailserver zwischen neunzehn Uhr abends und sieben Uhr morgens automatisch pausiert, können wirklich alle ohne schlechtes Gewissen abschalten.',
                marks: [
                  ['Erst wenn der Mailserver zwischen neunzehn Uhr abends und sieben Uhr morgens automatisch pausiert, können wirklich alle ohne schlechtes Gewissen abschalten', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Tobias (31, Vater in Teilzeit)',
                de: 'Da ich meine Kinder nachmittags aus der Kita abhole, arbeite ich manche liegen gebliebenen E-Mails gern erst um einundzwanzig Uhr in Ruhe ab. Trotzdem möchte ich mein Team abends nicht aufschrecken. Die beste Lösung ist längst eingebaut: Ich nutze einfach die Funktion „zeitversetzt senden“, sodass alles erst am nächsten Morgen um acht ankommt.',
                marks: [
                  ['Ich nutze einfach die Funktion „zeitversetzt senden“, sodass alles erst am nächsten Morgen um acht ankommt', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Miriam (44, Abteilungsleiterin)',
                de: 'Ich muss selbstkritisch zugeben, dass ich früher oft abends rasch Ideen verschickt habe, damit ich sie nicht vergesse – ohne eine Antwort zu erwarten. Erst in einem offenen Teamgespräch erfuhr ich, dass meine Leute bei jeder Meldung sofort nervös wurden. Seitdem speichere ich solche Gedanken nur noch als Entwurf und schicke sie erst vormittags ab.',
                marks: [
                  ['Erst in einem offenen Teamgespräch erfuhr ich, dass meine Leute bei jeder Meldung sofort nervös wurden', 'clue'],
                  ['Seitdem speichere ich solche Gedanken nur noch als Entwurf und schicke sie erst vormittags ab', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Klara (26, Berufseinsteigerin)',
                de: 'Offiziell steht in meinem Vertrag nichts von Erreichbarkeit am Abend, und meine Chefin hat das auch nie direkt verlangt. Trotzdem spüre ich in der Probezeit einen enormen unausgesprochenen Druck, auf späte Chatnachrichten binnen Minuten zu reagieren, um engagiert und belastbar zu wirken.',
                marks: [
                  ['nie direkt verlangt', 'clue'],
                  ['spüre ich in der Probezeit einen enormen unausgesprochenen Druck, auf späte Chatnachrichten binnen Minuten zu reagieren', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Helmut (59, Steuerberater)',
                de: 'Mir geht diese ständige Debatte über immer neue Schutzregeln langsam zu weit. In kleinen Kanzleien muss vor wichtigen Steuerfristen eben mal angepackt werden, sonst verliert man Mandate an die Konkurrenz. Wer seinen Beruf ernst nimmt, kann selbst entscheiden, wann er das Diensthandy beiseitelegt.',
                marks: [
                  ['geht diese ständige Debatte über immer neue Schutzregeln langsam zu weit', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Nadia (35, Personalberaterin)',
                de: 'Ein bloßes Sendeverbot nach Feierabend kuriert nur ein Symptom, solange die eigentliche Ursache unangetastet bleibt. Wenn Teams so viele Aufgaben auf dem Tisch haben, dass acht Stunden schlicht nicht reichen, arbeiten sie abends eben offline weiter. Zuerst muss die tägliche Arbeitsmenge realistisch geplant werden.',
                marks: [
                  ['kuriert nur ein Symptom', 'clue'],
                  ['Zuerst muss die tägliche Arbeitsmenge realistisch geplant werden', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Jörg (53, Klinikmanager)',
                de: 'Man darf nicht alle Berufe über einen Kamm scheren. Im Krankenhaus oder bei der Energieversorgung brauchen wir rund um die Uhr verbindliche, fair bezahlte Bereitschaftsdienste, weil Menschenleben davon abhängen. In klassischen Schreibtischtätigkeiten gibt es hingegen selten echte Notfälle – dort kann abends problemlos Ruhe herrschen.',
                marks: [
                  ['Man darf nicht alle Berufe über einen Kamm scheren', 'clue'],
                  ['brauchen wir rund um die Uhr verbindliche, fair bezahlte Bereitschaftsdienste', 'answer'],
                  ['In klassischen Schreibtischtätigkeiten gibt es hingegen selten echte Notfälle', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer empfindet als neue Arbeitskraft den stillen Zwang, abends sofort zurückzuschreiben?',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Beate' },
              { key: 'c', label: 'c', text: 'Tobias' },
              { key: 'd', label: 'd', text: 'Miriam' },
              { key: 'e', label: 'e', text: 'Klara' },
              { key: 'f', label: 'f', text: 'Helmut' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Jörg' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Perspektiven-Falle (Mitarbeiterin vs. Chefin)',
              en: 'Perspective trap (new hire vs. manager)',
              ne: 'नयाँ कर्मचारी बनाम प्रबन्धकको दृष्टिकोण जाल',
            },
            evidence: 'Trotzdem spüre ich in der Probezeit einen enormen unausgesprochenen Druck, auf späte Chatnachrichten binnen Minuten zu reagieren',
            explain: {
              en: 'Miriam (d) noticed her staff felt nervous, whereas Klara (e), as a newcomer on probation (“Berufseinsteigerin / Probezeit”), personally experiences the unspoken pressure to reply within minutes.',
              ne: 'Miriam (d) ले आफ्नो टिम डराउने थाहा पाइन्, तर परीक्षणकालकी नयाँ कर्मचारीका रूपमा तुरुन्तै जवाफ दिने अलिखित दबाब Klara (e) आफैँले महसुस गर्छिन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer warnt, dass eine technische Mailsperre die Zusammenarbeit über verschiedene Zeitzonen behindert?',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Beate' },
              { key: 'c', label: 'c', text: 'Tobias' },
              { key: 'd', label: 'd', text: 'Miriam' },
              { key: 'e', label: 'e', text: 'Klara' },
              { key: 'f', label: 'f', text: 'Helmut' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Jörg' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Server-Stichwort-Falle (a vs. b)',
              en: 'Shared-keyword trap (server block pro vs. contra)',
              ne: 'सर्भर शब्द दोहोरिने जाल (पक्ष बनाम विपक्ष)',
            },
            evidence: 'In unserer Branche arbeiten wir täglich mit Partnerteams in Nordamerika und Asien zusammen. Wenn der Firmenserver punkt achtzehn Uhr sämtliche E-Mails blockiert, stehen internationale Abstimmungen sofort still.',
            explain: {
              en: 'Beate (b) supports a server block, whereas Sven (a) opposes it because blocking emails at 6 p.m. stalls daily teamwork with North America and Asia.',
              ne: 'Beate (b) सर्भर ब्लकको पक्षमा छिन्, तर Sven (a) भन्छन् बेलुका ६ बजे मेल रोक्दा उत्तर अमेरिका र एसियाका टिमसँगको समन्वय ठप्प हुन्छ।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer meint, dass Nachrichtenverbote wirkungslos bleiben, solange das tägliche Arbeitspensum zu hoch ist?',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Beate' },
              { key: 'c', label: 'c', text: 'Tobias' },
              { key: 'd', label: 'd', text: 'Miriam' },
              { key: 'e', label: 'e', text: 'Klara' },
              { key: 'f', label: 'f', text: 'Helmut' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Jörg' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Fristsdruck-vs.-Pensum-Falle (f vs. g)',
              en: 'Deadline hustle vs. workload planning trap',
              ne: 'समयसीमाको दबाब बनाम कार्यभार योजनाको जाल',
            },
            evidence: 'Ein bloßes Sendeverbot nach Feierabend kuriert nur ein Symptom, solange die eigentliche Ursache unangetastet bleibt. … Zuerst muss die tägliche Arbeitsmenge realistisch geplant werden.',
            explain: {
              en: 'Helmut (f) defends working late before tax deadlines, while Nadia (g) argues that banning emails only treats a symptom unless daily workload is planned realistically.',
              ne: 'Helmut (f) ढिलो काम गर्नुको पक्षमा छन्, तर Nadia (g) का अनुसार दैनिक कामको परिमाण नै व्यवहारिक नबनाएसम्म मेल रोक्नुले मूल समस्या हल गर्दैन।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schlägt vor, abends verfasste E-Mails automatisiert erst am nächsten Morgen zustellen zu lassen?',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Beate' },
              { key: 'c', label: 'c', text: 'Tobias' },
              { key: 'd', label: 'd', text: 'Miriam' },
              { key: 'e', label: 'e', text: 'Klara' },
              { key: 'f', label: 'f', text: 'Helmut' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Jörg' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Entwurf-vs.-Automatik-Falle (c vs. d)',
              en: 'Draft-vs.-scheduled-send trap (c vs. d)',
              ne: 'ड्राफ्ट सेभ बनाम सेड्युल-सेन्डको जाल (c बनाम d)',
            },
            evidence: 'Ich nutze einfach die Funktion „zeitversetzt senden“, sodass alles erst am nächsten Morgen um acht ankommt.',
            explain: {
              en: 'Miriam (d) manually saves drafts until morning, whereas Tobias (c) specifically recommends the built-in scheduled-send feature (“zeitversetzt senden”) for 8 a.m. delivery.',
              ne: 'Miriam (d) हातैले ड्राफ्ट राखेर बिहान पठाउँछिन्, तर Tobias (c) ले सिधै स्वचालित “zeitversetzt senden” (बिहान ८ बजे पुग्ने) सुविधा सुझाएका छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer unterscheidet klar zwischen unverzichtbaren Notfallberufen und normaler Büroarbeit?',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Beate' },
              { key: 'c', label: 'c', text: 'Tobias' },
              { key: 'd', label: 'd', text: 'Miriam' },
              { key: 'e', label: 'e', text: 'Klara' },
              { key: 'f', label: 'f', text: 'Helmut' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Jörg' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Redewendungs-Falle (über einen Kamm scheren)',
              en: 'Idiom recognition (“über einen Kamm scheren”)',
              ne: 'उखान पहिचान (“über einen Kamm scheren”)',
            },
            evidence: 'Im Krankenhaus oder bei der Energieversorgung brauchen wir rund um die Uhr verbindliche, fair bezahlte Bereitschaftsdienste … In klassischen Schreibtischtätigkeiten gibt es hingegen selten echte Notfälle',
            explain: {
              en: 'Jörg (h) warns against lumping all jobs together: hospitals and utilities need paid on-call shifts, whereas regular desk jobs rarely have true emergencies.',
              ne: 'Jörg (h) ले सबै पेशालाई एउटै तराजुमा नजोख्न भन्दै अस्पताल र ऊर्जामा आपत्कालीन ड्युटी चाहिने तर सामान्य अफिस काम बेलुका बन्द गर्न सकिने बताउँछन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer hat das eigene Verhalten als Führungskraft nach ehrlichen Rückmeldungen aus dem Team geändert?',
            options: [
              { key: 'a', label: 'a', text: 'Sven' },
              { key: 'b', label: 'b', text: 'Beate' },
              { key: 'c', label: 'c', text: 'Tobias' },
              { key: 'd', label: 'd', text: 'Miriam' },
              { key: 'e', label: 'e', text: 'Klara' },
              { key: 'f', label: 'f', text: 'Helmut' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Jörg' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Verhaltensänderung-Falle (früher → seitdem)',
              en: 'Behavior-shift signal (“früher” → “Seitdem”)',
              ne: 'बानी परिवर्तनको संकेत (“früher” → “Seitdem”)',
            },
            evidence: 'Erst in einem offenen Teamgespräch erfuhr ich, dass meine Leute bei jeder Meldung sofort nervös wurden. Seitdem speichere ich solche Gedanken nur noch als Entwurf',
            explain: {
              en: 'Department head Miriam (d) admits she used to email evening ideas until an open team talk revealed the stress it caused; since then she saves drafts until morning.',
              ne: 'विभागीय प्रमुख Miriam (d) पहिला बेलुका आइडिया पठाउँथिन्, तर टिमको खुलस्त प्रतिक्रिया सुनेपछि अहिले ड्राफ्ट मात्र सेभ गरेर बिहान पठाउँछिन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Überschriften (3 Paragrafen 28–30 · 8 Überschriften a–h)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Überschriften',
        suggestedMin: 11,
        directionsDe:
          'Sie lesen Auszüge aus der Nutzungsordnung des Coworking-Spaces „Werkraum Mitte“. Ordnen Sie jedem Abschnitt (28–30) die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung des Coworking-Spaces „Werkraum Mitte“ (Auszug)',
            subhead: 'Verbindliche Haus- und Sicherheitsregeln für Tagesgäste sowie Mitglieder',
            paragraphs: [
              {
                de: '(28) Im offenen Arbeitsbereich gilt grundsätzlich ein leiser Arbeitsmodus; Mobiltelefone sind beim Betreten stummzuschalten. Kurze Videokonferenzen am eigenen Schreibtisch sind ausschließlich mit geschlossenen Kopfhörern zulässig. Für längere oder vertrauliche Telefonate stehen im Flur vier schallisolierte Kabinen zur Verfügung, die über die Haus-App für jeweils maximal sechzig Minuten reserviert werden können. Laute Gespräche in der Gemeinschaftslounge sind aus Rücksicht auf angrenzende Plätze zu vermeiden.',
                marks: [
                  ['leiser Arbeitsmodus; Mobiltelefone sind beim Betreten stummzuschalten', 'answer'],
                  ['Für längere oder vertrauliche Telefonate stehen im Flur vier schallisolierte Kabinen zur Verfügung', 'answer'],
                  ['über die Haus-App für jeweils maximal sechzig Minuten reserviert', 'trap'],
                ],
              },
              {
                de: '(29) Der reguläre Empfang ist montags bis freitags von acht bis achtzehn Uhr besetzt. Mitglieder mit einem Monatsvertrag erhalten gegen Kaution einen persönlichen elektronischen Transponder, der den Zutritt an sieben Tagen rund um die Uhr ermöglicht. Die Weitergabe dieses Chips an Dritte sowie das unbefugte Einlassen nicht registrierter Besucher nach zwanzig Uhr ist streng untersagt. Wer das Gebäude als letzte Person verlässt, hat sämtliche Fenster zu schließen und die Alarmanlage ordnungsgemäß zu aktivieren.',
                marks: [
                  ['Der reguläre Empfang ist montags bis freitags von acht bis achtzehn Uhr besetzt', 'clue'],
                  ['der den Zutritt an sieben Tagen rund um die Uhr ermöglicht', 'answer'],
                  ['Die Weitergabe dieses Chips an Dritte', 'clue'],
                  ['Alarmanlage ordnungsgemäß zu aktivieren', 'answer'],
                ],
              },
              {
                de: '(30) Für unbeaufsichtigt abgestellte Laptops, Taschen oder sonstige Wertsachen übernimmt die Betreiberin keine Haftung; zur sicheren Aufbewahrung lassen sich im Eingangsbereich abschließbare Fächer anmieten. Die Nutzung des verschlüsselten WLANs ist nur für reguläre berufliche Zwecke gestattet, während der Betrieb eigener Dateiserver untersagt bleibt. Ausdrucke mit sensiblen Kundendaten sind unverzüglich vom Gemeinschaftsdrucker abzuholen, damit keine unbefugten Personen Einsicht nehmen können.',
                marks: [
                  ['Für unbeaufsichtigt abgestellte Laptops, Taschen oder sonstige Wertsachen übernimmt die Betreiberin keine Haftung', 'answer'],
                  ['Nutzung des verschlüsselten WLANs', 'clue'],
                  ['Ausdrucke mit sensiblen Kundendaten sind unverzüglich vom Gemeinschaftsdrucker abzuholen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Tarife, Rabatte und Kündigungsfristen für Monatsverträge' },
              { key: 'b', de: 'Zugang außerhalb der regulären Öffnungszeiten' },
              { key: 'c', de: 'Anmietung von Konferenzräumen für externe Firmenveranstaltungen' },
              { key: 'd', de: 'Pflege der Gemeinschaftsküche und Kaffeemaschinen' },
              { key: 'e', de: 'Technischer Reparaturdienst für defekte Privatcomputer' },
              { key: 'f', de: 'Regeln für Telefonate und ruhige Arbeitsbereiche' },
              { key: 'g', de: 'Haftung für persönliche Gegenstände und Datensicherheit' },
              { key: 'h', de: 'Abstellplätze für Fahrräder und Dienstfahrzeuge' },
            ],
          },
        ],
        questions: [
          {
            num: 28,
            format: 'match',
            prompt: 'Welche Überschrift passt zu Abschnitt (28)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Buchungs-Wort-Falle (c vs. f)',
              en: 'Booking-word trap (phone booth vs. conference room)',
              ne: 'बुकिङ शब्दको जाल (फोन बुथ बनाम कन्फरेन्स रुम)',
            },
            evidence: 'Im offenen Arbeitsbereich gilt grundsätzlich ein leiser Arbeitsmodus … Für längere oder vertrauliche Telefonate stehen im Flur vier schallisolierte Kabinen zur Verfügung',
            explain: {
              en: 'Heading c traps readers who see “reserviert”, but section (28) is NOT about renting conference rooms to outside companies; it covers quiet desk zones, headsets, and phone booths (f).',
              ne: '“reserviert” शब्द देखेर c जस्तो लाग्न सक्छ, तर अनुच्छेद (28) बाहिरी कम्पनीलाई हल भाडामा दिने होइन — शान्त क्षेत्र र फोन कलका नियम (f) बारे हो।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Welche Überschrift passt zu Abschnitt (29)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vertrags-Stichwort-Falle (a vs. b)',
              en: 'Single-word contract trap (“Monatsvertrag”)',
              ne: 'एउटै शब्दको जाल (“Monatsvertrag”)',
            },
            evidence: 'Der reguläre Empfang ist montags bis freitags von acht bis achtzehn Uhr besetzt. Mitglieder mit einem Monatsvertrag erhalten gegen Kaution einen persönlichen elektronischen Transponder, der den Zutritt an sieben Tagen rund um die Uhr ermöglicht.',
            explain: {
              en: 'Heading a echoes “Monatsvertrag”, yet no prices, discounts, or cancellation terms appear. The entire paragraph governs 24/7 key-fob access, late visitors, and locking up after reception hours (b).',
              ne: '“Monatsvertrag” देखेर a छान्नु जाल हो किनभने मूल्य वा रद्द गर्ने म्याद कतै छैन; पूरै अनुच्छेद रिसेप्सन बन्द भएपछि २४ घण्टा प्रवेश र सुरक्षा नियम (b) बारे हो।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welche Überschrift passt zu Abschnitt (30)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Teiltreffer-Falle (Technik vs. Sicherheit)',
              en: 'Tech-word trap (repairs vs. liability & security)',
              ne: 'प्रविधि शब्दको जाल (मर्मत बनाम सुरक्षा)',
            },
            evidence: 'Für unbeaufsichtigt abgestellte Laptops, Taschen oder sonstige Wertsachen übernimmt die Betreiberin keine Haftung … Ausdrucke mit sensiblen Kundendaten sind unverzüglich vom Gemeinschaftsdrucker abzuholen',
            explain: {
              en: 'Heading e is a decoy triggered by “Laptops / WLAN”; no repair service is offered. Section (30) covers non-liability for unattended valuables, locker rentals, encrypted Wi-Fi rules, and picking up sensitive printouts (g).',
              ne: '“Laptops / WLAN” देखेर e मर्मत सेवा छान्नु गलत हो; अनुच्छेद (30) निजी सामानको जिम्मेवारी र ग्राहक डाटाको सुरक्षा (g) बारे हो।',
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
      // SCHREIBEN TEIL 1 · Forumsbeitrag (Erörterung · ~150 Wörter · 60 Punkte)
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
          'Sie schreiben einen Forumsbeitrag zum Thema „Künstliche Intelligenz im Büroalltag – Erleichterung oder Risiko?“. Bearbeiten Sie alle vier Inhaltspunkte und achten Sie auf einen logischen Aufbau mit klaren Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zum Einsatz von KI-Programmen im Büro.',
            en: 'Give your own opinion on using AI programs in offices.',
            ne: 'अफिसमा AI प्रोग्रामको प्रयोगबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum immer mehr Unternehmen KI-Werkzeuge einführen.',
            en: 'Explain why more and more companies are adopting AI tools.',
            ne: 'धेरैजसो कम्पनीले किन AI औजार भित्र्याइरहेका छन् कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie mögliche Risiken oder Grenzen dieser Technologie am Arbeitsplatz.',
            en: 'Name possible risks or limits of this technology at work.',
            ne: 'कार्यस्थलमा यस प्रविधिका सम्भावित जोखिम वा सीमा उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Machen Sie Vorschläge, wie Teams verantwortungsvoll mit KI umgehen können.',
            en: 'Suggest ways teams can use AI responsibly.',
            ne: 'टिमले AI लाई जिम्मेवारीपूर्वक कसरी चलाउन सक्छ उपाय सुझाउनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets must be argued clearly with concrete workplace examples. Staying under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस कार्यस्थल उदाहरणसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Four clear paragraphs with smooth B2 links (“Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”) and neutral forum tone.',
            ne: 'चार स्पष्ट अनुच्छेद, सफा B2 संयोजक (“Einerseits … andererseits”, “Darüber hinaus”) र तटस्थ फोरम शैली।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Clean subordinate clauses (“da”, “obwohl”, “indem”), reliable verb-final order, passive voice, and accurate case endings.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, प्यासिभ रूप र शुद्ध कारक (Kasus) प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 work terms (“Routineaufgaben”, “Datenschutz”, “Verlässlichkeit”, “verbindliche Leitlinien”) instead of repeating “gut / schnell / schlecht”.',
            ne: '“gut / schnell / schlecht” नदोहोर्‍याई “Routineaufgaben”, “Datenschutz”, “verbindliche Leitlinien” जस्ता B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Diskussion über die moderne Arbeitswelt halte ich den Einsatz von KI-Programmen im Büro grundsätzlich für eine große Chance, sofern klare Grenzen eingehalten werden. Richtig eingesetzt entlastet die Technik Beschäftigte spürbar von eintönigen Aufgaben und schafft Freiraum für kreative Projekte.

Dass immer mehr Unternehmen auf solche Werkzeuge setzen, liegt vor allem an zwei Faktoren. Einerseits lassen sich zeitraubende Routinearbeiten wie das Zusammenfassen von Protokollen, das Übersetzen oder das Sortieren großer Datenmengen deutlich schneller erledigen. Andererseits hoffen Betriebe angesichts des akuten Fachkräftemangels darauf, ihre bestehenden Teams effizienter einzusetzen und wettbewerbsfähig zu bleiben.

Dennoch dürfen die Risiken nicht unterschätzt werden. KI-Systeme liefern mitunter überzeugend klingende, aber sachlich falsche Angaben, und beim Hochladen interner Dokumente drohen ernste Datenschutzverstöße. Zudem besteht die Gefahr, dass Mitarbeitende sich blind auf automatische Ergebnisse verlassen.

Für einen verantwortungsvollen Umgang sollten Unternehmen deshalb verbindliche Richtlinien festlegen, praxisnahe Schulungen anbieten und jedes maschinelle Ergebnis von Menschen gegenprüfen lassen. Zusammenfassend bleibt KI ein wertvolles Hilfsmittel, solange die endgültige Verantwortung beim Menschen liegt.`,
          marks: [
            ['halte ich den Einsatz von KI-Programmen im Büro grundsätzlich für eine große Chance, sofern klare Grenzen eingehalten werden', 'answer'],
            ['Einerseits lassen sich zeitraubende Routinearbeiten', 'clue'],
            ['Andererseits hoffen Betriebe angesichts des akuten Fachkräftemangels', 'answer'],
            ['Dennoch dürfen die Risiken nicht unterschätzt werden', 'clue'],
            ['sachlich falsche Angaben, und beim Hochladen interner Dokumente drohen ernste Datenschutzverstöße', 'answer'],
            ['verbindliche Richtlinien festlegen, praxisnahe Schulungen anbieten und jedes maschinelle Ergebnis von Menschen gegenprüfen lassen', 'answer'],
            ['Zusammenfassend bleibt KI ein wertvolles Hilfsmittel', 'clue'],
          ],
          why: {
            en: '162 words. Every single bullet gets a focused paragraph with sharp B2 transitions (“sofern”, “Einerseits … Andererseits”, “Dennoch”, “Zusammenfassend”), natural workplace vocabulary, and a balanced closing verdict.',
            ne: '१६२ शब्द। चारै बुँदालाई छुट्टाछुट्टै अनुच्छेदमा “sofern”, “Einerseits … Andererseits”, “Dennoch”, “Zusammenfassend” जस्ता सफा B2 संयोजक र सन्तुलित निष्कर्षसहित प्रस्तुत गरिएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde künstliche Intelligenz im Büro ziemlich gut, weil man damit sehr schnell arbeiten kann. Viele Kollegen benutzen heute solche Programme jeden Tag.

Die Firmen wollen KI haben, weil sie Zeit und Geld sparen möchten. Ein Computer macht Texte und Listen viel schneller als ein Mensch. Deshalb kaufen viele Chefs neue Software.

Aber es gibt auch Probleme mit KI. Manchmal macht das Programm Fehler und die Daten sind vielleicht nicht sicher. Auch haben manche Leute Angst um ihre Arbeit.

Ich denke, man muss bei KI gut aufpassen und immer alles noch einmal lesen. Dann ist KI ganz gut für das Büro.`,
          marks: [
            ['ziemlich gut, weil man damit sehr schnell arbeiten kann', 'trap'],
            ['viel schneller als ein Mensch', 'trap'],
            ['es gibt auch Probleme mit KI', 'clue'],
            ['gut aufpassen und immer alles noch einmal lesen', 'trap'],
            ['ganz gut für das Büro', 'trap'],
          ],
          why: {
            en: 'Only 101 words (far below the 150-word B2 target), repeats basic words (“gut”, “schnell”, “viele”), barely develops bullet 4 with one vague line (“gut aufpassen”), and stays at simple B1 sentence patterns.',
            ne: 'जम्मा १०१ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gut / schnell / viele” बारम्बार दोहोरिन्छ, बुँदा ४ मा एउटा अस्पष्ट वाक्य मात्र छ, र वाक्य संरचना B1 स्तरमै अड्किएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Four paragraphs, 40w each', ne: '१. चार अनुच्छेद, हरेक ~४० शब्द' },
            en: 'Give each bullet its own paragraph of ~40 words so you hit 160–175 words smoothly without missing any prompt point.',
            ne: 'हरेक बुँदालाई ~४० शब्दको अलग अनुच्छेद दिनुहोस् — यसले कुनै बुँदा नछुटाई १६०–१७५ शब्द पुर्‍याउँछ।',
          },
          {
            label: { en: '2. Upgrade your connectors', ne: '२. B2 संयोजक थप्नुहोस्' },
            en: 'Replace plain “aber / und / deshalb” with “sofern”, “einerseits … andererseits”, “dennoch”, and “zusammenfassend”.',
            ne: 'सामान्य “aber / und / deshalb” को सट्टा “sofern”, “einerseits … andererseits”, “dennoch” र “zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Final 5-minute check', ne: '३. अन्तिम ५ मिनेट जाँच' },
            en: 'Verify word count (well above 75!), verb position after “weil / dass / sofern”, and noun capitalization.',
            ne: 'शब्द संख्या (७५ भन्दा धेरै माथि!), “weil / dass / sofern” पछि क्रियाको स्थान र नामको ठूलो अक्षर जाँच्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Nachricht (Scrambled Cards · ~100 Wörter · 40 Punkte)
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
          'Sie arbeiten in einem Projektteam in Leipzig. Wegen umfangreicher Gleisarbeiten auf Ihrer Bahnstrecke verlängert sich Ihr täglicher Arbeitsweg in den nächsten zwei Monaten um fast zwei Stunden. Sie möchten deshalb vorübergehend an zwei Tagen pro Woche von einem wohnortnahen Coworking-Space aus arbeiten. Schreiben Sie eine formelle E-Mail an Ihren Vorgesetzten, Herrn Dr. Lindemann. Achtung: Bringen Sie die vier Notizkarten in eine sinnvolle Reihenfolge! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie um ein kurzes Gespräch zur endgültigen Abstimmung.',
            en: 'Ask for a short meeting to finalize the plan. (Scrambled — put this 4th, at the end!)',
            ne: 'अन्तिम निर्णयका लागि छोटो भेटको समय माग्नुहोस्। (क्रम नमिलेको — अन्त्यमा चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie, wie die Erreichbarkeit im Team und der Datenschutz gesichert bleiben.',
            en: 'Explain how team availability and data privacy stay protected. (Put this 3rd!)',
            ne: 'टिमसँगको सम्पर्क र डाटा सुरक्षा कसरी सुरक्षित रहन्छ खुलाउनुहोस्। (तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie das aktuelle Problem auf Ihrem Arbeitsweg.',
            en: 'Describe the current problem on your daily commute. (Put this 1st right after the greeting!)',
            ne: 'अफिस आउजाउमा भइरहेको हालको समस्या बताउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für Ihre Arbeitsregelung in den nächsten zwei Monaten.',
            en: 'Make a concrete proposal for your work schedule over the next two months. (Put this 2nd!)',
            ne: 'आउँदो दुई महिनाको कार्यतालिकाबारे ठोस प्रस्ताव राख्नुहोस्। (दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed with concrete facts (commute issue, exact 2-day plan, reachability + privacy, short follow-up call). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड ठोस विवरणसहित समेटिनुपर्छ (यात्रा समस्या, २ दिने योजना, सम्पर्क+डाटा सुरक्षा, छोटो भेट)। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered cleanly (Betreff → Anrede → Problem → Proposal → Safeguards → Meeting request → Grußformel) with diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत क्रममा मिलाउने (Betreff → समस्या → प्रस्ताव → सुरक्षा → भेट अनुरोध → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean subordinate clause word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Workplace phrasing (“vorübergehende Regelung”, “Kernarbeitszeit”, “verschlüsselte VPN-Verbindung”, “persönlich abstimmen”).',
            ne: 'अफिसियल शब्दावली (“vorübergehende Regelung”, “Kernarbeitszeit”, “VPN-Verbindung”, “persönlich abstimmen”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Anfrage zu einer vorübergehenden mobilen Arbeitsregelung (Mai–Juni)

Sehr geehrter Herr Dr. Lindemann,

ich wende mich heute mit einer organisatorischen Bitte an Sie. Aufgrund der umfangreichen Gleisarbeiten auf meiner Regionalbahnstrecke verlängert sich mein täglicher Arbeitsweg in den kommenden zwei Monaten um nahezu zwei Stunden.

Ich würde Ihnen daher vorschlagen, während dieses Zeitraums jeweils dienstags und donnerstags aus einem ruhigen Coworking-Space in meinem Wohnort zu arbeiten, während ich an den übrigen drei Tagen regulär im Leipziger Büro anwesend bin.

Selbstverständlich bleibe ich während der gesamten Kernarbeitszeit telefonisch sowie im Teamchat uneingeschränkt erreichbar. Zudem arbeite ich ausschließlich auf dem Dienstlaptop über unsere verschlüsselte VPN-Verbindung und nutze für Kundengespräche abschließbare Telefonkabinen.

Könnten wir diese Regelung in den nächsten Tagen kurz persönlich abstimmen? Über eine Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Anfrage zu einer vorübergehenden mobilen Arbeitsregelung (Mai–Juni)', 'clue'],
            ['Aufgrund der umfangreichen Gleisarbeiten auf meiner Regionalbahnstrecke verlängert sich mein täglicher Arbeitsweg', 'answer'],
            ['Ich würde Ihnen daher vorschlagen, während dieses Zeitraums jeweils dienstags und donnerstags', 'answer'],
            ['während der gesamten Kernarbeitszeit telefonisch sowie im Teamchat uneingeschränkt erreichbar', 'answer'],
            ['ausschließlich auf dem Dienstlaptop über unsere verschlüsselte VPN-Verbindung', 'answer'],
            ['Könnten wir diese Regelung in den nächsten Tagen kurz persönlich abstimmen?', 'answer'],
          ],
          why: {
            en: '132 words. Reorders the 4 scrambled cards logically (3 → 4 → 2 → 1), includes a crisp Betreff, names concrete weekdays (Tue/Thu), addresses BOTH reachability and VPN/booth privacy, and uses polite Konjunktiv II (“würde Ihnen daher vorschlagen”, “Könnten wir …”).',
            ne: '१३२ शब्द। छरिएका ४ कार्डलाई सही क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र बार तोकिएको छ, सम्पर्क र VPN/डाटा सुरक्षा दुवै समेटिएको छ, र शिष्ट Konjunktiv II छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Herr Lindemann,

können wir bald kurz sprechen? Ich bin auch immer am Handy erreichbar. Der Zug fährt wegen Bauarbeiten jetzt ganz schlecht und ich brauche viel mehr Zeit am Morgen. Deshalb möchte ich zwei Tage pro Woche nicht ins Büro kommen, sondern in einem Coworking-Büro arbeiten. Das wäre für mich viel praktischer.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Lindemann', 'trap'],
            ['können wir bald kurz sprechen?', 'trap'],
            ['Der Zug fährt wegen Bauarbeiten jetzt ganz schlecht', 'clue'],
            ['Das wäre für mich viel praktischer', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 56 words (dangerously close to the 50-word 0-point cutoff). Copies the scrambled order (asks for a meeting before stating the issue!), omits Dr. title and data privacy completely, uses casual “Hallo / Viele Grüße”, and sounds self-centered (“viel praktischer”).',
            ne: 'जम्मा ५६ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेख्दा समस्या नबताउँदै भेट मागिएको छ, Dr. उपाधि र डाटा सुरक्षा छुटेको छ, र हाकिमलाई “Hallo / Viele Grüße” चलाइएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Un-scramble first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 note cards 1–4 (Problem → Concrete plan → Safeguards → Short meeting) before you start drafting.',
            ne: 'लेख्न सुरु गर्नुअघि ४ कार्डलाई १–४ क्रम (समस्या → ठोस योजना → सुरक्षा → छोटो भेट) मा मिलाउनुहोस्।',
          },
          {
            label: { en: '2. Keep formal Sie & title', ne: '२. औपचारिक Sie र उपाधि नछुटाउनुहोस्' },
            en: 'Include “Betreff”, “Sehr geehrter Herr Dr. Lindemann,”, lowercase start after comma, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff”, “Sehr geehrter Herr Dr. Lindemann,” (अल्पविरामपछि सानो अक्षर) र “Mit freundlichen Grüßen” + पूरा नाम लेख्नुहोस्।',
          },
          {
            label: { en: '3. Hit both halves of Card 2', ne: '३. दोहोरो बुँदा नछुटाउनुहोस्' },
            en: 'Cards with “und” (Erreichbarkeit UND Datenschutz) require BOTH details — skipping data protection costs content points.',
            ne: '“und” भएका कार्ड (सम्पर्क र डाटा सुरक्षा) मा दुवै पक्ष लेख्नुपर्छ — एउटा छुटेमा विषयवस्तुको अंक काटिन्छ।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SPRECHEN · 15 Minuten Vorbereitung · 2 Teile (Vortrag + Diskussion)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag halten (~4 min · 4 Strukturkarten · 5 Turns)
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
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum Thema „Arbeitsformen der Zukunft – Homeoffice, Büro oder Coworking?“. Gehen Sie auf alle vier Punkte ein und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden. Sie haben 15 Minuten Vorbereitungszeit für Teil 1 und Teil 2 gemeinsam.',
        promptTitle: 'Thema: Arbeitsformen der Zukunft – Homeoffice, Büro oder Coworking?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie mehrere moderne Arbeitsorte vor (z. B. klassisches Büro, Homeoffice, hybrides Arbeiten, Coworking-Space).',
            cue: 'Überblick geben · Wandel der Arbeitswelt',
          },
          {
            head: '2. Vor- und Nachteile abwägen',
            prompt: 'Vergleichen Sie wichtige Stärken und Schwächen der vorgestellten Arbeitsformen im Berufsalltag.',
            cue: 'Einerseits (Flexibilität, Pendelzeit) … andererseits (Isolation, Ablenkung)',
          },
          {
            head: '3. Eine Option genauer darstellen',
            prompt: 'Gehen Sie auf eine gewählte Arbeitsform (z. B. Coworking-Space oder Hybridmodell) mit Ablauf und Kosten näher ein.',
            cue: 'Fokus: z. B. wohnortnahes Coworking-Büro',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen.',
            cue: 'Zusammenfassend … Welche Erfahrungen haben Sie gemacht?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Wer sollte deiner Meinung nach eigentlich die monatlichen Kosten für einen Coworking-Platz übernehmen – die Beschäftigten selbst oder der Arbeitgeber?',
            en: 'Thanks for your clear talk! Who do you think should cover the monthly fee for a coworking desk — the employees themselves or the employer?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! तपाईंको विचारमा कोवर्किङ डेस्कको मासिक शुल्क कर्मचारी आफैँले तिर्नुपर्छ कि रोजगारदाताले?',
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Glauben Sie, dass klassische Firmenbüros in zehn Jahren völlig verschwunden sein werden?',
            en: 'Do you think traditional company offices will have completely disappeared in ten years?',
            ne: 'के तपाईंलाई लाग्छ १० वर्षपछि परम्परागत कम्पनी अफिसहरू पूरै हराउनेछन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Guten Tag! In meinem Vortrag möchte ich mich heute mit der Frage beschäftigen, wo wir in Zukunft arbeiten werden – im klassischen Büro, im Homeoffice oder im Coworking-Space. Seit der raschen Digitalisierung stehen vielen Berufstätigen mehrere Alternativen offen: Während manche weiterhin täglich in die Firmenzentrale pendeln, arbeiten andere dauerhaft von zu Hause, nutzen ein hybrides Modell oder mieten sich flexibel in einem Gemeinschaftsbüro ein.',
            marks: [
              ['In meinem Vortrag möchte ich mich heute mit der Frage beschäftigen', 'clue'],
              ['in die Firmenzentrale pendeln, arbeiten andere dauerhaft von zu Hause, nutzen ein hybrides Modell oder mieten sich flexibel in einem Gemeinschaftsbüro ein', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Besonders genauer vorstellen möchte ich den wohnortnahen Coworking-Space, weil er eine spannende Brücke zwischen Büro und Wohnung schlägt. Gegen eine Tages- oder Monatsgebühr erhält man dort einen voll ausgestatteten Schreibtisch, schnelles Internet, Drucker und schalldichte Kabinen für Telefonate. Gerade für Selbstständige oder Remote-Beschäftigte in kleinen Wohnungen bietet das eine professionelle Umgebung ganz ohne langen Arbeitsweg.',
            marks: [
              ['Besonders genauer vorstellen möchte ich den wohnortnahen Coworking-Space', 'clue'],
              ['Gegen eine Tages- oder Monatsgebühr erhält man dort einen voll ausgestatteten Schreibtisch, schnelles Internet, Drucker und schalldichte Kabinen', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Betrachten wir nun die Vor- und Nachteile der verschiedenen Modelle. Im Homeoffice spart man zwar enorm viel Pendelzeit und Geld, doch auf Dauer drohen soziale Isolation und fehlende Grenzen zwischen Arbeit und Freizeit. Im Coworking-Space hingegen knüpft man leicht Kontakte über Branchengrenzen hinweg und trennt Beruf und Privatleben klarer – auf der anderen Seite fallen zusätzliche Mietkosten an, und bei vertraulichen Projekten muss man sehr genau auf Datenschutz achten. Zusammenfassend halte ich ein hybrides Konzept aus zwei Tagen im Team und flexiblen Fokus-Tagen für am nachhaltigsten. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen!',
            marks: [
              ['Betrachten wir nun die Vor- und Nachteile', 'clue'],
              ['spart man zwar enorm viel Pendelzeit und Geld, doch auf Dauer drohen soziale Isolation', 'answer'],
              ['auf der anderen Seite fallen zusätzliche Mietkosten an, und bei vertraulichen Projekten muss man sehr genau auf Datenschutz achten', 'answer'],
              ['Zusammenfassend halte ich ein hybrides Konzept', 'clue'],
              ['ich freue mich jetzt auf Ihre Fragen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für den Überblick! Wer sollte deiner Meinung nach die monatlichen Kosten für einen Coworking-Platz bezahlen – die Angestellten oder die Firma?',
            marks: [
              ['die monatlichen Kosten für einen Coworking-Platz bezahlen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Das ist ein sehr wichtiger Punkt. Wenn ein Unternehmen selbst Bürofläche einspart, weil es weniger feste Schreibtische vorhält, finde ich es nur fair, dass der Arbeitgeber zumindest ein monatliches Budget für Coworking-Pässe bereitstellt. Nur wenn jemand völlig freiwillig einen teuren Premium-Standort wählt, sollte die Differenz privat getragen werden.',
            marks: [
              ['Das ist ein sehr wichtiger Punkt', 'clue'],
              ['zumindest ein monatliches Budget für Coworking-Pässe bereitstellt', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never read scripted sentences off your prep sheet! Jot down only 3–4 keywords per card, signpost each shift aloud (“Besonders genauer vorstellen …”, “Betrachten wir nun …”, “Zusammenfassend …”), and answer follow-up questions with a clear stance plus one concrete reason.',
          ne: 'तयारी पानाबाट पूरै वाक्य हेरेर नपढ्नुहोस्! हरेक कार्डमा ३–४ मुख्य शब्द मात्र टिप्नुहोस्, खण्ड बदल्दा स्पष्ट संकेत बोल्नुहोस् (“Besonders genauer vorstellen …”, “Zusammenfassend …”), र प्रश्नको जवाफमा एक स्पष्ट धारणा र कारण दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Budget 8m for Teil 1', ne: '१. भाग १ लाई ८ मिनेट' },
            en: 'Spend half of your 15-minute prep writing keyword clusters for all 4 cards so you still have 7 minutes left for Teil 2.',
            ne: '१५ मिनेट तयारीमध्ये ८ मिनेट भाग १ का ४ कार्डका मुख्य शब्द टिप्न र ७ मिनेट भाग २ का लागि राख्नुहोस्।',
          },
          {
            label: { en: '2. Hit every card clearly', ne: '२. चारै कार्ड स्पष्ट जोड्नुहोस्' },
            en: 'Examiners tick off all 4 structure cards in real time — announce alternatives, one deep dive, pros/cons, and conclusion explicitly.',
            ne: 'परीक्षकले चारै संरचना कार्ड जाँच्छन् — विकल्प, एउटा विस्तृत उदाहरण, फाइदा–बेफाइदा र निष्कर्ष स्पष्ट सुनाउनुहोस्।',
          },
          {
            label: { en: '3. Welcome Q&A warmly', ne: '३. प्रश्नोत्तर सहजै सम्हाल्नुहोस्' },
            en: 'Buy 2 seconds with “Das ist ein sehr wichtiger Punkt …” and give a nuanced, two-sentence answer instead of plain “Ja/Nein”.',
            ne: 'सोच्न २ सेकेन्ड लिन “Das ist ein sehr wichtiger Punkt …” भन्नुहोस् र केवल “Ja/Nein” नदिई तर्कसहित २ वाक्य बोल्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (Pro & Kontra · ~5 min · 6 Turns)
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
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Legen Sie Ihren Standpunkt klar dar, gehen Sie direkt auf die Argumente Ihres Partners ein und versuchen Sie am Ende, einen tragfähigen Kompromiss zu formulieren.',
        promptTitle: 'Streitfrage: Sollte die Viertagewoche bei vollem Lohnausgleich zum Standard werden?',
        cards: [
          {
            head: '1. Standpunkt zeigen',
            prompt: 'Nennen Sie sofort eine klare Haltung zur Viertagewoche bei vollem Gehalt.',
            cue: 'Meiner Ansicht nach … / Ich stehe einem allgemeinen Standard skeptisch gegenüber …',
          },
          {
            head: '2. Produktivität & Gesundheit',
            prompt: 'Weniger Erschöpfung und Burnout · konzentrierteres Arbeiten ohne endlose Meetings.',
            cue: 'Pro-Argumente gezielt belegen',
          },
          {
            head: '3. Wirtschaft & Branchen',
            prompt: 'Personalmangel in Pflege, Handwerk und Handel · steigende Lohnkosten für kleine Betriebe.',
            cue: 'Kontra-Argumente realistisch abwägen',
          },
          {
            head: '4. Gemeinsamer Kompromiss',
            prompt: 'Reagieren Sie auf die Einwände Ihres Partners und finden Sie eine branchenfähige Lösung.',
            cue: 'Könnten wir uns darauf einigen, dass …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Aber Studien aus Großbritannien zeigen doch, dass die meisten Firmen nach dem Test sogar weniger Krankheitstage hatten und der Umsatz stabil blieb! Warum sollten wir also weiter an starren fünf Tagen festhalten?',
            en: 'But studies from Britain show that most companies actually had fewer sick days after the trial and revenue stayed steady! So why should we keep clinging to a rigid five-day week?',
            ne: 'तर बेलायतका अध्ययनले त परीक्षणपछि धेरै कम्पनीमा बिरामी बिदा घट्यो र कारोबार स्थिर रह्यो भन्ने देखाउँछ नि! अनि किन अझै ५ दिनमै अड्किरहने?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Na gut, im Krankenhaus geht es nicht einfach mit vier Tagen für alle. Aber könnten wir nicht wenigstens für Bürotätigkeiten ein gesetzliches Recht auf die Viertagewoche einführen?',
            en: 'Fair enough, hospitals cannot simply switch everyone to four days. Still, couldn’t we at least introduce a legal right to a four-day week for office jobs?',
            ne: 'ठीक छ, अस्पतालमा सबैलाई ४ दिन मिल्दैन होला। तर कम्तीमा अफिसका कामका लागि त चार-दिने हप्ताको कानुनी अधिकार दिन सकिँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Lass uns direkt einsteigen. Ich finde die Idee der Viertagewoche zwar grundsätzlich attraktiv, stehe ihr als allgemeinem Standard für alle Branchen aber skeptisch gegenüber. In Deutschland fehlen schon heute hunderttausende Fachkräfte in der Pflege, in Kitas und im Handwerk – wenn dort pauschal ein Arbeitstag wegfällt, gerät die Versorgung schnell an ihre Grenzen.',
            marks: [
              ['stehe ihr als allgemeinem Standard für alle Branchen aber skeptisch gegenüber', 'answer'],
              ['fehlen schon heute hunderttausende Fachkräfte in der Pflege, in Kitas und im Handwerk', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Den Fachkräftemangel bestreite ich gar nicht, aber genau da sehe ich eher ein Pro-Argument! Pilottests haben gezeigt, dass Betriebe mit vier Tagen bei gleichem Lohn deutlich weniger Krankheitstage verzeichnen und endlich wieder neue Bewerber anlocken. Im Büro wird ohnehin zu viel Zeit in sinnlosen Meetings verschenkt.',
            marks: [
              ['Den Fachkräftemangel bestreite ich gar nicht, aber genau da sehe ich eher ein Pro-Argument', 'clue'],
              ['weniger Krankheitstage verzeichnen und endlich wieder neue Bewerber anlocken', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Da gebe ich dir teilweise recht – überflüssige Sitzungen zu streichen ist längst überfällig. Allerdings darf man nicht übersehen, dass bei demselben Wochenpensum in vier Tagen oft der tägliche Zeitdruck stark steigt. Und gerade kleine Familienbetriebe können sich bei vollem Lohnausgleich schlicht keine zusätzlichen Stellen leisten, um einen fünften Öffnungstag abzudecken.',
            marks: [
              ['Da gebe ich dir teilweise recht', 'clue'],
              ['Allerdings darf man nicht übersehen, dass bei demselben Wochenpensum in vier Tagen oft der tägliche Zeitdruck stark steigt', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Das leuchtet mir ein, gerade für kleine Läden oder Kliniken wäre ein Gesetz zu starr. Aber wie fändest du es, wenn zumindest größere Unternehmen verpflichtet würden, freiwillige Testphasen oder flexible Stundenkonten anzubieten?',
            marks: [
              ['gerade für kleine Läden oder Kliniken wäre ein Gesetz zu starr', 'clue'],
              ['freiwillige Testphasen oder flexible Stundenkonten anzubieten', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'In diese Richtung kommen wir definitiv zusammen! Mein Kompromissvorschlag wäre: Kein gesetzlicher Standard für alle, sondern ein tariflicher Anspruch darauf, dass Teams gemeinsam mit der Geschäftsleitung flexible Modelle prüfen – also entweder echte Viertagewoche dort, wo es organisatorisch passt, oder kürzere Wochenstunden verteilt auf fünf Tage. Könntest du dich damit anfreunden?',
            marks: [
              ['Mein Kompromissvorschlag wäre', 'clue'],
              ['Kein gesetzlicher Standard für alle, sondern ein tariflicher Anspruch darauf, dass Teams gemeinsam mit der Geschäftsleitung flexible Modelle prüfen', 'answer'],
              ['Könntest du dich damit anfreunden?', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Ja, das ist eine sehr realistische Lösung! So profitieren mehr Beschäftigte von besserer Erholung, ohne dass wichtige Versorgungsbereiche überfordert werden. Dann halten wir diesen Kompromiss als gemeinsames Ergebnis fest.',
            marks: [
              ['das ist eine sehr realistische Lösung', 'clue'],
              ['halten wir diesen Kompromiss als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'B2 examiners score genuine back-and-forth interaction heavily. Acknowledge your partner’s point first (“Da gebe ich dir teilweise recht, allerdings …”), push back politely with a concrete counter-example, and steer actively toward a shared compromise in the final minute.',
          ne: 'B2 परीक्षकले वास्तविक दोहोरो संवाद (Interaction) मा धेरै अंक दिन्छन्। पहिला साथीको तर्क स्वीकार्दै काट्नुहोस् (“Da gebe ich dir teilweise recht, allerdings …”), ठोस उदाहरण दिनुहोस् र अन्तिम मिनेटमा साझा सम्झौतामा पुग्नुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Prep 2 Pro + 2 Contra', ne: '१. २ पक्ष + २ विपक्ष टिप्नुहोस्' },
            en: 'Use the remaining 7 prep minutes to jot 2 strong points for your side, 2 partner objections to answer, and 1 fallback compromise.',
            ne: 'बाँकी ७ मिनेट तयारीमा आफ्नो पक्षका २ तर्क, साथीले उठाउन सक्ने २ प्रतिवाद र १ साझा सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. Bounce every turn', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Avoid long monologues: speak 30–40 seconds per turn, pick up one phrase your partner just said, and pass the floor back with a question.',
            ne: 'लामो भाषण नगर्नुहोस्: एक पालोमा ३०–४० सेकेन्ड मात्र बोल्नुहोस्, साथीको अघिल्लो बुँदा समातेर काट्नुहोस् र प्रश्न सोधेर पालो दिनुहोस्।',
          },
          {
            label: { en: '3. Close with agreement', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, open the compromise cleanly with “Mein Kompromissvorschlag wäre …” so you finish united on time.',
            ne: 'चौथो मिनेटतिर “Mein Kompromissvorschlag wäre …” भन्दै समयमै स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_01
