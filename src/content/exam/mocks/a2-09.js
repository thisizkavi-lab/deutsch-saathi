// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 09)
// Theme: Familie & Feste (Birthday party planning, wedding invitation, family visit, gift ideas, weekend event center)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_09 = {
  id: 'a2-09',
  level: 'a2',
  title: 'Übungssatz 09 · Familie & Feste',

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
          prompt: 'Wo findet das Familienfest im Park heute Nachmittag statt?',
          options: [
            { key: 'a', label: 'a', text: 'Vor dem alten Brunnen.' },
            { key: 'b', label: 'b', text: 'Auf der großen Festwiese.' },
            { key: 'c', label: 'c', text: 'Im kleinen Gewächshaus.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Seidel (Konditorei „Zuckerbaum“)',
                gender: 'female',
                de: 'Guten Tag, Frau Hartmann, hier spricht Frau Seidel von der Konditorei „Zuckerbaum“. Ich rufe wegen der Erdbeertorte zum sechzigsten Geburtstag Ihrer Mutter an.',
                marks: [
                  ['Erdbeertorte zum sechzigsten Geburtstag', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seidel (Konditorei „Zuckerbaum“)',
                gender: 'female',
                de: 'Eigentlich wollten wir die Torte schon am Freitagnachmittag um 17 Uhr fertig haben, aber unsere frischen Erdbeeren kommen erst morgen früh vom Bauernhof. Bitte holen Sie die Torte am Samstagvormittag bis 11 Uhr 30 bei uns ab. Am Sonntag haben wir leider geschlossen.',
                marks: [
                  ['am Freitagnachmittag um 17 Uhr', 'trap'],
                  ['holen Sie die Torte am Samstagvormittag bis 11 Uhr 30 bei uns ab', 'answer'],
                  ['Am Sonntag haben wir leider geschlossen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wann kann Frau Hartmann die Geburtstagstorte abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Samstagvormittag bis 11 Uhr 30.' },
                  { key: 'b', label: 'b', text: 'Am Freitagnachmittag um 17 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Sonntagmorgen um 9 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Planänderungs-Falle („Eigentlich … aber“)',
                  en: 'Changed pickup time trap ("actually ... but")',
                  ne: 'समय सरेको जाल ("पहिले ... तर अहिले")',
                },
                evidence: 'Bitte holen Sie die Torte am Samstagvormittag bis 11 Uhr 30 bei uns ab.',
                explain: {
                  en: 'Friday at 17:00 was the old plan ("Eigentlich"), and the bakery is closed on Sunday. Because the fresh strawberries arrive the next morning, she must pick up the cake on Saturday morning by 11:30 (a).',
                  ne: 'शुक्रबार १७ बजे पुरानो योजना मात्र थियो ("Eigentlich") र आइतबार बेकरी बन्द हुन्छ। ताजा स्ट्रबेरी भोलि बिहान आउने भएकाले शनिबार बिहान ११:३० भित्र केक लिनुपर्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Bahnhofsdurchsage',
                gender: 'male',
                de: 'Achtung am Hauptbahnhof Augsburg! Eine aktuelle Information zum ICE 614 aus Nürnberg, planmäßige Ankunft um 14 Uhr 20.',
                marks: [
                  ['planmäßige Ankunft um 14 Uhr 20', 'trap'],
                ],
              },
              {
                speaker: 'Bahnhofsdurchsage',
                gender: 'male',
                de: 'Zuerst wurden nur fünfzehn Minuten gemeldet, also 14 Uhr 35, doch wegen eines langsamen Güterzugs auf der Strecke dauert es länger. Unser Zug hat leider dreißig Minuten Verspätung und kommt erst um 14 Uhr 50 auf Gleis 4 an. Wir bitten um Entschuldigung!',
                marks: [
                  ['nur fünfzehn Minuten gemeldet, also 14 Uhr 35', 'trap'],
                  ['kommt erst um 14 Uhr 50 auf Gleis 4 an', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wann kommt der ICE aus Nürnberg heute in Augsburg an?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 14 Uhr 20.' },
                  { key: 'b', label: 'b', text: 'Um 14 Uhr 35.' },
                  { key: 'c', label: 'c', text: 'Um 14 Uhr 50.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Doppelte Zeit-Korrektur (14:20 → 14:35 → 14:50)',
                  en: 'Updated train-delay time trap',
                  ne: 'दुईपटक बदलिएको रेल समयको जाल',
                },
                evidence: 'Unser Zug hat leider dreißig Minuten Verspätung und kommt erst um 14 Uhr 50 auf Gleis 4 an.',
                explain: {
                  en: '14:20 was the scheduled time and 14:35 was the earlier 15-minute estimate. Because of a slow freight train, the ICE is 30 minutes late and arrives at 14:50 (c).',
                  ne: '१४:२० नियमित समय र १४:३५ पहिलेको १५ मिनेट ढिलो अनुमान मात्र थियो। मालवाहक रेलले गर्दा अहिले ३० मिनेट ढिलो भएर १४:५० मा आइपुग्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Radio-Moderatorin',
                gender: 'female',
                de: 'Liebe Hörerinnen und Hörer von Radio Augsburg, hier kommt unser Tipp für den Familiensonntag! Im Eventzentrum „Sonnenhof“ gibt es morgen von 10 bis 18 Uhr ein großes Familienfest mit Musik, Bastelstationen und Zaubershow.',
                marks: [
                  ['Eventzentrum „Sonnenhof“', 'clue'],
                ],
              },
              {
                speaker: 'Radio-Moderatorin',
                gender: 'female',
                de: 'Erwachsene zahlen an der Tageskasse acht Euro Eintritt, und für Jugendliche zwischen zwölf und siebzehn Jahren kostet das Ticket vier Euro. Für Kinder unter zwölf Jahren ist der Eintritt am Sonntag komplett kostenlos. Schauen Sie gern vorbei!',
                marks: [
                  ['Erwachsene zahlen an der Tageskasse acht Euro', 'trap'],
                  ['Jugendliche zwischen zwölf und siebzehn Jahren kostet das Ticket vier Euro', 'trap'],
                  ['Für Kinder unter zwölf Jahren ist der Eintritt am Sonntag komplett kostenlos.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Was kostet der Eintritt für Kinder unter zwölf Jahren am Sonntag?',
                options: [
                  { key: 'a', label: 'a', text: 'Acht Euro.' },
                  { key: 'b', label: 'b', text: 'Nichts.' },
                  { key: 'c', label: 'c', text: 'Vier Euro.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Altersgruppen- & Preis-Falle',
                  en: 'Age-tier ticket price trap',
                  ne: 'उमेर समूह र टिकट मूल्यको जाल',
                },
                evidence: 'Für Kinder unter zwölf Jahren ist der Eintritt am Sonntag komplett kostenlos.',
                explain: {
                  en: 'Adults pay 8 euros and teens aged 12 to 17 pay 4 euros. Children under 12 get in completely free ("komplett kostenlos" = "Nichts") (b).',
                  ne: 'ठूला मान्छेलाई ८ युरो र १२ देखि १७ वर्षकालाई ४ युरो पर्छ। १२ वर्षमुनिका केटाकेटीलाई आइतबार पूरै निःशुल्क ("komplett kostenlos" = "Nichts") छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Herr Özdemir (Blumenladen „Blütenzeit“)',
                gender: 'male',
                de: 'Hallo Frau Keller, hier ist Herr Özdemir vom Blumenladen „Blütenzeit“ wegen der Blumendeko für die Hochzeit von Nadja und Sven am Samstag.',
                marks: [
                  ['Blumendeko für die Hochzeit', 'clue'],
                ],
              },
              {
                speaker: 'Herr Özdemir (Blumenladen „Blütenzeit“)',
                gender: 'male',
                de: 'Sie hatten ja rote Rosen und weiße Lilien angefragt, aber leider sind die roten Rosen diese Woche nicht schön genug. Sonnenblumen passen auch nicht in die kleinen Vasen. Deshalb liefern wir für die Tische frische weiße Rosen und gelbe Tulpen. Rufen Sie mich bitte kurz an, ob das für Sie passt!',
                marks: [
                  ['leider sind die roten Rosen diese Woche nicht schön genug', 'trap'],
                  ['Sonnenblumen passen auch nicht', 'trap'],
                  ['liefern wir für die Tische frische weiße Rosen und gelbe Tulpen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Blumen liefert Herr Özdemir für die Hochzeit?',
                options: [
                  { key: 'a', label: 'a', text: 'Weiße Rosen und gelbe Tulpen.' },
                  { key: 'b', label: 'b', text: 'Rote Rosen und weiße Lilien.' },
                  { key: 'c', label: 'c', text: 'Nur bunte Sonnenblumen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ersatz-Auswahl-Falle („Deshalb liefern wir …“)',
                  en: 'Replacement flowers trap ("therefore we deliver...")',
                  ne: 'बदलिएको फूलको छनोट जाल',
                },
                evidence: 'Deshalb liefern wir für die Tische frische weiße Rosen und gelbe Tulpen.',
                explain: {
                  en: 'Red roses were not good enough this week and sunflowers do not fit the small vases. Instead ("Deshalb"), he is delivering white roses and yellow tulips (a).',
                  ne: 'रातो गुलाब यो हप्ता राम्रो आएन र सूर्यमुखी सानो फूलदानीमा मिल्दैन। त्यसैले ("Deshalb") उनले सेतो गुलाब र पहेँलो ट्युलिप पठाउँदै छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Durchsage im Kaufhaus',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden, suchen Sie noch ein Geschenk für einen Geburtstag oder eine Hochzeit? Dann nutzen Sie gern unseren kostenlosen Einpackservice!',
                marks: [
                  ['kostenlosen Einpackservice', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Kaufhaus',
                gender: 'female',
                de: 'Unser normaler Tisch im Erdgeschoss an der Kasse wird heute leider umgebaut. Im ersten Stock bei den Büchern verkaufen wir zwar schönes Geschenkpapier, aber verpacken dort nicht. Heute packen unsere Mitarbeiter Ihre Geschenke im dritten Stock direkt neben dem Café kostenlos ein.',
                marks: [
                  ['im Erdgeschoss an der Kasse wird heute leider umgebaut', 'trap'],
                  ['Im ersten Stock bei den Büchern verkaufen wir zwar schönes Geschenkpapier, aber verpacken dort nicht', 'trap'],
                  ['im dritten Stock direkt neben dem Café kostenlos ein', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo werden heute Geschenke kostenlos eingepackt?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Erdgeschoss an der Kasse.' },
                  { key: 'b', label: 'b', text: 'Im ersten Stock bei den Büchern.' },
                  { key: 'c', label: 'c', text: 'Im dritten Stock neben dem Café.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Etagen-Umzugs-Falle (Umbau & „zwar … aber“)',
                  en: 'Relocated service-desk floor trap',
                  ne: 'तला सरेको र "zwar ... aber" को जाल',
                },
                evidence: 'Heute packen unsere Mitarbeiter Ihre Geschenke im dritten Stock direkt neben dem Café kostenlos ein.',
                explain: {
                  en: 'The usual ground-floor desk is being remodeled, and the 1st-floor book section only sells paper without wrapping. Today free wrapping is on the 3rd floor next to the café (c).',
                  ne: 'भुइँतलाको सधैँको टेबल मर्मत भइरहेको छ र पहिलो तलामा कागज मात्र बेचिन्छ, प्याक गरिँदैन। आज तेस्रो तलाको क्याफे छेउमा निःशुल्क प्याक गरिन्छ (c)।',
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
          'Sie hören ein Gespräch. Sie hören den Text einmal. Lakshmi und Florian planen eine Überraschungsparty zum 30. Geburtstag ihrer Freundin Tanja. Wer übernimmt welche Aufgabe? Wählen Sie für die Aufgaben 6 bis 10 die passende Lösung: a bis g. (a Getränke besorgen · b Eine Geburtstagstorte backen · c Fotos und ein Album machen · d Die Musik vorbereiten · e Den Garten schmücken · f Ein Geschenk für alle kaufen · g Salate zubereiten). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'Getränke besorgen' },
            { key: 'b', label: 'b', text: 'Eine Geburtstagstorte backen' },
            { key: 'c', label: 'c', text: 'Fotos und ein Album machen' },
            { key: 'd', label: 'd', text: 'Die Musik vorbereiten' },
            { key: 'e', label: 'e', text: 'Den Garten schmücken' },
            { key: 'f', label: 'f', text: 'Ein Geschenk für alle kaufen' },
            { key: 'g', label: 'g', text: 'Salate zubereiten' },
          ],
          answer: 'g',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Hi Lakshmi! Am Samstag steigt endlich unsere Überraschungsparty für Tanja. Hast du schon eine Übersicht, wer was übernimmt?',
                marks: [
                  ['Überraschungsparty für Tanja', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, schau mal auf meinen Zettel! Ich selbst mache am Samstagvormittag zwei große Salate – einen Kartoffelsalat und einen frischen Gurkensalat.',
                marks: [
                  ['Ich selbst mache am Samstagvormittag zwei große Salate', 'clue'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Super, deine Salate schmecken immer toll! Soll ich dann eine Geburtstagstorte für Tanja backen?',
                marks: [
                  ['eine Geburtstagstorte für Tanja backen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ach nein, eine Torte müssen wir gar nicht selbst backen, ich habe schon eine bei der Bäckerei bestellt. Viel wichtiger: Du hast doch die besten Lautsprecher! Kannst du die Musik und eine gute Playlist für den Abend vorbereiten?',
                marks: [
                  ['eine Torte müssen wir gar nicht selbst backen', 'trap'],
                  ['Kannst du die Musik und eine gute Playlist für den Abend vorbereiten?', 'answer'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Na klar, Musik mache ich total gern! Und was macht Katja? Sie wollte doch das gemeinsame Geschenk kaufen, oder?',
                marks: [
                  ['was macht Katja?', 'clue'],
                  ['das gemeinsame Geschenk kaufen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das haben wir getauscht, weil Katja so kreativ ist. Katja kommt schon um drei Uhr mit Lichterketten und bunten Luftballons und schmückt den ganzen Garten.',
                marks: [
                  ['Katja kommt schon um drei Uhr mit Lichterketten und bunten Luftballons und schmückt den ganzen Garten.', 'answer'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Das wird bestimmt hübsch aussehen! Und Emre – bringt er seine Kamera mit und macht die Fotos?',
                marks: [
                  ['Und Emre', 'clue'],
                  ['bringt er seine Kamera mit und macht die Fotos?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nee, Emre hat ein großes Auto, deshalb fährt er am Samstagmorgen zum Markt und besorgt alle Getränke – also Wasser, Apfelsaft und Limonade.',
                marks: [
                  ['besorgt alle Getränke', 'answer'],
                ],
              },
              {
                speaker: 'Florian',
                gender: 'male',
                de: 'Sehr praktisch! Wer kümmert sich denn jetzt um das große Geburtstagsgeschenk von unserer ganzen Gruppe?',
                marks: [
                  ['das große Geburtstagsgeschenk von unserer ganzen Gruppe', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das macht Sofia! Sie hat das Geld von allen eingesammelt und kauft morgen den großen Büchergutschein und den Bilderrahmen für uns alle. Und Moritz kommt pünktlich um fünf mit seiner guten Kamera – er macht während der Party viele Fotos und bastelt danach ein kleines Fotoalbum für Tanja.',
                marks: [
                  ['Das macht Sofia!', 'answer'],
                  ['kauft morgen den großen Büchergutschein und den Bilderrahmen für uns alle.', 'answer'],
                  ['Moritz', 'clue'],
                  ['macht während der Party viele Fotos und bastelt danach ein kleines Fotoalbum für Tanja.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Florian',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke besorgen' },
                  { key: 'b', label: 'b', text: 'Eine Geburtstagstorte backen' },
                  { key: 'c', label: 'c', text: 'Fotos und ein Album machen' },
                  { key: 'd', label: 'd', text: 'Die Musik vorbereiten' },
                  { key: 'e', label: 'e', text: 'Den Garten schmücken' },
                  { key: 'f', label: 'f', text: 'Ein Geschenk für alle kaufen' },
                  { key: 'g', label: 'g', text: 'Salate zubereiten' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Abgelehnte Aufgabe („gar nicht selbst backen“)',
                  en: 'Rejected cake-baking offer trap',
                  ne: 'अस्वीकृत कामको जाल ("आफैँ केक बनाउनु पर्दैन")',
                },
                evidence: 'Kannst du die Musik und eine gute Playlist für den Abend vorbereiten?',
                explain: {
                  en: 'Florian offers to bake a birthday cake (b), but Lakshmi already ordered one from the bakery. Instead, Florian agrees to prepare the music and playlist (d).',
                  ne: 'फ्लोरियानले केक बनाउने (b) सोध्छन्, तर लक्ष्मीले बेकरीमा पहिल्यै अर्डर गरिसकिन्। त्यसको सट्टा फ्लोरियानले सङ्गीत र प्लेलिस्ट तयार पार्छन् (d)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Katja',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke besorgen' },
                  { key: 'b', label: 'b', text: 'Eine Geburtstagstorte backen' },
                  { key: 'c', label: 'c', text: 'Fotos und ein Album machen' },
                  { key: 'd', label: 'd', text: 'Die Musik vorbereiten' },
                  { key: 'e', label: 'e', text: 'Den Garten schmücken' },
                  { key: 'f', label: 'f', text: 'Ein Geschenk für alle kaufen' },
                  { key: 'g', label: 'g', text: 'Salate zubereiten' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Aufgaben-Tausch-Falle („Das haben wir getauscht“)',
                  en: 'Swapped-role trap',
                  ne: 'जिम्मेवारी साटिएको जाल',
                },
                evidence: 'Katja kommt schon um drei Uhr mit Lichterketten und bunten Luftballons und schmückt den ganzen Garten.',
                explain: {
                  en: 'Florian thought Katja was buying the group gift (f), but they swapped roles: Katja decorates the garden with lights and balloons (e).',
                  ne: 'फ्लोरियानले काट्जाले साझा उपहार किन्छिन् (f) भन्ने सोचेका थिए, तर काम साटियो: काट्जाले बत्ती र बेलुनले बगैँचा सजाउँछिन् (e)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Emre',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke besorgen' },
                  { key: 'b', label: 'b', text: 'Eine Geburtstagstorte backen' },
                  { key: 'c', label: 'c', text: 'Fotos und ein Album machen' },
                  { key: 'd', label: 'd', text: 'Die Musik vorbereiten' },
                  { key: 'e', label: 'e', text: 'Den Garten schmücken' },
                  { key: 'f', label: 'f', text: 'Ein Geschenk für alle kaufen' },
                  { key: 'g', label: 'g', text: 'Salate zubereiten' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Falsche Vermutung („Nee, Emre hat ein großes Auto“)',
                  en: 'Wrong-guess correction trap',
                  ne: 'गलत अनुमान सच्याइने जाल',
                },
                evidence: 'Nee, Emre hat ein großes Auto, deshalb fährt er am Samstagmorgen zum Markt und besorgt alle Getränke – also Wasser, Apfelsaft und Limonade.',
                explain: {
                  en: 'Florian guesses Emre is taking photos (c), but Lakshmi says no ("Nee"): Emre has a big car and picks up all the drinks (a).',
                  ne: 'फ्लोरियानले एम्रेले फोटो खिच्छन् (c) भनी सोध्छन्, तर लक्ष्मी "Nee" भन्छिन्: एम्रेको ठूलो गाडी भएकाले उनले सबै ड्रिङ्क्स (पानी, जुस र लेमोनेड) ल्याउँछन् (a)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Sofia',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke besorgen' },
                  { key: 'b', label: 'b', text: 'Eine Geburtstagstorte backen' },
                  { key: 'c', label: 'c', text: 'Fotos und ein Album machen' },
                  { key: 'd', label: 'd', text: 'Die Musik vorbereiten' },
                  { key: 'e', label: 'e', text: 'Den Garten schmücken' },
                  { key: 'f', label: 'f', text: 'Ein Geschenk für alle kaufen' },
                  { key: 'g', label: 'g', text: 'Salate zubereiten' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Rückbezug auf vorherige Frage („Das macht Sofia!“)',
                  en: 'Answer linked to earlier question',
                  ne: 'अघिल्लो प्रश्नसँग जोडिएको उत्तर',
                },
                evidence: 'Das macht Sofia! Sie hat das Geld von allen eingesammelt und kauft morgen den großen Büchergutschein und den Bilderrahmen für uns alle.',
                explain: {
                  en: 'Florian asks who is handling the big group birthday gift, and Lakshmi answers that Sofia collected the money and is buying the gift for everyone (f).',
                  ne: 'फ्लोरियानले समूहको ठूलो उपहार कसले किन्छ भनेर सोध्छन्, अनि लक्ष्मीले सोफियाले पैसा उठाएर सबैको तर्फबाट उपहार किन्ने (f) बताउँछिन्।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Moritz',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke besorgen' },
                  { key: 'b', label: 'b', text: 'Eine Geburtstagstorte backen' },
                  { key: 'c', label: 'c', text: 'Fotos und ein Album machen' },
                  { key: 'd', label: 'd', text: 'Die Musik vorbereiten' },
                  { key: 'e', label: 'e', text: 'Den Garten schmücken' },
                  { key: 'f', label: 'f', text: 'Ein Geschenk für alle kaufen' },
                  { key: 'g', label: 'g', text: 'Salate zubereiten' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence task assignment',
                  ne: 'अन्तिम वाक्यको जिम्मेवारी मिलान',
                },
                evidence: 'Und Moritz kommt pünktlich um fünf mit seiner guten Kamera – er macht während der Party viele Fotos und bastelt danach ein kleines Fotoalbum für Tanja.',
                explain: {
                  en: 'In the last sentence, Lakshmi explains that Moritz brings his good camera to take party photos and make a small photo album for Tanja (c).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले मोरिट्ज क्यामेरा लिएर आउने अनि फोटो खिचेर तान्याको लागि सानो एल्बम बनाइदिने (c) बताउँछिन्।',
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
                speaker: 'Hannah',
                gender: 'female',
                de: 'Niklas, nächste Woche ist ja die Hochzeit von Nadja und Sven! Haben wir schon eine Idee für ein Geschenk? Vielleicht ein schönes italienisches Kochbuch?',
                marks: [
                  ['ein schönes italienisches Kochbuch?', 'trap'],
                ],
              },
              {
                speaker: 'Niklas',
                gender: 'male',
                de: 'Hm, bei ihnen im Regal stehen schon mindestens zwanzig Kochbücher. Was hältst du von zwei schicken Weingläsern?',
                marks: [
                  ['mindestens zwanzig Kochbücher', 'clue'],
                  ['zwei schicken Weingläsern?', 'trap'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Gläser schenken bestimmt schon viele andere Verwandte, und sie haben gar nicht viel Platz in der Küche. Aber sie gehen doch so gern schick essen!',
                marks: [
                  ['gar nicht viel Platz in der Küche', 'clue'],
                  ['gehen doch so gern schick essen', 'clue'],
                ],
              },
              {
                speaker: 'Niklas',
                gender: 'male',
                de: 'Stimmt! Super, dann holen wir morgen einen Gutschein für ihr Lieblingsrestaurant in der Altstadt.',
                marks: [
                  ['einen Gutschein für ihr Lieblingsrestaurant in der Altstadt.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was schenken Hannah und Niklas dem Brautpaar?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Kochbuch.' },
                  { key: 'b', label: 'b', text: 'Einen Gutschein für ein Restaurant.' },
                  { key: 'c', label: 'c', text: 'Zwei Weingläser.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Alle-drei-genannt-Falle (Ausschlussverfahren)',
                  en: 'Three-option elimination trap',
                  ne: 'तीनवटै विकल्प भनेर छान्ने जाल',
                },
                evidence: 'Super, dann holen wir morgen einen Gutschein für ihr Lieblingsrestaurant in der Altstadt.',
                explain: {
                  en: 'The couple already has 20 cookbooks (a) and little kitchen space for glasses (c). Hannah and Niklas settle on a voucher for their favorite restaurant (b).',
                  ne: 'उनीहरूसँग पहिले नै २० वटा कुकबुक छन् (a) र गिलास राख्ने ठाउँ कम छ (c)। अन्त्यमा उनीहरूको मन पर्ने रेस्टुरेन्टको भाउचर किन्ने पक्का गर्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Basti',
                gender: 'male',
                de: 'Mama, Oma und Opa sind ja am Wochenende zu Besuch! Wollen wir am Sonntag mit ihnen in den Zoo gehen?',
                marks: [
                  ['in den Zoo gehen?', 'trap'],
                ],
              },
              {
                speaker: 'Mutter',
                gender: 'female',
                de: 'Im Zoo muss man sehr weit laufen, Basti, und Opas Knie tut im Moment ein bisschen weh. Wie wäre es stattdessen mit dem Theater am Nachmittag?',
                marks: [
                  ['Opas Knie tut im Moment ein bisschen weh', 'clue'],
                  ['mit dem Theater am Nachmittag?', 'trap'],
                ],
              },
              {
                speaker: 'Basti',
                gender: 'male',
                de: 'Da habe ich vorhin im Internet geschaut – für Sonntag gibt es leider keine Karten mehr, alles ist ausverkauft! Aber der See ist nur zwanzig Minuten mit dem Auto weg, und da gibt es ein Café direkt am Wasser.',
                marks: [
                  ['für Sonntag gibt es leider keine Karten mehr, alles ist ausverkauft', 'clue'],
                  ['der See ist nur zwanzig Minuten mit dem Auto weg', 'answer'],
                ],
              },
              {
                speaker: 'Mutter',
                gender: 'female',
                de: 'Oh ja, da muss Opa nicht weit gehen und wir können Kaffee und Kuchen bestellen. Perfekt, dann fahren wir am Sonntag gemütlich an den See!',
                marks: [
                  ['dann fahren wir am Sonntag gemütlich an den See!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wohin fährt die Familie am Sonntag mit den Großeltern?',
                options: [
                  { key: 'a', label: 'a', text: 'An den See.' },
                  { key: 'b', label: 'b', text: 'In den Zoo.' },
                  { key: 'c', label: 'c', text: 'Ins Theater.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausverkauft- & Rücksichts-Falle',
                  en: 'Sold-out & physical-limit trap',
                  ne: 'टिकट सकिएको र शारीरिक अवस्थाको जाल',
                },
                evidence: 'Perfekt, dann fahren wir am Sonntag gemütlich an den See!',
                explain: {
                  en: 'The zoo requires too much walking for Grandpa’s sore knee (b), and the Sunday theater show is sold out (c). They decide to drive to the lake (a).',
                  ne: 'हजुरबुबाको घुँडा दुख्ने भएकाले चिडियाखाना धेरै हिँड्नुपर्छ (b) र थिएटरको टिकट सकिइसकेको छ (c)। अन्त्यमा तालतिर जाने पक्का गर्छन् (a)।',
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
                de: 'Klara, ich bin am Samstag zum ersten Mal auf einer Hochzeit in Deutschland und weiß gar nicht, was ich anziehen soll! Ist mein weißes Sommerkleid gut?',
                marks: [
                  ['mein weißes Sommerkleid', 'trap'],
                ],
              },
              {
                speaker: 'Klara',
                gender: 'female',
                de: 'Gut, dass du fragst! Auf einer Hochzeit hier trägt eigentlich nur die Braut Weiß. Was hast du noch im Schrank?',
                marks: [
                  ['trägt eigentlich nur die Braut Weiß', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, danke für den Tipp! Dann habe ich noch eine blaue Stoffhose mit einem einfachen weißen T-Shirt – oder mein langes grünes Kleid.',
                marks: [
                  ['eine blaue Stoffhose mit einem einfachen weißen T-Shirt', 'trap'],
                  ['mein langes grünes Kleid', 'answer'],
                ],
              },
              {
                speaker: 'Klara',
                gender: 'female',
                de: 'Eine Hose mit T-Shirt ist für eine Hochzeit zu einfach, aber dein grünes Kleid sieht wunderbar aus!',
                marks: [
                  ['zu einfach', 'clue'],
                  ['dein grünes Kleid sieht wunderbar aus', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stimmt, das grüne Kleid ist festlich und bequem – genau das ziehe ich an!',
                marks: [
                  ['genau das ziehe ich an!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was zieht Lakshmi zur Hochzeit an?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein weißes Kleid.' },
                  { key: 'b', label: 'b', text: 'Eine blaue Hose mit T-Shirt.' },
                  { key: 'c', label: 'c', text: 'Ein grünes Kleid.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kleiderregel-Falle (Weiß = nur Braut)',
                  en: 'Dress-code elimination trap',
                  ne: 'बिहेको पोसाक नियमको जाल',
                },
                evidence: 'Stimmt, das grüne Kleid ist festlich und bequem – genau das ziehe ich an!',
                explain: {
                  en: 'Klara explains that only the bride wears white (a), and trousers with a T-shirt are too plain (b). Lakshmi picks her festive green dress (c).',
                  ne: 'क्लाराले बिहेमा सेतो लुगा बेहुलीले मात्र लगाउँछिन् (a) र पाइन्ट–टिसर्ट अलि साधारण हुन्छ (b) भन्छिन्। लक्ष्मीले आफ्नो हरियो लुगा छान्छिन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Herr Schröder',
                gender: 'male',
                de: 'Guten Tag! Ich möchte für den 50. Hochzeitstag meiner Eltern einen Raum im Eventzentrum „Sonnenhof“ mieten. Wir erwarten etwa fünfunddreißig Gäste.',
                marks: [
                  ['etwa fünfunddreißig Gäste', 'clue'],
                ],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Herzlichen Glückwunsch an Ihre Eltern! Unser großer Festsaal ist für bis zu hundertzwanzig Personen – für fünfunddreißig Gäste wirkt er aber viel zu leer.',
                marks: [
                  ['großer Festsaal', 'trap'],
                  ['viel zu leer', 'clue'],
                ],
              },
              {
                speaker: 'Herr Schröder',
                gender: 'male',
                de: 'Verstehe. Und wie ist es mit dem kleinen Kaminzimmer?',
                marks: [
                  ['kleinen Kaminzimmer?', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Im Kaminzimmer haben leider nur zwanzig Leute Platz. Perfekt für Ihre Gruppe ist unser heller Gartenpavillon: Dort sitzen bis zu vierzig Personen gemütlich zusammen und können direkt auf die Terrasse gehen.',
                marks: [
                  ['nur zwanzig Leute Platz', 'clue'],
                  ['Perfekt für Ihre Gruppe ist unser heller Gartenpavillon', 'answer'],
                ],
              },
              {
                speaker: 'Herr Schröder',
                gender: 'male',
                de: 'Das klingt ideal! Dann reserviere ich sehr gern den Gartenpavillon für unseren Samstag.',
                marks: [
                  ['reserviere ich sehr gern den Gartenpavillon', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welchen Raum bucht Herr Schröder für das Familienfest?',
                options: [
                  { key: 'a', label: 'a', text: 'Den großen Festsaal.' },
                  { key: 'b', label: 'b', text: 'Den Gartenpavillon.' },
                  { key: 'c', label: 'c', text: 'Das kleine Kaminzimmer.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Raumgrößen-Falle (zu groß / zu klein / passend)',
                  en: 'Room-size matching trap (too big / too small)',
                  ne: 'कोठाको क्षमता मिलाउने जाल (धेरै ठूलो / सानो)',
                },
                evidence: 'Dann reserviere ich sehr gern den Gartenpavillon für unseren Samstag.',
                explain: {
                  en: 'For 35 guests, the large hall (120 seats) is too empty and the fireplace room (20 seats) is too small. He reserves the garden pavilion, which fits up to 40 guests (b).',
                  ne: '३५ पाहुनाका लागि ठूलो हल (१२० सिट) धेरै खाली र सानो कोठा (२० सिट) सानो हुन्छ। त्यसैले ४० जना अट्ने गार्डेन प्याभिलियन बुक गर्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Tim',
                gender: 'male',
                de: 'Lena, am Freitagabend ist doch das Überraschungsessen für Onkel Peter im Gasthof „Goldener Löwe“. Treffen wir uns um 19 Uhr dort?',
                marks: [
                  ['um 19 Uhr dort?', 'trap'],
                ],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Um 19 Uhr fängt das Essen an, das ist viel zu spät! Tante Inge bringt Onkel Peter schon um 18 Uhr 45 vorbei, und bis dahin müssen alle Gäste versteckt drinnen sitzen.',
                marks: [
                  ['Um 19 Uhr fängt das Essen an, das ist viel zu spät', 'trap'],
                  ['schon um 18 Uhr 45 vorbei', 'trap'],
                ],
              },
              {
                speaker: 'Tim',
                gender: 'male',
                de: 'Ach stimmt, wir wollen ja auch noch die Blumen und das große Plakat aufhängen! Reicht es, wenn wir um 18 Uhr 15 da sind?',
                marks: [
                  ['um 18 Uhr 15 da sind?', 'answer'],
                ],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Ja, eine halbe Stunde vor Onkel Peter ist perfekt. Alles klar, dann treffen wir uns pünktlich um 18 Uhr 15 direkt vor dem Eingang.',
                marks: [
                  ['pünktlich um 18 Uhr 15 direkt vor dem Eingang.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Um wie viel Uhr treffen sich Lena und Tim vor dem Restaurant?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 18 Uhr 15.' },
                  { key: 'b', label: 'b', text: 'Um 18 Uhr 45.' },
                  { key: 'c', label: 'c', text: 'Um 19 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Drei-Uhrzeiten-Falle (Treffen vs. Onkel vs. Essen)',
                  en: 'Three-clock-times trap (meet vs. uncle vs. dinner)',
                  ne: 'तीनवटा समय झुक्किने जाल',
                },
                evidence: 'Alles klar, dann treffen wir uns pünktlich um 18 Uhr 15 direkt vor dem Eingang.',
                explain: {
                  en: 'Dinner starts at 19:00 (c) and Uncle Peter arrives at 18:45 (b). To hang the banner first, Lena and Tim agree to meet at 18:15 (a).',
                  ne: 'खाना १९ बजे सुरु हुन्छ (c) र अङ्कल पिटर १८:४५ मा आइपुग्छन् (b)। पहिले नै सजावट गर्न लेना र टिम १८:१५ मा भेट्ने पक्का गर्छन् (a)।',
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
          'Sie hören ein Radiointerview mit Sabine Lindemann über das Wochenend- und Eventzentrum „Sonnenhof“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Sabine Lindemann leitet das Eventzentrum „Sonnenhof“ seit fünf Jahren.',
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
                de: 'Herzlich willkommen bei „Radio Familienzeit“! Heute spreche ich mit Sabine Lindemann. Frau Lindemann, Sie leiten seit fünf Jahren das Eventzentrum „Sonnenhof“ am Stadtrand. Wenn man „Sonnenhof“ hört, denkt man sofort an große Hochzeiten. Kann man bei Ihnen eigentlich nur Hochzeiten feiern?',
                marks: [
                  ['seit fünf Jahren das Eventzentrum „Sonnenhof“', 'clue'],
                  ['nur Hochzeiten feiern?', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Lindemann',
                gender: 'female',
                de: 'Hallo zusammen! Nein, ganz und gar nicht! Wir haben zwar viele Hochzeiten im Sommer, aber fast die Hälfte unserer Feste sind runde Geburtstage, goldene Hochzeiten oder gemütliche Familientreffen am Sonntagmittag.',
                marks: [
                  ['Nein, ganz und gar nicht!', 'answer'],
                  ['fast die Hälfte unserer Feste sind runde Geburtstage, goldene Hochzeiten oder gemütliche Familientreffen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das klingt sehr herzlich! Wie funktioniert es denn mit dem Essen? Manche Familien backen ja traditionell sehr gern selbst einen Geburtstagskuchen.',
                marks: [
                  ['selbst einen Geburtstagskuchen', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Lindemann',
                gender: 'female',
                de: 'Das verstehen wir total gut! Unsere warme Küche bereitet zwar das Mittag- und Abendessen für alle Gäste zu. Einen selbst gebackenen Geburtstagskuchen dürfen die Familien aber sehr gern ohne Aufpreis selbst mitbringen. Wir stellen sogar Teller und Kuchengabeln bereit.',
                marks: [
                  ['warme Küche bereitet zwar das Mittag- und Abendessen', 'trap'],
                  ['Einen selbst gebackenen Geburtstagskuchen dürfen die Familien aber sehr gern ohne Aufpreis selbst mitbringen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Bei großen Familienfeiern sind oft auch viele kleine Kinder dabei. Wird es denen im „Sonnenhof“ schnell langweilig?',
                marks: [
                  ['viele kleine Kinder dabei', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Lindemann',
                gender: 'female',
                de: 'Überhaupt nicht! Direkt hinter dem Pavillon haben wir einen sicheren Spielgarten und bei Regen ein großes Spielzimmer mit Malsachen und Holzspielzeug. So können die Erwachsenen in Ruhe Kaffee trinken, während die Kinder Spaß haben.',
                marks: [
                  ['einen sicheren Spielgarten und bei Regen ein großes Spielzimmer mit Malsachen und Holzspielzeug.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn jetzt jemand Lust bekommen hat, bei Ihnen einen Geburtstag zu feiern: Wie früh muss man einen Raum buchen?',
                marks: [
                  ['Wie früh muss man einen Raum buchen?', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Lindemann',
                gender: 'female',
                de: 'Unter der Woche, also von Dienstag bis Donnerstag, finden wir oft sogar zwei Wochen vorher noch etwas Freies. Für einen Samstag im Frühling oder Sommer sollte man aber unbedingt drei bis vier Monate vorher reservieren, weil diese Termine extrem beliebt sind.',
                marks: [
                  ['von Dienstag bis Donnerstag, finden wir oft sogar zwei Wochen vorher noch etwas Freies.', 'trap'],
                  ['Für einen Samstag im Frühling oder Sommer sollte man aber unbedingt drei bis vier Monate vorher reservieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Noch eine praktische Frage zur Anfahrt: Sie liegen ja etwas am Stadtrand. Brauchen alle Gäste unbedingt ein Auto?',
                marks: [
                  ['Brauchen alle Gäste unbedingt ein Auto?', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Lindemann',
                gender: 'female',
                de: 'Nein, das denken viele, aber man kommt wunderbar ohne Auto zu uns! Wir haben zwar eine Tiefgarage, doch die Stadtbus-Linie 22 hält alle zwanzig Minuten direkt vor unserem Tor – auch abends bis Mitternacht.',
                marks: [
                  ['man kommt wunderbar ohne Auto zu uns!', 'answer'],
                  ['die Stadtbus-Linie 22 hält alle zwanzig Minuten direkt vor unserem Tor', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Im Eventzentrum „Sonnenhof“ kann man nur Hochzeiten feiern.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausschluss-Wort („nur“ vs. „fast die Hälfte“)',
                  en: 'Absolute-word trap ("only" vs. half are birthdays)',
                  ne: '"मात्र" शब्दको जाल (आधाजति अरू पारिवारिक भोज हुन्छन्)',
                },
                evidence: 'Wir haben zwar viele Hochzeiten im Sommer, aber fast die Hälfte unserer Feste sind runde Geburtstage, goldene Hochzeiten oder gemütliche Familientreffen am Sonntagmittag.',
                explain: {
                  en: 'Watch the word "nur" (only). Sabine immediately says no ("Nein, ganz und gar nicht!"): almost half of their events are birthdays, anniversaries, and family lunches. So it is Falsch.',
                  ne: '"nur" (मात्र) शब्दमा ध्यान दिनुहोस्। सबिनेले सिधै अस्वीकार गर्छिन्: लगभग आधा कार्यक्रम जन्मदिन, एनिभर्सरी र पारिवारिक भेटघाट हुन्छन्। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Familien dürfen ihren eigenen Geburtstagskuchen mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: '„Zwar … aber“-Ausnahme (Essen vs. Kuchen)',
                  en: '"Although ... but" cake exception match',
                  ne: 'खाना र केकबीचको अपवाद मिलान',
                },
                evidence: 'Einen selbst gebackenen Geburtstagskuchen dürfen die Familien aber sehr gern ohne Aufpreis selbst mitbringen.',
                explain: {
                  en: 'Even though the center cooks main meals, families are warmly allowed to bring their own homemade birthday cake at no extra charge. So Richtig.',
                  ne: 'मुख्य खाना केन्द्रकै भान्साले पकाए पनि परिवारले आफैँ बनाएको जन्मदिनको केक बिना अतिरिक्त शुल्क ल्याउन पाउँछन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Für Kinder gibt es im „Sonnenhof“ keinen Platz zum Spielen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verneinungs-Falle („keinen Platz“ vs. Spielgarten)',
                  en: 'Direct opposite negation trap',
                  ne: 'ठ्याक्कै उल्टो नकारको जाल',
                },
                evidence: 'Direkt hinter dem Pavillon haben wir einen sicheren Spielgarten und bei Regen ein großes Spielzimmer mit Malsachen und Holzspielzeug.',
                explain: {
                  en: 'The opposite is true: there is both a safe outdoor play garden and a big indoor playroom with art supplies and wooden toys. So Falsch.',
                  ne: 'कुरा ठ्याक्कै उल्टो छ: बाहिर सुरक्षित खेल्ने बगैँचा र पानी पर्दा भित्र ठूलो खेल्ने कोठा दुवै छ। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Für einen Samstag im Frühling oder Sommer sollte man einen Raum mehrere Monate vorher buchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase („drei bis vier Monate“ = „mehrere Monate“)',
                  en: 'Time-span paraphrase (3–4 months = several months)',
                  ne: 'समयको समानार्थी मिलान (३–४ महिना = केही महिना)',
                },
                evidence: 'Für einen Samstag im Frühling oder Sommer sollte man aber unbedingt drei bis vier Monate vorher reservieren, weil diese Termine extrem beliebt sind.',
                explain: {
                  en: 'Two weeks ahead works only on weekdays (Tue–Thu). For a Saturday, you should book 3 to 4 months ahead ("mehrere Monate vorher"). So Richtig.',
                  ne: 'दुई हप्ताअगाडि त कामका दिन (मङ्गलबार–बिहीबार) मात्र मिल्छ। शनिबारका लागि ३–४ महिनाअगाडि नै बुक गर्नुपर्छ ("mehrere Monate vorher")। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Alle Gäste müssen mit dem Auto kommen, weil kein Bus zum „Sonnenhof“ fährt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Falsches Vorurteil („das denken viele, aber …“)',
                  en: 'Corrected misconception trap',
                  ne: 'गलत धारणा सच्याइने जाल',
                },
                evidence: 'die Stadtbus-Linie 22 hält alle zwanzig Minuten direkt vor unserem Tor – auch abends bis Mitternacht.',
                explain: {
                  en: 'Sabine directly refutes this: you can easily arrive without a car because city bus line 22 stops right at the gate every 20 minutes until midnight. So Falsch.',
                  ne: 'सबिनेले यसलाई स्पष्ट अस्वीकार गर्छिन्: गाडीबिनै सजिलै आउन मिल्छ किनकि सिटी बस लाइन २२ हरेक २० मिनेटमा मध्यरातसम्म सिधै गेटअगाडि रोकिन्छ। त्यसैले Falsch हो।',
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
          prompt: 'Wer hat seinen 70. Geburtstag gefeiert?',
          options: [
            { key: 'a', label: 'a', text: 'Lakshmis Vermieterin.' },
            { key: 'b', label: 'b', text: 'Miriams Mutter.' },
            { key: 'c', label: 'c', text: 'Miriams Großmutter.' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein erster großer Familiengeburtstag in Deutschland',
            subhead: 'Blog „Alltag & Feste“ · von Lakshmi Shrestha · 18. August',
            paragraphs: [
              {
                de: 'Letzten Samstag war ich zum ersten Mal zu einem großen deutschen Familienfest eingeladen! Meine Studienfreundin Miriam hat mich zum 70. Geburtstag ihrer Großmutter Hilde in ein kleines Dorf bei Augsburg mitgenommen. Vorher war ich ziemlich nervös und wusste nicht, welches Geschenk gut passt. Zuerst wollte ich im Blumenladen einen großen Strauß kaufen, aber Miriam meinte, Oma Hilde liebt Tee und Geschichten aus anderen Ländern. Schließlich habe ich echten schwarzen Tee aus Nepal und drei selbst gemalte Postkarten von Kathmandu eingepackt.',
                marks: [
                  ['zum 70. Geburtstag ihrer Großmutter Hilde', 'clue'],
                  ['im Blumenladen einen großen Strauß kaufen', 'trap'],
                  ['echten schwarzen Tee aus Nepal und drei selbst gemalte Postkarten von Kathmandu eingepackt', 'answer'],
                ],
              },
              {
                de: 'Wir kamen schon um halb drei am Nachmittag an, und der Garten war voller Verwandter aus ganz Süddeutschland – insgesamt fast dreißig Personen von vier bis achtzig Jahren! Am meisten überrascht hat mich, dass schon um 15 Uhr sechs verschiedene selbst gebackene Kuchen auf dem langen Gartentisch standen. Alle haben gemütlich Kaffee getrunken, geredet und natürlich auch meinen Tee aus Nepal probiert, der Oma Hilde wunderbar geschmeckt hat.',
                marks: [
                  ['Am meisten überrascht hat mich, dass schon um 15 Uhr sechs verschiedene selbst gebackene Kuchen auf dem langen Gartentisch standen.', 'answer'],
                  ['gemütlich Kaffee getrunken', 'clue'],
                ],
              },
              {
                de: 'Später am Nachmittag hat Miriams Vater den Grill im Garten angemacht, und Miriams Mutter hatte eine große Schüssel Kartoffelsalat vorbereitet. Als kleine Überraschung für das Abendessen habe ich mit Miriam zusammen vegetarische Momos mit milder Tomatensoße gemacht. Erst waren manche Onkel etwas vorsichtig, weil sie das Gericht noch nicht kannten, aber nach zehn Minuten war der ganze Teller leer!',
                marks: [
                  ['eine große Schüssel Kartoffelsalat vorbereitet', 'trap'],
                  ['habe ich mit Miriam zusammen vegetarische Momos mit milder Tomatensoße gemacht.', 'answer'],
                ],
              },
              {
                de: 'Abends wurde es im Garten richtig gemütlich mit kleinen Lichterketten in den Bäumen. Ein Cousin wollte erst Gitarre spielen, aber leider war eine Saite kaputt. Nach dem Essen hat Miriams Onkel ein Fotospiel mit lustigen Kinderbildern von allen Verwandten gezeigt – da haben wir alle Tränen gelacht. Es hat mich sehr an unsere großen Familientreffen zu Dashain in Kathmandu erinnert, wo auch immer alle Generationen zusammensitzen.',
                marks: [
                  ['wollte erst Gitarre spielen, aber leider war eine Saite kaputt', 'trap'],
                  ['hat Miriams Onkel ein Fotospiel mit lustigen Kinderbildern von allen Verwandten gezeigt – da haben wir alle Tränen gelacht.', 'answer'],
                ],
              },
              {
                de: 'Die Zeit verging viel zu schnell! Eigentlich wollte ich um 22 Uhr den letzten Regionalzug zurück in die Stadt nehmen, aber das Fest war noch in vollem Gange. Oma Hilde hat mir sogar sehr lieb ihr Gästezimmer angeboten. Zum Glück fuhr Miriams Bruder sowieso zurück nach Augsburg und hat mich direkt bis vor meine Haustür gefahren. Diesen warmen, fröhlichen Tag werde ich bestimmt nie vergessen!',
                marks: [
                  ['um 22 Uhr den letzten Regionalzug', 'trap'],
                  ['ihr Gästezimmer angeboten', 'trap'],
                  ['fuhr Miriams Bruder sowieso zurück nach Augsburg und hat mich direkt bis vor meine Haustür gefahren.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Welches Geschenk hat Lakshmi für Oma Hilde mitgebracht?',
            options: [
              { key: 'a', label: 'a', text: 'Einen großen Blumenstrauß aus dem Blumenladen.' },
              { key: 'b', label: 'b', text: 'Ein Buch über Süddeutschland.' },
              { key: 'c', label: 'c', text: 'Tee aus Nepal und selbst gemalte Postkarten.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vorher-Idee-Falle („Zuerst wollte ich … Schließlich“)',
              en: 'First-idea vs. final-gift trap',
              ne: 'पहिलेको सोच र अन्तिम उपहारको जाल',
            },
            evidence: 'Schließlich habe ich echten schwarzen Tee aus Nepal und drei selbst gemalte Postkarten von Kathmandu eingepackt.',
            explain: {
              en: 'Buying a big bouquet of flowers was only her first idea ("Zuerst wollte ich"). In the end she wrapped Nepali black tea and three hand-painted postcards of Kathmandu (c).',
              ne: 'फूलको गुच्छा किन्ने त उनको पहिलेको सोच मात्र थियो ("Zuerst wollte ich")। अन्त्यमा उनले नेपालको कालो चिया र आफैँले बनाएका काठमाडौँका ३ पोस्टकार्ड लिएर गइन् (c)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Was hat Lakshmi am Nachmittag besonders überrascht?',
            options: [
              { key: 'a', label: 'a', text: 'Dass es schon um 15 Uhr so viele verschiedene Kuchen gab.' },
              { key: 'b', label: 'b', text: 'Dass alle Gäste erst am späten Abend gekommen sind.' },
              { key: 'c', label: 'c', text: 'Dass niemand im Garten Kaffee getrunken hat.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Direkte Gefühls-Aussage („Am meisten überrascht hat mich …“)',
              en: 'Direct surprise-statement match',
              ne: 'सिधा अचम्म परेको कुराको मिलान',
            },
            evidence: 'Am meisten überrascht hat mich, dass schon um 15 Uhr sechs verschiedene selbst gebackene Kuchen auf dem langen Gartentisch standen.',
            explain: {
              en: 'The blog directly says what surprised her most: six different homemade cakes were already on the garden table at 3 p.m. (a).',
              ne: 'ब्लगमा स्पष्ट लेखिएको छ कि दिउँसो ३ बजे नै बगैँचाको टेबलमा ६ थरी घरमै बनाइएका केक देखेर उनी सबैभन्दा अचम्म परिन् (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was hat Lakshmi am Abend für die Gäste gekocht?',
            options: [
              { key: 'a', label: 'a', text: 'Eine große Schüssel Kartoffelsalat.' },
              { key: 'b', label: 'b', text: 'Vegetarische Momos mit Tomatensoße.' },
              { key: 'c', label: 'c', text: 'Gegrilltes Fleisch mit Brot.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wer-macht-was-Falle (Mutter vs. Vater vs. Lakshmi)',
              en: 'Who-cooked-what swap trap',
              ne: 'कसले के पकायो भन्ने साटिने जाल',
            },
            evidence: 'Als kleine Überraschung für das Abendessen habe ich mit Miriam zusammen vegetarische Momos mit milder Tomatensoße gemacht.',
            explain: {
              en: 'Miriam’s father ran the grill and Miriam’s mother made potato salad. Lakshmi and Miriam made vegetarian momos with mild tomato sauce (b).',
              ne: 'मिरियमका बुबाले ग्रिल बाले र आमाले आलुको सलाद बनाइन्। लक्ष्मी र मिरियमले मिलेर भेजिटेरियन म:म र गोलभेँडाको अचार बनाए (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Warum haben am Abend alle laut gelacht?',
            options: [
              { key: 'a', label: 'a', text: 'Weil ein Cousin ein lustiges Lied auf der Gitarre gespielt hat.' },
              { key: 'b', label: 'b', text: 'Weil Oma Hilde ein neues Geschenk verloren hat.' },
              { key: 'c', label: 'c', text: 'Weil die Familie ein Fotospiel mit alten Kinderbildern gemacht hat.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Abgebrochene-Idee-Falle (kaputte Gitarrensaite)',
              en: 'Cancelled guitar-plan trap',
              ne: 'गिटारको तार चुँडिएर रोकिएको योजनाको जाल',
            },
            evidence: 'Nach dem Essen hat Miriams Onkel ein Fotospiel mit lustigen Kinderbildern von allen Verwandten gezeigt – da haben wir alle Tränen gelacht.',
            explain: {
              en: 'The cousin could not play guitar because a string broke. Everyone laughed until they cried during the uncle’s photo game with funny childhood photos (c).',
              ne: 'तार चुँडिएकाले गिटार बजाउन मिलेन। मिरियमका काकाले सबै नातेदारको सानो बेलाको रमाइलो फोटो देखाएर खेल खेलाउँदा सबैजना मरीमरी हाँसे (c)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Wie ist Lakshmi am späten Abend wieder nach Hause gekommen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriams Bruder hat sie mit dem Auto nach Augsburg gefahren.' },
              { key: 'b', label: 'b', text: 'Sie hat den letzten Regionalzug um 22 Uhr genommen.' },
              { key: 'c', label: 'c', text: 'Sie hat im Gästezimmer bei Oma Hilde geschlafen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Drei-Optionen-Falle (Zug / Gästezimmer / Mitfahrt)',
              en: 'Three-options return trap',
              ne: 'फर्किने तीन विकल्पको जाल',
            },
            evidence: 'Zum Glück fuhr Miriams Bruder sowieso zurück nach Augsburg und hat mich direkt bis vor meine Haustür gefahren.',
            explain: {
              en: 'Taking the 22:00 train was her earlier plan, and Grandma offered the guest room, but Miriam’s brother was driving back to Augsburg anyway and dropped Lakshmi right at her door (a).',
              ne: '२२ बजेको रेल पहिलेको योजना थियो र हजुरआमाले गेस्ट रुम प्रस्ताव गरेकी थिइन्, तर मिरियमका दाइ अउग्सबुर्ग नै फर्किँदै भएकाले उनले गाडीमै घरको ढोकासम्म पुर्‍याइदिए (a)।',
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
          'Lesen Sie die Informationstafel im Wochenend- und Eventzentrum „Sonnenhof“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie möchten Ihre Jacke an der Garderobe abgeben. Wohin gehen Sie?',
          options: [
            { key: 'a', label: 'a', text: 'Ins Untergeschoss.' },
            { key: 'b', label: 'b', text: 'Ins Erdgeschoss.' },
            { key: 'c', label: 'c', text: 'In den 1. Stock.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Wochenend- und Eventzentrum „Sonnenhof“ · Gebäudeplan & Besucherinfos',
            subhead: 'Öffnungszeiten: Di–So 9:00–24:00 Uhr · Montag Ruhetag · Buslinie 22 direkt vor dem Tor',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Tiefgarage (40 Plätze, für Festgäste ab 18:00 Uhr kostenlos, tagsüber 2 Euro/Stunde), abschließbares Geschenkelager für Hochzeitspaare und Geburtstagskinder, Technik- und Musiklager (Zutritt nur für Personal).',
                marks: [
                  ['Tiefgarage (40 Plätze, für Festgäste ab 18:00 Uhr kostenlos, tagsüber 2 Euro/Stunde)', 'answer'],
                  ['abschließbares Geschenkelager', 'clue'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Empfang & Information (täglich 9:00–21:00 Uhr), kostenlose Garderobe, Großer Festsaal „Linde“ (bis 120 Personen, barrierefreier Eingang) und das kleine Café „Morgensonne“ (Kaffee, Kuchen und Snacks für alle Besucher, auch ohne Festbuchung).',
                marks: [
                  ['kostenlose Garderobe', 'clue'],
                  ['kleine Café „Morgensonne“ (Kaffee, Kuchen und Snacks für alle Besucher, auch ohne Festbuchung)', 'answer'],
                ],
              },
              {
                de: '1. Stock: Drei helle Familienräume für Geburtstage (20–45 Personen), Kinderspielzimmer „Sternchen“ (für Kinder von 2 bis 9 Jahren; Achtung: Eltern müssen selbst auf ihre Kinder aufpassen, keine Kinderbetreuung!), Wickelraum und ruhiger Stillraum.',
                marks: [
                  ['Kinderspielzimmer „Sternchen“', 'trap'],
                  ['Eltern müssen selbst auf ihre Kinder aufpassen, keine Kinderbetreuung!', 'answer'],
                ],
              },
              {
                de: '2. Stock: Fotobox-Studio (Erinnerungsfotos sofort zum Ausdrucken, Buchung am Empfang), kleine Bastelwerkstatt für Einladungskarten und Tischdeko (Samstag 10:00–16:00 Uhr), Verwaltung und Veranstaltungsbüro (Beratung für Hochzeiten: Di–Fr 10:00–17:00 Uhr, Sa nur mit Termin).',
                marks: [
                  ['Beratung für Hochzeiten: Di–Fr 10:00–17:00 Uhr, Sa nur mit Termin', 'answer'],
                ],
              },
              {
                de: 'Garten & Pavillon: Gartenpavillon (bis 40 Personen), überdachte Grillterrasse und eingezäunter Spielplatz. Bitte beachten Sie unsere Nachtruhe: Musik im Garten ist bis 22:00 Uhr erlaubt; ab 22:00 Uhr bitte drinnen weiterfeiern.',
                marks: [
                  ['Musik im Garten ist bis 22:00 Uhr erlaubt; ab 22:00 Uhr bitte drinnen weiterfeiern.', 'answer'],
                ],
              },
              {
                de: 'Wichtige Hausregeln: Eigenes Feuerwerk und Konfetti aus Plastik sind auf dem gesamten Gelände verboten. Hunde dürfen angeleint in den Garten, aber nicht in die Festsäle oder ins Café.',
                marks: [
                  ['Feuerwerk und Konfetti aus Plastik sind auf dem gesamten Gelände verboten.', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie feiern am Samstag ab 19 Uhr einen Geburtstag im „Sonnenhof“ und parken in der Tiefgarage. Was kostet das Parken?',
            options: [
              { key: 'a', label: 'a', text: '2 Euro pro Stunde.' },
              { key: 'b', label: 'b', text: 'Es ist kostenlos.' },
              { key: 'c', label: 'c', text: 'Die Tiefgarage ist ab 18 Uhr geschlossen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Tag-vs.-Abend-Tarif-Falle (ab 18 Uhr kostenlos)',
              en: 'Daytime fee vs. evening free parking trap',
              ne: 'दिउँसोको शुल्क र साँझको निःशुल्क पार्किङको जाल',
            },
            evidence: 'Tiefgarage (40 Plätze, für Festgäste ab 18:00 Uhr kostenlos, tagsüber 2 Euro/Stunde)',
            explain: {
              en: '2 euros per hour applies only during the daytime ("tagsüber"). For party guests from 18:00 onward — including 19:00 — underground parking is free (b).',
              ne: 'प्रतिघण्टा २ युरो दिउँसो ("tagsüber") मात्र लाग्छ। भोजका पाहुनाका लागि साँझ १८ बजेपछि (१९ बजे पनि) पार्किङ निःशुल्क छ (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie sind nicht zu einer Feier eingeladen, möchten aber kurz im „Sonnenhof“ einen Kaffee trinken. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Das Café im Erdgeschoss ist für alle Besucher offen.' },
              { key: 'b', label: 'b', text: 'Nur geladene Festgäste dürfen das Café besuchen.' },
              { key: 'c', label: 'c', text: 'Man muss zuerst am Empfang einen Raum buchen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zusatz-Info in Klammern („auch ohne Festbuchung“)',
              en: 'Parenthetical "open to all" detail check',
              ne: 'कोष्ठकभित्रको "सबैका लागि खुला" जानकारी जाँच',
            },
            evidence: 'und das kleine Café „Morgensonne“ (Kaffee, Kuchen und Snacks für alle Besucher, auch ohne Festbuchung).',
            explain: {
              en: 'The ground-floor café „Morgensonne“ explicitly welcomes all visitors even without an event booking ("für alle Besucher, auch ohne Festbuchung") (a).',
              ne: 'भुइँतलाको क्याफे "Morgensonne" मा भोजको बुकिङ नभए पनि सबै आगन्तुकले कफी र केक खान पाउँछन् (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie möchten Ihren vierjährigen Sohn im Spielzimmer „Sternchen“ abgeben und allein im Festsaal essen. Was müssen Sie beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Kinder ab vier Jahren dürfen nicht ins Spielzimmer.' },
              { key: 'b', label: 'b', text: 'Die Kinderbetreuung kostet 5 Euro pro Stunde.' },
              { key: 'c', label: 'c', text: 'Es gibt keine Kinderbetreuung – Eltern müssen selbst auf ihre Kinder aufpassen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Achtung-Hinweis-Falle („keine Kinderbetreuung!“)',
              en: 'Warning-note negation trap (no childcare staff)',
              ne: '"Achtung" चेतावनी र नकारको जाल',
            },
            evidence: 'Achtung: Eltern müssen selbst auf ihre Kinder aufpassen, keine Kinderbetreuung!',
            explain: {
              en: 'Children aged 2 to 9 may use the room, so a 4-year-old is welcome, but there is NO childcare staff — parents must supervise their children themselves (c).',
              ne: '२ देखि ९ वर्षका बच्चा खेल्न पाउँछन्, तर हेरचाह गर्ने कर्मचारी छैनन् ("keine Kinderbetreuung!") — आमाबुबाले नै आफ्ना बच्चाको ध्यान राख्नुपर्छ (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie möchten am Samstag spontan ohne Termin eine Hochzeitsberatung im Veranstaltungsbüro bekommen. Was gilt?',
            options: [
              { key: 'a', label: 'a', text: 'Das Büro berät am Samstag von 10 bis 17 Uhr ohne Termin.' },
              { key: 'b', label: 'b', text: 'Am Samstag braucht man für die Beratung vorher einen Termin.' },
              { key: 'c', label: 'c', text: 'Das Büro im 2. Stock ist samstags komplett geschlossen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Sonderregel am Samstag („Sa nur mit Termin“)',
              en: 'Saturday appointment-only exception trap',
              ne: 'शनिबार अपोइन्टमेन्ट चाहिने विशेष नियमको जाल',
            },
            evidence: 'Beratung für Hochzeiten: Di–Fr 10:00–17:00 Uhr, Sa nur mit Termin',
            explain: {
              en: 'Walk-in hours 10:00–17:00 are Tuesday to Friday only. On Saturday, wedding advice is offered only with a prior appointment ("Sa nur mit Termin") (b).',
              ne: '१०–१७ बजे नियमित समय मङ्गलबारदेखि शुक्रबारसम्म मात्र हो। शनिबार बिहे सल्लाहका लागि पहिले नै अपोइन्टमेन्ट लिनुपर्छ ("Sa nur mit Termin") (b)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Ihre Familie feiert im Gartenpavillon und möchte um 22 Uhr 30 noch laut draußen tanzen. Was steht in den Regeln?',
            options: [
              { key: 'a', label: 'a', text: 'Ab 22 Uhr muss die Feier nach drinnen verlegt werden.' },
              { key: 'b', label: 'b', text: 'Musik im Garten ist bis 24 Uhr erlaubt.' },
              { key: 'c', label: 'c', text: 'Im Gartenpavillon darf man überhaupt keine Musik spielen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kopfzeilen-vs.-Gartenzeit-Falle (24 Uhr vs. 22 Uhr)',
              en: 'Center closing time (24:00) vs. outdoor music limit (22:00)',
              ne: 'केन्द्र बन्द हुने समय (२४ बजे) र बगैँचाको सीमा (२२ बजे) को जाल',
            },
            evidence: 'Musik im Garten ist bis 22:00 Uhr erlaubt; ab 22:00 Uhr bitte drinnen weiterfeiern.',
            explain: {
              en: 'The building stays open until 24:00, but outdoor music in the garden stops at 22:00 — after 22:00 guests must move the celebration indoors (a).',
              ne: 'भवन २४ बजेसम्म खुले पनि बगैँचामा सङ्गीत २२ बजेसम्म मात्र बजाउन पाइन्छ; त्यसपछि भित्र सरेर भोज जारी राख्नुपर्छ (a)।',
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
          prompt: 'Was feiern Nadja und Sven am 14. Juni?',
          options: [
            { key: 'a', label: 'a', text: 'Ihre Hochzeit.' },
            { key: 'b', label: 'b', text: 'Ihren Einzug in eine neue Wohnung.' },
            { key: 'c', label: 'c', text: 'Svens 30. Geburtstag.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'email',
            header: 'Wir heiraten! Alle Infos zu unserer Hochzeit am 14. Juni',
            subhead: 'Von: nadja.und.sven@postbox.de · An: Familie und liebe Freunde',
            paragraphs: [
              {
                de: 'Liebe Familie, liebe Freundinnen und Freunde, endlich ist es so weit: Wir heiraten am Samstag, dem 14. Juni, und möchten diesen schönen Tag unbedingt mit euch feiern! Am Vormittag um 11:00 Uhr findet zunächst die Trauung im Alten Rathaus im ganz kleinen Kreis nur mit unseren Eltern und Geschwistern statt. Unsere große Feier mit allen Verwandten und Freunden beginnt dann um 14:30 Uhr in der Orangerie am Schlossgarten.',
                marks: [
                  ['Am Vormittag um 11:00 Uhr findet zunächst die Trauung im Alten Rathaus im ganz kleinen Kreis nur mit unseren Eltern und Geschwistern statt.', 'trap'],
                  ['Unsere große Feier mit allen Verwandten und Freunden beginnt dann um 14:30 Uhr in der Orangerie am Schlossgarten.', 'answer'],
                ],
              },
              {
                de: 'Ein wichtiger Hinweis zur Anreise: Direkt vor der Orangerie gibt es fast keine Parkplätze. Nehmt deshalb am besten unseren kostenlosen Shuttlebus ab Hauptbahnhof (Abfahrt 14:00 Uhr) oder die Straßenbahn Linie 3 bis zur Haltestelle „Schlossgarten“. Für Gäste von weiter weg haben wir zwölf Zimmer im Hotel „Blauer Stern“ zum Sonderpreis von 75 Euro inklusive Frühstück reserviert – bitte bucht dort bis zum 15. Mai mit dem Stichwort „NadjaSven“.',
                marks: [
                  ['Direkt vor der Orangerie gibt es fast keine Parkplätze.', 'trap'],
                  ['Nehmt deshalb am besten unseren kostenlosen Shuttlebus ab Hauptbahnhof (Abfahrt 14:00 Uhr) oder die Straßenbahn Linie 3 bis zur Haltestelle „Schlossgarten“.', 'answer'],
                  ['zum Sonderpreis von 75 Euro inklusive Frühstück reserviert – bitte bucht dort bis zum 15. Mai mit dem Stichwort „NadjaSven“.', 'answer'],
                ],
              },
              {
                de: 'Auf unserer Feier gibt es nachmittags Kaffee und Hochzeitstorte und am Abend ein großes Buffet mit vielen vegetarischen und veganen Gerichten. Falls jemand Allergien hat, schreibt uns das bitte kurz! Kinder sind natürlich herzlich willkommen – um 16:30 Uhr kommt extra ein Zauberer in den Garten. Zieht euch einfach etwas Schönes und Bequemes für den Sommer an; teure Anzüge oder dunkle Abendkleider sind überhaupt nicht nötig.',
                marks: [
                  ['vielen vegetarischen und veganen Gerichten', 'clue'],
                  ['um 16:30 Uhr kommt extra ein Zauberer', 'clue'],
                ],
              },
              {
                de: 'Viele von euch haben schon nach Geschenkideen gefragt: Bitte kauft uns keine Teller, Handtücher oder Küchengeräte, denn unsere Wohnung ist schon ziemlich voll! Wenn ihr uns etwas schenken möchtet, freuen wir uns sehr über einen kleinen Beitrag für unsere Hochzeitsreise mit dem Zug nach Italien. Bitte gebt uns bis spätestens 10. Mai per E-Mail Bescheid, mit wie vielen Personen ihr kommt. Wir freuen uns riesig auf euch! Liebe Grüße, Nadja & Sven',
                marks: [
                  ['keine Teller, Handtücher oder Küchengeräte', 'trap'],
                  ['über einen kleinen Beitrag für unsere Hochzeitsreise mit dem Zug nach Italien.', 'answer'],
                  ['bis spätestens 10. Mai per E-Mail Bescheid, mit wie vielen Personen ihr kommt.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wann beginnt die Feier für alle Freunde und Verwandten in der Orangerie?',
            options: [
              { key: 'a', label: 'a', text: 'Um 11 Uhr.' },
              { key: 'b', label: 'b', text: 'Um 14 Uhr 30.' },
              { key: 'c', label: 'c', text: 'Um 14 Uhr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Drei-Uhrzeiten-Falle (Standesamt / Bus / Feier)',
              en: 'Three-times trap (ceremony vs. bus vs. reception)',
              ne: 'तीनवटा समय झुक्किने जाल (दर्ता / बस / भोज)',
            },
            evidence: 'Unsere große Feier mit allen Verwandten und Freunden beginnt dann um 14:30 Uhr in der Orangerie am Schlossgarten.',
            explain: {
              en: '11:00 is only for parents and siblings at the town hall, and 14:00 is the shuttle bus departure. The celebration for all friends and relatives starts at 14:30 (b).',
              ne: '११ बजे आमाबुबा र दाजुभाइ–दिदीबहिनीका लागि मात्र हो र १४ बजे सटल बस छुट्ने समय हो। सबै साथी र आफन्तको ठूलो भोज १४:३० मा सुरु हुन्छ (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wie sollen die Gäste am besten zur Orangerie kommen?',
            options: [
              { key: 'a', label: 'a', text: 'Mit dem eigenen Auto direkt vor den Eingang.' },
              { key: 'b', label: 'b', text: 'Mit dem Taxi vom Alten Rathaus.' },
              { key: 'c', label: 'c', text: 'Mit dem kostenlosen Shuttlebus oder der Straßenbahn Linie 3.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Parkplatzmangel- & Empfehlungs-Falle',
              en: 'No-parking & recommended transit check',
              ne: 'पार्किङ अभाव र सुझाएको सवारी जाँच',
            },
            evidence: 'Nehmt deshalb am besten unseren kostenlosen Shuttlebus ab Hauptbahnhof (Abfahrt 14:00 Uhr) oder die Straßenbahn Linie 3 bis zur Haltestelle „Schlossgarten“.',
            explain: {
              en: 'There is almost no parking at the venue, so the couple recommends the free shuttle bus from the main station or tram line 3 (c).',
              ne: 'ओरेन्जरीअगाडि पार्किङ लगभग नभएकोले जोडीले मुख्य स्टेसनबाट निःशुल्क सटल बस वा ट्राम लाइन ३ चढ्न सुझाएका छन् (c)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was bekommen Gäste von weiter weg im Hotel „Blauer Stern“?',
            options: [
              { key: 'a', label: 'a', text: 'Ein günstigeres Zimmer mit Frühstück, wenn sie bis zum 15. Mai buchen.' },
              { key: 'b', label: 'b', text: 'Eine kostenlose Übernachtung für die ganze Familie.' },
              { key: 'c', label: 'c', text: 'Einen Rabatt, wenn sie erst am 14. Juni an der Rezeption fragen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sonderpreis- & Frist-Prüfung (75 € + 15. Mai)',
              en: 'Special hotel rate & deadline check',
              ne: 'विशेष होटल दर र अन्तिम मिति जाँच',
            },
            evidence: 'Für Gäste von weiter weg haben wir zwölf Zimmer im Hotel „Blauer Stern“ zum Sonderpreis von 75 Euro inklusive Frühstück reserviert – bitte bucht dort bis zum 15. Mai mit dem Stichwort „NadjaSven“.',
            explain: {
              en: 'The hotel is not free, and you cannot wait until June 14. Guests get a reduced rate (75 euros including breakfast) if they book by 15 May using the code (a).',
              ne: 'होटल निःशुल्क होइन र १४ जुनसम्म कुर्न मिल्दैन। १५ मे भित्र कोड राखेर बुक गरेमा ब्रेकफास्टसहित ७५ युरोको विशेष दरमा कोठा पाइन्छ (a)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was wünschen sich Nadja und Sven als Hochzeitsgeschenk?',
            options: [
              { key: 'a', label: 'a', text: 'Neue Teller und moderne Küchengeräte.' },
              { key: 'b', label: 'b', text: 'Einen kleinen Geldbeitrag für ihre Hochzeitsreise nach Italien.' },
              { key: 'c', label: 'c', text: 'Selbst gebackenen Kuchen für das Nachmittagsbuffet.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verneinungs-Falle („keine Teller … sondern Reise“)',
              en: 'Negative-wish vs. honeymoon contribution trap',
              ne: '"भाँडाकुँडा नलिनू" र हनिमुन सहयोगको जाल',
            },
            evidence: 'Wenn ihr uns etwas schenken möchtet, freuen wir uns sehr über einen kleinen Beitrag für unsere Hochzeitsreise mit dem Zug nach Italien.',
            explain: {
              en: 'They specifically say NO plates, towels, or kitchen appliances because their flat is full, and ask instead for a small contribution toward their train honeymoon to Italy (b).',
              ne: 'उनीहरूले कोठा भरिएकोले प्लेट, टावेल वा भान्साको सामान नल्याउन भन्छन् र बरु इटाली जाने हनिमुन यात्राको लागि सानो सहयोग (b) मा खुसी हुने लेख्छन्।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Bis wann sollen die Gäste auf die Einladung antworten?',
            options: [
              { key: 'a', label: 'a', text: 'Bis zum 14. Juni.' },
              { key: 'b', label: 'b', text: 'Bis zum 15. Mai.' },
              { key: 'c', label: 'c', text: 'Bis zum 10. Mai.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Drei-Daten-Falle (14. Juni / 15. Mai / 10. Mai)',
              en: 'Three-dates mix-up trap',
              ne: 'तीनवटा मिति झुक्किने जाल (१४ जुन / १५ मे / १० मे)',
            },
            evidence: 'Bitte gebt uns bis spätestens 10. Mai per E-Mail Bescheid, mit wie vielen Personen ihr kommt.',
            explain: {
              en: '14 June is the wedding date (a) and 15 May is the hotel booking deadline (b). Guests must reply by email by 10 May at the latest (c).',
              ne: '१४ जुन बिहेको दिन (a) र १५ मे होटल बुक गर्ने अन्तिम मिति (b) हो। निमन्त्रणाको जवाफ चाहिँ १० मे भित्र इमेलबाट पठाउनुपर्छ (c)।',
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
          prompt: 'Familie Weber feiert den 65. Geburtstag von Opa Georg und sucht am Sonntag einen Fotografen für schöne Familienbilder im Park.',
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
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Familien-Fotostudio „Lichtblick“',
                de: 'Unvergessliche Bilder für Geburtstage, Jubiläen und Familienbesuche! Unsere Fotografin fotografiert Ihre ganze Familie am Samstag oder Sonntag bei uns im Studio oder draußen im Stadtpark. Ein gedrucktes Fotoalbum ist im Paketpreis schon dabei!',
                marks: [
                  ['am Samstag oder Sonntag bei uns im Studio oder draußen im Stadtpark', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Geschenkeladen „Kleine Freude“',
                de: 'Persönliche Geschenke statt langweiliger Gutscheine! Handgemachte Tassen, duftende Kerzen, edle Teesets und gravierte Holzrahmen. Kostenloses Geschenkverpacken und handgeschriebene Grußkarten inklusive! Geöffnet Mo–Sa 10:00–19:00 Uhr am Marktplatz.',
                marks: [
                  ['edle Teesets', 'answer'],
                  ['Kostenloses Geschenkverpacken', 'answer'],
                  ['Geöffnet Mo–Sa 10:00–19:00 Uhr', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Kindergeburtstag im Bastel-Atelier „Kunterbunt“',
                de: 'Kreativer Kindergeburtstag ohne Stress zu Hause! Für Kinder von 5 bis 11 Jahren: Zwei Stunden malen oder töpfern in kleiner Gruppe (bis 10 Kinder), Apfelsaft und Muffins inklusive. Nur mittwochs und freitags von 15:00 bis 18:00 Uhr.',
                marks: [
                  ['malen oder töpfern', 'trap'],
                  ['Nur mittwochs und freitags von 15:00 bis 18:00 Uhr.', 'trap'],
                ],
              },
              {
                key: 'd',
                title: 'Partyservice „Heimatküche“',
                de: 'Sie laden ein – wir kochen für Sie! Warme und kalte Buffets für Familienfeste von 20 bis 80 Gästen – traditionelle Gerichte sowie eine große vegetarische und vegane Auswahl. Lieferung direkt nach Hause oder in Ihren Festsaal, Teller und Besteck inklusive!',
                marks: [
                  ['Familienfeste von 20 bis 80 Gästen', 'clue'],
                  ['große vegetarische und vegane Auswahl', 'answer'],
                  ['Lieferung direkt nach Hause oder in Ihren Festsaal, Teller und Besteck inklusive!', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Druckerei „Papierwerk“',
                de: 'Schneller Druck von Hochzeitseinladungen, Menükarten und Dankeskarten auf hochwertigem Papier. Bestellen Sie bequem online oder bringen Sie Ihr eigenes Design vorbei – fertig in 48 Stunden, schon ab 30 Stück.',
                marks: [
                  ['Schneller Druck von Hochzeitseinladungen', 'answer'],
                  ['bringen Sie Ihr eigenes Design vorbei – fertig in 48 Stunden, schon ab 30 Stück.', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Gitarren-Duo „Sommerklang“',
                de: 'Akustische Live-Musik (Pop, Klassiker und ruhige Hintergrundmusik) für Hochzeiten, Gartenfeste und Jubiläen. Unsere eigene kleine Musikanlage bringen wir mit. Buchbar am Freitagabend und am Wochenende.',
                marks: [
                  ['Akustische Live-Musik', 'answer'],
                  ['Unsere eigene kleine Musikanlage bringen wir mit.', 'answer'],
                  ['am Wochenende.', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Paulina und Lukas heiraten in drei Wochen und haben ihre Einladungskarten schon selbst am Computer gestaltet. Jetzt brauchen sie schnell 60 gedruckte Karten.',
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
              de: 'Eigenes-Design- & Stückzahl-Passung (ab 30 Stück, 48 Std.)',
              en: 'Custom design & fast turnaround match',
              ne: 'आफ्नै डिजाइन र छिटो प्रिन्ट मिल्ने जाँच',
            },
            evidence: 'Bestellen Sie bequem online oder bringen Sie Ihr eigenes Design vorbei – fertig in 48 Stunden, schon ab 30 Stück.',
            explain: {
              en: 'Ad (e) prints wedding invitations from your own design ("eigenes Design") in 48 hours starting at 30 copies, which fits 60 cards perfectly.',
              ne: 'विज्ञापन (e) ले आफ्नै डिजाइन ल्याएर ४८ घण्टामै कम्तीमा ३० थानदेखि बिहेको निमन्त्रणा कार्ड प्रिन्ट गरिदिन्छ, जुन ६० कार्डका लागि ठ्याक्कै मिल्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Frau Brenner plant am Samstag den 8. Geburtstag ihrer Tochter und sucht ein Bastel-Atelier, in dem die Kinder malen und töpfern können.',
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
              de: 'Null-Treffer-Falle („Nur mittwochs und freitags“ ≠ Samstag)',
              en: 'No-match day trap (Wed & Fri only, not Saturday)',
              ne: 'बार नमिलेको शून्य-उत्तर जाल (बुधबार–शुक्रबार मात्र, शनिबार होइन)',
            },
            evidence: 'Nur mittwochs und freitags von 15:00 bis 18:00 Uhr.',
            explain: {
              en: 'Ad (c) matches painting, pottery, and age 8, BUT read the last sentence: it is ONLY open Wednesdays and Fridays ("Nur mittwochs und freitags"), not on Saturday! So no ad fits (0).',
              ne: 'विज्ञापन (c) मा चित्रकला, माटोको काम र ८ वर्ष उमेर मिले पनि अन्तिम वाक्य हेर्नुहोस्: बुधबार र शुक्रबार मात्र ("Nur mittwochs und freitags") खुल्छ, शनिबार होइन! त्यसैले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Herr und Frau Albers feiern mit 40 Verwandten im Garten. Sie möchten nicht selbst kochen und brauchen auch vegetarische Gerichte sowie Geschirr geliefert.',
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
              de: 'Gästezahl- & Liefer-Passung (40 Gäste + vegetarisch + Geschirr)',
              en: 'Guest count, veggie & tableware match',
              ne: 'पाहुना संख्या, भेजिटेरियन खाना र भाँडाकुँडा मिलान',
            },
            evidence: 'Warme und kalte Buffets für Familienfeste von 20 bis 80 Gästen – traditionelle Gerichte sowie eine große vegetarische und vegane Auswahl. Lieferung direkt nach Hause oder in Ihren Festsaal, Teller und Besteck inklusive!',
            explain: {
              en: 'Ad (d) covers 20–80 guests (40 fits), offers a large vegetarian selection, and delivers right to their home with plates and cutlery ("Teller und Besteck" = Geschirr).',
              ne: 'विज्ञापन (d) २० देखि ८० पाहुनाका लागि हो, भेजिटेरियन परिकार पाइन्छ र घरमै प्लेट–चम्चा ("Teller und Besteck") सहित पुर्‍याइदिन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Lakshmi sucht am Samstag noch ein besonderes Geschenk für ihre Gastmutter – am liebsten ein schönes Teeset, das gleich hübsch eingepackt wird.',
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
              de: 'Produkt- & Service-Passung (Teeset + Verpacken + Samstag)',
              en: 'Tea set, gift wrap & Saturday match',
              ne: 'चिया सेट, गिफ्ट प्याक र शनिबार खुल्ने मिलान',
            },
            evidence: 'Handgemachte Tassen, duftende Kerzen, edle Teesets und gravierte Holzrahmen. Kostenloses Geschenkverpacken und handgeschriebene Grußkarten inklusive! Geöffnet Mo–Sa 10:00–19:00 Uhr am Marktplatz.',
            explain: {
              en: 'Ad (b) is open on Saturdays (Mo–Sa), sells nice tea sets ("edle Teesets"), and includes free gift wrapping ("Kostenloses Geschenkverpacken").',
              ne: 'विज्ञापन (b) शनिबार पनि खुल्छ (Mo–Sa), राम्रो चिया सेट बेच्छ र निःशुल्क उपहार प्याक गरिदिन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Sven und Nadja suchen für ihre Gartenhochzeit am Samstagabend eine kleine Band, die ruhige Live-Musik spielt und eigene Technik mitbringt.',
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
            trapTag: {
              de: 'Musik- & Technik-Passung (Live-Musik + eigene Anlage)',
              en: 'Live acoustic music & own sound gear match',
              ne: 'लाइभ सङ्गीत र आफ्नै साउन्ड सिस्टम मिलान',
            },
            evidence: 'Akustische Live-Musik (Pop, Klassiker und ruhige Hintergrundmusik) für Hochzeiten, Gartenfeste und Jubiläen. Unsere eigene kleine Musikanlage bringen wir mit. Buchbar am Freitagabend und am Wochenende.',
            explain: {
              en: 'Ad (f) plays gentle live acoustic music for weddings and garden parties, brings its own sound system ("eigene kleine Musikanlage"), and can be booked on weekends.',
              ne: 'विज्ञापन (f) ले बिहे र बगैँचाको भोजमा शान्त लाइभ सङ्गीत बजाउँछ, आफ्नै सानो साउन्ड सिस्टम ल्याउँछ र शनिबार–आइतबार बुक गर्न मिल्छ।',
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
          'Sie wollen heute Nachmittag Ihrem Freund Florian helfen, eine Überraschungsparty für Tanjas Geburtstag vorzubereiten. Leider kommt Ihre Tante unerwartet am Bahnhof an, deshalb kommen Sie später. Schreiben Sie eine SMS an Florian (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sagen Sie, warum Sie später zur Party kommen.',
            en: 'Say why you will arrive later to the party.',
            ne: 'पार्टीमा किन ढिलो आइपुग्नुहुन्छ भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, was Sie trotzdem für das Fest mitbringen.',
            en: 'Write what you are still bringing for the celebration.',
            ne: 'भोजका लागि तैपनि के लिएर आउनुहुन्छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Ihre neue Uhrzeit und bieten Sie Hilfe beim Aufräumen an.',
            en: 'Give your new arrival time and offer help with cleaning up.',
            ne: 'आइपुग्ने नयाँ समय लेख्नुहोस् र पछि सरसफाइमा सघाउने प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every bullet clearly: reason for delay, item you are bringing, plus both the new arrival time and your offer to help tidy up.',
            ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस्: ढिलो हुने कारण, ल्याउने परिकार, अनि आउने नयाँ समय र सरसफाइमा सघाउने कुरा।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Keep a friendly informal SMS tone for a friend ("Hallo Florian,", "Bis gleich!" + first name).',
            ne: 'साथीलाई पठाउने अनौपचारिक SMS शैली ("Hallo Florian,", "Bis gleich!" + पहिलो नाम) राख्नुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the conjugated verb at the end after "weil", use simple A2 party words, and write around 25–35 words.',
            ne: '"weil" पछि क्रिया वाक्यको अन्त्यमा राख्नुहोस्, सरल A2 शब्द चलाउनुहोस् र करिब २५–३५ शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Florian,\nsorry, ich komme später, weil ich meine Tante vom Bahnhof abhole. Ich bringe trotzdem den Kartoffelsalat mit. Um 17:45 Uhr bin ich da und helfe später gern beim Aufräumen!\nBis gleich!\nLakshmi',
          marks: [
            ['Hallo Florian,', 'clue'],
            ['weil ich meine Tante vom Bahnhof abhole.', 'answer'],
            ['bringe trotzdem den Kartoffelsalat mit.', 'answer'],
            ['Um 17:45 Uhr bin ich da und helfe später gern beim Aufräumen!', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (34 words): Natural friendly SMS tone, accurate verb-final order after "weil" ("abhole"), states what she is bringing (potato salad), gives an exact arrival time (17:45), and offers to help clean up.',
            ne: 'पूरा १०/१० (३४ शब्द): साथीलाई मिल्ने स्वाभाविक SMS शैली, "weil" पछि क्रिया अन्त्यमा ("abhole"), ल्याउने कुरा (आलुको सलाद), ठ्याक्कै आउने समय (१७:४५) र सरसफाइमा सघाउने प्रस्ताव सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Florian,\nich komme spät, weil ich muss meine Tante abholen. Ich komme später zum Fest und helfe vielleicht.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Florian,', 'trap'],
            ['weil ich muss meine Tante abholen.', 'trap'],
            ['später zum Fest', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (23 words): Uses stiff formal greeting and closing for a close friend, puts the verb in the wrong spot after "weil" ("abholen muss"), skips bullet 2 (what to bring), gives vague "später" instead of a clock time, and leaves out her name.',
            ne: '६,५/१० मा झर्छ (२३ शब्द): मिल्ने साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया स्थान बिगार्‍यो, बुँदा २ (के ल्याउने) पूरै छुटायो, ठ्याक्कै समय नलेखी "später" मात्र लेख्यो र आफ्नो नाम छुटायो।',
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
          'Sie möchten den 70. Geburtstag Ihrer Großmutter mit ungefähr 30 Verwandten im Eventzentrum „Sonnenhof“ feiern. Schreiben Sie eine E-Mail an die Leiterin, Frau Lindemann (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, was Sie feiern möchten und wie viele Gäste kommen.',
            en: 'Write what you want to celebrate and how many guests are coming.',
            ne: 'के मनाउन लाग्नुभएको हो र कति पाहुना आउँछन् भनेर लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Ihr Wunschdatum und fragen Sie nach einem freien Raum.',
            en: 'Give your preferred date and ask if a room is free.',
            ne: 'आफूले चाहेको मिति लेख्नुहोस् र कोठा खाली छ कि भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Sie selbst einen Geburtstagskuchen mitbringen dürfen.',
            en: 'Ask whether you may bring your own birthday cake.',
            ne: 'आफैँ जन्मदिनको केक लिएर आउन मिल्छ कि भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Answer all 3 points clearly: occasion + guest count, exact date + room inquiry, and question about bringing your own cake.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: अवसर र पाहुना संख्या, ठोस मिति र कोठाको सोधपुछ, अनि आफ्नै केक ल्याउने प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite "Sie" from start to finish: "Sehr geehrte Frau Lindemann," + capital "Ihnen" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली राख्नुहोस्: "Sehr geehrte Frau Lindemann," + "Ihnen" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use clear yes/no questions ("Ist ... noch frei?", "Dürfen wir ... mitbringen?") and stay near 35–45 words.',
            ne: 'सफा प्रश्न वाक्य ("Ist ... noch frei?", "Dürfen wir ... mitbringen?") चलाउनुहोस् र करिब ३५–४५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Lindemann,\n\nwir möchten am Samstag, dem 19. Juli, den 70. Geburtstag meiner Großmutter mit ungefähr 30 Gästen bei Ihnen feiern. Ist der Gartenpavillon an diesem Tag noch frei? Dürfen wir außerdem unseren eigenen Geburtstagskuchen mitbringen?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Lindemann,', 'clue'],
            ['am Samstag, dem 19. Juli', 'clue'],
            ['den 70. Geburtstag meiner Großmutter mit ungefähr 30 Gästen', 'answer'],
            ['Ist der Gartenpavillon an diesem Tag noch frei?', 'answer'],
            ['Dürfen wir außerdem unseren eigenen Geburtstagskuchen mitbringen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (43 words): Consistent semi-formal "Sie" register with full name at the end, names the occasion and exact guest count (30 guests), gives a clear date (Saturday, 19 July), asks about a free room, and asks politely about bringing a homemade cake.',
            ne: 'पूरा १०/१० (४३ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म शुद्ध विनम्र "Sie" शैली, अवसर र पाहुना संख्या (३० जना), स्पष्ट मिति (शनिबार १९ जुलाई), कोठा खाली छ कि भन्ने प्रश्न र आफ्नै केक ल्याउने विनम्र सोधपुछ सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Lindemann,\n\nmeine Oma hat Geburtstag und wir wollen bei dir feiern. Habt ihr im Juli noch einen Raum frei? Können wir Kuchen mitbringen?\n\nViele Grüße\nLakshmi',
          marks: [
            ['Hallo Frau Lindemann,', 'trap'],
            ['bei dir feiern.', 'trap'],
            ['Habt ihr im Juli', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (28 words): Mixes "Frau Lindemann" with informal "dir" and "ihr", forgets to mention how many guests are coming, writes only "im Juli" instead of an exact date, and leaves off her surname.',
            ne: '६,५/१० मा झर्छ (२८ शब्द): "Frau Lindemann" सँग अनौपचारिक "dir" र "ihr" मिसायो, कति पाहुना आउने हो लेखेन, ठोस मितिको सट्टा "im Juli" मात्र लेख्यो र थर छुटायो।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Familie & Feste“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Familie & Feste',
        cards: [
          {
            head: 'Karte 1 · Familie',
            prompt: 'Eltern / Geschwister / Wohnort',
            cue: 'Haben Sie eine große Familie? Wo wohnen Ihre Eltern?',
          },
          {
            head: 'Karte 2 · Geburtstag',
            prompt: 'Feier / Gäste / Kuchen',
            cue: 'Wie feiern Sie meistens Ihren Geburtstag?',
          },
          {
            head: 'Karte 3 · Geschenke',
            prompt: 'Ideen / kaufen / basteln',
            cue: 'Was schenken Sie Ihrer Familie oder Ihren Freunden gern?',
          },
          {
            head: 'Karte 4 · Familienbesuch',
            prompt: 'Wochenende / Ausflug / Kochen',
            cue: 'Wie oft besuchen Sie Ihre Verwandten? Was machen Sie zusammen?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Guten Tag! Ich fange gern mit meiner ersten Karte an: Haben Sie eine große Familie, und wo wohnen Ihre Eltern?',
            en: 'Hello! I’ll gladly start with my first card: Do you have a big family, and where do your parents live?',
            ne: 'नमस्ते! म मेरो पहिलो कार्डबाट सुरु गर्छु: के तपाईंको परिवार ठूलो छ, अनि तपाईंका आमाबुबा कहाँ बस्नुहुन्छ?',
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Und was schenken Sie guten Freunden gern zum Geburtstag?',
            en: 'And what do you like to give good friends for their birthday?',
            ne: 'अनि तपाईं मिल्ने साथीहरूलाई जन्मदिनमा कस्तो उपहार दिन मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Guten Tag! Haben Sie eine große Familie, und wo wohnen Ihre Eltern?',
            marks: [
              ['Haben Sie eine große Familie, und wo wohnen Ihre Eltern?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Meine Familie ist ziemlich groß! Meine Eltern und mein jüngerer Bruder wohnen in Kathmandu in Nepal, und wir telefonieren jedes Wochenende per Video. Und Sie – wie feiern Sie meistens Ihren Geburtstag?',
            marks: [
              ['Meine Eltern und mein jüngerer Bruder wohnen in Kathmandu', 'answer'],
              ['wie feiern Sie meistens Ihren Geburtstag?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Ich feiere meistens gemütlich zu Hause mit ungefähr zehn Freunden. Wir kochen zusammen und essen eine große Schokoladentorte. Was schenken Sie Ihren Freunden eigentlich gern?',
            marks: [
              ['Was schenken Sie Ihren Freunden eigentlich gern?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich schenke gern persönliche Sachen, zum Beispiel guten Tee, selbst gemalte Postkarten oder ein schönes Foto im Rahmen, weil das lange in Erinnerung bleibt. Wie oft besuchen Sie denn Ihre Verwandten?',
            marks: [
              ['persönliche Sachen, zum Beispiel guten Tee, selbst gemalte Postkarten', 'answer'],
              ['weil das lange in Erinnerung bleibt.', 'answer'],
              ['Wie oft besuchen Sie denn Ihre Verwandten?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Meine Großeltern wohnen nur eine Stunde von hier entfernt, deshalb besuche ich sie einmal im Monat am Sonntag. Wir gehen dann oft am See spazieren.',
            marks: [
              ['einmal im Monat am Sonntag', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das klingt richtig schön! Familienbesuche am Sonntag sind immer etwas Besonderes.',
            marks: [
              ['Das klingt richtig schön!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn each keyword card into a complete question ("Geschenke" → "Was schenken Sie gern?") and answer in 2 full sentences with one extra detail or "weil"-clause. Keep "Sie" or "du" steady on every turn.',
          ne: 'हरेक शब्द कार्डबाट पूरा प्रश्न बनाउनुहोस् ("Geschenke" → "Was schenken Sie gern?") र २ पूरा वाक्यमा एउटा थप विवरण वा "weil" कारणसहित जवाफ दिनुहोस्। सबै पालोमा "Sie" वा "du" एउटै राख्नुहोस्।',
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
        promptTitle: 'Thema: Welches Fest feiern Sie besonders gern?',
        cards: [
          {
            head: 'Punkt 1 · Welches Fest?',
            prompt: 'Geburtstag, Hochzeit, Dashain oder Neujahr?',
            cue: 'Mein Lieblingsfest ist …',
          },
          {
            head: 'Punkt 2 · Mit wem?',
            prompt: 'Familie, Verwandte oder gute Freunde?',
            cue: 'Ich feiere dieses Fest immer mit …',
          },
          {
            head: 'Punkt 3 · Essen & Aktivitäten',
            prompt: 'Kochen, Musik, Tanzen, Geschenke?',
            cue: 'Wir kochen zusammen … und am Abend …',
          },
          {
            head: 'Punkt 4 · Warum wichtig?',
            prompt: 'Was gefällt Ihnen daran am meisten?',
            cue: 'Dieses Fest ist mir wichtig, weil …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Welches Fest feiern Sie besonders gern?',
            en: 'Ms. Shrestha, please tell us: Which festival or celebration do you especially enjoy?',
            ne: 'श्रेष्ठ जी, कृपया हामीलाई भन्नुहोस्: तपाईं कुन चाड वा उत्सव विशेष रूपमा मनाउन मन पराउनुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine kurze Frage: Feiern Sie lieber große Feste mit vielen Gästen oder kleine ruhige Feiern im engen Familienkreis?',
            en: 'Thank you! One quick question: Do you prefer big parties with many guests or small quiet celebrations with close family?',
            ne: 'धन्यवाद! एउटा छोटो प्रश्न: तपाईं धेरै पाहुना भएको ठूलो भोज मन पराउनुहुन्छ कि नजिकको परिवारसँगको सानो शान्त भोज?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, jetzt sind Sie dran. Erzählen Sie bitte: Welches Fest feiern Sie besonders gern?',
            marks: [
              ['Welches Fest feiern Sie besonders gern?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Welches Fest ich besonders gern feiere“. Mein absolutes Lieblingsfest ist Dashain im Herbst, das größte Familienfest in Nepal. Zu Hause in Kathmandu feiere ich es immer mit meinen Eltern, meinen Großeltern, meinen Tanten und vielen Cousins; hier in Augsburg treffe ich mich dafür mit anderen Studierenden aus Nepal und deutschen Freunden. Wir kochen zusammen traditionelles Essen wie Dal Bhat und Momos, hören Musik, spielen Karten und machen viele Fotos. Dieses Fest ist mir sehr wichtig, weil alle Generationen Zeit füreinander haben und man sich nach langen Monaten wieder in Ruhe sieht.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['Mein absolutes Lieblingsfest ist Dashain im Herbst', 'answer'],
              ['mit meinen Eltern, meinen Großeltern, meinen Tanten und vielen Cousins', 'answer'],
              ['kochen zusammen traditionelles Essen wie Dal Bhat und Momos', 'answer'],
              ['weil alle Generationen Zeit füreinander haben', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Feiern Sie lieber große Feste mit vielen Gästen oder kleine ruhige Feiern im engen Familienkreis?',
            marks: [
              ['große Feste mit vielen Gästen oder kleine ruhige Feiern', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich mag eigentlich kleine, gemütliche Feiern lieber, weil man dann wirklich mit jedem Gast in Ruhe sprechen kann. Nur bei Hochzeiten finde ich es toll, wenn richtig viele Leute zusammen tanzen!',
            marks: [
              ['kleine, gemütliche Feiern lieber', 'answer'],
              ['weil man dann wirklich mit jedem Gast in Ruhe sprechen kann.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'You have 0 minutes of prep time, so start immediately with "Mein Thema ist …" and cover all 4 mindmap points smoothly in connected sentences. In the follow-up, state a clear choice plus one "weil"-reason.',
          ne: 'यहाँ तयारी समय शून्य हुन्छ, त्यसैले सिधै "Mein Thema ist …" बाट सुरु गरेर चारै बुँदा जोड्दै बोल्नुहोस्। थप प्रश्नमा स्पष्ट रोजाइ र एउटा "weil" कारण दिनुहोस्।',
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
          'Sie und Ihre Partnerin oder Ihr Partner möchten am Samstag gemeinsam ein Geburtstagsgeschenk für Ihre Kursfreundin Tanja in der Stadt kaufen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Samstag – Gemeinsam ein Geburtstagsgeschenk kaufen',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Wocheneinkauf auf dem Markt mit der Mitbewohnerin',
            cue: 'Absagen: Tut mir leid, um 10 Uhr kann ich nicht, weil …',
          },
          {
            head: '11:30 – 13:00 Uhr · Belegt',
            prompt: 'Videotelefonat mit der Familie in Kathmandu',
            cue: 'Absagen: Um 12 Uhr passt es leider nicht, da …',
          },
          {
            head: '13:30 – 16:30 Uhr · FREI',
            prompt: 'Zeit für den Geschenke-Einkauf am Marktplatz',
            cue: 'Vorschlagen: Wie wäre es ab 14 Uhr oder um 14:30 Uhr?',
          },
          {
            head: 'Ab 17:00 Uhr · Belegt',
            prompt: 'Kochen für den Familienbesuch bei Freunden',
            cue: 'Grenze nennen: Ab 17 Uhr muss ich schon …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Hallo! Wir wollen doch am Samstag zusammen das Geburtstagsgeschenk für Tanja kaufen. Hast du gleich morgens um 10 Uhr Zeit?',
            en: 'Hi! We want to buy Tanja’s birthday gift together on Saturday. Are you free right at 10 AM in the morning?',
            ne: 'नमस्ते! हामी शनिबार सँगै तान्याको जन्मदिनको उपहार किन्न जाने हो नि। के तिमीलाई बिहान १० बजे नै फुर्सद छ?',
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Bis 14 Uhr habe ich noch Fußballtraining, aber um 14 Uhr 30 kann ich im Zentrum sein. Passt dir 14 Uhr 30, und wo treffen wir uns?',
            en: 'I have soccer practice until 2 PM, but I can be downtown at 2:30 PM. Does 2:30 PM work for you, and where should we meet?',
            ne: 'दिउँसो २ बजेसम्म मेरो फुटबल प्राक्टिस छ, तर २:३० मा म बजारमा आइपुग्न सक्छु। तिमीलाई २:३० मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Samstag Tanjas Geburtstagsgeschenk kaufen gehen? Passt dir gleich morgens um 10 Uhr?',
            marks: [
              ['morgens um 10 Uhr?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich mit meiner Mitbewohnerin auf dem Markt einkaufe. Und von halb zwölf bis eins habe ich ein Videotelefonat mit meiner Familie in Kathmandu. Wie wäre es ab 13 Uhr 30 oder um 14 Uhr?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich mit meiner Mitbewohnerin auf dem Markt einkaufe.', 'clue'],
              ['Wie wäre es ab 13 Uhr 30 oder um 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Hm, bis 14 Uhr habe ich leider noch Fußballtraining. Aber um 14 Uhr 30 bin ich geduscht und im Zentrum! Geht 14 Uhr 30 für dich?',
            marks: [
              ['bis 14 Uhr habe ich leider noch Fußballtraining.', 'trap'],
              ['um 14 Uhr 30 bin ich geduscht und im Zentrum!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 14 Uhr 30 passt wunderbar! Ab 17 Uhr muss ich zwar bei Freunden für einen Familienbesuch kochen, aber zwei Stunden reichen locker für das Geschenk. Sollen wir uns vor dem Geschenkeladen „Kleine Freude“ am Marktplatz treffen?',
            marks: [
              ['14 Uhr 30 passt wunderbar!', 'answer'],
              ['Ab 17 Uhr muss ich zwar bei Freunden für einen Familienbesuch kochen', 'clue'],
              ['vor dem Geschenkeladen „Kleine Freude“ am Marktplatz treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Ben)',
            gender: 'male',
            de: 'Super Idee, dort packen sie die Geschenke sogar kostenlos ein! Also am Samstag um 14 Uhr 30 vor dem Laden „Kleine Freude“ am Marktplatz.',
            marks: [
              ['Samstag um 14 Uhr 30 vor dem Laden „Kleine Freude“ am Marktplatz.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt, abgemacht! Ich freue mich – bis Samstag um halb drei!',
            marks: [
              ['Perfekt, abgemacht!', 'clue'],
              ['bis Samstag um halb drei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy slot on your sheet! Politely decline busy times with your calendar reason ("weil ..."), suggest your free window (13:30–16:30), mention your 17:00 limit, and confirm BOTH the agreed time and the exact meeting spot.',
          ne: 'आफ्नो क्यालेन्डरमा व्यस्त समय कहिल्यै स्वीकार नगर्नुहोस्! कारणसहित ("weil ...") विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१३:३०–१६:३०) सुझाउनुहोस्, १७ बजेको सीमा बताउनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_09
