// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 11)
// Theme: Natur & Tiere (Animal shelter adoption, city park rules, balcony gardening, zoo visit, weather forecast & nature ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_11 = {
  id: 'a2-11',
  level: 'a2',
  title: 'Übungssatz 11 · Natur & Tiere',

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
          prompt: 'Wann öffnet das Tierheim „Pfötchen & Herz“ am Samstag für Besucher?',
          options: [
            { key: 'a', label: 'a', text: 'Um 10 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 12 Uhr.' },
            { key: 'c', label: 'c', text: 'Um 14 Uhr.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Wetteransage im Radio',
                gender: 'female',
                de: 'Und hier kommt der Wetterbericht für unser Wochenende in Freiburg und der Region! Wenn Sie einen Ausflug ins Grüne planen, hören Sie jetzt genau zu.',
                marks: [
                  ['Wetterbericht für unser Wochenende', 'clue'],
                ],
              },
              {
                speaker: 'Wetteransage im Radio',
                gender: 'female',
                de: 'Am Samstag bleibt es leider sehr windig und es regnet fast den ganzen Tag. Am Sonntagmorgen liegt über dem Park noch dichter Nebel, das ändert sich aber schnell. Ab Mittag scheint dann überall die Sonne und es bleibt trocken bei 19 Grad.',
                marks: [
                  ['Am Samstag bleibt es leider sehr windig und es regnet', 'trap'],
                  ['Am Sonntagmorgen liegt über dem Park noch dichter Nebel', 'trap'],
                  ['Ab Mittag scheint dann überall die Sonne und es bleibt trocken bei 19 Grad.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wie wird das Wetter am Sonntagnachmittag?',
                options: [
                  { key: 'a', label: 'a', text: 'Es ist sehr windig und regnet.' },
                  { key: 'b', label: 'b', text: 'Es ist trocken und sonnig.' },
                  { key: 'c', label: 'c', text: 'Es bleibt den ganzen Tag neblig.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wochenend- & Tageszeit-Falle',
                  en: 'Day & time-of-day weather trap',
                  ne: 'बार र बिहान–दिउँसो मौसमको जाल',
                },
                evidence: 'Ab Mittag scheint dann überall die Sonne und es bleibt trocken bei 19 Grad.',
                explain: {
                  en: 'Wind and rain are on Saturday, and fog is only on Sunday morning. From midday onward on Sunday, it turns sunny and dry (b).',
                  ne: 'हावा र पानी शनिबार पर्छ, अनि कुहिरो आइतबार बिहान मात्र हुन्छ। आइतबार दिउँसोदेखि घाम लाग्छ र मौसम सुक्खा रहन्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Durchsage im Tierpark',
                gender: 'male',
                de: 'Liebe Besucherinnen und Besucher, herzlich willkommen im Tierpark „Waldblick“! Bitte beachten Sie eine kurze Änderung bei unseren Tierfütterungen heute Nachmittag.',
                marks: [
                  ['Änderung bei unseren Tierfütterungen heute Nachmittag', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Tierpark',
                gender: 'male',
                de: 'Normalerweise füttern wir um 14 Uhr die Seehunde, aber heute besucht unser Tierarzt das Becken – deshalb fällt diese Fütterung aus. Stattdessen können Sie heute um 14 Uhr 30 die Fütterung der Pinguine am großen Teich erleben. Die Bären bekommen ihr Futter wie immer um 15 Uhr.',
                marks: [
                  ['um 14 Uhr die Seehunde', 'trap'],
                  ['fällt diese Fütterung aus', 'clue'],
                  ['heute um 14 Uhr 30 die Fütterung der Pinguine am großen Teich', 'answer'],
                  ['Die Bären bekommen ihr Futter wie immer um 15 Uhr.', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welche Tiere werden heute um 14 Uhr 30 gefüttert?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Seehunde.' },
                  { key: 'b', label: 'b', text: 'Die Bären.' },
                  { key: 'c', label: 'c', text: 'Die Pinguine.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausfall- & Uhrzeit-Verwechslungs-Falle',
                  en: 'Cancelled feeding & wrong-time trap',
                  ne: 'रद्द भएको कार्यक्रम र फरक समयको जाल',
                },
                evidence: 'Stattdessen können Sie heute um 14 Uhr 30 die Fütterung der Pinguine am großen Teich erleben.',
                explain: {
                  en: 'The 14:00 seal feeding is cancelled because of the vet visit, and the bears are fed at 15:00. At 14:30 the penguins are fed (c).',
                  ne: '१४ बजेको सिल माछा (Seehunde) खुवाउने कार्यक्रम रद्द भयो र भालुलाई १५ बजे खुवाइन्छ। १४:३० मा पेन्गुइनलाई खुवाइन्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Frau Dr. Brandt (Tierarztpraxis)',
                gender: 'female',
                de: 'Guten Tag, Herr Kovacs, hier spricht Frau Doktor Brandt von der Tierarztpraxis am Lindenplatz. Es geht um den Impftermin für Ihre Katze Mia.',
                marks: [
                  ['Impftermin für Ihre Katze Mia', 'clue'],
                ],
              },
              {
                speaker: 'Frau Dr. Brandt (Tierarztpraxis)',
                gender: 'female',
                de: 'Unseren Termin am Dienstagnachmittag um 16 Uhr müssen wir leider verschieben, weil ein Notfall dazwischengekommen ist. Am Mittwochnachmittag hat unsere Praxis wegen einer Fortbildung geschlossen. Kommen Sie bitte am Donnerstagvormittag um 9 Uhr 30 mit Mia vorbei. Rufen Sie kurz zurück, falls es nicht klappt!',
                marks: [
                  ['Termin am Dienstagnachmittag um 16 Uhr müssen wir leider verschieben', 'trap'],
                  ['Am Mittwochnachmittag hat unsere Praxis wegen einer Fortbildung geschlossen.', 'trap'],
                  ['Kommen Sie bitte am Donnerstagvormittag um 9 Uhr 30 mit Mia vorbei.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wann soll Herr Kovacs mit seiner Katze in die Praxis kommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Donnerstagvormittag.' },
                  { key: 'b', label: 'b', text: 'Am Dienstagnachmittag.' },
                  { key: 'c', label: 'c', text: 'Am Mittwochnachmittag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Terminverschiebungs-Falle',
                  en: 'Rescheduled appointment trap',
                  ne: 'सारिएको अपोइन्टमेन्टको जाल',
                },
                evidence: 'Kommen Sie bitte am Donnerstagvormittag um 9 Uhr 30 mit Mia vorbei.',
                explain: {
                  en: 'Tuesday afternoon is postponed due to an emergency, and Wednesday afternoon the clinic is closed. The new appointment is Thursday morning at 9:30 (a).',
                  ne: 'मङ्गलबार दिउँसोको समय सरेको छ र बुधबार दिउँसो क्लिनिक बन्द छ। नयाँ समय बिहीबार बिहान ९:३० हो (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage im Gartencenter',
                gender: 'male',
                de: 'Guten Tag, liebe Kundinnen und Kunden im Gartencenter „Grüne Ecke“! Machen Sie Ihren Balkon fit für den Sommer mit unserem Tagesangebot.',
                marks: [
                  ['Tagesangebot', 'clue'],
                ],
              },
              {
                speaker: 'Ansage im Gartencenter',
                gender: 'male',
                de: 'Unsere große Bio-Blumenerde kostet wie gewohnt sechs Euro pro Sack, und kräftige Tomatenpflanzen bekommen Sie an Kasse zwei für vier Euro. Heute sind alle unsere frischen Kräuter wie Basilikum und Minze zum halben Preis im Angebot – jeder Topf kostet nur einen Euro fünfzig!',
                marks: [
                  ['Bio-Blumenerde kostet wie gewohnt sechs Euro', 'trap'],
                  ['Tomatenpflanzen bekommen Sie an Kasse zwei für vier Euro', 'trap'],
                  ['Heute sind alle unsere frischen Kräuter wie Basilikum und Minze zum halben Preis im Angebot', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was ist heute im Gartencenter besonders günstig?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Blumenerde.' },
                  { key: 'b', label: 'b', text: 'Die Tomatenpflanzen.' },
                  { key: 'c', label: 'c', text: 'Die frischen Kräuter.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Normalpreis-vs.-Sonderangebot-Falle',
                  en: 'Regular price vs. half-price sale trap',
                  ne: 'नियमित मूल्य र विशेष छुटको जाल',
                },
                evidence: 'Heute sind alle unsere frischen Kräuter wie Basilikum und Minze zum halben Preis im Angebot',
                explain: {
                  en: 'Potting soil is at its usual price ("wie gewohnt") and tomato plants are at normal price too. Only fresh herbs ("frischen Kräuter") are half price today (c).',
                  ne: 'माटो सधैँकै मूल्यमा छ र गोलभेँडाको बिरुवा पनि सामान्य मूल्यमै छ। आज आधा मूल्यमा छुट भएको त ताजा हर्ब्स ("frischen Kräuter") मात्र हो (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Frau Kästner (Tierheim)',
                gender: 'female',
                de: 'Hallo Frau Shrestha, hier spricht Frau Kästner vom Tierheim „Pfötchen & Herz“. Wir freuen uns sehr, dass Sie am Samstag zum ersten Mal mit einem unserer Hunde spazieren gehen wollen!',
                marks: [
                  ['zum ersten Mal mit einem unserer Hunde spazieren gehen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Kästner (Tierheim)',
                gender: 'female',
                de: 'Sie haben gefragt, was Sie einpacken sollen: Eine stabile Hundeleine bekommen Sie direkt bei uns, und eigene Leckerlis dürfen Sie wegen Allergien bitte nicht mitbringen. Bringen Sie am Samstag bitte nur Ihren Personalausweis und feste Schuhe für den Waldweg mit. Bis Samstag um zehn!',
                marks: [
                  ['Hundeleine bekommen Sie direkt bei uns', 'trap'],
                  ['eigene Leckerlis dürfen Sie wegen Allergien bitte nicht mitbringen', 'trap'],
                  ['Bringen Sie am Samstag bitte nur Ihren Personalausweis und feste Schuhe für den Waldweg mit.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Was soll Lakshmi am Samstag ins Tierheim mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine eigene Hundeleine.' },
                  { key: 'b', label: 'b', text: 'Ihren Ausweis und feste Schuhe.' },
                  { key: 'c', label: 'c', text: 'Leckerlis für den Hund.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verbots- & „nur“-Falle',
                  en: 'Not-allowed & "only bring" trap',
                  ne: 'मनाही वस्तु र "मात्र ल्याउनुहोस्" को जाल',
                },
                evidence: 'Bringen Sie am Samstag bitte nur Ihren Personalausweis und feste Schuhe für den Waldweg mit.',
                explain: {
                  en: 'The shelter lends out the leash, and outside dog treats are forbidden due to allergies. Lakshmi should only bring her ID card and sturdy shoes (b).',
                  ne: 'कुकुरको डोरी सेल्टरले नै दिन्छ र एलर्जीका कारण बाहिरको खाना ल्याउन मनाही छ। लक्ष्मीले परिचयपत्र र बलियो जुत्ता मात्र ल्याउनुपर्छ (b)।',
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
          'Sie hören ein Gespräch. Sie hören den Text einmal. Wer macht welche Aufgabe beim Natur-Aktionstag am Samstag? Wählen Sie für die Aufgaben 6 bis 10 die richtige Lösung: a bis g (a Die Blumenbeete gießen · b Mit den kleinen Hunden spazieren gehen · c Das Katzenhaus aufräumen · d Kräuter in Töpfe pflanzen · e Neue Holzschilder für den Park malen · f Vogelhäuser reparieren · g Äpfel und Karotten für Kaninchen schneiden). Eine Aufgabe passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'Die Blumenbeete gießen' },
            { key: 'b', label: 'b', text: 'Mit den kleinen Hunden spazieren gehen' },
            { key: 'c', label: 'c', text: 'Das Katzenhaus aufräumen' },
            { key: 'd', label: 'd', text: 'Kräuter in Töpfe pflanzen' },
            { key: 'e', label: 'e', text: 'Neue Holzschilder für den Park malen' },
            { key: 'f', label: 'f', text: 'Vogelhäuser reparieren' },
            { key: 'g', label: 'g', text: 'Äpfel und Karotten für Kaninchen schneiden' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Hi Lakshmi! Morgen ist ja unser großer Natur-Aktionstag beim Tierheim und im Nachbarschaftsgarten. Weißt du schon genau, wer welche Aufgabe übernimmt?',
                marks: [
                  ['wer welche Aufgabe übernimmt', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, ich habe gerade die Liste fertig gemacht! Ich selbst gehe gleich am Morgen mit den kleinen Hunden spazieren – darauf freue ich mich schon die ganze Woche.',
                marks: [
                  ['Ich selbst', 'clue'],
                  ['mit den kleinen Hunden spazieren', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Das passt perfekt zu dir! Und was soll ich machen? Soll ich die großen Blumenbeete vorne am Eingang gießen?',
                marks: [
                  ['was soll ich machen?', 'clue'],
                  ['Blumenbeete vorne am Eingang gießen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, das Gießen können wir morgen komplett weglassen, weil es heute Nacht so kräftig geregnet hat. Du bist doch super mit Hammer und Holz – kannst du die kaputten Vogelhäuser reparieren?',
                marks: [
                  ['Gießen können wir morgen komplett weglassen', 'trap'],
                  ['kannst du die kaputten Vogelhäuser reparieren?', 'answer'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Na klar, mein Werkzeug habe ich schon eingepackt! Und was macht Sofia? Malt sie die neuen Holzschilder für den Park?',
                marks: [
                  ['was macht Sofia?', 'clue'],
                  ['Malt sie die neuen Holzschilder für den Park?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Sie wollte das zuerst machen, aber sie verträgt den Geruch der Holzfarbe leider nicht. Deshalb hilft Sofia lieber drinnen und räumt das Katzenhaus gründlich auf.',
                marks: [
                  ['verträgt den Geruch der Holzfarbe leider nicht', 'trap'],
                  ['räumt das Katzenhaus gründlich auf', 'answer'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Gut zu wissen! Und Tariq? Schneidet er wieder die Äpfel und Karotten für die Kaninchen?',
                marks: [
                  ['Und Tariq?', 'clue'],
                  ['Äpfel und Karotten für die Kaninchen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nee, diesmal nicht! Tariq kennt sich doch super mit Pflanzen aus, deshalb pflanzt er für unseren Verkaufsstand frische Kräuter in kleine Töpfe.',
                marks: [
                  ['pflanzt er für unseren Verkaufsstand frische Kräuter in kleine Töpfe', 'answer'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Ach, das wird bestimmt ein toller Stand! Wer malt denn jetzt statt Sofia die Holzschilder? Macht Hannah das?',
                marks: [
                  ['Macht Hannah das?', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Genau, Hannah zeichnet wahnsinnig gern, also malt sie die neuen Holzschilder für die Parkwege. Und Lukas bringt ein scharfes Messer mit und schneidet Äpfel und Karotten für die Kaninchen. Dann sind alle versorgt!',
                marks: [
                  ['Hannah zeichnet wahnsinnig gern, also malt sie die neuen Holzschilder für die Parkwege.', 'answer'],
                  ['Lukas bringt ein scharfes Messer mit und schneidet Äpfel und Karotten für die Kaninchen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Ben',
                options: [
                  { key: 'a', label: 'a', text: 'Die Blumenbeete gießen' },
                  { key: 'b', label: 'b', text: 'Mit den kleinen Hunden spazieren gehen' },
                  { key: 'c', label: 'c', text: 'Das Katzenhaus aufräumen' },
                  { key: 'd', label: 'd', text: 'Kräuter in Töpfe pflanzen' },
                  { key: 'e', label: 'e', text: 'Neue Holzschilder für den Park malen' },
                  { key: 'f', label: 'f', text: 'Vogelhäuser reparieren' },
                  { key: 'g', label: 'g', text: 'Äpfel und Karotten für Kaninchen schneiden' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Wetter-Absage (Gießen entfällt → Vogelhäuser)',
                  en: 'Skipped task due to rain trap',
                  ne: 'वर्षाका कारण रद्द कामको जाल',
                },
                evidence: 'Du bist doch super mit Hammer und Holz – kannst du die kaputten Vogelhäuser reparieren?',
                explain: {
                  en: 'Ben asks about watering the flower beds (a), but it rained heavily overnight so no watering is needed. He repairs the broken birdhouses (f).',
                  ne: 'बेनले फूलमा पानी हाल्ने (a) कुरा सोध्छन्, तर राति ठूलो पानी परेकाले त्यो पर्दैन। उनले बिग्रिएका चराको काठको घर मर्मत गर्छन् (f)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Sofia',
                options: [
                  { key: 'a', label: 'a', text: 'Die Blumenbeete gießen' },
                  { key: 'b', label: 'b', text: 'Mit den kleinen Hunden spazieren gehen' },
                  { key: 'c', label: 'c', text: 'Das Katzenhaus aufräumen' },
                  { key: 'd', label: 'd', text: 'Kräuter in Töpfe pflanzen' },
                  { key: 'e', label: 'e', text: 'Neue Holzschilder für den Park malen' },
                  { key: 'f', label: 'f', text: 'Vogelhäuser reparieren' },
                  { key: 'g', label: 'g', text: 'Äpfel und Karotten für Kaninchen schneiden' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Geänderter Plan („wollte zuerst …, aber …“)',
                  en: 'Changed first plan trap',
                  ne: 'पहिलेको योजना बदलिने जाल',
                },
                evidence: 'Deshalb hilft Sofia lieber drinnen und räumt das Katzenhaus gründlich auf.',
                explain: {
                  en: 'Sofia cannot stand the paint smell for the signs (e), so she works inside and tidies up the cat house (c).',
                  ne: 'सोफियालाई रङको गन्धले गाह्रो हुन्छ, त्यसैले साइनबोर्ड (e) होइन, बिरालो घर सफा गर्छिन् (c)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Tariq',
                options: [
                  { key: 'a', label: 'a', text: 'Die Blumenbeete gießen' },
                  { key: 'b', label: 'b', text: 'Mit den kleinen Hunden spazieren gehen' },
                  { key: 'c', label: 'c', text: 'Das Katzenhaus aufräumen' },
                  { key: 'd', label: 'd', text: 'Kräuter in Töpfe pflanzen' },
                  { key: 'e', label: 'e', text: 'Neue Holzschilder für den Park malen' },
                  { key: 'f', label: 'f', text: 'Vogelhäuser reparieren' },
                  { key: 'g', label: 'g', text: 'Äpfel und Karotten für Kaninchen schneiden' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Gewohnheits-Falle („wieder“ vs. „diesmal nicht“)',
                  en: 'Usual task vs. this time trap',
                  ne: '"पहिले जस्तै" बनाम "यसपालि होइन" को जाल',
                },
                evidence: 'Tariq kennt sich doch super mit Pflanzen aus, deshalb pflanzt er für unseren Verkaufsstand frische Kräuter in kleine Töpfe.',
                explain: {
                  en: 'Ben guesses Tariq will chop rabbit food again (g), but Lakshmi says "diesmal nicht": Tariq plants fresh herbs into small pots (d).',
                  ne: 'बेनले तारिकले खरायोको खाना काट्छन् (g) भन्ठान्छन्, तर यसपालि होइन — तारिक गमलामा ताजा हर्ब्स रोप्छन् (d)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Hannah',
                options: [
                  { key: 'a', label: 'a', text: 'Die Blumenbeete gießen' },
                  { key: 'b', label: 'b', text: 'Mit den kleinen Hunden spazieren gehen' },
                  { key: 'c', label: 'c', text: 'Das Katzenhaus aufräumen' },
                  { key: 'd', label: 'd', text: 'Kräuter in Töpfe pflanzen' },
                  { key: 'e', label: 'e', text: 'Neue Holzschilder für den Park malen' },
                  { key: 'f', label: 'f', text: 'Vogelhäuser reparieren' },
                  { key: 'g', label: 'g', text: 'Äpfel und Karotten für Kaninchen schneiden' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Aufgaben-Übernahme (statt Sofia)',
                  en: 'Task handover confirmation',
                  ne: 'अर्कोको काम जिम्मा लिने पुष्टि',
                },
                evidence: 'Genau, Hannah zeichnet wahnsinnig gern, also malt sie die neuen Holzschilder für die Parkwege.',
                explain: {
                  en: 'Hannah loves drawing, so she takes over painting the new wooden park signs (e) from Sofia.',
                  ne: 'हानालाई चित्र कोर्न खुब मन पर्छ, त्यसैले सोफियाको सट्टा उनले पार्कका काठका साइनबोर्ड रङ्गाउँछिन् (e)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Lukas',
                options: [
                  { key: 'a', label: 'a', text: 'Die Blumenbeete gießen' },
                  { key: 'b', label: 'b', text: 'Mit den kleinen Hunden spazieren gehen' },
                  { key: 'c', label: 'c', text: 'Das Katzenhaus aufräumen' },
                  { key: 'd', label: 'd', text: 'Kräuter in Töpfe pflanzen' },
                  { key: 'e', label: 'e', text: 'Neue Holzschilder für den Park malen' },
                  { key: 'f', label: 'f', text: 'Vogelhäuser reparieren' },
                  { key: 'g', label: 'g', text: 'Äpfel und Karotten für Kaninchen schneiden' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence task assignment',
                  ne: 'अन्तिम वाक्यको काम बाँडफाँड',
                },
                evidence: 'Und Lukas bringt ein scharfes Messer mit und schneidet Äpfel und Karotten für die Kaninchen.',
                explain: {
                  en: 'At the very end, Lakshmi mentions that Lukas brings a sharp knife to chop apples and carrots for the rabbits (g).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले लुकासले धारिलो चक्कु ल्याएर खरायोका लागि स्याउ र गाजर काट्ने (g) बताउँछिन्।',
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
                speaker: 'Jan',
                gender: 'male',
                de: 'Schau mal, Mila, der große braune Hund dort am Zaun ist so süß! Wollen wir den mit nach Hause nehmen?',
                marks: [
                  ['der große braune Hund', 'trap'],
                ],
              },
              {
                speaker: 'Mila',
                gender: 'female',
                de: 'Ach Jan, unsere Wohnung hat nur zwei kleine Zimmer, und wir arbeiten beide acht Stunden am Tag. Ein großer Hund braucht viel zu viel Bewegung!',
                marks: [
                  ['braucht viel zu viel Bewegung', 'clue'],
                ],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Stimmt leider. Was hältst du dann von zwei kleinen Kaninchen für unseren Balkon?',
                marks: [
                  ['zwei kleinen Kaninchen', 'trap'],
                ],
              },
              {
                speaker: 'Mila',
                gender: 'female',
                de: 'Im Winter ist es auf dem Balkon viel zu windig und kalt. Aber schau mal hier: Die ältere graue Katze schläft ganz entspannt und mag auch eine ruhige Wohnung.',
                marks: [
                  ['viel zu windig und kalt', 'clue'],
                  ['Die ältere graue Katze', 'answer'],
                ],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Oh, die ist wirklich lieb! Ja, du hast recht – nehmen wir die ruhige Katze!',
                marks: [
                  ['nehmen wir die ruhige Katze!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welches Tier möchten Mila und Jan aus dem Tierheim mitnehmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine ruhige Katze.' },
                  { key: 'b', label: 'b', text: 'Einen großen Hund.' },
                  { key: 'c', label: 'c', text: 'Zwei Kaninchen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschluss-Falle (Alle 3 Tiere genannt)',
                  en: 'Three-option elimination trap',
                  ne: 'तीनवटै जनावरको नाम आउने छनोट जाल',
                },
                evidence: 'Ja, du hast recht – nehmen wir die ruhige Katze!',
                explain: {
                  en: 'A big dog needs too much exercise for their small flat and work hours, and the balcony is too cold for rabbits. They agree to adopt the calm older cat (a).',
                  ne: 'ठूलो कुकुरलाई सानो कोठा र कामको समयले मिल्दैन, खरायोलाई बाल्कोनी चिसो हुन्छ। अन्त्यमा उनीहरू शान्त बिरालो लैजाने पक्का गर्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Leo',
                gender: 'male',
                de: 'Endlich sind wir im Tierpark! Mama, können wir sofort ins Elefantenhaus rennen?',
                marks: [
                  ['sofort ins Elefantenhaus', 'trap'],
                ],
              },
              {
                speaker: 'Frau Braun',
                gender: 'female',
                de: 'Moment, Leo! Hier am Schild steht, dass das Elefantenhaus bis halb zwölf gereinigt wird. Wir können erst danach hinein.',
                marks: [
                  ['Elefantenhaus bis halb zwölf gereinigt wird', 'clue'],
                ],
              },
              {
                speaker: 'Leo',
                gender: 'male',
                de: 'Schade! Dann will ich zu den kleinen Ziegen in den Streichelzoo!',
                marks: [
                  ['zu den kleinen Ziegen in den Streichelzoo', 'trap'],
                ],
              },
              {
                speaker: 'Frau Braun',
                gender: 'female',
                de: 'Der Streichelzoo liegt ganz hinten im Park, da laufen wir fast zwanzig Minuten hin. Schau mal rechts neben dem Eingang ist die Affeninsel – da ist es jetzt morgens noch schön leer.',
                marks: [
                  ['ganz hinten im Park', 'clue'],
                  ['rechts neben dem Eingang ist die Affeninsel', 'answer'],
                ],
              },
              {
                speaker: 'Leo',
                gender: 'male',
                de: 'Super Idee, dann gehen wir zuerst zur Affeninsel direkt am Eingang!',
                marks: [
                  ['gehen wir zuerst zur Affeninsel direkt am Eingang!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wohin gehen Frau Braun und Leo im Tierpark zuerst?',
                options: [
                  { key: 'a', label: 'a', text: 'Ins Elefantenhaus.' },
                  { key: 'b', label: 'b', text: 'Zu den Ziegen im Streichelzoo.' },
                  { key: 'c', label: 'c', text: 'Zur Affeninsel am Eingang.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Reihenfolge-Falle („zuerst“)',
                  en: 'First-stop decision trap',
                  ne: 'पहिले कहाँ जाने भन्ने क्रमको जाल',
                },
                evidence: 'Super Idee, dann gehen wir zuerst zur Affeninsel direkt am Eingang!',
                explain: {
                  en: 'The elephant house is closed for cleaning until 11:30 and the petting zoo is far at the back. They decide to visit the monkey island right by the entrance first (c).',
                  ne: 'हात्तीघर ११:३० सम्म सफाइका लागि बन्द छ र बाख्राको चिडियाघर धेरै पछाडि छ। त्यसैले पहिले गेटनजिकैको बाँदर टापुमा जान्छन् (c)।',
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
                de: 'Hallo Herr Vogt! Ihre Balkonblumen sehen immer so toll aus. Ich möchte auf meinem kleinen Balkon auch gern etwas pflanzen – vielleicht Erdbeeren?',
                marks: [
                  ['vielleicht Erdbeeren?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogt',
                gender: 'male',
                de: 'Hm, Ihr Balkon liegt doch auf der Nordseite, oder? Erdbeeren brauchen sehr viel direkte Sonne, sonst bleiben die Früchte sauer und klein.',
                marks: [
                  ['Erdbeeren brauchen sehr viel direkte Sonne', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, gut, dass ich frage! Und was ist mit großen Sonnenblumen?',
                marks: [
                  ['großen Sonnenblumen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogt',
                gender: 'male',
                de: 'Die werden viel zu hoch für einen schmalen Balkon! Probieren Sie es lieber mit Minze und Petersilie – diese Kräuter wachsen auch im Schatten richtig gut und schmecken frisch im Essen.',
                marks: [
                  ['viel zu hoch für einen schmalen Balkon', 'clue'],
                  ['lieber mit Minze und Petersilie', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Perfekt, dann kaufe ich heute Nachmittag Minze und Petersilie für meinen Balkon.',
                marks: [
                  ['kaufe ich heute Nachmittag Minze und Petersilie', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was möchte Lakshmi für ihren Balkon kaufen?',
                options: [
                  { key: 'a', label: 'a', text: 'Erdbeerpflanzen.' },
                  { key: 'b', label: 'b', text: 'Minze und Petersilie.' },
                  { key: 'c', label: 'c', text: 'Große Sonnenblumen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ratschlag-Wende (Wunsch → Experten-Tipp)',
                  en: 'Wish vs. neighbor’s advice pivot',
                  ne: 'सुरुको चाहना र छिमेकीको सल्लाहको जाल',
                },
                evidence: 'Perfekt, dann kaufe ich heute Nachmittag Minze und Petersilie für meinen Balkon.',
                explain: {
                  en: 'Strawberries need too much sun and sunflowers grow too tall for her small shady balcony. She follows Herr Vogt’s tip and decides to buy mint and parsley (b).',
                  ne: 'स्ट्रबेरीलाई घाम चाहिन्छ र सूर्यमुखी धेरै अग्लो हुन्छ। छिमेकीको सल्लाहअनुसार उनले पुदिना र पार्सली किन्ने निर्णय गर्छिन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Nadia, das Wetter am Sonntag wird super! Wollen wir im Seepark auf der großen Wiese direkt am Spielplatz picknicken?',
                marks: [
                  ['auf der großen Wiese direkt am Spielplatz', 'trap'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Am Sonntag ist es am Spielplatz immer total laut und voll. Ich möchte lieber in Ruhe essen und mich unterhalten.',
                marks: [
                  ['total laut und voll', 'clue'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Verstehe! Dann könnten wir uns doch direkt beim Bootsverleih ans Wasser setzen und einen kleinen Grill mitbringen.',
                marks: [
                  ['direkt beim Bootsverleih', 'trap'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Beim Bootsverleih ist das Grillen aber verboten! Dafür gibt es doch extra den Grillplatz im Westen – dort stehen auch schattige Bäume.',
                marks: [
                  ['Grillen aber verboten', 'clue'],
                  ['extra den Grillplatz im Westen', 'answer'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Stimmt, da hast du recht! Alles klar, dann treffen wir uns um zwei auf dem Grillplatz im Westen.',
                marks: [
                  ['treffen wir uns um zwei auf dem Grillplatz im Westen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wo möchten Nadia und Felix im Park picknicken?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf dem Grillplatz im Westen.' },
                  { key: 'b', label: 'b', text: 'Auf der Wiese am Spielplatz.' },
                  { key: 'c', label: 'c', text: 'Direkt beim Bootsverleih.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Orts-Ausschluss (Laut + Verbot)',
                  en: 'Location elimination (noise & ban)',
                  ne: 'हल्ला र नियमले ठाउँ छान्ने जाल',
                },
                evidence: 'Alles klar, dann treffen wir uns um zwei auf dem Grillplatz im Westen.',
                explain: {
                  en: 'The playground meadow is too noisy and grilling is forbidden by the boat rental. They agree on the west-side grill area (a).',
                  ne: 'खेलमैदान छेउमा हल्ला हुन्छ र डुङ्गा भाडामा दिने ठाउँमा ग्रिल गर्न मनाही छ। उनीहरू पश्चिमपट्टिको ग्रिल क्षेत्रमा भेट्ने पक्का गर्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Omar, in zehn Minuten fährt unser Bus in den Wald! Willst du wirklich diese leichten weißen Turnschuhe anziehen?',
                marks: [
                  ['leichten weißen Turnschuhe', 'trap'],
                ],
              },
              {
                speaker: 'Omar',
                gender: 'male',
                de: 'Warum nicht? Die sind total bequem, und heute scheint doch die Sonne!',
                marks: [
                  ['heute scheint doch die Sonne', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Ja, aber gestern Abend hat es stark geregnet – die Waldwege sind heute noch ganz nass und matschig.',
                marks: [
                  ['Waldwege sind heute noch ganz nass und matschig', 'clue'],
                ],
              },
              {
                speaker: 'Omar',
                gender: 'male',
                de: 'Oh, an den Regen gestern habe ich gar nicht gedacht! Soll ich dann meine Gummistiefel aus dem Keller holen?',
                marks: [
                  ['meine Gummistiefel', 'trap'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'In Gummistiefeln tun dir nach einer halben Stunde die Füße weh. Nimm doch deine braunen Wanderschuhe, die sind wasserdicht.',
                marks: [
                  ['tun dir nach einer halben Stunde die Füße weh', 'clue'],
                  ['deine braunen Wanderschuhe', 'answer'],
                ],
              },
              {
                speaker: 'Omar',
                gender: 'male',
                de: 'Stimmt, für zwei Stunden nehme ich lieber meine Wanderschuhe.',
                marks: [
                  ['nehme ich lieber meine Wanderschuhe.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welche Schuhe zieht Omar für die Wanderung an?',
                options: [
                  { key: 'a', label: 'a', text: 'Leichte Turnschuhe.' },
                  { key: 'b', label: 'b', text: 'Seine Gummistiefel.' },
                  { key: 'c', label: 'c', text: 'Seine Wanderschuhe.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Späte-Entscheidung-Falle (3 Schuhpaare)',
                  en: 'Three-footwear final pick trap',
                  ne: 'तीन थरी जुत्तामध्ये अन्तिम रोजाइको जाल',
                },
                evidence: 'Stimmt, für zwei Stunden nehme ich lieber meine Wanderschuhe.',
                explain: {
                  en: 'White sneakers will get soaked on the muddy paths, and rubber boots hurt on a 2-hour walk. Omar chooses his waterproof hiking boots (c).',
                  ne: 'सेतो स्पोर्ट्स जुत्ता हिलोमा भिज्छ र रबरको बुट २ घण्टा हिँड्दा दुख्छ। त्यसैले ओमारले आफ्नो वाटरप्रुफ हाइकिङ जुत्ता ("Wanderschuhe") रोज्छन् (c)।',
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
          'Sie hören ein Radiointerview mit Stefan Hoffmann vom Tierheim „Grüne Pfote“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Stefan Hoffmann arbeitet seit acht Jahren im Tierheim „Grüne Pfote“.',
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
                de: 'Willkommen bei „Radio Natur“! Heute spreche ich mit Stefan Hoffmann, der seit acht Jahren im Tierheim „Grüne Pfote“ arbeitet. Herr Hoffmann, viele Hörerinnen und Hörer denken bei einem Tierheim sofort an Hunde und Katzen. Leben bei Ihnen wirklich nur diese beiden Tierarten?',
                marks: [
                  ['seit acht Jahren im Tierheim', 'clue'],
                  ['wirklich nur diese beiden Tierarten?', 'trap'],
                ],
              },
              {
                speaker: 'Stefan Hoffmann',
                gender: 'male',
                de: 'Hallo zusammen! Nein, bei uns ist es viel bunter als viele glauben. Hunde und Katzen sind zwar die meisten, aber wir pflegen auch über vierzig Kaninchen, Meerschweinchen und manchmal verletzte Igel oder junge Vögel aus der Stadt.',
                marks: [
                  ['Hunde und Katzen sind zwar die meisten', 'trap'],
                  ['pflegen auch über vierzig Kaninchen, Meerschweinchen und manchmal verletzte Igel', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das ist ja eine ganze Menge Arbeit! Wenn ich mich in einen Hund bei Ihnen verliebe, kann ich ihn dann gleich beim ersten Besuch mit nach Hause nehmen?',
                marks: [
                  ['gleich beim ersten Besuch mit nach Hause nehmen?', 'trap'],
                ],
              },
              {
                speaker: 'Stefan Hoffmann',
                gender: 'male',
                de: 'Nein, so schnell geht das bei uns bewusst nicht, denn Mensch und Tier müssen wirklich gut zusammenpassen. Deshalb müssen interessierte Familien mindestens dreimal zu uns kommen und mit dem Hund spazieren gehen, bevor er umziehen darf.',
                marks: [
                  ['so schnell geht das bei uns bewusst nicht', 'clue'],
                  ['mindestens dreimal zu uns kommen und mit dem Hund spazieren gehen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das klingt sehr verantwortungsvoll! Suchen Sie eigentlich auch freiwillige Helferinnen und Helfer, oder dürfen nur Erwachsene bei Ihnen mitarbeiten?',
                marks: [
                  ['dürfen nur Erwachsene bei Ihnen mitarbeiten?', 'trap'],
                ],
              },
              {
                speaker: 'Stefan Hoffmann',
                gender: 'male',
                de: 'Wir freuen uns über jede helfende Hand! Für das Spazierengehen mit großen Hunden muss man zwar achtzehn Jahre alt sein, aber schon Jugendliche ab vierzehn Jahren dürfen am Wochenende mit Erlaubnis der Eltern bei den Kaninchen helfen oder Näpfe reinigen.',
                marks: [
                  ['mit großen Hunden muss man zwar achtzehn Jahre alt sein', 'trap'],
                  ['schon Jugendliche ab vierzehn Jahren dürfen am Wochenende mit Erlaubnis der Eltern bei den Kaninchen helfen oder Näpfe reinigen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Viele Leute fragen sich außerdem, warum eine Adoption im Tierheim Geld kostet. Verdienen Sie damit etwas?',
                marks: [
                  ['warum eine Adoption im Tierheim Geld kostet', 'clue'],
                ],
              },
              {
                speaker: 'Stefan Hoffmann',
                gender: 'male',
                de: 'Auf keinen Fall, wir sind ein gemeinnütziger Verein! Aber jedes Tier wird bei uns untersucht und geimpft. Diese kleine Schutzgebühr deckt einen Teil unserer Kosten für Impfungen, Futter und den Tierarzt.',
                marks: [
                  ['Diese kleine Schutzgebühr deckt einen Teil unserer Kosten für Impfungen, Futter und den Tierarzt.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Am kommenden Sonntag feiern Sie ja Ihren großen Tag der offenen Tür. Kostet der Besuch fünf Euro Eintritt, oder wie läuft das ab?',
                marks: [
                  ['Kostet der Besuch fünf Euro Eintritt', 'trap'],
                ],
              },
              {
                speaker: 'Stefan Hoffmann',
                gender: 'male',
                de: 'Nein, das wäre schade! Der Eintritt ist komplett kostenlos – nur für Kaffee und selbst gebackenen Kuchen bitten wir um eine kleine Spende. Kommen Sie einfach zwischen elf und siebzehn Uhr vorbei!',
                marks: [
                  ['Der Eintritt ist komplett kostenlos', 'answer'],
                  ['nur für Kaffee und selbst gebackenen Kuchen bitten wir um eine kleine Spende.', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Im Tierheim leben zurzeit nur Hunde und Katzen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einschränkungs-Falle („nur“ vs. „zwar …, aber auch“)',
                  en: '"Only" trap vs. "also other animals"',
                  ne: '"मात्र" शब्द बनाम अरू जनावर पनि हुने जाल',
                },
                evidence: 'Hunde und Katzen sind zwar die meisten, aber wir pflegen auch über vierzig Kaninchen, Meerschweinchen und manchmal verletzte Igel oder junge Vögel aus der Stadt.',
                explain: {
                  en: 'Dogs and cats make up the majority, but the shelter also cares for over 40 rabbits, guinea pigs, injured hedgehogs, and young birds. So "only" is false (Falsch).',
                  ne: 'कुकुर र बिरालो धेरै भए पनि त्यहाँ ४० भन्दा बढी खरायो, गिनीपिग, घाइते हेजहग (Igel) र चराहरू पनि राखिन्छ। त्यसैले "मात्र" भन्नु गलत (Falsch) हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Wer einen Hund adoptieren möchte, muss ihn zuerst mehrmals besuchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Mengen-Paraphrase („mindestens dreimal“ = „mehrmals“)',
                  en: 'Quantity paraphrase ("at least 3 times" = "several times")',
                  ne: 'समानार्थी जाँच ("कम्तीमा ३ पटक" = "धेरै पटक")',
                },
                evidence: 'Deshalb müssen interessierte Familien mindestens dreimal zu uns kommen und mit dem Hund spazieren gehen, bevor er umziehen darf.',
                explain: {
                  en: 'Families must come at least three times ("mindestens dreimal") and walk the dog before adopting, which matches "mehrmals besuchen" (Richtig).',
                  ne: 'कुकुर लैजानुअघि परिवारले कम्तीमा तीन पटक आएर घुमाउनुपर्छ ("mindestens dreimal"), जुन "mehrmals besuchen" सँग मिल्छ (Richtig)।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Schülerinnen und Schüler dürfen am Wochenende nicht im Tierheim helfen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Teilregel-Falle (18 für große Hunde vs. 14 für Kaninchen)',
                  en: 'Partial age-rule trap (18 for big dogs vs. 14 for rabbits)',
                  ne: 'आंशिक उमेर नियमको जाल (१८ बनाम १४ वर्ष)',
                },
                evidence: 'schon Jugendliche ab vierzehn Jahren dürfen am Wochenende mit Erlaubnis der Eltern bei den Kaninchen helfen oder Näpfe reinigen.',
                explain: {
                  en: 'Age 18 only applies to walking big dogs. Teenagers from 14 onward can help on weekends with rabbits or cleaning bowls, so saying students cannot help is false (Falsch).',
                  ne: '१८ वर्षको नियम ठूला कुकुर घुमाउन मात्र हो। १४ वर्षदेखिका किशोरकिशोरीले आमाबाबुको अनुमतिमा शनिबार–आइतबार खरायोको हेरचाह र भाँडा सफा गर्न मिल्छ, त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Die Schutzgebühr bei einer Adoption hilft dem Tierheim bei den Kosten für den Tierarzt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte Sach-Übereinstimmung',
                  en: 'Direct fact match (fee covers vet costs)',
                  ne: 'स्पष्ट तथ्य मिलान (शुल्कले डाक्टर खर्च बेहोर्छ)',
                },
                evidence: 'Diese kleine Schutzgebühr deckt einen Teil unserer Kosten für Impfungen, Futter und den Tierarzt.',
                explain: {
                  en: 'Stefan confirms the small adoption fee ("Schutzgebühr") helps cover expenses for vaccinations, food, and the veterinarian (Richtig).',
                  ne: 'स्टिफनले त्यो सानो शुल्कले खोप, खाना र पशु डाक्टरको खर्चको केही भाग बेहोर्छ भनी स्पष्ट भन्छन् (Richtig)।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Am Tag der offenen Tür nächsten Sonntag kostet der Eintritt fünf Euro.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Moderatoren-Vermutung widerlegt („Nein … kostenlos“)',
                  en: 'Host’s wrong guess rejected ("completely free")',
                  ne: 'प्रस्तोताको गलत अनुमान खण्डन हुने जाल',
                },
                evidence: 'Der Eintritt ist komplett kostenlos – nur für Kaffee und selbst gebackenen Kuchen bitten wir um eine kleine Spende.',
                explain: {
                  en: 'The host guesses 5 euros, but Stefan directly says entry is completely free ("komplett kostenlos"); only coffee and cake ask for a small donation (Falsch).',
                  ne: 'प्रस्तोताले ५ युरो अनुमान गर्छिन्, तर स्टिफनले प्रवेश पूरै नि:शुल्क ("komplett kostenlos") भएको बताउँछन्। कफी र केकमा मात्र सानो सहयोग मागिन्छ (Falsch)।',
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
          prompt: 'Wo liegt Lakshmis Balkon?',
          options: [
            { key: 'a', label: 'a', text: 'Im Erdgeschoss.' },
            { key: 'b', label: 'b', text: 'Im ersten Stock.' },
            { key: 'c', label: 'c', text: 'Im dritten Stock.' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein kleiner Dschungel im dritten Stock – Gärtnern auf dem Balkon',
            subhead: 'Naturblog „Stadtgrün“ · von Lakshmi Shrestha · 18. Mai',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 20 Jahre alt, komme aus Kathmandu und wohne seit einem Jahr in einer kleinen WG im dritten Stock in Freiburg. Früher dachte ich immer, man braucht einen großen Garten auf dem Land, um eigenes Gemüse oder Kräuter anzubauen. Im April wollte meine Mitbewohnerin Clara drei alte Holzkisten wegwerfen, aber sie hat sie mir einfach geschenkt. Jetzt stehen sie voller Erde auf meinem vier Quadratmeter kleinen Balkon!',
                marks: [
                  ['im dritten Stock', 'clue'],
                  ['Im April wollte meine Mitbewohnerin Clara drei alte Holzkisten wegwerfen, aber sie hat sie mir einfach geschenkt.', 'answer'],
                ],
              },
              {
                de: 'Am Anfang habe ich gleich einen typischen Fehler gemacht: Ich habe im Gartencenter teure Tomatenpflanzen gekauft, ohne auf das Licht zu achten. Weil mein Balkon leider nur vormittags Sonne bekommt, sind die großen Tomaten nur sehr langsam gewachsen. Ein netter Nachbar aus dem zweiten Stock gab mir dann einen guten Rat: Minze, Basilikum und grüner Salat wachsen auch bei weniger Sonne wunderbar!',
                marks: [
                  ['Weil mein Balkon leider nur vormittags Sonne bekommt, sind die großen Tomaten nur sehr langsam gewachsen.', 'answer'],
                  ['Minze, Basilikum und grüner Salat', 'clue'],
                ],
              },
              {
                de: 'Letztes langes Wochenende bin ich für vier Tage zu meinem Cousin nach München gefahren und hatte zuerst Angst, dass meine Blumen ohne Wasser vertrocknen. Ich wollte unseren Nachbarn nicht jeden Abend bitten, unsere Schlüssel zu nehmen. In einem Garten-Video habe ich zum Glück einen praktischen Trick entdeckt: Ich habe volle Wasserflaschen umgedreht in die Erde gesteckt. Als ich am Montagabend zurückkam, sahen alle Pflanzen frisch und grün aus!',
                marks: [
                  ['wollte unseren Nachbarn nicht jeden Abend bitten', 'trap'],
                  ['Ich habe volle Wasserflaschen umgedreht in die Erde gesteckt.', 'answer'],
                ],
              },
              {
                de: 'Über eine Sache habe ich mich besonders gefreut: Seit ich zwei Töpfe mit duftendem Lavendel gepflanzt habe, besuchen uns fast jeden Morgen kleine Bienen und Hummeln. Am Anfang hatte meine Mitbewohnerin etwas Angst vor Stichen, deshalb haben wir die Lavendeltöpfe ganz ans Ende des Geländers gestellt, weit weg von unseren beiden Stühlen. Jetzt sitzen wir dort entspannt mit einer Tasse Tee und schauen den Insekten gern zu.',
                marks: [
                  ['kleine Bienen und Hummeln', 'clue'],
                  ['Am Anfang hatte meine Mitbewohnerin etwas Angst vor Stichen, deshalb haben wir die Lavendeltöpfe ganz ans Ende des Geländers gestellt, weit weg von unseren beiden Stühlen.', 'answer'],
                ],
              },
              {
                de: 'Nächsten Monat gehe ich zum ersten Mal zu einem Samentausch-Treffen im Garten der Stadtbibliothek. Dort bezahlt niemand Geld: Man bringt einfach übrige Samen oder kleine Stecklinge von zu Hause mit und tauscht sie kostenlos mit anderen Hobbygärtnern. Ich möchte ein paar Zweige von meiner Minze mitbringen und hoffe auf rote Radieschensamen für den Sommer!',
                marks: [
                  ['Samentausch-Treffen', 'clue'],
                  ['Dort bezahlt niemand Geld: Man bringt einfach übrige Samen oder kleine Stecklinge von zu Hause mit und tauscht sie kostenlos mit anderen Hobbygärtnern.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Woher hat Lakshmi die Holzkisten für ihren Balkongarten bekommen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hat sie günstig im Gartencenter gekauft.' },
              { key: 'b', label: 'b', text: 'Ihre Mitbewohnerin hat sie ihr geschenkt.' },
              { key: 'c', label: 'c', text: 'Ein Nachbar aus dem zweiten Stock hat sie gebracht.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Personen- & Orts-Verwechslungs-Falle',
              en: 'Person & store mix-up trap',
              ne: 'व्यक्ति र पसल झुक्किने जाल',
            },
            evidence: 'Im April wollte meine Mitbewohnerin Clara drei alte Holzkisten wegwerfen, aber sie hat sie mir einfach geschenkt.',
            explain: {
              en: 'Lakshmi only bought tomatoes at the garden center and got plant advice from her neighbor. Her flatmate Clara gave her the three wooden boxes (b).',
              ne: 'गार्डेन सेन्टरबाट त उनले गोलभेँडा किनेकी थिइन् र छिमेकीले सल्लाह मात्र दिए। काठका बाकस रुममेट क्लाराले उपहार दिएकी हुन् (b)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Warum sind Lakshmis Tomatenpflanzen am Anfang nur langsam gewachsen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil ihr Balkon nur am Vormittag Sonne hat.' },
              { key: 'b', label: 'b', text: 'Weil sie vergessen hat, die Pflanzen zu gießen.' },
              { key: 'c', label: 'c', text: 'Weil die Holzkisten viel zu klein waren.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Direkte Ursachen-Prüfung („Weil …“)',
              en: 'Direct cause-clause check',
              ne: 'स्पष्ट कारण चिन्ने जाँच',
            },
            evidence: 'Weil mein Balkon leider nur vormittags Sonne bekommt, sind die großen Tomaten nur sehr langsam gewachsen.',
            explain: {
              en: 'The second paragraph clearly states the cause: her balcony only gets sun in the morning ("nur vormittags Sonne"), so the tomatoes grew slowly (a).',
              ne: 'दोस्रो अनुच्छेदमा स्पष्ट कारण छ: बाल्कोनीमा बिहान मात्र घाम लाग्ने भएकाले गोलभेँडा ढिलो हुर्कियो (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Wie hat Lakshmi ihre Pflanzen während ihrer Reise nach München mit Wasser versorgt?',
            options: [
              { key: 'a', label: 'a', text: 'Ihr Nachbar hat die Blumen jeden Abend gegossen.' },
              { key: 'b', label: 'b', text: 'Ihre Mitbewohnerin ist extra zu Hause geblieben.' },
              { key: 'c', label: 'c', text: 'Sie hat volle Wasserflaschen in die Blumenerde gesteckt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinungs-Falle („wollte Nachbarn nicht bitten“)',
              en: 'Negated option trap (did not ask neighbor)',
              ne: 'अस्वीकृत विकल्पको जाल (छिमेकीलाई नभनेको)',
            },
            evidence: 'Ich habe volle Wasserflaschen umgedreht in die Erde gesteckt.',
            explain: {
              en: 'She specifically did NOT want to bother her neighbor every night. Instead she turned full water bottles upside down into the soil (c).',
              ne: 'उनले छिमेकीलाई हरेक साँझ दुःख दिन चाहिनन्। त्यसको सट्टा पानी भरिएका बोतल उल्टो पारेर माटोमा गाडिन् (c)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Warum stehen die Lavendeltöpfe jetzt ganz am Ende des Balkons?',
            options: [
              { key: 'a', label: 'a', text: 'Damit die Bienen nicht direkt neben den Stühlen fliegen.' },
              { key: 'b', label: 'b', text: 'Weil der Lavendel dort weniger Wind bekommt.' },
              { key: 'c', label: 'c', text: 'Weil dort mehr Platz für die Teetassen ist.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Grund-Paraphrase (Angst vor Stichen → weg von den Stühlen)',
              en: 'Reason paraphrase (fear of stings → away from chairs)',
              ne: 'कारणको समानार्थी रूप (माहुरीको टोकाइको डर)',
            },
            evidence: 'Am Anfang hatte meine Mitbewohnerin etwas Angst vor Stichen, deshalb haben wir die Lavendeltöpfe ganz ans Ende des Geländers gestellt, weit weg von unseren beiden Stühlen.',
            explain: {
              en: 'Clara was nervous about bee stings at first, so they moved the lavender to the far end of the railing, well away from their two chairs (a).',
              ne: 'सुरुमा क्लारालाई माहुरीले टोक्ने डर लागेको थियो, त्यसैले कुर्सीबाट टाढा रेलिङको कुनामा ल्याभेन्डर सारे (a)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Wie funktioniert das Samentausch-Treffen nächsten Monat?',
            options: [
              { key: 'a', label: 'a', text: 'Man zahlt fünf Euro Eintritt und bekommt neue Blumen.' },
              { key: 'b', label: 'b', text: 'Man lernt in einem Kurs, wie man Holzkisten baut.' },
              { key: 'c', label: 'c', text: 'Man bringt eigene Samen oder kleine Pflanzen mit und tauscht sie kostenlos.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kostenlos- & Ablauf-Prüfung',
              en: 'Free-swap rule check',
              ne: 'नि:शुल्क साटासाट नियम जाँच',
            },
            evidence: 'Dort bezahlt niemand Geld: Man bringt einfach übrige Samen oder kleine Stecklinge von zu Hause mit und tauscht sie kostenlos mit anderen Hobbygärtnern.',
            explain: {
              en: 'Nobody pays money at the event ("Dort bezahlt niemand Geld"); gardeners simply bring extra seeds or small cuttings to swap for free (c).',
              ne: 'त्यहाँ कसैले पैसा तिर्दैन ("Dort bezahlt niemand Geld"), घरको बाँकी बीउ वा साना बिरुवा ल्याएर अरूसँग नि:शुल्क साटासाट गरिन्छ (c)।',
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
          'Lesen Sie die Informationstafel im Stadtpark „Seepark“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'An welchem Tag ist das Naturzentrum im Seepark geschlossen?',
          options: [
            { key: 'a', label: 'a', text: 'Am Sonntag.' },
            { key: 'b', label: 'b', text: 'Am Montag.' },
            { key: 'c', label: 'c', text: 'Am Dienstag.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Stadtpark „Seepark“ & Naturzentrum · Parkordnung & Wegweiser',
            subhead: 'Park täglich geöffnet (Eintritt frei) · Naturzentrum & Café: Di–So 9:00–18:00 Uhr · Montag Ruhetag',
            paragraphs: [
              {
                de: 'Haupteingang Nord & Naturzentrum: Infotheke, kostenlose Parkpläne, kleine Ausstellung über heimische Vögel und Fische (Eintritt frei), Toiletten mit Wickeltisch. Direkt nebenan: Verleih von Ferngläsern (Ausweis als Pfand nötig, Rückgabe bis 17:30 Uhr).',
                marks: [
                  ['Verleih von Ferngläsern (Ausweis als Pfand nötig, Rückgabe bis 17:30 Uhr).', 'answer'],
                ],
              },
              {
                de: 'Badesee & Bootssteg (Südseite): Schwimmen ist nur im markierten Badebereich am Sandstrand erlaubt. Das Füttern von Enten und Schwänen am gesamten See ist streng verboten – Brot macht die Tiere krank! Tretboote können von April bis Oktober ab 10:00 Uhr gemietet werden (nur Barzahlung).',
                marks: [
                  ['Das Füttern von Enten und Schwänen am gesamten See ist streng verboten – Brot macht die Tiere krank!', 'answer'],
                  ['Tretboote können von April bis Oktober ab 10:00 Uhr gemietet werden (nur Barzahlung).', 'answer'],
                ],
              },
              {
                de: 'Grillwiesen & Picknick: Picknicken auf Decken ist auf allen großen Rasenflächen erlaubt. Offenes Grillen ist jedoch ausschließlich auf der ausgeschilderten Grillwiese im Westen gestattet (bis 21:00 Uhr). Bitte bringen Sie Ihren eigenen Grill mit hohen Beinen mit; Einweggrills direkt auf dem Gras sind verboten.',
                marks: [
                  ['Picknicken auf Decken ist auf allen großen Rasenflächen erlaubt.', 'trap'],
                  ['Offenes Grillen ist jedoch ausschließlich auf der ausgeschilderten Grillwiese im Westen gestattet (bis 21:00 Uhr).', 'answer'],
                  ['Einweggrills direkt auf dem Gras sind verboten.', 'clue'],
                ],
              },
              {
                de: 'Wege, Fahrräder & Hunde: Radfahrer nutzen bitte nur die breiten, mit blauen Schildern markierten Hauptwege und fahren langsam (Schrittgeschwindigkeit). Auf den schmalen Waldpfaden müssen Fahrräder geschoben werden. Hunde sind im gesamten Park willkommen, müssen aber überall an der kurzen Leine bleiben – nur auf der eingezäunten Hundewiese am Osttor dürfen sie frei laufen.',
                marks: [
                  ['müssen aber überall an der kurzen Leine bleiben', 'trap'],
                  ['nur auf der eingezäunten Hundewiese am Osttor dürfen sie frei laufen.', 'answer'],
                ],
              },
              {
                de: 'Kinderspielplatz & Kleintiergehege (Ostseite): Großer Wasserspielplatz für Kinder bis 12 Jahre. Daneben liegt das kleine Gehege mit Zwergziegen und Schafen (geöffnet 9:30–17:00 Uhr). Füttern ist dort erlaubt, aber ausschließlich mit dem speziellen Tierfutter aus dem Automaten am Zaun (1 Euro).',
                marks: [
                  ['Füttern ist dort erlaubt, aber ausschließlich mit dem speziellen Tierfutter aus dem Automaten am Zaun (1 Euro).', 'answer'],
                ],
              },
              {
                de: 'Notfälle, Müll & Ruhezeiten: Bitte werfen Sie Glas, Papier und Restmüll getrennt in die farbigen Tonnen an den Ausgängen. Laute Musikboxen sind im ganzen Park verboten, damit Tiere und Besucher Ruhe finden. Bei verletzten Wildtieren melden Sie sich bitte im Naturzentrum oder rufen Sie die Parkaufsicht unter 0761 / 88 42 10 an.',
                marks: [
                  ['Laute Musikboxen sind im ganzen Park verboten', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten im Park Vögel beobachten und ein Fernglas ausleihen. Was müssen Sie wissen?',
            options: [
              { key: 'a', label: 'a', text: 'Der Verleih kostet fünf Euro pro Stunde.' },
              { key: 'b', label: 'b', text: 'Man kann das Fernglas bis 20 Uhr behalten.' },
              { key: 'c', label: 'c', text: 'Man braucht seinen Ausweis als Pfand und muss es bis 17:30 Uhr zurückgeben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Klammer-Info-Check (Pfand & Rückgabezeit)',
              en: 'Bracket details check (deposit & return time)',
              ne: 'कोष्ठकभित्रको सर्त र फिर्ता समय जाँच',
            },
            evidence: 'Verleih von Ferngläsern (Ausweis als Pfand nötig, Rückgabe bis 17:30 Uhr).',
            explain: {
              en: 'The info panel next to the North Entrance states in brackets that you leave an ID card as deposit ("Ausweis als Pfand") and return the binoculars by 17:30 (c).',
              ne: 'उत्तरी प्रवेशद्वारको सूचनामा दूरबिन लिन परिचयपत्र धरौटी ("Ausweis als Pfand") राख्नुपर्छ र १७:३० भित्र फर्काउनुपर्छ भनिएको छ (c)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten mit Freunden am See Enten füttern und danach ein Tretboot mieten. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Enten füttern ist verboten, und das Tretboot muss man bar bezahlen.' },
              { key: 'b', label: 'b', text: 'Man darf Enten nur am Sandstrand füttern und das Boot mit Karte zahlen.' },
              { key: 'c', label: 'c', text: 'Der Bootsverleih ist das ganze Jahr über geöffnet.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Doppel-Falle (Fütterungsverbot + „nur Barzahlung“)',
              en: 'Double detail trap (feeding ban + cash only)',
              ne: 'दोहोरो नियम जाल (खुवाउन मनाही + नगद मात्र)',
            },
            evidence: 'Das Füttern von Enten und Schwänen am gesamten See ist streng verboten – Brot macht die Tiere krank! Tretboote können von April bis Oktober ab 10:00 Uhr gemietet werden (nur Barzahlung).',
            explain: {
              en: 'Feeding ducks is strictly banned around the whole lake, pedal boats only run April to October (not all year), and you must pay cash only ("nur Barzahlung") (a).',
              ne: 'तालभरि हाँसलाई खुवाउन कडा मनाही छ, डुङ्गा अप्रिलदेखि अक्टोबरसम्म मात्र खुल्छ र नगद मात्र चल्छ ("nur Barzahlung")। त्यसैले (a) सही छ।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie planen am Samstag ein Grillfest im Seepark. Was ist erlaubt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie dürfen auf jeder Rasenfläche im Park grillen.' },
              { key: 'b', label: 'b', text: 'Sie dürfen bis 21 Uhr auf der Grillwiese im Westen mit einem hohen Grill grillen.' },
              { key: 'c', label: 'c', text: 'Sie können direkt im Naturzentrum einen Einweggrill kaufen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Picknick-vs.-Grillen-Falle („ausschließlich“)',
              en: 'Picnic vs. grilling rule trap ("exclusively")',
              ne: 'पिकनिक र ग्रिलको फरक नियम जाल',
            },
            evidence: 'Offenes Grillen ist jedoch ausschließlich auf der ausgeschilderten Grillwiese im Westen gestattet (bis 21:00 Uhr). Bitte bringen Sie Ihren eigenen Grill mit hohen Beinen mit; Einweggrills direkt auf dem Gras sind verboten.',
            explain: {
              en: 'Picnics on blankets are allowed on all lawns, NOT grilling! Grilling is only allowed on the west grill meadow until 21:00 with a raised-leg grill (disposable grills on grass are banned) (b).',
              ne: 'चौरमा कम्बल ओछ्याएर पिकनिक गर्न मात्र सबैतिर पाइन्छ। ग्रिल त बेलुका २१ बजेसम्म पश्चिमको ग्रिल चौरमा अग्लो खुट्टा भएको ग्रिलले मात्र गर्न पाइन्छ (b)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Ihr Hund möchte ohne Leine spielen und rennen. Wo darf er das im Seepark?',
            options: [
              { key: 'a', label: 'a', text: 'Auf allen schmalen Waldpfaden.' },
              { key: 'b', label: 'b', text: 'Auf der großen Picknickwiese am See.' },
              { key: 'c', label: 'c', text: 'Auf der eingezäunten Hundewiese am Osttor.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausnahme-Regel („überall an der Leine – nur auf …“)',
              en: 'General rule vs. one allowed zone trap',
              ne: 'सामान्य नियम र एउटा मात्र छुट क्षेत्रको जाल',
            },
            evidence: 'nur auf der eingezäunten Hundewiese am Osttor dürfen sie frei laufen.',
            explain: {
              en: 'Dogs must stay on a short leash everywhere in the park EXCEPT inside the fenced dog meadow at the East Gate ("eingezäunten Hundewiese am Osttor") (c).',
              ne: 'पार्कको अरू सबै ठाउँमा कुकुर डोरीमा राख्नुपर्छ, पूर्वी गेटको बार लगाएको कुकुर चौर ("Hundewiese am Osttor") मा मात्र खुला छोड्न पाइन्छ (c)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Ihre kleine Schwester möchte im Kleintiergehege eine Ziege füttern. Was ist richtig?',
            options: [
              { key: 'a', label: 'a', text: 'Sie darf nur das besondere Futter aus dem Automaten am Zaun geben.' },
              { key: 'b', label: 'b', text: 'Sie darf Karotten und Äpfel von zu Hause mitbringen.' },
              { key: 'c', label: 'c', text: 'Das Füttern von Tieren ist im ganzen Park streng verboten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Teilbereich-Unterschied (See verboten vs. Gehege mit Automat)',
              en: 'Zone contrast (lake banned vs. petting enclosure allowed)',
              ne: 'क्षेत्रअनुसार फरक नियम (तालमा मनाही, खोरमा मेसिनको खाना)',
            },
            evidence: 'Füttern ist dort erlaubt, aber ausschließlich mit dem speziellen Tierfutter aus dem Automaten am Zaun (1 Euro).',
            explain: {
              en: 'While feeding ducks at the lake is forbidden, feeding goats in the small-animal enclosure is allowed — ONLY using the 1-euro food from the dispenser by the fence (a).',
              ne: 'तालमा हाँसलाई खुवाउन मनाही भए पनि खोरका बाख्रालाई बार छेउको मेसिनबाट १ युरोमा किनेको विशेष खाना मात्र खुवाउन पाइन्छ (a)।',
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
          prompt: 'Warum schreibt der Besucherservice an Frau Shrestha?',
          options: [
            { key: 'a', label: 'a', text: 'Wegen einer besonderen Führung im Tierpark.' },
            { key: 'b', label: 'b', text: 'Wegen einer neuen Stelle als Tierpflegerin.' },
            { key: 'c', label: 'c', text: 'Wegen eines verlorenen Rucksacks.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihre Anmeldung: Abendführung „Tiere in der Dämmerung“ im Tierpark „Waldblick“',
            subhead: 'Von: besucherservice@tierpark-waldblick.de · An: Frau Lakshmi Shrestha',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihre freundliche Anmeldung zu unserer abendlichen Sommer-Führung „Tiere in der Dämmerung“ am kommenden Samstag, dem 14. Juni! Da der Tierpark für normale Tagesgäste schon um 18:00 Uhr schließt, treffen wir uns mit unserer kleinen Gruppe von maximal fünfzehn Personen erst um 18:30 Uhr am Südeingang (nicht an der Hauptkasse!).',
                marks: [
                  ['für normale Tagesgäste schon um 18:00 Uhr schließt', 'trap'],
                  ['treffen wir uns mit unserer kleinen Gruppe von maximal fünfzehn Personen erst um 18:30 Uhr am Südeingang (nicht an der Hauptkasse!).', 'answer'],
                ],
              },
              {
                de: 'Unser Tierpfleger Herr Hartmann führt Sie rund zwei Stunden lang zu den Eulen, Füchsen und Wölfen, die am Abend besonders aktiv sind. Anders als bei einem normalen Besuch am Tag ist das Fotografieren mit Blitzlicht während der Abendführung streng verboten, weil das helle Licht die Tiere erschreckt. Bitte denken Sie außerdem an eine warme Jacke und bequeme Schuhe, da wir bei leichtem Regen trotzdem draußen unterwegs sind.',
                marks: [
                  ['Anders als bei einem normalen Besuch am Tag ist das Fotografieren mit Blitzlicht während der Abendführung streng verboten, weil das helle Licht die Tiere erschreckt.', 'answer'],
                  ['da wir bei leichtem Regen trotzdem draußen unterwegs sind.', 'answer'],
                ],
              },
              {
                de: 'Der Teilnahmebeitrag von 14 Euro pro Erwachsenem (9 Euro für Studierende mit gültigem Ausweis) beinhaltet bereits eine kleine Pause mit heißem Apfelsaft und Brezeln an der Waldhütte. Sie müssen das Geld nicht vorab überweisen, sondern zahlen ganz einfach vor Beginn der Führung am Südeingang – gern bar oder mit EC-Karte.',
                marks: [
                  ['14 Euro pro Erwachsenem', 'trap'],
                  ['9 Euro für Studierende mit gültigem Ausweis', 'answer'],
                  ['nicht vorab überweisen', 'trap'],
                  ['zahlen ganz einfach vor Beginn der Führung am Südeingang – gern bar oder mit EC-Karte.', 'answer'],
                ],
              },
              {
                de: 'Falls Sie den Termin kurzfristig doch nicht wahrnehmen können, sagen Sie uns bitte bis spätestens Donnerstag um 16:00 Uhr per E-Mail ab, damit Personen von unserer Warteliste nachrücken können. Nach der Führung informieren wir übrigens alle Interessierten kurz über unsere Tier-Patenschaften, mit denen man ab 5 Euro im Monat das Futter für ein Lieblingstier unterstützen kann. Wir freuen uns auf Ihren Besuch! Mit freundlichen Grüßen, Ihr Team vom Tierpark „Waldblick“',
                marks: [
                  ['sagen Sie uns bitte bis spätestens Donnerstag um 16:00 Uhr per E-Mail ab, damit Personen von unserer Warteliste nachrücken können.', 'answer'],
                  ['Tier-Patenschaften', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wo und wann beginnt die Abendführung am Samstag?',
            options: [
              { key: 'a', label: 'a', text: 'Um 18:00 Uhr an der Hauptkasse.' },
              { key: 'b', label: 'b', text: 'Um 18:30 Uhr am Südeingang.' },
              { key: 'c', label: 'c', text: 'Um 18:30 Uhr an der Hauptkasse.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeit- & Tor-Falle (18:00 Schluss vs. 18:30 Südeingang)',
              en: 'Closing-time & wrong-gate trap',
              ne: 'बन्द हुने समय र गलत गेटको जाल',
            },
            evidence: 'treffen wir uns mit unserer kleinen Gruppe von maximal fünfzehn Personen erst um 18:30 Uhr am Südeingang (nicht an der Hauptkasse!).',
            explain: {
              en: '18:00 is when the park closes to day visitors, and the email explicitly warns NOT to go to the main ticket office ("nicht an der Hauptkasse!"). They meet at 18:30 at the South Entrance (b).',
              ne: '१८ बजे त दिउँसोका आगन्तुकका लागि पार्क बन्द हुने समय हो र मुख्य काउन्टरमा नआउन ("nicht an der Hauptkasse!") भनिएको छ। भेट १८:३० मा दक्षिणी गेटमा हुन्छ (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was ist während der Abendführung nicht erlaubt?',
            options: [
              { key: 'a', label: 'a', text: 'Fotos mit Blitzlicht zu machen.' },
              { key: 'b', label: 'b', text: 'Eine eigene Jacke mitzubringen.' },
              { key: 'c', label: 'c', text: 'Die Eulen und Füchse anzuschauen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Tag-vs.-Abend-Regel („streng verboten“)',
              en: 'Day vs. evening flash-photo ban',
              ne: 'साँझको विशेष निषेध (फ्ल्यास फोटो मनाही)',
            },
            evidence: 'Anders als bei einem normalen Besuch am Tag ist das Fotografieren mit Blitzlicht während der Abendführung streng verboten, weil das helle Licht die Tiere erschreckt.',
            explain: {
              en: 'Flash photography is strictly forbidden ("streng verboten") during the evening tour so the bright light does not startle the animals (a).',
              ne: 'उज्यालोले जनावर तर्सिने भएकाले साँझको भ्रमणमा फ्ल्यास बालेर फोटो खिच्न कडा मनाही छ (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Wie viel zahlt Lakshmi als Studentin für die Führung, und wann bezahlt sie?',
            options: [
              { key: 'a', label: 'a', text: 'Sie überweist vorher 14 Euro auf das Konto des Tierparks.' },
              { key: 'b', label: 'b', text: 'Die Führung ist für Studierende kostenlos.' },
              { key: 'c', label: 'c', text: 'Sie zahlt 9 Euro direkt vor Beginn der Führung am Südeingang.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Preis- & Zahlungsart-Falle (14 € vs. 9 € + nicht überweisen)',
              en: 'Student discount & pay-on-site trap',
              ne: 'विद्यार्थी छुट र त्यहीँ पैसा तिर्ने जाल',
            },
            evidence: 'Der Teilnahmebeitrag von 14 Euro pro Erwachsenem (9 Euro für Studierende mit gültigem Ausweis) beinhaltet bereits eine kleine Pause mit heißem Apfelsaft und Brezeln an der Waldhütte. Sie müssen das Geld nicht vorab überweisen, sondern zahlen ganz einfach vor Beginn der Führung am Südeingang – gern bar oder mit EC-Karte.',
            explain: {
              en: 'Students with valid ID pay 9 euros (not 14, and not free), and you do NOT wire money in advance — you pay directly at the South Entrance before the tour starts (c).',
              ne: 'विद्यार्थी परिचयपत्र देखाउँदा ९ युरो पर्छ (१४ होइन, नि:शुल्क पनि होइन), अनि पहिले बैंक ट्रान्सफर नगरी दक्षिणी गेटमा सुरु हुनुअगाडि नै तिर्न मिल्छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was passiert, wenn es am Samstagabend leicht regnet?',
            options: [
              { key: 'a', label: 'a', text: 'Die Führung wird automatisch auf Sonntag verschoben.' },
              { key: 'b', label: 'b', text: 'Die Führung findet trotzdem draußen statt.' },
              { key: 'c', label: 'c', text: 'Die Gruppe bleibt die ganze Zeit in der Waldhütte.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Signalwort-Prüfung („trotzdem draußen“)',
              en: 'Weather concession clue ("trotzdem")',
              ne: '"तैपनि बाहिरै" ("trotzdem") संकेत शब्द जाँच',
            },
            evidence: 'da wir bei leichtem Regen trotzdem draußen unterwegs sind.',
            explain: {
              en: 'The forest hut is only for a short apple-juice break. Even in light rain, the tour still goes ahead outdoors ("bei leichtem Regen trotzdem draußen") (b).',
              ne: 'हल्का पानी परे पनि भ्रमण बाहिरै चल्छ ("bei leichtem Regen trotzdem draußen"), त्यसैले न्यानो ज्याकेट ल्याउन भनिएको छ (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Bis wann muss man absagen, wenn man nicht kommen kann?',
            options: [
              { key: 'a', label: 'a', text: 'Bis Donnerstag um 16:00 Uhr per E-Mail.' },
              { key: 'b', label: 'b', text: 'Bis Samstagmittag direkt am Telefon.' },
              { key: 'c', label: 'c', text: 'Man muss überhaupt nicht absagen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Frist- & Kanal-Prüfung (Donnerstag 16 Uhr + E-Mail)',
              en: 'Deadline & contact-method check',
              ne: 'अन्तिम मिति र इमेल माध्यम जाँच',
            },
            evidence: 'sagen Sie uns bitte bis spätestens Donnerstag um 16:00 Uhr per E-Mail ab, damit Personen von unserer Warteliste nachrücken können.',
            explain: {
              en: 'If you cannot attend, you must cancel by Thursday at 16:00 at the latest via email so people on the waiting list can take the spot (a).',
              ne: 'आउन नसक्ने भए बिहीबार दिउँसो १६ बजेभित्र इमेलबाटै रद्द गर्नुपर्छ ताकि प्रतीक्षा सूचीका अरूले मौका पाऊन् (a)।',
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
          prompt: 'Frau Wagner hat seit einer Woche einen sechs Monate alten Hund und sucht ein Training am Samstagmorgen.',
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
                title: 'Hundeschule „Freundliche Pfote“',
                de: 'Gruppentraining für Welpen und junge Hunde (4 Monate bis 2 Jahre) jeden Samstagmorgen von 9:30 bis 11:00 Uhr auf der Wiese am Nordpark. Erste Probestunde kostenlos, danach 15 Euro pro Termin. Anmeldung online!',
                marks: [
                  ['Welpen und junge Hunde (4 Monate bis 2 Jahre) jeden Samstagmorgen', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Balkongarten-Workshop im Botanischen Garten',
                de: 'Kein eigener Garten? Kein Problem! Lernen Sie, wie Sie auch auf einem kleinen Stadtbalkon frische Kräuter, Radieschen und bienenfreundliche Blumen ziehen. Jeden Mittwochabend von 18:00 bis 20:00 Uhr. Kosten: 12 Euro inklusive Bio-Erde und drei Kräutertöpfen zum Mitnehmen. Keine Vorkenntnisse nötig!',
                marks: [
                  ['auf einem kleinen Stadtbalkon frische Kräuter', 'answer'],
                  ['Jeden Mittwochabend von 18:00 bis 20:00 Uhr. Kosten: 12 Euro inklusive Bio-Erde und drei Kräutertöpfen zum Mitnehmen.', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Tierbetreuung „Katzen-Service zu Hause“',
                de: 'Sie fahren in den Urlaub oder auf Geschäftsreise? Erfahrene Tierfreunde besuchen Ihre Katze ein- oder zweimal täglich in Ihrer Wohnung, füttern sie, reinigen die Toilette und gießen sogar Ihre Balkonblumen! Preis: 14 Euro pro Tag. (Achtung: nur Katzen und Kleintiere – keine Hunde!)',
                marks: [
                  ['Erfahrene Tierfreunde besuchen Ihre Katze ein- oder zweimal täglich in Ihrer Wohnung, füttern sie, reinigen die Toilette und gießen sogar Ihre Balkonblumen!', 'answer'],
                  ['Achtung: nur Katzen und Kleintiere – keine Hunde!', 'trap'],
                ],
              },
              {
                key: 'd',
                title: 'Geführte Familien-Waldwanderung „Spuren der Natur“',
                de: 'Entdecken Sie mit Förster Uwe Keller Rehspuren, wilde Kräuter und Spechte im Stadtwald! Jeden Sonntag von 10:00 bis 13:00 Uhr, einfache flache Wege, auch mit Kinderwagen gut machbar. Erwachsene 8 Euro, Kinder bis 14 Jahre frei!',
                marks: [
                  ['mit Förster Uwe Keller', 'clue'],
                  ['Jeden Sonntag von 10:00 bis 13:00 Uhr, einfache flache Wege, auch mit Kinderwagen gut machbar.', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Naturfotografie im Gebirge – Wochenendkurs',
                de: 'Zweitägiger Intensivkurs in den hohen Bergen (Sa & So, jeweils 16 km steile Bergtour) für fortgeschrittene Fotografen mit eigener Spiegelreflexkamera und Stativ. Preis: 165 Euro ohne Übernachtung.',
                marks: [
                  ['16 km steile Bergtour', 'trap'],
                  ['für fortgeschrittene Fotografen', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Pflanzen-Tauschbörse & Garten-Flohmarkt „Sonnenwiese“',
                de: 'Jeden zweiten Sonntag im Monat (11:00–16:00 Uhr) im Gemeinschaftsgarten Sonnenwiese: Hier tauschen Sie kostenlos Zimmerpflanzen, Samen und Blumentöpfe oder kaufen günstige gebrauchte Gartenstühle und Gießkannen! Eintritt frei, Kaffee und Kuchen vor Ort.',
                marks: [
                  ['Jeden zweiten Sonntag im Monat', 'clue'],
                  ['tauschen Sie kostenlos Zimmerpflanzen, Samen und Blumentöpfe oder kaufen günstige gebrauchte Gartenstühle und Gießkannen!', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Lakshmi wohnt in einer kleinen Stadtwohnung mit Balkon und möchte an einem Abend unter der Woche günstig lernen, wie man eigene Kräuter pflanzt.',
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
              de: 'Vier-Filter-Treffer (Balkon, Kräuter, Abend, günstig)',
              en: '4-filter match (balcony, herbs, weekday evening, cheap)',
              ne: 'चारवटै सर्त मिलान (बाल्कोनी, हर्ब्स, साँझ, सस्तो)',
            },
            evidence: 'Jeden Mittwochabend von 18:00 bis 20:00 Uhr. Kosten: 12 Euro inklusive Bio-Erde und drei Kräutertöpfen zum Mitnehmen.',
            explain: {
              en: 'Ad (b) matches every detail: small city balcony herbs, weekday evening (Wednesday 18:00–20:00), and affordable at 12 euros including soil and three pots.',
              ne: 'विज्ञापन (b) सबै कुरामा मिल्छ: सानो बाल्कोनीमा हर्ब्स रोप्ने, बुधबार साँझ (१८–२० बजे), र माटो तथा तीन गमलासहित जम्मा १२ युरो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Martin fliegt für zehn Tage nach Spanien und sucht jemanden, der in dieser Zeit zweimal täglich mit seinem großen Schäferhund spazieren geht.',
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
              de: 'Null-Treffer-Falle („keine Hunde!“ in Anzeige c)',
              en: 'No-match "0" trap (Ad c excludes dogs)',
              ne: 'कुनै नमिलेको "0" जाल (विज्ञापन c मा कुकुर मिल्दैन)',
            },
            evidence: 'Achtung: nur Katzen und Kleintiere – keine Hunde!',
            explain: {
              en: 'Ad (c) offers home pet care during trips, but explicitly rules out dogs ("keine Hunde!"). Ad (a) is only Saturday training for young dogs. So no ad fits (0).',
              ne: 'विज्ञापन (c) मा यात्राको बेला घरमै हेरचाह त छ, तर "keine Hunde!" भनी कुकुर नलिने स्पष्ट लेखिएको छ। विज्ञापन (a) तालिम मात्र हो। त्यसैले कुनै मिल्दैन (0)।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Familie Özkan hat ein Baby im Kinderwagen und eine sechsjährige Tochter. Sie möchten am Sonntagvormittag gemeinsam mit einem Experten eine leichte Wanderung im Wald machen.',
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
              de: 'Familien- & Kinderwagen-Passung (vs. Bergtour in e)',
              en: 'Stroller-friendly forest walk match (vs. steep mountain tour e)',
              ne: 'बच्चाको गाडी मिल्ने सजिलो जङ्गल यात्रा मिलान',
            },
            evidence: 'Jeden Sonntag von 10:00 bis 13:00 Uhr, einfache flache Wege, auch mit Kinderwagen gut machbar.',
            explain: {
              en: 'Ad (d) is a Sunday morning guided forest walk with a ranger on easy flat paths suitable for a stroller ("auch mit Kinderwagen gut machbar"), unlike the steep mountain hike in (e).',
              ne: 'विज्ञापन (d) आइतबार बिहान वन विशेषज्ञसँग सजिलो समथर बाटोमा घुम्ने कार्यक्रम हो जहाँ बच्चाको गाडी ("Kinderwagen") पनि लान मिल्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Elke hat zu viele Zimmerpflanzen und sucht am Sonntag einen kostenlosen Ort, wo sie ihre Pflanzen gegen andere Sorten tauschen und eine günstige Gießkanne kaufen kann.',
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
              de: 'Tausch- & Flohmarkt-Passung (Sonntag + kostenlos)',
              en: 'Free Sunday plant swap & cheap watering can match',
              ne: 'आइतबार नि:शुल्क बिरुवा साट्ने र सस्तो सामान मिलान',
            },
            evidence: 'tauschen Sie kostenlos Zimmerpflanzen, Samen und Blumentöpfe oder kaufen günstige gebrauchte Gartenstühle und Gießkannen!',
            explain: {
              en: 'Ad (f) takes place on Sundays with free entry, lets visitors swap houseplants for free, and sells affordable used watering cans ("Gießkannen").',
              ne: 'विज्ञापन (f) आइतबार नि:शुल्क प्रवेशसहित चल्छ जहाँ घरभित्रका बिरुवा सित्तैमा साट्न र सस्तो पानी हाल्ने भाँडो ("Gießkannen") किन्न पाइन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Herr Bergmann fährt nächste Woche auf Geschäftsreise. Er sucht eine liebevolle Person, die bei ihm in der Wohnung seine Katze füttert und seine Balkonblumen gießt.',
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
              de: 'Doppel-Leistung-Treffer (Katze zu Hause + Blumen gießen)',
              en: 'Home cat care & flower watering match',
              ne: 'घरमै बिरालो हेरचाह र फूलमा पानी हाल्ने मिलान',
            },
            evidence: 'Erfahrene Tierfreunde besuchen Ihre Katze ein- oder zweimal täglich in Ihrer Wohnung, füttern sie, reinigen die Toilette und gießen sogar Ihre Balkonblumen!',
            explain: {
              en: 'Ad (c) covers both needs during his business trip: experienced sitters visit his cat at home daily and also water his balcony flowers.',
              ne: 'विज्ञापन (c) ले दुवै आवश्यकता पूरा गर्छ: अनुभवी सहयोगीले घरमै आएर बिरालोलाई खाना खुवाउँछन् र बाल्कोनीको फूलमा पानी पनि हालिदिन्छन्।',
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
          'Sie fahren am Wochenende nach Basel und Ihr Mitbewohner Timo kümmert sich um Ihre Katze Milo und Ihre Balkonpflanzen. Schreiben Sie eine SMS an Timo (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Bedanken Sie sich für seine Hilfe.',
            en: 'Thank him for his help.',
            ne: 'उनको सहयोगका लागि धन्यवाद दिनुहोस्।',
          },
          {
            de: 'Schreiben Sie, was er für die Katze oder die Pflanzen tun soll.',
            en: 'Write what he should do for the cat or the plants.',
            ne: 'बिरालो वा बिरुवाका लागि के गर्नुपर्छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Sagen Sie, wann Sie am Sonntag zurückkommen.',
            en: 'Say when you will be back on Sunday.',
            ne: 'आइतबार कति बजे फर्किनुहुन्छ भनेर लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every bullet clearly: thank-you, clear care task for cat/plants, and exact return time on Sunday.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: धन्यवाद, बिरालो वा बिरुवाको हेरचाहको काम, अनि आइतबार फर्किने ठ्याक्कै समय।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Keep friendly informal SMS tone for a flatmate ("Hallo Timo,", "du", "Bis bald!" + first name).',
            ne: 'रुममेटलाई मिल्ने अनौपचारिक SMS शैली ("Hallo Timo,", "du", "Bis bald!" + पहिलो नाम) चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the verb at the end after "dass", use clean imperative forms ("gib", "gieß"), and stay around 25–30 words.',
            ne: '"dass" पछि क्रिया अन्त्यमा राख्नुहोस्, "gib/gieß" जस्ता सफा आज्ञार्थक रूप चलाउनुहोस् र २५–३० शब्द आसपास लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Timo,\ndanke, dass du mir hilfst! Bitte gib Milo morgens Futter und gieß abends die Kräuter auf dem Balkon. Ich bin am Sonntag um 19 Uhr zurück.\nBis bald!\nLakshmi',
          marks: [
            ['Hallo Timo,', 'clue'],
            ['danke, dass du mir hilfst!', 'answer'],
            ['gib Milo morgens Futter und gieß abends die Kräuter auf dem Balkon.', 'answer'],
            ['am Sonntag um 19 Uhr zurück.', 'answer'],
            ['Bis bald!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (31 words): Natural informal tone, clean "dass"-clause with verb-final order ("hilfst"), concrete care tasks for both cat and balcony herbs, exact return day and hour (Sunday 19:00), and warm sign-off.',
            ne: 'पूरा १०/१० (३१ शब्द): रुममेटलाई मिल्ने स्वाभाविक अनौपचारिक शैली, "dass" वाक्यमा क्रिया अन्त्यमा ("hilfst"), बिरालो र बाल्कोनीका हर्ब्स दुवैको स्पष्ट काम, अनि आइतबार १९ बजे फर्किने समय र नाम सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Timo,\ndanke, dass du hilfst mir. Bitte mach alles für die Katze. Ich komme am Sonntag zurück.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Timo,', 'trap'],
            ['dass du hilfst mir.', 'trap'],
            ['mach alles für die Katze.', 'trap'],
            ['am Sonntag zurück.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (22 words): Uses stiff formal greeting and closing for a flatmate, breaks verb-final order in "dass du hilfst mir", stays vague ("mach alles") instead of naming a concrete task, skips the Sunday clock time, and forgets her name.',
            ne: '६,५/१० मा झर्छ (२२ शब्द): रुममेटलाई औपचारिक सुरु र अन्त्य लेख्यो, "dass" पछि क्रिया अन्त्यमा राखेन, ठोस कामको सट्टा "mach alles" मात्र लेख्यो, आइतबारको बजे छुटायो र आफ्नो नाम पनि लेखेन।',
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
          'Sie haben gelesen, dass das Tierheim „Pfötchen & Herz“ freiwillige Helferinnen und Helfer zum Spazierengehen mit Hunden sucht. Schreiben Sie eine E-Mail an Frau Kästner vom Tierheim (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, warum Sie im Tierheim helfen möchten.',
            en: 'Write why you want to help at the animal shelter.',
            ne: 'तपाईं पशु सेल्टरमा किन सहयोग गर्न चाहनुहुन्छ भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie den Tag und die Uhrzeit, wann Sie Zeit haben.',
            en: 'Give the day and time when you are available.',
            ne: 'तपाईंलाई मिल्ने बार र समय स्पष्ट लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, was Sie zum ersten Termin mitbringen sollen.',
            en: 'Ask what you should bring to the first appointment.',
            ne: 'पहिलो भेटमा के लिएर आउनुपर्छ भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Answer all 3 points cleanly: personal motivation, specific day + clock hours, and polite question about what to bring.',
            ne: 'तीनै बुँदा स्पष्ट पूरा गर्नुहोस्: सहयोग गर्ने कारण, मिल्ने बार र घण्टा, अनि के लिएर आउने भन्ने विनम्र प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite "Sie" throughout: "Sehr geehrte Frau Kästner,", capital "Sie", and "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" शैली राख्नुहोस्: "Sehr geehrte Frau Kästner,", ठूलो "Sie" र "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use clean subordinate clauses ("weil ...", "was ich ... mitbringen soll?"), accurate verb placement, and ~35–50 words.',
            ne: '"weil ..." र "was ich ... mitbringen soll?" जस्ता शुद्ध वाक्य र सही क्रिया स्थानसहित करिब ३५–५० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Kästner,\n\nich mag Hunde sehr und möchte am Wochenende gern im Tierheim helfen, weil ich selbst kein Haustier habe. Ich habe jeden Samstag von 10 bis 13 Uhr Zeit. Könnten Sie mir bitte sagen, was ich zum ersten Termin mitbringen soll?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Kästner,', 'clue'],
            ['weil ich selbst kein Haustier habe.', 'answer'],
            ['jeden Samstag von 10 bis 13 Uhr Zeit.', 'answer'],
            ['was ich zum ersten Termin mitbringen soll?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (49 words): Consistent semi-formal "Sie" register from greeting to full-name closing, clear personal reason with accurate "weil"-order, exact day and time window (Saturday 10–13), and a polite indirect question.',
            ne: 'पूरा १०/१० (४९ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म सफा विनम्र "Sie" शैली, "weil" सहित स्पष्ट कारण, ठ्याक्कै बार र समय (शनिबार १०–१३ बजे), अनि शुद्ध अप्रत्यक्ष प्रश्न छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Kästner,\n\nich will gern im Tierheim helfen, weil ich habe am Samstag Zeit. Kannst du mir sagen, was ich mitbringen soll?\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau Kästner,', 'trap'],
            ['weil ich habe am Samstag Zeit.', 'trap'],
            ['Kannst du', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (25 words, below target length): Mixes "Frau Kästner" with informal "Kannst du" and "Tschüss", breaks verb-final order after "weil", gives no clock hours (only Saturday), gives no real reason for liking animals, and omits her surname.',
            ne: '६,५/१० मा झर्छ (२५ शब्द, लक्ष्यभन्दा कम): "Frau Kästner" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, "weil" पछि क्रिया अन्त्यमा राखेन, घण्टा छुटायो, जनावरप्रति रुचिको कारण लेखेन र थर छुटायो।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Natur & Tiere im Alltag“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Natur & Tiere',
        cards: [
          {
            head: 'Karte 1 · Haustiere',
            prompt: 'Hund / Katze / kein Haustier',
            cue: 'Haben Sie ein Haustier oder möchten Sie gern eins haben?',
          },
          {
            head: 'Karte 2 · Park & Wald',
            prompt: 'Spaziergang / Natur',
            cue: 'Gehen Sie in Ihrer Freizeit oft in den Park oder in den Wald?',
          },
          {
            head: 'Karte 3 · Wetter',
            prompt: 'Sonne / Regen / Jahreszeit',
            cue: 'Welche Jahreszeit und welches Wetter mögen Sie am liebsten?',
          },
          {
            head: 'Karte 4 · Pflanzen',
            prompt: 'Balkon / Blumen / Garten',
            cue: 'Haben Sie Pflanzen zu Hause oder auf dem Balkon?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo! Ich fange einfach mal mit der ersten Karte an: Haben Sie zu Hause ein Haustier, oder möchten Sie gern eins haben?',
            en: 'Hello! I’ll start with the first card: Do you have a pet at home, or would you like to have one?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: के तपाईंको घरमा घरपालुवा जनावर छ, वा पाल्न चाहनुहुन्छ?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Und welche Jahreszeit mögen Sie am liebsten, wenn Sie draußen unterwegs sind?',
            en: 'And which season do you like best when spending time outdoors?',
            ne: 'अनि बाहिर घुम्दा तपाईंलाई कुन मौसम सबैभन्दा बढी मन पर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Guten Tag! Ich starte mit meiner ersten Karte: Haben Sie ein Haustier?',
            marks: [
              ['Haben Sie ein Haustier?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Im Moment habe ich leider kein eigenes Haustier, weil meine WG sehr klein ist. Aber ich mag Hunde sehr und gehe manchmal am Wochenende im Tierheim mit einem Hund spazieren. Und Sie – gehen Sie in Ihrer Freizeit oft in den Park oder in den Wald?',
            marks: [
              ['leider kein eigenes Haustier', 'answer'],
              ['weil meine WG sehr klein ist.', 'answer'],
              ['gehen Sie in Ihrer Freizeit oft in den Park oder in den Wald?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Ja, fast jeden Sonntag gehe ich morgens eine Stunde im Stadtwald joggen, weil die Luft dort so frisch ist. Welche Jahreszeit und welches Wetter mögen Sie am liebsten?',
            marks: [
              ['Welche Jahreszeit und welches Wetter mögen Sie am liebsten?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich mag den Frühling am liebsten, wenn die Sonne scheint, es ungefähr zwanzig Grad warm ist und überall Blumen blühen. Haben Sie eigentlich Pflanzen zu Hause oder auf dem Balkon?',
            marks: [
              ['Ich mag den Frühling am liebsten', 'answer'],
              ['Haben Sie eigentlich Pflanzen zu Hause oder auf dem Balkon?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Auf meinem Fensterbrett stehen zwei kleine Kakteen und ein Basilikumtopf für meine Pasta – die brauchen zum Glück nicht so viel Pflege!',
            marks: [
              ['zwei kleine Kakteen und ein Basilikumtopf', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Oh, frisches Basilikum ist super! Ich habe auch Minze und Lavendel auf meinem Balkon.',
            marks: [
              ['Minze und Lavendel auf meinem Balkon.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every prompt word into a full natural question ("Pflanzen" → "Haben Sie Pflanzen auf dem Balkon?") and give 2-sentence answers with a short "weil"-reason or detail. Keep one steady register ("Sie" or "du") across all four cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Pflanzen" → "Haben Sie Pflanzen auf dem Balkon?") र २ वाक्यमा सानो कारण ("weil...") सहित जवाफ दिनुहोस्। चारै कार्डमा "Sie" वा "du" एकै शैली राख्नुहोस्।',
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
        promptTitle: 'Thema: Was machen Sie gern draußen in der Natur?',
        cards: [
          {
            head: 'Punkt 1 · Lieblingsort',
            prompt: 'Park, See, Wald oder Berge?',
            cue: 'Am liebsten bin ich im Seepark / in den Bergen …',
          },
          {
            head: 'Punkt 2 · Aktivitäten',
            prompt: 'Spazieren, Picknick, Fotos machen oder Sport?',
            cue: 'Dort gehe ich spazieren und mache gern …',
          },
          {
            head: 'Punkt 3 · Mit wem?',
            prompt: 'Allein, mit Freunden oder mit der Familie?',
            cue: 'Meistens gehe ich mit meiner Mitbewohnerin oder …',
          },
          {
            head: 'Punkt 4 · Bei schlechtem Wetter',
            prompt: 'Was machen Sie, wenn es stark regnet?',
            cue: 'Wenn es regnet, bleibe ich zu Hause und …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Was machen Sie gern draußen in der Natur?',
            en: 'Please tell us: What do you like doing outdoors in nature?',
            ne: 'कृपया हामीलाई भन्नुहोस्: तपाईं प्रकृतिमा बाहिर के गर्न रुचाउनुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine Frage: Wohnen Sie lieber in einer grünen Stadt mit Parks oder ganz auf dem Land?',
            en: 'Thank you, Ms. Shrestha! One more question: Do you prefer living in a green city with parks, or out in the countryside?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा थप प्रश्न: तपाईं पार्क भएको हरियाली सहरमा बस्न रुचाउनुहुन्छ कि पूरै गाउँतिर?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie sind jetzt an der Reihe. Erzählen Sie bitte: Was machen Sie gern draußen in der Natur?',
            marks: [
              ['Was machen Sie gern draußen in der Natur?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Was ich gern draußen in der Natur mache“. Mein Lieblingsort hier ist der große Seepark mit seinen vielen alten Bäumen und dem Wasser, weil es mich ein bisschen an ruhige Ausflüge rund um Kathmandu erinnert. Dort gehe ich meistens eine Stunde spazieren, mache Fotos von Vögeln und Pflanzen oder sitze mit einem Buch auf einer Decke. Am Wochenende treffe ich mich dafür oft mit meiner Mitbewohnerin Clara und zwei Freunden aus meinem Deutschkurs zum Picknicken. Wenn es aber stark regnet oder sehr windig ist, bleibe ich lieber zu Hause, koche einen heißen Tee und kümmere mich um meine Kräuter auf dem Balkon.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['Mein Lieblingsort hier ist der große Seepark', 'answer'],
              ['gehe ich meistens eine Stunde spazieren, mache Fotos von Vögeln und Pflanzen', 'answer'],
              ['mit meiner Mitbewohnerin Clara und zwei Freunden', 'answer'],
              ['Wenn es aber stark regnet oder sehr windig ist, bleibe ich lieber zu Hause', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Wohnen Sie lieber in einer grünen Stadt mit Parks oder ganz auf dem Land?',
            marks: [
              ['in einer grünen Stadt mit Parks oder ganz auf dem Land?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich wohne lieber in einer grünen Stadt mit guten Parks, weil ich meine Sprachschule und Freunde schnell mit dem Fahrrad erreichen kann. Am Wochenende kann ich dann trotzdem ganz leicht mit dem Zug in den Wald fahren.',
            marks: [
              ['wohne lieber in einer grünen Stadt mit guten Parks', 'answer'],
              ['weil ich meine Sprachschule und Freunde schnell mit dem Fahrrad erreichen kann.', 'answer'],
              ['trotzdem ganz leicht mit dem Zug in den Wald fahren.', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Remember there is 0 prep time: start right away with "Mein Thema ist …" and link all 4 mindmap spokes smoothly using "weil" and "wenn". In the examiner’s follow-up, pick one side clearly and support it with one concrete everyday reason.',
          ne: 'यहाँ तयारी समय हुँदैन, त्यसैले सिधै "Mein Thema ist …" बाट सुरु गरेर "weil" र "wenn" जोड्दै चारै बुँदा निरन्तर बोल्नुहोस्। परीक्षकको थप प्रश्नमा एउटा स्पष्ट रोजाइ र एउटा दैनिक जीवनको कारण दिनुहोस्।',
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
          'Sie möchten am Samstag mit Ihrer Partnerin oder Ihrem Partner den Tierpark „Waldblick“ besuchen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Samstag – Besuch im Tierpark „Waldblick“',
        cards: [
          {
            head: '09:00 – 11:30 Uhr · Belegt',
            prompt: 'Wochenmarkt & Balkonblumen umtopfen',
            cue: 'Absagen: Tut mir leid, um 10:30 Uhr kann ich nicht, weil …',
          },
          {
            head: '12:00 – 13:30 Uhr · Belegt',
            prompt: 'Mittagessen mit meiner Mitbewohnerin Clara',
            cue: 'Absagen: Mittags um halb eins geht es leider nicht, da …',
          },
          {
            head: '14:00 – 17:30 Uhr · FREI',
            prompt: 'Zeit für den Besuch im Tierpark „Waldblick“',
            cue: 'Vorschlagen: Wie wäre es ab 14 Uhr oder um 14:30 Uhr?',
          },
          {
            head: 'Ab 18:00 Uhr · Belegt',
            prompt: 'Gassi-Treffen im Tierheim „Pfötchen & Herz“',
            cue: 'Grenze nennen: Um 18 Uhr muss ich wieder im Tierheim sein.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Wir wollten am Samstag ja zusammen in den Tierpark „Waldblick“ gehen! Passt dir morgens um 10:30 Uhr?',
            en: 'We wanted to visit the "Waldblick" animal park together on Saturday! Does 10:30 in the morning work for you?',
            ne: 'हामी शनिबार सँगै "Waldblick" चिडियाघर जाने हो नि! के तिमीलाई बिहान १०:३० बजे मिल्छ?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Um 14 Uhr muss ich leider noch meine Schwester am Bahnhof abholen, aber um 14:30 Uhr bin ich frei. Geht 14:30 Uhr für dich, und wo treffen wir uns?',
            en: 'At 2 PM I still have to pick up my sister at the station, but I’m free at 2:30 PM. Does 2:30 work for you, and where should we meet?',
            ne: 'दिउँसो २ बजे त मैले बहिनीलाई स्टेसनमा लिन जानुपर्छ, तर २:३० बजे खाली छु। २:३० मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wollen wir am Samstag gleich vormittags um 10:30 Uhr in den Tierpark „Waldblick“ gehen?',
            marks: [
              ['vormittags um 10:30 Uhr', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, Moritz, um 10:30 Uhr kann ich leider nicht, weil ich auf dem Wochenmarkt einkaufe und meine Balkonblumen umtopfe. Und von zwölf bis halb zwei esse ich mit meiner Mitbewohnerin zu Mittag. Wie wäre es um 14 Uhr?',
            marks: [
              ['um 10:30 Uhr kann ich leider nicht', 'answer'],
              ['weil ich auf dem Wochenmarkt einkaufe und meine Balkonblumen umtopfe.', 'clue'],
              ['Wie wäre es um 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hm, um 14 Uhr muss ich noch kurz meine Schwester am Bahnhof abholen. Aber um 14:30 Uhr bin ich komplett frei! Passt dir 14:30 Uhr?',
            marks: [
              ['um 14 Uhr muss ich noch kurz meine Schwester am Bahnhof abholen.', 'trap'],
              ['um 14:30 Uhr bin ich komplett frei!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 14:30 Uhr ist super! Ab 18 Uhr habe ich zwar mein Gassi-Treffen im Tierheim, aber drei Stunden reichen locker für den Tierpark – und wir sehen sogar noch die Bärenfütterung um 15 Uhr! Sollen wir uns direkt am Haupteingang vom Tierpark treffen?',
            marks: [
              ['14:30 Uhr ist super!', 'answer'],
              ['Ab 18 Uhr habe ich zwar mein Gassi-Treffen im Tierheim', 'clue'],
              ['direkt am Haupteingang vom Tierpark treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Tolle Idee, da finden wir uns sofort! Also Samstag um 14:30 Uhr am Haupteingang vom Tierpark „Waldblick“.',
            marks: [
              ['Samstag um 14:30 Uhr am Haupteingang vom Tierpark „Waldblick“.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt, abgemacht! Vergiss deine Kamera nicht – bis Samstag um halb drei!',
            marks: [
              ['Perfekt, abgemacht!', 'clue'],
              ['bis Samstag um halb drei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never accept a busy time slot just to finish fast! Politely turn down 10:30 with your calendar reason ("weil ..."), offer your free afternoon window (14:00–17:30), mention your 18:00 limit, and confirm BOTH the agreed time (14:30) and exact meeting spot.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण दिएर ("weil ...") १०:३० विनम्र अस्वीकार गर्नुहोस्, दिउँसोको खाली समय (१४:००–१७:३०) प्रस्ताव गर्नुहोस्, १८ बजेको सीमा भन्नुहोस् र अन्त्यमा समय (१४:३०) अनि भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_11
