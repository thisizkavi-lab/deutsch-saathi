// Goethe-Zertifikat B1 — Vollständiger Übungssatz 05 · Gesundheit & Sport
// 100% original exam-calibrated B1 German (30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen).
// Theme focus: Nutrition, club sports, sleep, pharmacy/clinic appointments, hiking, stress balance.

export const MOCK_B1_05 = {
  id: 'b1-05',
  level: 'b1',
  title: 'Übungssatz 05 · Gesundheit & Sport',

  // ===========================================================================
  // MODUL 1: HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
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
          'Zu fünf kurzen Alltagstexten beantworten Sie jeweils zwei Fragen. Jeden Text hören Sie zweimal. Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach die passende Antwort (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Die Physiotherapie-Praxis ist am Mittwochvormittag geschlossen.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Was soll die Patientin zum ersten Termin mitbringen?',
            options: [
              { key: 'a', text: 'Nur ihre Krankenkassenkarte.' },
              { key: 'b', text: 'Bequeme Kleidung und ein großes Handtuch.' },
              { key: 'c', text: 'Einen neuen Trainingsplan vom Sportverein.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          // Text 1 · Aufgaben 1 & 2
          {
            label: 'Text 1 · Nachricht von der Hausarztpraxis',
            turns: [
              {
                speaker: 'Frau Sommer (Praxis Dr. Klein)',
                gender: 'female',
                de: 'Guten Tag, Herr Baumann, hier spricht Frau Sommer aus der Hausarztpraxis Dr. Klein. Sie hatten eigentlich für Dienstagmorgen einen Termin zur Blutabnahme bei uns.',
                marks: [
                  ['eigentlich für Dienstagmorgen', 'trap'],
                  ['Termin zur Blutabnahme', 'clue'],
                ],
              },
              {
                speaker: 'Frau Sommer (Praxis Dr. Klein)',
                gender: 'female',
                de: 'Leider ist Herr Dr. Klein am Dienstag auf einer ärztlichen Fortbildung. Deshalb haben wir Ihren Termin auf Donnerstag um Viertel nach acht verschoben. Bitte kommen Sie morgens nüchtern in die Praxis – ein Glas stilles Wasser ist in Ordnung, aber trinken Sie vorher keinen Kaffee und essen Sie kein Frühstück.',
                marks: [
                  ['auf Donnerstag um Viertel nach acht verschoben', 'answer'],
                  ['morgens nüchtern', 'clue'],
                  ['keinen Kaffee und essen Sie kein Frühstück', 'answer'],
                ],
              },
              {
                speaker: 'Frau Sommer (Praxis Dr. Klein)',
                gender: 'female',
                de: 'Eine neue Überweisung brauchen Sie dafür nicht. Bringen Sie aber bitte unbedingt Ihren gelben Impfpass und Ihre Gesundheitskarte mit. Falls Donnerstag nicht passt, rufen Sie uns kurz zurück. Auf Wiederhören!',
                marks: [
                  ['Eine neue Überweisung brauchen Sie dafür nicht', 'trap'],
                  ['gelben Impfpass und Ihre Gesundheitskarte', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Herr Baumann hat seinen Termin für die Blutabnahme am Dienstag.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verschobener-Termin-Falle',
                  en: 'Rescheduled-Date Trap',
                  ne: 'समय सरेको जाल',
                },
                evidence: 'Deshalb haben wir Ihren Termin auf Donnerstag um Viertel nach acht verschoben',
                explain: {
                  en: 'Tuesday morning was only his original slot ("hatten eigentlich"). Because Dr. Klein is at a training seminar, the appointment was moved to Thursday at 8:15.',
                  ne: 'मंगलबार बिहान पहिले तोकिएको समय मात्र हो ("hatten eigentlich")। डाक्टर तालिममा भएकाले अपोइन्टमेन्ट बिहीबार बिहान ८:१५ मा सारिएको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was soll Herr Baumann am Donnerstag vor dem Termin beachten?',
                options: [
                  { key: 'a', label: 'a', text: 'Er darf vorher nichts essen und keinen Kaffee trinken.' },
                  { key: 'b', label: 'b', text: 'Er muss eine neue Überweisung vom Facharzt mitbringen.' },
                  { key: 'c', label: 'c', text: 'Er soll erst nach dem Frühstück zur Praxis kommen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinungs- & Detail-Falle',
                  en: 'Negation & Instruction Trap',
                  ne: 'नकारात्मक शर्तको जाल',
                },
                evidence: 'ein Glas stilles Wasser ist in Ordnung, aber trinken Sie vorher keinen Kaffee und essen Sie kein Frühstück',
                explain: {
                  en: 'He must arrive fasting ("nüchtern"): plain water is fine, but no coffee and no breakfast. Option b fails because a referral is explicitly NOT needed ("brauchen Sie dafür nicht"), and c reverses the rule.',
                  ne: 'उनी खाली पेट ("nüchtern") आउनुपर्छ: सादा पानी खान मिल्छ तर कफी र खाजा खानु हुँदैन। b गलत हो किनभने नयाँ रिफरल कागज चाहिँदैन भनिएको छ, अनि c ठ्याक्कै उल्टो हो।',
                },
              },
            ],
          },

          // Text 2 · Aufgaben 3 & 4
          {
            label: 'Text 2 · Regionaler Gesundheits- und Wetterbericht im Radio',
            turns: [
              {
                speaker: 'Radiosprecher',
                gender: 'male',
                de: 'Und nun noch ein wichtiger Hinweis für alle Allergikerinnen und Allergiker in unserer Region. Viele hatten für heute auf Regen gehofft, der die Luft normalerweise schnell reinigt. Es bleibt jedoch bis Freitagabend trocken und windig, sodass wir heute mit sehr starkem Birkenpollenflug rechnen müssen.',
                marks: [
                  ['auf Regen gehofft', 'trap'],
                  ['bleibt jedoch bis Freitagabend trocken und windig', 'answer'],
                  ['sehr starkem Birkenpollenflug', 'clue'],
                ],
              },
              {
                speaker: 'Radiosprecher',
                gender: 'male',
                de: 'Wer empfindlich reagiert, sollte die Fenster gezielt lüften: Auf dem Land ist die Luft spät abends nach zweiundzwanzig Uhr am saubersten, während in der Stadt frühes Lüften zwischen sechs und acht Uhr morgens empfohlen wird. Wer noch Medikamente braucht: Den Nachtdienst übernimmt heute die Lindengarten-Apotheke, da die Bahnhof-Apotheke umgebaut wird.',
                marks: [
                  ['Auf dem Land ist die Luft spät abends nach zweiundzwanzig Uhr', 'trap'],
                  ['in der Stadt frühes Lüften zwischen sechs und acht Uhr morgens', 'answer'],
                  ['Lindengarten-Apotheke', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Wegen des Regens fliegen heute nur wenige Pollen durch die Luft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Hoffnung-vs.-Realität-Falle',
                  en: 'Wish vs. Weather Trap',
                  ne: 'आशा र वास्तविकताको जाल',
                },
                evidence: 'Es bleibt jedoch bis Freitagabend trocken und windig, sodass wir heute mit sehr starkem Birkenpollenflug rechnen müssen',
                explain: {
                  en: 'People only HOPED for rain ("hatten auf Regen gehofft"). In reality it stays dry and windy, causing very heavy birch pollen.',
                  ne: 'मानिसहरूले पानी पर्ला भनेर आशा मात्र गरेका थिए ("hatten auf Regen gehofft")। वास्तवमा सुक्खा र हावाहुरी नै छ, त्यसैले परागकण धेरै छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wann sollten Menschen in der Stadt ihre Wohnung lüften?',
                options: [
                  { key: 'a', label: 'a', text: 'Spät am Abend ab 22 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am frühen Morgen zwischen sechs und acht Uhr.' },
                  { key: 'c', label: 'c', text: 'Mittags, bevor der Wind stärker wird.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Stadt-vs.-Land-Verwechslung',
                  en: 'City vs. Countryside Swap',
                  ne: 'सहर र गाउँ साट्ने जाल',
                },
                evidence: 'während in der Stadt frühes Lüften zwischen sechs und acht Uhr morgens empfohlen wird',
                explain: {
                  en: 'After 22:00 applies to the countryside ("Auf dem Land"), not the city! For city residents, the report recommends airing rooms between 6:00 and 8:00 a.m.',
                  ne: 'राति १० बजेपछि झ्याल खोल्ने सुझाव गाउँको लागि हो ("Auf dem Land"), सहरको लागि होइन। सहरमा बस्नेलाई बिहान ६ देखि ८ बजेको समय सुझाइएको छ।',
                },
              },
            ],
          },

          // Text 3 · Aufgaben 5 & 6
          {
            label: 'Text 3 · Sprachnachricht über eine Sonntagswanderung',
            turns: [
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Hi Lakshmi, hier ist Tobias! Ich habe mir gerade die Wanderkarte für Sonntag im Taunus angeschaut. Eigentlich wollten wir ja den steilen sechzehn Kilometer langen Weg zum Gipfel nehmen.',
                marks: [
                  ['Eigentlich wollten wir', 'clue'],
                  ['steilen sechzehn Kilometer langen Weg', 'trap'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Aber weil dein Knöchel nach dem Joggen am Mittwoch noch etwas steif war, schlage ich lieber die flachere Waldroute über neun Kilometer vor. Die ist viel angenehmer für die Gelenke und wir haben trotzdem eine tolle Aussicht.',
                marks: [
                  ['Knöchel nach dem Joggen', 'clue'],
                  ['die flachere Waldroute über neun Kilometer', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Um das Essen musst du dich nicht kümmern – ich habe schon Äpfel, Nüsse und Vollkornbrote für uns beide eingekauft. Pack aber bitte eine große Flasche Wasser und deine Regenjacke ein, denn am Nachmittag ziehen Wolken auf. Bis Sonntag um neun am Bahnhof!',
                marks: [
                  ['Äpfel, Nüsse und Vollkornbrote für uns beide eingekauft', 'trap'],
                  ['große Flasche Wasser und deine Regenjacke', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Tobias schlägt für Sonntag eine kürzere und einfachere Wanderstrecke vor.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Bestätigung',
                  en: 'Paraphrase Match',
                  ne: 'अर्थ मिल्ने सही उत्तर',
                },
                evidence: 'schlage ich lieber die flachere Waldroute über neun Kilometer vor',
                explain: {
                  en: 'Instead of the steep 16 km trail, he suggests the flatter 9 km forest loop so Lakshmi’s ankle stays comfortable — clearly shorter and easier.',
                  ne: '१६ किलोमिटरको उकालो बाटोको सट्टा उनले ९ किलोमिटरको समथर जङ्गलको बाटो सुझाएका छन्, जुन छोटो र सजिलो छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was soll Lakshmi zur Wanderung selbst mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Vollkornbrote, Äpfel und Nüsse.' },
                  { key: 'b', label: 'b', text: 'Einen elastischen Verband für den Knöchel.' },
                  { key: 'c', label: 'c', text: 'Genug Wasser und eine Jacke gegen Regen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wer-bringt-was-Falle',
                  en: 'Who-Brings-What Trap',
                  ne: 'कसले के ल्याउने जाल',
                },
                evidence: 'Pack aber bitte eine große Flasche Wasser und deine Regenjacke ein',
                explain: {
                  en: 'Tobias already bought the apples, nuts, and wholegrain sandwiches (eliminating a), and he never asks for a bandage (b). Lakshmi only needs water and a rain jacket (c).',
                  ne: 'स्याउ, बदाम र पाउरोटी Tobias ले पहिल्यै किनिसके (a गलत), अनि ब्यान्डेजको कुरा गरिएको छैन (b गलत)। लक्ष्मीले पानी र रेनज्याकेट मात्र ल्याउनुपर्छ (c सही)।',
                },
              },
            ],
          },

          // Text 4 · Aufgaben 7 & 8
          {
            label: 'Text 4 · Durchsage im Sportverein SV Grün-Weiß',
            turns: [
              {
                speaker: 'Vereinsleitung',
                gender: 'female',
                de: 'Liebe Mitglieder, eine kurze Durchsage zum heutigen Abendprogramm: Unsere Rückengymnastik um achtzehn Uhr dreißig kann heute nicht in Halle B stattfinden, weil dort der Holzboden frisch geölt wird. Der Kurs findet aber trotzdem statt – wir wechseln einfach in den Gymnastikraum im ersten Stock.',
                marks: [
                  ['nicht in Halle B stattfinden', 'trap'],
                  ['Der Kurs findet aber trotzdem statt', 'answer'],
                  ['Gymnastikraum im ersten Stock', 'clue'],
                ],
              },
              {
                speaker: 'Vereinsleitung',
                gender: 'female',
                de: 'Neue Teilnehmerinnen und Teilnehmer brauchen keine eigene Sportmatte mitzubringen, frische Matten liegen im Raum bereit. Bitte denken Sie aber unbedingt an saubere Hallenschuhe mit heller Sohle. Der Lauftreff draußen startet wie gewohnt um neunzehn Uhr am Haupteingang.',
                marks: [
                  ['keine eigene Sportmatte', 'trap'],
                  ['saubere Hallenschuhe mit heller Sohle', 'answer'],
                  ['Lauftreff draußen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Der Kurs für Rückengymnastik fällt heute aus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Raumwechsel-vs.-Ausfall-Falle',
                  en: 'Room-Change vs. Cancellation Trap',
                  ne: 'कोठा सर्नु र रद्द हुनुको जाल',
                },
                evidence: 'Der Kurs findet aber trotzdem statt – wir wechseln einfach in den Gymnastikraum im ersten Stock',
                explain: {
                  en: 'Hearing "nicht in Halle B" tricks hasty listeners into thinking the class is cancelled. Right after, the speaker says it still takes place in the upstairs gymnastics room.',
                  ne: '"nicht in Halle B" सुनेर क्लास रद्द भयो जस्तो लाग्न सक्छ, तर लगत्तै पहिलो तलाको जिम्नास्टिक कोठामा क्लास चल्छ भनिएको छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was müssen die Teilnehmenden für den Kurs selbst mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine eigene Gymnastikmatte.' },
                  { key: 'b', label: 'b', text: 'Passende Sportschuhe für die Halle.' },
                  { key: 'c', label: 'c', text: 'Warme Kleidung für das Training draußen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs- & Kontext-Falle',
                  en: 'Negated-Item & Context Trap',
                  ne: 'नचाहिने सामान र अर्को समूहको जाल',
                },
                evidence: 'Bitte denken Sie aber unbedingt an saubere Hallenschuhe mit heller Sohle',
                explain: {
                  en: 'Clean indoor shoes with light soles are required (b). Mats are already provided (eliminating a), and outdoor training refers to the separate 19:00 running group (c).',
                  ne: 'हलमा लगाउने सफा जुत्ता अनिवार्य चाहिन्छ (b सही)। म्याट त्यहीँ उपलब्ध छ (a गलत), र बाहिरको कुरा छुट्टै दौडने समूहको लागि हो (c गलत)।',
                },
              },
            ],
          },

          // Text 5 · Aufgaben 9 & 10
          {
            label: 'Text 5 · Anruf aus der Apotheke am Markt',
            turns: [
              {
                speaker: 'Herr Novak (Apotheker)',
                gender: 'male',
                de: 'Guten Tag, Frau Reuter, hier ist Herr Novak von der Apotheke am Markt. Ihre bestellten Magnesiumtabletten sind heute früh geliefert worden, und Ihre besondere Baldrian-Melissen-Teemischung zum besseren Einschlafen ist heute Nachmittag ab fünfzehn Uhr abholbereit.',
                marks: [
                  ['Baldrian-Melissen-Teemischung', 'clue'],
                  ['heute Nachmittag ab fünfzehn Uhr abholbereit', 'answer'],
                ],
              },
              {
                speaker: 'Herr Novak (Apotheker)',
                gender: 'male',
                de: 'Übrigens: Mittwochs schließen wir normalerweise schon um achtzehn Uhr dreißig, aber wegen unserer Gesundheitswoche sind wir heute bis neunzehn Uhr dreißig für Sie da. Sie müssen sich nach der Arbeit also nicht hetzen.',
                marks: [
                  ['achtzehn Uhr dreißig', 'trap'],
                  ['heute bis neunzehn Uhr dreißig', 'clue'],
                ],
              },
              {
                speaker: 'Herr Novak (Apotheker)',
                gender: 'male',
                de: 'Noch ein kurzer Hinweis zur Bezahlung: Alles zusammen kostet zwölf Euro vierzig. Kreditkarten nehmen wir erst ab einem Betrag von fünfzehn Euro an – zahlen Sie daher bitte bar oder mit Ihrer normalen Girocard. Vielen Dank und bis später!',
                marks: [
                  ['zwölf Euro vierzig', 'clue'],
                  ['Kreditkarten nehmen wir erst ab einem Betrag von fünfzehn Euro an', 'answer'],
                  ['bar oder mit Ihrer normalen Girocard', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Frau Reuter kann ihre Teemischung noch heute Nachmittag abholen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeitfenster-Bestätigung',
                  en: 'Time-Window Confirmation',
                  ne: 'समय मिल्ने सही उत्तर',
                },
                evidence: 'Ihre besondere Baldrian-Melissen-Teemischung zum besseren Einschlafen ist heute Nachmittag ab fünfzehn Uhr abholbereit',
                explain: {
                  en: 'The tea mixture is ready from 15:00 today, and the pharmacy is open even longer than usual (until 19:30).',
                  ne: 'चियाको मिश्रण आजै दिउँसो ३ बजेपछि तयार हुन्छ, अनि आज फार्मेसी साँझ ७:३० सम्म खुला रहन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Warum kann Frau Reuter ihren Einkauf nicht mit Kreditkarte bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil das Kartenlesegerät zurzeit defekt ist.' },
                  { key: 'b', label: 'b', text: 'Weil der Gesamtpreis unter dem Mindestbetrag liegt.' },
                  { key: 'c', label: 'c', text: 'Weil während der Gesundheitswoche nur Bargeld akzeptiert wird.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlenvergleich-Falle',
                  en: 'Minimum-Amount Comparison Trap',
                  ne: 'रकम तुलना गर्ने जाल',
                },
                evidence: 'Alles zusammen kostet zwölf Euro vierzig. Kreditkarten nehmen wir erst ab einem Betrag von fünfzehn Euro an',
                explain: {
                  en: 'Her bill is €12.40, which is below the €15 minimum for credit cards (b). The terminal isn’t broken (a) and regular Girocard IS accepted (c).',
                  ne: 'बिल १२.४० युरो मात्र छ, जुन क्रेडिट कार्डको १५ युरो न्यूनतम सीमाभन्दा कम हो (b सही)। मेसिन बिग्रेको छैन (a गलत) र Girocard चल्छ (c गलत)।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Information / Führung (1× · Aufgaben 11–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie nehmen an einem Rundgang in einem neuen Gesundheitszentrum teil und hören die Informationen der Leiterin. Diesen Text hören Sie nur EINMAL. Markieren Sie bei den Aufgaben 11 bis 15 jeweils die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert der Rundgang durch das Zentrum?',
          options: [
            { key: 'a', text: 'Etwa eine halbe Stunde.' },
            { key: 'b', text: 'Ungefähr fünfzig Minuten.' },
            { key: 'c', text: 'Genau zwei Stunden.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung · Tag der offenen Tür im Gesundheitszentrum „VitalPark“',
            turns: [
              {
                speaker: 'Katja Berger (Zentrumsleiterin)',
                gender: 'female',
                de: 'Herzlich willkommen zum Tag der offenen Tür im Gesundheitszentrum VitalPark! Mein Name ist Katja Berger, und ich zeige Ihnen in den nächsten fünfzig Minuten unsere wichtigsten Bereiche. Schwere Jacken und Regenschirme können Sie gleich hier in den kostenlosen Schließfächern lassen – Sie brauchen keine Münze, Ihr blaues Besucherarmband öffnet jedes freie Fach.',
                marks: [
                  ['in den nächsten fünfzig Minuten', 'clue'],
                  ['blaues Besucherarmband', 'clue'],
                ],
              },
              {
                speaker: 'Katja Berger (Zentrumsleiterin)',
                gender: 'female',
                de: 'Unsere erste Station ist der moderne Trainingsbereich für Rücken und Ausdauer. Anders als in vielen klassischen Fitnessstudios gibt es bei uns keine langen Zweijahresverträge – alle Mitglieder können ganz flexibel jeden Monat kündigen. Ein kostenloses Probetraining mit Trainerin ist an jedem Werktag möglich, außer montags, denn am Montag betreuen unsere Trainer lokale Schulprojekte.',
                marks: [
                  ['keine langen Zweijahresverträge', 'trap'],
                  ['jeden Monat kündigen', 'answer'],
                  ['außer montags', 'trap'],
                ],
              },
              {
                speaker: 'Katja Berger (Zentrumsleiterin)',
                gender: 'female',
                de: 'Gleich nebenan sehen Sie unsere Lehrküche für gesunde Ernährung. Heute zeigt unser Koch Marco schnelle Zwanzig-Minuten-Gerichte für Berufstätige mit wenig Zeit. Sie müssen heute natürlich nicht selbst am Herd stehen – für alle Gäste stehen kleine Probierportionen gratis bereit. Wer ab nächstem Monat den sechswöchigen Abendkurs bucht, zahlt fünfundneunzig Euro, wobei die meisten Krankenkassen bis zu achtzig Prozent der Gebühr zurückerstatten.',
                marks: [
                  ['nicht selbst am Herd stehen', 'trap'],
                  ['sechswöchigen Abendkurs', 'clue'],
                  ['die meisten Krankenkassen bis zu achtzig Prozent der Gebühr zurückerstatten', 'answer'],
                ],
              },
              {
                speaker: 'Katja Berger (Zentrumsleiterin)',
                gender: 'female',
                de: 'Jetzt gehen wir hoch in den zweiten Stock zum Ruhe- und Entspannungsbereich. Hier bieten wir Atemkurse und ruhiges Abendyoga gegen Alltagsstress an. Eine ganz wichtige Hausregel gilt hier oben für alle: Mobiltelefone müssen komplett ausgeschaltet oder im Flugmodus sein – bitte schalten Sie auch den Vibrationsalarm aus, damit niemand gestört wird.',
                marks: [
                  ['Atemkurse und ruhiges Abendyoga', 'clue'],
                  ['komplett ausgeschaltet oder im Flugmodus', 'clue'],
                  ['auch den Vibrationsalarm aus', 'answer'],
                ],
              },
              {
                speaker: 'Katja Berger (Zentrumsleiterin)',
                gender: 'female',
                de: 'Durch das große Fenster sehen Sie schon unseren grünen Innenhof mit dem neuen Kneipp-Wasserbecken. Eigentlich wollten wir das Becken schon heute eröffnen, aber wegen der kühlen Nächte schalten wir die Wasserpumpe erst am kommenden Montag ein. Dafür können Sie heute direkt daneben unseren neuen Barfußpfad ausprobieren – Schuhe und Socken aus und einfach über Holz, Steine und Moos laufen!',
                marks: [
                  ['Kneipp-Wasserbecken', 'trap'],
                  ['erst am kommenden Montag ein', 'trap'],
                  ['heute direkt daneben unseren neuen Barfußpfad ausprobieren', 'answer'],
                ],
              },
              {
                speaker: 'Katja Berger (Zentrumsleiterin)',
                gender: 'female',
                de: 'Zurück im Erdgeschoss erwartet Sie unsere Cafeteria. Dort servieren wir regionale Salate und Suppen sowie Getränke ohne zugesetzten Zucker. Als Dankeschön für Ihre Teilnahme am Rundgang erhalten Sie dort gegen Vorzeigen Ihres blauen Armbands einen frischen Hafer-Beeren-Smoothie umsonst. Warme Mittagsgerichte gibt es zum regulären Preis.',
                marks: [
                  ['gegen Vorzeigen Ihres blauen Armbands einen frischen Hafer-Beeren-Smoothie umsonst', 'answer'],
                  ['Warme Mittagsgerichte gibt es zum regulären Preis', 'trap'],
                ],
              },
              {
                speaker: 'Katja Berger (Zentrumsleiterin)',
                gender: 'female',
                de: 'Falls Sie nach der Führung noch einen kurzen Blutdruck- oder Haltungscheck machen möchten, tragen Sie sich einfach am Infoschalter in die Liste ein – heute klappt das ganz ohne vorherige Anmeldung. Genießen Sie nun gern Ihren Smoothie in der Cafeteria und noch einen schönen Tag bei uns!',
                marks: [
                  ['Blutdruck- oder Haltungscheck', 'clue'],
                  ['ohne vorherige Anmeldung', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was gilt für den Trainingsbereich im VitalPark?',
                options: [
                  { key: 'a', label: 'a', text: 'Neue Mitglieder müssen einen Zweijahresvertrag unterschreiben.' },
                  { key: 'b', label: 'b', text: 'Die Mitgliedschaft lässt sich monatlich beenden.' },
                  { key: 'c', label: 'c', text: 'Kostenlose Probetrainings finden nur am Montag statt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs- & Ausnahme-Falle',
                  en: 'Negation & Exception Trap',
                  ne: 'नकारात्मक र अपवादको जाल',
                },
                evidence: 'alle Mitglieder können ganz flexibel jeden Monat kündigen',
                explain: {
                  en: 'Members can cancel every month ("jeden Monat kündigen" = "monatlich beenden"). Two-year contracts are explicitly rejected (a), and Monday is the ONE weekday WITHOUT trial sessions ("außer montags", c).',
                  ne: 'सदस्यहरूले हरेक महिना सदस्यता रद्द गर्न सक्छन् (b सही)। दुई वर्षे सम्झौता छैन (a गलत) र सोमबारचाहिँ निःशुल्क ट्रायल हुँदैन ("außer montags", c गलत)।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was sagt die Leiterin über den sechswöchigen Ernährungskurs?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Krankenkasse übernimmt oft den größten Teil der Kosten.' },
                  { key: 'b', label: 'b', text: 'Alle Gäste kochen schon heute am Tag der offenen Tür mit.' },
                  { key: 'c', label: 'c', text: 'Er ist nur für erfahrene Hobbyköche mit viel Freizeit gedacht.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Synonym- & Kontrast-Falle',
                  en: 'Paraphrase & Contrast Trap',
                  ne: 'समानार्थी र विपरीत अर्थको जाल',
                },
                evidence: 'wobei die meisten Krankenkassen bis zu achtzig Prozent der Gebühr zurückerstatten',
                explain: {
                  en: '"bis zu achtzig Prozent zurückerstatten" (refund up to 80%) matches "übernimmt oft den größten Teil der Kosten" (a). Visitors don’t cook today (b), and the meals are for busy working people (c).',
                  ne: '"bis zu achtzig Prozent zurückerstatten" (८०% सम्म फिर्ता) को अर्थ धेरैजसो खर्च स्वास्थ्य बिमाले बेहोर्छ भन्ने हो (a सही)। आज आफैँ पकाउनु पर्दैन (b गलत) र व्यस्त कामकाजीका लागि हो (c गलत)।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Regel gilt im Ruhebereich im zweiten Stock?',
                options: [
                  { key: 'a', label: 'a', text: 'Man braucht für den Eintritt eine ärztliche Bescheinigung.' },
                  { key: 'b', label: 'b', text: 'Smartphones dürfen nicht einmal auf Vibration stehen.' },
                  { key: 'c', label: 'c', text: 'Abends darf man dort nur in Gruppen laut trainieren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Genauigkeits-Falle',
                  en: 'Strict-Detail Trap',
                  ne: 'सूक्ष्म नियमको जाल',
                },
                evidence: 'bitte schalten Sie auch den Vibrationsalarm aus, damit niemand gestört wird',
                explain: {
                  en: 'She specifically asks visitors to switch off even vibration ("auch den Vibrationsalarm aus") so the quiet zone stays peaceful (b).',
                  ne: 'शान्ति कायम राख्न फोनको भाइब्रेसनसमेत बन्द गर्न भनिएको छ ("auch den Vibrationsalarm aus", b सही)।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was können Besucher heute im Innenhof testen?',
                options: [
                  { key: 'a', label: 'a', text: 'Das kalte Wasser im neuen Kneipp-Becken.' },
                  { key: 'b', label: 'b', text: 'Den Weg, auf dem man ohne Schuhe läuft.' },
                  { key: 'c', label: 'c', text: 'Ein Lauftraining gemeinsam mit Schülergruppen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erst-später-vs.-Heute-Falle',
                  en: 'Not-Yet vs. Today Trap',
                  ne: 'पछि खुल्ने र आजको विकल्पको जाल',
                },
                evidence: 'Dafür können Sie heute direkt daneben unseren neuen Barfußpfad ausprobieren – Schuhe und Socken aus',
                explain: {
                  en: 'The Kneipp water basin only opens next Monday (a is a classic "erst am kommenden Montag" trap!). Today guests can try the barefoot path ("Barfußpfad" = walking without shoes, b).',
                  ne: 'Kneipp पानीको पोखरी अर्को सोमबार मात्र खुल्छ (a जाल हो)। आजचाहिँ जुत्ता-मोजा खोलेर हिँड्ने "Barfußpfad" प्रयोग गर्न मिल्छ (b सही)।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was erhalten Teilnehmende der Führung am Schluss kostenlos?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine warme Suppe oder einen Salat in der Cafeteria.' },
                  { key: 'b', label: 'b', text: 'Eine neue Trinkflasche am Informationsschalter.' },
                  { key: 'c', label: 'c', text: 'Ein fruchtiges Getränk gegen Vorzeigen ihres Armbands.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gratis-vs.-Regulärpreis-Falle',
                  en: 'Freebie vs. Paid-Item Trap',
                  ne: 'निःशुल्क र पैसा तिर्नुपर्ने सामानको जाल',
                },
                evidence: 'erhalten Sie dort gegen Vorzeigen Ihres blauen Armbands einen frischen Hafer-Beeren-Smoothie umsonst',
                explain: {
                  en: 'Showing the blue wristband earns one free oat-and-berry smoothie ("fruchtiges Getränk", c). Warm dishes cost regular price (a), and no bottle is offered (b).',
                  ne: 'नीलो ब्यान्ड देखाएपछि ओट्स र बेरीको स्मूदी निःशुल्क पाइन्छ (c सही)। तातो खानाको पूरै पैसा लाग्छ (a गलत) र बोतलको कुरा छैन (b गलत)।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Alltagsgespräch (1× · Aufgaben 16–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei Bekannten vor einem Sportzentrum. Sie hören das Gespräch nur EINMAL. Entscheiden Sie bei den Aufgaben 16 bis 22, ob die Aussagen richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi kommt gerade aus dem Sportzentrum.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch · Lakshmi und Jonas über Sport, Schlaf und Wandern',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Hey Lakshmi, was für ein Zufall! Kommst du gerade vom Training? Moment mal – hast du da einen Badmintonschläger in der Tasche? Ich dachte immer, du gehst zweimal pro Woche schwimmen.',
                marks: [
                  ['Badmintonschläger', 'clue'],
                  ['zweimal pro Woche schwimmen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hallo Jonas! Stimmt, im Winter war ich fast nur im Wasser. Aber das städtische Hallenbad wird bis Juni renoviert, deshalb habe ich vor drei Wochen hier im Verein mit Badminton angefangen. Es macht total Spaß, weil man immer mit anderen spielt.',
                marks: [
                  ['das städtische Hallenbad wird bis Juni renoviert', 'answer'],
                  ['mit Badminton angefangen', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Du siehst aber ganz schön müde aus, Jonas! Habt ihr im Büro gerade wieder Überstunden und riesigen Stress?',
                marks: [
                  ['ganz schön müde', 'clue'],
                  ['im Büro gerade wieder Überstunden und riesigen Stress', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Ach, im Büro ist es diesen Monat sogar überraschend ruhig – pünktlich um fünf bin ich fertig. Mein Problem ist gerade mein Schlaf. Seit zwei Wochen lege ich mich um halb elf ins Bett und liege trotzdem bis ein Uhr nachts wach.',
                marks: [
                  ['im Büro ist es diesen Monat sogar überraschend ruhig', 'answer'],
                  ['Problem ist gerade mein Schlaf', 'clue'],
                  ['bis ein Uhr nachts wach', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh je, das kenne ich! Trinkst du abends vielleicht noch Espresso oder schaust du im Bett lange aufs Display?',
                marks: [
                  ['abends vielleicht noch Espresso', 'trap'],
                  ['im Bett lange aufs Display', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Kaffee trinke ich schon seit Monaten nach vierzehn Uhr gar nicht mehr – daran liegt es bestimmt nicht. Aber ehrlich gesagt nehme ich abends oft das Tablet mit ins Bett, lese Nachrichten und schaue noch kurze Videos. Vermutlich macht mich das helle Licht wieder munter.',
                marks: [
                  ['nach vierzehn Uhr gar nicht mehr', 'answer'],
                  ['nehme ich abends oft das Tablet mit ins Bett', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Genau das war bei mir letztes Semester vor den Prüfungen auch so! Mir hat ein einfacher Trick geholfen: Ich lasse mein Handy nachts draußen im Flur am Ladegerät und lese im Bett höchstens zehn Seiten in einem normalen Buch. Nach einer Woche konnte ich wieder super einschlafen.',
                marks: [
                  ['letztes Semester vor den Prüfungen auch so', 'answer'],
                  ['lasse mein Handy nachts draußen im Flur am Ladegerät', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Das sollte ich echt mal probieren. Gestern war ich nämlich schon in der Apotheke und wollte mir starke Schlaftabletten holen. Zum Glück hat mir die Apothekerin sofort davon abgeraten – sie meinte, ich soll erst mal pflanzliche Tropfen testen und nach dem Abendessen zwanzig Minuten ruhig spazieren gehen.',
                marks: [
                  ['wollte mir starke Schlaftabletten holen', 'trap'],
                  ['hat mir die Apothekerin sofort davon abgeraten', 'answer'],
                  ['pflanzliche Tropfen', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Sehr vernünftig von ihr! Ein ruhiger Spaziergang entspannt wirklich. Aber sag mal, läufst du denn noch donnerstags abends um acht mit deiner Laufgruppe?',
                marks: [
                  ['donnerstags abends um acht mit deiner Laufgruppe', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Nein, das habe ich vor einem Monat geändert. Wenn ich erst um acht Uhr abends schnell gejoggt bin, blieb mein Puls danach stundenlang zu hoch. Jetzt laufe ich lieber am Samstagmorgen im Park – da habe ich viel mehr Energie und schlafe donnerstags besser.',
                marks: [
                  ['vor einem Monat geändert', 'clue'],
                  ['Jetzt laufe ich lieber am Samstagmorgen im Park', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Klingt klug! Übrigens: Meine Wandergruppe macht diesen Sonntag eine gemütliche Tagestour im Bergischen Land. Frische Luft und zehn Kilometer Bewegung garantieren guten Schlaf. Hast du Lust mitzukommen?',
                marks: [
                  ['diesen Sonntag eine gemütliche Tagestour', 'clue'],
                  ['Lust mitzukommen', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Au ja, total gern! Eigentlich wollte meine Schwester am Sonntag aus Köln vorbeikommen, aber sie hat ihren Besuch heute früh auf nächstes Wochenende verschoben. Ich bin also frei und bringe eine große Thermoskanne Kräutertee für alle mit!',
                marks: [
                  ['Eigentlich wollte meine Schwester am Sonntag', 'trap'],
                  ['auf nächstes Wochenende verschoben', 'answer'],
                  ['Ich bin also frei', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Lakshmi spielt im Moment Badminton, weil das Hallenbad geschlossen ist.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ursache-Wirkung-Treffer',
                  en: 'Cause-and-Effect Match',
                  ne: 'कारण र परिणाम मिल्ने उत्तर',
                },
                evidence: 'das städtische Hallenbad wird bis Juni renoviert, deshalb habe ich vor drei Wochen hier im Verein mit Badminton angefangen',
                explain: {
                  en: 'She confirms the indoor pool is closed for renovations until June, which is why she started badminton three weeks ago.',
                  ne: 'इन्डोर स्विमिङ पुल जुन महिनासम्म मर्मतको लागि बन्द भएकाले नै उनले तीन हप्ताअघि ब्याडमिन्टन सुरु गरेकी हुन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Jonas schläft schlecht, weil er gerade sehr viel Stress bei der Arbeit hat.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Falsche-Vermutung-Falle',
                  en: 'Wrong-Guess Trap',
                  ne: 'गलत अनुमानको जाल',
                },
                evidence: 'im Büro ist es diesen Monat sogar überraschend ruhig – pünktlich um fünf bin ich fertig',
                explain: {
                  en: 'Lakshmi GUESSES work stress ("riesigen Stress"), which is the classic trap. Jonas immediately corrects her: work is unusually calm this month.',
                  ne: 'लक्ष्मीले अफिसको तनाव होला भनेर अनुमान मात्र गरेकी हुन्। Jonas ले तुरुन्तै यो महिना अफिस एकदम शान्त छ भनेर सच्याउँछन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Jonas trinkt abends regelmäßig Kaffee.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausgeschlossene-Ursache-Falle',
                  en: 'Ruled-Out Cause Trap',
                  ne: 'अस्वीकार गरिएको कारणको जाल',
                },
                evidence: 'Kaffee trinke ich schon seit Monaten nach vierzehn Uhr gar nicht mehr',
                explain: {
                  en: 'Jonas hasn’t drunk any coffee after 2:00 p.m. for months — his real evening habit is using his tablet in bed.',
                  ne: 'Jonas ले महिनौँदेखि दिउँसो २ बजेपछि कफी नै खाएका छैनन् — उनको समस्या बेडमा ट्याब्लेट हेर्नु हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Lakshmi lässt ihr Handy über Nacht nicht im Schlafzimmer.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Orts-Umschreibung',
                  en: 'Location Paraphrase',
                  ne: 'ठाउँको अर्थ मिल्ने उत्तर',
                },
                evidence: 'Ich lasse mein Handy nachts draußen im Flur am Ladegerät',
                explain: {
                  en: 'Charging her phone "draußen im Flur" (out in the hallway) means she keeps it out of her bedroom at night.',
                  ne: 'राति मोबाइल बाहिर प्यासेज ("draußen im Flur") मा चार्जमा राख्नुको अर्थ सुत्ने कोठामा नराख्नु हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Die Apothekerin hat Jonas starke Schlaftabletten empfohlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Wunsch-vs.-Rat-Falle',
                  en: 'Want vs. Advice Trap',
                  ne: 'चाहना र सल्लाहको जाल',
                },
                evidence: 'Zum Glück hat mir die Apothekerin sofort davon abgeraten',
                explain: {
                  en: 'Jonas WANTED strong sleeping pills, but the pharmacist immediately advised against them ("davon abgeraten") and recommended herbal drops plus an evening walk.',
                  ne: 'Jonas कडा निद्राको औषधि किन्न चाहन्थे, तर फार्मासिस्टले त्यस्तो नखान सल्लाह दिइन् ("davon abgeraten") र जडीबुटीको थोपा सुझाइन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Jonas joggt jetzt lieber am Samstagmorgen als am Donnerstagabend.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Gewohnheitswechsel-Treffer',
                  en: 'Changed-Routine Match',
                  ne: 'बदलिएको बानीको सही उत्तर',
                },
                evidence: 'Jetzt laufe ich lieber am Samstagmorgen im Park',
                explain: {
                  en: 'He quit the Thursday 8 p.m. running group a month ago because it kept his pulse too high, and now prefers Saturday morning runs.',
                  ne: 'बिहीबार बेलुकी दौडँदा मुटुको धड्कन लामो समय तेज भइरहने भएकाले उनले एक महिनाअघि शनिबार बिहान दौडने बानी सारेका छन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Jonas kann am Sonntag nicht mitwandern, weil seine Schwester ihn besucht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verschobener-Besuch-Falle',
                  en: 'Postponed-Visit Trap',
                  ne: 'सरेको भेटघाटको जाल',
                },
                evidence: 'sie hat ihren Besuch heute früh auf nächstes Wochenende verschoben. Ich bin also frei',
                explain: {
                  en: 'His sister WAS supposed to come Sunday ("Eigentlich wollte"), but moved her visit to next weekend — so Jonas IS free and joining the hike.',
                  ne: 'उनकी बहिनी पहिले आइतबार आउने कुरा थियो, तर आजै अर्को हप्ताको छुट्टीमा सारिन् — त्यसैले Jonas फुर्सद छन् र हाइकिङ जान्छन्।',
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
          'Im Radio läuft eine Diskussionssendung zum Thema „Gesund essen und fit bleiben trotz vollem Alltag“. Sie hören die Sendung zweimal. Ordnen Sie bei den Aufgaben 23 bis 30 jede Aussage der passenden Person zu: Moderatorin (a), Dr. Stefan Mai (b) oder Hannah Richter (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sport macht nur dann langfristig Sinn, wenn man Freude daran hat.',
          options: [
            { key: 'a', text: 'Moderatorin (Nadine Koch)' },
            { key: 'b', text: 'Dr. Stefan Mai (Sportmediziner)' },
            { key: 'c', text: 'Hannah Richter (Vereinstrainerin)' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Radiodiskussion · „Gesund durch den Alltag“ auf Radio West',
            turns: [
              {
                speaker: 'Moderatorin (Nadine Koch)',
                gender: 'female',
                de: 'Schönen guten Abend bei „Gesund durch den Alltag“! Über die Hälfte der Berufstätigen gibt laut einer neuen Umfrage an, dass ihnen einfach die Zeit für regelmäßigen Sport und frisches Kochen fehlt. Darüber spreche ich heute mit dem Sportmediziner Dr. Stefan Mai und mit Hannah Richter, die neben Beruf und Familie ehrenamtlich im Sportverein trainiert.',
                marks: [
                  ['Über die Hälfte der Berufstätigen gibt laut einer neuen Umfrage an, dass ihnen einfach die Zeit für regelmäßigen Sport und frisches Kochen fehlt', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Stefan Mai',
                gender: 'male',
                de: 'Guten Abend! Viele denken bei Gesundheit sofort an zwei Stunden hartes Training im Studio. Medizinisch gesehen stimmt das gar nicht: Schon fünfundzwanzig Minuten zügiges Gehen oder Radfahren pro Tag schützen Herz und Kreislauf spürbar.',
                marks: [
                  ['zwei Stunden hartes Training im Studio', 'trap'],
                  ['Schon fünfundzwanzig Minuten zügiges Gehen oder Radfahren pro Tag schützen Herz und Kreislauf spürbar', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Richter',
                gender: 'female',
                de: 'Wissenschaftlich hast du völlig recht, Stefan. Aber in zwölf Jahren als Trainerin habe ich erlebt, dass viele Anfänger ihre Trainingsvideos zu Hause nach drei Wochen wieder aufgeben. In einer festen Vereinsgruppe bleibt man viel leichter dran, weil die anderen warten und man zusammen lacht.',
                marks: [
                  ['viele Anfänger ihre Trainingsvideos zu Hause nach drei Wochen wieder aufgeben', 'clue'],
                  ['In einer festen Vereinsgruppe bleibt man viel leichter dran', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Nadine Koch)',
                gender: 'female',
                de: 'Einige Hörerinnen schreiben uns allerdings, dass Sportkurse, Fitness-Apps und gesunde Lebensmittel für Familien ziemlich ins Geld gehen können. Wie sehen Sie das, Frau Richter?',
                marks: [
                  ['für Familien ziemlich ins Geld gehen', 'trap'],
                ],
              },
              {
                speaker: 'Hannah Richter',
                gender: 'female',
                de: 'Da muss man genau unterscheiden: Private Studios kosten oft sechzig Euro im Monat, aber ein gemeinnütziger Sportverein liegt meistens bei zehn bis fünfzehn Euro – und es gibt günstige Familientarife. Außerdem lernen Kinder dort Fairplay und Teamgeist.',
                marks: [
                  ['gemeinnütziger Sportverein liegt meistens bei zehn bis fünfzehn Euro', 'clue'],
                  ['günstige Familientarife', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Stefan Mai',
                gender: 'male',
                de: 'Was mir in meiner Praxis übrigens viel öfter Sorgen macht als der Preis, ist falscher Ehrgeiz. Viele motivierte Einsteiger starten von null auf hundert, trainieren täglich ohne Pause und kommen dann mit Knie- oder Sehnenverletzungen zu mir. Erholungstage und genug Schlaf sind genauso wichtig wie die Bewegung selbst.',
                marks: [
                  ['trainieren täglich ohne Pause und kommen dann mit Knie- oder Sehnenverletzungen zu mir', 'answer'],
                  ['Erholungstage und genug Schlaf', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Nadine Koch)',
                gender: 'female',
                de: 'Schauen wir kurz auf die Ernährung. In sozialen Medien werden ständig teure Superfoods und spezielle Proteinshakes beworben. Braucht man solche Produkte, wenn man dreimal pro Woche Sport macht?',
                marks: [
                  ['teure Superfoods und spezielle Proteinshakes', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Stefan Mai',
                gender: 'male',
                de: 'Ganz klar nein! Für normale Freizeitsportler sind spezielle Eiweißpulver reine Geldverschwendung. Normale regionale Lebensmittel – also Haferflocken, Linsen, saisonales Gemüse, Vollkornbrot und ausreichend Wasser – decken den Bedarf problemlos ab.',
                marks: [
                  ['reine Geldverschwendung', 'clue'],
                  ['Normale regionale Lebensmittel', 'answer'],
                  ['decken den Bedarf problemlos ab', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Richter',
                gender: 'female',
                de: 'Und was das Kochen angeht, ist mein wichtigster Tipp gegen abendlichen Zeitdruck ganz simpel: Ich koche am Sonntagnachmittag Grundzutaten wie Reis, Linsen und Ofengemüse vor. Wenn man dann dienstags müde nach Hause kommt, steht in fünf Minuten etwas Warmes auf dem Tisch und niemand greift zu Fertiggerichten.',
                marks: [
                  ['koche am Sonntagnachmittag Grundzutaten', 'answer'],
                  ['niemand greift zu Fertiggerichten', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Nadine Koch)',
                gender: 'female',
                de: 'Das klingt wunderbar diszipliniert! Ich muss ehrlich zugeben: Wenn ich hier nach einer langen Spätsendung erst um elf Uhr abends rauskomme, erwische ich mich selbst oft dabei, wie ich noch zu Schokolade oder Keksen greife. Was hilft gegen solches Stressessen, Herr Dr. Mai?',
                marks: [
                  ['nach einer langen Spätsendung', 'answer'],
                  ['oft dabei, wie ich noch zu Schokolade oder Keksen greife', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Stefan Mai',
                gender: 'male',
                de: 'Das ist völlig menschlich! Strenge Verbote verstärken den Heißhunger meistens nur noch. Besser ist es, tagsüber regelmäßig und sattmachend zu essen und abends kurz durchzuatmen, statt nebenbei aus Stress zu naschen.',
                marks: [
                  ['Strenge Verbote verstärken den Heißhunger', 'clue'],
                ],
              },
              {
                speaker: 'Hannah Richter',
                gender: 'female',
                de: 'Ich finde außerdem, dass nicht nur jeder Einzelne verantwortlich ist. Auch Arbeitgeber können viel tun – zum Beispiel mit einer kurzen bewegten Pause, sicheren Fahrradständern oder einem kleinen Zuschuss zum Sportverein. Das stärkt das ganze Team und senkt die Krankheitstage.',
                marks: [
                  ['Auch Arbeitgeber können viel tun', 'answer'],
                  ['stärkt das ganze Team', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Nadine Koch)',
                gender: 'female',
                de: 'Kleinere Betriebe haben dafür zwar nicht immer ein großes Budget, aber Fahrradständer kosten ja wirklich kein Vermögen. Gleich nach den Nachrichten öffnen wir unsere Hörerleitung – vorher noch Ihr kurzes Schlusswort, Herr Dr. Mai.',
                marks: [
                  ['Fahrradständer kosten ja wirklich kein Vermögen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Stefan Mai',
                gender: 'male',
                de: 'Suchen Sie sich eine Sportart aus, die Ihnen wirklich Freude macht – denn Spaß hält viel länger als jeder strenge Neujahrsvorsatz!',
                marks: [
                  ['die Ihnen wirklich Freude macht', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Laut einer Umfrage glauben viele Berufstätige, dass ihnen die Zeit für Sport und Kochen fehlt.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Einstieg-Falle',
                  en: 'Host-Intro Attribution Trap',
                  ne: 'सञ्चालिकाको भनाइ चिन्ने जाल',
                },
                evidence: 'Über die Hälfte der Berufstätigen gibt laut einer neuen Umfrage an, dass ihnen einfach die Zeit für regelmäßigen Sport und frisches Kochen fehlt',
                explain: {
                  en: 'Many test-takers forget that the Moderatorin (a) can also be the right answer! She introduces this exact survey finding in Turn 1.',
                  ne: 'धेरै विद्यार्थीले सञ्चालिका (a) पनि उत्तर हुन सक्छिन् भन्ने बिर्सन्छन्। पहिलो संवादमै यो सर्वेक्षणको कुरा उनैले उठाएकी हुन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Schon weniger als eine halbe Stunde Alltagsbewegung täglich ist gut fürs Herz.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlen-Umschreibung',
                  en: 'Number-Paraphrase Attribution',
                  ne: 'सङ्ख्याको अर्थ मिल्ने बोल्ने व्यक्ति',
                },
                evidence: 'Schon fünfundzwanzig Minuten zügiges Gehen oder Radfahren pro Tag schützen Herz und Kreislauf spürbar',
                explain: {
                  en: 'Dr. Stefan Mai (b) states that 25 minutes ("weniger als eine halbe Stunde") of brisk walking or cycling daily protects the heart.',
                  ne: 'डा. Stefan Mai (b) ले दिनमा २५ मिनेट (आधा घण्टाभन्दा कम) छिटो हिँड्दा वा साइकल चलाउँदा मुटुलाई फाइदा हुन्छ भनेका छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'In einer festen Gruppe im Verein geben Anfänger seltener auf als allein zu Hause.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Erfahrungsbericht-Zuordnung',
                  en: 'Coach-Experience Attribution',
                  ne: 'प्रशिक्षकको अनुभव चिन्ने उत्तर',
                },
                evidence: 'In einer festen Vereinsgruppe bleibt man viel leichter dran',
                explain: {
                  en: 'Hannah Richter (c) draws on 12 years of coaching: solo beginners quit after three weeks, whereas a fixed club group keeps people going.',
                  ne: 'Hannah Richter (c) ले १२ वर्षको प्रशिक्षण अनुभवबाट घरमा एक्लै गर्नेले चाँडै छाड्ने तर क्लब समूहमा निरन्तरता मिल्ने बताउँछिन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wer am Anfang ohne Ruhetage trainiert, riskiert leicht eine Verletzung.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Arztpraxis-Warnung',
                  en: 'Clinic-Warning Attribution',
                  ne: 'डाक्टरको चेतावनी चिन्ने उत्तर',
                },
                evidence: 'trainieren täglich ohne Pause und kommen dann mit Knie- oder Sehnenverletzungen zu mir',
                explain: {
                  en: 'Dr. Stefan Mai (b) sees over-ambitious newcomers in his clinic with knee and tendon injuries because they skip recovery days.',
                  ne: 'डा. Stefan Mai (b) ले आराम नगरी दिनदिनै कडा व्यायाम गर्दा घुँडा र नसामा चोट लाग्ने गरेको आफ्नो क्लिनिकको अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Normale regionale Lebensmittel reichen für Hobbysportler völlig aus.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Questioner vs. Answerer Trap',
                  ne: 'प्रश्नकर्ता र उत्तरदाताको जाल',
                },
                evidence: 'Normale regionale Lebensmittel – also Haferflocken, Linsen, saisonales Gemüse, Vollkornbrot und ausreichend Wasser – decken den Bedarf problemlos ab',
                explain: {
                  en: 'The Moderatorin only ASKS about superfoods/shakes; it is Dr. Stefan Mai (b) who calls powders a waste of money and says regional foods easily cover every need.',
                  ne: 'सञ्चालिकाले प्रश्न मात्र सोधेकी हुन्। साधारण स्थानीय खानाले नै पुग्छ भन्ने कुरा डा. Stefan Mai (b) ले स्पष्ट भनेका हुन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wenn man am Sonntag vorkocht, isst man unter der Woche seltener Fertigprodukte.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Alltagstipp-Zuordnung',
                  en: 'Meal-Prep Tip Attribution',
                  ne: 'खाना तयारीको सुझाव चिन्ने उत्तर',
                },
                evidence: 'Ich koche am Sonntagnachmittag Grundzutaten wie Reis, Linsen und Ofengemüse vor ... und niemand greift zu Fertiggerichten',
                explain: {
                  en: 'Hannah Richter (c) describes prepping rice, lentils, and roasted veggies on Sunday afternoons so tired weekdays don’t end in ready meals.',
                  ne: 'Hannah Richter (c) ले आइतबार दिउँसो भात, दाल र तरकारी पहिल्यै तयार पारेर राख्दा हप्ताभरि रेडिमेड खाना खानु नपर्ने बताउँछिन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Nach spätem Arbeiten am Abend greift man selbst leicht zu Süßigkeiten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Persönliches-Geständnis-Falle',
                  en: 'Host-Confession Trap',
                  ne: 'सञ्चालिकाको निजी अनुभवको जाल',
                },
                evidence: 'Wenn ich hier nach einer langen Spätsendung erst um elf Uhr abends rauskomme, erwische ich mich selbst oft dabei, wie ich noch zu Schokolade oder Keksen greife',
                explain: {
                  en: 'Even though Dr. Mai explains stress-eating next, it is the Moderatorin (a) who openly admits grabbing chocolate or biscuits after finishing a late broadcast at 11 p.m.',
                  ne: 'डा. Mai ले त्यसको कारण बुझाए पनि, बेलुकी ढिलो काम सकेर चकलेट वा बिस्कुट खाने बानी छ भनेर स्वीकार गर्नेचाहिँ सञ्चालिका (a) नै हुन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Unternehmen können durch kleine Angebote die Gesundheit ihrer Teams stärken.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Nadine Koch)' },
                  { key: 'b', label: 'b', text: 'Dr. Stefan Mai' },
                  { key: 'c', label: 'c', text: 'Hannah Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Themenwechsel-Zuordnung',
                  en: 'Final-Point Attribution',
                  ne: 'अन्तिम सुझाव दिने व्यक्ति',
                },
                evidence: 'Auch Arbeitgeber können viel tun – zum Beispiel mit einer kurzen bewegten Pause, sicheren Fahrradständern oder einem kleinen Zuschuss zum Sportverein',
                explain: {
                  en: 'Hannah Richter (c) proposes active breaks, bike racks, and sports-club subsidies from employers to keep teams healthy.',
                  ne: 'Hannah Richter (c) ले रोजगारदाताले सानो सक्रिय ब्रेक, साइकल स्ट्यान्ड वा स्पोर्ट्स क्लबमा सहयोग गरेर टिमलाई स्वस्थ राख्न सक्छन् भन्छिन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2: LESEN (65 Minuten · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Blog / Tagebuch (ca. 10 Min · Aufgaben 1–6)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den Blogeintrag und die Aufgaben 1 bis 6. Entscheiden Sie anhand des Textes, ob jede Aussage richtig oder falsch ist.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Clara hat sich nach einem Monat ohne Zucker von einem Blog-Artikel inspirieren lassen.',
          answer: 'Falsch',
        },
        documents: [
          {
            docType: 'blog',
            header: 'claras-alltagsblog.de/vier-wochen-ohne-zucker',
            subhead: '18. Mai · Von Clara Hofmann',
            paragraphs: [
              {
                de: 'Kennt ihr das Gefühl, wenn man um drei Uhr nachmittags im Büro sitzt und plötzlich kaum noch die Augen offenhalten kann? Genau so ging es mir monatelang, obwohl ich nachts immer sieben Stunden geschlafen habe. Aus Sorge vor einem Eisenmangel ließ ich sogar bei meiner Hausärztin ein Blutbild machen – aber alle Blutwerte waren völlig normal. Also beschloss ich auf eigene Faust ein kleines Experiment: vier Wochen lang komplett ohne zugesetzten Zucker leben.',
                marks: [
                  ['bei meiner Hausärztin ein Blutbild machen', 'trap'],
                  ['alle Blutwerte waren völlig normal', 'answer'],
                  ['auf eigene Faust', 'clue'],
                ],
              },
              {
                de: 'Ehrlich gesagt: Die ersten fünf Tage waren überraschend hart. Ich hatte leichte Kopfschmerzen, war schnell gereizt, und an der Bäckerei neben meinem Arbeitsplatz vorbeizugehen fühlte sich wie eine echte Prüfung an. Noch mehr hat mich allerdings beim Einkaufen erstaunt, wo überall versteckter Zucker steckt: Selbst im gekauften Fruchtjoghurt, im fertigen Salatdressing und sogar in herzhaften Vollkornkräckern stand Zucker ganz oben auf der Zutatenliste.',
                marks: [
                  ['Die ersten fünf Tage waren überraschend hart', 'answer'],
                  ['beim Einkaufen erstaunt', 'clue'],
                  ['versteckter Zucker', 'answer'],
                ],
              },
              {
                de: 'Damit ich nicht gleich wieder aufgebe, wollte ich mich nicht auf pure Willenskraft verlassen, sondern meinen Einkauf umstellen. Morgens kochte ich mir warmen Haferbrei mit frischen Beeren, und am Schreibtisch stand ab sofort ein Glas mit ungesalzenen Mandeln statt Schokoriegeln. Mein Mitbewohner Ben machte anfangs ständig Witze über meine „strenge Gesundheitsphase“. Nach zwei Wochen probierte er jedoch neugierig meine selbst gekochten Linsen- und Gemüsesuppen – und seitdem kochen wir abends fast immer zusammen.',
                marks: [
                  ['machte anfangs ständig Witze', 'trap'],
                  ['Nach zwei Wochen probierte er jedoch neugierig meine selbst gekochten Linsen- und Gemüsesuppen', 'answer'],
                ],
              },
              {
                de: 'Die größte Überraschung kam in der dritten Woche. Plötzlich wurde mein Schlaf deutlich tiefer, und ich wachte morgens zum ersten Mal seit Jahren ganz entspannt vor dem Wecker auf. Auch beim Mittwochstraining in meinem Volleyballverein bemerkte ich den Unterschied: Früher fehlte mir nach einer halben Stunde oft die Kraft, jetzt hielt meine Energie problemlos bis zum letzten Satz durch.',
                marks: [
                  ['in der dritten Woche', 'clue'],
                  ['wurde mein Schlaf deutlich tiefer', 'answer'],
                  ['hielt meine Energie problemlos bis zum letzten Satz durch', 'answer'],
                ],
              },
              {
                de: 'Heute sind die vier Wochen vorbei. Werde ich mir Süßigkeiten jetzt für immer verbieten? Auf keinen Fall! Gestern zum Geburtstag meiner Großmutter habe ich mit großem Genuss ein Stück selbst gebackenen Apfelkuchen gegessen. Trotzdem bleibt einiges aus meinem Experiment im Alltag: Süße Limonaden und verpackte Bürosnacks kommen garantiert nicht mehr in meinen Einkaufswagen.',
                marks: [
                  ['für immer verbieten? Auf keinen Fall!', 'answer'],
                  ['ein Stück selbst gebackenen Apfelkuchen gegessen', 'clue'],
                  ['Süße Limonaden und verpackte Bürosnacks', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Die Hausärztin hat Clara wegen schlechter Blutwerte geraten, keinen Zucker mehr zu essen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Erwartung-vs.-Befund-Falle',
              en: 'Doctor-Visit Trap',
              ne: 'डाक्टरको सल्लाहको जाल',
            },
            evidence: 'aber alle Blutwerte waren völlig normal. Also beschloss ich auf eigene Faust ein kleines Experiment',
            explain: {
              en: 'Clara DID get a blood test, which is the word-bait, yet her blood results were completely normal and she started the no-sugar experiment on her own ("auf eigene Faust").',
              ne: 'क्लाराले रगत जाँच गराएकी त थिइन्, तर सबै रिपोर्ट सामान्य आयो र उनले आफ्नै निर्णयले ("auf eigene Faust") चिनी नखाने प्रयोग सुरु गरिन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'In den ersten Tagen fiel es Clara ziemlich schwer, auf Zucker zu verzichten.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Synonym-Treffer',
              en: 'Direct Paraphrase Match',
              ne: 'अर्थ मिल्ने सही उत्तर',
            },
            evidence: 'Die ersten fünf Tage waren überraschend hart. Ich hatte leichte Kopfschmerzen, war schnell gereizt',
            explain: {
              en: '"überraschend hart" (surprisingly tough) with headaches and irritability directly matches "fiel es ziemlich schwer".',
              ne: '"überraschend hart" (अचम्मलाग्दो गाह्रो), टाउको दुखाइ र झर्को लाग्नुले सुरुका दिन निकै कठिन थिए भन्ने पुष्टि गर्छ।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Clara war überrascht, wie viele alltägliche Supermarktprodukte Zucker enthalten.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Detail-Bestätigung',
              en: 'Ingredient-List Match',
              ne: 'विवरण मिल्ने उत्तर',
            },
            evidence: 'Noch mehr hat mich allerdings beim Einkaufen erstaunt, wo überall versteckter Zucker steckt',
            explain: {
              en: 'She was amazed ("erstaunt") to find hidden sugar in fruit yogurt, salad dressing, and savory wholegrain crackers.',
              ne: 'दही, सलाद ड्रेसिङ र नुनिलो क्र्याकरमा समेत लुकेको चिनी देखेर उनी छक्क ("erstaunt") परेकी थिइन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Claras Mitbewohner Ben wollte ihre gesunden Gerichte bis zum Ende nicht essen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Anfangs-vs.-Später-Falle',
              en: 'At-First vs. Later Trap',
              ne: 'सुरु र पछिको फरकको जाल',
            },
            evidence: 'Nach zwei Wochen probierte er jedoch neugierig meine selbst gekochten Linsen- und Gemüsesuppen – und seitdem kochen wir abends fast immer zusammen',
            explain: {
              en: 'Ben only teased her AT FIRST ("anfangs"). After two weeks he tried her soups and now they cook together almost every evening.',
              ne: 'Ben ले सुरुमा मात्र जिस्काएका थिए ("anfangs")। दुई हप्तापछि उनले दाल र तरकारीको सुप चाखे अनि अहिले प्रायः सँगै पकाउँछन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Ab der dritten Woche merkte Clara Verbesserungen beim Schlaf und beim Vereinssport.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Doppel-Fakt-Prüfung',
              en: 'Two-Fact Match',
              ne: 'दुवै तथ्य मिल्ने उत्तर',
            },
            evidence: 'Plötzlich wurde mein Schlaf deutlich tiefer ... Auch beim Mittwochstraining in meinem Volleyballverein bemerkte ich den Unterschied',
            explain: {
              en: 'Both halves match Paragraph 4: deeper sleep before the alarm AND steady energy through the final set at her volleyball club.',
              ne: 'दुवै कुरा अनुच्छेद ४ मा मिल्छन्: निद्रा गहिरो भयो र भलिबल क्लबको अभ्यासमा अन्त्यसम्म ऊर्जा टिक्यो।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Clara hat entschieden, ab jetzt nie wieder Kuchen oder Süßes zu essen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Extremwort-Falle („nie wieder“)',
              en: 'Absolute-Word Trap ("never again")',
              ne: '"कहिल्यै नखाने" अतिशयोक्तिको जाल',
            },
            evidence: 'Werde ich mir Süßigkeiten jetzt für immer verbieten? Auf keinen Fall! Gestern zum Geburtstag meiner Großmutter habe ich mit großem Genuss ein Stück selbst gebackenen Apfelkuchen gegessen',
            explain: {
              en: 'She rejects banning sweets forever ("Auf keinen Fall!") and happily ate apple cake at her grandmother’s birthday; she only cuts sugary drinks and packaged office snacks.',
              ne: 'उनले सधैँका लागि मिठाई बन्द नगर्ने ("Auf keinen Fall!") बताएकी छिन् र हजुरआमाको जन्मदिनमा केक खाइन् — दैनिक सोडा र प्याकेट खाजा मात्र छाडेकी हुन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Zwei Pressetexte (ca. 20 Min · Aufgaben 7–12)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden Zeitungsartikel und beantworten Sie danach die Fragen 7 bis 12 (Aufgaben 7 bis 9 zu Text 1, Aufgaben 10 bis 12 zu Text 2). Wählen Sie jeweils die richtige Antwort (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Was ist das Hauptthema von Text 1?',
          options: [
            { key: 'a', text: 'Wie teuer Wanderurlaub in den Alpen geworden ist.' },
            { key: 'b', text: 'Wie sich regelmäßiges Bergwandern auf Stress und Gesundheit auswirkt.' },
            { key: 'c', text: 'Welche Wanderschuhe im Test am besten abgeschnitten haben.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Wandern auf Rezept – neue Studie aus den Alpen',
            subhead: 'Tageszeitung · Gesundheit & Gesellschaft',
            paragraphs: [
              {
                de: 'Immer mehr Hausärztinnen und Hausärzte im deutschsprachigen Raum verschreiben nicht nur Medikamente, sondern empfehlen gezielt regelmäßiges Wandern – besonders für Menschen mit dauerhaftem Berufsstress und leichter Erschöpfung. Ein Forschungsteam der Universität Innsbruck hat nun sechs Monate lang 180 Büroangestellte begleitet, um die Wirkung genauer zu messen.',
                marks: [
                  ['180 Büroangestellte', 'clue'],
                ],
              },
              {
                de: 'Die Hälfte der Teilnehmenden ging zweimal pro Woche auf flachen Wegen im Stadtpark spazieren. Die zweite Gruppe unternahm stattdessen jedes Wochenende eine geführte Wanderung auf mittlerer Höhe im Wald. Zwar schliefen am Ende beide Gruppen ruhiger und hatten einen niedrigeren Blutdruck, doch bei den Bergwanderern sanken die Stresshormone noch deutlich stärker. Laut den Forschern liegt das auch am unebenen Waldboden: Wer auf Wurzeln und Steine achten muss, richtet seine Aufmerksamkeit automatisch auf den Moment und lenkt die Gedanken vom Arbeitsalltag ab.',
                marks: [
                  ['schliefen am Ende beide Gruppen ruhiger', 'trap'],
                  ['bei den Bergwanderern sanken die Stresshormone noch deutlich stärker', 'answer'],
                  ['richtet seine Aufmerksamkeit automatisch auf den Moment und lenkt die Gedanken vom Arbeitsalltag ab', 'answer'],
                ],
              },
              {
                de: 'Gleichzeitig warnen Sportmediziner davor, gleich am ersten freien Tag zu viel zu wollen. Untrainierte Einsteiger, die in nagelneuen Stiefeln sofort tausend Höhenmeter hinaufsteigen, riskieren schmerzhafte Blasen und gereizte Knie. Viel klüger sei es, erst kurze Runden zu wählen, regelmäßig Pausen einzulegen und die Strecke langsam von Woche zu Woche zu steigern.',
                marks: [
                  ['in nagelneuen Stiefeln sofort tausend Höhenmeter hinaufsteigen', 'trap'],
                  ['erst kurze Runden zu wählen', 'clue'],
                  ['die Strecke langsam von Woche zu Woche zu steigern', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Wenn das Schlafzimmer zu warm ist – Tipps aus der Schlafmedizin',
            subhead: 'Wochenmagazin · Wissen & Alltag',
            paragraphs: [
              {
                de: 'Fast jeder dritte Erwachsene in Deutschland wacht mehrmals pro Woche unausgeruht auf. Während viele Betroffene zuerst laute Nachbarn oder eine alte Matratze verantwortlich machen, nennt die Hamburger Schlafmedizinerin Dr. Miriam Scholz zwei oft übersehene Gründe: eine falsche Raumtemperatur und stark wechselnde Aufstehzeiten.',
                marks: [
                  ['laute Nachbarn oder eine alte Matratze', 'trap'],
                  ['eine falsche Raumtemperatur und stark wechselnde Aufstehzeiten', 'answer'],
                ],
              },
              {
                de: 'Viele Menschen heizen ihr Schlafzimmer im Winter auf zweiundzwanzig Grad. Dabei muss der Körper abends leicht abkühlen, um gut in den Tiefschlaf zu finden – ideal sind sechzehn bis achtzehn Grad. Ebenso problematisch ist das beliebte Ausschlafen bis zwölf Uhr am Sonntag: Wer am Wochenende plötzlich drei Stunden später aufsteht als unter der Woche, bringt seine innere Uhr durcheinander und startet am Montagmorgen wie nach einem kleinen Jetlag.',
                marks: [
                  ['zweiundzwanzig Grad', 'trap'],
                  ['ideal sind sechzehn bis achtzehn Grad', 'clue'],
                  ['bringt seine innere Uhr durcheinander', 'answer'],
                ],
              },
              {
                de: 'Und was ist mit einem kurzen Mittagsschlaf? Dr. Scholz hält ihn für durchaus sinnvoll – allerdings unter zwei klaren Bedingungen: Er sollte kürzer als zwanzig Minuten bleiben und vor fünfzehn Uhr enden. Wer nachmittags eine ganze Stunde schläft, rutscht in den Tiefschlaf, fühlt sich danach benommen und liegt am Abend oft lange wach.',
                marks: [
                  ['kürzer als zwanzig Minuten bleiben und vor fünfzehn Uhr enden', 'answer'],
                  ['eine ganze Stunde schläft', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Text 1: Was hat die Studie aus Innsbruck gezeigt?',
            options: [
              { key: 'a', label: 'a', text: 'Spaziergänge im Stadtpark bringen der Gesundheit kaum etwas.' },
              { key: 'b', label: 'b', text: 'Wandern auf Naturwegen baut Stress besonders wirksam ab.' },
              { key: 'c', label: 'c', text: 'Nur sehr trainierte Bergsteiger profitieren von Bewegung im Wald.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gruppenvergleich-Falle',
              en: 'Group-Comparison Trap',
              ne: 'समूह तुलनाको जाल',
            },
            evidence: 'bei den Bergwanderern sanken die Stresshormone noch deutlich stärker',
            explain: {
              en: 'Both groups improved blood pressure and sleep (ruling out a), and participants were 180 office workers (ruling out c). The mountain hiking group lowered stress hormones even more strongly (b).',
              ne: 'दुवै समूहको निद्रा र रक्तचापमा सुधार आयो (a गलत) र सहभागीहरू अफिसका कर्मचारी थिए (c गलत)। तर पहाडी हाइकिङ गर्ने समूहमा तनाव हर्मोन अझ धेरै घट्यो (b सही)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Text 1: Warum hilft laut den Forschern das Gehen auf unebenem Waldboden?',
            options: [
              { key: 'a', label: 'a', text: 'Weil man sich auf die Schritte konzentriert und Alltagsprobleme vergisst.' },
              { key: 'b', label: 'b', text: 'Weil man im Wald viel schneller unterwegs ist als im Stadtpark.' },
              { key: 'c', label: 'c', text: 'Weil man dabei keine Pausen mehr machen muss.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ursachen-Paraphrase',
              en: 'Reason Paraphrase',
              ne: 'कारणको समानार्थी उत्तर',
            },
            evidence: 'richtet seine Aufmerksamkeit automatisch auf den Moment und lenkt die Gedanken vom Arbeitsalltag ab',
            explain: {
              en: 'Watching roots and stones pulls attention to the present moment and distracts the mind from daily work worries (a).',
              ne: 'जरा र ढुङ्गामा ध्यान दिँदा मन वर्तमानमा केन्द्रित हुन्छ र अफिसको चिन्ताबाट ध्यान हट्छ (a सही)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Text 1: Was raten Sportmediziner den Anfängern beim Wandern?',
            options: [
              { key: 'a', label: 'a', text: 'Sofort mit einer Tour über tausend Höhenmeter zu starten.' },
              { key: 'b', label: 'b', text: 'Vor der ersten langen Wanderung ganz neue Stiefel anzuziehen.' },
              { key: 'c', label: 'c', text: 'Mit leichten Runden zu beginnen und das Pensum langsam zu erhöhen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Warnung-vs.-Empfehlung-Falle',
              en: 'Warning vs. Advice Trap',
              ne: 'चेतावनी र सुझाव साट्ने जाल',
            },
            evidence: 'erst kurze Runden zu wählen, regelmäßig Pausen einzulegen und die Strecke langsam von Woche zu Woche zu steigern',
            explain: {
              en: 'Options a and b repeat the exact mistakes doctors WARN against! Their advice is short routes, regular breaks, and building up slowly week by week (c).',
              ne: 'a र b त डाक्टरहरूले नगर्न चेतावनी दिएका गल्ती हुन्। उनीहरूको सल्लाह छोटो बाटोबाट सुरु गरेर बिस्तारै दूरी बढाउनु हो (c सही)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Text 2: Welche Ursachen für schlechten Schlaf nennt Dr. Miriam Scholz besonders?',
            options: [
              { key: 'a', label: 'a', text: 'Vor allem laute Nachbarn und durchgelegene Matratzen.' },
              { key: 'b', label: 'b', text: 'Unpassende Zimmertemperatur und unregelmäßige Aufstehzeiten.' },
              { key: 'c', label: 'c', text: 'Zu kühle Räume unter zwanzig Grad im Winter.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Alltagsmeinung-vs.-Expertenmeinung',
              en: 'Common-Belief vs. Expert Trap',
              ne: 'सामान्य सोचाइ र विज्ञको मतको जाल',
            },
            evidence: 'nennt die Hamburger Schlafmedizinerin Dr. Miriam Scholz zwei oft übersehene Gründe: eine falsche Raumtemperatur und stark wechselnde Aufstehzeiten',
            explain: {
              en: 'Noisy neighbors and old mattresses are what patients typically blame (a), while 16–18°C is ideal (ruling out c). Dr. Scholz highlights temperature and irregular wake-up times (b).',
              ne: 'छिमेकीको हल्ला र गद्दा सामान्य मानिसको सोचाइ मात्र हो (a गलत) र १६–१८ डिग्री राम्रो मानिन्छ (c गलत)। डा. Scholz ले कोठाको तापक्रम र अनियमित उठ्ने समय औँल्याएकी छिन् (b सही)।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Text 2: Was passiert laut dem Artikel, wenn man am Sonntag sehr lange schläft?',
            options: [
              { key: 'a', label: 'a', text: 'Der eigene Schlafrhythmus gerät aus dem Takt.' },
              { key: 'b', label: 'b', text: 'Man startet am Montag besonders fit und ausgeschlafen in die Woche.' },
              { key: 'c', label: 'c', text: 'Man braucht in der nächsten Woche keinen Mittagsschlaf mehr.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Redewendungs-Paraphrase',
              en: 'Idiom Paraphrase Match',
              ne: 'वाक्यांशको अर्थ मिल्ने उत्तर',
            },
            evidence: 'bringt seine innere Uhr durcheinander und startet am Montagmorgen wie nach einem kleinen Jetlag',
            explain: {
              en: '"bringt seine innere Uhr durcheinander" (messes up your body clock) means your sleep rhythm falls out of sync (a), leaving Monday feeling like jet lag (ruling out b).',
              ne: '"bringt seine innere Uhr durcheinander" (शरीरको घडी बिग्रनु) को अर्थ निद्राको तालिका बिथोलिनु हो (a सही), सोमबार झन् थकाइ लाग्छ (b गलत)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Text 2: Wann ist ein Mittagsschlaf laut Dr. Scholz hilfreich?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn er mindestens eine volle Stunde dauert.' },
              { key: 'b', label: 'b', text: 'Wenn man erst nach fünfzehn Uhr damit anfängt.' },
              { key: 'c', label: 'c', text: 'Wenn er kurz ist und früh genug am Nachmittag endet.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zeitgrenzen-Falle',
              en: 'Time-Limit Trap',
              ne: 'समयसीमाको जाल',
            },
            evidence: 'Er sollte kürzer als zwanzig Minuten bleiben und vor fünfzehn Uhr enden',
            explain: {
              en: 'Both limits must hold: shorter than 20 minutes AND finished before 15:00 (c). A full hour causes grogginess (a), and starting after 15:00 breaks her cutoff (b).',
              ne: '२० मिनेटभन्दा कम र दिउँसो ३ बजेअघि सकिने हुनुपर्छ (c सही)। एक घण्टा सुत्दा झन् लठ्ठ भइन्छ (a गलत) र ३ बजेपछि सुरु गर्न हुँदैन (b गलत)।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Anzeigen zuordnen (ca. 10 Min · Aufgaben 13–19 · EXACTLY 1× '0')
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie zuerst die Situationen 13 bis 19 und anschließend die zehn Anzeigen (a bis j). Finden Sie für jede Person das passende Angebot. Für eine Situation gibt es keine passende Anzeige – markieren Sie dort die „0“.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Familie Weber möchte am Sonntag gemeinsam Fahrrad fahren und die Räder vorher prüfen lassen.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Rund um Gesundheit, Ernährung & Sport',
            cards: [
              {
                key: 'a',
                title: 'Sportverein SV Nordlicht – Abendsport',
                de: 'Keine Lust mehr, abends allein auf dem Sofa zu sitzen? Bei uns spielen Sie Volleyball, Badminton oder Tischtennis im Team! Immer dienstags und donnerstags von 19:30 bis 21:30 Uhr. Schnuppertraining kostenlos, Mitgliedschaft nur 12 Euro im Monat. Alle Altersgruppen willkommen!',
                marks: [
                  ['im Team', 'answer'],
                  ['19:30 bis 21:30 Uhr', 'answer'],
                  ['nur 12 Euro im Monat', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Beratungspraxis „Ruhige Nacht“',
                de: 'Schlafprobleme ohne Tabletten lösen: Unsere zertifizierten Schlafcoaches unterstützen Sie in persönlichen Gesprächen mit Atemübungen, Schlaftagebuch und alltagstauglichen Abendroutinen. Einzeltermine montags bis freitags – für Berufstätige auch abends ab 18 Uhr per Video oder vor Ort.',
                marks: [
                  ['Schlafprobleme ohne Tabletten lösen', 'answer'],
                  ['auch abends ab 18 Uhr', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Kochschule „Schnell & Frisch“',
                de: 'Nach einem langen Arbeitstag gesund kochen in 25 Minuten! In unseren Samstagskursen (10 bis 14 Uhr) kochen wir ausschließlich vegetarisch und vegan mit saisonalem Gemüse aus der Region. Alle Rezepte bekommen Sie als Heft zum Mitnehmen.',
                marks: [
                  ['gesund kochen in 25 Minuten', 'answer'],
                  ['Samstagskursen', 'answer'],
                  ['vegetarisch und vegan', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Fahrrad-Gesundheitstag im Stadtpark',
                de: 'Diesen Sonntag ab 10 Uhr dreht sich im Stadtpark alles ums gesunde Radfahren! Mechaniker prüfen Bremsen, Licht und Sattelhöhe kostenlos. Um 13 Uhr startet eine gemütliche 15-Kilometer-Tour für die ganze Familie.',
                marks: [
                  ['Sonntag ab 10 Uhr', 'clue'],
                  ['prüfen Bremsen, Licht und Sattelhöhe kostenlos', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Wanderclub Bergfreunde – Gruppe 55+',
                de: 'Gemeinsam fit bleiben im besten Alter! Jeden Mittwochvormittag um 9 Uhr fahren wir mit dem Vereinsbus zu leichten, flachen Halbtageswanderungen (6 bis 8 Kilometer) im Umland. Mittagseinkehr im Landgasthof inklusive. Anmeldung telefonisch bis Montag.',
                marks: [
                  ['im besten Alter', 'trap'],
                  ['leichten, flachen Halbtageswanderungen', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Linden-Apotheke – Reise- & Impfcheck',
                de: 'Sie planen eine Reise ins Ausland? Wir überprüfen Ihren Impfpass, informieren über empfohlene Impfungen für Ihr Reiseland und stellen eine sinnvolle Reiseapotheke gegen Fieber, Magenprobleme und Insektenstiche zusammen. Dienstags und donnerstags 14–18 Uhr ohne Termin!',
                marks: [
                  ['Reise ins Ausland', 'answer'],
                  ['empfohlene Impfungen für Ihr Reiseland', 'answer'],
                  ['sinnvolle Reiseapotheke', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'PhysioAktiv – Rückenschule für Firmen',
                de: 'Gesunde Teams arbeiten motivierter! Unsere Physiotherapeutinnen kommen direkt in Ihr Unternehmen (ab acht Mitarbeitenden) und zeigen ergonomisches Sitzen sowie kurze 30-Minuten-Übungen für den Büroalltag. Buchung nur über den Arbeitgeber.',
                marks: [
                  ['ab acht Mitarbeitenden', 'trap'],
                  ['Buchung nur über den Arbeitgeber', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Offener Lauftreff „Morgenrunde am Fluss“',
                de: 'Du willst wieder mit dem Joggen anfangen, aber nicht allein laufen? Wir treffen uns jeden Samstag und Sonntag um 8:30 Uhr an der Südbrücke für lockere fünf Kilometer im Anfänger-Tempo. Völlig kostenlos und ohne Vereinsmitgliedschaft – einfach Sportschuhe anziehen und mitlaufen!',
                marks: [
                  ['Samstag und Sonntag um 8:30 Uhr', 'answer'],
                  ['im Anfänger-Tempo', 'answer'],
                  ['Völlig kostenlos', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Biokiste direkt vom Hof Meyer',
                de: 'Keine Zeit für den Wochenmarkt? Jeden Donnerstag liefern wir knackiges Bio-Obst und frisches Gemüse direkt vor Ihre Haustür. Wählen Sie flexibel zwischen Single-, Paar- oder Familienkiste – im Urlaub jederzeit kostenfrei pausierbar.',
                marks: [
                  ['Bio-Obst und frisches Gemüse', 'trap'],
                  ['direkt vor Ihre Haustür', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'VHS-Kurs: Stressfrei durch die Prüfungszeit',
                de: 'Kopf voll vor lauter Klausuren? In diesem ruhigen Yoga- und Achtsamkeitskurs speziell für Studierende und Auszubildende lernen Sie wirksame Atem- und Entspannungstechniken. Mittwochs 17:30–19:00 Uhr, mit Studierendenausweis nur 25 Euro für sechs Abende.',
                marks: [
                  ['speziell für Studierende', 'answer'],
                  ['Entspannungstechniken', 'answer'],
                  ['nur 25 Euro für sechs Abende', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr Kollege Lukas schläft seit Wochen schlecht, will aber keine Schlafmittel schlucken und sucht abends professionelle Beratung.',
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
              de: 'Schlüsselwort- & Zeitfenster-Treffer',
              en: 'Exact Need & Evening-Slot Match',
              ne: 'आवश्यकता र साँझको समय मिल्ने उत्तर',
            },
            evidence: 'Schlafprobleme ohne Tabletten lösen ... auch abends ab 18 Uhr',
            explain: {
              en: 'Ad b matches every condition: sleep coaching without pills ("ohne Tabletten") and evening slots from 18:00 for working adults.',
              ne: 'विज्ञापन b मा औषधिबिना निद्राको परामर्श र साँझ ६ बजेपछिको समय दुवै मिल्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Lakshmi hat bald wichtige Prüfungen, fühlt sich gestresst und sucht einen günstigen Entspannungskurs für Studierende.',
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
              de: 'Zielgruppen- & Preis-Treffer',
              en: 'Student-Discount Match',
              ne: 'विद्यार्थी छुट र लक्ष्य मिल्ने उत्तर',
            },
            evidence: 'speziell für Studierende ... Entspannungstechniken ... mit Studierendenausweis nur 25 Euro für sechs Abende',
            explain: {
              en: 'Ad j is tailored to students preparing for exams ("Prüfungszeit") with relaxation techniques and a €25 student rate.',
              ne: 'विज्ञापन j परीक्षाको तनावमा भएका विद्यार्थीहरूका लागि सस्तो (२५ युरो) योग र शान्त हुने कोर्स हो।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Herr Demir arbeitet täglich bis 18 Uhr und möchte danach günstig in einer Mannschaft Sport machen.',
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
              de: 'Synonym-Treffer („Mannschaft“ = „Team“)',
              en: 'Team-Sport & Evening Match',
              ne: 'टिम खेल र साँझको समय मिल्ने उत्तर',
            },
            evidence: 'spielen Sie Volleyball, Badminton oder Tischtennis im Team! Immer dienstags und donnerstags von 19:30 bis 21:30 Uhr ... nur 12 Euro im Monat',
            explain: {
              en: 'Ad a offers evening team sports starting at 19:30 (fitting after his 18:00 shift) for just €12/month. Ad g is only booked by employers for back exercises.',
              ne: 'विज्ञापन a मा बेलुकी ७:३० बजेपछि मासिक १२ युरोमा टिम खेल खेल्न पाइन्छ। विज्ञापन g कम्पनीले मात्र बुक गर्न मिल्ने भएकाले मिल्दैन।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Freundin Nina isst kein Fleisch und möchte am Wochenende lernen, wie sie werktags schnell gesund kocht.',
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
              de: 'Kochkurs-vs.-Lieferkiste-Falle',
              en: 'Cooking Class vs. Delivery Box Trap',
              ne: 'पकाउने कोर्स र तरकारी डेलिभरीको जाल',
            },
            evidence: 'Nach einem langen Arbeitstag gesund kochen in 25 Minuten! In unseren Samstagskursen ... ausschließlich vegetarisch und vegan',
            explain: {
              en: 'Ad c teaches quick 25-minute vegetarian/vegan dishes on Saturdays. Ad i only delivers organic produce without teaching how to cook.',
              ne: 'विज्ञापन c ले शनिबार २५ मिनेटमा शाकाहारी खाना पकाउन सिकाउँछ। विज्ञापन i ले तरकारी मात्र घरमा पुर्‍याउँछ, सिकाउँदैन।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihr sportlicher Bruder Marco (26) sucht eine anstrengende zweitägige Bergtour in den Alpen mit Übernachtung in einer Hütte.',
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
              de: 'Keine-passende-Anzeige-Falle (0)',
              en: 'Zero-Match Trap (0)',
              ne: 'कुनै विज्ञापन नमिल्ने "0" जाल',
            },
            evidence: 'Jeden Mittwochvormittag um 9 Uhr fahren wir mit dem Vereinsbus zu leichten, flachen Halbtageswanderungen (6 bis 8 Kilometer)',
            explain: {
              en: 'Classic B1 Teil 3 "0" item! Ad e looks tempting because it says "Wanderclub", yet it is for ages 55+ doing easy, flat 6–8 km Wednesday half-day walks — nothing like a tough 2-day Alpine hut tour for a 26-year-old.',
              ne: 'यो Goethe B1 Teil 3 को अनिवार्य "0" उत्तर हो! विज्ञापन e मा "Wanderclub" देखिए पनि त्यो ५५ वर्षमाथिका लागि बुधबारको सजिलो आधा दिनको समथर हिँडाइ मात्र हो — २६ वर्षे युवाको २ दिने कठिन पहाडी यात्रासँग मिल्दैन।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Frau Lindner fliegt nächsten Monat nach Südostasien und möchte vorher wissen, welche Impfungen und Medikamente sie braucht.',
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
              de: 'Reiseberatung-Treffer',
              en: 'Travel-Pharmacy Match',
              ne: 'यात्रा र खोप परामर्श मिल्ने उत्तर',
            },
            evidence: 'Wir überprüfen Ihren Impfpass, informieren über empfohlene Impfungen für Ihr Reiseland und stellen eine sinnvolle Reiseapotheke ... zusammen',
            explain: {
              en: 'Ad f (Linden-Apotheke) checks vaccination booklets, advises on destination vaccines, and puts together a travel medicine kit.',
              ne: 'विज्ञापन f (Linden-Apotheke) ले विदेश यात्राअघिको खोप र चाहिने औषधिको सल्लाह दिन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Nachbar Paul hat lange pausiert und möchte am Wochenende früh morgens kostenlos in einer Gruppe locker joggen.',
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
              de: 'Zeit- & Kostenfrei-Treffer',
              en: 'Free Weekend-Morning Run Match',
              ne: 'बिहानीपख निःशुल्क दौड मिल्ने उत्तर',
            },
            evidence: 'jeden Samstag und Sonntag um 8:30 Uhr ... für lockere fünf Kilometer im Anfänger-Tempo. Völlig kostenlos',
            explain: {
              en: 'Ad h hits every point: Sat/Sun 8:30 a.m., relaxed beginner pace for returning joggers, in a group, completely free.',
              ne: 'विज्ञापन h मा सबै शर्त मिल्छन्: शनिबार-आइतबार बिहान ८:३० बजे, बिस्तारै सुरु गर्ने समूह, र पूरै निःशुल्क।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Leserbriefe (ca. 15 Min · Aufgaben 20–26)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einem Gesundheitsmagazin diskutieren Leserinnen und Leser über die Frage: „Sollten alle Krankenkassen einen jährlichen Geld-Bonus für Mitglieder zahlen, die regelmäßig Sport treiben?“ Entscheiden Sie bei den Personen 20 bis 26, ob die Person dafür ist (Ja) oder dagegen (Nein).',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Martina (Beispiel): „Ein jährlicher Zuschuss bringt viele Menschen überhaupt erst wieder in Bewegung.“',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Geld-Bonus von der Krankenkasse für regelmäßigen Sport?',
            cards: [
              {
                key: '20',
                title: 'Svenja, 27, Leipzig',
                de: 'Ich finde das eine super Idee! Zwei Freunde von mir haben sich erst dann im Schwimmverein angemeldet, als ihre Krankenkasse hundert Euro Bonus pro Jahr versprochen hat. Vorbeugung ist doch für alle viel billiger, als später teure Rückenbehandlungen zu bezahlen. Ein kleiner finanzieller Anreiz bewegt wirklich viele Leute vom Sofa.',
                marks: [
                  ['eine super Idee', 'answer'],
                  ['Vorbeugung ist doch für alle viel billiger', 'clue'],
                  ['bewegt wirklich viele Leute vom Sofa', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Rainer, 58, Nürnberg',
                de: 'Auf den ersten Blick klingt ein Sport-Bonus zwar vernünftig, aber ich bin klar dagegen. Was ist denn mit Menschen, die wegen einer chronischen Krankheit, Schichtarbeit oder der Pflege ihrer Eltern gar keinen regelmäßigen Kurs besuchen können? Eine gesetzliche Krankenkasse lebt von Solidarität und darf Versicherte nicht in fleißige und faule Mitglieder teilen.',
                marks: [
                  ['Auf den ersten Blick klingt ein Sport-Bonus zwar vernünftig', 'trap'],
                  ['aber ich bin klar dagegen', 'answer'],
                  ['nicht in fleißige und faule Mitglieder teilen', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Tarik, 34, Essen',
                de: 'Als Physiotherapeut sehe ich jeden Tag, wie sehr stundenlanges Sitzen den Körper kaputtmacht. Wenn man durch zwanzig bestätigte Sporttermine oder einen Gesundheitskurs am Jahresende Geld zurückbekommt, fangen viele Menschen an, bevor die ersten Schmerzen entstehen. Solche Programme lohnen sich sowohl für die Versicherten als auch für die Kassen.',
                marks: [
                  ['fangen viele Menschen an, bevor die ersten Schmerzen entstehen', 'answer'],
                  ['lohnen sich sowohl für die Versicherten als auch für die Kassen', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Gisela, 64, Freiburg',
                de: 'Mich stören vor allem der Datenschutz und die ganze Bürokratie dahinter. Warum sollte meine Krankenkasse über eine Schrittzähler-App genau verfolgen, wann ich mich bewege, oder Stempel aus dem Fitnessstudio sammeln? Ich arbeite täglich im Garten und erledige alle Wege zu Fuß – das zählt bei solchen Bonusheften oft gar nicht mit. Deshalb halte ich nichts davon.',
                marks: [
                  ['Mich stören vor allem der Datenschutz und die ganze Bürokratie', 'clue'],
                  ['Deshalb halte ich nichts davon', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Lakshmi, 20, studiert in Bonn',
                de: 'Gerade für junge Leute und Studierende mit kleinem Budget ist ein Bonus oder Zuschuss enorm hilfreich. Viele meiner Kommilitoninnen würden gern mehr Sport machen, aber Kurse kosten eben Geld. Wenn die Krankenkasse am Ende des Jahres einen Teil zurückzahlt, meldet man sich viel eher an – und bleibt meistens dabei, weil man merkt, wie gut es gegen Lernstress hilft.',
                marks: [
                  ['enorm hilfreich', 'answer'],
                  ['meldet man sich viel eher an', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Holger, 45, Kiel',
                de: 'Ich jogge selbst dreimal pro Woche und würde so einen Bonus natürlich problemlos kassieren. Trotzdem lehne ich solche Geldgeschenke ab! Wer Sport liebt, trainiert sowieso ohne Prämie. Die Krankenkassen sollten ihre Beiträge lieber sinnvoll einsetzen – zum Beispiel für kürzere Wartezeiten bei Fachärzten und bessere Pflege in Kliniken.',
                marks: [
                  ['Ich jogge selbst dreimal pro Woche', 'trap'],
                  ['Trotzdem lehne ich solche Geldgeschenke ab!', 'answer'],
                  ['lieber sinnvoll einsetzen', 'clue'],
                ],
              },
              {
                key: '26',
                title: 'Anja, 39, Augsburg',
                de: 'Bei einem Bonus muss man meistens erst einmal selbst viel Geld für ein Studio oder einen Kurs vorstrecken, bevor man Monate später etwas erstattet bekommt. Familien mit niedrigem Einkommen können das oft nicht. Statt einzelner Geldprämien sollten Städte und Kassen lieber kostenlose Sportparks, Schwimmbäder und sichere Radwege für alle fördern.',
                marks: [
                  ['Familien mit niedrigem Einkommen können das oft nicht', 'clue'],
                  ['Statt einzelner Geldprämien', 'answer'],
                  ['kostenlose Sportparks, Schwimmbäder und sichere Radwege für alle fördern', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Svenja',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung-Treffer',
              en: 'Clear Support Match',
              ne: 'स्पष्ट समर्थनको उत्तर',
            },
            evidence: 'Ich finde das eine super Idee! ... Ein kleiner finanzieller Anreiz bewegt wirklich viele Leute vom Sofa',
            explain: {
              en: 'Svenja explicitly calls the sports bonus a great idea and argues prevention is cheaper than treating back pain later.',
              ne: 'Svenja ले यसलाई राम्रो उपाय भन्छिन् र थोरै आर्थिक प्रोत्साहनले धेरैलाई व्यायाम गर्न प्रेरित गर्छ भन्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Rainer',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Zwar-aber-Kipp-Falle',
              en: 'Zwar-Aber Pivot Trap',
              ne: '"सुरुमा राम्रो, तर..." मोड्ने जाल',
            },
            evidence: 'Auf den ersten Blick klingt ein Sport-Bonus zwar vernünftig, aber ich bin klar dagegen',
            explain: {
              en: 'Classic "zwar … aber" turn: Rainer concedes it sounds sensible at first glance, then clearly rejects it because it treats sick or busy members unfairly.',
              ne: 'सुरुमा ठीक सुनिए पनि ("zwar vernünftig") उनी स्पष्ट विरोधी छन् ("klar dagegen") किनभने बिरामी वा व्यस्त मानिसलाई यो अन्याय हुन्छ।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Tarik',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Nutzen-Argumentation',
              en: 'Win-Win Support',
              ne: 'दुवै पक्षलाई फाइदा हुने समर्थन',
            },
            evidence: 'Solche Programme lohnen sich sowohl für die Versicherten als auch für die Kassen',
            explain: {
              en: 'As a physiotherapist, Tarik strongly supports bonus programs because they motivate people to move before pain starts and benefit both members and insurers.',
              ne: 'फिजियोथेरापिस्ट Tarik का अनुसार यस्ता कार्यक्रमले दुखाइ सुरु हुनुअघि नै सक्रिय बनाउँछ र बिमित तथा बिमा कम्पनी दुवैलाई फाइदा हुन्छ।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Gisela',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Schlussurteil-Signal („halte ich nichts davon“)',
              en: 'Closing-Rejection Idiom',
              ne: 'अन्तिम अस्वीकृति वाक्यांश',
            },
            evidence: 'Deshalb halte ich nichts davon',
            explain: {
              en: 'Gisela objects to tracking apps and bureaucracy, notes everyday gardening isn’t counted, and concludes "halte ich nichts davon" (= I think nothing of it -> Nein).',
              ne: 'Gisela लाई डाटा गोपनीयता र झन्झट मन पर्दैन; दैनिक बगैँचाको काम नगनिने भएकाले उनले अन्त्यमा "halte ich nichts davon" (मलाई यो ठीक लाग्दैन) भनिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Lakshmi',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Positive-Erfahrung-Treffer',
              en: 'Budget-Relief Support',
              ne: 'बजेट सहज बनाउने समर्थन',
            },
            evidence: 'Gerade für junge Leute und Studierende mit kleinem Budget ist ein Bonus oder Zuschuss enorm hilfreich',
            explain: {
              en: 'Lakshmi calls the bonus enormously helpful for students on a tight budget, encouraging them to sign up and stick with sport against study stress.',
              ne: 'लक्ष्मीका अनुसार थोरै बजेट भएका विद्यार्थीका लागि बोनस धेरै सहयोगी हुन्छ र यसले तनाव घटाउन खेलकुदमा लाग्न मद्दत गर्छ।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Holger',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Sportler-aber-dagegen-Falle',
              en: 'Runner-Who-Votes-No Trap',
              ne: 'आफैँ धावक भएर पनि विरोध गर्ने जाल',
            },
            evidence: 'Ich jogge selbst dreimal pro Woche ... Trotzdem lehne ich solche Geldgeschenke ab!',
            explain: {
              en: 'A classic Goethe trap: Holger jogs three times a week himself, so careless readers tick Ja — yet right after "Trotzdem" he flatly rejects cash bonuses ("lehne ich … ab").',
              ne: 'उनी आफैँ हप्तामा तीन पटक दौडन्छन् भनेर झुक्किन सकिन्छ, तर "Trotzdem" पछि उनले त्यस्तो नगद बोनस सिधै अस्वीकार ("lehne ich ab") गरेका छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Anja',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Stattdessen-Gegenvorschlag-Falle',
              en: 'Alternative-Proposal Rejection',
              ne: '"यसको सट्टा" विकल्प दिने अस्वीकृति',
            },
            evidence: 'Statt einzelner Geldprämien sollten Städte und Kassen lieber kostenlose Sportparks, Schwimmbäder und sichere Radwege für alle fördern',
            explain: {
              en: 'Anja criticizes upfront costs for low-income families and says funds should support free public parks and bike lanes INSTEAD OF individual cash bonuses ("Statt einzelner Geldprämien").',
              ne: 'Anja ले कम आय भएका परिवारले पहिले नै पैसा हाल्न नसक्ने बताउँदै व्यक्तिगत बोनसको सट्टा ("Statt einzelner Geldprämien") सबैका लागि निःशुल्क पार्क र साइकल लेन बनाउनुपर्छ भन्छिन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Hinweise (ca. 10 Min · Aufgaben 27–30)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die Haus- und Badeordnung eines Stadtbads und beantworten Sie die Aufgaben 27 bis 30. Wählen Sie jeweils die richtige Antwort (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Haus- und Badeordnung · Stadtbad & Sauna „Quellengarten“',
            subhead: 'Wichtige Hinweise für Ihren Besuch',
            paragraphs: [
              {
                de: '1. Eintritt und Badezeit: Tageskarten gelten bis zwanzig Minuten vor Schließung des Bades. Wer eine Zwei-Stunden-Karte löst und länger bleibt, zahlt beim Ausgang automatisch eine Nachgebühr von zwei Euro für jede angefangene halbe Stunde. Kinder unter zwölf Jahren dürfen das Bad nur gemeinsam mit einer erwachsenen Begleitperson betreten.',
                marks: [
                  ['zwanzig Minuten vor Schließung', 'trap'],
                  ['zahlt beim Ausgang automatisch eine Nachgebühr von zwei Euro', 'answer'],
                  ['Kinder unter zwölf Jahren', 'clue'],
                ],
              },
              {
                de: '2. Hygiene und Kleidung: Vor dem Schwimmen müssen sich alle Gäste gründlich ohne Badekleidung duschen. Im Schwimmbereich ist nur saubere Badekleidung zulässig; Straßenkleidung und lange Baumwoll-Shorts sind nicht erlaubt. In der Saunalandschaft wird ohne Badekleidung geschwitzt – legen Sie bitte immer ein großes Handtuch unter den gesamten Körper, damit kein Schweiß auf die Holzbänke kommt.',
                marks: [
                  ['lange Baumwoll-Shorts sind nicht erlaubt', 'trap'],
                  ['ohne Badekleidung geschwitzt', 'clue'],
                  ['immer ein großes Handtuch unter den gesamten Körper', 'answer'],
                ],
              },
              {
                de: '3. Schließfächer und Wertsachen: Kostenlose Schränke lassen sich mit Ihrem Eintrittsarmband abschließen. Für verlorene Gegenstände in den Umkleidekabinen übernimmt das Stadtbad keine Haftung. Bei Verlust des Armbands erheben wir eine Gebühr von zwanzig Euro, die wir sofort erstatten, falls das Band wieder auftaucht.',
                marks: [
                  ['Bei Verlust des Armbands erheben wir eine Gebühr von zwanzig Euro', 'trap'],
                ],
              },
              {
                de: '4. Sicherheit und Getränke: Vom Beckenrand dürfen Sie nur im gekennzeichneten Tiefwasserbereich springen, wenn kein anderer Gast gefährdet wird. Glasflaschen und Keramiktassen sind im gesamten Bad- und Umkleidebereich aus Sicherheitsgründen verboten. Eigene Getränke in bruchsicheren Flaschen aus Kunststoff oder Metall können im Pausenbereich neben dem Bistro konsumiert werden.',
                marks: [
                  ['Glasflaschen und Keramiktassen sind im gesamten Bad- und Umkleidebereich aus Sicherheitsgründen verboten', 'trap'],
                  ['Eigene Getränke in bruchsicheren Flaschen aus Kunststoff oder Metall können im Pausenbereich neben dem Bistro konsumiert werden', 'answer'],
                ],
              },
              {
                de: '5. Gesundheit und Privatsphäre: Gäste mit offenen Wunden oder ansteckenden Hauterkrankungen können das Bad nicht besuchen. Im Ruheraum der Sauna bitten wir um absolute Stille. Um die Privatsphäre aller Besucherinnen und Besucher zu schützen, ist die Nutzung von Handys und Kameras im gesamten Bad- und Saunabereich streng untersagt.',
                marks: [
                  ['Um die Privatsphäre aller Besucherinnen und Besucher zu schützen', 'answer'],
                  ['Nutzung von Handys und Kameras im gesamten Bad- und Saunabereich streng untersagt', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Was passiert, wenn man mit einer Zwei-Stunden-Karte länger als zwei Stunden bleibt?',
            options: [
              { key: 'a', label: 'a', text: 'Man bezahlt beim Verlassen des Bades einen Aufpreis.' },
              { key: 'b', label: 'b', text: 'Man muss zwanzig Euro für das Armband zahlen.' },
              { key: 'c', label: 'c', text: 'Man darf bis zwanzig Minuten vor Schluss kostenlos weiterschwimmen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Regel-Vermischungs-Falle',
              en: 'Rule-Blending Trap',
              ne: 'फरक नियम मिसाउने जाल',
            },
            evidence: 'Wer eine Zwei-Stunden-Karte löst und länger bleibt, zahlt beim Ausgang automatisch eine Nachgebühr von zwei Euro für jede angefangene halbe Stunde',
            explain: {
              en: '"Nachgebühr" (extra fee at exit) matches "einen Aufpreis" (a). €20 is only for losing the wristband (b), and 20 minutes before closing applies to day tickets (c).',
              ne: 'बाहिर निस्कँदा थप शुल्क ("Nachgebühr" = "Aufpreis") तिर्नुपर्छ (a सही)। २० युरो ब्यान्ड हराउँदा मात्र लाग्छ (b गलत) र २० मिनेटअघिको कुरा दिनभरिको टिकटको हो (c गलत)।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was gilt für den Besuch der Saunalandschaft?',
            options: [
              { key: 'a', label: 'a', text: 'Gäste müssen dort weite Baumwoll-Shorts tragen.' },
              { key: 'b', label: 'b', text: 'Man legt ein großes Handtuch unter den ganzen Körper.' },
              { key: 'c', label: 'c', text: 'Kinder unter zwölf Jahren dürfen allein hineingehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bereichs-Verwechslungs-Falle',
              en: 'Zone-Swap Trap',
              ne: 'क्षेत्र साट्ने जाल',
            },
            evidence: 'In der Saunalandschaft wird ohne Badekleidung geschwitzt – legen Sie bitte immer ein großes Handtuch unter den gesamten Körper',
            explain: {
              en: 'Sauna guests sit without swimwear and must place a large towel under their entire body (b). Cotton shorts are banned even in the pool (a), and kids under 12 need an adult (c).',
              ne: 'सौनामा स्विमवेयरबिना पूरै शरीरमुनि ठूलो तौलिया ओछ्याउनुपर्छ (b सही)। सुती सर्ट त पुलमा समेत मनाही छ (a गलत) र १२ वर्षमुनिकालाई अभिभावक चाहिन्छ (c गलत)।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Welche Regel gilt für mitgebrachte Getränke?',
            options: [
              { key: 'a', label: 'a', text: 'Eigene Getränke darf man überhaupt nicht ins Bad mitnehmen.' },
              { key: 'b', label: 'b', text: 'Glasflaschen sind nur in den Umkleidekabinen erlaubt.' },
              { key: 'c', label: 'c', text: 'Bruchsichere Flaschen sind erlaubt, wenn man sie im Pausenbereich trinkt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Material- & Orts-Bedingung',
              en: 'Material & Area Condition Trap',
              ne: 'सामान र ठाउँको शर्तको जाल',
            },
            evidence: 'Eigene Getränke in bruchsicheren Flaschen aus Kunststoff oder Metall können im Pausenbereich neben dem Bistro konsumiert werden',
            explain: {
              en: 'Shatterproof plastic or metal bottles are permitted in the break area next to the bistro (c). Glass is banned in BOTH the pool and changing rooms (b), and drinks aren’t banned completely (a).',
              ne: 'नफुट्ने प्लास्टिक वा धातुको बोतल ब्रेक एरियामा पिउन पाइन्छ (c सही)। सिसाको बोतल चेन्जिङ रुममा पनि मनाही छ (b गलत) र सबै पेय पूरै निषेध छैन (a गलत)।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Warum sind Handys im Bad- und Saunabereich streng verboten?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die hohe Feuchtigkeit Mobiltelefone schnell kaputtmacht.' },
              { key: 'b', label: 'b', text: 'Weil die Privatsphäre der anderen Gäste geschützt werden soll.' },
              { key: 'c', label: 'c', text: 'Weil das Bistro keinen kostenlosen Strom zum Aufladen hat.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weltwissen-vs.-Text-Falle',
              en: 'World-Knowledge vs. Text Trap',
              ne: 'अनुमान र पाठको तथ्यको जाल',
            },
            evidence: 'Um die Privatsphäre aller Besucherinnen und Besucher zu schützen, ist die Nutzung von Handys und Kameras im gesamten Bad- und Saunabereich streng untersagt',
            explain: {
              en: 'Humidity damaging phones (a) sounds plausible in real life, yet Paragraph 5 explicitly gives privacy protection ("Um die Privatsphäre … zu schützen") as the reason (b).',
              ne: 'ओसले मोबाइल बिग्रन्छ (a) भन्ने कुरा सुन्दा ठीक लागे पनि, नियम ५ मा स्पष्ट रूपमा अन्य पाहुनाको गोपनीयता जोगाउन ("Privatsphäre schützen") मनाही गरिएको भनिएको छ (b सही)।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3: SCHREIBEN (60 Minuten · 3 Aufgaben)
  // ===========================================================================
  schreiben: {
    minutes: 60,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (ca. 20 Min · ~80 Wörter · 40 P.)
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
          'Sie haben vor Kurzem in einem Sportverein angefangen, weil Sie sich gesünder fühlen und Stress abbauen möchten. Schreiben Sie Ihrem Freund Jan eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein.',
        bullets: [
          {
            de: 'Beschreiben Sie Ihren neuen Sportverein und was Sie dort genau machen.',
            en: 'Describe your new sports club and what exact sport you do there.',
            ne: 'आफ्नो नयाँ स्पोर्ट्स क्लब र त्यहाँ कुन खेल खेल्नुहुन्छ भनेर बयान गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum Sie Ihren Alltag gesünder gestalten wollten.',
            en: 'Explain why you wanted to make your daily routine healthier.',
            ne: 'दैनिक जीवनलाई अझ स्वस्थ बनाउने निर्णय किन गर्नुभयो, कारण खुलाउनुहोस्।',
          },
          {
            de: 'Laden Sie Jan zu einem kostenlosen Probetraining ein und schlagen Sie einen Termin vor.',
            en: 'Invite Jan to a free trial session and suggest a specific date and time.',
            ne: 'Jan लाई निःशुल्क ट्रायल अभ्यासमा बोलाउनुहोस् र मिल्ने दिन-समय प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenbewältigung',
            en: 'Cover all 3 bullet points fully with concrete details and a clear time suggestion.',
            ne: 'तीनवटै बुँदा स्पष्ट विवरण र ठोस समयको प्रस्तावसहित पूरा लेख्नुहोस्।',
          },
          {
            criterion: 'Kohärenz & Aufbau',
            en: 'Use warm informal greeting/closing and link ideas naturally (weil, deshalb, außerdem).',
            ne: 'साथीलाई मिल्ने आत्मीय सुरुवात-अन्त्य राख्नुहोस् र वाक्यहरूलाई weil, deshalb ले जोड्नुहोस्।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Use varied health and sports words (Stress abbauen, Probetraining, sich entspannen) instead of repeating "gut".',
            ne: 'एउटै "gut" दोहोर्‍याउनुको सट्टा खेलकुद र स्वास्थ्यका विविध शब्द प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Strukturen',
            en: 'Keep informal "du" consistent throughout and place conjugated verbs at the end of subordinate clauses.',
            ne: 'पूरै इमेलमा "du" शैली कायम राख्नुहोस् र weil/dass वाक्यको क्रिया अन्त्यमा राख्नुहोस्।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Jan,

wie geht es dir? Ich muss dir unbedingt erzählen, dass ich seit drei Wochen Mitglied im Sportverein SV Grün-Weiß bin. Dort spiele ich zweimal pro Woche abends Badminton in einer total netten Gruppe.

Ich habe damit angefangen, weil ich vor den Klausuren ständig müde war und abends schlecht einschlafen konnte. Durch die regelmäßige Bewegung baue ich viel Stress ab und habe wieder richtig gute Laune.

Hast du Lust, nächsten Donnerstag um 19 Uhr zu einem kostenlosen Probetraining mitzukommen? Sag mir einfach kurz Bescheid!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Jan,', 'clue'],
            ['seit drei Wochen Mitglied im Sportverein SV Grün-Weiß bin', 'answer'],
            ['weil ich vor den Klausuren ständig müde war und abends schlecht einschlafen konnte', 'answer'],
            ['nächsten Donnerstag um 19 Uhr zu einem kostenlosen Probetraining', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Hits ~90 words, covers every bullet smoothly (club + badminton, clear sleep/stress reason with "weil", concrete Thursday 19:00 trial invite), and keeps a warm, natural "du" tone.',
            ne: 'करिब ९० शब्दमा तीनवटै बुँदा पूरा छन् (क्लब र ब्याडमिन्टन, निद्रा र तनावको कारण, अनि बिहीबार बेलुकी ७ बजेको ठोस निम्तो) र "du" शैली स्वाभाविक छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Jan,

ich bin jetzt in einem Sportverein. Ich spiele dort Badminton. Das macht Spaß und ist gut für meine Gesundheit.

Ich wollte gesünder leben. Ich habe viel Stress gehabt. Jetzt geht es mir besser.

Willst du auch einmal kommen? Das Training ist kostenlos für neue Leute. Wir können zusammen gehen.

Viele Grüße
Lakshmi`,
          marks: [
            ['Das macht Spaß und ist gut', 'trap'],
            ['Ich wollte gesünder leben. Ich habe viel Stress gehabt.', 'trap'],
            ['Willst du auch einmal kommen?', 'trap'],
          ],
          why: {
            en: 'Only ~58 words with choppy A2-level sentences ("Ich … Ich …"), no subordinate clauses ("weil", "dass"), and misses a concrete day/time proposal for the third bullet.',
            ne: 'जम्मा ५८ शब्द छ, वाक्यहरू A2 स्तरका छोटा र टुक्रिएका छन् ("Ich... Ich..."), जोड्ने शब्द छैनन्, अनि तेस्रो बुँदामा निश्चित दिन र समय नै तोकिएको छैन।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Forumsbeitrag (ca. 25 Min · ~80 Wörter · 40 P.)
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
          'In einem Online-Gesundheitsforum lesen Sie folgenden Beitrag von Tobias (31): „Immer mehr Menschen zählen mit Fitness-Apps jeden Schritt und jede Kalorie. Hilft uns das wirklich, gesünder zu leben, oder macht uns diese ständige Kontrolle nur nervös?“ Schreiben Sie Ihre eigene Meinung als Forumsbeitrag (circa 80 Wörter).',
        bullets: [
          {
            de: 'Nehmen Sie klar Stellung zum Thema Fitness-Apps und Schrittzähler.',
            en: 'State your own opinion on fitness apps and step counters clearly.',
            ne: 'फिटनेस एप र पाइला गन्ने उपकरणबारे आफ्नो स्पष्ट धारणा राख्नुहोस्।',
          },
          {
            de: 'Berichten Sie von einer eigenen Erfahrung oder einem Beispiel aus Ihrem Alltag.',
            en: 'Give a personal experience or everyday example.',
            ne: 'आफ्नो अनुभव वा दैनिक जीवनको एउटा उदाहरण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie mindestens einen Vorteil oder Nachteil und begründen Sie Ihre Sicht.',
            en: 'Explain at least one pro or con with a clear reason.',
            ne: 'कम्तीमा एउटा फाइदा वा बेफाइदा कारणसहित खुलाउनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenbewältigung',
            en: 'Directly address the forum question, give a clear opinion, and support it with a concrete example.',
            ne: 'फोरमको प्रश्नमा सिधा प्रतिक्रिया दिनुहोस् र ठोस उदाहरणसहित आफ्नो मत राख्नुहोस्।',
          },
          {
            criterion: 'Argumentationsfluss',
            en: 'Connect ideas cleanly with B1 opinion bridges (Meiner Meinung nach, Einerseits … andererseits, Deshalb).',
            ne: 'Meiner Meinung nach, Einerseits... andererseits जस्ता B1 जोड्ने वाक्यांश प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Use topic words accurately (Alltagsbewegung, Druck, motivieren, übertreiben).',
            ne: 'विषयसँग मिल्ने शब्द (Alltagsbewegung, Druck, motivieren) सटीक रूपमा चलाउनुहोस्।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Watch word order after "weil / obwohl / wenn" and maintain neutral public-forum tone.',
            ne: 'weil, obwohl पछि वाक्यको क्रम मिलाउनुहोस् र सार्वजनिक फोरममा सुहाउँदो तटस्थ भाषा लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Meiner Meinung nach können Fitness-Apps am Anfang sehr nützlich sein, solange man es nicht übertreibt. Ich selbst benutze seit einem halben Jahr einen einfachen Schrittzähler auf dem Handy. Dadurch habe ich erst gemerkt, wie lange ich an Lerntagen nur am Schreibtisch sitze, und gehe jetzt öfter zu Fuß zur Bibliothek.

Einerseits motivieren kleine Tagesziele wirklich zu mehr Alltagsbewegung. Andererseits entsteht schnell unnötiger Druck, wenn man jede einzelne Kalorie kontrolliert oder sich bei schlechtem Wetter wegen fehlender Schritte schlecht fühlt. Deshalb finde ich: Technik sollte uns freundlich erinnern, aber niemals unseren Alltag bestimmen.`,
          marks: [
            ['Meiner Meinung nach können Fitness-Apps am Anfang sehr nützlich sein, solange', 'answer'],
            ['Ich selbst benutze seit einem halben Jahr einen einfachen Schrittzähler', 'answer'],
            ['Einerseits motivieren kleine Tagesziele', 'clue'],
            ['Andererseits entsteht schnell unnötiger Druck', 'answer'],
            ['Deshalb finde ich:', 'clue'],
          ],
          why: {
            en: 'Balanced ~96-word B1 opinion post with a clear opening thesis, personal everyday example, smooth "Einerseits … andererseits" contrast, and memorable conclusion.',
            ne: 'करिब ९६ शब्दको सन्तुलित B1 उत्तर: स्पष्ट सुरुवाती मत, आफ्नै उदाहरण, "Einerseits... andererseits" को सुन्दर तुलना र प्रभावकारी निष्कर्ष छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Ich finde Fitness-Apps ganz gut, aber manchmal auch schlecht. Viele Leute haben eine App auf dem Handy. Ich habe auch eine App für Schritte. Man geht dann mehr spazieren und das ist gesund. Aber man schaut zu oft aufs Handy und das ist nicht gut für den Kopf. Jeder Mensch muss selbst wissen, was er macht.`,
          marks: [
            ['ganz gut, aber manchmal auch schlecht', 'trap'],
            ['und das ist gesund', 'trap'],
            ['und das ist nicht gut', 'trap'],
          ],
          why: {
            en: 'Only ~57 words, vague opinion ("ganz gut, aber manchmal auch schlecht"), repetitive basic vocabulary ("gut / nicht gut"), and flat clauses without deeper reasoning.',
            ne: 'जम्मा ५७ शब्द छ, मत अस्पष्ट छ ("ganz gut, aber schlecht"), उस्तै साधारण शब्द दोहोरिएका छन् र गहिरो कारण खुलाइएको छैन।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 3 · Formelle E-Mail (ca. 15 Min · ~40 Wörter · 20 P.)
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
          'Sie haben am Donnerstag um 17:00 Uhr einen Termin zur Rückengymnastik bei Ihrer Physiotherapeutin Frau Hartmann. Leider haben Sie eine starke Erkältung bekommen und können nicht kommen. Schreiben Sie Frau Hartmann eine höfliche E-Mail (circa 40 Wörter).',
        bullets: [
          {
            de: 'Entschuldigen Sie sich und sagen Sie den Termin am Donnerstag ab.',
            en: 'Apologize politely and cancel Thursday’s appointment.',
            ne: 'शिष्टतापूर्वक माफी माग्दै बिहीबारको अपोइन्टमेन्ट रद्द गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie kurz den Grund für Ihre Absage.',
            en: 'Briefly state the reason you cannot attend.',
            ne: 'आउन नसक्नुको स्वास्थ्य कारण छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Bitten Sie um einen Ersatztermin in der nächsten Woche.',
            en: 'Ask politely for a new appointment next week.',
            ne: 'अर्को हप्ताको लागि नयाँ मिति माग्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Register (Sie-Form)',
            en: 'Use formal greeting ("Sehr geehrte Frau Hartmann"), polite "Sie", and formal sign-off ("Mit freundlichen Grüßen").',
            ne: '"Sehr geehrte Frau Hartmann", औपचारिक "Sie" र "Mit freundlichen Grüßen" अनिवार्य प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Vollständigkeit',
            en: 'Include appointment day/time, apology + reason, and a clear request for a new slot.',
            ne: 'पुरानो समय, माफी र कारण अनि नयाँ समयको अनुरोध सबै समेट्नुहोस्।',
          },
          {
            criterion: 'Höflichkeit',
            en: 'Soften requests with "leider", "es tut mir leid", and "Könnten wir …?".',
            ne: 'leider, es tut mir leid र Könnten wir...? जस्ता शिष्ट शब्द प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Kürze & Klarheit',
            en: 'Stay focused around 40–55 words with accurate spelling and punctuation.',
            ne: '४०–५५ शब्दभित्र छरितो, स्पष्ट र शुद्ध हिज्जेमा लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Hartmann,

es tut mir sehr leid, aber ich muss meinen Termin zur Rückengymnastik am Donnerstag um 17:00 Uhr leider absagen. Ich habe eine starke Erkältung mit Fieber bekommen.

Könnten wir bitte einen neuen Termin in der nächsten Woche vereinbaren? Am Dienstag oder Mittwoch nach 16:00 Uhr hätte ich gut Zeit. Vielen Dank für Ihr Verständnis!

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Hartmann,', 'clue'],
            ['am Donnerstag um 17:00 Uhr leider absagen', 'answer'],
            ['starke Erkältung mit Fieber', 'answer'],
            ['Könnten wir bitte einen neuen Termin in der nächsten Woche vereinbaren?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spot-on formal B1 email (~60 words): correct greeting/sign-off, polite apology with exact slot, clear health reason, Konjunktiv II request ("Könnten wir …?"), and helpful availability.',
            ne: 'ठ्याक्कै मिल्ने औपचारिक B1 इमेल: सही सम्बोधन-अन्त्य, समयसहित माफी, स्पष्ट कारण, शिष्ट अनुरोध ("Könnten wir...?") र अर्को हप्ता फुर्सद हुने समयसमेत छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Hartmann,

ich kann am Donnerstag nicht zu meinem Termin kommen. Ich bin krank und habe Fieber. Bitte geben Sie mir nächste Woche einen anderen Termin. Danke!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Hartmann,', 'trap'],
            ['Bitte geben Sie mir', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Misses formal register ("Hallo" and "Viele Grüße" are too casual for a clinic), forgets an explicit apology ("es tut mir leid"), and sounds abrupt ("Bitte geben Sie mir").',
            ne: 'क्लिनिकको लागि "Hallo" र "Viele Grüße" औपचारिक हुँदैन, स्पष्ट माफी छुटेको छ र "Bitte geben Sie mir" अलि रुखो सुनिन्छ।',
          },
        },
      },
    ],
  },

  // ===========================================================================
  // MODUL 4: SPRECHEN (15 Min Vorbereitung · 3 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Gemeinsam planen (15 Min Vorb. · ca. 3 Min)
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
        promptTitle: 'Einen Wander- und Gesundheitstag für den Deutschkurs planen',
        directionsDe:
          'Ihre Deutschkurs-Gruppe möchte am Wochenende einen gemeinsamen Wander- und Gesundheitstag in der Natur verbringen. Planen Sie zusammen mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner den genauen Ablauf. Gehen Sie auf alle vier Punkte ein und einigen Sie sich am Ende.',
        cards: [
          {
            head: 'Wann & Treffpunkt?',
            prompt: 'Welcher Tag und welche Uhrzeit passen? Wo trifft sich die Gruppe?',
            cue: 'Stichwort: Sonntag 9:30 · Hauptbahnhof Gleis 4',
          },
          {
            head: 'Strecke & Tempo?',
            prompt: 'Wie lang soll die Wanderung sein, damit auch Ungeübte gut mitkommen?',
            cue: 'Stichwort: 10 km Waldweg · gemütliche Pausen',
          },
          {
            head: 'Gesunde Verpflegung?',
            prompt: 'Was essen und trinken alle unterwegs? Wer bringt etwas mit?',
            cue: 'Stichwort: Vollkornbrote, Obst, Nüsse, Wasser/Tee',
          },
          {
            head: 'Entspannung & Plan B?',
            prompt: 'Welche kleine Übung machen wir in der Pause – und was tun wir bei Regen?',
            cue: 'Stichwort: Dehnübungen · bei Regen Hallenbad oder Yoga-Workshop',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir den Gesundheitstag für unseren Kurs organisieren. Ich finde Sonntag ideal – vielleicht schon um acht Uhr morgens, damit wir eine richtig sportliche 18-Kilometer-Tour schaffen?',
            en: 'Hi Lakshmi! Great that we’re organizing the health day for our course. I think Sunday is ideal — maybe as early as 8 a.m. so we can manage a really athletic 18-kilometer hike?',
            ne: 'हाई लक्ष्मी! हामीले कोर्सको स्वास्थ्य दिनको योजना बनाउँदै छौँ, रमाइलो भयो। आइतबार बिहान ८ बजे नै भेटेर १८ किलोमिटरको कडा हाइकिङ गर्ने कि?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Stimmt, zehn Kilometer passen wirklich besser für alle! Und beim Essen könnten wir am Ende einfach zusammen Burger und Pommes am Bahnhof holen – oder hast du eine bessere Idee?',
            en: 'True, ten kilometers fits everyone much better! And for food we could just grab burgers and fries together at the station afterward — or do you have a better idea?',
            ne: 'ठीकै हो, १० किलोमिटर सबैका लागि मिल्छ! खानाचाहिँ अन्त्यमा स्टेसनमै बर्गर र फ्राइज खाँदा कस्तो होला, कि तिमीसँग अर्को राम्रो आइडिया छ?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Ein gesundes Picknick klingt viel besser zum Motto! Aber was machen wir, falls es am Sonntag stark regnet?',
            en: 'A healthy picnic fits the theme much better! But what do we do if it rains heavily on Sunday?',
            ne: 'स्वस्थ पिकनिक त थिमसँग अझै सुहाउँछ! तर आइतबार धेरै पानी पर्‍यो भने के गर्ने नि?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir den Gesundheitstag für unseren Kurs organisieren. Ich finde Sonntag ideal – vielleicht schon um acht Uhr morgens, damit wir eine richtig sportliche 18-Kilometer-Tour schaffen?',
            marks: [
              ['um acht Uhr morgens', 'trap'],
              ['18-Kilometer-Tour', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi)',
            gender: 'female',
            de: 'Hallo Daniel! Sonntag finde ich auch super. Allerdings ist acht Uhr für manche sehr früh, und achtzehn Kilometer könnten für Anfänger zu anstrengend sein. Wie wäre es, wenn wir uns um halb zehn am Hauptbahnhof treffen und eine flachere Waldstrecke über zehn Kilometer wählen?',
            marks: [
              ['Allerdings ist acht Uhr für manche sehr früh', 'clue'],
              ['Wie wäre es, wenn', 'clue'],
              ['um halb zehn am Hauptbahnhof treffen', 'answer'],
              ['flachere Waldstrecke über zehn Kilometer', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Stimmt, daran habe ich gar nicht gedacht – zehn Kilometer passen wirklich für die ganze Gruppe! Und beim Essen könnten wir am Ende einfach Burger und Pommes holen, oder?',
            marks: [
              ['Burger und Pommes holen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi)',
            gender: 'female',
            de: 'Hmm, bei einem Gesundheitstag fände ich etwas Frisches ehrlich gesagt passender. Wir könnten doch ein gemeinsames Picknick machen: Jeder bringt etwas Gesundes mit, zum Beispiel Vollkornbrote, Äpfel, Nüsse oder Kräutertee. Auf halber Strecke machen wir dann eine lange Pause mit ein paar lockeren Dehnübungen.',
            marks: [
              ['fände ich etwas Frisches ehrlich gesagt passender', 'clue'],
              ['gemeinsames Picknick', 'answer'],
              ['Vollkornbrote, Äpfel, Nüsse oder Kräutertee', 'answer'],
              ['ein paar lockeren Dehnübungen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das klingt klasse – ich bringe gern Nüsse und eine große Thermoskanne Tee mit! Aber was machen wir, falls es am Sonntag ununterbrochen regnet?',
            marks: [
              ['falls es am Sonntag ununterbrochen regnet', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi)',
            gender: 'female',
            de: 'Für Regen sollten wir auf jeden Fall einen Plan B haben. Dann könnten wir stattdessen gemeinsam ins Hallenbad gehen oder einen entspannten Yoga-Schnupperkurs im Sportzentrum besuchen. Wenn du einverstanden bist, schicke ich heute Abend alle Infos in unsere Kursgruppe und du schaust nach den Zugverbindungen. Abgemacht?',
            marks: [
              ['gemeinsam ins Hallenbad gehen oder einen entspannten Yoga-Schnupperkurs', 'answer'],
              ['schicke ich heute Abend alle Infos in unsere Kursgruppe', 'clue'],
              ['Abgemacht?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Notice how Lakshmi politely pushes back TWICE ("Allerdings…", "Hmm, … fände ich passender") instead of just saying "Ja, gut" to everything. Using Konjunktiv II ("Wie wäre es", "könnten") and dividing tasks clearly at the end earns top Interaction marks.',
          ne: 'लक्ष्मीले हरेक कुरामा "हुन्छ" मात्र नभनी दुई पटक शिष्ट असहमति जनाएर ("Allerdings…", "Hmm, … fände ich passender") विकल्प दिएकी छिन्। अन्त्यमा काम बाँडफाँड गर्दा Interaktion मा पूरा अंक आउँछ।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Thema präsentieren (15 Min Vorb. · ca. 3 Min · 5 Folien)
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
        promptTitle: 'Gesunde Ernährung im stressigen Alltag – wie gelingt das?',
        directionsDe:
          'Präsentieren Sie dieses Thema Ihren Zuhörerinnen und Zuhörern mithilfe der fünf Folien. Notieren Sie in der Vorbereitungszeit rechts nur kurze Stichwörter und sprechen Sie beim Vortrag (circa 3 Minuten) möglichst frei.',
        cards: [
          {
            head: 'Thema & Aufbau',
            prompt: 'Stellen Sie das Thema vor und nennen Sie kurz die Punkte Ihres Vortrags.',
            cue: 'Begrüßung · Thema · Ablauf (Erfahrung, Nepal, Pro/Kontra, Meinung)',
          },
          {
            head: 'Persönliche Erfahrungen',
            prompt: 'Wie ernähren Sie sich selbst im Studium oder Berufsalltag?',
            cue: 'Morgens Haferbrei · abends Linsen/Gemüse vorkochen · Obst für die Uni',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie essen die Menschen in Ihrem Heimatland Nepal im Alltag?',
            cue: 'Frisches Dal Bhat mit Gemüse · in Kathmandu aber mehr Fastfood bei jungen Leuten',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche Vorteile hat frisches Kochen – und was macht es im Alltag schwierig?',
            cue: 'Pro: Konzentration, Schlaf, Energie · Kontra: Zeit für Einkauf & Planung',
          },
          {
            head: 'Eigene Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Einfache Planung statt Perfektion · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank für Teil eins! Wir machen nun weiter mit Teil zwei. Bitte präsentieren Sie uns Ihr Thema – Sie haben ungefähr drei Minuten Zeit.',
            en: 'Thank you for Part 1! We now continue with Part 2. Please present your topic to us — you have around three minutes.',
            ne: 'भाग १ को लागि धन्यवाद! अब भाग २ सुरु गरौँ। कृपया आफ्नो विषय प्रस्तुत गर्नुहोस् — तपाईंसँग करिब तीन मिनेट छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Schauen Sie gern kurz auf Ihre Notizen, aber sprechen Sie bitte frei zu uns und Ihrem Partner. Sie können anfangen, sobald Sie bereit sind.',
            en: 'Feel free to glance briefly at your notes, but please speak freely to us and your partner. You may start whenever you’re ready.',
            ne: 'आफ्नो छोटो नोटमा झलक्क हेर्न सक्नुहुन्छ, तर हामी र साथीतिर हेर्दै खुलेर बोल्नुहोस्। तयार भएपछि सुरु गर्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Heute möchte ich über das Thema „Gesunde Ernährung im stressigen Alltag – wie gelingt das?“ sprechen. Zuerst berichte ich von meinen persönlichen Erfahrungen, danach erzähle ich kurz über die Situation in meinem Heimatland Nepal. Anschließend nenne ich Vor- und Nachteile und zum Schluss sage ich meine eigene Meinung.',
            marks: [
              ['Heute möchte ich über das Thema', 'clue'],
              ['Zuerst berichte ich', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss sage ich meine eigene Meinung', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine eigenen Erfahrungen betrifft, war es am Anfang meines Studiums gar nicht so leicht. Wenn ich viele Vorlesungen hatte, habe ich mittags oft schnell etwas beim Bäcker geholt und war danach sofort müde. Seit diesem Jahr koche ich morgens in fünf Minuten Haferbrei mit Obst und bereite abends eine größere Portion Linsen mit Gemüse vor, damit ich am nächsten Tag etwas Warmes mitnehmen kann.',
            marks: [
              ['Was meine eigenen Erfahrungen betrifft,', 'clue'],
              ['Haferbrei mit Obst', 'answer'],
              ['größere Portion Linsen mit Gemüse vor, damit ich am nächsten Tag etwas Warmes mitnehmen kann', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal spielt frisch gekochtes Essen traditionell eine sehr große Rolle. In vielen Familien gibt es zweimal täglich Dal Bhat – also Reis, warme Linsensuppe und frisches Saisongemüse – was sehr ausgewogen und günstig ist. Allerdings verändert sich das besonders in größeren Städten wie Kathmandu: Viele junge Berufstätige und Studierende haben wenig Zeit und essen heute häufiger schnelle Snacks oder Fastfood unterwegs.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['zweimal täglich Dal Bhat – also Reis, warme Linsensuppe und frisches Saisongemüse', 'answer'],
              ['in größeren Städten wie Kathmandu', 'clue'],
              ['häufiger schnelle Snacks oder Fastfood unterwegs', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Selbst frisch zu kochen hat natürlich klare Vorteile, aber auch ein paar Hürden. Ein großer Vorteil ist, dass man sich viel besser konzentrieren kann, ruhiger schläft und genau weiß, wie viel Zucker oder Salz im Essen steckt. Der Nachteil ist jedoch, dass man den Einkauf planen und abends noch Zeit in der Küche verbringen muss – und frisches Bio-Gemüse ist manchmal teurer als Fertigprodukte.',
            marks: [
              ['Ein großer Vorteil ist, dass man sich viel besser konzentrieren kann, ruhiger schläft', 'answer'],
              ['Der Nachteil ist jedoch,', 'clue'],
              ['den Einkauf planen und abends noch Zeit in der Küche verbringen muss', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach muss gesunde Ernährung im Alltag nicht perfekt sein. Wenn man einfache Rezepte wählt, einmal für zwei Tage vorkocht und immer Obst oder Nüsse in der Tasche hat, klappt es auch bei viel Stress. Damit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach muss gesunde Ernährung im Alltag nicht perfekt sein', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak ~35 seconds per slide (2–3 natural sentences each) and contrast Nepal specifically (traditional homemade Dal Bhat vs. modern Kathmandu fast-food habits) — examiners reward concrete cultural examples and smooth slide bridges.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्ड (२–३ वाक्य) बोल्नुहोस्। नेपालको घरमा पकाएको दालभात र काठमाडौँमा बढ्दो फास्टफुडको ठोस तुलना गर्दा परीक्षक निकै प्रभावित हुन्छन्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 3 · Feedback & Fragen (0 Min Vorb. · ca. 2 Min)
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
        promptTitle: 'Rückfragen beantworten und Feedback zum Partnervortrag geben',
        directionsDe:
          'Beantworten Sie zunächst die Fragen Ihres Partners und der Prüfenden zu Ihrer Präsentation. Geben Sie anschließend eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners („Ausreichend Schlaf trotz Prüfungsstress“) und stellen Sie eine passende Frage.',
        cards: [
          {
            head: '1. Konkretes Feedback geben',
            prompt: 'Nennen Sie ein bestimmtes Detail, das Ihnen am Vortrag Ihres Partners gefallen hat.',
            cue: '„Besonders hilfreich fand ich deinen Tipp mit …“',
          },
          {
            head: '2. Rückfrage stellen & selbst antworten',
            prompt: 'Stellen Sie eine offene Frage zum Thema Schlaf und antworten Sie freundlich auf Fragen zu Ihrem Vortrag.',
            cue: '„Mich würde noch interessieren, ob …“ / „Das ist eine gute Frage!“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Du hast Dal Bhat erwähnt – wie lange dauert es denn, das hier in Deutschland zu kochen, wenn man wenig Zeit hat?',
            en: 'Thanks for your great talk, Lakshmi! You mentioned Dal Bhat — how long does it take to cook that here in Germany when you’re short on time?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! तिमीले दालभातको कुरा गर्‍यौ — समय कम हुँदा जर्मनीमा यो पकाउन कति समय लाग्छ नि?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Ihr Partner Daniel hat vorhin über das Thema „Ausreichend Schlaf trotz Prüfungsstress“ gesprochen. Geben Sie ihm bitte kurz Rückmeldung und stellen Sie ihm eine Frage.',
            en: 'Thank you! Your partner Daniel just spoke about "Getting enough sleep despite exam stress". Please give him brief feedback and ask him a question.',
            ne: 'धन्यवाद! तपाईंको साथी Daniel ले भर्खरै "परीक्षाको तनावमा पनि पर्याप्त निद्रा" विषयमा बोल्नुभयो। कृपया छोटो प्रतिक्रिया दिएर एउटा प्रश्न सोध्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Du hast Dal Bhat erwähnt – wie lange dauert es denn, das hier in Deutschland zu kochen, wenn man wenig Zeit hat?',
            marks: [
              ['wie lange dauert es denn', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi)',
            gender: 'female',
            de: 'Das ist eine schöne Frage! Mit einem Schnellkochtopf oder roten Linsen geht es überraschend schnell – in etwa zwanzig Minuten ist alles fertig. Wenn ich weiß, dass der nächste Tag voll ist, schneide ich das Gemüse schon am Abend vorher und stelle es in den Kühlschrank.',
            marks: [
              ['Das ist eine schöne Frage!', 'clue'],
              ['in etwa zwanzig Minuten ist alles fertig', 'answer'],
              ['schneide ich das Gemüse schon am Abend vorher', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke! Bitte geben Sie nun Ihrem Partner noch eine kurze Rückmeldung zu seinem Vortrag über Schlaf und stellen Sie ihm eine Frage.',
            marks: [
              ['kurze Rückmeldung', 'clue'],
              ['stellen Sie ihm eine Frage', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi)',
            gender: 'female',
            de: 'Dein Vortrag zum Thema Schlaf hat mir wirklich gut gefallen, Daniel, weil du sehr deutlich gesprochen und gute Beispiele genannt hast. Besonders hilfreich fand ich deinen Tipp, abends einen festen Wecker zu stellen, wann man das Handy weglegt. Mich würde noch interessieren: Hilft dir vor wichtigen Prüfungen eher ein ruhiger Abendspaziergang oder eine Tasse Kräutertee besser beim Einschlafen?',
            marks: [
              ['hat mir wirklich gut gefallen, Daniel, weil', 'clue'],
              ['Besonders hilfreich fand ich deinen Tipp,', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['ruhiger Abendspaziergang oder eine Tasse Kräutertee besser beim Einschlafen?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Always reference ONE concrete detail from your partner’s talk ("deinen Tipp, abends einen festen Wecker zu stellen") and ask an open or either/or question so a real mini-conversation flows naturally.',
          ne: 'साथीले बोलेको एउटा खास विवरण ("बेलुकी मोबाइल राख्ने अलार्म") उल्लेख गरेर प्रशंसा गर्नुहोस् र खुला वा दुई विकल्प भएको प्रश्न सोध्नुहोस् — यसले संवाद जीवन्त बनाउँछ।',
        },
      },
    ],
  },
}

export default MOCK_B1_05
