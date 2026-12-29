// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 13)
// Theme: Reisen & Unterwegs (Long-distance bus trip, youth hostel check-in, train platform change, guided walking tour, travel ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_13 = {
  id: 'a2-13',
  level: 'a2',
  title: 'Übungssatz 13 · Reisen & Unterwegs',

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
          prompt: 'Wo fährt der Fernbus nach Nürnberg heute ab?',
          options: [
            { key: 'a', label: 'a', text: 'An Bussteig 2.' },
            { key: 'b', label: 'b', text: 'An Bussteig 9.' },
            { key: 'c', label: 'c', text: 'Direkt vor dem Hauptbahnhof.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Bahnhofsdurchsage',
                gender: 'female',
                de: 'Achtung am Hauptbahnhof Würzburg! Eine wichtige Information für alle Reisenden zum Regional-Express RE 19 nach Bamberg, planmäßige Abfahrt um 14 Uhr 25.',
                marks: [
                  ['Regional-Express RE 19 nach Bamberg', 'clue'],
                ],
              },
              {
                speaker: 'Bahnhofsdurchsage',
                gender: 'female',
                de: 'Auf Gleis 4 steht noch ein verspäteter ICE aus Frankfurt. Deshalb fährt der RE 19 nach Bamberg heute ausnahmsweise von Gleis 8 ab. Bitte achten Sie auf den Bahnsteigwechsel! Auf Gleis 6 steht die Regionalbahn nach Schweinfurt bereit.',
                marks: [
                  ['Auf Gleis 4 steht noch ein verspäteter ICE', 'trap'],
                  ['fährt der RE 19 nach Bamberg heute ausnahmsweise von Gleis 8 ab', 'answer'],
                  ['Auf Gleis 6 steht die Regionalbahn nach Schweinfurt', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Von welchem Gleis fährt der Zug RE 19 nach Bamberg heute ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Von Gleis 4.' },
                  { key: 'b', label: 'b', text: 'Von Gleis 8.' },
                  { key: 'c', label: 'c', text: 'Von Gleis 6.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gleiswechsel- & Nachbarzug-Falle',
                  en: 'Platform-change & other-train trap',
                  ne: 'प्लेटफर्म बदलिएको र अर्को रेलको जाल',
                },
                evidence: 'Deshalb fährt der RE 19 nach Bamberg heute ausnahmsweise von Gleis 8 ab.',
                explain: {
                  en: 'Platform 4 is blocked by a delayed ICE, and platform 6 is for the train to Schweinfurt. Today the RE 19 to Bamberg leaves from platform 8 (b).',
                  ne: 'प्लेटफर्म ४ मा ढिलो आएको ICE रेल छ र प्लेटफर्म ६ मा श्वाइनफुर्ट जाने रेल छ। आज बामबर्ग जाने RE 19 प्लेटफर्म ८ बाट छुट्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Busfahrer Herr Baumann',
                gender: 'male',
                de: 'Guten Tag, liebe Fahrgäste, hier spricht Ihr Busfahrer Herr Baumann im Fernbus „SüdLinie“ von München nach Konstanz. Wir kommen gut voran, aber vor Memmingen gibt es leider eine Baustelle mit langem Stau.',
                marks: [
                  ['Fernbus „SüdLinie“ von München nach Konstanz', 'clue'],
                  ['vor Memmingen gibt es leider eine Baustelle', 'trap'],
                ],
              },
              {
                speaker: 'Busfahrer Herr Baumann',
                gender: 'male',
                de: 'Unsere geplante Pause in Memmingen fällt deshalb heute aus. Wir halten stattdessen in Lindau am Rastplatz und machen dort dreißig Minuten Pause. Dort gibt es Toiletten und einen Kiosk mit warmem Kaffee. In Konstanz sind wir trotzdem pünktlich gegen 19 Uhr 15.',
                marks: [
                  ['geplante Pause in Memmingen fällt deshalb heute aus', 'trap'],
                  ['halten stattdessen in Lindau am Rastplatz und machen dort dreißig Minuten Pause', 'answer'],
                  ['In Konstanz sind wir trotzdem pünktlich', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wo macht der Fernbus heute eine Pause?',
                options: [
                  { key: 'a', label: 'a', text: 'In Lindau.' },
                  { key: 'b', label: 'b', text: 'In Memmingen.' },
                  { key: 'c', label: 'c', text: 'Erst in Konstanz.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausfall- & „stattdessen“-Falle',
                  en: 'Skipped-stop & "instead" trap',
                  ne: 'रद्द भएको बिसौनी र "stattdessen" को जाल',
                },
                evidence: 'Wir halten stattdessen in Lindau am Rastplatz und machen dort dreißig Minuten Pause.',
                explain: {
                  en: 'The usual break in Memmingen is skipped ("fällt ... aus") because of roadworks, and Konstanz is the final stop. Today they take a 30-minute break in Lindau (a).',
                  ne: 'मेमिङ्गेनमा हुने नियमित ब्रेक बाटो मर्मतले गर्दा रद्द भयो ("fällt ... aus") र कोन्स्तान्ज त अन्तिम गन्तव्य हो। आज लिन्दाउमा ३० मिनेट रोकिन्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Frau König (Jugendherberge Regensburg)',
                gender: 'female',
                de: 'Guten Tag, Frau Shrestha, hier spricht Frau König von der Jugendherberge Altstadt in Regensburg. Ich rufe wegen Ihrer Nachricht zu Ihrer Anreise heute Abend an.',
                marks: [
                  ['Jugendherberge Altstadt in Regensburg', 'clue'],
                ],
              },
              {
                speaker: 'Frau König (Jugendherberge Regensburg)',
                gender: 'female',
                de: 'Unsere Rezeption schließt abends um 20 Uhr, und Ihr Fernbus kommt ja erst um 21 Uhr 15 an. Kein Problem! Sie müssen nicht bis morgen früh warten: Sie können Ihren Zimmerschlüssel ganz einfach aus der Schlüsselbox neben der Eingangstür holen. Den Code 4-8-2-0 schicke ich Ihnen gleich per SMS.',
                marks: [
                  ['Rezeption schließt abends um 20 Uhr', 'trap'],
                  ['nicht bis morgen früh warten', 'trap'],
                  ['Ihren Zimmerschlüssel ganz einfach aus der Schlüsselbox neben der Eingangstür holen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie bekommt Frau Shrestha heute Abend ihren Zimmerschlüssel?',
                options: [
                  { key: 'a', label: 'a', text: 'Direkt an der Rezeption.' },
                  { key: 'b', label: 'b', text: 'Erst morgen früh beim Frühstück.' },
                  { key: 'c', label: 'c', text: 'Aus der Schlüsselbox neben der Tür.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Spätanreise- & Verneinungs-Falle',
                  en: 'Late check-in & negation trap',
                  ne: 'ढिलो चेक-इन र नकारको जाल',
                },
                evidence: 'Sie können Ihren Zimmerschlüssel ganz einfach aus der Schlüsselbox neben der Eingangstür holen.',
                explain: {
                  en: 'Reception closes at 20:00 (before her 21:15 bus) and she does not have to wait until morning. She picks up her room key from the key box next to the main entrance door (c).',
                  ne: 'रिसेप्सन बेलुका २० बजे बन्द हुन्छ र भोलि बिहानसम्म पर्खनु पर्दैन। उनले मुख्य ढोकाछेउको चाबी बक्स ("Schlüsselbox") बाट साँचो लिन सक्छिन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Frau Seifert (Stadtführerin)',
                gender: 'female',
                de: 'Hallo, hier ist Katrin Seifert von „Altstadt-Blick“ in Heidelberg. Eine kurze Info zu unserer Stadtführung zu Fuß heute um 15 Uhr.',
                marks: [
                  ['Stadtführung zu Fuß heute um 15 Uhr', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seifert (Stadtführerin)',
                gender: 'female',
                de: 'Normalerweise starten wir an der Alten Brücke, aber dort läuft heute ein Stadtlauf und die Brücke ist gesperrt. Ihre Tickets haben Sie ja schon in der Touristeninformation gekauft. Bitte kommen Sie heute um 15 Uhr direkt vor den Brunnen am Rathaus. Dort warte ich mit einem blauen Schild auf Sie.',
                marks: [
                  ['Normalerweise starten wir an der Alten Brücke', 'trap'],
                  ['Tickets haben Sie ja schon in der Touristeninformation gekauft', 'trap'],
                  ['direkt vor den Brunnen am Rathaus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo trifft sich die Gruppe heute zur Stadtführung?',
                options: [
                  { key: 'a', label: 'a', text: 'An der Alten Brücke.' },
                  { key: 'b', label: 'b', text: 'Vor dem Brunnen am Rathaus.' },
                  { key: 'c', label: 'c', text: 'In der Touristeninformation.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Treffpunkt-Änderungs-Falle',
                  en: 'Moved meeting-point trap',
                  ne: 'भेट्ने ठाउँ बदलिएको जाल',
                },
                evidence: 'Bitte kommen Sie heute um 15 Uhr direkt vor den Brunnen am Rathaus.',
                explain: {
                  en: 'The Old Bridge is closed for a city run, and the Tourist Info is just where tickets were already bought. Today everyone meets in front of the fountain at the town hall (b).',
                  ne: 'पुरानो पुल दौड कार्यक्रमले गर्दा बन्द छ र टुरिस्ट इन्फोमा त पहिले टिकट किनिसकिएको हो। आज सबैजना टाउन हलअगाडिको फोहोरा ("Brunnen am Rathaus") मा भेट्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Und jetzt unser Reisetipp bei Radio Donau-Welle für das kommende Wochenende! Haben Sie Lust auf einen Tagesausflug mit der Regionalbahn nach Passau?',
                marks: [
                  ['Tagesausflug mit der Regionalbahn nach Passau', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Das normale Tagesticket kostet am Schalter 34 Euro, und direkt im Zug zahlt man sogar noch einen Aufpreis. Am Fahrkartenautomaten gibt es die Karte am Wochenende für 26 Euro. Noch günstiger fahren Sie digital: Wer das Ticket bis Freitagabend in der Bahn-App bucht, bezahlt nur 19 Euro.',
                marks: [
                  ['direkt im Zug zahlt man sogar noch einen Aufpreis', 'trap'],
                  ['Am Fahrkartenautomaten gibt es die Karte am Wochenende für 26 Euro', 'trap'],
                  ['Wer das Ticket bis Freitagabend in der Bahn-App bucht, bezahlt nur 19 Euro.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo ist das Zugticket nach Passau am günstigsten?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Bahn-App.' },
                  { key: 'b', label: 'b', text: 'Am Fahrkartenautomaten.' },
                  { key: 'c', label: 'c', text: 'Direkt im Zug.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Preisvergleichs-Falle (34 € vs. 26 € vs. 19 €)',
                  en: 'Three-price comparison trap',
                  ne: 'तीनवटा मूल्य तुलना गर्ने जाल',
                },
                evidence: 'Wer das Ticket bis Freitagabend in der Bahn-App bucht, bezahlt nur 19 Euro.',
                explain: {
                  en: 'Buying on the train costs extra above 34 euros, and the machine costs 26 euros. The cheapest price — just 19 euros — is in the Bahn-App (a).',
                  ne: 'रेलभित्र अतिरिक्त शुल्क लाग्छ र मेसिनमा २६ युरो पर्छ। सबैभन्दा सस्तो १९ युरो Bahn-App बाट बुक गर्दा मात्र पर्छ (a)।',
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
          'Sie hören ein Gespräch zwischen Lakshmi und Moritz über ihre Gruppenreise nach Freiburg. Sie hören den Text einmal. Wer übernimmt welche Aufgabe vor der Reise? Wählen Sie für die Aufgaben 6 bis 10 die passende Aufgabe: a bis g. Eine Aufgabe bleibt übrig. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Moritz',
          options: [
            { key: 'a', label: 'a', text: 'Busfahrkarten ausdrucken' },
            { key: 'b', label: 'b', text: 'Zimmer in der Jugendherberge reservieren' },
            { key: 'c', label: 'c', text: 'Reiseführer und Stadtplan mitnehmen' },
            { key: 'd', label: 'd', text: 'Brötchen und Obst für die Busfahrt besorgen' },
            { key: 'e', label: 'e', text: 'Große Koffer für alle im Bus anmelden' },
            { key: 'f', label: 'f', text: 'Die Stadtführung am Samstag buchen' },
            { key: 'g', label: 'g', text: 'Eine kleine Reiseapotheke einpacken' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Hi Lakshmi! Am Freitag fahren wir ja schon mit dem Fernbus nach Freiburg. Ich habe letzte Woche unsere Zimmer in der Jugendherberge reserviert und heute die Bestätigung bekommen. Wollen wir kurz prüfen, wer den Rest macht?',
                marks: [
                  ['Zimmer in der Jugendherberge reserviert', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, gute Idee! Die großen Koffer müssen wir zum Glück gar nicht extra anmelden, weil bei unserem Bustarif für jeden ein Koffer kostenlos dabei ist.',
                marks: [
                  ['großen Koffer müssen wir zum Glück gar nicht extra anmelden', 'trap'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Super, das spart Geld! Und was übernimmst du selbst, Lakshmi? Druckst du die Busfahrkarten für unsere Gruppe aus?',
                marks: [
                  ['was übernimmst du selbst, Lakshmi?', 'clue'],
                  ['Druckst du die Busfahrkarten für unsere Gruppe aus?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, mein Drucker zu Hause ist leider kaputt. Ich kümmere mich dafür um unser Programm am Samstag und buche heute Abend online die Stadtführung durch die Altstadt für uns sechs.',
                marks: [
                  ['mein Drucker zu Hause ist leider kaputt', 'trap'],
                  ['buche heute Abend online die Stadtführung durch die Altstadt für uns sechs', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Klasse, die Führung soll richtig spannend sein! Und Sofia? Sie wollte doch eigentlich eine kleine Reiseapotheke einpacken, oder?',
                marks: [
                  ['Und Sofia?', 'clue'],
                  ['eine kleine Reiseapotheke einpacken', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das haben wir getauscht! Sofia wohnt direkt neben einer tollen Bäckerei und einem Obstladen. Deshalb besorgt sie am Freitagmorgen frische Brötchen und Obst für die lange Busfahrt.',
                marks: [
                  ['Das haben wir getauscht!', 'trap'],
                  ['besorgt sie am Freitagmorgen frische Brötchen und Obst für die lange Busfahrt', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Oh, das ist perfekt, im Bus bekomme ich immer schnell Hunger! Und was macht Bilal? Bringt er einen guten Reiseführer mit?',
                marks: [
                  ['was macht Bilal?', 'clue'],
                  ['einen guten Reiseführer mit?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, Bilal hat in seiner WG einen schnellen Drucker. Er druckt sicherheitshalber alle Busfahrkarten auf Papier aus, falls bei jemandem unterwegs der Handyakku leer ist.',
                marks: [
                  ['druckt sicherheitshalber alle Busfahrkarten auf Papier aus', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Sehr schlau! Dann bleiben noch Hanna und Felix. Wer nimmt denn die kleine Reiseapotheke mit?',
                marks: [
                  ['Hanna und Felix', 'clue'],
                  ['kleine Reiseapotheke', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das macht Hanna! Sie arbeitet ja neben dem Studium in einer Apotheke und packt Pflaster und Tabletten gegen Kopfschmerzen ein. Und Felix war letztes Jahr schon einmal in Freiburg — er nimmt seinen Reiseführer und einen großen Stadtplan mit.',
                marks: [
                  ['Das macht Hanna!', 'answer'],
                  ['packt Pflaster und Tabletten gegen Kopfschmerzen ein', 'clue'],
                  ['Felix', 'clue'],
                  ['nimmt seinen Reiseführer und einen großen Stadtplan mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'Busfahrkarten ausdrucken' },
                  { key: 'b', label: 'b', text: 'Zimmer in der Jugendherberge reservieren' },
                  { key: 'c', label: 'c', text: 'Reiseführer und Stadtplan mitnehmen' },
                  { key: 'd', label: 'd', text: 'Brötchen und Obst für die Busfahrt besorgen' },
                  { key: 'e', label: 'e', text: 'Große Koffer für alle im Bus anmelden' },
                  { key: 'f', label: 'f', text: 'Die Stadtführung am Samstag buchen' },
                  { key: 'g', label: 'g', text: 'Eine kleine Reiseapotheke einpacken' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Abgelehnte Aufgabe („mein Drucker ist kaputt“)',
                  en: 'Rejected guess trap ("printer is broken")',
                  ne: 'अस्वीकृत अनुमानको जाल ("प्रिन्टर बिग्रियो")',
                },
                evidence: 'Ich kümmere mich dafür um unser Programm am Samstag und buche heute Abend online die Stadtführung durch die Altstadt für uns sechs.',
                explain: {
                  en: 'Moritz guesses Lakshmi will print the tickets (a), but her printer is broken. Instead she books the Saturday walking tour online (f).',
                  ne: 'मोरित्जले लक्ष्मीले टिकट प्रिन्ट गर्छिन् कि (a) भनेर सोध्छन्, तर उनको प्रिन्टर बिग्रेको छ। त्यसको सट्टा उनले शनिबारको सहर घुम्ने टुर बुक गर्छिन् (f)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Sofia',
                options: [
                  { key: 'a', label: 'a', text: 'Busfahrkarten ausdrucken' },
                  { key: 'b', label: 'b', text: 'Zimmer in der Jugendherberge reservieren' },
                  { key: 'c', label: 'c', text: 'Reiseführer und Stadtplan mitnehmen' },
                  { key: 'd', label: 'd', text: 'Brötchen und Obst für die Busfahrt besorgen' },
                  { key: 'e', label: 'e', text: 'Große Koffer für alle im Bus anmelden' },
                  { key: 'f', label: 'f', text: 'Die Stadtführung am Samstag buchen' },
                  { key: 'g', label: 'g', text: 'Eine kleine Reiseapotheke einpacken' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Aufgaben-Tausch-Falle („Das haben wir getauscht!“)',
                  en: 'Swapped-duty trap',
                  ne: 'जिम्मेवारी साटिएको जाल',
                },
                evidence: 'Deshalb besorgt sie am Freitagmorgen frische Brötchen und Obst für die lange Busfahrt.',
                explain: {
                  en: 'Sofia originally planned to pack the travel first-aid kit (g), but they swapped duties. She gets fresh rolls and fruit for the bus ride (d).',
                  ne: 'पहिले सोफियाले औषधिको बाकस (g) ल्याउने कुरा थियो, तर उनीहरूले काम साटे। उनले बस यात्राका लागि ताजा पाउरोटी र फलफूल ल्याउँछिन् (d)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Bilal',
                options: [
                  { key: 'a', label: 'a', text: 'Busfahrkarten ausdrucken' },
                  { key: 'b', label: 'b', text: 'Zimmer in der Jugendherberge reservieren' },
                  { key: 'c', label: 'c', text: 'Reiseführer und Stadtplan mitnehmen' },
                  { key: 'd', label: 'd', text: 'Brötchen und Obst für die Busfahrt besorgen' },
                  { key: 'e', label: 'e', text: 'Große Koffer für alle im Bus anmelden' },
                  { key: 'f', label: 'f', text: 'Die Stadtführung am Samstag buchen' },
                  { key: 'g', label: 'g', text: 'Eine kleine Reiseapotheke einpacken' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Falsche Vermutung korrigiert',
                  en: 'Corrected wrong guess trap',
                  ne: 'गलत अनुमान सच्याइएको जाल',
                },
                evidence: 'Er druckt sicherheitshalber alle Busfahrkarten auf Papier aus, falls bei jemandem unterwegs der Handyakku leer ist.',
                explain: {
                  en: 'Moritz asks if Bilal is bringing a guidebook (c), but Lakshmi says no — Bilal has a fast printer and prints all the bus tickets on paper (a).',
                  ne: 'मोरित्जले बिलालले गाइडबुक ल्याउँछन् कि (c) भनी सोध्छन्, तर लक्ष्मी होइन भन्छिन् — बिलालले सबै बस टिकट कागजमा प्रिन्ट गर्छन् (a)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Hanna',
                options: [
                  { key: 'a', label: 'a', text: 'Busfahrkarten ausdrucken' },
                  { key: 'b', label: 'b', text: 'Zimmer in der Jugendherberge reservieren' },
                  { key: 'c', label: 'c', text: 'Reiseführer und Stadtplan mitnehmen' },
                  { key: 'd', label: 'd', text: 'Brötchen und Obst für die Busfahrt besorgen' },
                  { key: 'e', label: 'e', text: 'Große Koffer für alle im Bus anmelden' },
                  { key: 'f', label: 'f', text: 'Die Stadtführung am Samstag buchen' },
                  { key: 'g', label: 'g', text: 'Eine kleine Reiseapotheke einpacken' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Verweis auf vorherige Frage („Das macht Hanna!“)',
                  en: 'Back-reference to previous question ("That’s Hanna!")',
                  ne: 'अघिल्लो प्रश्नसँग जोडिएको उत्तर ("Das macht Hanna!")',
                },
                evidence: 'Sie arbeitet ja neben dem Studium in einer Apotheke und packt Pflaster und Tabletten gegen Kopfschmerzen ein.',
                explain: {
                  en: 'When Moritz asks who is bringing the small travel first-aid kit, Lakshmi confirms Hanna packs plasters and headache tablets (g).',
                  ne: 'मोरित्जले औषधिको सानो बाकस कसले ल्याउँछ भनेर सोध्दा लक्ष्मीले हानाले ब्यान्डेज र टाउको दुख्ने औषधि प्याक गर्छिन् (g) भन्छिन्।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Felix',
                options: [
                  { key: 'a', label: 'a', text: 'Busfahrkarten ausdrucken' },
                  { key: 'b', label: 'b', text: 'Zimmer in der Jugendherberge reservieren' },
                  { key: 'c', label: 'c', text: 'Reiseführer und Stadtplan mitnehmen' },
                  { key: 'd', label: 'd', text: 'Brötchen und Obst für die Busfahrt besorgen' },
                  { key: 'e', label: 'e', text: 'Große Koffer für alle im Bus anmelden' },
                  { key: 'f', label: 'f', text: 'Die Stadtführung am Samstag buchen' },
                  { key: 'g', label: 'g', text: 'Eine kleine Reiseapotheke einpacken' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence assignment',
                  ne: 'अन्तिम वाक्यमा आउने काम',
                },
                evidence: 'Und Felix war letztes Jahr schon einmal in Freiburg — er nimmt seinen Reiseführer und einen großen Stadtplan mit.',
                explain: {
                  en: 'Felix visited Freiburg last year, so he brings his guidebook and a large city map (c). Option (e) stays unused because luggage is already free.',
                  ne: 'फेलिक्स गत वर्ष फ्राइबर्ग गइसकेका छन्, त्यसैले उनले आफ्नो गाइडबुक र ठूलो सहरको नक्सा ल्याउँछन् (c)। विकल्प (e) कसैसँग मिल्दैन।',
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
                speaker: 'Herr Stein (Gast)',
                gender: 'male',
                de: 'Guten Tag! Ich bin Martin Stein und habe für zwei Nächte ein Bett im Vierbettzimmer gebucht. Ich bin aber heute ziemlich müde — haben Sie vielleicht noch ein Einzelzimmer frei?',
                marks: [
                  ['ein Bett im Vierbettzimmer gebucht', 'trap'],
                  ['noch ein Einzelzimmer frei?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yilmaz (Rezeption)',
                gender: 'female',
                de: 'Moment, ich schaue schnell im Computer … Leider sind alle Einzelzimmer heute Abend schon belegt. Aber vor zehn Minuten hat jemand ein Doppelzimmer abgesagt. Das kostet pro Nacht nur acht Euro mehr als Ihr Vierbettzimmer, und Sie hätten es ganz für sich allein.',
                marks: [
                  ['alle Einzelzimmer heute Abend schon belegt', 'clue'],
                  ['ein Doppelzimmer abgesagt', 'answer'],
                ],
              },
              {
                speaker: 'Herr Stein (Gast)',
                gender: 'male',
                de: 'Nur acht Euro mehr und ich habe meine Ruhe? Super, dann nehme ich das Doppelzimmer für die zwei Nächte!',
                marks: [
                  ['nehme ich das Doppelzimmer für die zwei Nächte!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welches Zimmer nimmt der Gast in der Jugendherberge?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Einzelzimmer.' },
                  { key: 'b', label: 'b', text: 'Ein Vierbettzimmer.' },
                  { key: 'c', label: 'c', text: 'Ein Doppelzimmer.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Buchung vs. Wunsch vs. Endlösung',
                  en: 'Old booking vs. wish vs. final room trap',
                  ne: 'पुरानो बुकिङ, इच्छा र अन्तिम कोठाको जाल',
                },
                evidence: 'Super, dann nehme ich das Doppelzimmer für die zwei Nächte!',
                explain: {
                  en: 'He originally booked a 4-bed room and wished for a single room (all full). Since a double room just opened up for 8 euros more, he takes the double room (c).',
                  ne: 'सुरुमा उनले ४-बेडको कोठा बुक गरेका थिए र सिङ्गल कोठा चाहेका थिए (सबै भरिइसके)। ८ युरो थप्दा डबल कोठा खाली भेटिएकाले उनले डबल कोठा लिए (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Komm, Leon, unser Bus nach Augsburg steht schon da! Lass uns ganz vorne unten sitzen, da sieht man die Straße so gut.',
                marks: [
                  ['ganz vorne unten sitzen', 'trap'],
                ],
              },
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Schau mal auf das Schild an den Sitzen: Ganz vorne unten ist für Familien mit kleinen Kindern reserviert. Und hinten neben der Toilette mag ich nicht sitzen, da geht ständig die Tür auf und zu.',
                marks: [
                  ['Ganz vorne unten ist für Familien mit kleinen Kindern reserviert', 'clue'],
                  ['hinten neben der Toilette mag ich nicht sitzen', 'trap'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Stimmt! Lass uns schnell die Treppe hochgehen — schau, in der Mitte oben sind noch zwei schöne Plätze direkt am Fenster frei!',
                marks: [
                  ['in der Mitte oben sind noch zwei schöne Plätze direkt am Fenster frei!', 'answer'],
                ],
              },
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Perfekt, dann setzen wir uns in der Mitte oben ans Fenster!',
                marks: [
                  ['setzen wir uns in der Mitte oben ans Fenster!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wo sitzen Katja und Leon im Fernbus?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Mitte oben.' },
                  { key: 'b', label: 'b', text: 'Ganz vorne unten.' },
                  { key: 'c', label: 'c', text: 'Hinten neben der Toilette.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Platzwahl-Ausschluss-Falle (alle 3 genannt)',
                  en: 'Three-seat elimination trap',
                  ne: 'तीनवटै सिट बोलिएर छान्ने जाल',
                },
                evidence: 'Perfekt, dann setzen wir uns in der Mitte oben ans Fenster!',
                explain: {
                  en: 'The front downstairs seats are reserved for families and the back seats by the toilet are noisy. They take two window seats in the middle on the upper deck (a).',
                  ne: 'तल अगाडिको सिट बच्चा भएका परिवारका लागि छ र पछाडि ट्वाइलेटछेउमा हल्ला हुन्छ। त्यसैले उनीहरू माथि बीचको झ्यालछेउको सिटमा बस्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Entschuldigung, ich habe gerade meinen Anschlusszug nach Ulm verpasst! Wie komme ich jetzt am besten weiter? Ich habe ein einfaches Regionalticket.',
                marks: [
                  ['Anschlusszug nach Ulm verpasst', 'clue'],
                  ['einfaches Regionalticket', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt (Bahninfo)',
                gender: 'male',
                de: 'Lassen Sie mich nachsehen. In fünfzehn Minuten fährt zwar ein schneller ICE nach Ulm, aber Ihr Regionalticket gilt im ICE leider nicht. Es gibt auch einen Bus, der braucht aber fast zwei Stunden.',
                marks: [
                  ['Ihr Regionalticket gilt im ICE leider nicht', 'trap'],
                  ['Bus, der braucht aber fast zwei Stunden', 'trap'],
                ],
              },
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Zwei Stunden im Bus sind mir zu lang, und ein teures ICE-Ticket will ich nicht extra kaufen. Wann fährt der nächste Regionalzug?',
                marks: [
                  ['Zwei Stunden im Bus sind mir zu lang', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt (Bahninfo)',
                gender: 'male',
                de: 'In genau vierzig Minuten fährt der nächste Regional-Express von Gleis 5 direkt nach Ulm. Da können Sie Ihre Fahrkarte ohne Aufpreis nutzen.',
                marks: [
                  ['fährt der nächste Regional-Express von Gleis 5 direkt nach Ulm', 'answer'],
                ],
              },
              {
                speaker: 'Frau Richter',
                gender: 'female',
                de: 'Dann warte ich lieber die vierzig Minuten und nehme den nächsten Regional-Express.',
                marks: [
                  ['nehme den nächsten Regional-Express.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wie fährt Frau Richter weiter nach Ulm?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit dem schnellen ICE.' },
                  { key: 'b', label: 'b', text: 'Mit dem nächsten Regional-Express.' },
                  { key: 'c', label: 'c', text: 'Mit dem Bus.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ticket-Gültigkeits-Falle (ICE ≠ Regionalticket)',
                  en: 'Ticket-validity & final-choice trap',
                  ne: 'टिकट चल्ने-नचल्ने र अन्तिम रोजाइको जाल',
                },
                evidence: 'Dann warte ich lieber die vierzig Minuten und nehme den nächsten Regional-Express.',
                explain: {
                  en: 'Her regional ticket is not valid on the ICE and the bus takes almost two hours. She decides to wait 40 minutes for the next Regional-Express (b).',
                  ne: 'उनको रिजनल टिकट ICE मा चल्दैन र बसलाई झन्डै दुई घण्टा लाग्छ। त्यसैले ४० मिनेट पर्खेर अर्को Regional-Express चढ्ने निर्णय गर्छिन् (b)।',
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
                de: 'Guten Tag! Wir sind heute für einen Tagesausflug in Bamberg und möchten gern eine Stadtführung zu Fuß mitmachen. Gibt es noch Plätze für die klassische Führung um 11 Uhr?',
                marks: [
                  ['klassische Führung um 11 Uhr?', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Tut mir leid, es ist ja schon Viertel nach elf — die Gruppe ist gerade losgegangen! Wir haben heute noch die Nachmittagsführung um 14 Uhr 30 über die alten Brücken und Häuser, und die beliebte Abendführung um 20 Uhr.',
                marks: [
                  ['die Gruppe ist gerade losgegangen!', 'clue'],
                  ['Nachmittagsführung um 14 Uhr 30', 'answer'],
                  ['Abendführung um 20 Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Noah',
                gender: 'male',
                de: 'Die Abendführung klingt toll, Lakshmi, aber unser Zug zurück fährt doch schon um 19 Uhr 30!',
                marks: [
                  ['unser Zug zurück fährt doch schon um 19 Uhr 30!', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stimmt genau! Klasse, dann nehmen wir zwei Karten für die Nachmittagsführung um 14 Uhr 30!',
                marks: [
                  ['zwei Karten für die Nachmittagsführung um 14 Uhr 30!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welche Stadtführung buchen Lakshmi und Noah?',
                options: [
                  { key: 'a', label: 'a', text: 'Die klassische Führung um 11 Uhr.' },
                  { key: 'b', label: 'b', text: 'Die Abendführung um 20 Uhr.' },
                  { key: 'c', label: 'c', text: 'Die Nachmittagsführung um 14 Uhr 30.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Uhrzeit- & Rückfahrt-Falle',
                  en: 'Too-early & too-late schedule trap',
                  ne: 'सुरु भइसकेको र फिर्ता रेलको समयको जाल',
                },
                evidence: 'Klasse, dann nehmen wir zwei Karten für die Nachmittagsführung um 14 Uhr 30!',
                explain: {
                  en: 'The 11:00 tour has already left, and the 20:00 evening tour is after their 19:30 train home. They buy two tickets for the 14:30 afternoon tour (c).',
                  ne: '११ बजेको टुर हिँडिसक्यो र २० बजेको साँझको टुरभन्दा अगाडि १९:३० मै उनीहरूको फर्कने रेल छ। त्यसैले १४:३० को दिउँसोको टुर बुक गर्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Elena',
                gender: 'female',
                de: 'Timo, unser Zug morgen früh fährt schon um 8 Uhr 15. Ich stelle meinen Wecker auf sechs Uhr, damit wir gleich um 6 Uhr 30 frühstücken können!',
                marks: [
                  ['gleich um 6 Uhr 30 frühstücken', 'trap'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Warte mal, ich schaue schnell auf den Hauszettel von der Jugendherberge … Also, von Montag bis Samstag öffnet der Speisesaal um 7 Uhr.',
                marks: [
                  ['von Montag bis Samstag öffnet der Speisesaal um 7 Uhr.', 'trap'],
                ],
              },
              {
                speaker: 'Elena',
                gender: 'female',
                de: 'Super, dann essen wir einfach um 7 Uhr und gehen um halb acht zum Bahnhof!',
                marks: [
                  ['um 7 Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Stopp, lies mal die Zeile darunter! Morgen ist doch Sonntag, und sonntags gibt es Frühstück erst ab 7 Uhr 30 bis 10 Uhr. Wir können also um halb acht schnell frühstücken und schaffen den Zug trotzdem noch gut.',
                marks: [
                  ['Morgen ist doch Sonntag, und sonntags gibt es Frühstück erst ab 7 Uhr 30 bis 10 Uhr.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Ab wann gibt es morgen in der Jugendherberge Frühstück?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab 7 Uhr 30.' },
                  { key: 'b', label: 'b', text: 'Ab 6 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Ab 7 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentag-vs.-Sonntag-Falle',
                  en: 'Weekday vs. Sunday opening-hour trap',
                  ne: 'सामान्य बार र आइतबारको फरक समयको जाल',
                },
                evidence: 'Morgen ist doch Sonntag, und sonntags gibt es Frühstück erst ab 7 Uhr 30 bis 10 Uhr.',
                explain: {
                  en: '6:30 is Elena’s wrong guess and 7:00 is Monday to Saturday. Because tomorrow is Sunday, hostel breakfast starts at 7:30 (a).',
                  ne: '६:३० एलेनाको गलत अनुमान हो र ७:०० सोमबारदेखि शनिबारको समय हो। भोलि आइतबार भएकाले नास्ता ७:३० बजे मात्र सुरु हुन्छ (a)।',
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
          'Sie hören ein Radiointerview mit der Stadtführerin Janine Hartmann über Stadtführungen in Lübeck und nachhaltiges Reisen. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Janine Hartmann arbeitet seit sechs Jahren als Stadtführerin in Lübeck.',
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
                de: 'Herzlich willkommen bei unserer Reisesendung „Unterwegs im Norden“! Mein Gast heute ist Janine Hartmann. Frau Hartmann, Sie arbeiten seit sechs Jahren als Stadtführerin in Lübeck und machen einen bekannten Reisepodcast. Laufen Sie bei Ihren Führungen eigentlich immer mit riesigen Gruppen von dreißig oder vierzig Touristen durch die Gassen?',
                marks: [
                  ['seit sechs Jahren als Stadtführerin in Lübeck', 'clue'],
                  ['riesigen Gruppen von dreißig oder vierzig Touristen', 'trap'],
                ],
              },
              {
                speaker: 'Janine Hartmann',
                gender: 'female',
                de: 'Hallo zusammen! Nein, ich mache nur kleine Gruppen mit höchstens fünfzehn Personen, damit alle mich gut verstehen. In der historischen Altstadt sind manche Gassen nämlich sehr schmal, und bei einer kleinen Gruppe können die Gäste jederzeit Fragen stellen.',
                marks: [
                  ['Nein, ich mache nur kleine Gruppen mit höchstens fünfzehn Personen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das klingt angenehm persönlich! Aber hier im Norden ändert sich das Wetter ja oft schnell. Sagen Sie die Tour sofort ab, wenn es ein bisschen regnet?',
                marks: [
                  ['wenn es ein bisschen regnet?', 'clue'],
                ],
              },
              {
                speaker: 'Janine Hartmann',
                gender: 'female',
                de: 'Auf keinen Fall! Bei leichtem Regen gehen wir trotzdem mit Regenschirmen los und stellen uns zwischendurch in überdachten Höfen unter. Nur bei starkem Sturm oder Gewitter müssen wir eine Führung aus Sicherheitsgründen absagen.',
                marks: [
                  ['Bei leichtem Regen gehen wir trotzdem mit Regenschirmen los', 'answer'],
                  ['Nur bei starkem Sturm oder Gewitter', 'trap'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Ihrem Podcast erzählen Sie auch viel über Ihre eigenen Reisen durch Europa. Wie sind Sie denn privat am liebsten unterwegs — fliegen Sie oft für Kurztrips?',
                marks: [
                  ['fliegen Sie oft für Kurztrips?', 'trap'],
                ],
              },
              {
                speaker: 'Janine Hartmann',
                gender: 'female',
                de: 'Nein, kurze Flüge vermeide ich komplett. In meiner Freizeit reise ich am liebsten mit dem Zug, weil ich unterwegs lesen und die Landschaft sehen kann. Manchmal hat ein Zug zwar Verspätung, aber ich komme trotzdem viel entspannter an als am Flughafen.',
                marks: [
                  ['In meiner Freizeit reise ich am liebsten mit dem Zug', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn unsere Hörerinnen und Hörer am Samstag spontan nach Lübeck kommen — können sie dann einfach ohne Anmeldung zu Ihrer Führung kommen?',
                marks: [
                  ['am Samstag spontan', 'clue'],
                  ['ohne Anmeldung', 'trap'],
                ],
              },
              {
                speaker: 'Janine Hartmann',
                gender: 'female',
                de: 'Von Montag bis Donnerstag klappt das oft noch spontan am Treffpunkt. Aber am Samstag ist die Nachfrage so groß, dass man sich mindestens einen Tag vorher online anmelden muss. Sonst sind leider alle fünfzehn Plätze schon weg.',
                marks: [
                  ['Von Montag bis Donnerstag klappt das oft noch spontan', 'trap'],
                  ['am Samstag ist die Nachfrage so groß, dass man sich mindestens einen Tag vorher online anmelden muss.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und noch eine letzte Frage: Verkaufen Sie am Ende Ihrer Tour eigentlich Bücher oder kleine Andenken aus Lübeck?',
                marks: [
                  ['Verkaufen Sie am Ende Ihrer Tour eigentlich Bücher oder kleine Andenken', 'trap'],
                ],
              },
              {
                speaker: 'Janine Hartmann',
                gender: 'female',
                de: 'Nein, ich verkaufe nichts extra. Am Ende gebe ich allen Gästen eine kleine Karte mit meinen persönlichen Lieblingscafés und Bäckereien abseits der Hauptstraße. Darüber freuen sich die Reisenden immer am meisten!',
                marks: [
                  ['verkaufe nichts extra', 'trap'],
                  ['gebe ich allen Gästen eine kleine Karte mit meinen persönlichen Lieblingscafés und Bäckereien', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Die Gruppen bei Janines Stadtführungen haben oft mehr als dreißig Teilnehmer.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Moderator-Frage-Falle (30–40 vs. höchstens 15)',
                  en: 'Host-suggestion vs. actual limit trap',
                  ne: 'प्रस्तोताको अनुमान बनाम वास्तविक संख्याको जाल',
                },
                evidence: 'Nein, ich mache nur kleine Gruppen mit höchstens fünfzehn Personen, damit alle mich gut verstehen.',
                explain: {
                  en: 'Only the host mentions 30 or 40 tourists. Janine directly says no — her groups have at most 15 people ("höchstens fünfzehn Personen"), so the statement is Falsch.',
                  ne: '३०–४० मान्छेको कुरा त प्रस्तोताले मात्र सोधेका हुन्। यानिनले सिधै होइन भन्छिन् — उनको समूहमा बढीमा १५ जना मात्र हुन्छन्। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Bei leichtem Regen findet die Führung trotzdem statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Wetter-Abstufung (leichter Regen vs. Sturm)',
                  en: 'Weather degree check (light rain vs. storm)',
                  ne: 'मौसमको स्तर चिन्ने जाँच (हल्का पानी बनाम आँधी)',
                },
                evidence: 'Bei leichtem Regen gehen wir trotzdem mit Regenschirmen los und stellen uns zwischendurch in überdachten Höfen unter.',
                explain: {
                  en: 'She only cancels for heavy storms or thunderstorms. In light rain ("Bei leichtem Regen"), the tour still goes ahead with umbrellas, so Richtig.',
                  ne: 'ठूलो आँधी वा चट्याङमा मात्र टुर रद्द हुन्छ। हल्का पानी पर्दा छाता ओढेर टुर चलिरहन्छ ("gehen wir trotzdem ... los")। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Janine reist in ihrer Freizeit am liebsten mit dem Zug statt mit dem Flugzeug.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Vorlieben-Bestätigung („am liebsten mit dem Zug“)',
                  en: 'Direct preference match',
                  ne: 'स्पष्ट रोजाइको मिलान',
                },
                evidence: 'In meiner Freizeit reise ich am liebsten mit dem Zug, weil ich unterwegs lesen und die Landschaft sehen kann.',
                explain: {
                  en: 'Janine says she avoids short flights and prefers traveling by train in her free time ("am liebsten mit dem Zug"), so Richtig.',
                  ne: 'यानिन छोटो उडान गर्दिनन् र फुर्सदमा रेलबाट यात्रा गर्न सबैभन्दा बढी मन पराउँछिन् ("am liebsten mit dem Zug")। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Für Janines Stadtführung am Samstag braucht man keine Anmeldung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Wochentag-vs.-Samstag-Falle',
                  en: 'Weekday spontaneous vs. Saturday booking trap',
                  ne: 'सामान्य बार र शनिबारको बुकिङ नियमको जाल',
                },
                evidence: 'Aber am Samstag ist die Nachfrage so groß, dass man sich mindestens einen Tag vorher online anmelden muss.',
                explain: {
                  en: 'Spontaneous walk-ins only work Monday to Thursday. On Saturdays you MUST sign up online at least one day ahead ("online anmelden muss"), so Falsch.',
                  ne: 'सोमबारदेखि बिहीबार मात्र सिधै आउन मिल्छ। शनिबार कम्तीमा एक दिनअगाडि अनलाइन दर्ता गर्नैपर्छ ("anmelden muss")। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Am Ende der Tour bekommen die Gäste von Janine persönliche Tipps für Cafés und Bäckereien.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase („persönliche Tipps“ = „Karte mit Lieblingscafés“)',
                  en: 'Paraphrase match (tips = card with favorite cafés)',
                  ne: 'समानार्थी मिलान (सुझाव = मनपर्ने क्याफे र बेकरीको कार्ड)',
                },
                evidence: 'Am Ende gebe ich allen Gästen eine kleine Karte mit meinen persönlichen Lieblingscafés und Bäckereien abseits der Hauptstraße.',
                explain: {
                  en: 'Instead of selling souvenirs, she gives every guest a little card listing her personal favorite cafés and bakeries, so Richtig.',
                  ne: 'कुनै सामान बेच्नुको सट्टा उनले सबै पाहुनालाई आफ्ना मनपर्ने क्याफे र बेकरीको सूची भएको सानो कार्ड दिन्छिन्। त्यसैले Richtig सही छ।',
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
          'Lesen Sie den Reiseblog und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauerte Lakshmis Busfahrt nach Konstanz?',
          options: [
            { key: 'a', label: 'a', text: 'Drei Stunden.' },
            { key: 'b', label: 'b', text: 'Vier Stunden.' },
            { key: 'c', label: 'c', text: 'Fünf Stunden.' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mit dem Fernbus durch Süddeutschland – mein erstes Wochenende in Konstanz',
            subhead: 'Reiseblog „Rucksack & Ticket“ · von Lakshmi Shrestha · 19. September',
            paragraphs: [
              {
                de: 'Ich heiße Lakshmi, bin 20 Jahre alt und komme aus Kathmandu. Am letzten Wochenende wollte ich zum ersten Mal den Bodensee sehen und nach Konstanz reisen. Zuerst habe ich nach einer direkten Zugverbindung gesucht, aber der Zug war mir mit 68 Euro leider zu teuer, deshalb habe ich schon drei Wochen vorher ein Fernbusticket für nur 14 Euro gebucht. Die Fahrt dauerte zwar fünf Stunden, doch ich hatte einen schönen Fensterplatz und kostenloses WLAN im Bus.',
                marks: [
                  ['der Zug war mir mit 68 Euro leider zu teuer, deshalb habe ich schon drei Wochen vorher ein Fernbusticket für nur 14 Euro gebucht.', 'answer'],
                  ['fünf Stunden', 'clue'],
                ],
              },
              {
                de: 'Bis kurz vor dem Ziel lief alles super, aber vor der Brücke nach Konstanz standen wir lange im Stau. Ich war kurz nervös, weil der Bus fünfunddreißig Minuten Verspätung hatte und die Rezeption meiner Jugendherberge normalerweise um 19 Uhr schließt. Zum Glück habe ich direkt aus dem Bus dort angerufen: Eine sehr freundliche Mitarbeiterin hat extra bis 19 Uhr 45 auf mich gewartet und mir meinen Schlüssel gegeben.',
                marks: [
                  ['Ich war kurz nervös, weil der Bus fünfunddreißig Minuten Verspätung hatte und die Rezeption meiner Jugendherberge normalerweise um 19 Uhr schließt.', 'answer'],
                  ['bis 19 Uhr 45 auf mich gewartet', 'clue'],
                ],
              },
              {
                de: 'In der Jugendherberge „Seeblick“ teilte ich ein helles Vierbettzimmer mit drei anderen Studentinnen aus Spanien, Polen und Österreich. Für eine Nacht habe ich 29 Euro inklusive Frühstücksbuffet bezahlt. Restaurants direkt am See waren uns abends zu teuer, also haben wir zusammen eingekauft: In der großen Gästeküche haben wir am Samstagabend alle zusammen Nudeln gekocht, um Geld zu sparen. Dabei haben wir viel gelacht und Reisetipps ausgetauscht.',
                marks: [
                  ['Restaurants direkt am See waren uns abends zu teuer', 'trap'],
                  ['In der großen Gästeküche haben wir am Samstagabend alle zusammen Nudeln gekocht, um Geld zu sparen.', 'answer'],
                ],
              },
              {
                de: 'Am Samstagnachmittag habe ich eine neunzig Minuten lange Stadtführung durch die historische Altstadt mitgemacht. Zuerst hatte ich etwas Angst, nicht alles auf Deutsch zu verstehen, aber der Stadtführer sprach sehr deutlich und langsam und zeigte uns alte Fotos. So konnte ich fast jede Geschichte gut mitverfolgen. Am besten gefiel mir am Ende der tolle Blick vom hohen Münsterturm über den ganzen See.',
                marks: [
                  ['neunzig Minuten lange Stadtführung', 'trap'],
                  ['Zuerst hatte ich etwas Angst, nicht alles auf Deutsch zu verstehen, aber der Stadtführer sprach sehr deutlich und langsam und zeigte uns alte Fotos.', 'answer'],
                ],
              },
              {
                de: 'Am Sonntagabend ging es mit dem Fernbus wieder zurück. Eine Sache habe ich auf dieser Reise gelernt, die ich euch gern als Tipp mitgebe: Nehmt unbedingt einen warmen Pullover und eine Flasche Wasser in den kleinen Rucksack mit, denn der große Koffer bleibt während der ganzen Fahrt unten im Gepäckraum. Im Bus war die Klimaanlage nämlich ziemlich kalt, und ich war sehr froh über meine warme Jacke!',
                marks: [
                  ['Nehmt unbedingt einen warmen Pullover und eine Flasche Wasser in den kleinen Rucksack mit, denn der große Koffer bleibt während der ganzen Fahrt unten im Gepäckraum.', 'answer'],
                  ['Klimaanlage nämlich ziemlich kalt', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum hat Lakshmi für die Reise den Fernbus gewählt?',
            options: [
              { key: 'a', label: 'a', text: 'Weil das Busticket viel günstiger als der Zug war.' },
              { key: 'b', label: 'b', text: 'Weil am Wochenende keine Züge nach Konstanz fuhren.' },
              { key: 'c', label: 'c', text: 'Weil der Bus schneller als der Zug war.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Preis-Begründung („zu teuer“ vs. „nur 14 Euro“)',
              en: 'Price-reason check (68 € train vs. 14 € bus)',
              ne: 'मूल्यको कारण चिन्ने जाँच (६८ युरो रेल बनाम १४ युरो बस)',
            },
            evidence: 'der Zug war mir mit 68 Euro leider zu teuer, deshalb habe ich schon drei Wochen vorher ein Fernbusticket für nur 14 Euro gebucht.',
            explain: {
              en: 'There were direct trains, and the bus took five hours, so speed was not the reason. She chose the bus because 14 euros was much cheaper than the 68-euro train (a).',
              ne: 'सिधा रेल चल्थ्यो र बसलाई ५ घण्टा लाग्यो, तर रेलको ६८ युरो महँगो भएकाले उनले १४ युरोको सस्तो बस टिकट रोजिन् (a)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Warum war Lakshmi am Ende der Busfahrt kurz nervös?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie ihren Koffer im Bus vergessen hatte.' },
              { key: 'b', label: 'b', text: 'Weil sie den Weg zur Jugendherberge nicht kannte.' },
              { key: 'c', label: 'c', text: 'Weil der Bus Verspätung hatte und die Rezeption bald schloss.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Direkte Ursachen-Prüfung („nervös, weil …“)',
              en: 'Direct cause-clause check',
              ne: 'स्पष्ट कारण वाक्य चिन्ने जाँच',
            },
            evidence: 'Ich war kurz nervös, weil der Bus fünfunddreißig Minuten Verspätung hatte und die Rezeption meiner Jugendherberge normalerweise um 19 Uhr schließt.',
            explain: {
              en: 'Traffic before Konstanz delayed the bus by 35 minutes, and hostel reception usually closes at 19:00, which made her briefly nervous (c).',
              ne: 'कोन्स्तान्जअगाडि जामले बस ३५ मिनेट ढिलो भयो र युथ होस्टेलको रिसेप्सन सामान्यतया १९ बजे बन्द हुने भएकाले उनी एकछिन आत्तिइन् (c)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was haben Lakshmi und ihre Zimmernachbarinnen am Samstagabend gemacht?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sind in ein teures Restaurant am See gegangen.' },
              { key: 'b', label: 'b', text: 'Sie haben zusammen in der Gästeküche gekocht.' },
              { key: 'c', label: 'c', text: 'Sie haben ein Konzert im Hafen besucht.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gegensatz-Falle („Restaurants zu teuer, also …“)',
              en: 'Rejected option vs. actual evening plan trap',
              ne: 'अस्वीकृत रेस्टुरेन्ट र वास्तविक योजनाको जाल',
            },
            evidence: 'In der großen Gästeküche haben wir am Samstagabend alle zusammen Nudeln gekocht, um Geld zu sparen.',
            explain: {
              en: 'Lakeside restaurants were too pricey for them, so they shopped and cooked pasta together in the hostel’s guest kitchen (b).',
              ne: 'तालछेउका रेस्टुरेन्ट महँगा भएकाले उनीहरूले सँगै सामान किनेर होस्टेलको गेस्ट किचनमा पास्ता पकाए (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Wie fand Lakshmi die Stadtführung am Samstag?',
            options: [
              { key: 'a', label: 'a', text: 'Sehr gut, weil der Stadtführer deutlich und langsam sprach.' },
              { key: 'b', label: 'b', text: 'Zu schwer, weil sie fast nichts verstanden hat.' },
              { key: 'c', label: 'c', text: 'Zu lang, weil sie zwei Stunden laufen mussten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Erwartung-vs.-Ergebnis-Falle („Zuerst Angst, aber …“)',
              en: 'Initial worry vs. actual experience trap',
              ne: 'सुरुको डर र वास्तविक अनुभवको जाल',
            },
            evidence: 'Zuerst hatte ich etwas Angst, nicht alles auf Deutsch zu verstehen, aber der Stadtführer sprach sehr deutlich und langsam und zeigte uns alte Fotos.',
            explain: {
              en: 'She only worried beforehand ("Zuerst hatte ich etwas Angst"), and the tour was 90 minutes, not two hours. In reality, the guide spoke clearly and slowly so she enjoyed it (a).',
              ne: 'सुरुमा मात्र नबुझिएला कि भन्ने डर थियो र टुर ९० मिनेटको थियो। गाइडले स्पष्ट र बिस्तारै बोलेकोले उनलाई निकै राम्रो लाग्यो (a)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Welchen Tipp gibt Lakshmi für lange Busfahrten?',
            options: [
              { key: 'a', label: 'a', text: 'Man soll keinen großen Koffer mitnehmen.' },
              { key: 'b', label: 'b', text: 'Man soll immer einen Sitzplatz ganz hinten reservieren.' },
              { key: 'c', label: 'c', text: 'Man soll Pullover und Wasser im kleinen Rucksack griffbereit haben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Reisetipp-Zusammenfassung (Koffer unten vs. Rucksack oben)',
              en: 'Carry-on tip paraphrase check',
              ne: 'सानो झोलामा के राख्ने भन्ने सुझावको जाँच',
            },
            evidence: 'Nehmt unbedingt einen warmen Pullover und eine Flasche Wasser in den kleinen Rucksack mit, denn der große Koffer bleibt während der ganzen Fahrt unten im Gepäckraum.',
            explain: {
              en: 'Because the big suitcase stays locked underneath the bus and the AC gets cold, Lakshmi advises keeping a warm sweater and water in your small daypack (c).',
              ne: 'ठूलो सुटकेस यात्राभरि बसको तलको डिब्बामा रहने र एसी चिसो हुने भएकाले सानो ब्यागमा न्यानो स्वेटर र पानी साथमै राख्न लक्ष्मी सुझाव दिन्छिन् (c)।',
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
          'Lesen Sie die Informationstafel der Jugendherberge „Altes Tor“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bis wann müssen die Gäste am Abreisetag ihr Zimmer räumen?',
          options: [
            { key: 'a', label: 'a', text: 'Bis 9:00 Uhr.' },
            { key: 'b', label: 'b', text: 'Bis 10:00 Uhr.' },
            { key: 'c', label: 'c', text: 'Bis 15:00 Uhr.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Jugendherberge „Altes Tor“ Nürnberg · Hausinfo & Wegweiser',
            subhead: 'Rezeption: täglich 7:00–21:00 Uhr · Check-in ab 15:00 Uhr · Check-out bis 10:00 Uhr · Kostenloses WLAN im ganzen Haus',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Gepäckraum mit kostenlosen Schließfächern für frühe Anreise und späte Abreise (Vorhängeschloss bitte selbst mitbringen oder für 4 Euro an der Rezeption kaufen), Waschmaschine und Trockner (Waschmünzen an der Rezeption, 3 Euro pro Gang), Fahrradkeller (nur mit Zimmerkarte zugänglich).',
                marks: [
                  ['kostenlosen Schließfächern', 'trap'],
                  ['Vorhängeschloss bitte selbst mitbringen oder für 4 Euro an der Rezeption kaufen', 'answer'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Rezeption & Infotheke (Stadtpläne gratis, Anmeldung für tägliche Stadtführungen), Speisesaal (Frühstück Mo–Sa 7:00–9:30 Uhr, So 7:30–10:00 Uhr; warmes Abendessen nur nach Vorbestellung bis 12:00 Uhr mittags), Café-Ecke mit Kaffeeautomat.',
                marks: [
                  ['Speisesaal', 'clue'],
                  ['warmes Abendessen nur nach Vorbestellung bis 12:00 Uhr mittags', 'answer'],
                ],
              },
              {
                de: '1. Stock: Zimmer 101–115 (4-Bett- und 6-Bett-Zimmer), große Gästeküche mit Kühlschrank und Herd (geöffnet von 11:00 bis 22:00 Uhr – bitte Geschirr sofort nach dem Kochen selbst abwaschen!), Getränkeautomat.',
                marks: [
                  ['große Gästeküche', 'clue'],
                  ['geöffnet von 11:00 bis 22:00 Uhr', 'trap'],
                ],
              },
              {
                de: '2. Stock: Zimmer 201–212 (Einzel- und Doppelzimmer mit eigenem Bad), ruhiger Lese- und Arbeitsraum mit Steckdosen und Drucker (Ausdrucke 0,20 Euro pro Seite, Bezahlung an der Rezeption).',
                marks: [
                  ['2. Stock: Zimmer 201–212 (Einzel- und Doppelzimmer mit eigenem Bad), ruhiger Lese- und Arbeitsraum mit Steckdosen und Drucker', 'answer'],
                ],
              },
              {
                de: '3. Stock: Aufenthaltsraum „Dachblick“ mit Tischkicker, Brettspielen und Fernseher (offen bis 22:30 Uhr), kleine Dachterrasse (ab 22:00 Uhr wegen der Nachbarn geschlossen).',
                marks: [
                  ['Aufenthaltsraum „Dachblick“', 'clue'],
                  ['ab 22:00 Uhr wegen der Nachbarn geschlossen', 'trap'],
                ],
              },
              {
                de: 'Wichtige Hausregeln & Service: Nachtruhe im ganzen Haus ab 22:00 Uhr. Bettwäsche ist im Preis enthalten; Handtücher können Sie für 2,50 Euro an der Rezeption ausleihen. Der Nachteingang funktioniert ab 21:00 Uhr automatisch mit Ihrer digitalen Zimmerkarte. Rauchen ist im gesamten Gebäude verboten.',
                marks: [
                  ['Bettwäsche ist im Preis enthalten; Handtücher können Sie für 2,50 Euro an der Rezeption ausleihen.', 'answer'],
                  ['Der Nachteingang funktioniert ab 21:00 Uhr automatisch mit Ihrer digitalen Zimmerkarte.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie kommen schon um 11 Uhr an und möchten Ihren Koffer im Gepäckraum einschließen. Sie haben kein eigenes Schloss dabei. Was können Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sie bekommen das Vorhängeschloss kostenlos im Gepäckraum.' },
              { key: 'b', label: 'b', text: 'Sie können an der Rezeption ein Schloss für 4 Euro kaufen.' },
              { key: 'c', label: 'c', text: 'Sie können den Gepäckraum erst ab 15 Uhr nutzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Klammer-Falle („kostenlose Schließfächer“ vs. „Schloss 4 Euro“)',
              en: 'Free locker vs. paid padlock trap',
              ne: 'निःशुल्क लकर र ४ युरोको तालाको जाल',
            },
            evidence: 'Vorhängeschloss bitte selbst mitbringen oder für 4 Euro an der Rezeption kaufen',
            explain: {
              en: 'The lockers themselves are free for early arrivals, but the padlock is NOT free — you must bring one or buy one at reception for 4 euros (b).',
              ne: 'लकर मात्र निःशुल्क हो र चाँडो आउँदा पनि प्रयोग गर्न मिल्छ, तर ताला निःशुल्क होइन — रिसेप्सनमा ४ युरोमा किन्न सकिन्छ (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten heute Abend im Speisesaal der Jugendherberge warm zu Abend essen. Worauf müssen Sie achten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen das Abendessen bis 12 Uhr mittags vorbestellen.' },
              { key: 'b', label: 'b', text: 'Das Abendessen gibt es nur am Sonntag.' },
              { key: 'c', label: 'c', text: 'Man darf im Speisesaal nur selbst gekochtes Essen essen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Frist-Falle in Klammern („bis 12:00 Uhr mittags“)',
              en: 'Pre-order deadline inside brackets check',
              ne: 'कोष्ठकभित्रको अर्डर समयसीमाको जाँच',
            },
            evidence: 'warmes Abendessen nur nach Vorbestellung bis 12:00 Uhr mittags',
            explain: {
              en: 'In the ground-floor dining hall, hot dinner is only served if you pre-order it by 12:00 noon ("nur nach Vorbestellung bis 12:00 Uhr mittags") (a).',
              ne: 'भुइँतलाको खाना खाने हलमा बेलुकाको तातो खाना खान दिउँसो १२ बजेभित्रै पहिले अर्डर ("Vorbestellung") गर्नुपर्छ (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie müssen Ihre Zugfahrkarte für morgen ausdrucken. Wohin gehen Sie?',
            options: [
              { key: 'a', label: 'a', text: 'In das Untergeschoss.' },
              { key: 'b', label: 'b', text: 'In den 1. Stock neben die Gästeküche.' },
              { key: 'c', label: 'c', text: 'In den 2. Stock in den Lese- und Arbeitsraum.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Etagen-Zuordnung (Drucker im 2. Stock)',
              en: 'Floor-directory lookup check',
              ne: 'सही तला चिन्ने जाँच (प्रिन्टर दोस्रो तलामा)',
            },
            evidence: '2. Stock: Zimmer 201–212 (Einzel- und Doppelzimmer mit eigenem Bad), ruhiger Lese- und Arbeitsraum mit Steckdosen und Drucker',
            explain: {
              en: 'The quiet reading and study room with power outlets and a printer ("Drucker") is located on the 2nd floor (c).',
              ne: 'बिजुली सकेट र प्रिन्टर ("Drucker") भएको शान्त पढ्ने र काम गर्ने कोठा दोस्रो तलामा छ (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie kommen am Abend erst um 22 Uhr 15 von einem Ausflug zurück in die Jugendherberge. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie kommen nach 21 Uhr nicht mehr ins Haus.' },
              { key: 'b', label: 'b', text: 'Sie können den Nachteingang mit Ihrer Zimmerkarte öffnen.' },
              { key: 'c', label: 'c', text: 'Sie können um 22 Uhr 15 noch in der Gästeküche kochen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Rezeptionszeit-vs.-Nachteingang-Falle (21 Uhr)',
              en: 'Reception closing time vs. night-entrance trap',
              ne: 'रिसेप्सन बन्द समय र रात्रिकालीन ढोकाको जाल',
            },
            evidence: 'Der Nachteingang funktioniert ab 21:00 Uhr automatisch mit Ihrer digitalen Zimmerkarte.',
            explain: {
              en: 'Reception closes at 21:00 and the guest kitchen closes at 22:00, so cooking at 22:15 is not allowed. However, you can enter anytime after 21:00 using your digital room card at the night entrance (b).',
              ne: 'रिसेप्सन २१ बजे र गेस्ट किचन २२ बजे बन्द हुन्छ, त्यसैले २२:१५ मा पकाउन मिल्दैन। तर २१ बजेपछि डिजिटल कोठा कार्डले रात्रिकालीन ढोका खोलेर भित्र छिर्न मिल्छ (b)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie haben vergessen, ein Handtuch einzupacken. Was gilt in der Jugendherberge?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können ein Handtuch für 2,50 Euro an der Rezeption mieten.' },
              { key: 'b', label: 'b', text: 'Handtücher sind wie die Bettwäsche schon kostenlos im Zimmer.' },
              { key: 'c', label: 'c', text: 'Die Jugendherberge hat leider keine Handtücher.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verwechslungs-Falle (Bettwäsche gratis ≠ Handtücher)',
              en: 'Bed-linen included vs. paid towels trap',
              ne: 'तन्ना निःशुल्क तर तौलिया सशुल्क हुने जाल',
            },
            evidence: 'Bettwäsche ist im Preis enthalten; Handtücher können Sie für 2,50 Euro an der Rezeption ausleihen.',
            explain: {
              en: 'Only bed linen ("Bettwäsche") is included in the room price. Towels ("Handtücher") can be rented at reception for 2.50 euros (a).',
              ne: 'ओछ्यानको तन्ना मात्र कोठाको भाडामा समावेश छ। तौलिया ("Handtücher") रिसेप्सनमा २,५० युरो तिरेर भाडामा लिन सकिन्छ (a)।',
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
          'Lesen Sie die E-Mail des Reisebüros und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wohin reist Frau Shrestha am 12. Oktober?',
          options: [
            { key: 'a', label: 'a', text: 'Nach Freiburg.' },
            { key: 'b', label: 'b', text: 'Nach Stuttgart.' },
            { key: 'c', label: 'c', text: 'Nach Basel.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'email',
            header: 'Wichtige Reiseinfo: Ihre Bahn- und Busreise nach Freiburg am 12. Oktober',
            subhead: 'Von: kundenservice@reisen-unterwegs.de · An: Lakshmi Shrestha · Betreff: Fahrplanänderung & Stadtführung',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, wir freuen uns auf Ihre Wochenendreise nach Freiburg und schicken Ihnen heute wichtige aktuelle Änderungen zu Ihrem Fahrplan. Wegen Bauarbeiten zwischen Karlsruhe und Offenburg ändert sich Ihre Abfahrt am Morgen: Ihr Zug RE 47 fährt deshalb am Samstag, dem 12. Oktober, nicht um 8:10 Uhr von Gleis 2, sondern fünfzehn Minuten später um 8:25 Uhr von Gleis 11 ab. Ihre alte Fahrkarte und Ihre Sitzplatzreservierung bleiben automatisch gültig — Sie müssen kein neues Ticket kaufen.',
                marks: [
                  ['nicht um 8:10 Uhr von Gleis 2', 'trap'],
                  ['fünfzehn Minuten später um 8:25 Uhr von Gleis 11 ab.', 'answer'],
                  ['kein neues Ticket kaufen', 'clue'],
                ],
              },
              {
                de: 'Durch die leichte Verspätung kommen Sie um 10:55 Uhr am Hauptbahnhof Freiburg an. Für die Fahrt zu Ihrer Jugendherberge beachten Sie bitte eine Umleitung: Die Straßenbahn Linie 3 fährt am Samstagvormittag wegen des großen Wochenmarktes leider nicht durch die Innenstadt. Nehmen Sie bitte den Bus Linie 18 direkt ab Ausgang „West“ bis zur Haltestelle „Waldsee“ — der Bus fährt alle zehn Minuten und hält direkt vor Ihrer Unterkunft.',
                marks: [
                  ['Die Straßenbahn Linie 3 fährt am Samstagvormittag wegen des großen Wochenmarktes leider nicht', 'trap'],
                  ['Nehmen Sie bitte den Bus Linie 18 direkt ab Ausgang „West“ bis zur Haltestelle „Waldsee“', 'answer'],
                ],
              },
              {
                de: 'Am Samstagnachmittag um 14:00 Uhr startet Ihre gebuchte Stadtführung „Altstadt & Bächle“. Unser Stadtführer Herr Albrecht wartet am Martinstor und trägt als Erkennungszeichen einen gelben Regenschirm. Bitte ziehen Sie bequeme Schuhe an, weil die alten Gassen Pflastersteine haben. Noch ein wichtiger Hinweis zu den Kosten: Der Eintritt ins kleine Stadtmuseum am Ende kostet 5 Euro extra und muss vor Ort bar bezahlt werden.',
                marks: [
                  ['trägt als Erkennungszeichen einen gelben Regenschirm.', 'answer'],
                  ['Der Eintritt ins kleine Stadtmuseum am Ende kostet 5 Euro extra und muss vor Ort bar bezahlt werden.', 'answer'],
                ],
              },
              {
                de: 'Für Ihre Rückfahrt am Sonntag, dem 13. Oktober, startet Ihr Fernbus planmäßig um 17:40 Uhr vom Zentralen Omnibusbahnhof (ZOB) direkt neben dem Hauptbahnhof. Bitte seien Sie mindestens zwanzig Minuten vor Abfahrt dort und halten Sie einen gültigen Ausweis oder Reisepass sowie Ihren Buchungscode auf dem Handy oder auf Papier bereit. Bei Fragen erreichen Sie unsere Hotline täglich von 8:00 bis 18:00 Uhr. Gute Reise wünscht Ihr Team von Reisen-Unterwegs!',
                marks: [
                  ['halten Sie einen gültigen Ausweis oder Reisepass sowie Ihren Buchungscode auf dem Handy oder auf Papier bereit.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was ändert sich bei Frau Shresthas Zug am Samstagmorgen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie muss eine neue Fahrkarte kaufen.' },
              { key: 'b', label: 'b', text: 'Der Zug fährt schon fünfzehn Minuten früher ab.' },
              { key: 'c', label: 'c', text: 'Der Zug fährt um 8 Uhr 25 von Gleis 11 ab.' },
            ],
            answer: 'c',
            trapTag: {
              de: '„nicht … sondern“-Falle (Zeit & Gleis)',
              en: '"Not ... but" time & platform change trap',
              ne: '"यो होइन, त्यो" समय र प्लेटफर्म परिवर्तनको जाल',
            },
            evidence: 'Ihr Zug RE 47 fährt deshalb am Samstag, dem 12. Oktober, nicht um 8:10 Uhr von Gleis 2, sondern fünfzehn Minuten später um 8:25 Uhr von Gleis 11 ab.',
            explain: {
              en: 'Her old ticket stays valid ("kein neues Ticket") and the train leaves 15 minutes LATER, not earlier — at 8:25 from platform 11 (c).',
              ne: 'पुरानै टिकट चल्छ र रेल १५ मिनेट चाँडो होइन, ढिलो बिहान ८:२५ मा प्लेटफर्म ११ बाट छुट्छ (c)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wie soll Frau Shrestha in Freiburg vom Hauptbahnhof zur Jugendherberge fahren?',
            options: [
              { key: 'a', label: 'a', text: 'Mit der Straßenbahn Linie 3.' },
              { key: 'b', label: 'b', text: 'Mit dem Bus Linie 18 ab Ausgang West.' },
              { key: 'c', label: 'c', text: 'Mit dem Taxi, weil keine Busse fahren.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Umleitungs-Falle (Tram 3 gesperrt → Bus 18)',
              en: 'Detour trap (tram blocked → bus 18)',
              ne: 'बाटो बदलिएको जाल (ट्राम ३ बन्द → बस १८)',
            },
            evidence: 'Nehmen Sie bitte den Bus Linie 18 direkt ab Ausgang „West“ bis zur Haltestelle „Waldsee“',
            explain: {
              en: 'Tram line 3 does not run through the center because of the morning market. She should take bus line 18 from exit "West" straight to the hostel (b).',
              ne: 'साप्ताहिक बजारले गर्दा ट्राम नम्बर ३ सहरको बीचबाट चल्दैन। उनले पश्चिम गेट ("Ausgang West") बाट बस नम्बर १८ चढ्नुपर्छ (b)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Woran erkennt Frau Shrestha am Nachmittag den Stadtführer?',
            options: [
              { key: 'a', label: 'a', text: 'An seinem gelben Regenschirm.' },
              { key: 'b', label: 'b', text: 'An seiner gelben Jacke.' },
              { key: 'c', label: 'c', text: 'An einem roten Schild mit ihrem Namen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Detail-Wort-Falle (gelber Regenschirm ≠ gelbe Jacke)',
              en: 'Color-item swap trap (umbrella vs. jacket)',
              ne: 'रङ मिल्ने वस्तु साटिने जाल (पहेँलो छाता बनाम ज्याकेट)',
            },
            evidence: 'Unser Stadtführer Herr Albrecht wartet am Martinstor und trägt als Erkennungszeichen einen gelben Regenschirm.',
            explain: {
              en: 'Watch the exact object: both options mention yellow, but Herr Albrecht carries a yellow umbrella ("einen gelben Regenschirm") as his sign (a).',
              ne: 'वस्तु राम्ररी हेर्नुहोस्: गाइड हेर आल्ब्रेख्तले चिनाउनका लागि पहेँलो ज्याकेट होइन, पहेँलो छाता ("gelben Regenschirm") बोकेका हुन्छन् (a)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was gilt für den Besuch im kleinen Stadtmuseum am Ende der Führung?',
            options: [
              { key: 'a', label: 'a', text: 'Der Eintritt ist schon im Preis der Stadtführung enthalten.' },
              { key: 'b', label: 'b', text: 'Man kann den Eintritt nur mit Karte bezahlen.' },
              { key: 'c', label: 'c', text: 'Der Eintritt kostet fünf Euro extra und wird bar bezahlt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zusatzkosten- & Zahlungsart-Falle („extra“ + „bar“)',
              en: 'Extra fee & cash-only check',
              ne: 'अतिरिक्त शुल्क र नगद भुक्तानीको जाँच',
            },
            evidence: 'Der Eintritt ins kleine Stadtmuseum am Ende kostet 5 Euro extra und muss vor Ort bar bezahlt werden.',
            explain: {
              en: 'The museum admission is NOT included in the tour price: it costs 5 euros extra and must be paid in cash ("bar") on site (c).',
              ne: 'म्युजियमको टिकट टुर शुल्कमा समावेश छैन: ५ युरो अतिरिक्त लाग्छ र त्यहीँ नगद ("bar") तिर्नुपर्छ (c)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was braucht Frau Shrestha am Sonntag beim Einsteigen in den Fernbus?',
            options: [
              { key: 'a', label: 'a', text: 'Nur das ausgedruckte Ticket auf Papier.' },
              { key: 'b', label: 'b', text: 'Einen gültigen Ausweis und ihren Buchungscode.' },
              { key: 'c', label: 'c', text: 'Eine extra Platzkarte vom Bahnhofsschalter.' },
            ],
            answer: 'b',
            trapTag: {
              de: '„oder“-Falle (Handy ODER Papier, nicht „nur Papier“)',
              en: '"Phone or paper" vs. "paper only" trap',
              ne: '"मोबाइल वा कागज" बनाम "कागज मात्र" को जाल',
            },
            evidence: 'Bitte seien Sie mindestens zwanzig Minuten vor Abfahrt dort und halten Sie einen gültigen Ausweis oder Reisepass sowie Ihren Buchungscode auf dem Handy oder auf Papier bereit.',
            explain: {
              en: 'The booking code works on a phone OR on paper (so "nur auf Papier" is wrong). She needs a valid ID/passport plus her booking code (b).',
              ne: 'बुकिङ कोड मोबाइल वा कागज जुनमा भए पनि चल्छ ("कागज मात्र" गलत हो)। उनलाई मान्य परिचयपत्र वा पासपोर्ट र बुकिङ कोड चाहिन्छ (b)।',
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
          'Lesen Sie die sechs Reiseanzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Herr Weber möchte mit seiner 10-jährigen Tochter günstig und direkt mit dem Bus von München nach Innsbruck fahren und zwei große Koffer mitnehmen.',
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
                title: 'Fernbus „AlpenExpress“ – Direkt & Günstig',
                de: 'Täglich viermal direkt von München über Augsburg nach Innsbruck und Bozen – ab 11,90 Euro! Ein großer Koffer (bis 20 kg) und ein kleines Handgepäckstück pro Person sind im Preis inklusive. Kostenloses WLAN und Steckdosen an jedem Platz. Kinder bis 12 Jahre zahlen die Hälfte.',
                marks: [
                  ['direkt von München über Augsburg nach Innsbruck', 'clue'],
                  ['Ein großer Koffer (bis 20 kg)', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Jugendherberge „Flussufer“ Passau',
                de: 'Schlafen direkt an der Donau, nur fünf Minuten zu Fuß vom Bahnhof! Moderne 2-, 4- und 6-Bett-Zimmer inklusive großem Frühstücksbuffet ab 31 Euro pro Nacht. Gruppen ab 6 Personen erhalten 15 % Rabatt. Achtung: Haustiere sind im Haus leider nicht erlaubt.',
                marks: [
                  ['ab 31 Euro pro Nacht', 'trap'],
                  ['Achtung: Haustiere sind im Haus leider nicht erlaubt.', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Stadtführung „Altstadt im Abendlicht“',
                de: 'Entdecken Sie zu Fuß geheime Innenhöfe, alte Brücken und spannende Geschichten aus 800 Jahren Stadtgeschichte! Jeden Donnerstag, Freitag und Samstag um 19:30 Uhr ab Domplatz (Dauer: 90 Minuten). Preis: 14 Euro, Studierende und Schüler 9 Euro. Anmeldung bis 17:00 Uhr telefonisch oder online.',
                marks: [
                  ['Jeden Donnerstag, Freitag und Samstag um 19:30 Uhr ab Domplatz (Dauer: 90 Minuten).', 'answer'],
                  ['Studierende und Schüler 9 Euro.', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Gepäckservice „Freie Hände“ am Hauptbahnhof',
                de: 'Sie haben vor Ihrer Zugabfahrt noch ein paar Stunden Zeit für die Stadt, möchten aber Ihren schweren Koffer nicht tragen? Geben Sie Koffer, Rucksäcke oder Kinderwagen bei uns in Halle B (neben Gleis 1) sicher ab! Täglich geöffnet von 6:30 bis 22:00 Uhr. Nur 5 Euro pro Gepäckstück für den ganzen Tag.',
                marks: [
                  ['Geben Sie Koffer, Rucksäcke oder Kinderwagen bei uns in Halle B (neben Gleis 1) sicher ab!', 'answer'],
                  ['Täglich geöffnet von 6:30 bis 22:00 Uhr.', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Wander- & Buswochenende „Schwarzwald aktiv“',
                de: 'Samstag bis Sonntag: Wir fahren im modernen Reisebus ab Stuttgart in den Schwarzwald. Inklusive: eine Übernachtung im Doppelzimmer mit Frühstück und zwei geführte Bergwanderungen (jeweils 14 km, gute Kondition nötig!). Preis: 149 Euro pro Person. Nur für Erwachsene ab 18 Jahren.',
                marks: [
                  ['im modernen Reisebus', 'answer'],
                  ['zwei geführte Bergwanderungen (jeweils 14 km, gute Kondition nötig!).', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Bahncard „Regio-Spar 25“ für junge Reisende',
                de: 'Du bist unter 27 Jahre alt und fährst oft mit Regionalzügen oder dem ICE quer durch Deutschland? Mit unserer Jugend-Rabattkarte sparst du ein ganzes Jahr lang 25 % auf alle Zugfahrkarten – auch auf Sparpreise! Einmalig 39 Euro pro Jahr, sofort digital in der App nutzbar.',
                marks: [
                  ['unter 27 Jahre alt', 'clue'],
                  ['Mit unserer Jugend-Rabattkarte sparst du ein ganzes Jahr lang 25 % auf alle Zugfahrkarten – auch auf Sparpreise!', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Sonia kommt am Sonntagvormittag mit dem Fernbus an und ihr Zug fährt erst um 18 Uhr weiter. Sie möchte ohne ihren großen Koffer ein paar Stunden durch die Stadt spazieren.',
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
              de: 'Öffnungstag- & Service-Passung (Sonntag + Koffer abgeben)',
              en: 'Open-Sunday & luggage-storage match',
              ne: 'आइतबार खुल्ने र सुटकेस राख्ने सेवाको मिलान',
            },
            evidence: 'Geben Sie Koffer, Rucksäcke oder Kinderwagen bei uns in Halle B (neben Gleis 1) sicher ab! Täglich geöffnet von 6:30 bis 22:00 Uhr.',
            explain: {
              en: 'Ad (d) is open daily ("Täglich", so Sunday works) right at the main station and safely stores heavy suitcases for the whole day for 5 euros.',
              ne: 'विज्ञापन (d) मुख्य स्टेसनमै दैनिक ("Täglich", आइतबार पनि) खुल्छ र दिनभरि ५ युरोमा सुटकेस सुरक्षित राख्न मिल्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Familie Beck möchte mit ihrem kleinen Hund übers Wochenende in einer günstigen Jugendherberge direkt in Passau übernachten.',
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
              de: 'Null-Treffer-Falle („Haustiere sind leider nicht erlaubt“)',
              en: 'No-match "0" trap (no pets allowed)',
              ne: 'कुनै नमिलेको "0" जाल (पाल्तु जनावर मनाही)',
            },
            evidence: 'Achtung: Haustiere sind im Haus leider nicht erlaubt.',
            explain: {
              en: 'Ad (b) looks perfect at first (cheap youth hostel in Passau), but the final sentence forbids pets ("Haustiere sind im Haus leider nicht erlaubt"). Since they have a dog, no ad fits (0).',
              ne: 'विज्ञापन (b) सुरुमा पासाउको सस्तो युथ होस्टेल जस्तो मिले पनि अन्तिम वाक्यमा पाल्तु जनावर मनाही छ ("Haustiere ... nicht erlaubt")। उनीहरूसँग कुकुर भएकाले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Lakshmi (20) reist in diesem Jahr fast jedes zweite Wochenende mit dem Zug durch Deutschland und sucht eine günstige Karte, mit der sie bei allen Bahnfahrten Geld sparen kann.',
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
              de: 'Alters- & Rabatt-Passung (unter 27 + alle Zugfahrkarten)',
              en: 'Youth age & all-train discount card match',
              ne: 'युवा उमेर र सबै रेल टिकटमा छुटको मिलान',
            },
            evidence: 'Mit unserer Jugend-Rabattkarte sparst du ein ganzes Jahr lang 25 % auf alle Zugfahrkarten – auch auf Sparpreise!',
            explain: {
              en: 'Ad (f) fits Lakshmi completely: she is 20 (under 27), travels often by train across Germany, and saves 25% on all train tickets for a whole year.',
              ne: 'विज्ञापन (f) लक्ष्मीसँग पूरै मिल्छ: उनी २० वर्षकी (२७ मुनि) छिन्, बारम्बार रेलमा यात्रा गर्छिन् र वर्षभरि सबै रेल टिकटमा २५% छुट पाउँछिन्।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'David studiert Geschichte und möchte am Freitagabend nach dem Abendessen eine Stadtführung zu Fuß durch die Altstadt machen.',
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
              de: 'Tag-, Uhrzeit- & Themen-Passung (Freitag 19:30 + Geschichte)',
              en: 'Friday evening & old-town history tour match',
              ne: 'शुक्रबार साँझ र इतिहास टुरको मिलान',
            },
            evidence: 'Jeden Donnerstag, Freitag und Samstag um 19:30 Uhr ab Domplatz (Dauer: 90 Minuten). Preis: 14 Euro, Studierende und Schüler 9 Euro.',
            explain: {
              en: 'Ad (c) runs Friday evenings at 19:30, covers 800 years of old-town history on foot, and even offers a 9-euro student discount.',
              ne: 'विज्ञापन (c) शुक्रबार साँझ १९:३० बजे चल्छ, पुरानो सहरको ८०० वर्षे इतिहास घुमाउँछ र विद्यार्थीका लागि ९ युरोको छुट पनि छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Frau Hofstetter (34) ist sehr sportlich und möchte am Wochenende eine organisierte Busreise mit langen Bergwanderungen machen.',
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
              de: 'Aktivitäts-, Alters- & Konditions-Passung (Bus + 14 km Wandern)',
              en: 'Coach trip + mountain-hiking fitness match',
              ne: 'बस यात्रा र पहाड हिँड्ने फिटनेसको मिलान',
            },
            evidence: 'Inklusive: eine Übernachtung im Doppelzimmer mit Frühstück und zwei geführte Bergwanderungen (jeweils 14 km, gute Kondition nötig!).',
            explain: {
              en: 'Ad (e) is an organized Saturday–Sunday coach weekend with two 14 km guided mountain hikes for fit adults aged 18 and over — a direct match for Frau Hofstetter.',
              ne: 'विज्ञापन (e) शनिबार–आइतबारको व्यवस्थित बस यात्रा हो जसमा १८ वर्षमाथिका फिट मान्छेका लागि १४ किमीका दुईवटा पहाडी हाइकिङ समावेश छन्।',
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
          'Sie fahren mit dem Fernbus nach Heidelberg, um Ihren Freund Moritz zu besuchen. Moritz wollte Sie um 16 Uhr am Busbahnhof abholen, aber Ihr Bus steht im Stau. Schreiben Sie eine SMS an Moritz (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Entschuldigen Sie sich und sagen Sie, warum der Bus Verspätung hat.',
            en: 'Say sorry and explain why the bus is late.',
            ne: 'माफी माग्नुहोस् र बस किन ढिलो भयो भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, wann der Bus jetzt ankommt.',
            en: 'Write what time the bus will arrive now.',
            ne: 'बस अब कति बजे आइपुग्छ भनेर समय लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie vor, wo Moritz auf Sie warten kann.',
            en: 'Suggest a place where Moritz can wait for you.',
            ne: 'मोरित्जले कहाँ पर्खिन सक्छन् भनेर एउटा ठाउँ सुझाव दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: apology + traffic-jam reason, exact new arrival time, and a concrete waiting spot.',
            ne: 'तीनै बुँदा स्पष्ट पूरा गर्नुहोस्: माफी र जामको कारण, आइपुग्ने नयाँ समय, अनि पर्खने ठोस ठाउँ।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use natural friendly SMS tone ("Hallo Moritz,", "Warte doch ...", "Bis gleich!" + first name).',
            ne: 'साथीलाई पठाउने स्वाभाविक अनौपचारिक SMS शैली ("Hallo Moritz,", "du", "Bis gleich!" + पहिलो नाम) चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the verb at the end after "weil", use clear travel words, and stay near 25–30 words.',
            ne: '"weil" पछि क्रिया वाक्यको अन्त्यमा राख्नुहोस्, स्पष्ट यात्रा शब्द प्रयोग गर्नुहोस् र २५–३० शब्द आसपास लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Moritz,\ntut mir leid, mein Fernbus hat Verspätung, weil auf der Autobahn Stau ist. Wir kommen erst um 16:40 Uhr an. Warte doch gemütlich im Café am Bahnhof!\nBis gleich!\nLakshmi',
          marks: [
            ['Hallo Moritz,', 'clue'],
            ['tut mir leid, mein Fernbus hat Verspätung, weil auf der Autobahn Stau ist.', 'answer'],
            ['erst um 16:40 Uhr an.', 'answer'],
            ['im Café am Bahnhof!', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (32 words): Warm informal SMS style, polite apology with correct verb-final word order after "weil" ("ist"), exact new arrival time (16:40), clear waiting spot (café at the station), and first-name sign-off.',
            ne: 'पूरा १०/१० (३२ शब्द): साथीलाई सुहाउने स्वाभाविक SMS शैली, माफी र "weil" पछि क्रिया अन्त्यमा ("ist"), ठ्याक्कै आइपुग्ने समय (१६:४०), पर्खने स्पष्ट ठाउँ (स्टेसनको क्याफे) र पहिलो नाम सबै मिलेको छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Moritz,\nmein Bus kommt später, weil es gibt Stau auf der Straße. Ich bin bald da.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Moritz,', 'trap'],
            ['weil es gibt Stau', 'trap'],
            ['Ich bin bald da.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (21 words): Uses stiff formal greeting and sign-off for a close friend, breaks word order after "weil" ("gibt" must go at the end), gives no apology, replaces the clock time with vague "später / bald", skips bullet 3 (where to wait), and forgets her name.',
            ne: '६,५/१० मा झर्छ (२१ शब्द): मिल्ने साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, माफी मागेन, ठ्याक्कै समय नलेखी "später / bald" मात्र लेख्यो, बुँदा ३ (कहाँ पर्खने) छुटायो र नाम पनि लेखेन।',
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
          'Sie haben für das nächste Wochenende ein Bett in der Jugendherberge „Altes Tor“ in Nürnberg gebucht. Ihre Zugverbindung kommt am Freitag erst spät am Abend an. Schreiben Sie eine E-Mail an Frau König von der Rezeption (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, warum Sie erst spät ankommen, und nennen Sie Ihre Ankunftszeit.',
            en: 'Write why you will arrive late and give your arrival time.',
            ne: 'किन ढिलो आइपुग्नुहुन्छ भनेर कारण र आइपुग्ने समय लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, wie Sie nach 21 Uhr Ihren Zimmerschlüssel bekommen.',
            en: 'Ask how you can get your room key after 9 PM.',
            ne: 'बेलुका २१ बजेपछि कोठाको चाबी कसरी लिने भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Sie Handtücher ausleihen können.',
            en: 'Ask whether you can rent towels there.',
            ne: 'त्यहाँ तौलिया भाडामा लिन मिल्छ कि मिल्दैन भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Answer all three bullets clearly: reason + exact arrival time, polite key-pickup question, and towel rental question.',
            ne: 'तीनै बुँदा स्पष्ट पूरा गर्नुहोस्: ढिलो आउने कारण र समय, चाबी कसरी लिने प्रश्न, र तौलिया भाडामा लिने प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite "Sie" throughout: "Sehr geehrte Frau König,", capital "Sie / Ihnen", "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली राख्नुहोस्: "Sehr geehrte Frau König,", ठूलो "Sie / Ihnen", "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite A2 question frames ("Könnten Sie mir bitte sagen, wie ...?"), accurate verb placement, and around 35–45 words.',
            ne: '"Könnten Sie mir bitte sagen, wie ...?" जस्तो विनम्र A2 प्रश्न ढाँचा, सही क्रिया स्थान, र करिब ३५–४५ शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau König,\n\nich habe für Freitag nur eine späte Zugverbindung bekommen, deshalb komme ich erst um 21:30 Uhr an. Könnten Sie mir bitte sagen, wie ich nach 21 Uhr meinen Zimmerschlüssel bekomme? Kann ich außerdem bei Ihnen ein Handtuch ausleihen?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau König,', 'clue'],
            ['nur eine späte Zugverbindung bekommen, deshalb komme ich erst um 21:30 Uhr an.', 'answer'],
            ['wie ich nach 21 Uhr meinen Zimmerschlüssel bekomme?', 'answer'],
            ['ein Handtuch ausleihen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (47 words): Consistent polite "Sie" tone from greeting to full-name closing, states both reason and exact clock time (21:30), uses a clean indirect question ("wie ich ... bekomme?"), and asks clearly about renting a towel.',
            ne: 'पूरा १०/१० (४७ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म एकरूप विनम्र "Sie" शैली, कारण र ठ्याक्कै समय (२१:३०), शुद्ध अप्रत्यक्ष प्रश्न ("wie ich ... bekomme?"), अनि तौलियाबारे स्पष्ट प्रश्न सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau König,\n\nich komme am Freitag sehr spät mit dem Zug in Nürnberg an. Kannst du mir meinen Schlüssel geben? Ich hoffe, das geht.\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau König,', 'trap'],
            ['sehr spät', 'trap'],
            ['Kannst du', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (27 words, under target length): Mixes "Frau König" with informal "Kannst du" and "Tschüss", omits the exact arrival time and reason, skips bullet 3 (towels) completely, and leaves out her surname.',
            ne: '६,५/१० मा झर्छ (२७ शब्द, कम लम्बाइ): "Frau König" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, ठ्याक्कै आउने समय र कारण लेखेन, बुँदा ३ (तौलिया) पूरै छुटायो र थर पनि लेखेन।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Reisen & Unterwegs“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Reisen & Unterwegs',
        cards: [
          {
            head: 'Karte 1 · Zug oder Bus',
            prompt: 'Fernbus / Regionalzug',
            cue: 'Reisen Sie lieber mit dem Zug oder mit dem Fernbus?',
          },
          {
            head: 'Karte 2 · Übernachtung',
            prompt: 'Jugendherberge / Hotel',
            cue: 'Wo übernachten Sie normalerweise, wenn Sie eine Stadt besuchen?',
          },
          {
            head: 'Karte 3 · Gepäck',
            prompt: 'Rucksack / Koffer',
            cue: 'Nehmen Sie auf Reisen lieber einen Rucksack oder einen Koffer mit?',
          },
          {
            head: 'Karte 4 · Stadtführung',
            prompt: 'Altstadt / Museum',
            cue: 'Machen Sie im Urlaub gern eine Stadtführung zu Fuß?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hallo! Ich fange einfach mit meiner ersten Karte an: Reisen Sie lieber mit dem Zug oder mit dem Fernbus?',
            en: 'Hello! I’ll start with my first card: Do you prefer traveling by train or by long-distance bus?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: तपाईं रेलमा यात्रा गर्न बढी मन पराउनुहुन्छ कि लामो दूरीको बसमा?',
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Und wo übernachten Sie meistens, wenn Sie am Wochenende eine andere Stadt besuchen?',
            en: 'And where do you usually stay overnight when you visit another city on the weekend?',
            ne: 'अनि शनिबार–आइतबार अर्को सहर घुम्न जाँदा तपाईं प्रायः कहाँ बास बस्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Guten Tag! Ich beginne mit der ersten Karte: Reisen Sie lieber mit dem Zug oder mit dem Fernbus?',
            marks: [
              ['Reisen Sie lieber mit dem Zug oder mit dem Fernbus?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für kurze Strecken fahre ich lieber mit dem Regionalzug, weil man mehr Platz hat und aufstehen kann. Wenn ein Zug aber sehr teuer ist, buche ich gern einen günstigen Fernbus. Und Sie — nehmen Sie auf Reisen lieber einen Rucksack oder einen Koffer mit?',
            marks: [
              ['fahre ich lieber mit dem Regionalzug', 'answer'],
              ['weil man mehr Platz hat', 'answer'],
              ['nehmen Sie auf Reisen lieber einen Rucksack oder einen Koffer mit?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Für zwei oder drei Tage nehme ich fast immer nur einen großen Rucksack mit, damit ich beim Umsteigen am Bahnhof schnell bin. Wo übernachten Sie denn meistens, wenn Sie eine Stadt besuchen?',
            marks: [
              ['Wo übernachten Sie denn meistens, wenn Sie eine Stadt besuchen?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Meistens schlafe ich in einer Jugendherberge, weil die Preise günstig sind und man in der Gästeküche leicht nette Leute aus anderen Ländern kennenlernt. Machen Sie im Urlaub eigentlich gern eine Stadtführung zu Fuß?',
            marks: [
              ['in einer Jugendherberge', 'answer'],
              ['Machen Sie im Urlaub eigentlich gern eine Stadtführung zu Fuß?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Ja, sehr gern! Besonders am ersten Tag finde ich eine kleine Führung durch die Altstadt super, weil man sofort gute Tipps für Cafés bekommt.',
            marks: [
              ['eine kleine Führung durch die Altstadt super', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das stimmt total! Danach kennt man sich in der Stadt gleich viel besser aus.',
            marks: [
              ['kennt man sich in der Stadt gleich viel besser aus.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a full, clear question ("Gepäck" → "Nehmen Sie lieber einen Rucksack oder einen Koffer mit?") and answer with 2 complete sentences including a reason ("weil ..."). Keep "Sie" consistent across all 4 cards.',
          ne: 'हरेक शब्द कार्डबाट पूरा स्पष्ट प्रश्न बनाउनुहोस् ("Gepäck" → "Nehmen Sie lieber einen Rucksack oder einen Koffer mit?") र कारण ("weil ...") सहित २ पूरा वाक्यमा जवाफ दिनुहोस्। चारै कार्डमा एउटै "Sie" रूप राख्नुहोस्।',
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
        promptTitle: 'Thema: Wie reisen Sie am liebsten?',
        cards: [
          {
            head: 'Punkt 1 · Verkehrsmittel',
            prompt: 'Zug, Fernbus oder Flugzeug?',
            cue: 'Wenn ich verreise, fahre ich am liebsten mit …',
          },
          {
            head: 'Punkt 2 · Mit wem?',
            prompt: 'Allein, mit Freunden oder mit der Familie?',
            cue: 'Meistens reise ich zusammen mit …',
          },
          {
            head: 'Punkt 3 · Unterkunft',
            prompt: 'Jugendherberge, Hotel oder bei Freunden?',
            cue: 'Ich übernachte meistens in …',
          },
          {
            head: 'Punkt 4 · Letzter Ausflug',
            prompt: 'Wohin sind Sie zuletzt gereist?',
            cue: 'Mein letzter Ausflug ging nach …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Wie reisen Sie am liebsten?',
            en: 'Please tell us: How do you like to travel best?',
            ne: 'कृपया हामीलाई भन्नुहोस्: तपाईंलाई कसरी यात्रा गर्न सबैभन्दा बढी मन पर्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine Frage: Planen Sie Ihre Reisen immer genau vorher, oder fahren Sie lieber spontan los?',
            en: 'Thank you, Ms. Shrestha! One more question: Do you always plan your trips carefully in advance, or do you prefer setting off spontaneously?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा अर्को प्रश्न: तपाईं सधैँ यात्रा पहिले राम्ररी योजना बनाएर गर्नुहुन्छ कि अचानक घुम्न निस्कनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, jetzt sind Sie an der Reihe. Erzählen Sie bitte: Wie reisen Sie am liebsten?',
            marks: [
              ['Wie reisen Sie am liebsten?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich am liebsten reise“. In Deutschland reise ich am liebsten mit dem Zug oder mit dem Fernbus, weil die Tickets günstig sind und ich unterwegs aus dem Fenster schauen kann. Meistens fahre ich mit zwei oder drei Freunden aus meinem Deutschkurs, weil man gemeinsam mehr Spaß hat und sich Fotos teilen kann. Beim Übernachten wähle ich fast immer eine moderne Jugendherberge in der Nähe vom Bahnhof — dort gibt es Frühstück und eine Gästeküche. Mein letzter Ausflug ging im September nach Konstanz am Bodensee: Wir haben eine tolle Stadtführung gemacht und waren oben auf dem Münsterturm.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['mit dem Zug oder mit dem Fernbus', 'answer'],
              ['mit zwei oder drei Freunden aus meinem Deutschkurs', 'answer'],
              ['eine moderne Jugendherberge in der Nähe vom Bahnhof', 'answer'],
              ['Mein letzter Ausflug ging im September nach Konstanz am Bodensee', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Planen Sie Ihre Reisen immer genau vorher, oder fahren Sie lieber spontan los?',
            marks: [
              ['Planen Sie Ihre Reisen immer genau vorher, oder fahren Sie lieber spontan los?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Fahrkarten und Unterkunft buche ich immer ein paar Wochen vorher, weil sie dann viel billiger sind. Vor Ort in der Stadt bleibe ich aber gern spontan und schaue einfach, welche Cafés oder Gassen mir gefallen.',
            marks: [
              ['buche ich immer ein paar Wochen vorher', 'answer'],
              ['weil sie dann viel billiger sind.', 'answer'],
              ['Vor Ort in der Stadt bleibe ich aber gern spontan', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With zero prep time, open smoothly with "Mein Thema ist …" and walk through all 4 spokes in order — including one past-tense memory ("Mein letzter Ausflug ging … / Wir haben … gemacht"). Answer the examiner’s follow-up with a clear stance and a "weil"-clause.',
          ne: 'तयारी समय नहुने भएकाले सिधै "Mein Thema ist …" बाट सुरु गरेर चारै बुँदा क्रमशः बोल्नुहोस् — चौथो बुँदामा भूतकाल ("ging / haben ... gemacht") पक्कै चलाउनुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट धारणा र "weil" कारण दिनुहोस्।',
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
          'Sie möchten am Samstag mit Ihrer Partnerin oder Ihrem Partner mit dem Regionalzug einen Tagesausflug nach Bamberg machen und dort eine Stadtführung besuchen. Finden Sie anhand Ihres Kalenders eine gemeinsame Abfahrtszeit und einen Treffpunkt am Bahnhof.',
        promptTitle: 'Ihr Terminkalender: Samstag – Tagesausflug nach Bamberg',
        cards: [
          {
            head: '08:00 – 10:00 Uhr · Belegt',
            prompt: 'Einkaufen auf dem Wochenmarkt & Wäsche waschen',
            cue: 'Absagen: Tut mir leid, morgens um 9 Uhr 30 kann ich nicht, weil …',
          },
          {
            head: '10:30 – 12:00 Uhr · Belegt',
            prompt: 'Online-Kurs: Deutsch-Grammatik üben',
            cue: 'Absagen: Bis 12 Uhr habe ich noch meinen Online-Deutschkurs.',
          },
          {
            head: '12:30 – 18:30 Uhr · FREI',
            prompt: 'Zeit für den Zug und die Stadtführung in Bamberg',
            cue: 'Vorschlagen: Wie wäre es mit dem Zug um 12:45 Uhr oder 13:30 Uhr?',
          },
          {
            head: 'Ab 19:00 Uhr · Belegt',
            prompt: 'Abendessen bei einer Studienfreundin',
            cue: 'Grenze nennen: Um 19 Uhr muss ich leider wieder zurück sein.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir wollen ja am Samstag zusammen nach Bamberg fahren. Passt dir gleich der frühe Zug um 9 Uhr 30?',
            en: 'Hi Lakshmi! We want to travel to Bamberg together on Saturday. Does the early 9:30 train work for you?',
            ne: 'नमस्ते लक्ष्मी! हामी शनिबार सँगै बामबर्ग जाने हो नि। के तिमीलाई बिहान ९:३० को रेल मिल्छ?',
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Um 12 Uhr 45 bin ich leider noch beim Zahnarzt, aber ab 13 Uhr 15 bin ich am Bahnhof. Sollen wir den Zug um 13 Uhr 30 nehmen, und wo treffen wir uns?',
            en: 'At 12:45 I’m still at the dentist, unfortunately, but I can be at the station from 13:15. Should we take the 13:30 train, and where shall we meet?',
            ne: '१२:४५ मा त म दाँतको डाक्टरकहाँ नै हुन्छु, तर १३:१५ बजे स्टेसनमा पुग्छु। १३:३० को रेल चढौँ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann fahren wir am Samstag am besten mit dem Regionalzug nach Bamberg? Geht es bei dir schon um 9 Uhr 30?',
            marks: [
              ['schon um 9 Uhr 30?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, Fabian, um 9 Uhr 30 kann ich leider nicht, weil ich auf dem Wochenmarkt einkaufe und Wäsche wasche. Und von halb elf bis zwölf habe ich meinen Online-Deutschkurs. Wie wäre es mit dem Zug um 12 Uhr 45?',
            marks: [
              ['um 9 Uhr 30 kann ich leider nicht', 'answer'],
              ['weil ich auf dem Wochenmarkt einkaufe und Wäsche wasche.', 'clue'],
              ['Wie wäre es mit dem Zug um 12 Uhr 45?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hm, um 12 Uhr 45 schaffe ich es leider nicht, weil ich mittags noch einen Zahnarzttermin habe. Aber um 13 Uhr 30 fährt der nächste Zug nach Bamberg! Passt dir 13 Uhr 30?',
            marks: [
              ['um 12 Uhr 45 schaffe ich es leider nicht', 'trap'],
              ['um 13 Uhr 30 fährt der nächste Zug nach Bamberg!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 13 Uhr 30 passt super! Dann sind wir rechtzeitig zur Nachmittagsführung um 14 Uhr 30 in Bamberg. Nur eine Sache: Um 19 Uhr bin ich zum Abendessen eingeladen, wir sollten also gegen 17 Uhr 45 wieder zurückfahren. Treffen wir uns um 13 Uhr 15 vor der Bäckerei direkt bei Gleis 6?',
            marks: [
              ['13 Uhr 30 passt super!', 'answer'],
              ['Um 19 Uhr bin ich zum Abendessen eingeladen', 'clue'],
              ['um 13 Uhr 15 vor der Bäckerei direkt bei Gleis 6?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Perfekt, das reicht locker für die Führung und einen Kaffee! Also am Samstag um 13 Uhr 15 vor der Bäckerei bei Gleis 6.',
            marks: [
              ['Samstag um 13 Uhr 15 vor der Bäckerei bei Gleis 6.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Super, abgemacht! Ich kaufe schon mal unser Gruppenticket in der App — bis Samstag!',
            marks: [
              ['Super, abgemacht!', 'clue'],
              ['bis Samstag!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Stick strictly to your calendar slots: politely decline busy morning hours with your real reasons ("weil ..."), propose a train inside your 12:30–18:30 free window, flag your 19:00 return limit, and confirm BOTH the exact meeting time and station meeting spot.',
          ne: 'आफ्नो क्यालेन्डरअनुसार नै बोल्नुहोस्: बिहानको व्यस्त समयलाई कारणसहित ("weil ...") विनम्र अस्वीकार गर्नुहोस्, १२:३०–१८:३० को खाली समयभित्रको रेल प्रस्ताव गर्नुहोस्, १९ बजेको सीमा बताउनुहोस्, अनि भेट्ने समय र स्टेसनको ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_13
