// Goethe-Zertifikat A2 — Übungssatz 06 · Einkaufen & Geld
// 100% original Goethe-calibrated A2 examination: 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_06 = {
  id: 'a2-06',
  level: 'a2',
  title: 'Übungssatz 06 · Einkaufen & Geld',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 4 Teile · 20 Aufgaben (30 min + 3 min Übertragungszeit)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 30,
    transferMin: 3,
    parts: [
      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Radio & Durchsagen (2×, Aufgaben 1–5)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Radio & Durchsagen',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viel kostet eine Packung Kaffee heute im Sonderangebot?',
          options: [
            { key: 'a', label: 'a', text: '3,99 Euro.' },
            { key: 'b', label: 'b', text: '4,50 Euro.' },
            { key: 'c', label: 'c', text: '5,20 Euro.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Supermarkt-Durchsage',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden im Frischemarkt Lechblick! Ab morgen früh bekommen Sie bei uns frische Äpfel und Birnen aus der Region im Angebot. An der Frischetheke war der Bergkäse gestern reduziert und kostet heute wieder den normalen Preis. Aber aufgepasst: Ab 18 Uhr kosten heute alle Brote und Brötchen an unserer Bäckerei-Theke nur die Hälfte!',
                marks: [
                  ['Ab morgen früh bekommen Sie bei uns frische Äpfel und Birnen', 'trap'],
                  ['war der Bergkäse gestern reduziert und kostet heute wieder den normalen Preis', 'trap'],
                  ['Ab 18 Uhr kosten heute alle Brote und Brötchen an unserer Bäckerei-Theke nur die Hälfte!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Was ist heute ab 18 Uhr im Supermarkt besonders günstig?',
                options: [
                  { key: 'a', label: 'a', text: 'Äpfel und Birnen.' },
                  { key: 'b', label: 'b', text: 'Bergkäse an der Frischetheke.' },
                  { key: 'c', label: 'c', text: 'Brot und Brötchen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Tageswechsel-Falle (morgen / gestern / heute)',
                  en: 'Day-switch trap (tomorrow / yesterday / today)',
                  ne: 'दिन साटिने जाल (भोलि / हिजो / आज)',
                },
                evidence: 'Ab 18 Uhr kosten heute alle Brote und Brötchen an unserer Bäckerei-Theke nur die Hälfte!',
                explain: {
                  en: 'Apples and pears go on sale tomorrow morning, and the cheese discount was yesterday. Today from 18:00, all bread and rolls cost half price (c).',
                  ne: 'स्याउ र नास्पातीको अफर भोलि बिहानदेखि छ, अनि चिजको छुट हिजो मात्र थियो। आज बेलुका १८ बजेदेखि रोटी र पाउरोटी ("Brote und Brötchen") आधा दाममा पाइन्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Scholz (Sparkasse)',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha, hier spricht Herr Scholz von der Sparkasse am Rathausplatz. Ihre neue Bankkarte ist heute angekommen! Bitte gehen Sie nicht an den Geldautomaten vor der Bank, der wird gerade repariert. Kommen Sie einfach mit Ihrem Pass zu uns herein. Am Schalter 2 beraten wir nur Firmenkunden, deshalb liegt Ihre Karte für Sie direkt am Schalter 4 bereit.',
                marks: [
                  ['nicht an den Geldautomaten vor der Bank, der wird gerade repariert', 'trap'],
                  ['Am Schalter 2 beraten wir nur Firmenkunden', 'trap'],
                  ['liegt Ihre Karte für Sie direkt am Schalter 4 bereit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wo soll Frau Shrestha ihre neue Bankkarte abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Schalter 4.' },
                  { key: 'b', label: 'b', text: 'Am Schalter 2.' },
                  { key: 'c', label: 'c', text: 'Am Geldautomaten vor der Bank.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schalter- & Automaten-Falle',
                  en: 'Wrong-counter & broken-ATM trap',
                  ne: 'काउन्टर नम्बर र बिग्रिएको एटिएमको जाल',
                },
                evidence: 'deshalb liegt Ihre Karte für Sie direkt am Schalter 4 bereit.',
                explain: {
                  en: 'The ATM outside is being repaired, and counter 2 is only for business clients. Her new bank card is ready at counter 4 ("am Schalter 4", a).',
                  ne: 'बाहिरको एटिएम मर्मत भइरहेको छ र काउन्टर २ कम्पनीका ग्राहकका लागि मात्र हो। उनको नयाँ बैंक कार्ड काउन्टर ४ ("am Schalter 4") मा राखिएको छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Paketdienst-Nachricht',
                gender: 'female',
                de: 'Guten Tag, Herr Krüger! Wir wollten Ihr Online-Paket heute Vormittag liefern, aber leider hat niemand geöffnet. Auch bei Ihrer Nachbarin im zweiten Stock war niemand zu Hause. In die Hauptpost am Bahnhof bringen wir große Pakete nicht mehr. Sie können Ihr Paket ab heute 15 Uhr im Paketshop in der Jakoberstraße abholen – bitte bringen Sie Ihren Ausweis mit.',
                marks: [
                  ['bei Ihrer Nachbarin im zweiten Stock war niemand zu Hause', 'trap'],
                  ['In die Hauptpost am Bahnhof bringen wir große Pakete nicht mehr', 'trap'],
                  ['ab heute 15 Uhr im Paketshop in der Jakoberstraße abholen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wo liegt das Paket von Herrn Krüger jetzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Bei einer Nachbarin im zweiten Stock.' },
                  { key: 'b', label: 'b', text: 'Im Paketshop in der Jakoberstraße.' },
                  { key: 'c', label: 'c', text: 'In der Hauptpost am Bahnhof.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abholort-Ausschluss-Falle',
                  en: 'Pickup-location elimination trap',
                  ne: 'पार्सल लिने ठाउँ काटिने जाल',
                },
                evidence: 'Sie können Ihr Paket ab heute 15 Uhr im Paketshop in der Jakoberstraße abholen',
                explain: {
                  en: 'The neighbor on the 2nd floor was not home, and they no longer drop large parcels at the main post office. He can pick it up at the parcel shop on Jakoberstraße (b).',
                  ne: 'दोस्रो तलाकी छिमेकी घरमा थिइनन् र स्टेसनको मुख्य हुलाकमा ठूला पार्सल राखिँदैन। उनले याकोबरस्ट्रासेको पार्सल पसल ("Paketshop in der Jakoberstraße") बाट लिनुपर्छ (b)।',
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
                de: 'Und jetzt noch eine wichtige Meldung für alle Schnäppchenjäger in Augsburg: Der große Flohmarkt am Alten Gaswerk findet heute trotz des Regens statt! Normalerweise dürfen Besucher schon ab 8 Uhr über den Platz laufen, und die Verkäufer bauen ab 7 Uhr auf. Weil das Wetter heute früh noch schlecht war, öffnen die Tore für Besucher erst ab 10 Uhr. Der Eintritt ist wie immer frei.',
                marks: [
                  ['Normalerweise dürfen Besucher schon ab 8 Uhr', 'trap'],
                  ['die Verkäufer bauen ab 7 Uhr auf', 'trap'],
                  ['öffnen die Tore für Besucher erst ab 10 Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Ab wann können Besucher heute auf den Flohmarkt gehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab 7 Uhr.' },
                  { key: 'b', label: 'b', text: 'Ab 8 Uhr.' },
                  { key: 'c', label: 'c', text: 'Ab 10 Uhr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verspätete-Öffnung-Falle (Normalerweise … erst ab)',
                  en: 'Delayed-opening trap ("Normalerweise ... erst ab")',
                  ne: 'ढिलो खुल्ने समयको जाल (Normalerweise … erst ab)',
                },
                evidence: 'Weil das Wetter heute früh noch schlecht war, öffnen die Tore für Besucher erst ab 10 Uhr.',
                explain: {
                  en: '7:00 is setup time for sellers and 8:00 is the usual opening time. Because of bad early weather, visitors can enter today starting at 10:00 ("erst ab 10 Uhr", c).',
                  ne: '७ बजे व्यापारीले स्टल लगाउने समय हो र ८ बजे सामान्य खुल्ने समय हो। बिहान मौसम खराब भएकाले आज बजार आउनेहरूका लागि १० बजेदेखि मात्र ढोका खुल्छ ("erst ab 10 Uhr", c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Frau Albers (Schuhhaus Brenner)',
                gender: 'female',
                de: 'Guten Tag, Frau Brandtner, hier ist das Schuhhaus Brenner. Ihre Winterstiefel in Größe 39 sind endlich da, Sie können das zu kleine Paar ab sofort umtauschen! Den alten Schuhkarton brauchen wir nicht, und weil der Preis gleich bleibt, brauchen Sie auch keine Bankkarte. Bitte denken Sie aber unbedingt an den Kassenbon, sonst können wir den Umtausch an der Kasse nicht eingeben.',
                marks: [
                  ['Den alten Schuhkarton brauchen wir nicht', 'trap'],
                  ['brauchen Sie auch keine Bankkarte', 'trap'],
                  ['denken Sie aber unbedingt an den Kassenbon', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Was muss Frau Brandtner beim Umtausch im Schuhgeschäft mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Den Kassenbon.' },
                  { key: 'b', label: 'b', text: 'Den alten Schuhkarton.' },
                  { key: 'c', label: 'c', text: 'Ihre Bankkarte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinungs-Reihe-Falle (nicht / keine / aber unbedingt)',
                  en: 'Double-negation + "aber unbedingt" trap',
                  ne: 'दुई कुरा नचाहिने र एउटा अनिवार्य हुने जाल',
                },
                evidence: 'Bitte denken Sie aber unbedingt an den Kassenbon, sonst können wir den Umtausch an der Kasse nicht eingeben.',
                explain: {
                  en: 'She does not need the shoebox ("brauchen wir nicht") or her bank card ("keine Bankkarte"). She must bring the receipt ("unbedingt an den Kassenbon", a).',
                  ne: 'पुरानो जुत्ताको बट्टा र बैंक कार्ड चाहिँदैन। तर साट्नको लागि बिल ("Kassenbon") अनिवार्य लिएर आउन भनिएको छ (a)।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Zusammenhängendes Gespräch (1×, Aufgaben 6–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zusammenhängendes Gespräch',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch. Sie hören den Text einmal. Was verkauft jede Person am Samstag auf dem Flohmarkt? Wählen Sie für die Aufgaben 6 bis 10 die passende Antwort a bis g (a: alte Bücher, b: eine Kaffeemaschine, c: Winterjacken, d: eine Gitarre, e: Teller und Tassen, f: ein Fahrrad, g: Kopfhörer und Kabel).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'alte Bücher' },
            { key: 'b', label: 'b', text: 'eine Kaffeemaschine' },
            { key: 'c', label: 'c', text: 'Winterjacken' },
            { key: 'd', label: 'd', text: 'eine Gitarre' },
            { key: 'e', label: 'e', text: 'Teller und Tassen' },
            { key: 'f', label: 'f', text: 'ein Fahrrad' },
            { key: 'g', label: 'g', text: 'Kopfhörer und Kabel' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Hi Lakshmi! Unser Tisch für den Flohmarkt am Samstag ist reserviert. Hast du schon aufgeschrieben, wer was verkauft?',
                marks: [['Tisch für den Flohmarkt am Samstag', 'clue']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, schau mal auf meine Liste! Ich selbst verkaufe meine alte Kaffeemaschine – sie funktioniert super, aber ich trinke ja lieber Tee. Und du, Janek? Bringst du dein altes Fahrrad mit?',
                marks: [
                  ['meine alte Kaffeemaschine', 'clue'],
                  ['dein altes Fahrrad mit?', 'trap'],
                ],
              },
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Nein, das Fahrrad habe ich schon letzte Woche im Internet verkauft. Ich bringe stattdessen eine große Kiste mit bunten Tellern und Tassen aus dem Schrank meiner Oma mit.',
                marks: [
                  ['Fahrrad habe ich schon letzte Woche im Internet verkauft', 'trap'],
                  ['mit bunten Tellern und Tassen', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, Geschirr läuft auf dem Flohmarkt immer gut! Und was ist mit Klara? Wollte sie nicht ihre alten Bücher verkaufen?',
                marks: [
                  ['was ist mit Klara?', 'clue'],
                  ['ihre alten Bücher verkaufen?', 'trap'],
                ],
              },
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Ihre Bücher hat sie schon verschenkt. Klara hat gestern ihren Kleiderschrank aufgeräumt und bringt zwei warme Winterjacken mit, die ihr nicht mehr passen.',
                marks: [
                  ['Bücher hat sie schon verschenkt', 'trap'],
                  ['bringt zwei warme Winterjacken mit', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Super, jetzt im Herbst suchen viele Leute Jacken! Kommt Farid eigentlich auch? Vielleicht mit seiner Gitarre?',
                marks: [
                  ['Kommt Farid eigentlich auch?', 'clue'],
                  ['mit seiner Gitarre?', 'trap'],
                ],
              },
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Auf keinen Fall, auf seiner Gitarre spielt Farid jeden Abend! Er hat aber zu viele Technik-Sachen zu Hause und verkauft seine alten Kopfhörer und verschiedene Kabel.',
                marks: [
                  ['auf seiner Gitarre spielt Farid jeden Abend', 'trap'],
                  ['verkauft seine alten Kopfhörer und verschiedene Kabel', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Aha, das passt perfekt! Und Svenja wollte doch erst Geschirr mitbringen, oder?',
                marks: [
                  ['Svenja', 'clue'],
                  ['Geschirr mitbringen', 'trap'],
                ],
              },
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Ja, aber weil ich schon genug Teller habe, bringt Svenja jetzt eine schwere Kiste voller alter Bücher auf Deutsch und Englisch mit.',
                marks: [
                  ['weil ich schon genug Teller habe', 'trap'],
                  ['bringt Svenja jetzt eine schwere Kiste voller alter Bücher', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Toll! Und hat Timo noch etwas für unseren Tisch? Ich dachte, er hat am Samstag keine Zeit.',
                marks: [['hat Timo noch etwas', 'clue']],
              },
              {
                speaker: 'Janek',
                gender: 'male',
                de: 'Er kommt nur morgens kurz vorbei und gibt uns seine zweite Gitarre zum Verkaufen, weil er gerade Geld für einen neuen Laptop spart.',
                marks: [
                  ['gibt uns seine zweite Gitarre zum Verkaufen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Was verkauft Janek am Samstag auf dem Flohmarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'alte Bücher' },
                  { key: 'b', label: 'b', text: 'eine Kaffeemaschine' },
                  { key: 'c', label: 'c', text: 'Winterjacken' },
                  { key: 'd', label: 'd', text: 'eine Gitarre' },
                  { key: 'e', label: 'e', text: 'Teller und Tassen' },
                  { key: 'f', label: 'f', text: 'ein Fahrrad' },
                  { key: 'g', label: 'g', text: 'Kopfhörer und Kabel' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Schon-verkauft-Falle',
                  en: 'Already-sold item trap',
                  ne: 'पहिल्यै बिकिसकेको सामानको जाल',
                },
                evidence: 'Ich bringe stattdessen eine große Kiste mit bunten Tellern und Tassen aus dem Schrank meiner Oma mit.',
                explain: {
                  en: 'Janek already sold his old bicycle online last week (ruling out f). Instead, he brings plates and mugs ("Tellern und Tassen", e).',
                  ne: 'यानेकले पुरानो साइकल गत हप्ता अनलाइनमै बेचिसके (f गलत)। त्यसको सट्टा उनले हजुरआमाको दराजबाट थाल र कप ("Tellern und Tassen") ल्याउँदै छन् (e)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Was verkauft Klara am Samstag auf dem Flohmarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'alte Bücher' },
                  { key: 'b', label: 'b', text: 'eine Kaffeemaschine' },
                  { key: 'c', label: 'c', text: 'Winterjacken' },
                  { key: 'd', label: 'd', text: 'eine Gitarre' },
                  { key: 'e', label: 'e', text: 'Teller und Tassen' },
                  { key: 'f', label: 'f', text: 'ein Fahrrad' },
                  { key: 'g', label: 'g', text: 'Kopfhörer und Kabel' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verschenkt-vs.-Verkaufen-Falle',
                  en: 'Already-given-away trap',
                  ne: 'पहिल्यै अरूलाई दिइसकेको सामानको जाल',
                },
                evidence: 'Klara hat gestern ihren Kleiderschrank aufgeräumt und bringt zwei warme Winterjacken mit, die ihr nicht mehr passen.',
                explain: {
                  en: 'Klara already gave away her old books (a). She brings two warm winter jackets ("Winterjacken", c) that no longer fit her.',
                  ne: 'क्लाराले पुराना किताब पहिल्यै बाँडिसकिन् (a गलत)। उनले नअटाउने दुईवटा न्याना जाडोका ज्याकेट ("Winterjacken") बेच्न ल्याउँदै छिन् (c)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Was verkauft Farid am Samstag auf dem Flohmarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'alte Bücher' },
                  { key: 'b', label: 'b', text: 'eine Kaffeemaschine' },
                  { key: 'c', label: 'c', text: 'Winterjacken' },
                  { key: 'd', label: 'd', text: 'eine Gitarre' },
                  { key: 'e', label: 'e', text: 'Teller und Tassen' },
                  { key: 'f', label: 'f', text: 'ein Fahrrad' },
                  { key: 'g', label: 'g', text: 'Kopfhörer und Kabel' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Falscher-Tipp-Falle („Auf keinen Fall“)',
                  en: 'Rejected-guess trap ("Auf keinen Fall")',
                  ne: 'गलत अनुमानको जाल ("Auf keinen Fall")',
                },
                evidence: 'Er hat aber zu viele Technik-Sachen zu Hause und verkauft seine alten Kopfhörer und verschiedene Kabel.',
                explain: {
                  en: 'Farid still plays his guitar every evening (ruling out d). Instead, he sells his old headphones and cables (g).',
                  ne: 'फरिद हरेक बेलुका आफ्नै गिटार बजाउँछन् (d गलत)। उनले घरमा बढी भएका पुराना हेडफोन र तार ("Kopfhörer und verschiedene Kabel") बेच्दै छन् (g)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Was verkauft Svenja am Samstag auf dem Flohmarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'alte Bücher' },
                  { key: 'b', label: 'b', text: 'eine Kaffeemaschine' },
                  { key: 'c', label: 'c', text: 'Winterjacken' },
                  { key: 'd', label: 'd', text: 'eine Gitarre' },
                  { key: 'e', label: 'e', text: 'Teller und Tassen' },
                  { key: 'f', label: 'f', text: 'ein Fahrrad' },
                  { key: 'g', label: 'g', text: 'Kopfhörer und Kabel' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Planwechsel-Falle (erst Geschirr, jetzt Bücher)',
                  en: 'Changed-item trap (dishes -> books)',
                  ne: 'सामान फेरिएको जाल (पहिले भाँडा, अहिले किताब)',
                },
                evidence: 'Ja, aber weil ich schon genug Teller habe, bringt Svenja jetzt eine schwere Kiste voller alter Bücher auf Deutsch und Englisch mit.',
                explain: {
                  en: 'Since Janek already has enough plates (e), Svenja switched to bringing a heavy box of old German and English books (a).',
                  ne: 'यानेकसँग प्रशस्त थाल भइसकेकाले (e) स्वेन्याले अहिले जर्मन र अंग्रेजीका पुराना किताबको बाकस ("alter Bücher") ल्याउँदै छिन् (a)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Was verkauft Timo am Samstag auf dem Flohmarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'alte Bücher' },
                  { key: 'b', label: 'b', text: 'eine Kaffeemaschine' },
                  { key: 'c', label: 'c', text: 'Winterjacken' },
                  { key: 'd', label: 'd', text: 'eine Gitarre' },
                  { key: 'e', label: 'e', text: 'Teller und Tassen' },
                  { key: 'f', label: 'f', text: 'ein Fahrrad' },
                  { key: 'g', label: 'g', text: 'Kopfhörer und Kabel' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Personen-Tausch-Falle (Farids vs. Timos Gitarre)',
                  en: 'Swapped-owner trap (Farid’s vs. Timo’s guitar)',
                  ne: 'सामानको मान्छे साटिने जाल (फरिद कि टिमोको गिटार)',
                },
                evidence: 'Er kommt nur morgens kurz vorbei und gibt uns seine zweite Gitarre zum Verkaufen, weil er gerade Geld für einen neuen Laptop spart.',
                explain: {
                  en: 'Earlier Farid kept his guitar, while in the last turn Timo drops off his second guitar for them to sell (d).',
                  ne: 'अगाडि फरिदले गिटार नबेच्ने कुरा आएको थियो, तर अन्तिममा टिमोले आफ्नो दोस्रो गिटार बेच्न दिन्छन् (d)।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Fünf Einzelgespräche (1×, Aufgaben 11–15)
      // ───────────────────────────────────────────────────────────────────────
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
                speaker: 'Bankmitarbeiterin',
                gender: 'female',
                de: 'Guten Tag! Wie kann ich Ihnen heute helfen?',
                marks: [],
              },
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Guten Tag! Ich möchte gern Geld nach Österreich überweisen, aber der Automat draußen funktioniert nicht.',
                marks: [['der Automat draußen funktioniert nicht', 'trap']],
              },
              {
                speaker: 'Bankmitarbeiterin',
                gender: 'female',
                de: 'Kein Problem, das können wir hier am Schalter machen. Aber eine Überweisung am Schalter kostet bei Ihrem Konto leider zwei Euro Gebühr. Haben Sie schon unser kostenloses Online-Banking auf dem Handy?',
                marks: [
                  ['kostet bei Ihrem Konto leider zwei Euro Gebühr', 'trap'],
                  ['kostenloses Online-Banking auf dem Handy', 'clue'],
                ],
              },
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Ja, die App habe ich, aber ich habe mein Passwort vergessen und wollte eigentlich erst nächste Woche ein neues holen.',
                marks: [['Passwort vergessen', 'clue']],
              },
              {
                speaker: 'Bankmitarbeiterin',
                gender: 'female',
                de: 'Ich kann Ihnen gleich hier kostenlos einen neuen Code drucken – das dauert nur zwei Minuten. Dann überweisen Sie später einfach gratis über die App.',
                marks: [['kostenlos einen neuen Code drucken', 'clue']],
              },
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Oh, super! Dann nehme ich gern den neuen Code für die App und bezahle keine Gebühr.',
                marks: [['nehme ich gern den neuen Code für die App', 'answer']],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was macht Oskar jetzt bei der Bank?',
                options: [
                  { key: 'a', label: 'a', text: 'Er bezahlt zwei Euro für eine Überweisung am Schalter.' },
                  { key: 'b', label: 'b', text: 'Er lässt sich einen neuen Code für die Banking-App geben.' },
                  { key: 'c', label: 'c', text: 'Er geht noch einmal zum Automaten vor der Tür.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gebühren-Vermeidungs-Falle',
                  en: 'Fee-avoidance switch trap',
                  ne: 'शुल्क जोगाउन विकल्प फेर्ने जाल',
                },
                evidence: 'Oh, super! Dann nehme ich gern den neuen Code für die App und bezahle keine Gebühr.',
                explain: {
                  en: 'The outside machine is broken (c) and a counter transfer costs 2 € (a). Oskar chooses the free new app code so he can transfer without paying a fee (b).',
                  ne: 'बाहिरको मेसिन बिग्रिएको छ (c) र काउन्टरबाट पैसा पठाउँदा २ युरो शुल्क लाग्छ (a)। त्यसैले ओस्कार नि:शुल्क एप कोड लिएर पछि एपबाटै पठाउने निर्णय गर्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Hallo! Möchten Sie den Pullover zurückgeben? Haben Sie den Kassenbon dabei?',
                marks: [['den Kassenbon dabei', 'clue']],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Ja, hier ist der Kassenbon von gestern. Der Pullover hat leider am Ärmel ein kleines Loch. Eigentlich hätte ich ihn gern in derselben Größe noch einmal.',
                marks: [['in derselben Größe noch einmal', 'trap']],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Moment, ich schaue kurz nach … Oh, tut mir leid, Größe M in Blau ist leider komplett ausverkauft. Möchten Sie vielleicht einen Gutschein für unseren Laden?',
                marks: [
                  ['komplett ausverkauft', 'clue'],
                  ['einen Gutschein für unseren Laden?', 'trap'],
                ],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Hm, ich kaufe hier eigentlich nicht so oft ein. Kann ich einfach mein Geld zurückbekommen?',
                marks: [['mein Geld zurückbekommen?', 'clue']],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Natürlich! Weil der Pullover kaputt ist und Sie den Kassenbon haben, zahle ich Ihnen die 35 Euro sofort bar aus.',
                marks: [['zahle ich Ihnen die 35 Euro sofort bar aus', 'answer']],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was bekommt Katrin für den kaputten Pullover?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen neuen Pullover in Größe M.' },
                  { key: 'b', label: 'b', text: 'Einen Gutschein für das Geschäft.' },
                  { key: 'c', label: 'c', text: 'Ihr Geld in bar zurück.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Drei-Optionen-Umtausch-Falle',
                  en: 'Exchange vs. voucher vs. cash refund trap',
                  ne: 'साट्ने, भौचर र नगद फिर्ताबीचको जाल',
                },
                evidence: 'Weil der Pullover kaputt ist und Sie den Kassenbon haben, zahle ich Ihnen die 35 Euro sofort bar aus.',
                explain: {
                  en: 'Size M in blue is sold out (a), and Katrin turns down the store voucher because she rarely shops there (b). The clerk pays her 35 € back in cash (c).',
                  ne: 'निलो M साइज सकिसकेको छ (a गलत) र उनले धेरैजसो यहाँ किनमेल नगर्ने भएकाले भौचर पनि लिन्नन् (b गलत)। पसलेले उनलाई ३५ युरो तुरुन्तै नगद फिर्ता दिन्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Anja, mein neues Paket mit den Laufschuhen soll morgen zwischen 10 und 13 Uhr kommen, aber ich bin bis 16 Uhr in der Arbeit.',
                marks: [['bis 16 Uhr in der Arbeit', 'trap']],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Soll ich zu Hause bleiben? Ach nein, morgen um 11 habe ich ja meinen Zahnarzttermin. Vielleicht nimmt Herr Vogt aus dem ersten Stock das Paket an?',
                marks: [['Herr Vogt aus dem ersten Stock', 'trap']],
              },
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Der ist diese Woche im Urlaub bei seiner Tochter in Hamburg. Schau mal in der Liefer-App: Ich kann das Paket kostenlos an die Packstation direkt neben der Haltestelle schicken lassen.',
                marks: [
                  ['im Urlaub bei seiner Tochter in Hamburg', 'clue'],
                  ['an die Packstation direkt neben der Haltestelle', 'clue'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Genial! Dann holst du es einfach nach der Arbeit ab, wann du willst.',
                marks: [],
              },
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Genau, ich ändere die Adresse jetzt sofort auf die Packstation.',
                marks: [['ändere die Adresse jetzt sofort auf die Packstation', 'answer']],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wohin lässt Nils sein Paket morgen liefern?',
                options: [
                  { key: 'a', label: 'a', text: 'An eine Packstation neben der Haltestelle.' },
                  { key: 'b', label: 'b', text: 'Zu seinem Nachbarn Herrn Vogt.' },
                  { key: 'c', label: 'c', text: 'Direkt zu seiner Arbeitsstelle.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Adresswechsel-Falle',
                  en: 'Delivery-redirect trap',
                  ne: 'डेलिभरी ठेगाना फेर्ने जाल',
                },
                evidence: 'Ich kann das Paket kostenlos an die Packstation direkt neben der Haltestelle schicken lassen.',
                explain: {
                  en: 'Mr. Vogt is away on vacation (b), and Nils does not send it to work (c). He redirects it in the app to the parcel locker ("Packstation") next to the stop (a).',
                  ne: 'छिमेकी फोग्ट बिदामा गएका छन् (b गलत) र अफिसमा पठाउने कुरा छैन (c गलत)। निल्सले एपबाट बस स्टपछेउको प्याकस्टेसन ("Packstation") मा ठेगाना फेर्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Bettina',
                gender: 'female',
                de: 'Farid, schau mal das gelbe Schild! Zwei große Packungen Kaffee für 11 Euro – sonst kostet eine Packung allein schon 7 Euro!',
                marks: [['Zwei große Packungen Kaffee', 'trap']],
              },
              {
                speaker: 'Farid',
                gender: 'male',
                de: 'Das ist wirklich günstig, aber wir haben zu Hause noch eine ganz volle Dose Kaffee. Lass uns lieber bei den Getränken schauen – der Orangensaft ist diese Woche auch reduziert.',
                marks: [
                  ['noch eine ganz volle Dose Kaffee', 'clue'],
                  ['Orangensaft ist diese Woche auch reduziert', 'trap'],
                ],
              },
              {
                speaker: 'Bettina',
                gender: 'female',
                de: 'Oh ja, aber schau mal aufs Kleingedruckte: Der Sonderpreis beim Saft gilt nur, wenn man eine ganze Kiste mit sechs Flaschen kauft. So viel können wir gar nicht tragen!',
                marks: [['So viel können wir gar nicht tragen!', 'clue']],
              },
              {
                speaker: 'Farid',
                gender: 'male',
                de: 'Stimmt, wir sind ja zu Fuß hier. Aber die Nudeln hier kosten heute nur 89 Cent pro Packung, und man darf auch einzelne Packungen kaufen. Nehmen wir vier Packungen Nudeln mit!',
                marks: [['Nehmen wir vier Packungen Nudeln mit!', 'answer']],
              },
              {
                speaker: 'Bettina',
                gender: 'female',
                de: 'Super Idee, die sind leicht und wir essen sowieso oft Pasta. Die packe ich ein!',
                marks: [['Die packe ich ein!', 'answer']],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was kaufen Bettina und Farid aus dem Angebot?',
                options: [
                  { key: 'a', label: 'a', text: 'Zwei Packungen Kaffee.' },
                  { key: 'b', label: 'b', text: 'Vier Packungen Nudeln.' },
                  { key: 'c', label: 'c', text: 'Eine Kiste Orangensaft.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Angebots-Ausschluss-Falle',
                  en: 'Rejected-deals elimination trap',
                  ne: 'सस्तो अफर काट्दै जाने जाल',
                },
                evidence: 'Nehmen wir vier Packungen Nudeln mit!',
                explain: {
                  en: 'They still have a full tin of coffee at home (a), and a crate of six juice bottles is too heavy to carry on foot (c). They take four packs of pasta (b).',
                  ne: 'घरमा कफीको पूरै बट्टा छ (a गलत), अनि ६ बोतल जुसको क्यारेट हिँडेर बोक्न गह्रुँगो हुन्छ (c गलत)। उनीहरू चार प्याकेट पास्ता ("vier Packungen Nudeln") लिन्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Entschuldigung, wie viel kostet diese grüne Schreibtischlampe? Funktioniert sie noch gut?',
                marks: [],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Ja klar, die Glühbirne ist fast neu! Ich habe eigentlich 18 Euro auf das Schild geschrieben.',
                marks: [['18 Euro auf das Schild geschrieben', 'trap']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hm, 18 Euro ist mir für den Flohmarkt ein bisschen zu viel. Würden Sie die Lampe auch für 10 Euro verkaufen?',
                marks: [['für 10 Euro verkaufen?', 'trap']],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Zehn Euro ist leider zu wenig, die Lampe ist aus echtem Metall und sehr stabil. Sagen wir 14 Euro – dann gehören Lampe und Ersatzbirne Ihnen!',
                marks: [
                  ['Zehn Euro ist leider zu wenig', 'clue'],
                  ['Sagen wir 14 Euro', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Abgemacht! 14 Euro finde ich fair. Hier bitte, ich habe es genau passend.',
                marks: [['Abgemacht! 14 Euro finde ich fair.', 'answer']],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie viel bezahlt Lakshmi für die Schreibtischlampe?',
                options: [
                  { key: 'a', label: 'a', text: '18 Euro.' },
                  { key: 'b', label: 'b', text: '10 Euro.' },
                  { key: 'c', label: 'c', text: '14 Euro.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Handeln- & Mittelpreis-Falle',
                  en: 'Bargaining & final-price trap',
                  ne: 'मोलमोलाइ र अन्तिम मूल्यको जाल',
                },
                evidence: 'Abgemacht! 14 Euro finde ich fair.',
                explain: {
                  en: '18 € was the original tag price (a) and 10 € was Lakshmi’s first offer, which the seller rejected (b). Both agree on 14 € ("Abgemacht! 14 Euro", c).',
                  ne: '१८ युरो सुरुको ट्याग मूल्य थियो (a) र १० युरो लक्ष्मीको प्रस्ताव पसलेले मानेनन् (b)। अन्त्यमा दुवै जना १४ युरोमा पक्का हुन्छन् ("Abgemacht! 14 Euro", c)।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiointerview (2×, Aufgaben 16–20)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Radiointerview. Sie hören den Text zweimal. Entscheiden Sie bei den Aufgaben 16 bis 20: Richtig oder Falsch?',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Stefan Baumann gibt im Radio Tipps zum Sparen beim Einkaufen.',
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
                de: 'Willkommen bei Radio Augsburg! Unser Gast heute ist Stefan Baumann, bekannt durch seinen Podcast „Clever einkaufen“. Herr Baumann, Sie kennen sich super mit Geld aus – arbeiten Sie hauptberuflich als Berater in einer Bank?',
                marks: [['als Berater in einer Bank?', 'trap']],
              },
              {
                speaker: 'Stefan Baumann',
                gender: 'male',
                de: 'Hallo zusammen! Nein, meine Schwester arbeitet bei einer Sparkasse und erzählt mir manchmal interessante Dinge. Ich selbst bin Lehrer an einer Berufsschule und mache meine Spartipps nur in der Freizeit.',
                marks: [
                  ['Nein, meine Schwester arbeitet bei einer Sparkasse', 'clue'],
                  ['Ich selbst bin Lehrer an einer Berufsschule', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Viele Hörerinnen und Hörer klagen, dass der Wocheneinkauf im Supermarkt immer teurer wird. Was ist Ihr wichtigster Tipp gegen zu hohe Kassenbons?',
                marks: [['Wocheneinkauf im Supermarkt', 'clue']],
              },
              {
                speaker: 'Stefan Baumann',
                gender: 'male',
                de: 'Gehen Sie niemals hungrig und ohne Plan einkaufen! Wer sich zu Hause eine genaue Einkaufsliste schreibt und nur diese Dinge kauft, spart jede Woche oft zwanzig Prozent. Auch Sonderangebote lohnen sich nur, wenn man das Produkt wirklich braucht.',
                marks: [
                  ['Wer sich zu Hause eine genaue Einkaufsliste schreibt und nur diese Dinge kauft, spart jede Woche oft zwanzig Prozent.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Immer mehr Menschen bestellen Kleidung und Schuhe im Internet. Stimmt es, dass man für das Zurückschicken heute immer eine Gebühr bezahlen muss?',
                marks: [['immer eine Gebühr bezahlen muss?', 'trap']],
              },
              {
                speaker: 'Stefan Baumann',
                gender: 'male',
                de: 'Nein, so pauschal stimmt das nicht. Viele große Geschäfte bieten die Rücksendung noch kostenlos an, aber bei manchen kleinen Online-Shops muss man inzwischen vier oder fünf Euro selbst bezahlen. Deshalb sollte man vor dem Kaufen kurz die Rückgaberegeln lesen.',
                marks: [
                  ['Viele große Geschäfte bieten die Rücksendung noch kostenlos an', 'answer'],
                  ['bei manchen kleinen Online-Shops', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Sie sind ja auch ein großer Fan von Flohmärkten. Wann findet man dort eigentlich die besten Preise – ganz früh am Morgen?',
                marks: [['ganz früh am Morgen?', 'trap']],
              },
              {
                speaker: 'Stefan Baumann',
                gender: 'male',
                de: 'Morgens ist die Auswahl am größten, aber die Preise sind noch fest. In der letzten Stunde wollen die meisten Verkäufer ihre Kisten nicht wieder nach Hause tragen und gehen mit dem Preis gern noch etwas herunter.',
                marks: [
                  ['Morgens ist die Auswahl am größten, aber die Preise sind noch fest', 'trap'],
                  ['In der letzten Stunde wollen die meisten Verkäufer ihre Kisten nicht wieder nach Hause tragen und gehen mit dem Preis gern noch etwas herunter.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Schluss noch eine Frage: Sie empfehlen ein Haushaltsbuch für den Überblick über alle Ausgaben. Braucht man dafür eine teure App auf dem Smartphone?',
                marks: [['eine teure App auf dem Smartphone?', 'trap']],
              },
              {
                speaker: 'Stefan Baumann',
                gender: 'male',
                de: 'Nein, dafür muss niemand Geld ausgeben! Ein einfaches kleines Notizbuch aus Papier oder eine kostenlose Tabelle auf dem Handy reicht völlig aus. Wichtig ist nur, dass man seine Kassenbons einmal pro Woche kurz einträgt.',
                marks: [
                  ['Nein, dafür muss niemand Geld ausgeben!', 'answer'],
                  ['Ein einfaches kleines Notizbuch aus Papier oder eine kostenlose Tabelle auf dem Handy reicht völlig aus.', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Stefan Baumann arbeitet als Berater in einer Bank.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslungs-Falle (Schwester vs. Stefan)',
                  en: 'Person-swap trap (sister vs. Stefan)',
                  ne: 'मान्छे साटिने जाल (बहिनी कि स्टेफान)',
                },
                evidence: 'Nein, meine Schwester arbeitet bei einer Sparkasse und erzählt mir manchmal interessante Dinge. Ich selbst bin Lehrer an einer Berufsschule',
                explain: {
                  en: 'His sister works at a bank ("Sparkasse"). Stefan himself works as a teacher at a vocational school ("Berufsschule"), so Falsch.',
                  ne: 'बैंकमा काम गर्ने त उनकी बहिनी हुन्। स्टेफान आफैँ व्यावसायिक स्कुल ("Berufsschule") मा शिक्षक हुन्, त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Herr Baumann empfiehlt, vor dem Einkaufen im Supermarkt eine Liste zu schreiben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte-Empfehlung-Prüfung',
                  en: 'Direct advice confirmation',
                  ne: 'सीधा सल्लाह मिलान',
                },
                evidence: 'Wer sich zu Hause eine genaue Einkaufsliste schreibt und nur diese Dinge kauft, spart jede Woche oft zwanzig Prozent.',
                explain: {
                  en: 'He advises writing a clear shopping list at home ("eine genaue Einkaufsliste schreibt") to save around 20% each week, so Richtig.',
                  ne: 'उनले घरमै स्पष्ट सामानको सूची ("Einkaufsliste") बनाएर किनमेल गर्न सल्लाह दिन्छन् ताकि हप्तामा २० प्रतिशतसम्म बचत होस्, त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Beim Online-Shopping bezahlt man für das Zurückschicken immer eine Gebühr.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Extremwort-Falle („immer“ vs. „bei manchen“)',
                  en: 'Extreme-word trap ("immer" vs. "bei manchen")',
                  ne: 'कडा शब्द जाल ("सधैँ" बनाम "कुनै-कुनैमा मात्र")',
                },
                evidence: 'Viele große Geschäfte bieten die Rücksendung noch kostenlos an, aber bei manchen kleinen Online-Shops muss man inzwischen vier oder fünf Euro selbst bezahlen.',
                explain: {
                  en: 'Many big online stores still offer free returns ("kostenlos"); only some small shops charge a return fee — so "immer" makes the statement Falsch.',
                  ne: 'धेरै ठूला अनलाइन पसलमा फिर्ता पठाउन अझै नि:शुल्क छ; केही साना पसलमा मात्र शुल्क लाग्छ। त्यसैले "immer" (सधैँ) भन्नु Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Am Ende eines Flohmarkts sind die Verkäufer oft bereit, die Preise zu senken.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Bestätigung (Preise senken = mit dem Preis heruntergehen)',
                  en: 'Paraphrase match ("heruntergehen" = lower prices)',
                  ne: 'समानार्थी मिलान (दाम घटाउनु)',
                },
                evidence: 'In der letzten Stunde wollen die meisten Verkäufer ihre Kisten nicht wieder nach Hause tragen und gehen mit dem Preis gern noch etwas herunter.',
                explain: {
                  en: 'In the final hour ("Am Ende"), sellers prefer not to haul boxes home and gladly lower their prices ("gehen mit dem Preis ... herunter"), so Richtig.',
                  ne: 'अन्तिम घण्टामा धेरैजसो व्यापारी बाकस फेरि घर बोक्न चाहँदैनन् र दाम घटाउन ("mit dem Preis ... herunter") तयार हुन्छन्, त्यसैले Richtig हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Für das Haushaltsbuch von Herrn Baumann braucht man eine teure App.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle („teure App“ vs. „niemand Geld ausgeben“)',
                  en: 'Direct-opposite trap (expensive app vs. free tools)',
                  ne: 'उल्टो कुराको जाल (महँगो एप बनाम नि:शुल्क उपाय)',
                },
                evidence: 'Nein, dafür muss niemand Geld ausgeben! Ein einfaches kleines Notizbuch aus Papier oder eine kostenlose Tabelle auf dem Handy reicht völlig aus.',
                explain: {
                  en: 'He explicitly says nobody needs to spend money — a simple paper notebook or free phone spreadsheet is enough, so Falsch.',
                  ne: 'उनले यसका लागि पैसा खर्च गर्नुपर्दैन, कागजको सामान्य नोटबुक वा फोनको नि:शुल्क तालिका नै पुग्छ भन्छन्, त्यसैले Falsch हुन्छ।',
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
      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Medientext / Blog (Aufgaben 1–5)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Medientext / Blog',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie den Blog-Text und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worüber schreibt Lakshmi in diesem Blog?',
          options: [
            { key: 'a', label: 'a', text: 'Über einen Urlaub in den Bergen.' },
            { key: 'b', label: 'b', text: 'Über ihre Tipps zum Sparen beim Einkaufen.' },
            { key: 'c', label: 'c', text: 'Über ihren neuen Job in einer Bank.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Clever einkaufen mit wenig Geld: Meine fünf Tipps aus Augsburg',
            subhead: 'Alltagsblog „Geld & Leben“ · Beitrag von Lakshmi Shrestha · 9. Mai',
            paragraphs: [
              {
                de: 'Als ich vor einem Jahr nach Augsburg gezogen bin, war mein Geld am Monatsende oft schon weg. Ich bin zwar selten ins Restaurant gegangen und habe fast nichts im Internet bestellt, aber ich habe einen typischen Fehler gemacht: Am Anfang habe ich fast jeden Abend schnell im kleinen Supermarkt direkt an meiner Bushaltestelle eingekauft und kaum auf die Preise geschaut. Dadurch habe ich jede Woche viel zu viel bezahlt.',
                marks: [
                  ['selten ins Restaurant gegangen', 'trap'],
                  ['fast nichts im Internet bestellt', 'trap'],
                  ['fast jeden Abend schnell im kleinen Supermarkt direkt an meiner Bushaltestelle eingekauft und kaum auf die Preise geschaut', 'answer'],
                ],
              },
              {
                de: 'Heute plane ich meine Einkäufe viel ruhiger. Am Sonntagabend schaue ich mir in Ruhe die neuen Angebotsprospekte an und plane meine Gerichte für die ganze Woche. Dann schreibe ich eine genaue Liste und gehe am Montag einmal groß einkaufen. Nur weil ein Produkt ein rotes Preisschild hat, lege ich es nicht mehr einfach in den Wagen – echte Schnäppchen sind nur Dinge, die ich wirklich esse.',
                marks: [
                  ['Am Sonntagabend schaue ich mir in Ruhe die neuen Angebotsprospekte an und plane meine Gerichte für die ganze Woche.', 'answer'],
                  ['rotes Preisschild', 'trap'],
                ],
              },
              {
                de: 'Ein zweiter wichtiger Punkt sind Kassenbons. Früher habe ich den kleinen Papierstreifen an der Kasse immer sofort weggeworfen. Doch einmal ging mein neuer Toaster schon nach zehn Tagen kaputt. Ohne Kassenbon konnte ich das Gerät im Geschäft leider nicht umtauschen. Seitdem fotografiere ich jeden Kassenbon für Kleidung oder Technik sofort mit dem Handy und sammle die Zettel in einem kleinen Umschlag in meinem Schreibtisch.',
                marks: [
                  ['Ohne Kassenbon konnte ich das Gerät im Geschäft leider nicht umtauschen.', 'answer'],
                  ['fotografiere ich jeden Kassenbon', 'clue'],
                ],
              },
              {
                de: 'Für meine Küche oder mein Zimmer kaufe ich fast keine neuen Sachen mehr online, weil oft noch teure Versandkosten dazukommen. Stattdessen besuche ich einmal im Monat den Flohmarkt am Alten Gaswerk. Letzten Samstag habe ich dort eine fast neue Pfanne und zwei bunte Tassen für nur neun Euro gefunden! Auf dem Flohmarkt nehme ich immer kleines Bargeld mit, also Münzen und Fünf-Euro-Scheine, weil fast kein Stand Bankkarten annimmt.',
                marks: [
                  ['fast keine neuen Sachen mehr online', 'trap'],
                  ['nehme ich immer kleines Bargeld mit, also Münzen und Fünf-Euro-Scheine', 'answer'],
                  ['weil fast kein Stand Bankkarten annimmt', 'clue'],
                ],
              },
              {
                de: 'Am letzten Abend jedes Monats schaue ich zehn Minuten lang auf mein Online-Banking und prüfe alle Beträge. So habe ich gemerkt, dass ich noch für zwei Apps bezahlt habe, die ich gar nicht mehr nutze, und habe sie sofort gekündigt. Durch diese kleinen Änderungen spare ich jeden Monat etwa dreißig Euro – das Geld lege ich für mein Flugticket nach Kathmandu zurück, um im Winter meine Familie zu besuchen.',
                marks: [
                  ['für zwei Apps bezahlt habe, die ich gar nicht mehr nutze', 'trap'],
                  ['spare ich jeden Monat etwa dreißig Euro – das Geld lege ich für mein Flugticket nach Kathmandu zurück', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum hat Lakshmi am Anfang in Augsburg zu viel Geld ausgegeben?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hat jeden Tag im Restaurant gegessen.' },
              { key: 'b', label: 'b', text: 'Sie hat oft schnell eingekauft, ohne auf die Preise zu achten.' },
              { key: 'c', label: 'c', text: 'Sie hat sehr viele Sachen im Internet bestellt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kontrast- & Verneinungs-Falle („zwar selten … aber“)',
              en: 'Contrast trap ("selten / fast nichts ... aber")',
              ne: 'विपरीत वाक्यांशको जाल ("zwar selten … aber")',
            },
            evidence: 'Am Anfang habe ich fast jeden Abend schnell im kleinen Supermarkt direkt an meiner Bushaltestelle eingekauft und kaum auf die Preise geschaut.',
            explain: {
              en: 'She rarely went to restaurants (a) and barely ordered online (c). She overspent because she shopped quickly almost every evening without checking prices (b).',
              ne: 'उनी रेस्टुरेन्ट कमै जान्थिन् (a गलत) र अनलाइन अर्डर पनि लगभग गर्दिनथिन् (c गलत)। साँझ हतारमा मूल्य नहेरी सानो सुपरमार्केटमा किनमेल गर्दा धेरै खर्च भयो (b सही)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Was macht Lakshmi jetzt am Sonntagabend?',
            options: [
              { key: 'a', label: 'a', text: 'Sie liest die Wochenangebote und plant das Essen für die Woche.' },
              { key: 'b', label: 'b', text: 'Sie geht noch schnell in den Supermarkt an der Haltestelle.' },
              { key: 'c', label: 'c', text: 'Sie kauft alle Produkte mit einem roten Preisschild.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zeitpunkt- & Regel-Falle',
              en: 'Sunday-evening routine check',
              ne: 'आइतबार बेलुकाको बानी जाँच',
            },
            evidence: 'Am Sonntagabend schaue ich mir in Ruhe die neuen Angebotsprospekte an und plane meine Gerichte für die ganze Woche.',
            explain: {
              en: 'On Sunday evening she calmly checks the weekly offer leaflets ("Angebotsprospekte") and plans her meals for the week (a); she shops on Monday, not Sunday.',
              ne: 'आइतबार बेलुका उनले आरामले साप्ताहिक अफर पर्चा ("Angebotsprospekte") हेरेर हप्ताभरिको खानाको योजना बनाउँछिन् (a)। किनमेल चाहिँ सोमबार गर्छिन्।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Warum hebt Lakshmi heute wichtige Kassenbons auf?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie die Zettel für ihre Bank braucht.' },
              { key: 'b', label: 'b', text: 'Weil sie im Supermarkt Punkte sammeln möchte.' },
              { key: 'c', label: 'c', text: 'Weil sie kaputte Sachen ohne Kassenbon nicht umtauschen konnte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Erfahrungs-Grund-Prüfung',
              en: 'Past-experience cause match',
              ne: 'पहिलेको अनुभवको कारण मिलान',
            },
            evidence: 'Ohne Kassenbon konnte ich das Gerät im Geschäft leider nicht umtauschen.',
            explain: {
              en: 'After her new toaster broke within ten days and she could not exchange it without a receipt ("Ohne Kassenbon ... nicht umtauschen"), she started saving receipts (c).',
              ne: 'नयाँ टोस्टर १० दिनमै बिग्रिँदा बिल नहुनाले पसलमा साट्न नमिलेको अनुभवपछि ("Ohne Kassenbon ... nicht umtauschen") उनले बिल जोगाएर राख्न थालिन् (c)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Worauf achtet Lakshmi, wenn sie auf den Flohmarkt geht?',
            options: [
              { key: 'a', label: 'a', text: 'Sie bezahlt dort immer mit ihrer Bankkarte.' },
              { key: 'b', label: 'b', text: 'Sie nimmt kleine Geldscheine und Münzen mit.' },
              { key: 'c', label: 'c', text: 'Sie lässt sich die Sachen nach Hause schicken.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zahlungsart-Falle (Bargeld vs. Bankkarte)',
              en: 'Small cash vs. card-rejected trap',
              ne: 'नगद बनाम बैंक कार्ड नचल्ने जाल',
            },
            evidence: 'Auf dem Flohmarkt nehme ich immer kleines Bargeld mit, also Münzen und Fünf-Euro-Scheine, weil fast kein Stand Bankkarten annimmt.',
            explain: {
              en: 'Almost no flea market stall accepts bank cards (ruling out a), so she always brings small cash — coins and 5-euro bills ("Münzen und Fünf-Euro-Scheine", b).',
              ne: 'फ्लोमार्केटका लगभग कुनै स्टलमा बैंक कार्ड चल्दैन (a गलत), त्यसैले उनी सधैँ सिक्का र ५ युरोका नोट ("kleines Bargeld") बोकेर जान्छिन् (b)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Wofür spart Lakshmi jeden Monat ungefähr dreißig Euro?',
            options: [
              { key: 'a', label: 'a', text: 'Für ein Flugticket zu ihrer Familie nach Kathmandu.' },
              { key: 'b', label: 'b', text: 'Für zwei neue Bezahl-Apps auf ihrem Handy.' },
              { key: 'c', label: 'c', text: 'Für eine neue Pfanne aus dem Internet.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sparziel-Prüfung (gekündigte Apps vs. Flugticket)',
              en: 'Savings-goal check (cancelled apps vs. flight)',
              ne: 'बचतको लक्ष्य जाँच (बन्द गरेका एप बनाम टिकट)',
            },
            evidence: 'Durch diese kleinen Änderungen spare ich jeden Monat etwa dreißig Euro – das Geld lege ich für mein Flugticket nach Kathmandu zurück, um im Winter meine Familie zu besuchen.',
            explain: {
              en: 'She cancelled the two paid apps (ruling out b) and puts the 30 € she saves each month toward a flight ticket to visit her family in Kathmandu (a).',
              ne: 'पैसा लाग्ने दुईवटा एप त उनले बन्द गरिन् (b गलत)। बचत भएको करिब ३० युरो उनले काठमाडौंमा परिवार भेट्न जाने हवाई टिकटको लागि जम्मा गर्छिन् (a)।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Informationstafel (Aufgaben 6–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Informationstafel',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die Informationstafel des Kaufhauses Wertach und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo finden Sie Lebensmittel und die wöchentlichen Sonderangebote?',
          options: [
            { key: 'a', label: 'a', text: 'Im Untergeschoss.' },
            { key: 'b', label: 'b', text: 'Im 2. Stock.' },
            { key: 'c', label: 'c', text: 'Im 3. Stock.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Kaufhaus Wertach am Königsplatz – Wegweiser & Service-Infos',
            subhead: 'Öffnungszeiten: Mo–Fr 09:30–20:00 Uhr · Sa 09:00–19:00 Uhr · So geschlossen',
            paragraphs: [
              {
                de: 'Untergeschoss (UG) – Supermarkt & Bankservice: Lebensmittel, Getränke und wöchentliche Sonderangebote (neue Angebote gelten immer von Montag bis Samstag). Direkt neben dem Ausgang finden Sie einen Geldautomaten der Sparkasse (Abheben für Kunden kostenlos; andere Banken: 3,50 Euro Gebühr). Pfandflaschen-Automat rechts neben der Kasse 1.',
                marks: [
                  ['Lebensmittel, Getränke und wöchentliche Sonderangebote', 'clue'],
                  ['andere Banken: 3,50 Euro Gebühr', 'trap'],
                ],
              },
              {
                de: 'Erdgeschoss (EG) – Kundenservice, Umtausch & Paket-Abholung: Umtausch und Rückgabe innerhalb von 30 Tagen nur mit Original-Kassenbon! Bei reduzierter Ware aus dem Schlussverkauf gibt es kein Bargeld zurück, sondern einen Gutschein. Neu am Service-Schalter links: Abholung von Online-Bestellungen ohne Wartezeit (bitte Bestellnummer und Personalausweis zeigen).',
                marks: [
                  ['nur mit Original-Kassenbon!', 'trap'],
                  ['Bei reduzierter Ware aus dem Schlussverkauf gibt es kein Bargeld zurück, sondern einen Gutschein.', 'answer'],
                  ['Abholung von Online-Bestellungen ohne Wartezeit (bitte Bestellnummer und Personalausweis zeigen).', 'answer'],
                ],
              },
              {
                de: '1. Stock – Kleidung & Schuhe: Damen-, Herren- und Kindermode, Winterjacken und Sportschuhe. Änderungsschneiderei direkt neben den Umkleidekabinen (Hosen kürzen ab 8 Euro, fertig in zwei Tagen; Bezahlung erst bei Abholung).',
                marks: [
                  ['fertig in zwei Tagen', 'trap'],
                  ['Bezahlung erst bei Abholung', 'answer'],
                ],
              },
              {
                de: '2. Stock – Küche, Haushalt & Elektronik: Töpfe, Geschirr, Kaffeemaschinen, Kopfhörer und Kabel. Kostenlose Batterien-Rückgabe an der Technik-Kasse. Jeden Mittwoch von 14:00 bis 17:00 Uhr: Kleiner Reparatur-Treff für kaputte Kleingeräte (Toaster, Lampen, Radios – nur Materialkosten, keine Arbeitsgebühr).',
                marks: [
                  ['Jeden Mittwoch von 14:00 bis 17:00 Uhr: Kleiner Reparatur-Treff für kaputte Kleingeräte', 'answer'],
                  ['nur Materialkosten, keine Arbeitsgebühr', 'clue'],
                ],
              },
              {
                de: '3. Stock – Bücher, Büro & Secondhand-Ecke: Romane, Wörterbücher, Kalender und Schulhefte. In unserer neuen Secondhand-Ecke können Sie gut erhaltene Bücher abgeben – für drei abgegebene Bücher erhalten Sie einen 5-Euro-Gutschein für den 3. Stock.',
                marks: [
                  ['für drei abgegebene Bücher erhalten Sie einen 5-Euro-Gutschein', 'trap'],
                ],
              },
              {
                de: 'Bezahlung, Kundenkarte & Lieferung: Im ganzen Haus können Sie bar, mit EC-Karte oder mit dem Smartphone bezahlen; ab 10 Euro Einkaufswert erhalten Sie an der Information 1 Stunde kostenloses Parken in der Tiefgarage. Haushaltsgeräte liefern wir innerhalb der Stadt für 19 Euro bis in Ihre Wohnung (ab 250 Euro Einkaufswert ist die Lieferung kostenlos).',
                marks: [
                  ['Haushaltsgeräte liefern wir innerhalb der Stadt für 19 Euro bis in Ihre Wohnung', 'answer'],
                  ['ab 250 Euro Einkaufswert ist die Lieferung kostenlos', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie haben eine reduzierte Jacke gekauft und möchten sie nach einer Woche zurückgeben. Was bekommen Sie im Erdgeschoss?',
            options: [
              { key: 'a', label: 'a', text: 'Das Geld sofort in bar.' },
              { key: 'b', label: 'b', text: 'Eine neue Jacke und einen 5-Euro-Gutschein.' },
              { key: 'c', label: 'c', text: 'Einen Gutschein für das Kaufhaus.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sonderregel-Falle (kein Bargeld, sondern Gutschein)',
              en: 'Sale-return rule trap (voucher instead of cash)',
              ne: 'छुटको सामान फिर्ता नियम (नगद होइन भौचर)',
            },
            evidence: 'Bei reduzierter Ware aus dem Schlussverkauf gibt es kein Bargeld zurück, sondern einen Gutschein.',
            explain: {
              en: 'For discounted sale items ("reduzierter Ware"), the store does not pay back cash ("kein Bargeld zurück") — it gives a store voucher ("einen Gutschein", c).',
              ne: 'छुटमा किनेको सामान ("reduzierter Ware") फिर्ता गर्दा नगद पाइँदैन ("kein Bargeld zurück"), बरु पसलको भौचर ("Gutschein") मात्र दिइन्छ (c)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten am Service-Schalter im Erdgeschoss eine Online-Bestellung abholen. Was müssen Sie zeigen?',
            options: [
              { key: 'a', label: 'a', text: 'Ihre Bestellnummer und Ihren Ausweis.' },
              { key: 'b', label: 'b', text: 'Einen Original-Kassenbon.' },
              { key: 'c', label: 'c', text: 'Drei gut erhaltene Bücher.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Klammer-Bedingung-Falle (Umtausch vs. Online-Abholung)',
              en: 'Bracketed requirement check (returns vs. online pickup)',
              ne: 'कोष्ठकभित्रको सर्त जाल (साट्ने बनाम अनलाइन लिने)',
            },
            evidence: 'Abholung von Online-Bestellungen ohne Wartezeit (bitte Bestellnummer und Personalausweis zeigen).',
            explain: {
              en: 'An original receipt (b) is for in-store returns, and three books (c) are for the 3rd-floor secondhand voucher. Picking up an online order requires the order number and ID card (a).',
              ne: 'ओरिजिनल बिल (b) सामान साट्नको लागि हो र ३ किताब (c) तेस्रो तलाको अफर हो। अनलाइन अर्डर लिन अर्डर नम्बर र परिचयपत्र ("Bestellnummer und Personalausweis") देखाउनुपर्छ (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Ihre Schreibtischlampe ist kaputt. Wann können Sie sie im 2. Stock günstig reparieren lassen?',
            options: [
              { key: 'a', label: 'a', text: 'Montags bis freitags von 9:30 bis 20:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Mittwochs zwischen 14:00 und 17:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Jeden Samstag ab 9:00 Uhr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Sonderzeit-Falle (Hausöffnung vs. Reparatur-Treff)',
              en: 'Store hours vs. repair-café hours trap',
              ne: 'पसल खुल्ने समय र मर्मत समय फरक जाल',
            },
            evidence: 'Jeden Mittwoch von 14:00 bis 17:00 Uhr: Kleiner Reparatur-Treff für kaputte Kleingeräte (Toaster, Lampen, Radios – nur Materialkosten, keine Arbeitsgebühr).',
            explain: {
              en: 'Regular store hours (a, c) are not the repair hours. The small-appliance repair desk (including lamps) runs every Wednesday from 14:00 to 17:00 (b).',
              ne: 'पसल खुल्ने सामान्य समय (a, c) मा सधैँ मर्मत हुँदैन। साना उपकरण (ल्याम्पसमेत) मर्मत गर्ने कार्यक्रम हरेक बुधबार दिउँसो १४:०० देखि १७:०० बजेसम्म मात्र चल्छ (b)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie lassen sich im 1. Stock eine Hose kürzen. Wann bezahlen Sie dafür?',
            options: [
              { key: 'a', label: 'a', text: 'Sofort beim Abgeben an der Umkleidekabine.' },
              { key: 'b', label: 'b', text: 'An der Technik-Kasse im 2. Stock.' },
              { key: 'c', label: 'c', text: 'Erst wenn Sie die fertige Hose abholen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zahlungszeitpunkt-Falle („erst bei Abholung“)',
              en: 'Payment-timing check ("erst bei Abholung")',
              ne: 'पैसा तिर्ने समयको जाल ("erst bei Abholung")',
            },
            evidence: 'Hosen kürzen ab 8 Euro, fertig in zwei Tagen; Bezahlung erst bei Abholung',
            explain: {
              en: 'Under 1st floor tailoring, payment is not due upfront — you pay only when picking up the finished trousers ("Bezahlung erst bei Abholung", c).',
              ne: 'पहिलो तलाको सिलाइ सेवामा पहिल्यै पैसा तिर्नुपर्दैन — सिलाएर तयार भएको पाइन्ट लिन आउँदा मात्र तिर्नुपर्छ ("Bezahlung erst bei Abholung", c)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie kaufen eine Kaffeemaschine für 120 Euro und möchten sie innerhalb der Stadt liefern lassen. Wie viel kostet die Lieferung?',
            options: [
              { key: 'a', label: 'a', text: 'Nichts, sie ist kostenlos.' },
              { key: 'b', label: 'b', text: '19 Euro.' },
              { key: 'c', label: 'c', text: '3,50 Euro.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Mindestbetrag-Falle (120 € vs. ab 250 € kostenlos)',
              en: 'Free-delivery threshold trap (120 € vs. 250 €)',
              ne: 'नि:शुल्क डेलिभरी सीमाको जाल (१२० बनाम २५० युरो)',
            },
            evidence: 'Haushaltsgeräte liefern wir innerhalb der Stadt für 19 Euro bis in Ihre Wohnung (ab 250 Euro Einkaufswert ist die Lieferung kostenlos).',
            explain: {
              en: 'Free delivery only starts at 250 € (ruling out a), and 3.50 € is the ATM fee for other banks (c). For a 120 € purchase, city delivery costs 19 € (b).',
              ne: 'नि:शुल्क डेलिभरी २५० युरोभन्दा माथिको किनमेलमा मात्र हुन्छ (a गलत) र ३,५० युरो अर्को बैंकको एटिएम शुल्क हो (c गलत)। १२० युरोको सामान डेलिभरी गर्न १९ युरो लाग्छ (b)।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · E-Mail (Aufgaben 11–15)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'E-Mail',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie die E-Mail und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer schreibt diese E-Mail an Frau Shrestha?',
          options: [
            { key: 'a', label: 'a', text: 'Eine Mitarbeiterin einer Bank.' },
            { key: 'b', label: 'b', text: 'Eine Mitarbeiterin eines Paketshops.' },
            { key: 'c', label: 'c', text: 'Eine Verkäuferin im Kaufhaus.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihr neues Girokonto – Karte, Gebühren & Termin am Schalter',
            subhead: 'Von: k.hofbauer@volksbank-schwaben.de · An: lakshmi.shrestha@postbox.de · Datum: 12. Oktober',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihren Besuch bei uns in der Filiale am letzten Donnerstag! Ihr neues Girokonto ist jetzt aktiv und Sie können es sofort nutzen. Wie besprochen ist das Konto für Studierende und Auszubildende bis 27 Jahre komplett kostenlos. Normalerweise zahlen Erwachsene dafür 4,90 Euro im Monat. Bitte schicken Sie uns nur noch bis zum 31. Oktober eine Kopie Ihrer aktuellen Studienbescheinigung per E-Mail, sonst müssen wir ab November die normale Gebühr berechnen.',
                marks: [
                  ['4,90 Euro im Monat', 'trap'],
                  ['bis zum 31. Oktober eine Kopie Ihrer aktuellen Studienbescheinigung per E-Mail', 'answer'],
                ],
              },
              {
                de: 'Ihre neue Bankkarte schicken wir Ihnen heute per Post nach Hause – sie sollte in zwei bis drei Werktagen in Ihrem Briefkasten liegen. Aus Sicherheitsgründen verschicken wir die vierstellige Geheimzahl (PIN) niemals zusammen mit der Karte. Der Brief mit Ihrer PIN kommt erst einige Tage später getrennt an. Sobald Sie beides haben, können Sie die Karte beim ersten Bezahlen im Geschäft aktivieren.',
                marks: [
                  ['Aus Sicherheitsgründen verschicken wir die vierstellige Geheimzahl (PIN) niemals zusammen mit der Karte.', 'answer'],
                  ['kommt erst einige Tage später getrennt an', 'answer'],
                ],
              },
              {
                de: 'Mit dieser Karte können Sie an allen Geldautomaten der Volksbank und bei unseren Partnerbanken kostenlos Bargeld abheben. Bei fremden Banken fällt leider eine Gebühr an. Außerdem können Sie ab einem Einkauf von 10 Euro auch direkt an der Kasse in vielen Supermärkten gratis Bargeld mitnehmen – das ist im Alltag oft sehr praktisch!',
                marks: [
                  ['Bei fremden Banken fällt leider eine Gebühr an.', 'trap'],
                  ['ab einem Einkauf von 10 Euro auch direkt an der Kasse in vielen Supermärkten gratis Bargeld mitnehmen', 'answer'],
                ],
              },
              {
                de: 'Sie hatten am Donnerstag noch gefragt, wie Sie Ihre monatliche Miete automatisch überweisen können. Dafür richten wir gern einen Dauerauftrag für Sie ein. Sie können das kostenlos selbst in unserer Banking-App erledigen, oder Sie kommen kurz zu mir an Schalter 3 in der Filiale. Da am Vormittag oft viel los ist, buchen Sie für den Schalter bitte vorher telefonisch unter 0821-774120 einen kurzen Termin. Mit freundlichen Grüßen, Kerstin Hofbauer',
                marks: [
                  ['Dafür richten wir gern einen Dauerauftrag für Sie ein. Sie können das kostenlos selbst in unserer Banking-App erledigen, oder Sie kommen kurz zu mir an Schalter 3 in der Filiale.', 'answer'],
                  ['buchen Sie für den Schalter bitte vorher telefonisch unter 0821-774120 einen kurzen Termin', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was muss Frau Shrestha bis zum 31. Oktober tun, damit ihr Konto kostenlos bleibt?',
            options: [
              { key: 'a', label: 'a', text: 'Eine Kopie ihrer Studienbescheinigung per E-Mail schicken.' },
              { key: 'b', label: 'b', text: '4,90 Euro auf das neue Konto überweisen.' },
              { key: 'c', label: 'c', text: 'Noch einmal persönlich in der Filiale unterschreiben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Frist- & Nachweis-Falle („sonst … normale Gebühr“)',
              en: 'Deadline & student-proof trap',
              ne: 'म्याद र विद्यार्थी प्रमाणपत्रको सर्त',
            },
            evidence: 'Bitte schicken Sie uns nur noch bis zum 31. Oktober eine Kopie Ihrer aktuellen Studienbescheinigung per E-Mail, sonst müssen wir ab November die normale Gebühr berechnen.',
            explain: {
              en: 'To avoid the 4.90 € adult monthly fee starting in November, she must email a copy of her current enrollment certificate by October 31 (a).',
              ne: 'नोभेम्बरदेखि मासिक ४,९० युरो शुल्क नलागोस् भन्नका लागि उनले अक्टोबर ३१ भित्र आफ्नो विद्यार्थी प्रमाणपत्रको कपी इमेलबाट पठाउनुपर्छ (a)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wie bekommt Frau Shrestha ihre neue Bankkarte und die Geheimzahl (PIN)?',
            options: [
              { key: 'a', label: 'a', text: 'Sie muss beides am Schalter 3 abholen.' },
              { key: 'b', label: 'b', text: 'Karte und PIN kommen zusammen in einem Brief.' },
              { key: 'c', label: 'c', text: 'Sie erhält Karte und PIN getrennt in zwei Briefen per Post.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sicherheitsregel-Falle („niemals zusammen“)',
              en: 'Separate-mailings safety trap',
              ne: 'सुरक्षा नियमको जाल ("कहिल्यै सँगै होइन")',
            },
            evidence: 'Aus Sicherheitsgründen verschicken wir die vierstellige Geheimzahl (PIN) niemals zusammen mit der Karte. Der Brief mit Ihrer PIN kommt erst einige Tage später getrennt an.',
            explain: {
              en: 'The card is sent by mail today, and for security the PIN is never sent together with it — the PIN letter arrives separately a few days later (c).',
              ne: 'कार्ड आज हुलाकबाट पठाइन्छ र सुरक्षाका कारण पिन नम्बर कहिल्यै कार्डसँगै पठाइँदैन — पिनको चिठी केही दिनपछि छुट्टै आउँछ (c)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Wo kann Frau Shrestha beim Einkaufen kostenlos Bargeld bekommen?',
            options: [
              { key: 'a', label: 'a', text: 'An jedem Geldautomaten einer fremden Bank.' },
              { key: 'b', label: 'b', text: 'An der Kasse im Supermarkt, wenn sie für mindestens 10 Euro einkauft.' },
              { key: 'c', label: 'c', text: 'Nur wenn sie vorher telefonisch einen Termin macht.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gebührenfrei-Bedingung-Falle (ab 10 Euro)',
              en: 'Free supermarket cash-back condition check',
              ne: 'सुपरमार्केट क्यासब्याक सर्त जाँच (१० युरोदेखि)',
            },
            evidence: 'Außerdem können Sie ab einem Einkauf von 10 Euro auch direkt an der Kasse in vielen Supermärkten gratis Bargeld mitnehmen',
            explain: {
              en: 'Other banks charge a fee (ruling out a), and appointments are only for counter visits (c). At many supermarkets, spending 10 € or more lets her withdraw cash free at checkout (b).',
              ne: 'अर्को बैंकको एटिएममा शुल्क लाग्छ (a गलत) र अपोइन्टमेन्ट काउन्टरको लागि मात्र हो (c गलत)। धेरै सुपरमार्केटमा कम्तीमा १० युरोको किनमेल गर्दा काउन्टरबाटै नि:शुल्क नगद लिन मिल्छ (b)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Wie kann Frau Shrestha ihre Miete jeden Monat automatisch bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Mit einem Dauerauftrag in der App oder am Schalter.' },
              { key: 'b', label: 'b', text: 'Indem sie jeden Monat Bargeld in der Filiale abgibt.' },
              { key: 'c', label: 'c', text: 'Durch eine monatliche E-Mail an Frau Hofbauer.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bankbegriff-Erkennung (Dauerauftrag = automatisch überweisen)',
              en: 'Standing-order match ("Dauerauftrag")',
              ne: 'बैंक शब्द मिलान ("Dauerauftrag" = अटोमेटिक भुक्तानी)',
            },
            evidence: 'Dafür richten wir gern einen Dauerauftrag für Sie ein. Sie können das kostenlos selbst in unserer Banking-App erledigen, oder Sie kommen kurz zu mir an Schalter 3 in der Filiale.',
            explain: {
              en: 'To pay rent automatically each month, she can set up a standing order ("Dauerauftrag") free in the banking app or at counter 3 in the branch (a).',
              ne: 'हरेक महिना भाडा आफैँ तिर्न मिल्ने अटोमेटिक भुक्तानी ("Dauerauftrag") एपबाट नि:शुल्क वा शाखाको काउन्टर ३ बाट मिलाउन सकिन्छ (a)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was rät Frau Hofbauer, wenn Frau Shrestha an den Schalter 3 kommen möchte?',
            options: [
              { key: 'a', label: 'a', text: 'Sie soll gleich am frühen Vormittag ohne Anmeldung kommen.' },
              { key: 'b', label: 'b', text: 'Sie soll vorher eine Kassenbon-Kopie senden.' },
              { key: 'c', label: 'c', text: 'Sie soll vorher anrufen und einen Termin vereinbaren.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Anmelde-Hinweis-Falle (viel los -> telefonisch buchen)',
              en: 'Phone-booking advice check',
              ne: 'पहिले फोन गरेर समय लिने सल्लाह जाँच',
            },
            evidence: 'Da am Vormittag oft viel los ist, buchen Sie für den Schalter bitte vorher telefonisch unter 0821-774120 einen kurzen Termin.',
            explain: {
              en: 'Because mornings are often busy ("oft viel los"), Ms. Hofbauer asks her to call 0821-774120 beforehand to book a short appointment (c).',
              ne: 'बिहान धेरै भिड हुने भएकाले होफबाउअरले काउन्टरमा आउनुअघि ०८२१-७७४१२० मा फोन गरेर छोटो समय बुक गर्न सल्लाह दिएकी छिन् (c)।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Anzeigen zuordnen (Aufgaben 16–20)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Anzeigen zuordnen',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die sechs Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wählen Sie a bis f. Wenn keine Anzeige passt, wählen Sie 0.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Timo sucht ein günstiges Bankkonto ohne monatliche Gebühren für sein Studium.',
          answer: 'f · Kostenloses Jugend- & Studenten-Konto – Stadtbank',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Nacht-Flohmarkt im Kulturpark',
                meta: 'Samstag, 18:00–23:00 Uhr · Halle 3',
                de: 'Keine Zeit am frühen Morgen? Besuchen Sie unseren überdachten Nacht-Flohmarkt am Samstag von 18:00 bis 23:00 Uhr in Halle 3! Gebrauchte Kleidung, Schallplatten, Lampen und kleine Möbel zu fairen Preisen. Eintritt für Besucher 2 Euro, Kinder unter 12 frei. Warme Getränke und Musik inklusive.',
                marks: [
                  ['Nacht-Flohmarkt am Samstag von 18:00 bis 23:00 Uhr', 'answer'],
                  ['Lampen und kleine Möbel zu fairen Preisen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Super-Spar-Woche bei MarktFrisch',
                meta: 'Mo–Sa 07:00–21:00 Uhr · Alle Filialen',
                de: 'Diese Woche sparen Sie bei MarktFrisch besonders bei Obst, Gemüse und Milchprodukten! Von Montag bis Samstag zwischen 07:00 und 21:00 Uhr kosten Bio-Äpfel nur 1,99 Euro pro Kilo und frischer Käse 30 Prozent weniger. Lieferung nach Hause bieten wir leider nicht an – nur Einkauf in der Filiale.',
                marks: [
                  ['Von Montag bis Samstag zwischen 07:00 und 21:00 Uhr kosten Bio-Äpfel nur 1,99 Euro pro Kilo und frischer Käse 30 Prozent weniger.', 'answer'],
                  ['Lieferung nach Hause bieten wir leider nicht an', 'trap'],
                ],
              },
              {
                key: 'c',
                title: '24-Stunden-Paketbox am Hauptbahnhof',
                meta: 'Rund um die Uhr geöffnet · Ausgang Süd',
                de: 'Sie arbeiten tagsüber und verpassen oft den Paketboten? Lassen Sie Ihre Online-Pakete kostenlos an unsere 24-Stunden-Paketbox am Hauptbahnhof liefern! Abholung rund um die Uhr – auch sonntags und nachts – einfach mit dem Code aus Ihrer SMS. Auch für Rücksendungen mit fertigem Etikett geeignet.',
                marks: [
                  ['Online-Pakete kostenlos an unsere 24-Stunden-Paketbox', 'clue'],
                  ['Abholung rund um die Uhr – auch sonntags und nachts', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Gebrauchte Fahrräder mit Garantie – Radwerkstatt Süd',
                meta: 'Di–Fr 10:00–18:00 Uhr · Sa 10:00–14:00 Uhr',
                de: 'Auf der Suche nach einem günstigen Stadtrad? Wir verkaufen geprüfte Secondhand-Fahrräder ab 95 Euro inklusive sechs Monate Garantie und offiziellem Kassenbon! Beratung und kostenlose Probefahrt Dienstag bis Freitag von 10:00 bis 18:00 Uhr sowie Samstag von 10:00 bis 14:00 Uhr. Kartenzahlung möglich.',
                marks: [
                  ['geprüfte Secondhand-Fahrräder ab 95 Euro', 'clue'],
                  ['kostenlose Probefahrt', 'answer'],
                  ['Kartenzahlung möglich.', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Online-Shop „Küchen-Profi“ – Nur für Firmen & Restaurants',
                meta: 'Mindestbestellung 300 Euro · Lieferung per Spedition',
                de: 'Große Töpfe, Profi-Kaffeemaschinen und Geschirr für Cafés, Hotels und Kantinen! Achtung: Verkauf nur an Firmen mit Steuernummer ab einer Mindestbestellung von 300 Euro. Keine Abholung im Lager und kein Verkauf an Privatpersonen.',
                marks: [
                  ['Große Töpfe', 'trap'],
                  ['Verkauf nur an Firmen mit Steuernummer ab einer Mindestbestellung von 300 Euro.', 'answer'],
                  ['kein Verkauf an Privatpersonen.', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Kostenloses Jugend- & Studenten-Konto – Stadtbank',
                meta: 'Beratung Mo–Fr 09:00–17:00 Uhr · Auch auf Englisch',
                de: 'Neu in der Stadt und auf der Suche nach einem fairen Bankkonto? Unser Konto für Schüler, Studierende und Azubis kostet 0 Euro im Monat – inklusive Bankkarte und einfacher App! Beratung Montag bis Freitag von 09:00 bis 17:00 Uhr auch auf Englisch möglich. Kostenloses Geldabheben an über 1.000 Automaten.',
                marks: [
                  ['für Schüler, Studierende und Azubis kostet 0 Euro im Monat', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt:
              'Frau Wagner arbeitet jeden Tag von 8 bis 19 Uhr und möchte ihre Online-Bestellungen auch spät abends oder am Sonntag abholen.',
            options: [
              { key: 'a', label: 'a', text: 'Nacht-Flohmarkt im Kulturpark' },
              { key: 'b', label: 'b', text: 'Super-Spar-Woche bei MarktFrisch' },
              { key: 'c', label: 'c', text: '24-Stunden-Paketbox am Hauptbahnhof' },
              { key: 'd', label: 'd', text: 'Gebrauchte Fahrräder – Radwerkstatt Süd' },
              { key: 'e', label: 'e', text: 'Online-Shop „Küchen-Profi“ (Nur Firmen)' },
              { key: 'f', label: 'f', text: 'Jugend- & Studenten-Konto – Stadtbank' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Öffnungszeit-Treffer (rund um die Uhr / sonntags)',
              en: '24/7 & Sunday pickup match',
              ne: '२४ घण्टा र आइतबारसमेत मिल्ने सेवा',
            },
            evidence: 'Abholung rund um die Uhr – auch sonntags und nachts – einfach mit dem Code aus Ihrer SMS.',
            explain: {
              en: 'Ad (c) offers a free 24-hour parcel locker where she can pick up online orders at night and on Sundays ("auch sonntags und nachts").',
              ne: 'विज्ञापन (c) को २४ घण्टे पार्सल बक्सबाट राति र आइतबारसमेत ("auch sonntags und nachts") अनलाइन पार्सल लिन मिल्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt:
              'Dario schläft am Samstag gern lange, möchte aber am Abend auf einem Flohmarkt nach einer günstigen Lampe für sein Zimmer suchen.',
            options: [
              { key: 'a', label: 'a', text: 'Nacht-Flohmarkt im Kulturpark' },
              { key: 'b', label: 'b', text: 'Super-Spar-Woche bei MarktFrisch' },
              { key: 'c', label: 'c', text: '24-Stunden-Paketbox am Hauptbahnhof' },
              { key: 'd', label: 'd', text: 'Gebrauchte Fahrräder – Radwerkstatt Süd' },
              { key: 'e', label: 'e', text: 'Online-Shop „Küchen-Profi“ (Nur Firmen)' },
              { key: 'f', label: 'f', text: 'Jugend- & Studenten-Konto – Stadtbank' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Uhrzeit- & Produkt-Treffer (Abend + Lampen)',
              en: 'Evening hours & lamp match',
              ne: 'बेलुकाको समय र ल्याम्पको मिलान',
            },
            evidence: 'Besuchen Sie unseren überdachten Nacht-Flohmarkt am Samstag von 18:00 bis 23:00 Uhr in Halle 3! Gebrauchte Kleidung, Schallplatten, Lampen und kleine Möbel zu fairen Preisen.',
            explain: {
              en: 'Ad (a) is an evening flea market on Saturday (18:00–23:00) selling used lamps and small furniture at fair prices.',
              ne: 'विज्ञापन (a) शनिबार बेलुका १८:००–२३:०० बजे चल्ने रात्रिकालीन फ्लोमार्केट हो, जहाँ सस्तोमा पुराना ल्याम्प र साना फर्निचर पाइन्छन्।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt:
              'Svenja sucht ein gebrauchtes Fahrrad für die Stadt, möchte es vor dem Kauf ausprobieren und mit Bankkarte bezahlen.',
            options: [
              { key: 'a', label: 'a', text: 'Nacht-Flohmarkt im Kulturpark' },
              { key: 'b', label: 'b', text: 'Super-Spar-Woche bei MarktFrisch' },
              { key: 'c', label: 'c', text: '24-Stunden-Paketbox am Hauptbahnhof' },
              { key: 'd', label: 'd', text: 'Gebrauchte Fahrräder – Radwerkstatt Süd' },
              { key: 'e', label: 'e', text: 'Online-Shop „Küchen-Profi“ (Nur Firmen)' },
              { key: 'f', label: 'f', text: 'Jugend- & Studenten-Konto – Stadtbank' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Drei-Filter-Treffer (Secondhand, Probefahrt, Karte)',
              en: '3-filter match (used bike, test ride, card)',
              ne: 'तीन सर्त मिलान (पुरानो साइकल, ट्रायल, कार्ड)',
            },
            evidence: 'Wir verkaufen geprüfte Secondhand-Fahrräder ab 95 Euro inklusive sechs Monate Garantie und offiziellem Kassenbon! Beratung und kostenlose Probefahrt Dienstag bis Freitag von 10:00 bis 18:00 Uhr sowie Samstag von 10:00 bis 14:00 Uhr. Kartenzahlung möglich.',
            explain: {
              en: 'Ad (d) sells tested secondhand bikes, offers a free test ride ("kostenlose Probefahrt"), and accepts card payment ("Kartenzahlung möglich").',
              ne: 'विज्ञापन (d) मा जाँचिएका सेकेन्डह्यान्ड साइकल, नि:शुल्क ट्रायल ("kostenlose Probefahrt") र कार्डबाट तिर्ने सुविधा ("Kartenzahlung möglich") सबै मिल्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt:
              'Herr Richter möchte für seine private Küche einen günstigen Kochtopf für etwa 25 Euro bestellen und nach Hause liefern lassen.',
            options: [
              { key: 'a', label: 'a', text: 'Nacht-Flohmarkt im Kulturpark' },
              { key: 'b', label: 'b', text: 'Super-Spar-Woche bei MarktFrisch' },
              { key: 'c', label: 'c', text: '24-Stunden-Paketbox am Hauptbahnhof' },
              { key: 'd', label: 'd', text: 'Gebrauchte Fahrräder – Radwerkstatt Süd' },
              { key: 'e', label: 'e', text: 'Online-Shop „Küchen-Profi“ (Nur Firmen)' },
              { key: 'f', label: 'f', text: 'Jugend- & Studenten-Konto – Stadtbank' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Lösung-Falle (nur Firmen & ab 300 €)',
              en: 'No-match "0" trap (business-only & 300 € minimum)',
              ne: 'कुनै नमिलेको "0" जाल (कम्पनीमात्र र कम्तीमा ३०० युरो)',
            },
            evidence: 'Achtung: Verkauf nur an Firmen mit Steuernummer ab einer Mindestbestellung von 300 Euro. Keine Abholung im Lager und kein Verkauf an Privatpersonen.',
            explain: {
              en: 'Ad (e) mentions pots ("Große Töpfe"), but sells only to businesses with a 300 € minimum order and no private buyers ("kein Verkauf an Privatpersonen"). No ad fits -> 0.',
              ne: 'विज्ञापन (e) मा भाँडाकुँडा ("Töpfe") भए पनि यो कम्पनीका लागि मात्र हो, कम्तीमा ३०० युरोको अर्डर चाहिन्छ र व्यक्तिगत ग्राहकलाई बेचिँदैन। त्यसैले उत्तर 0 हुन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt:
              'Familie Albers möchte unter der Woche direkt im Geschäft frisches Obst und günstigen Käse einkaufen.',
            options: [
              { key: 'a', label: 'a', text: 'Nacht-Flohmarkt im Kulturpark' },
              { key: 'b', label: 'b', text: 'Super-Spar-Woche bei MarktFrisch' },
              { key: 'c', label: 'c', text: '24-Stunden-Paketbox am Hauptbahnhof' },
              { key: 'd', label: 'd', text: 'Gebrauchte Fahrräder – Radwerkstatt Süd' },
              { key: 'e', label: 'e', text: 'Online-Shop „Küchen-Profi“ (Nur Firmen)' },
              { key: 'f', label: 'f', text: 'Jugend- & Studenten-Konto – Stadtbank' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Filial-Angebot-Treffer (Obst & Käse Mo–Sa)',
              en: 'In-store weekly deal match (fruit & cheese)',
              ne: 'पसलभित्रको अफर मिलान (फलफूल र चिज)',
            },
            evidence: 'Von Montag bis Samstag zwischen 07:00 und 21:00 Uhr kosten Bio-Äpfel nur 1,99 Euro pro Kilo und frischer Käse 30 Prozent weniger.',
            explain: {
              en: 'Ad (b) offers discounted organic apples and 30% off fresh cheese in-store Monday to Saturday ("nur Einkauf in der Filiale"), matching Family Albers exactly.',
              ne: 'विज्ञापन (b) मा सोमबारदेखि शनिबारसम्म पसलमै गएर सस्तो अर्गानिक स्याउ र ३० प्रतिशत छुटमा ताजा चिज किन्न पाइन्छ, जुन अल्बर्स परिवारसँग ठ्याक्कै मिल्छ।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (30 min · T1: SMS/Kurznachricht · T2: Halbformelle E-Mail)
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
          'Du hast dir eine neue Winterjacke im Internet bestellt, aber das Paket wird heute Nachmittag geliefert, während du einen Termin bei der Bank hast. Schreib deiner Mitbewohnerin Klara eine SMS (20–30 Wörter). Schreib zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sag, warum du heute Nachmittag nicht zu Hause bist.',
            en: 'Say why you are not at home this afternoon.',
            ne: 'आज दिउँसो घरमा किन नहुने हो कारण लेख।',
          },
          {
            de: 'Bitte sie, dein Paket für dich anzunehmen.',
            en: 'Ask her to accept your parcel for you.',
            ne: 'तिम्रो पार्सल बुझिदिन उसलाई अनुरोध गर।',
          },
          {
            de: 'Schreib, was du ihr als Dankeschön aus dem Supermarkt mitbringst.',
            en: 'Write what you will bring her from the supermarket as a thank-you.',
            ne: 'धन्यवादको रूपमा सुपरमार्केटबाट के ल्याइदिन्छौ लेख।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: bank appointment reason, polite request to take the parcel, and a specific supermarket treat.',
            ne: 'तीनै बुँदा स्पष्ट लेख: बैंकको कामको कारण, पार्सल बुझिदिन अनुरोध, र सुपरमार्केटबाट ल्याइदिने ठोस चिज।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Ton',
            en: 'Keep a friendly flatmate SMS tone ("Hi Klara," ... "du/dir" ... "Danke und bis später!" + first name). Do not use formal "Sie".',
            ne: 'रुममेटलाई मिल्ने अनौपचारिक SMS शैली ("Hi Klara," ... "du/dir" ... "Danke und bis später!" + पहिलो नाम) राख; औपचारिक "Sie" नमिसाऊ।',
          },
          {
            criterion: 'Wortschatz & Satzbau (~25 Wörter)',
            en: 'Write short, clear A2 sentences with proper separable verbs ("annehmen", "mitbringen"), capitalized nouns, and around 25–33 words.',
            ne: 'छोटा र स्पष्ट A2 वाक्य लेख, छुटिने क्रिया ("annehmen", "mitbringen") र नामको ठूलो अक्षर मिलाऊ र करिब २५–३३ शब्द पुर्‍याऊ।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hi Klara,\nich habe heute Nachmittag einen Termin bei der Bank. Kannst du bitte mein Paket annehmen? Als Dankeschön bringe ich dir frische Erdbeeren aus dem Supermarkt mit!\nDanke und bis später!\nLakshmi',
          marks: [
            ['Hi Klara,', 'clue'],
            ['einen Termin bei der Bank.', 'answer'],
            ['Kannst du bitte mein Paket annehmen?', 'answer'],
            ['bringe ich dir frische Erdbeeren aus dem Supermarkt mit!', 'answer'],
            ['Danke und bis später!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 33 words (natural length), warm flatmate "du" tone throughout, hits all three bullets cleanly, uses correct separable verb placement ("bringe ... mit"), and names a real supermarket thank-you gift ("frische Erdbeeren").',
            ne: 'पूरा १०/१०: ३३ शब्द, रुममेटलाई मिल्ने स्वाभाविक "du" शैली, तीनै बुँदा स्पष्ट समेटिएको, छुटिने क्रिया ("bringe ... mit") शुद्ध र धन्यवादस्वरूप ल्याउने सामान ("frische Erdbeeren") ठोस रूपमा लेखिएको छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrte Klara,\nich bin weg, weil ich gehe zur Bank. Mein Paket kommt heute. Ich gehe später in den Supermarkt.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrte Klara,', 'trap'],
            ['weil ich gehe zur Bank.', 'trap'],
            ['Mein Paket kommt heute.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Formal greeting and closing clash with a flatmate SMS, puts "gehe" in position 2 after "weil", never actually asks Klara to accept the parcel (bullet 2), skips the thank-you gift (bullet 3), and omits the sender’s name.',
            ne: '६,५/१० मा झर्छ: रुममेटलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, पार्सल बुझिदिन अनुरोध गरेन (बुँदा २), के ल्याइदिने हो लेखेन (बुँदा ३) र अन्त्यमा नाम छुट्यो।',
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
          'Sie haben letzte Woche in einem Online-Shop („Haus & Licht“) eine Schreibtischlampe bestellt, aber die Lampe funktioniert nicht. Schreiben Sie eine E-Mail an den Kundenservice, Herrn Vogt (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Erklären Sie kurz, was Sie bestellt haben und welches Problem es gibt.',
            en: 'Briefly explain what you ordered and what the problem is.',
            ne: 'के अर्डर गर्नुभएको थियो र के समस्या आयो छोटकरीमा लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, dass Sie die Rechnung noch haben, und fragen Sie, wie Sie die Lampe zurückschicken können.',
            en: 'Write that you still have the invoice and ask how you can return the lamp.',
            ne: 'बिल अझै छ भनी लेख्नुहोस् र ल्याम्प कसरी फिर्ता पठाउने भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Sie eine neue Lampe oder Ihr Geld zurückbekommen.',
            en: 'Ask whether you will receive a new lamp or your money back.',
            ne: 'नयाँ ल्याम्प पाइन्छ कि पैसा फिर्ता पाइन्छ भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'State the order and defect clearly, mention keeping the invoice plus asking about return steps, and ask about replacement vs. refund.',
            ne: 'अर्डर र समस्या स्पष्ट लेख्नुहोस्, बिल आफूसँगै रहेको र फिर्ता पठाउने तरिका सोध्नुहोस्, अनि नयाँ सामान कि पैसा फिर्ता भनेर सोध्नुहोस्।',
          },
          {
            criterion: 'Anrede, Gruß & Sie-Form',
            en: 'Stay politely formal from opening to signature ("Sehr geehrter Herr Vogt," ... capital "Ihnen" ... "Mit freundlichen Grüßen" + full name).',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" शैली ("Sehr geehrter Herr Vogt," ... ठूलो "Ihnen" ... "Mit freundlichen Grüßen" + पूरा नाम) कायम राख्नुहोस्।',
          },
          {
            criterion: 'Korrektheit & Umfang (30–40 Wörter)',
            en: 'Target ~35–45 words, check Perfekt sentence frame ("habe ... bestellt"), modal verb frame ("kann ... zurückschicken"), and clean spelling.',
            ne: 'करिब ३५–४५ शब्द लेख्नुहोस्, Perfekt संरचना ("habe ... bestellt"), मोडल क्रिया क्रम ("kann ... zurückschicken") र शुद्ध हिज्जे जाँच्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Vogt,\n\nletzte Woche habe ich bei Ihnen eine Schreibtischlampe bestellt, aber sie funktioniert leider nicht. Ich habe die Rechnung noch. Wie kann ich die Lampe zurückschicken? Bekomme ich eine neue Lampe oder mein Geld zurück?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Vogt,', 'clue'],
            ['eine Schreibtischlampe bestellt, aber sie funktioniert leider nicht.', 'answer'],
            ['Ich habe die Rechnung noch. Wie kann ich die Lampe zurückschicken?', 'answer'],
            ['Bekomme ich eine neue Lampe oder mein Geld zurück?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 43 words, covers all three bullets smoothly, maintains polite "Sie/Ihnen" register with full name, and gets every verb bracket right ("habe ... bestellt", "kann ... zurückschicken", "Bekomme ... zurück").',
            ne: 'पूरा १०/१०: ४३ शब्द, तीनै बुँदा स्पष्ट पूरा, पूरा नामसहित शुद्ध "Sie/Ihnen" शैली छ र हरेक क्रियाको क्रम ("habe ... bestellt", "kann ... zurückschicken", "Bekomme ... zurück") ठीक छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Vogt,\n\nich habe bestellt eine Lampe letzte Woche, aber sie ist kaputt. Kannst du mir helfen? Ich möchte mein Geld zurück haben bald!\n\nViele Grüße\nLakshmi',
          marks: [
            ['Hallo Herr Vogt,', 'trap'],
            ['habe bestellt eine Lampe', 'trap'],
            ['Kannst du mir helfen?', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: 28 words, mixes formal "Herr Vogt" with informal "Hallo", "Kannst du", and first-name-only closing, breaks the Perfekt bracket ("habe bestellt eine Lampe"), and completely skips bullet 2 (invoice and return instructions).',
            ne: '६,५/१० मा झर्छ: २८ शब्द, औपचारिक "Herr Vogt" सँग अनौपचारिक "Hallo", "Kannst du" र पहिलो नाम मात्र मिसायो, Perfekt को क्रम बिग्रियो ("habe bestellt eine Lampe") र बुँदा २ (बिल र फिर्ता पठाउने तरिका) पूरै छुट्यो।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: Fragen · T2: Monolog · T3: Kalender)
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
          'Sie bekommen vier Karten mit Stichwörtern und stellen Ihrem Partner oder Ihrer Partnerin vier Fragen. Danach antworten Sie auf die Fragen Ihres Partners oder Ihrer Partnerin.',
        promptTitle: 'Vier Themenkarten: Einkaufen & Geld',
        cards: [
          {
            head: 'Karte 1 · Supermarkt / Einkaufen',
            prompt: 'Einkaufen',
            cue: 'Wo kaufen Sie meistens Ihre Lebensmittel ein?',
          },
          {
            head: 'Karte 2 · Bezahlen',
            prompt: 'Geld & Karte',
            cue: 'Bezahlen Sie lieber bar oder mit Bankkarte?',
          },
          {
            head: 'Karte 3 · Online-Shopping',
            prompt: 'Pakete',
            cue: 'Bestellen Sie oft Sachen im Internet?',
          },
          {
            head: 'Karte 4 · Flohmarkt / Secondhand',
            prompt: 'Flohmarkt',
            cue: 'Gehen Sie manchmal auf einen Flohmarkt?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Hallo! Ich beginne mit der Karte „Einkaufen“: Wo kaufen Sie meistens Ihre Lebensmittel ein?',
            en: 'Hi! I will start with the "shopping" card: Where do you usually buy your groceries?',
            ne: 'नमस्ते! म "Einkaufen" कार्डबाट सुरु गर्छु: तपाईँ धेरैजसो खानेकुरा कहाँ किन्नुहुन्छ?',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Und bestellen Sie oft Kleidung oder andere Dinge im Internet, oder gehen Sie lieber ins Geschäft?',
            en: 'And do you often order clothes or other things online, or do you prefer going to a shop?',
            ne: 'अनि तपाईँ कपडा वा अरू सामान धेरैजसो अनलाइन अर्डर गर्नुहुन्छ कि पसलमै जान मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Janek',
            gender: 'male',
            de: 'Hallo! Ich fange mit „Einkaufen“ an: Wo kaufen Sie meistens Ihre Lebensmittel ein?',
            marks: [['Wo kaufen Sie meistens Ihre Lebensmittel ein?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich kaufe meistens montags im großen Supermarkt in der Nähe ein, weil dort die Wochenangebote sehr günstig sind. Frisches Gemüse hole ich aber auch gern auf dem Wochenmarkt. Und Sie – bezahlen Sie lieber bar oder mit Ihrer Bankkarte?',
            marks: [
              ['im großen Supermarkt in der Nähe', 'answer'],
              ['weil dort die Wochenangebote sehr günstig sind.', 'clue'],
              ['bezahlen Sie lieber bar oder mit Ihrer Bankkarte?', 'answer'],
            ],
          },
          {
            speaker: 'Janek',
            gender: 'male',
            de: 'Im Supermarkt bezahle ich fast immer mit Karte, aber beim Bäcker oder auf dem Markt nehme ich lieber Bargeld mit. Bestellen Sie eigentlich oft Sachen im Internet?',
            marks: [
              ['fast immer mit Karte', 'clue'],
              ['Bestellen Sie eigentlich oft Sachen im Internet?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Nicht so oft, vielleicht einmal im Monat – vor allem Bücher oder Schuhe, wenn ich sie im Laden nicht finde. Meine Pakete lasse ich dann an eine Packstation liefern. Gehen Sie manchmal auf einen Flohmarkt?',
            marks: [
              ['vielleicht einmal im Monat', 'answer'],
              ['an eine Packstation liefern.', 'clue'],
              ['Gehen Sie manchmal auf einen Flohmarkt?', 'answer'],
            ],
          },
          {
            speaker: 'Janek',
            gender: 'male',
            de: 'Ja, sehr gern! Letzten Monat habe ich auf dem Flohmarkt am Alten Gaswerk eine tolle alte Lampe und drei Bücher für zusammen zwölf Euro gefunden.',
            marks: [['auf dem Flohmarkt am Alten Gaswerk', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das war wirklich ein super Preis! Vielen Dank für das Gespräch.',
            marks: [['Vielen Dank für das Gespräch.', 'clue']],
          },
        ],
        examinerWatch: {
          en: 'Turn each keyword card into a full, polite "Sie" question right away, and give 2-sentence answers with a reason ("weil", "wenn") instead of a single word. Never switch between "Sie" and "du" halfway through.',
          ne: 'हरेक शब्द कार्डबाट तुरुन्तै विनम्र "Sie" प्रश्न बनाउनुहोस् र एक शब्दमा नरोकी "weil" वा "wenn" जोडेर २ पूरा वाक्यमा जवाफ दिनुहोस्। बीचमा "Sie" र "du" कहिल्यै नमिसाउनुहोस्।',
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
        promptTitle: 'Thema: Wie gehen Sie mit Geld um?',
        cards: [
          {
            head: 'Punkt 1 · Einkaufen im Alltag',
            prompt: 'Wofür geben Sie am meisten Geld aus?',
            cue: 'Jeden Monat brauche ich das meiste Geld für …',
          },
          {
            head: 'Punkt 2 · Angebote & Sparen',
            prompt: 'Wie sparen Sie beim Einkaufen?',
            cue: 'Ich vergleiche Preise und schaue …',
          },
          {
            head: 'Punkt 3 · Bar oder Karte',
            prompt: 'Wie bezahlen Sie am liebsten?',
            cue: 'Im Supermarkt bezahle ich meistens …',
          },
          {
            head: 'Punkt 4 · Ein Sparziel',
            prompt: 'Wofür sparen Sie im Moment?',
            cue: 'Gerade spare ich Geld für …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Wie gehen Sie im Alltag mit Geld um?',
            en: 'Ms. Shrestha, please tell us: How do you handle money in everyday life?',
            ne: 'श्रेष्ठ जी, कृपया हामीलाई भन्नुहोस्: तपाईँ दैनिक जीवनमा पैसा कसरी व्यवस्थापन गर्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine Frage: Heben Sie Ihre Kassenbons nach dem Einkaufen immer auf?',
            en: 'Thank you! One more question: Do you always keep your receipts after shopping?',
            ne: 'धन्यवाद! एउटा थप प्रश्न: के तपाईँ किनमेलपछि बिलहरू सधैँ जोगाएर राख्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Wie gehen Sie im Alltag mit Geld um?',
            marks: [['Wie gehen Sie im Alltag mit Geld um?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich mit Geld umgehe“. Zuerst zu meinen Ausgaben: Jeden Monat brauche ich das meiste Geld für die Miete und für Lebensmittel im Supermarkt. Beim Einkaufen versuche ich gut zu sparen – am Sonntagabend schaue ich in die Angebotsprospekte, schreibe eine Einkaufsliste und kaufe Küchensachen oft günstig auf dem Flohmarkt. Im Supermarkt bezahle ich meistens mit meiner Bankkarte, damit ich in der Banking-App genau sehe, wie viel ich ausgegeben habe; nur auf dem Markt nehme ich Bargeld mit. Und zum letzten Punkt: Im Moment spare ich jeden Monat ungefähr dreißig Euro für ein Flugticket, weil ich im Winter meine Familie in Kathmandu besuchen möchte.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['das meiste Geld für die Miete und für Lebensmittel im Supermarkt.', 'answer'],
              ['schreibe eine Einkaufsliste und kaufe Küchensachen oft günstig auf dem Flohmarkt.', 'answer'],
              ['bezahle ich meistens mit meiner Bankkarte', 'answer'],
              ['spare ich jeden Monat ungefähr dreißig Euro für ein Flugticket', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Heben Sie Ihre Kassenbons nach dem Einkaufen immer auf?',
            marks: [['Kassenbons nach dem Einkaufen immer auf?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Bei Lebensmitteln nicht immer, aber bei Kleidung, Schuhen oder Elektrogeräten auf jeden Fall! Ich fotografiere diese Kassenbons direkt mit dem Handy, damit ich die Sachen umtauschen kann, wenn etwas kaputtgeht.',
            marks: [
              ['bei Kleidung, Schuhen oder Elektrogeräten auf jeden Fall!', 'answer'],
              ['damit ich die Sachen umtauschen kann', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Because A2 gives zero prep time, start right away with "Mein Thema ist …" and walk clearly through all 4 mindmap points ("Zuerst", "Beim Einkaufen", "Im Supermarkt", "Und zum letzten Punkt"). Answer the examiner’s follow-up with a real personal example.',
          ne: 'A2 मा तयारी समय नहुने भएकाले सीधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः ("Zuerst", "Beim Einkaufen", "Im Supermarkt", "Und zum letzten Punkt") जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा व्यक्तिगत उदाहरणसहित जवाफ दिनुहोस्।',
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
          'Sie möchten am Samstag gemeinsam mit Ihrem Partner oder Ihrer Partnerin auf den großen Flohmarkt am Alten Gaswerk gehen, um günstige Küchensachen zu suchen. Finden Sie anhand Ihres Kalenders eine gemeinsame Zeit und einen Treffpunkt.',
        promptTitle: 'Ihr Kalender: Samstag – Gemeinsam auf den Flohmarkt',
        cards: [
          {
            head: '08:30 – 10:30 Uhr · Belegt',
            prompt: 'Wocheneinkauf im Supermarkt & Pfandflaschen abgeben',
            cue: 'Absagen: Tut mir leid, am Morgen muss ich …',
          },
          {
            head: '11:00 – 12:30 Uhr · Belegt',
            prompt: 'Paket im Paketshop abholen & Mittagessen',
            cue: 'Absagen: Um 11:30 Uhr geht es leider nicht, weil …',
          },
          {
            head: '13:00 – 16:00 Uhr · FREI',
            prompt: 'Zeit für den Flohmarkt am Alten Gaswerk',
            cue: 'Vorschlagen: Wie wäre es um 13:30 oder 14:00 Uhr?',
          },
          {
            head: 'Ab 16:30 Uhr · Belegt',
            prompt: 'Mit meiner Familie in Kathmandu telefonieren',
            cue: 'Absagen: Ab 16:30 Uhr habe ich schon …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Hi! Wir wollen ja am Samstag zusammen auf den Flohmarkt am Alten Gaswerk gehen. Passt es dir morgens um 9:30 Uhr?',
            en: 'Hi! We want to go to the flea market at Altes Gaswerk together on Saturday. Does 9:30 in the morning work for you?',
            ne: 'हाइ! हामी शनिबार सँगै अल्टेस गासवेर्कको फ्लोमार्केट जाने हो नि। के तिमीलाई बिहान ९:३० बजे मिल्छ?',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Um 13:30 Uhr helfe ich meiner Schwester noch beim Tischtragen, aber ab 14:30 Uhr bin ich frei. Sollen wir uns um 14:30 Uhr an der Straßenbahnhaltestelle Altes Gaswerk treffen?',
            en: 'At 1:30 PM I am still helping my sister carry a table, but I am free from 2:30 PM. Shall we meet at 2:30 PM at the Altes Gaswerk tram stop?',
            ne: '१:३० बजे त बहिनीलाई टेबल सार्न सघाउनु छ, तर २:३० बजेदेखि म खाली छु। के हामी २:३० बजे अल्टेस गासवेर्क ट्राम स्टपमा भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Janek',
            gender: 'male',
            de: 'Hi Lakshmi! Wann gehen wir am Samstag auf den Flohmarkt am Alten Gaswerk? Hast du morgens um 9:30 Uhr Zeit?',
            marks: [['morgens um 9:30 Uhr Zeit?', 'trap']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 9:30 Uhr kann ich leider nicht, weil ich meinen Wocheneinkauf im Supermarkt mache und Pfandflaschen abgebe. Danach hole ich noch ein Paket im Paketshop ab. Wie wäre es am Nachmittag um 13:30 Uhr?',
            marks: [
              ['um 9:30 Uhr kann ich leider nicht', 'answer'],
              ['weil ich meinen Wocheneinkauf im Supermarkt mache und Pfandflaschen abgebe.', 'clue'],
              ['Wie wäre es am Nachmittag um 13:30 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Janek',
            gender: 'male',
            de: 'Hm, um 13:30 Uhr helfe ich meiner Schwester noch, einen Tisch zu tragen. Aber ab 14:30 Uhr habe ich Zeit! Geht es bei dir um 14:30 Uhr?',
            marks: [
              ['um 13:30 Uhr helfe ich meiner Schwester noch', 'trap'],
              ['ab 14:30 Uhr habe ich Zeit!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 14:30 Uhr passt super! Ich muss erst um 16:30 Uhr wieder zu Hause sein, weil ich dann mit meiner Familie in Kathmandu telefoniere. Dann haben wir anderthalb Stunden Zeit für den Flohmarkt – und am Ende sind die Preise oft sogar günstiger!',
            marks: [
              ['14:30 Uhr passt super!', 'answer'],
              ['erst um 16:30 Uhr wieder zu Hause sein', 'clue'],
            ],
          },
          {
            speaker: 'Janek',
            gender: 'male',
            de: 'Perfekt! Wo sollen wir uns treffen? Direkt an der Straßenbahnhaltestelle Altes Gaswerk?',
            marks: [['an der Straßenbahnhaltestelle Altes Gaswerk?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, gern! Ich bringe kleines Bargeld mit. Dann sehen wir uns am Samstag um 14:30 Uhr an der Straßenbahnhaltestelle Altes Gaswerk. Bis dann!',
            marks: [['am Samstag um 14:30 Uhr an der Straßenbahnhaltestelle Altes Gaswerk.', 'answer']],
          },
        ],
        examinerWatch: {
          en: 'Never say yes to a busy calendar slot just to end quickly! Politely decline with your real reason ("weil ich meinen Wocheneinkauf mache"), suggest your free window (13:00–16:00), react to your partner’s counter-offer, and close by repeating BOTH the final time and meeting spot.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "Ja" नभन्नुहोस्! क्यालेन्डरको खास कारण ("weil ich meinen Wocheneinkauf mache") दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१३:००–१६:००) प्रस्ताव गर्नुहोस् र अन्त्यमा समय र भेट्ने ठाउँ दुवै दोहोर्‍याएर पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_06
