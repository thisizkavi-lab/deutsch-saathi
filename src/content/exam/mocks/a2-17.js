// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 17)
// Theme: Sport, Bewegung & Wetter (Stadtlauf, Hallenbad-Öffnungszeiten, Fahrradverleih am See, Wetterbericht & Wochenendplanung, Sportverein-Aushang, E-Mail über Kurswechsel, Sportkurse-Anzeigen)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_17 = {
  id: 'a2-17',
  level: 'a2',
  title: 'Übungssatz 17 · Sport, Bewegung & Wetter',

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
          prompt: 'Wann startet der Schweriner Stadtlauf für Erwachsene am Sonntag?',
          options: [
            { key: 'a', label: 'a', text: 'Um 8 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 10 Uhr.' },
            { key: 'c', label: 'c', text: 'Um 14 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Herr Krause (Stadtlauf-Büro)',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha, hier spricht Herr Krause vom Schweriner Stadtlauf. Sie haben sich ja für unsere Fünf-Kilometer-Strecke am Sonntag um 10 Uhr angemeldet.',
                marks: [
                  ['Fünf-Kilometer-Strecke am Sonntag um 10 Uhr', 'clue'],
                ],
              },
              {
                speaker: 'Herr Krause (Stadtlauf-Büro)',
                gender: 'male',
                de: 'Auf Ihrer Anmeldebestätigung steht noch, dass Sie Ihre Startnummer auf dem Rathausplatz abholen können. Wegen des starken Windes mussten wir die Zelte draußen aber abbauen. Kommen Sie deshalb heute bis 18 Uhr bitte direkt ins Foyer der Stadthalle. Der Sportplatz Nord ist morgen früh nur für den Kinderlauf geöffnet. Viel Erfolg am Sonntag!',
                marks: [
                  ['auf dem Rathausplatz abholen können. Wegen des starken Windes mussten wir die Zelte draußen aber abbauen.', 'trap'],
                  ['direkt ins Foyer der Stadthalle', 'answer'],
                  ['Sportplatz Nord ist morgen früh nur für den Kinderlauf geöffnet', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wo soll Frau Shrestha heute ihre Startnummer für den Stadtlauf abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf dem Rathausplatz.' },
                  { key: 'b', label: 'b', text: 'Im Foyer der Stadthalle.' },
                  { key: 'c', label: 'c', text: 'Auf dem Sportplatz Nord.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wetter-Ortswechsel-Falle',
                  en: 'Weather-driven venue change trap',
                  ne: 'मौसमका कारण ठाउँ सरेको जाल',
                },
                evidence: 'Kommen Sie deshalb heute bis 18 Uhr bitte direkt ins Foyer der Stadthalle.',
                explain: {
                  en: 'The tents at Rathausplatz were taken down due to strong wind, and Sportplatz Nord is only for the kids’ run tomorrow. She needs to go straight to the Stadthalle foyer (b).',
                  ne: 'चर्को हावाले गर्दा Rathausplatz का टेन्ट हटाइए र Sportplatz Nord भोलि बच्चाको दौडका लागि मात्र हो। आज स्टार्ट नम्बर लिन सीधै Stadthalle को फोयरमा जानुपर्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Ansage Hallenbad am See',
                gender: 'female',
                de: 'Herzlich willkommen beim telefonischen Info-Service des Hallenbads am Schweriner See. Bitte beachten Sie unsere geänderten Öffnungszeiten in dieser Woche.',
                marks: [
                  ['geänderten Öffnungszeiten in dieser Woche', 'clue'],
                ],
              },
              {
                speaker: 'Ansage Hallenbad am See',
                gender: 'female',
                de: 'Am Montag und Mittwoch reinigen wir vormittags die Becken, deshalb öffnen wir an diesen Tagen erst ab 14 Uhr bis 21 Uhr. Am Freitag bleibt das Hallenbad wegen eines großen Schulwettkampfs den ganzen Tag für Gäste geschlossen. Wer gern früh schwimmt, kann aber am Donnerstag schon morgens ab 7 Uhr seine Bahnen ziehen!',
                marks: [
                  ['Am Montag und Mittwoch reinigen wir vormittags die Becken, deshalb öffnen wir an diesen Tagen erst ab 14 Uhr', 'trap'],
                  ['Am Freitag bleibt das Hallenbad wegen eines großen Schulwettkampfs den ganzen Tag für Gäste geschlossen.', 'trap'],
                  ['am Donnerstag schon morgens ab 7 Uhr seine Bahnen ziehen!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'An welchem Tag kann man diese Woche schon morgens um 7 Uhr im Hallenbad schwimmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Montag.' },
                  { key: 'b', label: 'b', text: 'Am Freitag.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wochentag- & Öffnungszeiten-Falle',
                  en: 'Afternoon-only vs. closed vs. early-swim trap',
                  ne: 'दिउँसो खुल्ने, बन्द रहने र बिहान खुल्ने दिनको जाल',
                },
                evidence: 'Wer gern früh schwimmt, kann aber am Donnerstag schon morgens ab 7 Uhr seine Bahnen ziehen!',
                explain: {
                  en: 'Monday and Wednesday open only at 14:00 after cleaning, and Friday is closed all day for a school swim meet. Early morning swimming from 7:00 is available on Thursday (c).',
                  ne: 'सोमबार र बुधबार सफाइपछि दिउँसो १४ बजे मात्र खुल्छ, अनि शुक्रबार स्कुल प्रतियोगिताले पूरै दिन बन्द छ। बिहान ७ बजेदेखि पौडी खेल्न बिहीबार मिल्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Ansage Fahrradverleih Seerunde',
                gender: 'female',
                de: 'Hallo bei Fahrradverleih Seerunde direkt am Schweriner See! Sie planen am Wochenende eine kleine Radtour am Wasser entlang?',
                marks: [
                  ['Fahrradverleih Seerunde', 'clue'],
                ],
              },
              {
                speaker: 'Ansage Fahrradverleih Seerunde',
                gender: 'female',
                de: 'Normalerweise kostet ein einfaches Stadtrad bei uns 12 Euro pro Tag, und für ein modernes Elektro-Fahrrad zahlen Sie 28 Euro am Tag. Aber für dieses Wochenende haben wir eine besondere Aktion: Wenn Sie bis Freitagabend online reservieren, bekommen Sie ein bequemes Trekkingrad für den ganzen Samstag schon für 9 Euro – inklusive Helm und Fahrradschloss!',
                marks: [
                  ['Stadtrad bei uns 12 Euro pro Tag', 'trap'],
                  ['Elektro-Fahrrad zahlen Sie 28 Euro am Tag', 'trap'],
                  ['bekommen Sie ein bequemes Trekkingrad für den ganzen Samstag schon für 9 Euro', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie viel kostet ein Trekkingrad am Samstag mit Online-Reservierung?',
                options: [
                  { key: 'a', label: 'a', text: '9 Euro.' },
                  { key: 'b', label: 'b', text: '12 Euro.' },
                  { key: 'c', label: 'c', text: '28 Euro.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Dreifach-Preis-Falle (Normalpreis vs. Wochenend-Aktion)',
                  en: 'Three-price bike-rental special trap',
                  ne: 'तीनवटा भाडा दरबीचको छुट अफर जाल',
                },
                evidence: 'Wenn Sie bis Freitagabend online reservieren, bekommen Sie ein bequemes Trekkingrad für den ganzen Samstag schon für 9 Euro – inklusive Helm und Fahrradschloss!',
                explain: {
                  en: '12 euros is the normal city bike and 28 euros is the e-bike. With an online booking by Friday evening, a trekking bike for Saturday costs only 9 euros (a).',
                  ne: '१२ युरो सामान्य सिटी साइकलको र २८ युरो इ-बाइकको भाडा हो। शुक्रबार साँझसम्म अनलाइन बुक गर्दा शनिबारको ट्रेकिङ साइकल ९ युरो मात्र पर्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radiomoderator (Wetterbericht)',
                gender: 'male',
                de: 'Und hier kommt das aktuelle Wochenendwetter für Schwerin und die Seenplatte bei Radio Nordwind!',
                marks: [
                  ['Wochenendwetter für Schwerin', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator (Wetterbericht)',
                gender: 'male',
                de: 'Heute am Freitagabend bleibt es leider ungemütlich mit starkem Regen, kräftigem Wind und kühlen 11 Grad. Auch morgen am Samstagvormittag ist der Himmel noch grau und bewölkt mit kurzen Regenschauern. Doch dann die gute Nachricht für alle Sportfans: Ab Samstagnachmittag gegen 14 Uhr kommt die Sonne heraus, es bleibt trocken und das Thermometer steigt auf angenehme 21 Grad!',
                marks: [
                  ['Freitagabend bleibt es leider ungemütlich mit starkem Regen, kräftigem Wind und kühlen 11 Grad.', 'trap'],
                  ['Samstagvormittag ist der Himmel noch grau und bewölkt mit kurzen Regenschauern.', 'trap'],
                  ['Ab Samstagnachmittag gegen 14 Uhr kommt die Sonne heraus, es bleibt trocken und das Thermometer steigt auf angenehme 21 Grad!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie wird das Wetter am Samstagnachmittag in Schwerin?',
                options: [
                  { key: 'a', label: 'a', text: 'Kalt und regnerisch mit starkem Wind.' },
                  { key: 'b', label: 'b', text: 'Sonnig, trocken und ungefähr 21 Grad warm.' },
                  { key: 'c', label: 'c', text: 'Bewölkt mit kurzen Regenschauern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Tageszeit-Wetterwechsel-Falle',
                  en: 'Morning-vs.-afternoon weather shift trap',
                  ne: 'बिहान र दिउँसोको मौसम परिवर्तनको जाल',
                },
                evidence: 'Ab Samstagnachmittag gegen 14 Uhr kommt die Sonne heraus, es bleibt trocken und das Thermometer steigt auf angenehme 21 Grad!',
                explain: {
                  en: 'Cold rain and strong wind are on Friday evening, and cloudy skies with showers are on Saturday morning. From Saturday afternoon around 14:00, it becomes sunny, dry, and 21 degrees (b).',
                  ne: 'चिसो पानी र हुरी शुक्रबार साँझ छ, अनि बदली र हल्का वर्षा शनिबार बिहान मात्र छ। शनिबार दिउँसो १४ बजेदेखि घाम लाग्छ, सुक्खा हुन्छ र तापक्रम २१ डिग्री पुग्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Frau Becker (Sportverein Nord)',
                gender: 'female',
                de: 'Guten Tag, Herr Lindner, hier ist Frau Becker vom Sportverein Nord. Ich rufe kurz wegen Ihres Rückentrainings heute Abend um 18 Uhr 30 an.',
                marks: [
                  ['Rückentrainings heute Abend', 'clue'],
                ],
              },
              {
                speaker: 'Frau Becker (Sportverein Nord)',
                gender: 'female',
                de: 'Eigentlich trainiert Ihre Gruppe im Mai ja draußen auf der Sportwiese, aber das Gras ist nach dem Regen heute völlig nass. In Halle 1 können wir leider nicht ausweichen, weil dort gerade ein Volleyball-Turnier läuft. Deshalb findet Ihr Kurs heute Abend im Gymnastikraum 3 im ersten Stock statt. Bitte bringen Sie saubere Hallenschuhe mit!',
                marks: [
                  ['draußen auf der Sportwiese, aber das Gras ist nach dem Regen heute völlig nass.', 'trap'],
                  ['In Halle 1 können wir leider nicht ausweichen', 'trap'],
                  ['findet Ihr Kurs heute Abend im Gymnastikraum 3 im ersten Stock statt.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo findet das Rückentraining heute Abend statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf der Sportwiese.' },
                  { key: 'b', label: 'b', text: 'In Halle 1.' },
                  { key: 'c', label: 'c', text: 'Im Gymnastikraum 3.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Doppelter-Ausschluss-Falle (Wiese nass, Halle 1 belegt)',
                  en: 'Double-elimination room swap trap',
                  ne: 'दुई ठाउँ नमिलेर तेस्रो कोठामा सर्ने जाल',
                },
                evidence: 'Deshalb findet Ihr Kurs heute Abend im Gymnastikraum 3 im ersten Stock statt.',
                explain: {
                  en: 'The outdoor grass is soaked from rain and Hall 1 is busy with a volleyball tournament. So tonight’s back-training class moves to Gymnastikraum 3 on the first floor (c).',
                  ne: 'बाहिरको चौर पानीले भिजेको छ र हल १ मा भलिबल प्रतियोगिता चल्दै छ। त्यसैले आज साँझको तालिम पहिलो तलाको जिम्नास्टिक कोठा ३ मा हुन्छ (c)।',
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
          'Sie hören ein Gespräch zwischen Jonah und Lakshmi. Sie hören den Text einmal. Was machen die Freunde an diesem Wochenende? Wählen Sie für die Aufgaben 6 bis 10 die passende Aktivität: a bis g. Eine Aktivität passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Jonah',
          options: [
            { key: 'a', label: 'a', text: 'Im Hallenbad Bahnen schwimmen' },
            { key: 'b', label: 'b', text: 'Am See ein Fahrrad ausleihen und eine Tour machen' },
            { key: 'c', label: 'c', text: 'Beim Stadtlauf als Helfer Wasser ausgeben' },
            { key: 'd', label: 'd', text: 'Eine Runde um den See joggen' },
            { key: 'e', label: 'e', text: 'In der Sporthalle Volleyball spielen' },
            { key: 'f', label: 'f', text: 'Im Sportverein einen Yogakurs besuchen' },
            { key: 'g', label: 'g', text: 'Im Park Tischtennis spielen' },
          ],
          answer: 'd',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Hi Lakshmi! Hast du schon den Wetterbericht gesehen? Morgen Nachmittag soll es endlich wieder sonnig werden. Ich gehe auf jeden Fall eine lange Runde um den See joggen!',
                marks: [
                  ['eine lange Runde um den See joggen!', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Super Idee, Jonah! Nach dem vielen Regen diese Woche will ich morgen Nachmittag auch unbedingt raus an die frische Luft.',
                marks: [
                  ['morgen Nachmittag auch unbedingt raus', 'clue'],
                ],
              },
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Stimmt! Willst du morgen wieder mit den Nachbarn im Park Tischtennis spielen?',
                marks: [
                  ['im Park Tischtennis spielen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, das haben wir abgesagt, weil der Wind für Tischtennis noch viel zu stark ist! Stattdessen leihe ich mir am See ein Fahrrad aus und mache eine schöne Tour am Ufer entlang.',
                marks: [
                  ['das haben wir abgesagt, weil der Wind für Tischtennis noch viel zu stark ist!', 'trap'],
                  ['leihe ich mir am See ein Fahrrad aus und mache eine schöne Tour am Ufer entlang.', 'answer'],
                ],
              },
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Klingt toll! Und was macht Katja dieses Wochenende? Geht sie wieder ins Hallenbad schwimmen?',
                marks: [
                  ['Katja', 'clue'],
                  ['wieder ins Hallenbad schwimmen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Im Hallenbad war Katja schon gestern Abend. Dieses Wochenende probiert sie etwas ganz Neues aus und besucht im Sportverein einen Yogakurs.',
                marks: [
                  ['Im Hallenbad war Katja schon gestern Abend.', 'trap'],
                  ['besucht im Sportverein einen Yogakurs.', 'answer'],
                ],
              },
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Ach, das passt gut zu ihr! Und ich wollte eigentlich Rami fragen, ob er Lust auf deine Fahrradtour hat. Kommt er mit an den See?',
                marks: [
                  ['Rami', 'clue'],
                  ['Kommt er mit an den See?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Leider nicht – Ramis Fahrrad hat einen Platten, und er schafft es erst am Montag in die Werkstatt. Er trifft stattdessen seine Mannschaft und spielt in der Sporthalle Volleyball.',
                marks: [
                  ['Ramis Fahrrad hat einen Platten', 'trap'],
                  ['spielt in der Sporthalle Volleyball.', 'answer'],
                ],
              },
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Typisch Rami! Und weißt du, was Hannah am Wochenende vorhat? Hilft sie am Sonntag wieder beim Stadtlauf mit?',
                marks: [
                  ['Hannah', 'clue'],
                  ['Hilft sie am Sonntag wieder beim Stadtlauf mit?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, Hannah hat sich diese Woche leicht am Knie verletzt und darf nicht lange stehen. Sie geht lieber ruhig im Hallenbad Bahnen schwimmen. Aber Dario steht am Sonntag beim Stadtlauf an der Strecke und gibt als Helfer Wasser an alle Läufer aus!',
                marks: [
                  ['geht lieber ruhig im Hallenbad Bahnen schwimmen.', 'answer'],
                  ['Dario', 'clue'],
                  ['gibt als Helfer Wasser an alle Läufer aus!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'Im Hallenbad Bahnen schwimmen' },
                  { key: 'b', label: 'b', text: 'Am See ein Fahrrad ausleihen und eine Tour machen' },
                  { key: 'c', label: 'c', text: 'Beim Stadtlauf als Helfer Wasser ausgeben' },
                  { key: 'd', label: 'd', text: 'Eine Runde um den See joggen' },
                  { key: 'e', label: 'e', text: 'In der Sporthalle Volleyball spielen' },
                  { key: 'f', label: 'f', text: 'Im Sportverein einen Yogakurs besuchen' },
                  { key: 'g', label: 'g', text: 'Im Park Tischtennis spielen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgesagte-Aktivität-Falle (Tischtennis wegen Wind)',
                  en: 'Canceled-by-wind activity trap',
                  ne: 'हावाका कारण रद्द भएको खेलको जाल',
                },
                evidence: 'Stattdessen leihe ich mir am See ein Fahrrad aus und mache eine schöne Tour am Ufer entlang.',
                explain: {
                  en: 'Jonah guesses table tennis in the park (g), but they canceled it because it is too windy. Instead, Lakshmi is renting a bike at the lake for a tour (b).',
                  ne: 'योनाहले पार्कमा टेबल टेनिस (g) होला भन्छन्, तर चर्को हावाले त्यो रद्द भयो। त्यसको सट्टा लक्ष्मी तालछेउमा साइकल भाडामा लिएर घुम्न जाँदै छिन् (b)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Katja',
                options: [
                  { key: 'a', label: 'a', text: 'Im Hallenbad Bahnen schwimmen' },
                  { key: 'b', label: 'b', text: 'Am See ein Fahrrad ausleihen und eine Tour machen' },
                  { key: 'c', label: 'c', text: 'Beim Stadtlauf als Helfer Wasser ausgeben' },
                  { key: 'd', label: 'd', text: 'Eine Runde um den See joggen' },
                  { key: 'e', label: 'e', text: 'In der Sporthalle Volleyball spielen' },
                  { key: 'f', label: 'f', text: 'Im Sportverein einen Yogakurs besuchen' },
                  { key: 'g', label: 'g', text: 'Im Park Tischtennis spielen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Gestern-vs.-Wochenende-Falle',
                  en: 'Yesterday vs. this weekend trap',
                  ne: 'हिजो भइसकेको र यो शनिबार-आइतबारको काम छुट्याउने जाल',
                },
                evidence: 'Dieses Wochenende probiert sie etwas ganz Neues aus und besucht im Sportverein einen Yogakurs.',
                explain: {
                  en: 'Katja already went swimming yesterday evening (a). This weekend she is trying something new: a yoga course at the sports club (f).',
                  ne: 'कात्या हिजो साँझ नै स्विमिङ पुल गइसकेकी थिइन् (a)। यो शनिबार-आइतबार उनी स्पोर्ट्स क्लबमा योग क्लास जाँदै छिन् (f)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Rami',
                options: [
                  { key: 'a', label: 'a', text: 'Im Hallenbad Bahnen schwimmen' },
                  { key: 'b', label: 'b', text: 'Am See ein Fahrrad ausleihen und eine Tour machen' },
                  { key: 'c', label: 'c', text: 'Beim Stadtlauf als Helfer Wasser ausgeben' },
                  { key: 'd', label: 'd', text: 'Eine Runde um den See joggen' },
                  { key: 'e', label: 'e', text: 'In der Sporthalle Volleyball spielen' },
                  { key: 'f', label: 'f', text: 'Im Sportverein einen Yogakurs besuchen' },
                  { key: 'g', label: 'g', text: 'Im Park Tischtennis spielen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Kaputtes-Rad-Umlenkung',
                  en: 'Flat-tire plan switch trap',
                  ne: 'साइकल पन्चर भएर योजना बदलिएको जाल',
                },
                evidence: 'Er trifft stattdessen seine Mannschaft und spielt in der Sporthalle Volleyball.',
                explain: {
                  en: 'Rami cannot join the bike tour because he has a flat tire. Instead, he meets his team and plays indoor volleyball in the gym (e).',
                  ne: 'रामीको साइकल पन्चर भएकाले उनी साइकल यात्रामा जान सक्दैनन्। त्यसको सट्टा उनी स्पोर्ट्स हलमा भलिबल खेल्दै छन् (e)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Hannah',
                options: [
                  { key: 'a', label: 'a', text: 'Im Hallenbad Bahnen schwimmen' },
                  { key: 'b', label: 'b', text: 'Am See ein Fahrrad ausleihen und eine Tour machen' },
                  { key: 'c', label: 'c', text: 'Beim Stadtlauf als Helfer Wasser ausgeben' },
                  { key: 'd', label: 'd', text: 'Eine Runde um den See joggen' },
                  { key: 'e', label: 'e', text: 'In der Sporthalle Volleyball spielen' },
                  { key: 'f', label: 'f', text: 'Im Sportverein einen Yogakurs besuchen' },
                  { key: 'g', label: 'g', text: 'Im Park Tischtennis spielen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte Vermutung (Stadtlauf vs. Hallenbad)',
                  en: 'Rejected guess trap (city run vs. indoor pool)',
                  ne: 'गलत अनुमान सच्याइने जाल (सहर दौड बनाम पौडी)',
                },
                evidence: 'Sie geht lieber ruhig im Hallenbad Bahnen schwimmen.',
                explain: {
                  en: 'Jonah thinks Hannah is helping at the city run (c), but she should not stand for long right now, so she goes swimming laps at the indoor pool instead (a).',
                  ne: 'योनाहले हाना सहर दौडमा सघाउँदै छिन् (c) भन्छन्, तर धेरै बेर उभिन नहुने भएकाले उनी इनडोर पुलमा पौडी खेल्न जाँदै छिन् (a)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Dario',
                options: [
                  { key: 'a', label: 'a', text: 'Im Hallenbad Bahnen schwimmen' },
                  { key: 'b', label: 'b', text: 'Am See ein Fahrrad ausleihen und eine Tour machen' },
                  { key: 'c', label: 'c', text: 'Beim Stadtlauf als Helfer Wasser ausgeben' },
                  { key: 'd', label: 'd', text: 'Eine Runde um den See joggen' },
                  { key: 'e', label: 'e', text: 'In der Sporthalle Volleyball spielen' },
                  { key: 'f', label: 'f', text: 'Im Sportverein einen Yogakurs besuchen' },
                  { key: 'g', label: 'g', text: 'Im Park Tischtennis spielen' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence activity assignment',
                  ne: 'अन्तिम वाक्यमा आउने कामको जानकारी',
                },
                evidence: 'Aber Dario steht am Sonntag beim Stadtlauf an der Strecke und gibt als Helfer Wasser an alle Läufer aus!',
                explain: {
                  en: 'Right in the last sentence, Lakshmi says Dario is the one volunteering at the city run on Sunday to hand out water to the runners (c).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले डारियो आइतबार सहर दौडमा स्वयंसेवक बनेर धावकहरूलाई पानी बाँड्दै छन् भनी बताउँछिन् (c)।',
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
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag! Ich möchte gern für heute Nachmittag ein Fahrrad für eine Tour um den See ausleihen. Haben Sie noch ein Elektro-Fahrrad frei?',
                marks: [
                  ['ein Elektro-Fahrrad frei?', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter (Fahrradverleih)',
                gender: 'male',
                de: 'Hallo! Unsere Elektro-Fahrräder sind bei dem schönen Wetter leider alle schon bis 17 Uhr unterwegs. Ich hätte aber noch ein schnelles Rennrad da!',
                marks: [
                  ['Elektro-Fahrräder sind bei dem schönen Wetter leider alle schon bis 17 Uhr unterwegs.', 'trap'],
                  ['ein schnelles Rennrad da!', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hm, auf einem Rennrad sitze ich nicht gern, und am See gibt es ja viele Waldwege mit kleinen Steinen.',
                marks: [
                  ['auf einem Rennrad sitze ich nicht gern', 'clue'],
                ],
              },
              {
                speaker: 'Mitarbeiter (Fahrradverleih)',
                gender: 'male',
                de: 'Da haben Sie recht! Dann passt unser bequemes Tourenrad mit sieben Gängen und Gepäckkorb perfekt für die Waldwege.',
                marks: [
                  ['unser bequemes Tourenrad', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Genau so eins suche ich! Dann nehme ich sehr gern das Tourenrad bis heute Abend.',
                marks: [
                  ['Dann nehme ich sehr gern das Tourenrad bis heute Abend.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welches Fahrrad leiht sich Lakshmi am See aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Tourenrad.' },
                  { key: 'b', label: 'b', text: 'Ein Rennrad.' },
                  { key: 'c', label: 'c', text: 'Ein Elektro-Fahrrad.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausverkauft- & Strecken-Falle',
                  en: 'Sold-out & wrong-terrain bike trap',
                  ne: 'सकिएको र बाटो नमिल्ने साइकलको जाल',
                },
                evidence: 'Dann nehme ich sehr gern das Tourenrad bis heute Abend.',
                explain: {
                  en: 'All e-bikes are rented out until 17:00, and Lakshmi dislikes racing bikes on stony forest trails. She chooses the comfortable touring bike ("Tourenrad", a).',
                  ne: 'सबै इ-बाइक १७ बजेसम्म भाडामा गइसकेका छन् र जङ्गलको बाटोमा रेसिङ साइकल अप्ठ्यारो हुन्छ। त्यसैले उनले आरामदायी टुरिङ साइकल ("Tourenrad") रोजिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Nora, in zwanzig Minuten startet unser Trainingslauf am See! Reicht heute wohl ein kurzes T-Shirt? Die Sonne schaut ja ein bisschen durch die Wolken.',
                marks: [
                  ['ein kurzes T-Shirt?', 'trap'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Warte mal, ich schaue kurz in die Wetter-App! Wir haben nur 12 Grad, am Wasser weht ein kalter Wind und gleich fängt es leicht an zu nieseln. Im T-Shirt frierst du sofort!',
                marks: [
                  ['Im T-Shirt frierst du sofort!', 'trap'],
                ],
              },
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Oh, wirklich? Dann hole ich lieber meine dicke Winterjacke aus dem Schrank.',
                marks: [
                  ['meine dicke Winterjacke', 'trap'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Mit der Winterjacke schwitzt du nach fünf Minuten total! Zieh doch einfach deine dünne Regenjacke über das Langarmshirt an – die schützt vor Wind und Nieselregen.',
                marks: [
                  ['Mit der Winterjacke schwitzt du nach fünf Minuten total!', 'trap'],
                  ['deine dünne Regenjacke', 'clue'],
                ],
              },
              {
                speaker: 'Jonah',
                gender: 'male',
                de: 'Stimmt, das ist viel schlauer! Ich ziehe meine dünne Regenjacke an, dann können wir los.',
                marks: [
                  ['Ich ziehe meine dünne Regenjacke an, dann können wir los.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was zieht Jonah für den Trainingslauf an?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur ein kurzes T-Shirt.' },
                  { key: 'b', label: 'b', text: 'Seine dünne Regenjacke.' },
                  { key: 'c', label: 'c', text: 'Seine dicke Winterjacke.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kleidungs-Abwägung (zu kalt vs. zu warm)',
                  en: 'Too-cold vs. too-warm gear trap',
                  ne: 'धेरै चिसो र धेरै गर्मी लुगाबीचको छनोट जाल',
                },
                evidence: 'Ich ziehe meine dünne Regenjacke an, dann können wir los.',
                explain: {
                  en: 'A T-shirt is too cold for 12 degrees and drizzle, while a winter jacket would make him sweat right away. Jonah puts on his thin rain jacket (b).',
                  ne: '१२ डिग्री र सिमसिम पानीमा टिसर्टले जाडो हुन्छ र बाक्लो ज्याकेटमा पसिना आउँछ। त्यसैले योनाहले पातलो रेन ज्याकेट लगाउँछन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Herr Yilmaz',
                gender: 'male',
                de: 'Guten Tag! Ich möchte ab heute wieder regelmäßig schwimmen gehen. Welche Eintrittskarten haben Sie hier im Hallenbad?',
                marks: [
                  ['regelmäßig schwimmen gehen', 'clue'],
                ],
              },
              {
                speaker: 'Kassiererin',
                gender: 'female',
                de: 'Eine normale Zweistundenkarte kostet 4 Euro 50. Wenn Sie länger bleiben möchten, gibt es die Tageskarte für 7 Euro 50.',
                marks: [
                  ['Zweistundenkarte kostet 4 Euro 50', 'trap'],
                  ['Tageskarte für 7 Euro 50', 'trap'],
                ],
              },
              {
                speaker: 'Herr Yilmaz',
                gender: 'male',
                de: 'Hm, ich bleibe meistens nur eine Stunde, aber ich will jetzt zweimal pro Woche vorbeikommen. Gibt es da etwas Günstigeres?',
                marks: [
                  ['zweimal pro Woche vorbeikommen', 'clue'],
                ],
              },
              {
                speaker: 'Kassiererin',
                gender: 'female',
                de: 'Ja, natürlich! Dann lohnt sich unsere Zehnerkarte für 38 Euro. Damit sparen Sie 7 Euro, und die Karte ist ein ganzes Jahr lang gültig.',
                marks: [
                  ['unsere Zehnerkarte für 38 Euro', 'clue'],
                ],
              },
              {
                speaker: 'Herr Yilmaz',
                gender: 'male',
                de: 'Das klingt super! Dann nehme ich direkt die Zehnerkarte, bitte.',
                marks: [
                  ['Dann nehme ich direkt die Zehnerkarte, bitte.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Eintrittskarte kauft Herr Yilmaz im Hallenbad?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Zweistundenkarte.' },
                  { key: 'b', label: 'b', text: 'Eine Tageskarte.' },
                  { key: 'c', label: 'c', text: 'Eine Zehnerkarte.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Drei-Tarife-Entscheidung',
                  en: 'Three-ticket price comparison trap',
                  ne: 'तीनवटा टिकट दर तुलना गर्ने जाल',
                },
                evidence: 'Dann nehme ich direkt die Zehnerkarte, bitte.',
                explain: {
                  en: 'Because he plans to swim twice a week for an hour each time, neither a single 2-hour ticket nor a day pass makes sense. He buys the 10-visit pass ("Zehnerkarte", c).',
                  ne: 'हप्तामा दुई पटक पौडी खेल्ने भएकाले उनलाई दुई घण्टे वा एक दिने टिकटभन्दा दश पटकको पास सस्तो पर्छ। त्यसैले उनले "Zehnerkarte" किने (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag, Frau Becker! Ich bin bisher immer am Dienstagabend im Yogakurs, aber wegen meines neuen Arbeitsplans schaffe ich den Dienstag leider nicht mehr.',
                marks: [
                  ['am Dienstagabend im Yogakurs', 'trap'],
                  ['schaffe ich den Dienstag leider nicht mehr', 'clue'],
                ],
              },
              {
                speaker: 'Frau Becker',
                gender: 'female',
                de: 'Kein Problem, Frau Shrestha! Schauen wir sofort in meinen Kursplan. Am Mittwoch um 18 Uhr haben wir auch eine Gruppe, aber Moment – die ist leider komplett voll.',
                marks: [
                  ['Am Mittwoch um 18 Uhr', 'trap'],
                  ['die ist leider komplett voll.', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, schade! Haben Sie vielleicht noch einen Kurs an einem anderen Abend?',
                marks: [],
              },
              {
                speaker: 'Frau Becker',
                gender: 'female',
                de: 'Ja, genau! Am Donnerstagabend um 19 Uhr 30 sind noch zwei Plätze frei. Passt Ihnen der Donnerstag?',
                marks: [
                  ['Am Donnerstagabend um 19 Uhr 30 sind noch zwei Plätze frei.', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Donnerstagabend um halb acht passt mir wunderbar! Tragen Sie mich bitte direkt für Donnerstag ein.',
                marks: [
                  ['Tragen Sie mich bitte direkt für Donnerstag ein.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wann besucht Lakshmi ab nächster Woche den Yogakurs?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Donnerstagabend.' },
                  { key: 'b', label: 'b', text: 'Am Dienstagabend.' },
                  { key: 'c', label: 'c', text: 'Am Mittwochabend.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentag-Ausschluss (Dienstag geht nicht, Mittwoch voll)',
                  en: 'Day-by-day elimination trap',
                  ne: 'मङ्गलबार नमिल्ने र बुधबार भरिएको बार छनोट जाल',
                },
                evidence: 'Am Donnerstagabend um 19 Uhr 30 sind noch zwei Plätze frei. ... Tragen Sie mich bitte direkt für Donnerstag ein.',
                explain: {
                  en: 'Lakshmi can no longer attend Tuesday due to her work schedule, and the Wednesday group is completely full. She signs up for Thursday evening at 19:30 (a).',
                  ne: 'कामको समयले गर्दा मङ्गलबार मिल्दैन र बुधबारको समूह पूरै भरिएको छ। त्यसैले उनी बिहीबार साँझ १९:३० को कक्षामा नाम दर्ता गर्छिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Hallo Miriam! Schau mal aus dem Fenster – es regnet gerade in Strömen! Da können wir unser Badminton-Match am Badestrand wohl vergessen, oder?',
                marks: [
                  ['Badminton-Match am Badestrand wohl vergessen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ja, leider, am Strand ist alles nass und windig! Und im Schlossgarten stehen bestimmt auch schon riesige Pfützen auf den Wegen.',
                marks: [
                  ['im Schlossgarten stehen bestimmt auch schon riesige Pfützen', 'trap'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Stimmt, draußen macht das heute keinen Spaß. Hast du eine gute Idee für drinnen?',
                marks: [
                  ['eine gute Idee für drinnen?', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ja! Wir könnten in die Kletterhalle am Bahnhof gehen – da ist es warm und trocken, und Kletterschuhe kann man dort ausleihen.',
                marks: [
                  ['in die Kletterhalle am Bahnhof gehen', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Geniale Idee! Dann treffen wir uns um 15 Uhr direkt vor der Kletterhalle!',
                marks: [
                  ['Dann treffen wir uns um 15 Uhr direkt vor der Kletterhalle!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wo treffen sich Timo und Miriam wegen des Regens?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Badestrand.' },
                  { key: 'b', label: 'b', text: 'Vor der Kletterhalle.' },
                  { key: 'c', label: 'c', text: 'Im Schlossgarten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Regen-Plan-B-Falle',
                  en: 'Rainy-day backup venue trap',
                  ne: 'पानी परेर वैकल्पिक ठाउँ छान्ने जाल',
                },
                evidence: 'Dann treffen wir uns um 15 Uhr direkt vor der Kletterhalle!',
                explain: {
                  en: 'Heavy rain makes both the beach and Schlossgarten wet and unpleasant. They agree on an indoor Plan B and meet at 15:00 in front of the climbing gym (b).',
                  ne: 'ठूलो पानीले गर्दा बिच र पार्क दुवै भिजेका छन्। त्यसैले दुवै जना भित्री विकल्प रोजेर १५ बजे क्लाइम्बिङ हलअगाडि भेट्ने पक्का गर्छन् (b)।',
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
          'Sie hören ein Radiointerview mit Frau Richter, der Organisatorin des Schweriner Stadtlaufs. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Der Schweriner Stadtlauf findet in diesem Jahr zum zwölften Mal statt.',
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
                de: 'Herzlich willkommen bei Radio Nordwind! Bei mir im Studio sitzt heute Frau Richter – sie organisiert unseren beliebten Schweriner Stadtlauf, der diesen Sonntag schon zum zwölften Mal stattfindet. Frau Richter, mal ehrlich: Müssen die Teilnehmer sehr schnell sein und jahrelang trainiert haben?',
                marks: [
                  ['schon zum zwölften Mal stattfindet', 'clue'],
                  ['sehr schnell sein und jahrelang trainiert haben?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Guten Tag! Nein, überhaupt nicht! Natürlich haben wir schnelle Sportler auf der Zehn-Kilometer-Strecke, aber unser Stadtlauf ist für alle da. Für Anfänger gibt es eine entspannte Fünf-Kilometer-Runde ohne Zeitdruck, und man kann die Strecke sogar gemütlich zu Fuß in unserer Walking-Gruppe mitgehen.',
                marks: [
                  ['Nein, überhaupt nicht!', 'answer'],
                  ['Für Anfänger gibt es eine entspannte Fünf-Kilometer-Runde ohne Zeitdruck', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das klingt sehr einladend! Jetzt ist das Wetter im Norden ja manchmal eine Überraschung. Was passiert eigentlich, wenn es am Sonntagmorgen regnet – wird der Lauf dann abgesagt?',
                marks: [
                  ['wird der Lauf dann abgesagt?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Auf keinen Fall! Bei normalem Regen findet der Lauf auf jeden Fall statt – die meisten Läufer finden kühle Luft sogar sehr angenehm. Nur bei einem schweren Gewitter mit Blitz oder starkem Sturm müssten wir aus Sicherheitsgründen unterbrechen oder absagen.',
                marks: [
                  ['Bei normalem Regen findet der Lauf auf jeden Fall statt', 'answer'],
                  ['Nur bei einem schweren Gewitter', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Gut zu wissen! Und wie sieht es mit der Verpflegung im Ziel aus? Sollten die Läufer Geld für Getränke und Snacks einstecken?',
                marks: [
                  ['Geld für Getränke und Snacks einstecken?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Nein, das ist gar nicht nötig! Für alle Teilnehmerinnen und Teilnehmer sind Wasser, warmer Tee und frisches Obst wie Bananen und Äpfel im Ziel komplett kostenlos. Nur die Zuschauer bezahlen am Kaffeestand etwas für Kuchen.',
                marks: [
                  ['Für alle Teilnehmerinnen und Teilnehmer sind Wasser, warmer Tee und frisches Obst wie Bananen und Äpfel im Ziel komplett kostenlos.', 'answer'],
                  ['Nur die Zuschauer bezahlen am Kaffeestand', 'trap'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Viele Leute kommen ja mit dem Fahrrad oder dem Bus zum Start und haben eine Sporttasche mit trockener Kleidung dabei. Wo können sie ihre Taschen während des Laufs lassen?',
                marks: [
                  ['Wo können sie ihre Taschen während des Laufs lassen?', 'clue'],
                ],
              },
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Dafür haben wir direkt neben dem Start ein großes trockenes Zelt für die Gepäckabgabe aufgebaut. Dort können alle Läufer ihre Tasche kostenlos abgeben – unsere Helfer kleben einfach Ihre Startnummer darauf und passen gut auf alles auf.',
                marks: [
                  ['Dort können alle Läufer ihre Tasche kostenlos abgeben', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und zum Schluss noch eine wichtige Frage für unsere Hörerinnen und Hörer: Die Online-Anmeldung ist ja gestern Abend zu Ende gegangen. Kann man sich am Sonntagmorgen trotzdem noch spontan anmelden?',
                marks: [
                  ['Online-Anmeldung ist ja gestern Abend zu Ende gegangen.', 'trap'],
                ],
              },
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Ja, sehr gern! Wer sich spontan entscheidet, kann sich am Sonntagmorgen noch bis eine Stunde vor dem Start direkt am Infozelt vor Ort nachmelden. Es sind noch rund achtzig Startnummern frei!',
                marks: [
                  ['kann sich am Sonntagmorgen noch bis eine Stunde vor dem Start direkt am Infozelt vor Ort nachmelden.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Beim Schweriner Stadtlauf dürfen nur sehr schnelle Sportler mit langer Erfahrung mitlaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausschluss-Falle („nur schnelle Sportler“ vs. „für alle da“)',
                  en: 'Exclusivity trap ("only fast runners" vs. open to beginners)',
                  ne: '"छिटो दौडने धावक मात्र" बनाम "नयाँ सबैका लागि खुला" जाल',
                },
                evidence: 'Nein, überhaupt nicht! ... Für Anfänger gibt es eine entspannte Fünf-Kilometer-Runde ohne Zeitdruck',
                explain: {
                  en: 'Frau Richter immediately says "Nein, überhaupt nicht!" — there is a relaxed 5 km route for beginners and even a walking group. So the statement is Falsch.',
                  ne: 'फ्राउ रिख्टरले तुरुन्तै "Nein, überhaupt nicht!" भन्छिन् — नयाँ धावकका लागि ५ किमिको सजिलो दौड र हिँड्ने समूह पनि छ। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Bei normalem Regen findet der Stadtlauf trotzdem statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Wetter-Bedingung (Normaler Regen vs. Gewitter)',
                  en: 'Weather-rule distinction (rain vs. thunderstorm)',
                  ne: 'मौसम नियमको फरक (सामान्य पानी बनाम चट्याङ-हुरी)',
                },
                evidence: 'Bei normalem Regen findet der Lauf auf jeden Fall statt',
                explain: {
                  en: 'She confirms the race definitely runs in normal rain ("auf jeden Fall statt") and would only pause or cancel for a severe thunderstorm or storm. Statement is Richtig.',
                  ne: 'सामान्य पानी पर्दा दौड पक्का हुन्छ ("auf jeden Fall statt") र भारी चट्याङ वा हुरी आए मात्र रोकिन्छ भन्छिन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Im Ziel müssen die Läufer ihr Wasser und Obst selbst bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslung (Läufer gratis vs. Zuschauer zahlen)',
                  en: 'Runners-vs.-spectators fee trap',
                  ne: 'धावक र दर्शकबीच शुल्क झुक्किने जाल',
                },
                evidence: 'Für alle Teilnehmerinnen und Teilnehmer sind Wasser, warmer Tee und frisches Obst wie Bananen und Äpfel im Ziel komplett kostenlos.',
                explain: {
                  en: 'Only spectators pay for cake at the coffee stand. For all runners, water, hot tea, and fresh fruit at the finish line are completely free ("komplett kostenlos"). Statement is Falsch.',
                  ne: 'दर्शकले मात्र कफी स्टलमा केकको पैसा तिर्छन्। सबै धावकका लागि पानी, तातो चिया र फलफूल पूरै निःशुल्क ("komplett kostenlos") छ। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Die Teilnehmer können ihre Sporttaschen während des Laufs kostenlos abgeben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte Bestätigung (Gepäckzelt gratis)',
                  en: 'Free baggage-tent confirmation',
                  ne: 'निःशुल्क झोला राख्ने टेन्टको स्पष्ट पुष्टि',
                },
                evidence: 'Dort können alle Läufer ihre Tasche kostenlos abgeben',
                explain: {
                  en: 'Right next to the start there is a dry baggage tent where every runner can check in their bag for free ("kostenlos abgeben"). Statement is Richtig.',
                  ne: 'सुरु हुने ठाउँनजिकै सुक्खा टेन्ट छ, जहाँ सबै धावकले आफ्नो झोला निःशुल्क ("kostenlos abgeben") राख्न सक्छन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Man kann sich am Sonntagmorgen nicht mehr für den Stadtlauf anmelden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Frist-Falle (Online vorbei, aber Nachmeldung vor Ort möglich)',
                  en: 'Online-closed vs. on-site late registration trap',
                  ne: 'अनलाइन बन्द भए पनि त्यहीँ दर्ता गर्न मिल्ने जाल',
                },
                evidence: 'Wer sich spontan entscheidet, kann sich am Sonntagmorgen noch bis eine Stunde vor dem Start direkt am Infozelt vor Ort nachmelden.',
                explain: {
                  en: 'Even though online sign-up ended yesterday, spontaneous runners can still register on site at the info tent on Sunday morning up to one hour before the start. Statement is Falsch.',
                  ne: 'अनलाइन दर्ता हिजै सकिए पनि आइतबार बिहान दौड सुरु हुनु एक घण्टाअघिसम्म इन्फो टेन्टमा नाम दर्ता गर्न मिल्छ। त्यसैले Falsch हुन्छ।',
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
          prompt: 'Wie lange wohnt Lakshmi schon in Schwerin?',
          options: [
            { key: 'a', label: 'a', text: 'Seit zwei Wochen.' },
            { key: 'b', label: 'b', text: 'Seit sechs Monaten.' },
            { key: 'c', label: 'c', text: 'Seit drei Jahren.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein erster Stadtlauf am Schweriner See – trotz Wind und Nieselregen',
            subhead: 'Sportblog „Aktiv im Norden“ · von Lakshmi Shrestha · 14. Mai',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 21 Jahre alt, und lebe seit sechs Monaten in Schwerin. Früher bin ich fast nie gejoggt – ich bin nur jeden Tag mit dem Fahrrad zur Sprachschule gefahren. Als mein Freund Jonah mir im März vom Schweriner Stadtlauf erzählte, wollte ich mich zuerst nicht anmelden, weil ich dachte, dass ich viel zu langsam bin. Aber Jonah hat mir versprochen, dass wir dreimal pro Woche ganz entspannt zusammen trainieren.',
                marks: [
                  ['seit sechs Monaten', 'clue'],
                  ['wollte ich mich zuerst nicht anmelden, weil ich dachte, dass ich viel zu langsam bin.', 'answer'],
                ],
              },
              {
                de: 'Am Anfang war vor allem das norddeutsche Aprilwetter eine große Herausforderung für mich: Um zehn Uhr schien noch die Sonne, und zwanzig Minuten später kamen kalter Wind und Nieselregen. Zuerst bin ich bei Regen immer zu Hause geblieben. Doch dann gab mir meine Nachbarin Frau Lenz einen praktischen Tipp: Statt einer schweren Winterjacke soll man lieber mehrere dünne Schichten und eine leichte Regenjacke anziehen. Seitdem macht mir das Laufen sogar bei kühlem Wetter Spaß!',
                marks: [
                  ['bei Regen immer zu Hause geblieben', 'trap'],
                  ['Statt einer schweren Winterjacke', 'trap'],
                  ['lieber mehrere dünne Schichten und eine leichte Regenjacke anziehen.', 'answer'],
                ],
              },
              {
                de: 'Am Sonntagmorgen beim Stadtlauf waren es 12 Grad und es wehte ein frischer Wind vom See. Eine Stunde vor dem Start habe ich im Schlossgarten meine Startnummer mit dem kleinen Zeitmess-Chip für den Schuh abgeholt. Danach habe ich meine Sporttasche mit einem warmen, trockenen Pullover kostenlos im Gepäckzelt abgegeben, damit ich nach dem Ziel nicht friere.',
                marks: [
                  ['Startnummer mit dem kleinen Zeitmess-Chip', 'trap'],
                  ['meine Sporttasche mit einem warmen, trockenen Pullover kostenlos im Gepäckzelt abgegeben', 'answer'],
                ],
              },
              {
                de: 'Auf den ersten drei Kilometern am Seeufer entlang bin ich leider etwas zu schnell losgelaufen, und plötzlich wurden meine Beine ganz schwer. Zum Glück blieb Jonah direkt neben mir, machte das Tempo langsamer und erinnerte mich daran, ruhig weiterzuatmen. Ab Kilometer vier standen viele Zuschauer mit bunten Regenschirmen am Weg und klatschten laut – das gab mir wieder richtig viel Energie!',
                marks: [
                  ['wurden meine Beine ganz schwer.', 'clue'],
                  ['Zum Glück blieb Jonah direkt neben mir, machte das Tempo langsamer und erinnerte mich daran, ruhig weiterzuatmen.', 'answer'],
                ],
              },
              {
                de: 'Nach genau 34 Minuten liefen wir zusammen lachend über die Ziellinie! Sofort bekamen wir eine glänzende Medaille, heißen Früchtetee und eine reife Banane. Ich war natürlich nicht die Schnellste, aber ich bin riesig stolz auf meine ersten fünf Kilometer. Nächsten Herbst möchte ich sogar die Zehn-Kilometer-Strecke beim Stadtlauf versuchen – und nächstes Wochenende leihe ich mir am See erst einmal ein Fahrrad für eine gemütliche Ausfahrt!',
                marks: [
                  ['eine glänzende Medaille, heißen Früchtetee und eine reife Banane.', 'clue'],
                  ['Nächsten Herbst möchte ich sogar die Zehn-Kilometer-Strecke beim Stadtlauf versuchen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum wollte sich Lakshmi am Anfang nicht für den Stadtlauf anmelden?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie dachte, dass sie zu langsam ist.' },
              { key: 'b', label: 'b', text: 'Weil die Anmeldung zu viel Geld gekostet hat.' },
              { key: 'c', label: 'c', text: 'Weil ihr Fahrrad kaputt war.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Anfangszweifel-Prüfung',
              en: 'Initial hesitation reason check',
              ne: 'सुरुको हिचकिचाहटको कारण जाँच',
            },
            evidence: 'wollte ich mich zuerst nicht anmelden, weil ich dachte, dass ich viel zu langsam bin.',
            explain: {
              en: 'Lakshmi had barely jogged before and first hesitated because she thought she was way too slow ("viel zu langsam", a).',
              ne: 'लक्ष्मी पहिले खासै नदौडिएकाले आफू धेरै ढिलो ("viel zu langsam") छु होला भनेर सुरुमा नाम दर्ता गर्न चाहन्नथिन् (a)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Was hat Lakshmi geholfen, auch bei kühlem Regenwetter draußen zu laufen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie trainiert bei Regen jetzt nur noch zu Hause.' },
              { key: 'b', label: 'b', text: 'Sie zieht beim Joggen immer eine dicke Winterjacke an.' },
              { key: 'c', label: 'c', text: 'Sie trägt mehrere dünne Schichten und eine leichte Regenjacke.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Früher-vs.-Jetzt-Kleidungs-Falle',
              en: 'Old habit vs. neighbor’s gear tip trap',
              ne: 'पुरानो बानी र छिमेकीको सुझावबीचको जाल',
            },
            evidence: 'Statt einer schweren Winterjacke soll man lieber mehrere dünne Schichten und eine leichte Regenjacke anziehen.',
            explain: {
              en: 'At first she stayed home, and her neighbor advised against a heavy winter jacket. Wearing several thin layers plus a light rain jacket solved the problem (c).',
              ne: 'सुरुमा उनी घरमै बस्थिन् र बाक्लो ज्याकेट नलगाउन सल्लाह पाइन्। धेरै पातला तह र हल्का रेन ज्याकेट लगाउने उपायले चिसोमा पनि दौडिन सजिलो भयो (c)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was hat Lakshmi vor dem Start im Gepäckzelt abgegeben?',
            options: [
              { key: 'a', label: 'a', text: 'Ihren Zeitmess-Chip für den Schuh.' },
              { key: 'b', label: 'b', text: 'Ihre Sporttasche mit einem trockenen Pullover.' },
              { key: 'c', label: 'c', text: 'Einen bunten Regenschirm.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gegenstands-Verwechslung im 3. Absatz',
              en: 'Item-swap check in paragraph 3',
              ne: 'तेस्रो अनुच्छेदका सामान झुक्किने जाल',
            },
            evidence: 'Danach habe ich meine Sporttasche mit einem warmen, trockenen Pullover kostenlos im Gepäckzelt abgegeben',
            explain: {
              en: 'The timing chip goes on her shoe, and umbrellas belonged to spectators. At the baggage tent she dropped off her sports bag with a warm, dry sweater inside (b).',
              ne: 'टाइमिङ चिप जुत्तामा राखिन्छ र छाता दर्शकहरूको थियो। उनले झोला राख्ने टेन्टमा तातो सुक्खा स्वेटर भएको स्पोर्ट्स ब्याग राखिन् (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was ist während des Laufs nach drei Kilometern passiert?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi war erschöpft, aber Jonah wurde langsamer und half ihr.' },
              { key: 'b', label: 'b', text: 'Lakshmi musste wegen starken Regens leider aufhören.' },
              { key: 'c', label: 'c', text: 'Jonah lief allein voraus und wartete im Ziel.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Teamhilfe-Prüfung',
              en: 'Pacing-support detail check',
              ne: 'साथीको सहयोगको विवरण जाँच',
            },
            evidence: 'Zum Glück blieb Jonah direkt neben mir, machte das Tempo langsamer und erinnerte mich daran, ruhig weiterzuatmen.',
            explain: {
              en: 'Her legs got heavy after starting too fast, so Jonah stayed right beside her, slowed the pace down, and reminded her to breathe steadily (a).',
              ne: 'सुरुमा अलि छिटो दौडिँदा उनका खुट्टा भारी भए, तर योनाह छेउमै बसेर गति कम गरी शान्त भएर सास फेर्न सघाए (a)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was möchte Lakshmi im nächsten Herbst ausprobieren?',
            options: [
              { key: 'a', label: 'a', text: 'Sie möchte als Helferin Tee und Bananen verteilen.' },
              { key: 'b', label: 'b', text: 'Sie möchte einen neuen Schwimmkurs im See machen.' },
              { key: 'c', label: 'c', text: 'Sie möchte beim Stadtlauf zehn Kilometer laufen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zukunftsplan-Prüfung (nächstes Wochenende vs. nächster Herbst)',
              en: 'Timeframe check (next weekend vs. next autumn)',
              ne: 'समयको फरक (अर्को हप्ता बनाम अर्को शरद ऋतु)',
            },
            evidence: 'Nächsten Herbst möchte ich sogar die Zehn-Kilometer-Strecke beim Stadtlauf versuchen',
            explain: {
              en: 'Next weekend is for renting a bike, whereas next autumn she plans to try the 10-kilometer route at the city run (c).',
              ne: 'अर्को हप्ता साइकल भाडामा लिने योजना छ, तर अर्को शरद ऋतुमा उनी सहर दौडको १० किलोमिटर दूरी दौडिन चाहन्छिन् (c)।',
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
          'Lesen Sie den Aushang im Sportverein Nord Schwerin und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann können Mitglieder persönlich ins Vereinsbüro kommen?',
          options: [
            { key: 'a', label: 'a', text: 'Am Montag, Dienstag und Donnerstag von 15:00 bis 19:00 Uhr.' },
            { key: 'b', label: 'b', text: 'Am Mittwoch und Freitag von 15:00 bis 19:00 Uhr.' },
            { key: 'c', label: 'c', text: 'Jeden Morgen ab 7:00 Uhr.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Sportverein Nord Schwerin · Aushang für Hallenzeiten, Kurse & Wetterregeln',
            subhead: 'Sportanlage Nordring 18 · Vereinsbüro: Mo, Di & Do 15:00–19:00 Uhr · Mi & Fr geschlossen',
            paragraphs: [
              {
                de: 'Sporthalle A (Erdgeschoss): Ballsport & Mannschaftstraining – Montag und Mittwoch 18:00–20:30 Uhr Volleyball und Basketball; Samstag 10:00–13:00 Uhr offenes Familienspiel. Wichtig: Die Halle darf ausschließlich mit sauberen Hallenschuhen mit heller Sohle betreten werden – Straßenschuhe bleiben bitte in der Umkleide!',
                marks: [
                  ['ausschließlich mit sauberen Hallenschuhen mit heller Sohle betreten werden', 'answer'],
                  ['Straßenschuhe bleiben bitte in der Umkleide!', 'trap'],
                ],
              },
              {
                de: 'Gymnastikraum B (1. Stock): Yoga, Pilates & Rückentraining – Dienstag 18:00–19:15 Uhr Yoga für Anfänger (zurzeit voll!), Donnerstag 19:30–20:45 Uhr Yoga für alle Stufen (noch freie Plätze). Eigene Yogamatten können mitgebracht werden; saubere Leihmatten gibt es kostenlos im Schrank neben der Tür.',
                marks: [
                  ['Dienstag 18:00–19:15 Uhr Yoga für Anfänger (zurzeit voll!)', 'trap'],
                  ['saubere Leihmatten gibt es kostenlos im Schrank neben der Tür.', 'answer'],
                ],
              },
              {
                de: 'Außenplatz & Laufbahn (hinter dem Gebäude): Leichtathletik und Lauftraining täglich von 7:00 bis 21:00 Uhr für Mitglieder geöffnet. Wetterregel: Bei leichtem Regen findet das Lauftraining draußen wie geplant statt. Bei Gewitter, Sturm oder starkem Hagel muss der Außenplatz sofort verlassen werden – das Training zieht dann automatisch in Gymnastikraum B um.',
                marks: [
                  ['Bei leichtem Regen findet das Lauftraining draußen wie geplant statt.', 'trap'],
                  ['Bei Gewitter, Sturm oder starkem Hagel muss der Außenplatz sofort verlassen werden – das Training zieht dann automatisch in Gymnastikraum B um.', 'answer'],
                ],
              },
              {
                de: 'Kooperation mit dem Hallenbad am See (Seeuferstraße 5): Alle Mitglieder des Sportvereins Nord zahlen gegen Vorlage ihres Mitgliedsausweises nur 3,00 Euro statt 5,00 Euro für die Einzelkarte. Achtung: Jeden Mittwoch von 17:00 bis 19:00 Uhr sind zwei Bahnen im Sportbecken ausschließlich für unseren Verein reserviert!',
                marks: [
                  ['nur 3,00 Euro statt 5,00 Euro für die Einzelkarte.', 'clue'],
                ],
              },
              {
                de: 'Umkleiden, Duschen & Schließfächer (Untergeschoss): Für die Schließfächer benötigen Sie eine 1-Euro-Münze als Pfand (Geldscheine und EC-Karten funktionieren an den Schlössern nicht). Bitte lassen Sie keine Wertsachen offen in der Umkleide liegen. Der Verein übernimmt bei Diebstahl keine Haftung.',
                marks: [
                  ['Für die Schließfächer benötigen Sie eine 1-Euro-Münze als Pfand', 'answer'],
                  ['(Geldscheine und EC-Karten funktionieren an den Schlössern nicht)', 'trap'],
                ],
              },
              {
                de: 'Probetraining & Kurswechsel: Interessierte Gäste dürfen bis zu zweimal kostenlos an einem Probetraining teilnehmen – eine kurze Anmeldung per E-Mail genügt. Wer innerhalb des Vereins in eine andere Kursgruppe wechseln möchte, meldet sich bitte mindestens drei Tage vorher im Vereinsbüro bei Frau Becker (persönlich oder per E-Mail).',
                marks: [
                  ['bis zu zweimal kostenlos an einem Probetraining teilnehmen', 'trap'],
                  ['meldet sich bitte mindestens drei Tage vorher im Vereinsbüro bei Frau Becker (persönlich oder per E-Mail).', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten am Montagabend in Sporthalle A Volleyball spielen. Was müssen Sie beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie dürfen mit normalen Straßenschuhen in die Halle gehen.' },
              { key: 'b', label: 'b', text: 'Sie brauchen saubere Hallenschuhe mit heller Sohle.' },
              { key: 'c', label: 'c', text: 'Sie müssen unbedingt eine eigene Sportmatte mitbringen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Schuhregel-Prüfung (Hallenschuhe vs. Straßenschuhe)',
              en: 'Indoor-shoe sole rule check',
              ne: 'हलमा लगाउने जुत्ताको नियम जाँच',
            },
            evidence: 'Die Halle darf ausschließlich mit sauberen Hallenschuhen mit heller Sohle betreten werden – Straßenschuhe bleiben bitte in der Umkleide!',
            explain: {
              en: 'Street shoes must stay in the locker room; you may only enter Sporthalle A wearing clean indoor shoes with light-colored soles (b).',
              ne: 'बाहिर हिँड्ने जुत्ता चेन्जिङ रुममै राख्नुपर्छ; हल A भित्र सेतो वा हल्का सोल भएको सफा इनडोर जुत्ता मात्र लगाउन पाइन्छ (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten den Yogakurs besuchen, haben aber keine eigene Matte. Was steht auf dem Aushang?',
            options: [
              { key: 'a', label: 'a', text: 'Ohne eigene Matte können Sie leider nicht teilnehmen.' },
              { key: 'b', label: 'b', text: 'Eine Leihmatte kostet 3,00 Euro im Vereinsbüro.' },
              { key: 'c', label: 'c', text: 'Sie können kostenlos eine Leihmatte aus dem Schrank nehmen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Preis-Querverweis-Falle (3 € ist fürs Hallenbad, nicht Matten)',
              en: 'Cross-paragraph price trap (3 € is pool entry)',
              ne: 'अर्को अनुच्छेदको शुल्क (३ युरो स्विमिङको) मिसाउने जाल',
            },
            evidence: 'saubere Leihmatten gibt es kostenlos im Schrank neben der Tür.',
            explain: {
              en: '3 euros is the discounted swimming pool entry in paragraph 4. Clean loaner yoga mats are free in the cabinet next to the door (c).',
              ne: '३ युरो त अनुच्छेद ४ को स्विमिङ पुलको छुट टिकट हो। योगका लागि सफा म्याट ढोकाछेउको दराजमा निःशुल्क ("kostenlos") पाइन्छ (c)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was passiert mit dem Lauftraining auf dem Außenplatz, wenn ein Gewitter kommt?',
            options: [
              { key: 'a', label: 'a', text: 'Das Training zieht in Gymnastikraum B um.' },
              { key: 'b', label: 'b', text: 'Das Training läuft draußen ganz normal weiter.' },
              { key: 'c', label: 'c', text: 'Das Training wird auf das nächste Wochenende verschoben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wetterregel-Unterscheidung (Leichter Regen vs. Gewitter)',
              en: 'Light-rain vs. thunderstorm rule trap',
              ne: 'हल्का पानी र चट्याङ-हुरीको फरक नियम जाल',
            },
            evidence: 'Bei Gewitter, Sturm oder starkem Hagel muss der Außenplatz sofort verlassen werden – das Training zieht dann automatisch in Gymnastikraum B um.',
            explain: {
              en: 'Running continues outside in light rain, but during a thunderstorm, storm, or heavy hail everyone leaves the field immediately and moves to Gymnastikraum B (a).',
              ne: 'हल्का पानीमा दौड बाहिरै चल्छ, तर चट्याङ, हुरी वा असिना पर्दा तुरुन्त मैदान छोडेर तालिम जिम्नास्टिक कोठा B मा सर्छ (a)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Was brauchen Sie für ein Schließfach in der Umkleide im Untergeschoss?',
            options: [
              { key: 'a', label: 'a', text: 'Ihren Mitgliedsausweis vom Sportverein.' },
              { key: 'b', label: 'b', text: 'Eine 1-Euro-Münze als Pfand.' },
              { key: 'c', label: 'c', text: 'Eine EC-Karte für das Schloss.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Klammer-Verbot („EC-Karten funktionieren nicht“)',
              en: 'Bracketed payment-restriction trap',
              ne: 'कोष्ठकभित्रको प्रतिबन्ध ("कार्ड चल्दैन") जाल',
            },
            evidence: 'Für die Schließfächer benötigen Sie eine 1-Euro-Münze als Pfand (Geldscheine und EC-Karten funktionieren an den Schlössern nicht).',
            explain: {
              en: 'The notice explicitly says banknotes and debit cards do not work in the locker locks — you need a 1-euro coin deposit (b).',
              ne: 'सूचनामा लकरमा नोट र EC-कार्ड चल्दैन भनेर स्पष्ट लेखिएको छ — धरौटीको रूपमा १ युरोको सिक्का चाहिन्छ (b)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie sind schon Mitglied und wollen in eine andere Kursgruppe wechseln. Was müssen Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen zuerst zweimal zum Probetraining gehen.' },
              { key: 'b', label: 'b', text: 'Sie kommen einfach ohne Bescheid zur neuen Gruppe.' },
              { key: 'c', label: 'c', text: 'Sie melden sich mindestens drei Tage vorher bei Frau Becker.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gast-vs.-Mitglied-Regel (Probetraining vs. Kurswechsel)',
              en: 'Guest trial vs. member group-switch rule',
              ne: 'नयाँ पाहुना र पुरानो सदस्यको फरक नियम जाल',
            },
            evidence: 'Wer innerhalb des Vereins in eine andere Kursgruppe wechseln möchte, meldet sich bitte mindestens drei Tage vorher im Vereinsbüro bei Frau Becker (persönlich oder per E-Mail).',
            explain: {
              en: 'The free trial sessions are for guests. Existing members switching groups must notify Frau Becker at the club office at least three days in advance (c).',
              ne: 'निःशुल्क ट्रायल त नयाँ पाहुनाका लागि हो। पहिल्यै सदस्य भएकाले समूह फेर्न कम्तीमा तीन दिनअघि फ्राउ बेकरलाई खबर गर्नुपर्छ (c)।',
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
          prompt: 'Warum schreibt Frau Becker diese E-Mail an Frau Shrestha?',
          options: [
            { key: 'a', label: 'a', text: 'Sie bestätigt den Wechsel in die Donnerstagsgruppe und gibt wichtige Hinweise.' },
            { key: 'b', label: 'b', text: 'Sie sagt alle Yogakurse für den Mai ab.' },
            { key: 'c', label: 'c', text: 'Sie fragt nach einem neuen Foto für den Mitgliedsausweis.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihr Kurswechsel beim Sportverein Nord: Yoga am Donnerstagabend',
            subhead: 'Von: becker@sportverein-nord-schwerin.de · An: Lakshmi Shrestha',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihre Nachricht! Wir haben Ihren neuen Schichtplan gut verstanden und Sie ab sofort aus der Dienstagsgruppe abgemeldet. Ab nächstem Donnerstag, dem 22. Mai, sind Sie fest in unserer Yogagruppe am Donnerstagabend (19:30 bis 20:45 Uhr) eingetragen. Der Kurswechsel innerhalb unseres Vereins ist für Sie selbstverständlich völlig kostenlos – Ihr monatlicher Mitgliedsbeitrag bleibt genau gleich.',
                marks: [
                  ['Ab nächstem Donnerstag, dem 22. Mai, sind Sie fest in unserer Yogagruppe am Donnerstagabend (19:30 bis 20:45 Uhr) eingetragen.', 'clue'],
                  ['Der Kurswechsel innerhalb unseres Vereins ist für Sie selbstverständlich völlig kostenlos – Ihr monatlicher Mitgliedsbeitrag bleibt genau gleich.', 'answer'],
                ],
              },
              {
                de: 'Die Donnerstagsgruppe wird von unserer Trainerin Frau Sommer geleitet und findet normalerweise im Gymnastikraum B im ersten Stock statt. Eine kleine Ausnahme gibt es aber in Ihrer ersten Woche: Am Donnerstag, dem 22. Mai, wird im ersten Stock der Boden neu lackiert. Deshalb trifft sich die Gruppe an diesem einen Abend ausnahmsweise im großen Seminarraum im Erdgeschoss – ab dem 29. Mai sind wir dann wieder oben in Raum B.',
                marks: [
                  ['normalerweise im Gymnastikraum B im ersten Stock statt.', 'trap'],
                  ['Am Donnerstag, dem 22. Mai, wird im ersten Stock der Boden neu lackiert. Deshalb trifft sich die Gruppe an diesem einen Abend ausnahmsweise im großen Seminarraum im Erdgeschoss', 'answer'],
                ],
              },
              {
                de: 'Bitte bringen Sie bequeme Sportkleidung, warme Socken für die Entspannung am Ende und eine Trinkflasche aus Plastik oder Metall mit – Glasflaschen sind in den Trainingsräumen aus Sicherheitsgründen nicht erlaubt. Eine eigene Matte müssen Sie nicht kaufen, weil im Trainingsraum genügend saubere Matten bereitliegen.',
                marks: [
                  ['warme Socken für die Entspannung am Ende', 'trap'],
                  ['Glasflaschen sind in den Trainingsräumen aus Sicherheitsgründen nicht erlaubt.', 'answer'],
                  ['Eine eigene Matte müssen Sie nicht kaufen', 'clue'],
                ],
              },
              {
                de: 'Außerdem noch eine schöne Info zum Sommerwetter: Wenn es im Juni abends trocken und über 20 Grad warm ist, verlegt Frau Sommer den Yogakurs manchmal nach draußen auf unsere grüne Wiese hinter der Halle. Eine kurze Info dazu schicken wir dann immer donnerstags bis 15:00 Uhr in unsere Vereins-App. Falls Sie noch Fragen haben, schreiben Sie mir gern! Mit freundlichen Grüßen, Sabine Becker · Sportverein Nord Schwerin',
                marks: [
                  ['Wenn es im Juni abends trocken und über 20 Grad warm ist, verlegt Frau Sommer den Yogakurs manchmal nach draußen auf unsere grüne Wiese hinter der Halle.', 'answer'],
                  ['Eine kurze Info dazu schicken wir dann immer donnerstags bis 15:00 Uhr in unsere Vereins-App.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was ändert sich für Frau Shrestha bei den Kosten durch den Kurswechsel?',
            options: [
              { key: 'a', label: 'a', text: 'Sie muss einmalig 10 Euro für die Änderung bezahlen.' },
              { key: 'b', label: 'b', text: 'Ihr monatlicher Beitrag wird etwas höher.' },
              { key: 'c', label: 'c', text: 'Nichts – der Kurswechsel ist kostenlos und der Beitrag bleibt gleich.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kostenfreiheit-Prüfung',
              en: 'Zero-fee transfer confirmation',
              ne: 'निःशुल्क समूह परिवर्तनको पुष्टि',
            },
            evidence: 'Der Kurswechsel innerhalb unseres Vereins ist für Sie selbstverständlich völlig kostenlos – Ihr monatlicher Mitgliedsbeitrag bleibt genau gleich.',
            explain: {
              en: 'Frau Becker explicitly states that switching groups within the club is completely free ("völlig kostenlos") and the monthly fee stays unchanged (c).',
              ne: 'फ्राउ बेकरले क्लबभित्रै समूह बदल्न पूरै निःशुल्क ("völlig kostenlos") भएको र मासिक शुल्क उही रहने स्पष्ट लेखेकी छिन् (c)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wo findet der Yogakurs am Donnerstag, dem 22. Mai, statt?',
            options: [
              { key: 'a', label: 'a', text: 'Im großen Seminarraum im Erdgeschoss.' },
              { key: 'b', label: 'b', text: 'Im Gymnastikraum B im ersten Stock.' },
              { key: 'c', label: 'c', text: 'Auf der grünen Wiese hinter der Halle.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Normalfall-vs.-Ausnahme-Falle (22. Mai vs. 29. Mai)',
              en: 'Regular room vs. one-night exception trap',
              ne: 'सामान्य कोठा र २२ मेको विशेष अपवादको जाल',
            },
            evidence: 'Am Donnerstag, dem 22. Mai, wird im ersten Stock der Boden neu lackiert. Deshalb trifft sich die Gruppe an diesem einen Abend ausnahmsweise im großen Seminarraum im Erdgeschoss',
            explain: {
              en: 'Normally yoga is in Room B on the first floor, but on 22 May the floor is being refinished, so that evening the group meets in the large seminar room on the ground floor (a).',
              ne: 'सामान्यतया कक्षा पहिलो तलाको कोठा B मा हुन्छ, तर २२ मेमा भुइँमा रङरोगन हुने भएकाले त्यस साँझ भुइँतलाको ठूलो सेमिनार कोठामा कक्षा चल्छ (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was darf Frau Shrestha NICHT mit in den Trainingsraum nehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Warme Socken für das Ende der Stunde.' },
              { key: 'b', label: 'b', text: 'Eine Trinkflasche aus Glas.' },
              { key: 'c', label: 'c', text: 'Eine Trinkflasche aus Plastik oder Metall.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Material-Verbot-Falle (Plastik/Metall ok vs. Glas verboten)',
              en: 'Allowed-vs.-banned bottle material trap',
              ne: 'प्लास्टिक-धातु चल्ने तर सिसाको बोतल निषेधको जाल',
            },
            evidence: 'Glasflaschen sind in den Trainingsräumen aus Sicherheitsgründen nicht erlaubt.',
            explain: {
              en: 'Warm socks and plastic or metal bottles are explicitly recommended, while glass bottles are forbidden for safety reasons ("nicht erlaubt", b).',
              ne: 'तातो मोजा अनि प्लास्टिक वा धातुको बोतल ल्याउन भनिएको छ, तर सुरक्षाको कारणले सिसाको बोतल निषेध ("nicht erlaubt") छ (b)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Wann verlegt die Trainerin den Yogakurs im Juni manchmal nach draußen?',
            options: [
              { key: 'a', label: 'a', text: 'Immer, egal wie das Wetter am Abend ist.' },
              { key: 'b', label: 'b', text: 'Nur am Samstagvormittag bei Sonnenschein.' },
              { key: 'c', label: 'c', text: 'Wenn es abends trocken und über 20 Grad warm ist.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Doppel-Bedingung (trocken UND über 20 Grad)',
              en: 'Two-part weather condition check',
              ne: 'दोहोरो मौसम सर्त जाँच (सुक्खा र २० डिग्रीमाथि)',
            },
            evidence: 'Wenn es im Juni abends trocken und über 20 Grad warm ist, verlegt Frau Sommer den Yogakurs manchmal nach draußen auf unsere grüne Wiese hinter der Halle.',
            explain: {
              en: 'Frau Sommer moves yoga outside to the lawn in June when the evening is both dry and warmer than 20 degrees (c).',
              ne: 'जुन महिनामा साँझ सुक्खा र २० डिग्रीभन्दा तातो हुँदा फ्राउ जोमरले कहिलेकाहीँ बाहिर हरियो चौरमा योग गराउनुहुन्छ (c)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wie erfährt Frau Shrestha, ob das Yoga draußen auf der Wiese stattfindet?',
            options: [
              { key: 'a', label: 'a', text: 'Über eine kurze Info in der Vereins-App bis Donnerstag 15:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Durch einen Brief per Post am Montag.' },
              { key: 'c', label: 'c', text: 'Sie muss erst um 19:30 Uhr im Vereinsbüro anrufen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Informationskanal- & Uhrzeit-Prüfung',
              en: 'Notification channel & cutoff-time check',
              ne: 'सूचना पाउने माध्यम र समयसीमाको जाँच',
            },
            evidence: 'Eine kurze Info dazu schicken wir dann immer donnerstags bis 15:00 Uhr in unsere Vereins-App.',
            explain: {
              en: 'The club always sends a short update in the club app ("Vereins-App") on Thursdays by 15:00 (a).',
              ne: 'क्लबले सधैँ बिहीबार दिउँसो १५:०० बजेभित्र आफ्नो क्लब एप ("Vereins-App") मा छोटो सूचना पठाउँछ (a)।',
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
          'Lesen Sie die sechs Sportkurse-Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Svenja (28) joggt nicht gern allein und sucht am Abend eine kostenlose Laufgruppe für Anfänger.',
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
        },
        documents: [
          {
            docType: 'ads',
            header: 'Sportkurse-Anzeigen (a–f): Aktiv in Schwerin bei Sonne und Regen',
            cards: [
              {
                key: 'a',
                title: 'Fahrradverleih „Seerunde“ am Zippendorfer Strand',
                de: 'Entdecken Sie den Schweriner See auf zwei Rädern! Täglich von 9:00 bis 19:00 Uhr verleihen wir moderne Tourenräder (10 Euro/Tag), Stadträder und E-Bikes. Fahrradhelm, stabiles Schloss und eine kostenlose Streckenkarte rund um den See sind immer inklusive – bei plötzlichem Regen schenken wir Ihnen sogar einen Regenponcho!',
                marks: [
                  ['verleihen wir moderne Tourenräder', 'answer'],
                  ['Fahrradhelm, stabiles Schloss und eine kostenlose Streckenkarte rund um den See sind immer inklusive', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lauftreff „Schwerin bewegt sich“ – für Einsteiger',
                de: 'Allein joggen macht keinen Spaß? Kommen Sie jeden Dienstag und Donnerstag um 18:30 Uhr zum Eingang vom Schlossgarten! Wir laufen eine lockere Fünf-Kilometer-Runde in ruhigem Tempo – perfekt für Anfängerinnen und Anfänger. Wir laufen bei fast jedem Wetter (außer Gewitter). Komplett kostenlos und ohne Voranmeldung!',
                marks: [
                  ['perfekt für Anfängerinnen und Anfänger', 'clue'],
                  ['Komplett kostenlos und ohne Voranmeldung!', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Technik-Schwimmkurs für Erwachsene (Hallenbad am See)',
                de: 'Sie können schon schwimmen, möchten aber sauberer und schneller Kraul oder Brust schwimmen? In kleinen Gruppen (maximal 8 Personen) trainieren wir jeden Mittwochabend von 19:30 bis 20:30 Uhr im warmen Sportbecken. 8 Termine kosten 72 Euro inklusive Eintritt ins Hallenbad. Anmeldung online.',
                marks: [
                  ['sauberer und schneller Kraul oder Brust schwimmen?', 'answer'],
                  ['kleinen Gruppen (maximal 8 Personen) trainieren wir jeden Mittwochabend von 19:30 bis 20:30 Uhr im warmen Sportbecken.', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Indoor-Kletterhalle „Nordwand“ – Sport bei jedem Wetter',
                de: 'Draußen regnet es? Bleiben Sie drinnen aktiv! Bouldern und Klettern auf über 600 Quadratmetern – täglich geöffnet von 10:00 bis 22:00 Uhr. Schnupperkurs für Anfänger jeden Samstag von 11:00 bis 12:30 Uhr (18 Euro inklusive Leihschuhen). Wichtiger Hinweis: Mindestalter 12 Jahre (kein Bereich für Kleinkinder!).',
                marks: [
                  ['Schnupperkurs für Anfänger jeden Samstag', 'trap'],
                  ['Mindestalter 12 Jahre (kein Bereich für Kleinkinder!).', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Fitness-Studio „Aktiv24“ in der Innenstadt',
                de: 'Wind, Kälte oder Regen? Bei uns trainieren Sie das ganze Jahr im Trockenen! Geöffnet täglich von 6:00 bis 23:00 Uhr mit modernen Laufbändern, Rudergeräten und Abendkursen (Zumba, Pilates). Studenten-Tarif: 24 Euro pro Monat – flexibel jeden Monat kündbar!',
                marks: [
                  ['Geöffnet täglich von 6:00 bis 23:00 Uhr', 'answer'],
                  ['Studenten-Tarif: 24 Euro pro Monat – flexibel jeden Monat kündbar!', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Sonntags-Wanderung „Rund um die Seen“ (Sportverein Süd)',
                de: 'Raus in die Natur! Jeden zweiten Sonntag um 9:30 Uhr starten wir am Hauptbahnhof zu einer geführten Zwölf-Kilometer-Wanderung rund um die Schweriner Seen – bei Sonne und bei leichtem Regen. Bitte feste, wasserdichte Schuhe anziehen! Beitrag: 5 Euro pro Person (Vereinsmitglieder frei), inklusive Picknickpause am See.',
                marks: [
                  ['Jeden zweiten Sonntag um 9:30 Uhr', 'answer'],
                  ['geführten Zwölf-Kilometer-Wanderung rund um die Schweriner Seen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Lakshmi und Jonah planen am Samstag eine Radtour um den Schweriner See und suchen gute Räder mit Helm und Streckenkarte.',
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
              de: 'Ausrüstungs- & Orts-Passung (Helm + Streckenkarte)',
              en: 'Bike rental with helmet & route-map match',
              ne: 'हेल्मेट र नक्सासहित साइकल भाडा मिलान',
            },
            evidence: 'Täglich von 9:00 bis 19:00 Uhr verleihen wir moderne Tourenräder (10 Euro/Tag), Stadträder und E-Bikes. Fahrradhelm, stabiles Schloss und eine kostenlose Streckenkarte rund um den See sind immer inklusive',
            explain: {
              en: 'Ad (a) is open daily including Saturdays and rents touring bikes with a helmet, lock, and free lakeside route map always included.',
              ne: 'विज्ञापन (a) शनिबारसहित दैनिक खुल्छ र त्यहाँ हेल्मेट, ताला र तालको निःशुल्क रुट नक्सासहित टुरिङ साइकल भाडामा पाइन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Herr Mansour (34) kann schon etwas schwimmen, möchte aber am Mittwochabend im warmen Hallenbad seine Technik in einer kleinen Gruppe verbessern.',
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
              de: 'Niveau-, Tag- & Gruppengröße-Treffer',
              en: 'Wednesday-evening swim technique & small-group match',
              ne: 'बुधबार साँझको पौडी सीप र सानो समूह मिलान',
            },
            evidence: 'Sie können schon schwimmen, möchten aber sauberer und schneller Kraul oder Brust schwimmen? In kleinen Gruppen (maximal 8 Personen) trainieren wir jeden Mittwochabend von 19:30 bis 20:30 Uhr im warmen Sportbecken.',
            explain: {
              en: 'Ad (c) matches all four needs: adults who can already swim, improving technique, small groups of max. 8, every Wednesday evening in the warm indoor pool.',
              ne: 'विज्ञापन (c) चारै सर्तमा मिल्छ: पहिल्यै पौडी जान्ने वयस्क, सीप सुधार्ने, बढीमा ८ जनाको सानो समूह र हरेक बुधबार साँझ तातो इनडोर पुलमा।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Familie Brandt möchte am regnerischen Samstagvormittag mit ihrem fünfjährigen Sohn in einer Halle klettern gehen.',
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
              de: 'Null-Treffer-Falle („Mindestalter 12 Jahre“)',
              en: 'No-match "0" age-limit trap (minimum age 12)',
              ne: 'कुनै नमिलेको "0" जाल (न्यूनतम उमेर १२ वर्ष)',
            },
            evidence: 'Wichtiger Hinweis: Mindestalter 12 Jahre (kein Bereich für Kleinkinder!).',
            explain: {
              en: 'Ad (d) is an indoor climbing hall with a Saturday morning beginner course, but clearly sets a minimum age of 12 ("Mindestalter 12 Jahre") — too old for a 5-year-old. So no ad matches (0).',
              ne: 'विज्ञापन (d) इनडोर क्लाइम्बिङ हल भए पनि न्यूनतम उमेर १२ वर्ष ("Mindestalter 12 Jahre") तोकिएको छ, त्यसैले ५ वर्षको छोराका लागि मिल्दैन। त्यसैले उत्तर 0 हुन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Klara studiert in Schwerin und sucht ein Fitness-Studio, in dem sie auch spätabends nach 21 Uhr trainieren und monatlich kündigen kann.',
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
              de: 'Öffnungszeit-, Studenten- & Kündigungs-Passung',
              en: 'Late-night gym, student rate & monthly cancel match',
              ne: 'राति ढिलासम्म खुल्ने, विद्यार्थी छुट र मासिक रद्द मिलान',
            },
            evidence: 'Geöffnet täglich von 6:00 bis 23:00 Uhr ... Studenten-Tarif: 24 Euro pro Monat – flexibel jeden Monat kündbar!',
            explain: {
              en: 'Ad (e) stays open daily until 23:00 (ideal after 21:00), offers a 24 € student rate, and lets Klara cancel flexibly every month.',
              ne: 'विज्ञापन (e) दैनिक राति २३:०० बजेसम्म खुल्छ, विद्यार्थीका लागि २४ युरो दर छ र हरेक महिना सजिलै रद्द गर्न मिल्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Bastian hat nur am Sonntag frei und möchte in einer geführten Gruppe eine längere Wanderung in der Natur machen.',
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
              de: 'Sonntags- & Gruppenwanderung-Passung',
              en: 'Sunday guided nature-hike match',
              ne: 'आइतबारको निर्देशित प्रकृति पैदलयात्रा मिलान',
            },
            evidence: 'Jeden zweiten Sonntag um 9:30 Uhr starten wir am Hauptbahnhof zu einer geführten Zwölf-Kilometer-Wanderung rund um die Schweriner Seen',
            explain: {
              en: 'Ad (f) offers a guided 12-kilometer nature walk around the lakes every second Sunday morning starting at 9:30.',
              ne: 'विज्ञापन (f) मा हरेक दोस्रो आइतबार बिहान ९:३० बजे ताल वरिपरि १२ किमिको निर्देशित पैदलयात्रा गरिन्छ।',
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
          'Sie wollten heute Nachmittag mit Ihrem Freund Jonah im Park joggen gehen. Aber es regnet sehr stark und stürmt draußen. Schreiben Sie eine SMS an Jonah (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, warum Sie heute nicht joggen gehen können.',
            en: 'Write why you cannot go jogging today.',
            ne: 'तपाईं आज किन जोगिङ जान सक्नुहुन्न भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie vor, stattdessen morgen früh zusammen zu laufen.',
            en: 'Suggest running together tomorrow morning instead.',
            ne: 'आजको सट्टा भोलि बिहान सँगै दौडिने प्रस्ताव गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie eine konkrete Uhrzeit und einen Treffpunkt.',
            en: 'Give a concrete time and meeting spot.',
            ne: 'भेट्ने ठोस समय र ठाउँ लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: heavy rain as the reason, proposing tomorrow morning instead, and both an exact time and meeting spot.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: भारी वर्षाको कारण, भोलि बिहान दौडिने प्रस्ताव, अनि भेट्ने निश्चित समय र ठाउँ दुवै।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use warm informal SMS tone for a friend ("Hallo Jonah,", "Passt es dir ...?", "LG Lakshmi").',
            ne: 'साथीलाई मिल्ने स्वाभाविक अनौपचारिक SMS शैली ("Hallo Jonah,", "Passt es dir ...?", "LG Lakshmi") चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Keep the verb at the end after "weil" ("regnet und stürmt"), use clear time/place phrases, and aim for ~30–35 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा ("regnet und stürmt") राख्नुहोस्, समय र ठाउँ स्पष्ट लेख्नुहोस्, अनि करिब ३०–३५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Jonah,\nich kann heute leider nicht joggen gehen, weil es draußen sehr stark regnet und stürmt. Wollen wir stattdessen morgen früh laufen? Passt es dir um 8 Uhr am Eingang vom Schlossgarten?\nLG Lakshmi',
          marks: [
            ['Hallo Jonah,', 'clue'],
            ['weil es draußen sehr stark regnet und stürmt.', 'answer'],
            ['Wollen wir stattdessen morgen früh laufen?', 'answer'],
            ['um 8 Uhr am Eingang vom Schlossgarten?', 'answer'],
            ['LG Lakshmi', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (35 words): Natural friendly SMS style, clean verb-final word order after "weil", clear proposal for tomorrow morning, and both an exact clock time (8:00) and concrete meeting point (Schlossgarten entrance).',
            ne: 'पूरा १०/१० (३५ शब्द): साथीलाई मिल्ने स्वाभाविक SMS शैली, "weil" पछि क्रिया अन्त्यमा, भोलि बिहान दौडिने स्पष्ट प्रस्ताव, अनि भेट्ने समय (८ बजे) र ठाउँ (पार्कको मूल ढोका) दुवै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Jonah,\nich kann heute nicht joggen, weil es regnet stark draußen. Wir können morgen zusammen laufen gehen.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Jonah,', 'trap'],
            ['weil es regnet stark draußen.', 'trap'],
            ['morgen zusammen laufen gehen.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (22 words): Uses overly formal greeting and closing for a friend, puts the verb in the wrong spot after "weil" ("regnet" belongs at the end), leaves out "morgen früh" (morning), skips both clock time and meeting spot, and forgets her name.',
            ne: '६,५/१० मा झर्छ (२२ शब्द): साथीलाई धेरै औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, "भोलि बिहान" स्पष्ट गरेन, भेट्ने समय र ठाउँ दुवै छुटायो अनि आफ्नो नाम लेखेन।',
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
          'Sie besuchen dienstags den Yogakurs beim Sportverein Nord. Wegen eines neuen Schichtplans bei der Arbeit können Sie am Dienstag nicht mehr kommen. Schreiben Sie eine E-Mail an Frau Becker vom Sportverein Nord (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Erklären Sie, warum Sie dienstags nicht mehr zum Yogakurs kommen können.',
            en: 'Explain why you can no longer come to the yoga class on Tuesdays.',
            ne: 'मङ्गलबार अब योग क्लास आउन नसक्नुको कारण लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie darum, in die Gruppe am Donnerstagabend zu wechseln.',
            en: 'Ask to switch into the Thursday evening group.',
            ne: 'बिहीबार साँझको समूहमा सर्न अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob dort noch ein Platz frei ist und ob der Wechsel etwas kostet.',
            en: 'Ask whether a spot is still free there and whether switching costs anything.',
            ne: 'त्यहाँ अझै सिट खाली छ कि छैन र समूह बदल्दा शुल्क लाग्छ कि लाग्दैन भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Include every detail: new shift schedule as the reason, clear request to switch to Thursday evening, and both questions (free spot + cost).',
            ne: 'सबै बुँदा स्पष्ट समेट्नुहोस्: नयाँ सिफ्ट तालिकाको कारण, बिहीबार साँझको समूहमा सर्ने अनुरोध, अनि खाली सिट र शुल्कबारे दुवै प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite formal "Sie" throughout: "Sehr geehrte Frau Becker," + capital "Sie" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" राख्नुहोस्: "Sehr geehrte Frau Becker," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use clean verb-final clauses with "weil" and "ob" ("ob noch ein Platz frei ist und ob das etwas kostet") and stay around 42–50 words.',
            ne: '"weil" र "ob" पछि क्रिया अन्त्यमा ("ob noch ein Platz frei ist und ob das etwas kostet") राख्नुहोस् र करिब ४२–५० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Becker,\n\nich kann dienstags leider nicht mehr zum Yogakurs kommen, weil ich einen neuen Schichtplan habe. Darf ich in die Gruppe am Donnerstagabend wechseln? Könnten Sie mir bitte sagen, ob noch ein Platz frei ist und ob der Wechsel etwas kostet?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Becker,', 'clue'],
            ['weil ich einen neuen Schichtplan habe.', 'answer'],
            ['in die Gruppe am Donnerstagabend wechseln?', 'answer'],
            ['ob noch ein Platz frei ist und ob der Wechsel etwas kostet?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (49 words): Consistent formal "Sie" tone with full-name closing, clear shift-schedule reason in verb-final "weil"-clause, polite request to switch to Thursday evening, and both indirect "ob"-questions cleanly built.',
            ne: 'पूरा १०/१० (४९ शब्द): पूरा नामसहित सफा औपचारिक "Sie" शैली, "weil" सहित स्पष्ट सिफ्ट तालिकाको कारण, बिहीबार साँझको समूहमा सर्ने विनम्र अनुरोध, अनि खाली सिट र शुल्क दुवै सोध्ने शुद्ध "ob"-वाक्य छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Becker,\n\nich arbeite jetzt dienstags abends und kann nicht mehr kommen. Hast du am Donnerstag noch einen Platz im Yogakurs für mich?\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau Becker,', 'trap'],
            ['ich arbeite jetzt dienstags abends', 'clue'],
            ['Hast du am Donnerstag noch einen Platz', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (26 words): Mixes "Frau Becker" with informal "Hast du" and "Tschüss", leaves out the new shift schedule, does not ask explicitly to switch groups, completely forgets the cost question, and omits her surname.',
            ne: '६,५/१० मा झर्छ (२६ शब्द): "Frau Becker" सँग अनौपचारिक "Hast du" र "Tschüss" मिसायो, नयाँ सिफ्ट तालिका खुलाएन, समूह फेर्ने स्पष्ट अनुरोध गरेन, शुल्कबारे प्रश्न पूरै छुटायो र थर लेखेन।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Sport, Bewegung & Wetter“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Sport, Bewegung & Wetter',
        cards: [
          {
            head: 'Karte 1 · Lieblingssport',
            prompt: 'Sportart / Verein / wie oft',
            cue: 'Was ist Ihr Lieblingssport und wie oft machen Sie ihn?',
          },
          {
            head: 'Karte 2 · Wetter & draußen sein',
            prompt: 'Sonne / Regen / frische Luft',
            cue: 'Bei welchem Wetter gehen Sie am liebsten draußen spazieren oder joggen?',
          },
          {
            head: 'Karte 3 · Fahrrad fahren',
            prompt: 'Radweg / See / Alltag',
            cue: 'Fahren Sie gern Fahrrad? Wohin fahren Sie meistens?',
          },
          {
            head: 'Karte 4 · Schwimmbad / Park',
            prompt: 'Hallenbad / Schlossgarten / Freizeit',
            cue: 'Gehen Sie lieber ins Schwimmbad oder in den Park?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Hallo! Ich fange gern mit der ersten Karte an: Was ist Ihr Lieblingssport und wie oft trainieren Sie?',
            en: 'Hello! I’ll start with the first card: What is your favorite sport and how often do you work out?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: तपाईंलाई सबैभन्दा मन पर्ने खेल कुन हो र हप्तामा कति पटक गर्नुहुन्छ?',
          },
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Und fahren Sie gern Fahrrad? Wohin fahren Sie am Wochenende meistens mit dem Rad?',
            en: 'And do you like riding a bike? Where do you usually cycle on the weekend?',
            ne: 'अनि तपाईंलाई साइकल चलाउन मन पर्छ? शनिबार-आइतबार साइकलमा धेरैजसो कता जानुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Guten Tag! Ich beginne mit Karte 1: Was ist Ihr Lieblingssport und wie oft machen Sie ihn?',
            marks: [
              ['Was ist Ihr Lieblingssport und wie oft machen Sie ihn?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Lieblingssport ist Yoga, und seit diesem Frühling jogge ich auch sehr gern. Ich mache ungefähr dreimal pro Woche Sport, weil ich mich danach viel fitter fühle. Und Sie – bei welchem Wetter sind Sie am liebsten draußen?',
            marks: [
              ['Mein Lieblingssport ist Yoga', 'answer'],
              ['weil ich mich danach viel fitter fühle.', 'answer'],
              ['bei welchem Wetter sind Sie am liebsten draußen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Am liebsten bin ich draußen, wenn es sonnig und ungefähr zwanzig Grad warm ist, aber bei leichtem Regen jogge ich mit Regenjacke auch gern! Fahren Sie eigentlich gern Fahrrad?',
            marks: [
              ['Fahren Sie eigentlich gern Fahrrad?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, sehr gern! Unter der Woche fahre ich jeden Tag mit dem Rad zur Sprachschule, und am Wochenende mache ich gern kleine Touren rund um den See. Und gehen Sie in Ihrer Freizeit lieber ins Schwimmbad oder in den Park?',
            marks: [
              ['jeden Tag mit dem Rad zur Sprachschule', 'answer'],
              ['kleine Touren rund um den See.', 'clue'],
              ['gehen Sie in Ihrer Freizeit lieber ins Schwimmbad oder in den Park?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Das hängt ganz vom Wetter ab! Im Sommer sitze ich nach dem Joggen am liebsten im Park, und wenn es im Winter kalt und dunkel ist, gehe ich lieber ins warme Hallenbad.',
            marks: [
              ['Im Sommer sitze ich nach dem Joggen am liebsten im Park', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das mache ich ganz ähnlich! Im Hallenbad kann man bei schlechtem Wetter wunderbar Bahnen schwimmen und entspannen.',
            marks: [
              ['Im Hallenbad kann man bei schlechtem Wetter wunderbar Bahnen schwimmen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a complete question ("Fahrrad fahren" -> "Fahren Sie gern Fahrrad?"), answer in 2 linked sentences with a "weil"-reason or concrete habit, and keep polite "Sie" steady across all four cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Fahrrad fahren" -> "Fahren Sie gern Fahrrad?"), कारण ("weil") वा दैनिक बानीसहित २ जोडिएका वाक्यमा जवाफ दिनुहोस्, अनि चारै कार्डमा "Sie" एकरूप राख्नुहोस्।',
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
        promptTitle: 'Thema: Wie bleiben Sie im Alltag fit?',
        cards: [
          {
            head: 'Punkt 1 · Sportart',
            prompt: 'Joggen, Yoga, Radfahren oder Schwimmen',
            cue: 'Um im Alltag fit zu bleiben, mache ich am liebsten …',
          },
          {
            head: 'Punkt 2 · Wann / wie oft',
            prompt: 'Morgens, nach der Arbeit, zwei- bis dreimal pro Woche',
            cue: 'Ich bewege mich meistens … ungefähr … pro Woche.',
          },
          {
            head: 'Punkt 3 · Allein oder im Team',
            prompt: 'Sportverein, Freunde oder allein mit Musik',
            cue: 'Manchmal trainiere ich allein, aber lieber …',
          },
          {
            head: 'Punkt 4 · Bei schlechtem Wetter',
            prompt: 'Hallenbad, Yogakurs drinnen, Regenjacke',
            cue: 'Wenn es draußen stark regnet oder kalt ist, …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Wie bleiben Sie im Alltag fit?',
            en: 'Please tell us: How do you stay fit in everyday life?',
            ne: 'कृपया हामीलाई भन्नुहोस्: दैनिक जीवनमा तपाईं कसरी फिट रहनुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine kurze Frage: Machen Sie lieber Sport draußen an der frischen Luft oder drinnen in einer Sporthalle?',
            en: 'Thank you, Ms. Shrestha! One quick question: Do you prefer exercising outdoors in fresh air or indoors in a gym?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा छोटो प्रश्न: तपाईंलाई बाहिर खुला हावामा व्यायाम गर्न मन पर्छ कि भित्र स्पोर्ट्स हलमा?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie sind jetzt dran. Erzählen Sie bitte: Wie bleiben Sie im Alltag fit?',
            marks: [
              ['Wie bleiben Sie im Alltag fit?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich im Alltag fit bleibe“. Um fit zu bleiben, fahre ich im Alltag fast alle Wege mit dem Fahrrad, und ich jogge und mache Yoga. Ich versuche, mich drei- bis viermal pro Woche richtig zu bewegen: Morgens vor der Arbeit gehe ich manchmal dreißig Minuten im Park laufen, und jeden Donnerstagabend besuche ich meinen Yogakurs im Sportverein Nord. Ich trainiere viel lieber zusammen mit Freunden oder in einer Gruppe als allein, weil es gemeinsam mehr Spaß macht und man nicht so schnell aufgibt. Und wenn es draußen stark regnet oder zu windig ist, bleibe ich nicht auf dem Sofa – dann gehe ich ins warme Hallenbad schwimmen oder ziehe einfach meine Regenjacke für eine kurze Laufrunde an.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['fahre ich im Alltag fast alle Wege mit dem Fahrrad, und ich jogge und mache Yoga.', 'answer'],
              ['drei- bis viermal pro Woche richtig zu bewegen', 'answer'],
              ['lieber zusammen mit Freunden oder in einer Gruppe als allein', 'answer'],
              ['gehe ich ins warme Hallenbad schwimmen oder ziehe einfach meine Regenjacke', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Machen Sie lieber Sport draußen an der frischen Luft oder drinnen in einer Sporthalle?',
            marks: [
              ['lieber Sport draußen an der frischen Luft oder drinnen in einer Sporthalle?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich mache viel lieber Sport draußen an der frischen Luft, weil ich die Natur am See genießen kann und den Kopf nach der Arbeit schnell frei bekomme. Nur bei starkem Regen oder im kalten Winter bin ich froh über unseren Yogaraum und das Hallenbad.',
            marks: [
              ['lieber Sport draußen an der frischen Luft, weil ich die Natur am See genießen kann', 'answer'],
              ['Nur bei starkem Regen oder im kalten Winter bin ich froh über unseren Yogaraum', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With zero prep time, open directly with "Mein Thema ist …" and cover all four mindmap points smoothly in order (sport, frequency, solo vs. group, bad-weather backup). In the follow-up, state a clear preference and support it with "weil".',
          ne: 'तयारी समय शून्य हुने भएकाले सीधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा (खेल, कहिले/कति पटक, एक्लै वा समूहमा, खराब मौसमको विकल्प) क्रमशः जोडेर बोल्नुहोस्। थप प्रश्नमा स्पष्ट रोजाइ र "weil" कारण दिनुहोस्।',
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
          'Sie möchten am Samstag gemeinsam mit Ihrer Partnerin oder Ihrem Partner eine Fahrradtour rund um den See mit einem kleinen Picknick machen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Samstag – Fahrradtour um den See & Picknick',
        cards: [
          {
            head: '09:00 – 11:30 Uhr · Belegt',
            prompt: 'Wocheneinkauf auf dem Markt & Wohnung aufräumen',
            cue: 'Absagen: Tut mir leid, um 10 Uhr kann ich nicht, weil ich …',
          },
          {
            head: '12:00 – 13:30 Uhr · Belegt',
            prompt: 'Mittagessen in der WG & morgendlichen Regen abwarten',
            cue: 'Absagen: Um halb eins geht es noch nicht, außerdem soll es vormittags noch regnen …',
          },
          {
            head: '14:00 – 17:30 Uhr · FREI',
            prompt: 'Sonniges Wetter! Zeit für die Fahrradtour um den See & Picknick',
            cue: 'Vorschlagen: Ab 14 Uhr wird es sonnig – wie wäre es um 14 Uhr oder 14:30 Uhr?',
          },
          {
            head: 'Ab 18:30 Uhr · Belegt',
            prompt: 'Abendessen bei Freunden in der Innenstadt',
            cue: 'Grenze nennen: Ab halb sieben muss ich leider schon bei Freunden zum Abendessen sein.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Hey! Wir wollen doch am Samstag zusammen unsere Fahrradtour um den See mit Picknick machen! Sollen wir schon morgens um 10 Uhr losfahren?',
            en: 'Hey! We want to do our bike tour around the lake with a picnic on Saturday! Should we head out at 10 AM in the morning?',
            ne: 'हे! हामी शनिबार सँगै ताल वरिपरि साइकल यात्रा र पिकनिक जाने हो नि! के बिहान १० बजे नै निस्कने हो?',
          },
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Um 14 Uhr muss ich mein Fahrrad noch kurz aufpumpen und Brot fürs Picknick holen, aber um 14 Uhr 30 bin ich startklar! Passt halb drei für dich, und wo treffen wir uns?',
            en: 'At 2 PM I still need to pump up my bike tires and grab bread for the picnic, but I’m ready to go at 2:30 PM! Does 2:30 PM work for you, and where should we meet?',
            ne: 'दिउँसो २ बजे त साइकलमा हावा भर्न र पिकनिकको लागि पाउरोटी लिन बाँकी छ, तर २:३० बजे म तयार हुन्छु! तिमीलाई साढे दुई मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann starten wir am Samstag zu unserer Fahrradtour um den See? Hast du schon vormittags um 10 Uhr Zeit?',
            marks: [
              ['schon vormittags um 10 Uhr Zeit?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich bis halb zwölf einkaufen und meine Wohnung aufräumen muss. Und bis halb zwei esse ich mit meiner WG zu Mittag – außerdem soll es vormittags noch regnen! Wie wäre es ab 14 Uhr?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich bis halb zwölf einkaufen und meine Wohnung aufräumen muss.', 'clue'],
              ['Wie wäre es ab 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Stimmt, nachmittags soll ja endlich die Sonne rauskommen! Um 14 Uhr muss ich nur noch schnell meine Reifen aufpumpen und frische Brötchen fürs Picknick holen. Passt 14 Uhr 30 auch für dich?',
            marks: [
              ['Um 14 Uhr muss ich nur noch schnell meine Reifen aufpumpen', 'trap'],
              ['Passt 14 Uhr 30 auch für dich?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 14 Uhr 30 passt perfekt! Ab halb sieben bin ich zwar schon zum Abendessen bei Freunden eingeladen, aber drei Stunden reichen locker für die Seerunde und ein schönes Picknick. Wollen wir uns direkt am Fahrradverleih Seerunde am Zippendorfer Strand treffen?',
            marks: [
              ['14 Uhr 30 passt perfekt!', 'answer'],
              ['Ab halb sieben bin ich zwar schon zum Abendessen', 'clue'],
              ['direkt am Fahrradverleih Seerunde am Zippendorfer Strand treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonah)',
            gender: 'male',
            de: 'Super Idee, dann kannst du dort gleich dein Tourenrad ausleihen! Also Samstag um 14 Uhr 30 am Fahrradverleih Seerunde. Ich bringe die Brötchen und Käse mit – nimmst du Obst und Wasser mit?',
            marks: [
              ['Samstag um 14 Uhr 30 am Fahrradverleih Seerunde.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Klar, ich bringe Äpfel, Bananen, Wasser und eine Picknickdecke mit – und sicherheitshalber eine dünne Regenjacke! Bis Samstag um halb drei!',
            marks: [
              ['ich bringe Äpfel, Bananen, Wasser und eine Picknickdecke mit', 'clue'],
              ['Bis Samstag um halb drei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy calendar slot just to end faster! Decline busy morning slots politely with your reason ("weil ..."), suggest your open afternoon window (14:00–17:30), mention your 18:30 limit, and clearly confirm BOTH final time and exact meeting point.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण ("weil ...") दिएर बिहानको व्यस्त समय विनम्रतासाथ अस्वीकार गर्नुहोस्, दिउँसोको खाली समय (१४:००–१७:३०) प्रस्ताव गर्नुहोस्, १८:३० को सीमा बताउनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_17
