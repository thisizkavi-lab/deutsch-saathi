// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 14)
// Theme: Nachbarschaft & Haus (Apartment house rules, locksmith & janitor notice, courtyard summer party, waste sorting, neighbor help ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_14 = {
  id: 'a2-14',
  level: 'a2',
  title: 'Übungssatz 14 · Nachbarschaft & Haus',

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
          prompt: 'Wann wird das Treppenhaus in dieser Woche geputzt?',
          options: [
            { key: 'a', label: 'a', text: 'Am Montag.' },
            { key: 'b', label: 'b', text: 'Am Mittwoch.' },
            { key: 'c', label: 'c', text: 'Am Donnerstag.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Herr Koslowski (Hausmeister)',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha, hier spricht Herr Koslowski, der Hausmeister aus der Kastanienallee 24. Ich rufe wegen der jährlichen Heizungskontrolle in Ihrer Wohnung an.',
                marks: [
                  ['Heizungskontrolle', 'clue'],
                ],
              },
              {
                speaker: 'Herr Koslowski (Hausmeister)',
                gender: 'male',
                de: 'Auf dem ersten Zettel im Flur stand Dienstagvormittag, aber die Firma hat den Plan kurzfristig geändert. Die Techniker kommen jetzt am Donnerstag zwischen 14 Uhr und 16 Uhr zu uns ins Haus. Am Freitag sind sie schon im Nachbarhaus in Nummer 26. Bitte lassen Sie die Heizkörper frei – danke schön!',
                marks: [
                  ['Auf dem ersten Zettel im Flur stand Dienstagvormittag', 'trap'],
                  ['kommen jetzt am Donnerstag zwischen 14 Uhr und 16 Uhr zu uns ins Haus', 'answer'],
                  ['Am Freitag sind sie schon im Nachbarhaus', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wann kommen die Techniker für die Heizung in Frau Shresthas Haus?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstagvormittag.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstagnachmittag.' },
                  { key: 'c', label: 'c', text: 'Am Freitag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Terminänderung- & Nachbarhaus-Falle',
                  en: 'Rescheduled day & neighbor-building trap',
                  ne: 'सरेको दिन र अर्को घरको जाल',
                },
                evidence: 'Die Techniker kommen jetzt am Donnerstag zwischen 14 Uhr und 16 Uhr zu uns ins Haus.',
                explain: {
                  en: 'Tuesday morning was only on the old notice ("stand Dienstagvormittag") and Friday is for building number 26 next door. The technicians come to her building on Thursday afternoon (14:00–16:00).',
                  ne: 'मङ्गलबार बिहान पुरानो सूचनामा मात्र थियो र शुक्रबार त छेउको २६ नम्बर घरमा जाने हुन्। उनको घरमा प्राविधिकहरू बिहीबार दिउँसो १४ देखि १६ बजे आउँछन्।',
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
                de: 'Und jetzt noch eine kurze Service-Meldung für alle Bürgerinnen und Bürger im Stadtteil Gostenhof zur Sperrmüll-Abholung für alte Möbel und Matratzen.',
                marks: [
                  ['Sperrmüll-Abholung', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Wegen des Feiertags holt die Stadtreinigung den Sperrmüll nicht wie gewohnt am Montag ab, sondern schon diesen Samstag früh ab 7 Uhr. Bitte stellen Sie alte Regale und Stühle erst am Freitagabend nach 18 Uhr an den Straßenrand – wer Sachen schon am Donnerstag rausstellt, riskiert leider ein Bußgeld.',
                marks: [
                  ['nicht wie gewohnt am Montag', 'trap'],
                  ['erst am Freitagabend nach 18 Uhr an den Straßenrand', 'answer'],
                  ['schon am Donnerstag rausstellt', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wann sollen die Bewohner ihre alten Möbel an die Straße stellen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Freitagabend nach 18 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstag.' },
                  { key: 'c', label: 'c', text: 'Am Montag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abholtag-vs.-Rausstell-Zeit-Falle',
                  en: 'Usual day vs. put-out time trap',
                  ne: 'सधैँको दिन र सामान बाहिर राख्ने समयको जाल',
                },
                evidence: 'Bitte stellen Sie alte Regale und Stühle erst am Freitagabend nach 18 Uhr an den Straßenrand',
                explain: {
                  en: 'Monday is the usual pickup day (moved because of the holiday) and Thursday brings a fine. Residents should put old furniture out on Friday evening after 18:00.',
                  ne: 'सोमबार त सामान्य दिन हो (बिदाका कारण सरेको) र बिहीबार नै राख्दा जरिवाना लाग्न सक्छ। पुराना फर्निचर शुक्रबार बेलुका १८ बजेपछि मात्र बाहिर राख्नुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Frau Meister (Schlüsseldienst)',
                gender: 'female',
                de: 'Guten Tag, Herr Albers, hier ist Frau Meister vom Schlüsseldienst „Sicher & Schnell“ in der Südstadt. Ihre beiden neuen Wohnungsschlüssel sind jetzt fertig kopiert.',
                marks: [
                  ['beiden neuen Wohnungsschlüssel', 'clue'],
                ],
              },
              {
                speaker: 'Frau Meister (Schlüsseldienst)',
                gender: 'female',
                de: 'Am Telefon hatte ich ungefähr 38 Euro gesagt, weil wir erst an ein besonderes Schloss dachten. Es war aber ein ganz normales Modell, deshalb zahlen Sie für beide Schlüssel zusammen nur 24 Euro. Wenn Sie auch noch einen kleinen Schlüsselanhänger mit Namen möchten, kostet das 6 Euro extra. Wir sind heute bis 18 Uhr für Sie da!',
                marks: [
                  ['ungefähr 38 Euro gesagt', 'trap'],
                  ['zahlen Sie für beide Schlüssel zusammen nur 24 Euro', 'answer'],
                  ['6 Euro extra', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie viel muss Herr Albers für die beiden neuen Schlüssel bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: '38 Euro.' },
                  { key: 'b', label: 'b', text: '6 Euro.' },
                  { key: 'c', label: 'c', text: '24 Euro.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kostenvoranschlag-vs.-Endpreis-Falle',
                  en: 'First estimate vs. final price trap',
                  ne: 'पहिलेको अनुमान र खास मूल्यको जाल',
                },
                evidence: 'Es war aber ein ganz normales Modell, deshalb zahlen Sie für beide Schlüssel zusammen nur 24 Euro.',
                explain: {
                  en: '38 € was only the phone estimate for a special lock, and 6 € is an optional keychain. Both normal keys together cost 24 €.',
                  ne: '३८ युरो फोनमा गरेको अनुमान मात्र थियो र ६ युरो अतिरिक्त कि-रिङको दाम हो। दुवै चाबीको जम्मा खर्च २४ युरो मात्र हो।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Durchsage im Wertstoffhof',
                gender: 'male',
                de: 'Liebe Besucherinnen und Besucher vom Wertstoffhof Nord, herzlich willkommen! Bitte achten Sie heute auf unsere geänderte Sortierung auf dem Platz.',
                marks: [
                  ['geänderte Sortierung', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Wertstoffhof',
                gender: 'male',
                de: 'Der Container für alte Elektrogeräte steht wie immer ganz links am Tor 1. Kartons und altes Papier werfen Sie bitte hinten bei Tor 3 ein. Wenn Sie leere Batterien oder alte Farbdosen abgeben wollen, fahren Sie heute nicht zu Tor 3, sondern direkt zur roten Sammelstelle neben dem Büro am Tor 2.',
                marks: [
                  ['alte Elektrogeräte steht wie immer ganz links am Tor 1', 'trap'],
                  ['Kartons und altes Papier werfen Sie bitte hinten bei Tor 3 ein', 'trap'],
                  ['leere Batterien oder alte Farbdosen abgeben wollen, fahren Sie heute nicht zu Tor 3, sondern direkt zur roten Sammelstelle neben dem Büro am Tor 2', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo gibt man heute leere Batterien ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Tor 1.' },
                  { key: 'b', label: 'b', text: 'Am Tor 2.' },
                  { key: 'c', label: 'c', text: 'Am Tor 3.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Tor- & Müllart-Verwechslung',
                  en: 'Gate & waste-type swap trap',
                  ne: 'गेट र फोहोरको प्रकार झुक्किने जाल',
                },
                evidence: 'Wenn Sie leere Batterien oder alte Farbdosen abgeben wollen, fahren Sie heute nicht zu Tor 3, sondern direkt zur roten Sammelstelle neben dem Büro am Tor 2.',
                explain: {
                  en: 'Gate 1 is for old electronics and Gate 3 is for paper and cardboard. Batteries and paint cans go to the red collection desk at Gate 2.',
                  ne: 'गेट १ पुराना इलेक्ट्रोनिक्स र गेट ३ कागज–कार्टुनका लागि हो। खाली ब्याट्री र रङका बट्टा गेट २ को रातो काउन्टरमा बुझाउनुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Anja Seifert (Nachbarin)',
                gender: 'female',
                de: 'Hallo zusammen, hier ist Anja aus dem zweiten Stock! Eine schnelle Sprachnachricht zu unserem Sommer-Hoffest am Samstag.',
                marks: [
                  ['Sommer-Hoffest am Samstag', 'clue'],
                ],
              },
              {
                speaker: 'Anja Seifert (Nachbarin)',
                gender: 'female',
                de: 'Eigentlich wollten wir schon um 14 Uhr anfangen, aber mittags wird es laut Wetterbericht extrem heiß im Hof. Deshalb starten wir das Fest erst um 16 Uhr, wenn die Bäume Schatten geben. Wer beim Aufbau helfen will, kommt gern schon um 15 Uhr nach unten. Bis Samstag!',
                marks: [
                  ['wollten wir schon um 14 Uhr anfangen', 'trap'],
                  ['starten wir das Fest erst um 16 Uhr', 'answer'],
                  ['beim Aufbau helfen will, kommt gern schon um 15 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Um wie viel Uhr beginnt das Sommer-Hoffest am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 16 Uhr.' },
                  { key: 'b', label: 'b', text: 'Um 14 Uhr.' },
                  { key: 'c', label: 'c', text: 'Um 15 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ursprungsplan- & Aufbauzeit-Falle',
                  en: 'Original plan vs. helper setup-time trap',
                  ne: 'पहिलेको योजना र तयारी समयको जाल',
                },
                evidence: 'Deshalb starten wir das Fest erst um 16 Uhr, wenn die Bäume Schatten geben.',
                explain: {
                  en: '14:00 was the old plan (too hot in the courtyard) and 15:00 is only for helpers setting up. The party itself starts at 16:00.',
                  ne: '१४ बजे पहिलेको योजना थियो (धेरै घाम हुने भएकाले सारियो) र १५ बजे सामान मिलाउन सघाउनेहरूका लागि मात्र हो। खास भोज १६ बजे सुरु हुन्छ।',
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
          'Sie hören ein Gespräch zwischen Lakshmi und ihrem Nachbarn Marek. Sie hören den Text einmal. Wer übernimmt welche Aufgabe für das Sommer-Hoffest? Wählen Sie für die Aufgaben 6 bis 10 die passende Aufgabe a bis g. Eine Aufgabe passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Frau Yilmaz',
          options: [
            { key: 'a', label: 'a', text: 'Getränke und Eiswürfel besorgen' },
            { key: 'b', label: 'b', text: 'Bänke und Tische im Hof aufstellen' },
            { key: 'c', label: 'c', text: 'Eine Musik-Playlist vorbereiten' },
            { key: 'd', label: 'd', text: 'Plakate im Treppenhaus aufhängen' },
            { key: 'e', label: 'e', text: 'Den Grill sauber machen und anzünden' },
            { key: 'f', label: 'f', text: 'Einen großen Obstkuchen backen' },
            { key: 'g', label: 'g', text: 'Mülltonnen für Plastik und Papier beschriften' },
          ],
          answer: 'd',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Hi Lakshmi! Schön, dass du kurz Zeit hast. Wir müssen heute die Aufgabenliste für unser Sommer-Hoffest am Samstag fertig machen. Frau Yilmaz aus dem Erdgeschoss hat ja schon gestern die bunten Plakate gedruckt und überall im Treppenhaus aufgehängt.',
                marks: [
                  ['Frau Yilmaz', 'clue'],
                  ['die bunten Plakate gedruckt und überall im Treppenhaus aufgehängt', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Super, die Plakate sehen richtig toll aus! Und was macht Herr Schröder aus dem vierten Stock? Besorgt er wieder die Getränkekisten und Eiswürfel mit seinem Auto?',
                marks: [
                  ['Herr Schröder', 'clue'],
                  ['Besorgt er wieder die Getränkekisten und Eiswürfel', 'trap'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Leider nicht, sein Auto steht diese Woche in der Werkstatt. Dafür hat er mir heute Morgen versprochen, dass er den großen Grill aus dem Keller holt, ihn gründlich sauber macht und rechtzeitig anzündet.',
                marks: [
                  ['sein Auto steht diese Woche in der Werkstatt', 'clue'],
                  ['den großen Grill aus dem Keller holt, ihn gründlich sauber macht und rechtzeitig anzündet', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Klasse, Herr Schröder grillt sowieso am besten! Und Katja aus meiner Etage? Sie backt doch sonst immer so leckeren Obstkuchen für alle.',
                marks: [
                  ['Katja', 'clue'],
                  ['backt doch sonst immer so leckeren Obstkuchen', 'trap'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Stimmt, aber ihr Backofen ist vorgestern kaputtgegangen und der Techniker kommt erst Montag. Sie hat aber eine tolle Bluetooth-Box und bereitet stattdessen eine sommerliche Musik-Playlist für den Nachmittag vor.',
                marks: [
                  ['ihr Backofen ist vorgestern kaputtgegangen', 'trap'],
                  ['bereitet stattdessen eine sommerliche Musik-Playlist für den Nachmittag vor', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Gute Lösung! Dann brauchen wir aber noch jemanden mit Auto für die Getränke. Was ist mit Tariq? Wollte er nicht eigentlich die schweren Bänke und Tische im Hof aufstellen?',
                marks: [
                  ['Tariq', 'clue'],
                  ['die schweren Bänke und Tische im Hof aufstellen', 'trap'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Genau, das war erst der Plan, aber Tariq hat gerade angerufen und tauscht gern: Er fährt am Samstagvormittag mit seinem Kombi zum Markt und besorgt alle Getränke und Eiswürfel für uns.',
                marks: [
                  ['das war erst der Plan, aber Tariq hat gerade angerufen und tauscht gern', 'clue'],
                  ['besorgt alle Getränke und Eiswürfel für uns', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Perfekt! Und wer hilft uns bei Frau Richter aus dem ersten Stock? Sollen wir sie bitten, die Mülltonnen für Plastik und Papier ordentlich zu beschriften?',
                marks: [
                  ['Frau Richter', 'clue'],
                  ['die Mülltonnen für Plastik und Papier ordentlich zu beschriften', 'trap'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Ach, um die Schilder an den Mülltonnen kümmert sich schon unser Hausmeister Herr Koslowski am Freitag. Frau Richter hat sich riesig gefreut, dass sie für Katja einspringen darf – sie backt am Samstagmorgen einen großen Obstkuchen mit Äpfeln und Kirschen.',
                marks: [
                  ['Mülltonnen kümmert sich schon unser Hausmeister', 'trap'],
                  ['backt am Samstagmorgen einen großen Obstkuchen mit Äpfeln und Kirschen', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, das wird köstlich! Und wer stellt dann statt Tariq die Bänke und Tische im Hof auf? Da brauchen wir doch starke Arme.',
                marks: [
                  ['wer stellt dann statt Tariq die Bänke und Tische im Hof auf', 'clue'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Keine Sorge, David aus dem Dachgeschoss hat schon zugesagt! Er kommt um drei Uhr runter und stellt mit mir zusammen alle Bänke und Tische im Hof auf. Dann haben wir wirklich an alles gedacht!',
                marks: [
                  ['David aus dem Dachgeschoss', 'clue'],
                  ['stellt mit mir zusammen alle Bänke und Tische im Hof auf', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Herr Schröder',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke und Eiswürfel besorgen' },
                  { key: 'b', label: 'b', text: 'Bänke und Tische im Hof aufstellen' },
                  { key: 'c', label: 'c', text: 'Eine Musik-Playlist vorbereiten' },
                  { key: 'd', label: 'd', text: 'Plakate im Treppenhaus aufhängen' },
                  { key: 'e', label: 'e', text: 'Den Grill sauber machen und anzünden' },
                  { key: 'f', label: 'f', text: 'Einen großen Obstkuchen backen' },
                  { key: 'g', label: 'g', text: 'Mülltonnen für Plastik und Papier beschriften' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Gewohnheits-Falle (Auto in der Werkstatt)',
                  en: 'Usual-job trap (car is in repair shop)',
                  ne: 'सधैँ गर्ने कामको जाल (गाडी मर्मतमा छ)',
                },
                evidence: 'Dafür hat er mir heute Morgen versprochen, dass er den großen Grill aus dem Keller holt, ihn gründlich sauber macht und rechtzeitig anzündet.',
                explain: {
                  en: 'Herr Schröder usually buys drinks (a), but his car is in the repair shop. Instead, he cleans and lights the grill (e).',
                  ne: 'हेर श्रोडरले सधैँ पेय पदार्थ (a) ल्याए पनि अहिले गाडी वर्कसपमा छ। त्यसैले उनी ग्रिल सफा गरेर बाल्छन् (e)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Katja',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke und Eiswürfel besorgen' },
                  { key: 'b', label: 'b', text: 'Bänke und Tische im Hof aufstellen' },
                  { key: 'c', label: 'c', text: 'Eine Musik-Playlist vorbereiten' },
                  { key: 'd', label: 'd', text: 'Plakate im Treppenhaus aufhängen' },
                  { key: 'e', label: 'e', text: 'Den Grill sauber machen und anzünden' },
                  { key: 'f', label: 'f', text: 'Einen großen Obstkuchen backen' },
                  { key: 'g', label: 'g', text: 'Mülltonnen für Plastik und Papier beschriften' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Defekt- & „stattdessen“-Falle',
                  en: 'Broken-oven & "instead" trap',
                  ne: 'ओभन बिग्रेको र "stattdessen" को जाल',
                },
                evidence: 'Sie hat aber eine tolle Bluetooth-Box und bereitet stattdessen eine sommerliche Musik-Playlist für den Nachmittag vor.',
                explain: {
                  en: 'Katja usually bakes fruit cake (f), but her oven broke. Instead, she prepares a summer music playlist (c).',
                  ne: 'काट्याको ओभन बिग्रेकाले यसपालि केक (f) बनाउँदिनन्। त्यसको सट्टा उनी म्युजिक प्लेलिस्ट बनाउँछिन् (c)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Tariq',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke und Eiswürfel besorgen' },
                  { key: 'b', label: 'b', text: 'Bänke und Tische im Hof aufstellen' },
                  { key: 'c', label: 'c', text: 'Eine Musik-Playlist vorbereiten' },
                  { key: 'd', label: 'd', text: 'Plakate im Treppenhaus aufhängen' },
                  { key: 'e', label: 'e', text: 'Den Grill sauber machen und anzünden' },
                  { key: 'f', label: 'f', text: 'Einen großen Obstkuchen backen' },
                  { key: 'g', label: 'g', text: 'Mülltonnen für Plastik und Papier beschriften' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Aufgabentausch-Falle („erst der Plan, aber …“)',
                  en: 'Swapped-task trap ("initial plan, but...")',
                  ne: 'काम साटिएको जाल',
                },
                evidence: 'Er fährt am Samstagvormittag mit seinem Kombi zum Markt und besorgt alle Getränke und Eiswürfel für uns.',
                explain: {
                  en: 'Setting up tables (b) was only Tariq’s first plan. Because he has a station wagon, he swaps and picks up all drinks and ice cubes (a).',
                  ne: 'टेबल–बेन्च मिलाउने (b) त तारिकको सुरुको योजना मात्र थियो। गाडी भएकाले उनले काम साटेर पेय पदार्थ र आइसक्युब ल्याउँछन् (a)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Frau Richter',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke und Eiswürfel besorgen' },
                  { key: 'b', label: 'b', text: 'Bänke und Tische im Hof aufstellen' },
                  { key: 'c', label: 'c', text: 'Eine Musik-Playlist vorbereiten' },
                  { key: 'd', label: 'd', text: 'Plakate im Treppenhaus aufhängen' },
                  { key: 'e', label: 'e', text: 'Den Grill sauber machen und anzünden' },
                  { key: 'f', label: 'f', text: 'Einen großen Obstkuchen backen' },
                  { key: 'g', label: 'g', text: 'Mülltonnen für Plastik und Papier beschriften' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Einspring-Falle (Hausmeister macht Tonnen)',
                  en: 'Substitute-baker & janitor distractor trap',
                  ne: 'अर्कोको काम सघाउने र हाउसमाइस्टरको जाल',
                },
                evidence: 'Frau Richter hat sich riesig gefreut, dass sie für Katja einspringen darf – sie backt am Samstagmorgen einen großen Obstkuchen mit Äpfeln und Kirschen.',
                explain: {
                  en: 'The janitor already labels the trash bins (g). Frau Richter happily steps in for Katja and bakes a large fruit cake (f).',
                  ne: 'फोहोरको डब्बामा नाम टाँस्ने काम (g) त हाउसमाइस्टरले नै गर्छन्। फ्राउ रिख्टर काट्याको सट्टा ठूलो फलफूल केक बनाउँछिन् (f)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'David',
                options: [
                  { key: 'a', label: 'a', text: 'Getränke und Eiswürfel besorgen' },
                  { key: 'b', label: 'b', text: 'Bänke und Tische im Hof aufstellen' },
                  { key: 'c', label: 'c', text: 'Eine Musik-Playlist vorbereiten' },
                  { key: 'd', label: 'd', text: 'Plakate im Treppenhaus aufhängen' },
                  { key: 'e', label: 'e', text: 'Den Grill sauber machen und anzünden' },
                  { key: 'f', label: 'f', text: 'Einen großen Obstkuchen backen' },
                  { key: 'g', label: 'g', text: 'Mülltonnen für Plastik und Papier beschriften' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schluss-Info nach Tausch',
                  en: 'Final-turn replacement assignment',
                  ne: 'अन्तिम वाक्यमा पक्का भएको काम',
                },
                evidence: 'Er kommt um drei Uhr runter und stellt mit mir zusammen alle Bänke und Tische im Hof auf.',
                explain: {
                  en: 'David takes over Tariq’s old job and sets up all the benches and tables in the courtyard with Marek (b).',
                  ne: 'डेभिडले तारिकको पुरानो काम जिम्मा लिन्छन् र मारेकसँग मिलेर चोकमा सबै बेन्च र टेबल मिलाउँछन् (b)।',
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
                de: 'Oh nein, Leon! Die Wohnungstür ist gerade zugefallen und mein Schlüssel liegt drinnen auf dem Küchentisch. Muss ich jetzt den teuren Schlüsseldienst rufen?',
                marks: [
                  ['teuren Schlüsseldienst rufen', 'trap'],
                ],
              },
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Warte erst mal ab! Ein Schlüsseldienst kostet am Abend schnell über hundert Euro. Wann kommt denn deine Mitbewohnerin aus dem Büro zurück?',
                marks: [
                  ['Wann kommt denn deine Mitbewohnerin aus dem Büro zurück?', 'trap'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Sie ist leider bis Sonntag bei ihren Eltern in München. Aber Moment – ich habe doch letzten Monat einen Ersatzschlüssel bei Frau Braun im Erdgeschoss gelassen!',
                marks: [
                  ['bis Sonntag bei ihren Eltern in München', 'clue'],
                  ['einen Ersatzschlüssel bei Frau Braun im Erdgeschoss gelassen', 'answer'],
                ],
              },
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Super, in ihrem Wohnzimmer brennt noch Licht! Komm, wir klingeln gleich unten bei Frau Braun und holen den Schlüssel.',
                marks: [
                  ['klingeln gleich unten bei Frau Braun und holen den Schlüssel', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie kommt Hannah heute Abend wieder in ihre Wohnung?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie ruft den Schlüsseldienst an.' },
                  { key: 'b', label: 'b', text: 'Sie holt ihren Ersatzschlüssel bei einer Nachbarin.' },
                  { key: 'c', label: 'c', text: 'Sie wartet auf ihre Mitbewohnerin.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Lösungs-Wende (Schlüsseldienst → Nachbarin)',
                  en: 'Problem-solving pivot trap',
                  ne: 'अन्तिम उपाय बदलिने जाल',
                },
                evidence: 'Komm, wir klingeln gleich unten bei Frau Braun und holen den Schlüssel.',
                explain: {
                  en: 'The locksmith is too expensive and her roommate is in Munich until Sunday. Hannah remembers she left a spare key with neighbor Frau Braun downstairs (b).',
                  ne: 'चाबी बनाउने मान्छे धेरै महँगो पर्छ र रुममेट आइतबारसम्म म्युनिखमा छिन्। अन्त्यमा तलकी छिमेकी फ्राउ ब्राउनसँग राखेको अतिरिक्त चाबी लिने पक्का हुन्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Frau Özkan',
                gender: 'female',
                de: 'Entschuldigung, Herr Brandt, Sie kennen sich hier im Hof doch gut aus. Ich habe dieses leere Marmeladenglas – werfe ich das in die gelbe Tonne oder in den schwarzen Restmüll?',
                marks: [
                  ['in die gelbe Tonne', 'trap'],
                  ['in den schwarzen Restmüll', 'trap'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Beides nicht für das Glas! Nur der Metalldeckel kommt hier in die gelbe Tonne für Verpackungen.',
                marks: [
                  ['Beides nicht für das Glas!', 'clue'],
                  ['Nur der Metalldeckel kommt hier in die gelbe Tonne', 'trap'],
                ],
              },
              {
                speaker: 'Frau Özkan',
                gender: 'female',
                de: 'Aha, gut, dass ich frage! Und wohin gehört dann das Glas selbst?',
                marks: [
                  ['wohin gehört dann das Glas selbst?', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Das leere Glas bringen Sie bitte zum großen Altglas-Container draußen an der Straßenecke. Da wirft man Weißglas und Buntglas getrennt ein.',
                marks: [
                  ['zum großen Altglas-Container draußen an der Straßenecke', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wohin gehört das leere Marmeladenglas?',
                options: [
                  { key: 'a', label: 'a', text: 'In die gelbe Tonne im Hof.' },
                  { key: 'b', label: 'b', text: 'In den schwarzen Restmüll.' },
                  { key: 'c', label: 'c', text: 'In den Altglas-Container an der Ecke.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Deckel-vs.-Glas-Falle',
                  en: 'Lid vs. jar bin trap',
                  ne: 'बिर्को र सिसाको भाँडो छुट्ट्याउने जाल',
                },
                evidence: 'Das leere Glas bringen Sie bitte zum großen Altglas-Container draußen an der Straßenecke.',
                explain: {
                  en: 'Only the metal lid goes in the yellow bin, and black residual waste is wrong. The glass jar itself goes into the glass recycling container on the street corner (c).',
                  ne: 'पहेँलो डब्बामा धातुको बिर्को मात्र हाल्ने हो र कालो डब्बामा सिसा हाल्न मिल्दैन। खाली सिसाको भाँडो चोकको कुनामा रहेको Altglas कन्टेनरमा हाल्नुपर्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Sven',
                gender: 'male',
                de: 'Hi Lakshmi! Hast du schon gesehen, wann du diese Woche die Waschmaschine im Keller benutzen kannst? Am Mittwochnachmittag wäscht ja immer Familie Bauer.',
                marks: [
                  ['Am Mittwochnachmittag wäscht ja immer Familie Bauer', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, das habe ich auf dem Plan gelesen. Ich wollte mich erst für Donnerstagabend eintragen, aber da habe ich jetzt meinen Sprachkurs bis halb neun.',
                marks: [
                  ['erst für Donnerstagabend eintragen', 'trap'],
                  ['habe ich jetzt meinen Sprachkurs', 'clue'],
                ],
              },
              {
                speaker: 'Sven',
                gender: 'male',
                de: 'Schau mal ganz oben auf der Liste: Dienstagvormittag von neun bis zwölf Uhr ist noch komplett frei!',
                marks: [
                  ['Dienstagvormittag von neun bis zwölf Uhr ist noch komplett frei!', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh super, am Dienstag fängt mein Unterricht erst um eins an! Dann schreibe ich sofort meinen Namen für Dienstagvormittag ein.',
                marks: [
                  ['schreibe ich sofort meinen Namen für Dienstagvormittag ein', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wann wäscht Lakshmi diese Woche ihre Wäsche im Keller?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstagvormittag.' },
                  { key: 'b', label: 'b', text: 'Am Mittwochnachmittag.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstagabend.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Belegt- & Kurskonflikt-Falle',
                  en: 'Booked slot & class conflict trap',
                  ne: 'अर्कैको पालो र क्लासको समय जुध्ने जाल',
                },
                evidence: 'Dann schreibe ich sofort meinen Namen für Dienstagvormittag ein.',
                explain: {
                  en: 'Wednesday afternoon is taken by the Bauer family and Thursday evening clashes with her language class. Tuesday morning is free before her 1 p.m. lesson (a).',
                  ne: 'बुधबार दिउँसो बाउर परिवारको पालो छ र बिहीबार बेलुका उनको भाषा क्लास छ। मङ्गलबार बिहान खाली भएकाले त्यही समय लेख्छिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Guten Tag, Herr Polat! Haben Sie den Wetterbericht für unser Hoffest am Samstag gesehen? Vielleicht gibt es abends einen kurzen Schauer. Müssen wir das Fest dann absagen?',
                marks: [
                  ['das Fest dann absagen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Polat',
                gender: 'male',
                de: 'Auf keinen Fall absagen! Wir haben uns alle so darauf gefreut. Wir könnten doch zur Not im großen Hobbykeller feiern, oder?',
                marks: [
                  ['Auf keinen Fall absagen!', 'clue'],
                  ['im großen Hobbykeller feiern', 'trap'],
                ],
              },
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Hm, im Keller ist es für dreißig Personen leider viel zu eng und stickig. Aber mein Bruder vom Sportverein kann uns zwei große weiße Partyzelte ausleihen!',
                marks: [
                  ['im Keller ist es für dreißig Personen leider viel zu eng', 'clue'],
                  ['zwei große weiße Partyzelte ausleihen', 'answer'],
                ],
              },
              {
                speaker: 'Herr Polat',
                gender: 'male',
                de: 'Perfekt! Dann stellen wir einfach die zwei Zelte im Hof auf und bleiben alle trocken draußen.',
                marks: [
                  ['stellen wir einfach die zwei Zelte im Hof auf', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was machen die Nachbarn, wenn es beim Hoffest kurz regnet?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie feiern im großen Kellerraum.' },
                  { key: 'b', label: 'b', text: 'Sie sagen das Fest ab.' },
                  { key: 'c', label: 'c', text: 'Sie stellen Zelte im Hof auf.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Drei-Ideen-Auswahl-Falle',
                  en: 'Three-option elimination trap',
                  ne: 'तीन विकल्पबाट अन्तिम छनोटको जाल',
                },
                evidence: 'Dann stellen wir einfach die zwei Zelte im Hof auf und bleiben alle trocken draußen.',
                explain: {
                  en: 'They refuse to cancel and decide the cellar is too cramped for 30 people. Instead, they borrow and set up two party tents in the courtyard (c).',
                  ne: 'उनीहरू भोज रद्द गर्दैनन् र ३० जनाका लागि बेस्मेन्ट साँघुरो हुन्छ। त्यसैले चोकमै दुइटा ठूला पाल टाँग्ने निधो गर्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Mina',
                gender: 'female',
                de: 'Hey Jan, unsere Nachbarin Frau Wagner fährt doch morgen für eine Woche zu ihrer Tochter. Hilfst du ihr wieder und trägst ihre Einkäufe hoch?',
                marks: [
                  ['trägst ihre Einkäufe hoch', 'trap'],
                ],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Sie ist ja gar nicht da, also braucht sie diese Woche keine Einkäufe! Und ihre Pakete nimmt schon der Kiosk unten im Haus an.',
                marks: [
                  ['braucht sie diese Woche keine Einkäufe!', 'trap'],
                  ['Pakete nimmt schon der Kiosk unten im Haus an', 'trap'],
                ],
              },
              {
                speaker: 'Mina',
                gender: 'female',
                de: 'Ach stimmt! Wofür hat sie dir dann heute früh ihren Balkonschlüssel gegeben?',
                marks: [
                  ['ihren Balkonschlüssel gegeben', 'clue'],
                ],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Weil es so heiß ist, gieße ich jeden zweiten Abend ihre vielen Blumen und Tomaten auf dem Balkon. Das dauert nur fünf Minuten.',
                marks: [
                  ['gieße ich jeden zweiten Abend ihre vielen Blumen und Tomaten auf dem Balkon', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wobei hilft Jan seiner Nachbarin Frau Wagner in dieser Woche?',
                options: [
                  { key: 'a', label: 'a', text: 'Er trägt ihre Einkäufe in die Wohnung.' },
                  { key: 'b', label: 'b', text: 'Er gießt ihre Pflanzen auf dem Balkon.' },
                  { key: 'c', label: 'c', text: 'Er nimmt ihre Pakete an.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Aufgaben-Ausschluss-Falle',
                  en: 'Excluded-favors trap',
                  ne: 'नपर्ने काम हटाउने जाल',
                },
                evidence: 'Weil es so heiß ist, gieße ich jeden zweiten Abend ihre vielen Blumen und Tomaten auf dem Balkon.',
                explain: {
                  en: 'Frau Wagner is away so she needs no groceries, and the downstairs shop takes her parcels. Jan waters her flowers and tomato plants on the balcony (b).',
                  ne: 'फ्राउ वाग्नर घरमा नभएकाले सामान बोक्नुपर्दैन र पार्सल त तलको पसलले लिन्छ। यानले चाहिँ बार्दलीका फूल र बिरुवामा पानी हालिदिन्छन् (b)।',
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
          'Sie hören ein Radiointerview mit Katrin Baumgartner über die Nachbarschafts-Plattform „Hallo Nachbar!“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Katrin Baumgartner organisiert seit zwei Jahren die Plattform „Hallo Nachbar!“.',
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
                de: 'Willkommen bei Radio Nachbarschaft! Immer mehr Menschen in großen Städten kennen ihre Nachbarn gar nicht mehr. Genau das will Katrin Baumgartner ändern – sie organisiert seit zwei Jahren die kostenlose Plattform „Hallo Nachbar!“. Frau Baumgartner, kostet die Anmeldung wirklich gar nichts, oder zahlen die Mitglieder später fünf Euro im Monat?',
                marks: [
                  ['seit zwei Jahren', 'clue'],
                  ['zahlen die Mitglieder später fünf Euro im Monat', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Baumgartner',
                gender: 'female',
                de: 'Hallo zusammen! Für alle privaten Nachbarinnen und Nachbarn ist „Hallo Nachbar!“ komplett kostenlos, auch dauerhaft. Nur kleine Geschäfte oder Handwerker aus dem Viertel, die bei uns Werbung schalten, zahlen einen kleinen Monatsbeitrag von fünf Euro.',
                marks: [
                  ['Für alle privaten Nachbarinnen und Nachbarn ist „Hallo Nachbar!“ komplett kostenlos', 'answer'],
                  ['kleinen Monatsbeitrag von fünf Euro', 'trap'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das ist wirklich fair! Wobei helfen sich die Leute auf Ihrer Plattform denn am häufigsten? Geht es meistens um Kinderbetreuung?',
                marks: [
                  ['Wobei helfen sich die Leute auf Ihrer Plattform denn am häufigsten?', 'clue'],
                  ['Kinderbetreuung', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Baumgartner',
                gender: 'female',
                de: 'Babysitten kommt ab und zu vor, aber ganz klar auf Platz eins stehen zwei andere Dinge: Am häufigsten fragen Nachbarn nach Werkzeug – zum Beispiel einer Bohrmaschine oder Leiter – oder sie suchen kurz Hilfe beim Tragen von schweren Möbeln und Kisten.',
                marks: [
                  ['Babysitten kommt ab und zu vor', 'trap'],
                  ['Am häufigsten fragen Nachbarn nach Werkzeug – zum Beispiel einer Bohrmaschine oder Leiter – oder sie suchen kurz Hilfe beim Tragen von schweren Möbeln und Kisten.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und wer meldet sich eigentlich bei Ihnen an? Sind das fast nur ältere Menschen und Rentner, die viel Zeit haben?',
                marks: [
                  ['fast nur ältere Menschen und Rentner', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Baumgartner',
                gender: 'female',
                de: 'Nein, überhaupt nicht! Das überrascht viele. Ungefähr die Hälfte unserer Mitglieder sind tatsächlich junge Leute, Studierende und junge Familien, die neu in die Stadt gezogen sind und Kontakte suchen. Und die andere Hälfte sind Berufstätige und Seniorinnen und Senioren.',
                marks: [
                  ['Nein, überhaupt nicht!', 'clue'],
                  ['Ungefähr die Hälfte unserer Mitglieder sind tatsächlich junge Leute, Studierende und junge Familien', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Manche haben ja ein bisschen Angst, einfach fremde Leute in die Wohnung zu lassen. Wie sorgen Sie für Sicherheit?',
                marks: [
                  ['Wie sorgen Sie für Sicherheit?', 'clue'],
                ],
              },
              {
                speaker: 'Katrin Baumgartner',
                gender: 'female',
                de: 'Zuerst prüfen wir per Brief, ob die Adresse im Stadtteil wirklich stimmt. Außerdem muss niemand sofort seine Telefonnummer teilen: Vor dem ersten Treffen kann man ganz in Ruhe über den geschützten Chat in unserer App miteinander schreiben und sich kennenlernen.',
                marks: [
                  ['Vor dem ersten Treffen kann man ganz in Ruhe über den geschützten Chat in unserer App miteinander schreiben', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Noch eine letzte Frage: Treffen sich die Mitglieder nur zu zweit, oder machen Sie auch gemeinsame Abende in einem Restaurant?',
                marks: [
                  ['gemeinsame Abende in einem Restaurant', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Baumgartner',
                gender: 'female',
                de: 'In ein Restaurant gehen wir nicht, das wäre für manche zu teuer. Stattdessen organisieren wir einmal im Monat an einem Sonntagnachmittag ein offenes Nachbarschafts-Café in einem anderen Innenhof – jeder bringt einfach eine Kanne Kaffee oder ein Stück Kuchen mit, und alle sitzen kostenlos zusammen.',
                marks: [
                  ['In ein Restaurant gehen wir nicht', 'answer'],
                  ['einmal im Monat an einem Sonntagnachmittag ein offenes Nachbarschafts-Café in einem anderen Innenhof', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Private Nachbarn müssen für „Hallo Nachbar!“ fünf Euro im Monat bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zielgruppen-Falle (Privatpersonen vs. Geschäfte)',
                  en: 'Who-pays swap trap (residents vs. local shops)',
                  ne: 'कसले पैसा तिर्ने भन्ने साटिने जाल',
                },
                evidence: 'Für alle privaten Nachbarinnen und Nachbarn ist „Hallo Nachbar!“ komplett kostenlos, auch dauerhaft.',
                explain: {
                  en: 'Private neighbors pay nothing at all ("komplett kostenlos"). Only local shops or tradespeople who place ads pay 5 euros a month.',
                  ne: 'साधारण छिमेकीहरूका लागि यो पूरै निःशुल्क छ ("komplett kostenlos")। महिनाको ५ युरो त विज्ञापन राख्ने पसल र मिस्त्रीले मात्र तिर्छन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Nachbarn fragen am meisten nach Werkzeug oder Hilfe beim Tragen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ranking-Prüfung („auf Platz eins“)',
                  en: 'Top-request confirmation check',
                  ne: 'सबैभन्दा बढी माग हुने कामको जाँच',
                },
                evidence: 'Am häufigsten fragen Nachbarn nach Werkzeug – zum Beispiel einer Bohrmaschine oder Leiter – oder sie suchen kurz Hilfe beim Tragen von schweren Möbeln und Kisten.',
                explain: {
                  en: 'Katrin says babysitting happens sometimes, while borrowing tools ("Werkzeug") and help carrying heavy items ("Hilfe beim Tragen") are clearly number one.',
                  ne: 'क्याट्रिनले बच्चा हेर्ने काम कहिलेकाहीँ मात्र हुने तर औजार ("Werkzeug") र भारी सामान बोक्न सहयोग ("Hilfe beim Tragen") सबैभन्दा बढी माग हुने बताउँछिन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Bei der Plattform sind fast nur ältere Menschen angemeldet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verneinungs-Korrektur („überhaupt nicht“)',
                  en: 'Direct stereotype rejection trap',
                  ne: 'गलत धारणा खण्डनको जाल',
                },
                evidence: 'Ungefähr die Hälfte unserer Mitglieder sind tatsächlich junge Leute, Studierende und junge Familien, die neu in die Stadt gezogen sind und Kontakte suchen.',
                explain: {
                  en: 'Katrin directly rejects that guess ("Nein, überhaupt nicht!"). About half of the members are young people, students, and young families.',
                  ne: 'क्याट्रिनले यो अनुमान सिधै अस्वीकार गर्छिन् ("Nein, überhaupt nicht!")। झन्डै आधा सदस्य युवा, विद्यार्थी र नयाँ परिवार हुन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Man kann vor dem ersten persönlichen Treffen in der App chatten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase („über den Chat schreiben“ = „chatten“)',
                  en: 'App-chat safety paraphrase',
                  ne: 'एप च्याटबारे समानार्थी मिलान',
                },
                evidence: 'Vor dem ersten Treffen kann man ganz in Ruhe über den geschützten Chat in unserer App miteinander schreiben und sich kennenlernen.',
                explain: {
                  en: 'You do not have to share your phone number right away — you can message each other calmly in the app’s private chat before meeting.',
                  ne: 'तुरुन्तै फोन नम्बर दिनु पर्दैन — भेट्नुअघि एपको सुरक्षित च्याटमा आरामसँग कुरा गर्न मिल्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Einmal im Monat lädt „Hallo Nachbar!“ zu einem Abendessen im Restaurant ein.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Orts-Korrektur (Restaurant → Innenhof)',
                  en: 'Venue rejection trap (restaurant vs. courtyard)',
                  ne: 'ठाउँ बदलिएको जाल (रेस्टुरेन्ट होइन, चोक)',
                },
                evidence: 'In ein Restaurant gehen wir nicht, das wäre für manche zu teuer.',
                explain: {
                  en: 'Katrin explicitly rules out restaurants as too expensive; instead they host a free monthly Sunday afternoon café in a different courtyard.',
                  ne: 'रेस्टुरेन्ट महँगो हुने भएकाले त्यहाँ नजाने ("In ein Restaurant gehen wir nicht") बरु महिनामा एक पटक चोकमा निःशुल्क कफी–केक भेटघाट राख्ने बताउँछिन्। त्यसैले Falsch हो।',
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
          prompt: 'In welcher Stadt wohnt Lakshmi jetzt?',
          options: [
            { key: 'a', label: 'a', text: 'In Nürnberg.' },
            { key: 'b', label: 'b', text: 'In München.' },
            { key: 'c', label: 'c', text: 'In Stuttgart.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein neues Haus in Nürnberg – vier Tonnen, ein Schlüssel und nette Nachbarn',
            subhead: 'Nachbarschaftsblog „Tür an Tür“ · von Lakshmi Shrestha · 22. Juni',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi Shrestha, 20 Jahre alt, komme aus Kathmandu und lebe seit acht Monaten in einer kleinen Zweizimmer-WG in Nürnberg. In meiner ersten Woche im Haus war ich ehrlich gesagt ziemlich unsicher, aber nicht wegen der deutschen Sprache. Mich haben die vier verschiedenen Mülltonnen im Hinterhof nervös gemacht, weil ich die Regeln zur Mülltrennung noch nicht genau kannte und nichts falsch einwerfen wollte.',
                marks: [
                  ['in Nürnberg', 'clue'],
                  ['nicht wegen der deutschen Sprache', 'trap'],
                  ['weil ich die Regeln zur Mülltrennung noch nicht genau kannte', 'answer'],
                ],
              },
              {
                de: 'Schon im zweiten Monat ist mir etwas richtig Peinliches passiert: Ich wollte nur kurz den Biomüll runterbringen, da fiel hinter mir die Wohnungstür ins Schloss – ohne Schlüssel und ohne Handy! Zuerst dachte ich, ich muss den Schlüsseldienst rufen und mindestens 120 Euro bezahlen. Zum Glück wohnt meine Nachbarin Sabine direkt im zweiten Stock unter mir, und ich hatte ihr nach dem Einzug einen Ersatzschlüssel gegeben. Nach zwei Minuten war ich wieder in meiner Küche!',
                marks: [
                  ['den Schlüsseldienst rufen und mindestens 120 Euro bezahlen', 'trap'],
                  ['meine Nachbarin Sabine direkt im zweiten Stock unter mir, und ich hatte ihr nach dem Einzug einen Ersatzschlüssel gegeben', 'answer'],
                ],
              },
              {
                de: 'Sehr hilfreich in unserem Haus ist auch unser Hausmeister, Herr Koslowski. Am Montag zieht er immer früh morgens die Mülltonnen an die Straße, und am Mittwoch pflegt er den Rasen im Innenhof. Wenn im Haus eine Lampe kaputt ist oder die Heizung klopft, gehe ich immer am Dienstagvormittag zu ihm: Dann hat er nämlich von neun bis elf Uhr seine feste Sprechstunde im kleinen Büro im Erdgeschoss.',
                marks: [
                  ['Am Montag zieht er immer früh morgens die Mülltonnen an die Straße', 'trap'],
                  ['am Mittwoch pflegt er den Rasen im Innenhof', 'trap'],
                  ['am Dienstagvormittag zu ihm: Dann hat er nämlich von neun bis elf Uhr seine feste Sprechstunde im kleinen Büro im Erdgeschoss', 'answer'],
                ],
              },
              {
                de: 'Mein schönstes Erlebnis war letzte Woche unser erstes großes Sommer-Hoffest im Hinterhof. Ich dachte erst, dass vielleicht nur fünf oder sechs Leute aus dem Haus kurz vorbeikommen. Überrascht hat mich dann total, dass fast dreißig Nachbarinnen und Nachbarn aus acht verschiedenen Ländern da waren und wir zusammen Gemüse gegrillt, nepalesische Momos probiert und bis abends gelacht haben.',
                marks: [
                  ['dachte erst, dass vielleicht nur fünf oder sechs Leute aus dem Haus kurz vorbeikommen', 'trap'],
                  ['dass fast dreißig Nachbarinnen und Nachbarn aus acht verschiedenen Ländern da waren und wir zusammen Gemüse gegrillt, nepalesische Momos probiert und bis abends gelacht haben', 'answer'],
                ],
              },
              {
                de: 'Jetzt fühle ich mich in der Kastanienallee 24 wirklich zu Hause. Für nächsten Monat habe ich zusammen mit Sabine sogar schon eine neue Idee geplant: Wir möchten unten neben den Briefkästen ein kleines Tauschregal für Bücher aufstellen, damit jeder im Haus gelesene Romane oder Sprachbücher kostenlos tauschen kann. Herr Koslowski hat gestern schon Ja gesagt!',
                marks: [
                  ['unten neben den Briefkästen ein kleines Tauschregal für Bücher aufstellen', 'answer'],
                  ['kostenlos tauschen kann', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum war Lakshmi in ihrer ersten Woche im Haus unsicher?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie noch kein Deutsch sprechen konnte.' },
              { key: 'b', label: 'b', text: 'Weil ihre Wohnung im Hinterhof zu laut war.' },
              { key: 'c', label: 'c', text: 'Weil sie sich mit den Regeln zur Mülltrennung nicht gut auskannte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinungs-Falle („nicht wegen der deutschen Sprache“)',
              en: 'Negated-reason trap ("not because of German")',
              ne: '"जर्मन भाषाले होइन" भन्ने नकार जाल',
            },
            evidence: 'Mich haben die vier verschiedenen Mülltonnen im Hinterhof nervös gemacht, weil ich die Regeln zur Mülltrennung noch nicht genau kannte und nichts falsch einwerfen wollte.',
            explain: {
              en: 'She clearly rules out language ("nicht wegen der deutschen Sprache"). What made her nervous were the four bins because she did not yet know the waste-sorting rules well (c).',
              ne: 'उनले भाषाका कारण होइन ("nicht wegen der deutschen Sprache") भनेर स्पष्ट लेखेकी छन्। फोहोर छुट्ट्याउने नियम राम्ररी थाहा नभएकाले उनलाई अलमल लागेको थियो (c)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wer hat Lakshmi geholfen, als ihre Wohnungstür zugefallen ist?',
            options: [
              { key: 'a', label: 'a', text: 'Ihre Nachbarin aus dem zweiten Stock.' },
              { key: 'b', label: 'b', text: 'Ein Mitarbeiter vom Schlüsseldienst.' },
              { key: 'c', label: 'c', text: 'Der Hausmeister Herr Koslowski.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Befürchtungs-Falle („Zuerst dachte ich“)',
              en: 'Feared-option vs. real-helper trap',
              ne: 'पहिलेको डर र खास सहयोगीको जाल',
            },
            evidence: 'Zum Glück wohnt meine Nachbarin Sabine direkt im zweiten Stock unter mir, und ich hatte ihr nach dem Einzug einen Ersatzschlüssel gegeben.',
            explain: {
              en: 'She only feared calling the locksmith (120 €). Luckily her 2nd-floor neighbor Sabine had her spare key and let her right back in (a).',
              ne: 'चाबी बनाउने मान्छे बोलाउनुपर्ला भन्ने डर मात्र थियो। भाग्यवश दोस्रो तलाकी छिमेकी सबिनेसँग उनको अतिरिक्त चाबी थियो (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was macht der Hausmeister Herr Koslowski immer am Dienstagvormittag?',
            options: [
              { key: 'a', label: 'a', text: 'Er stellt die Mülltonnen an die Straße.' },
              { key: 'b', label: 'b', text: 'Er ist in seiner Sprechstunde im Büro im Erdgeschoss.' },
              { key: 'c', label: 'c', text: 'Er mäht und pflegt den Rasen im Innenhof.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wochentag-Verwechslung (Montag / Dienstag / Mittwoch)',
              en: 'Weekday-task swap trap',
              ne: 'बार अनुसार काम झुक्किने जाल',
            },
            evidence: 'gehe ich immer am Dienstagvormittag zu ihm: Dann hat er nämlich von neun bis elf Uhr seine feste Sprechstunde im kleinen Büro im Erdgeschoss.',
            explain: {
              en: 'Bins are on Monday and courtyard lawn care is on Wednesday. On Tuesday mornings (9:00–11:00) he holds regular office hours on the ground floor (b).',
              ne: 'फोहोरको डब्बा सोमबार र चोकको घाँस काट्ने काम बुधबार हो। मङ्गलबार बिहान ९ देखि ११ बजे उनी भुइँतलाको सानो अफिसमा भेटिन्छन् (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was hat Lakshmi beim Sommer-Hoffest besonders überrascht?',
            options: [
              { key: 'a', label: 'a', text: 'Dass nur fünf oder sechs Nachbarn Zeit hatten.' },
              { key: 'b', label: 'b', text: 'Dass das Fest wegen Regen im Treppenhaus war.' },
              { key: 'c', label: 'c', text: 'Dass so viele Nachbarn aus verschiedenen Ländern zusammen gefeiert haben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Erwartung-vs.-Wirklichkeit-Falle',
              en: 'Initial guess vs. real surprise trap',
              ne: 'अनुमान र वास्तविकताको जाल',
            },
            evidence: 'Überrascht hat mich dann total, dass fast dreißig Nachbarinnen und Nachbarn aus acht verschiedenen Ländern da waren und wir zusammen Gemüse gegrillt, nepalesische Momos probiert und bis abends gelacht haben.',
            explain: {
              en: 'She first guessed only 5 or 6 people would show up, so she was thrilled that nearly 30 neighbors from 8 countries came and cooked together (c).',
              ne: 'सुरुमा ५–६ जना मात्र आउलान् भन्ने सोचेकी थिइन्, तर ८ देशका झन्डै ३० छिमेकी जम्मा भएर सँगै पकाएर रमाइलो गर्दा उनी छक्क परिन् (c)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was möchte Lakshmi nächsten Monat im Haus organisieren?',
            options: [
              { key: 'a', label: 'a', text: 'Ein kostenloses Tauschregal für Bücher.' },
              { key: 'b', label: 'b', text: 'Einen Sprachkurs für neue Nachbarn.' },
              { key: 'c', label: 'c', text: 'Neue Briefkästen neben der Haustür.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wort-Falle („Briefkästen“ & „Sprachbücher“)',
              en: 'Nearby-noun trap ("mailboxes" & "language books")',
              ne: 'नजिकैको शब्द ("Briefkästen" र "Sprachbücher") को जाल',
            },
            evidence: 'Wir möchten unten neben den Briefkästen ein kleines Tauschregal für Bücher aufstellen, damit jeder im Haus gelesene Romane oder Sprachbücher kostenlos tauschen kann.',
            explain: {
              en: 'The mailboxes are just the spot where the shelf will stand, and language books are items to swap. Her plan is a free book-swap shelf ("Tauschregal für Bücher") (a).',
              ne: 'मेलबक्स ("Briefkästen") त र्‍याक राख्ने ठाउँ मात्र हो। उनको योजना किताब निःशुल्क साटासाट गर्ने सानो र्‍याक ("Tauschregal für Bücher") राख्ने हो (a)।',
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
          'Lesen Sie die Informationstafel im Treppenhaus „Birkenweg 11“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Ab wann gilt im Haus am Abend die Nachtruhe?',
          options: [
            { key: 'a', label: 'a', text: 'Ab 20:00 Uhr.' },
            { key: 'b', label: 'b', text: 'Ab 22:00 Uhr.' },
            { key: 'c', label: 'c', text: 'Ab 23:00 Uhr.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Hausordnung & Service-Tafel · Wohnanlage Birkenweg 11',
            subhead: 'Hausverwaltung Südwest · Stand: Mai · Gilt für alle Mieterinnen und Mieter',
            paragraphs: [
              {
                de: '1. Ruhezeiten im Haus: Bitte nehmen Sie Rücksicht auf Ihre Nachbarn. Die Mittagsruhe gilt werktags von 13:00 bis 15:00 Uhr, die Nachtruhe jeden Tag von 22:00 bis 6:00 Uhr morgens. An Sonn- und Feiertagen ist ganztägig Ruhezeit – lautes Bohren, Hämmern und Staubsaugen sind dann verboten.',
                marks: [
                  ['Nachtruhe jeden Tag von 22:00 bis 6:00 Uhr morgens', 'clue'],
                  ['An Sonn- und Feiertagen ist ganztägig Ruhezeit', 'clue'],
                ],
              },
              {
                de: '2. Hausmeister & Reparaturen: Unser Hausmeister Herr Dietrich ist montags, mittwochs und freitags von 8:30 bis 11:30 Uhr in seinem Büro im Erdgeschoss erreichbar (kleine Schäden wie kaputte Lampen oder leicht tropfende Wasserhähne bitte dort melden). Die 24-Stunden-Notfallnummer (0911 55480) gilt ausschließlich bei echten Notfällen wie Rohrbruch, Gasgeruch oder Stromausfall!',
                marks: [
                  ['montags, mittwochs und freitags von 8:30 bis 11:30 Uhr in seinem Büro im Erdgeschoss erreichbar (kleine Schäden wie kaputte Lampen oder leicht tropfende Wasserhähne bitte dort melden)', 'answer'],
                  ['gilt ausschließlich bei echten Notfällen wie Rohrbruch, Gasgeruch oder Stromausfall!', 'trap'],
                ],
              },
              {
                de: '3. Haustür & Schlüsseldienst: Tagsüber bleibt die Haustür unverschlossen, damit Briefträger und Gäste klingeln können. Zwischen 22:00 Uhr und 6:00 Uhr muss die Haustür jedoch immer mit dem Schlüssel abgeschlossen werden. Wenn Sie sich aussperren, zahlt der Mieter die Kosten für einen Schlüsseldienst selbst – wir empfehlen, einen Ersatzschlüssel bei Nachbarn zu hinterlegen.',
                marks: [
                  ['Tagsüber bleibt die Haustür unverschlossen', 'trap'],
                  ['Zwischen 22:00 Uhr und 6:00 Uhr muss die Haustür jedoch immer mit dem Schlüssel abgeschlossen werden.', 'answer'],
                ],
              },
              {
                de: '4. Mülltrennung im Innenhof: Im Hof stehen vier Tonnen bereit: Blau für Papier und Zeitungen, Gelb für Plastik- und Metallverpackungen, Braun für Biomüll und Schwarz für Restmüll. Achtung: Im Hof gibt es keinen Container für Glas! Leere Glasflaschen und Gläser bringen Sie bitte zum öffentlichen Altglas-Container in der Rosenstraße (200 Meter links).',
                marks: [
                  ['Blau für Papier und Zeitungen', 'answer'],
                  ['Im Hof gibt es keinen Container für Glas! Leere Glasflaschen und Gläser bringen Sie bitte zum öffentlichen Altglas-Container in der Rosenstraße', 'answer'],
                ],
              },
              {
                de: '5. Waschküche & Trockenraum (Keller): Die drei Gemeinschafts-Waschmaschinen stehen im Keller links und funktionieren mit 2-Euro-Münzen (Waschzeit Mo–Sa von 7:00 bis 21:00 Uhr). Wegen der Sonntagsruhe dürfen die Maschinen am Sonntag nicht benutzt werden. Bitte reinigen Sie nach jedem Waschgang das Waschmittelfach.',
                marks: [
                  ['Waschzeit Mo–Sa von 7:00 bis 21:00 Uhr', 'trap'],
                  ['Wegen der Sonntagsruhe dürfen die Maschinen am Sonntag nicht benutzt werden.', 'answer'],
                ],
              },
              {
                de: '6. Balkon, Grillen & Treppenhaus: Kinderwagen und Fahrräder gehören in den Hof oder Fahrradkeller, niemals ins Treppenhaus. Auf dem Balkon ist das Grillen mit Holzkohle wegen starker Rauchentwicklung streng verboten. Ein kleiner Elektrogrill darf dagegen bis 21:00 Uhr benutzt werden.',
                marks: [
                  ['Grillen mit Holzkohle wegen starker Rauchentwicklung streng verboten', 'trap'],
                  ['Ein kleiner Elektrogrill darf dagegen bis 21:00 Uhr benutzt werden.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Am Samstagnachmittag tropft Ihr Wasserhahn in der Küche ganz leicht. Was sollen Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Den Schaden am Montagvormittag im Büro von Herrn Dietrich melden.' },
              { key: 'b', label: 'b', text: 'Sofort die 24-Stunden-Notfallnummer anrufen.' },
              { key: 'c', label: 'c', text: 'Am Sonntagmorgen direkt beim Hausmeister klingeln.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Notfall-vs.-Kleinschaden-Falle',
              en: 'Emergency vs. minor-repair rule trap',
              ne: 'आपत्कालीन नम्बर र सानो मर्मत छुट्याउने जाल',
            },
            evidence: 'Unser Hausmeister Herr Dietrich ist montags, mittwochs und freitags von 8:30 bis 11:30 Uhr in seinem Büro im Erdgeschoss erreichbar (kleine Schäden wie kaputte Lampen oder leicht tropfende Wasserhähne bitte dort melden).',
            explain: {
              en: 'A slightly dripping tap ("leicht tropfende Wasserhähne") is listed as a minor issue for Herr Dietrich’s office hours on Mon/Wed/Fri morning — NOT for the 24h emergency line (a).',
              ne: 'हल्का चुहिने धारा ("leicht tropfende Wasserhähne") सानो समस्या हो, जुन सोमबार/बुधबार/शुक्रबार बिहान हेर डिट्रिखको अफिसमा भन्नुपर्छ, आपत्कालीन नम्बरमा होइन (a)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie kommen abends um 23:00 Uhr nach Hause. Was müssen Sie an der Haustür beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie lassen die Tür unverschlossen für den Briefträger.' },
              { key: 'b', label: 'b', text: 'Sie müssen beim Hausmeister Bescheid geben.' },
              { key: 'c', label: 'c', text: 'Sie müssen die Haustür mit dem Schlüssel abschließen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Tag-vs.-Nacht-Regel-Falle',
              en: 'Daytime vs. night-lock rule trap',
              ne: 'दिउँसो र रातिको ढोका नियमको जाल',
            },
            evidence: 'Zwischen 22:00 Uhr und 6:00 Uhr muss die Haustür jedoch immer mit dem Schlüssel abgeschlossen werden.',
            explain: {
              en: 'The door stays unlocked only during the day. Between 22:00 and 6:00 (so at 23:00), residents must always lock the front door with their key (c).',
              ne: 'दिउँसो मात्र ढोका खुला रहन्छ। राति २२ देखि बिहान ६ बजेसम्म (२३ बजे पनि) मुख्य ढोका सधैँ चाबीले बन्द गर्नुपर्छ (c)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie haben alte Zeitungen und leere Glasflaschen. Wohin bringen Sie beides?',
            options: [
              { key: 'a', label: 'a', text: 'Beides zusammen in die gelbe Tonne im Innenhof.' },
              { key: 'b', label: 'b', text: 'Zeitungen in die blaue Tonne im Hof und Glas zum Container in der Rosenstraße.' },
              { key: 'c', label: 'c', text: 'Zeitungen in die braune Tonne und Glas in den Restmüll.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Hof-vs.-Straßen-Container-Falle',
              en: 'Courtyard bins vs. outside glass container trap',
              ne: 'चोकका डब्बा र बाहिरको सिसा कन्टेनरको जाल',
            },
            evidence: 'Im Hof gibt es keinen Container für Glas! Leere Glasflaschen und Gläser bringen Sie bitte zum öffentlichen Altglas-Container in der Rosenstraße (200 Meter links).',
            explain: {
              en: 'Newspapers go into the blue bin ("Blau für Papier und Zeitungen") in the courtyard, while glass has NO courtyard bin and goes to the container in Rosenstraße (b).',
              ne: 'पत्रिका चोकको नीलो डब्बामा जान्छ र चोकमा सिसाको डब्बा नभएकाले खाली बोतल Rosenstraße को सिसा कन्टेनरमा लैजानुपर्छ (b)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie möchten am Sonntag um 11:00 Uhr in der Waschküche im Keller waschen. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Das ist am Sonntag nicht erlaubt.' },
              { key: 'b', label: 'b', text: 'Man darf sonntags nur bis 13:00 Uhr waschen.' },
              { key: 'c', label: 'c', text: 'Man braucht sonntags zwei 2-Euro-Münzen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sonntagsverbot-Prüfung',
              en: 'Sunday ban check',
              ne: 'आइतबारको प्रतिबन्ध जाँच',
            },
            evidence: 'Wegen der Sonntagsruhe dürfen die Maschinen am Sonntag nicht benutzt werden.',
            explain: {
              en: 'Laundry hours are Monday to Saturday only; because of Sunday quiet hours, the cellar washing machines may not be used on Sundays at all (a).',
              ne: 'लुगा धुने समय सोमबारदेखि शनिबारसम्म मात्र हो; आइतबार शान्ति नियमका कारण मेसिन चलाउन पाइँदैन (a)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie wollen am Freitagabend um 19:00 Uhr auf Ihrem Balkon grillen. Was gilt?',
            options: [
              { key: 'a', label: 'a', text: 'Grillen ist auf dem Balkon komplett verboten.' },
              { key: 'b', label: 'b', text: 'Sie dürfen mit Holzkohle grillen, wenn wenig Rauch entsteht.' },
              { key: 'c', label: 'c', text: 'Sie dürfen mit einem kleinen Elektrogrill grillen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Holzkohle-vs.-Elektrogrill-Falle',
              en: 'Charcoal ban vs. electric-grill exception trap',
              ne: 'कोइला ग्रिल मनाही र इलेक्ट्रिक ग्रिल छुटको जाल',
            },
            evidence: 'Ein kleiner Elektrogrill darf dagegen bis 21:00 Uhr benutzt werden.',
            explain: {
              en: 'Charcoal grilling ("Holzkohle") is strictly banned, so grilling is NOT totally banned: a small electric grill is allowed until 21:00 (c).',
              ne: 'कोइलाको ग्रिल ("Holzkohle") मात्र कडा मनाही हो, ग्रिल पूरै बन्द होइन — सानो इलेक्ट्रिक ग्रिल बेलुका २१ बजेसम्म चलाउन मिल्छ (c)।',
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
          prompt: 'Worum geht es in dieser E-Mail?',
          options: [
            { key: 'a', label: 'a', text: 'Um eine Mieterhöhung im Sommer.' },
            { key: 'b', label: 'b', text: 'Um neue Briefkästen im Keller.' },
            { key: 'c', label: 'c', text: 'Um ein neues Haustürschloss und das Hoffest.' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'email',
            header: 'Neues Haustürschloss am 16. Juli & Einladung zum Sommer-Hoffest',
            subhead: 'Von: team@kastanienallee24.de (Anja Seifert & Thomas Grimm) · An: Alle Nachbarinnen und Nachbarn',
            paragraphs: [
              {
                de: 'Liebe Nachbarinnen und Nachbarn, zuerst eine wichtige Haus-Info von unserem Hausmeister Herrn Koslowski: Weil das alte Schloss an der Haustür klemmt, baut der Schlüsseldienst (Firma Kurz) am Mittwoch, dem 16. Juli, zwischen 9:00 und 12:00 Uhr ein ganz neues Sicherheitsschloss ein. Ab Mittwochmittag funktionieren die alten Haustürschlüssel nicht mehr! Deshalb geben wir die neuen Schlüssel schon einen Tag vorher aus: Bitte holen Sie Ihre neuen Schlüssel am Dienstagabend, dem 15. Juli, zwischen 17:00 und 19:00 Uhr unten im Büro von Herrn Koslowski ab.',
                marks: [
                  ['am Mittwoch, dem 16. Juli, zwischen 9:00 und 12:00 Uhr ein ganz neues Sicherheitsschloss ein', 'trap'],
                  ['am Dienstagabend, dem 15. Juli, zwischen 17:00 und 19:00 Uhr unten im Büro von Herrn Koslowski ab', 'answer'],
                ],
              },
              {
                de: 'Für jede Wohnung sind die ersten zwei neuen Haustürschlüssel komplett kostenlos – bitte bringen Sie zur Abholung nur Ihren Ausweis mit. Falls eine WG oder Familie einen dritten oder vierten zusätzlichen Schlüssel braucht, bestellt Herr Koslowski ihn gern am Donnerstagmorgen bei Firma Kurz nach; jeder zusätzliche Schlüssel kostet 18 Euro.',
                marks: [
                  ['Für jede Wohnung sind die ersten zwei neuen Haustürschlüssel komplett kostenlos', 'answer'],
                  ['jeder zusätzliche Schlüssel kostet 18 Euro', 'trap'],
                ],
              },
              {
                de: 'Und jetzt zum schönen Teil der Woche: Am Samstag, dem 19. Juli, feiern wir ab 16:00 Uhr unser jährliches Sommer-Hoffest! Die Bänke, Tische und das große Buffet bauen wir wie immer im hinteren Teil vom Innenhof unter den schattigen Bäumen auf. Der vordere Hof direkt an der Einfahrt muss für Fahrräder und mögliche Rettungsfahrzeuge komplett frei bleiben.',
                marks: [
                  ['im hinteren Teil vom Innenhof unter den schattigen Bäumen auf', 'answer'],
                  ['Der vordere Hof direkt an der Einfahrt muss für Fahrräder und mögliche Rettungsfahrzeuge komplett frei bleiben', 'trap'],
                ],
              },
              {
                de: 'Noch zwei kleine Bitten zum Schluss: Wir benutzen diesmal echtes Geschirr statt Einwegbechern, aber bitte vergessen Sie am Abend nicht, leere Flaschen, Plastik und Papier sauber in die bunten Tonnen zu sortieren – unsere Musik endet wegen der Hausordnung pünktlich um 21:30 Uhr. Wer uns am Samstag ab 15:00 Uhr beim Tragen der Bänke helfen möchte, ruft bitte nicht bei der Hausverwaltung an, sondern trägt seinen Namen einfach bis Donnerstag in die Helferliste am Schwarzen Brett im Erdgeschoss ein. Wir freuen uns auf Sie! Anja & Thomas',
                marks: [
                  ['leere Flaschen, Plastik und Papier sauber in die bunten Tonnen zu sortieren', 'answer'],
                  ['ruft bitte nicht bei der Hausverwaltung an', 'trap'],
                  ['trägt seinen Namen einfach bis Donnerstag in die Helferliste am Schwarzen Brett im Erdgeschoss ein', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wann sollen die Bewohner ihre neuen Haustürschlüssel abholen?',
            options: [
              { key: 'a', label: 'a', text: 'Am Mittwochvormittag zwischen 9 und 12 Uhr.' },
              { key: 'b', label: 'b', text: 'Am Dienstagabend zwischen 17 und 19 Uhr.' },
              { key: 'c', label: 'c', text: 'Am Donnerstagmorgen bei Firma Kurz.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Einbauzeit-vs.-Abholzeit-Falle',
              en: 'Lock-install day vs. key-pickup day trap',
              ne: 'ताला फेर्ने समय र चाबी लिने समयको जाल',
            },
            evidence: 'Bitte holen Sie Ihre neuen Schlüssel am Dienstagabend, dem 15. Juli, zwischen 17:00 und 19:00 Uhr unten im Büro von Herrn Koslowski ab.',
            explain: {
              en: 'Wednesday 9–12 is when the locksmith installs the lock, and Thursday morning is only for ordering extra keys. Residents pick up their new keys one day earlier, on Tuesday evening 17:00–19:00 (b).',
              ne: 'बुधबार ९–१२ बजे त मिस्त्रीले ताला फेर्ने समय हो र बिहीबार अतिरिक्त चाबी अर्डर गर्न मात्र हो। नयाँ चाबी एक दिनअघि मङ्गलबार बेलुका १७–१९ बजे लिनुपर्छ (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wie viel kosten die ersten zwei neuen Haustürschlüssel pro Wohnung?',
            options: [
              { key: 'a', label: 'a', text: 'Sie kosten nichts.' },
              { key: 'b', label: 'b', text: 'Sie kosten zusammen 18 Euro.' },
              { key: 'c', label: 'c', text: 'Jeder Schlüssel kostet 18 Euro.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zusatzkosten-Falle (2 gratis vs. 3. Schlüssel 18 €)',
              en: 'Free base keys vs. paid extra-key trap',
              ne: 'निःशुल्क चाबी र अतिरिक्त चाबीको शुल्कको जाल',
            },
            evidence: 'Für jede Wohnung sind die ersten zwei neuen Haustürschlüssel komplett kostenlos',
            explain: {
              en: 'The 18-euro fee applies ONLY to a third or fourth extra key. The first two new keys for each apartment are completely free ("komplett kostenlos") (a).',
              ne: '१८ युरो शुल्क तेस्रो वा चौथो अतिरिक्त चाबीमा मात्र लाग्छ। हरेक फ्लाटका सुरुका दुई चाबी पूरै निःशुल्क छन् ("komplett kostenlos") (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Wo stehen beim Sommer-Hoffest die Tische und das Buffet?',
            options: [
              { key: 'a', label: 'a', text: 'Im vorderen Hof direkt an der Einfahrt.' },
              { key: 'b', label: 'b', text: 'Im Erdgeschoss vor dem Schwarzen Brett.' },
              { key: 'c', label: 'c', text: 'Im hinteren Teil vom Innenhof unter den Bäumen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vorne-vs.-Hinten-Ortsfalle',
              en: 'Front-vs.-back courtyard spot trap',
              ne: 'अगाडि र पछाडिको चोक झुक्किने जाल',
            },
            evidence: 'Die Bänke, Tische und das große Buffet bauen wir wie immer im hinteren Teil vom Innenhof unter den schattigen Bäumen auf.',
            explain: {
              en: 'The front courtyard by the entrance must stay clear for bikes and emergency vehicles. Tables and the buffet go in the back part of the courtyard under the trees (c).',
              ne: 'अगाडिको चोक साइकल र आपत्कालीन गाडीका लागि खाली राख्नुपर्छ। टेबल र बुफे चोकको पछाडिको भागमा रूखमुनि राखिन्छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Woran sollen die Nachbarn am Abend des Hoffests denken?',
            options: [
              { key: 'a', label: 'a', text: 'Eigene Einwegbecher von zu Hause mitzubringen.' },
              { key: 'b', label: 'b', text: 'Flaschen, Plastik und Papier richtig in die Tonnen zu sortieren.' },
              { key: 'c', label: 'c', text: 'Die Musik erst um Mitternacht auszuschalten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Detail- & Uhrzeit-Falle (echtes Geschirr, 21:30 Uhr)',
              en: 'Reusable-dishes & 21:30 music cutoff check',
              ne: 'वास्तविक भाँडा र २१:३० संगीत बन्दको जाँच',
            },
            evidence: 'aber bitte vergessen Sie am Abend nicht, leere Flaschen, Plastik und Papier sauber in die bunten Tonnen zu sortieren',
            explain: {
              en: 'They use real dishes instead of disposable cups and stop music at 21:30. Residents are asked not to forget sorting bottles, plastic, and paper into the colored bins (b).',
              ne: 'यसपालि डिस्पोजेबल कपको सट्टा साँचो भाँडा चलाइन्छ र संगीत २१:३० मा बन्द हुन्छ। बेलुका बोतल, प्लास्टिक र कागज सही डब्बामा छुट्ट्याउन नबिर्सिनु भनिएको छ (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was soll man tun, wenn man beim Aufbau der Bänke helfen möchte?',
            options: [
              { key: 'a', label: 'a', text: 'Sich in die Liste am Schwarzen Brett im Erdgeschoss eintragen.' },
              { key: 'b', label: 'b', text: 'Bei der Hausverwaltung anrufen.' },
              { key: 'c', label: 'c', text: 'Dem Schlüsseldienst eine kurze Nachricht schicken.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verneinungs-Korrektur („nicht bei der Hausverwaltung, sondern …“)',
              en: '"Do not call management, instead..." trap',
              ne: '"घर व्यवस्थापनमा फोन होइन, बरु..." को जाल',
            },
            evidence: 'ruft bitte nicht bei der Hausverwaltung an, sondern trägt seinen Namen einfach bis Donnerstag in die Helferliste am Schwarzen Brett im Erdgeschoss ein.',
            explain: {
              en: 'The email says explicitly NOT to call building management, and instead write your name on the helper list on the ground-floor bulletin board (a).',
              ne: 'इमेलमा घर व्यवस्थापनलाई फोन नगर्नू, बरु भुइँतलाको सूचना पाटीको सहयोगी सूचीमा नाम लेख्नू भनिएको छ (a)।',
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
          'Lesen Sie die sechs Anzeigen a bis f vom Schwarzen Brett im Viertel und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Felix hat seinen Wohnungsschlüssel in der Küche vergessen und steht am Sonntagabend vor der geschlossenen Tür.',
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
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Gieß- & Briefkasten-Service „Urlaubsfreund“',
                de: 'Sie fahren in den Urlaub? Als zuverlässiger Nachbar gieße ich Ihre Zimmer- und Balkonpflanzen und leere jeden zweiten Tag Ihren Briefkasten (maximal 2 Wochen am Stück, gegen kleines Taschengeld). Achtung: Leider keine Betreuung von Haustieren (Hunde, Katzen) wegen Allergie!',
                marks: [
                  ['maximal 2 Wochen am Stück', 'trap'],
                  ['Leider keine Betreuung von Haustieren (Hunde, Katzen) wegen Allergie!', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Werkzeug-Bibliothek „Nachbarschafts-Kiste“',
                de: 'Warum eine teure Bohrmaschine für ein einziges Regal kaufen? Bei uns leihen Nachbarn aus dem Viertel Bohrmaschinen, Leitern, Hämmer und Stichsägen bis zu drei Tage komplett kostenlos aus! Nur 10 Euro Pfand (bekommen Sie bei Rückgabe sofort zurück). Offen Mi & Fr 17:00–19:00 Uhr.',
                marks: [
                  ['Bohrmaschinen, Leitern, Hämmer und Stichsägen bis zu drei Tage komplett kostenlos aus!', 'answer'],
                  ['Nur 10 Euro Pfand (bekommen Sie bei Rückgabe sofort zurück).', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Tragehilfe & Kleintransport „Starke Schultern“',
                de: 'Umzug oder schweres Gerät im Treppenhaus? Wir sind zwei kräftige Studenten mit großem Lieferwagen und helfen samstagmorgens beim Tragen von Waschmaschinen, Sofas oder Kisten – gern auch mit direkter Fahrt zum Wertstoffhof! Fairer Preis: 25 Euro pro Stunde inklusive Auto.',
                marks: [
                  ['helfen samstagmorgens beim Tragen von Waschmaschinen, Sofas oder Kisten – gern auch mit direkter Fahrt zum Wertstoffhof!', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Schlüsseldienst „Fix-Auf“ · 24h Notdienst',
                de: 'Tür zugefallen oder Schlüssel abgebrochen? Wir helfen im gesamten Stadtgebiet rund um die Uhr, auch am Wochenende und an Feiertagen! Feste Preise ohne versteckte Kosten: 69 Euro tagsüber, 99 Euro abends und am Sonntag. Schlüsselkopien gibt es im Laden (Mo–Fr 9:00–17:00 Uhr).',
                marks: [
                  ['rund um die Uhr, auch am Wochenende und an Feiertagen!', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Hof-Tauschmarkt „Geben & Nehmen“',
                de: 'Jeden zweiten Sonntag im Monat (11:00–16:00 Uhr im Innenhof Rosenstraße 8): Bringen Sie gut erhaltene Bücher, Tassen, Teller oder Kleidung mit und nehmen Sie dafür kostenlos andere schöne Dinge nach Hause! Ohne Geld, alles im Tausch. Bitte keine großen Möbel oder kaputten Elektrogeräte.',
                marks: [
                  ['Jeden zweiten Sonntag im Monat', 'clue'],
                  ['gut erhaltene Bücher, Tassen, Teller oder Kleidung mit und nehmen Sie dafür kostenlos andere schöne Dinge nach Hause! Ohne Geld, alles im Tausch.', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Einkaufs- & Alltagshilfe im Viertel (Eva, 24)',
                de: 'Schwere Einkaufstüten sind Ihnen zu anstrengend? Ich bin Studentin aus der Nachbarschaft und erledige von Montag bis Donnerstag vormittags gern Ihre Einkäufe im Supermarkt oder Gänge zur Apotheke (10 Euro pro Stunde). Abends passe ich außerdem gern auf Kinder ab 3 Jahren auf.',
                marks: [
                  ['von Montag bis Donnerstag vormittags gern Ihre Einkäufe im Supermarkt oder Gänge zur Apotheke', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Lakshmi möchte in ihrem Zimmer ein neues Bücherregal an die Wand hängen, hat aber keine Bohrmaschine und möchte kein Geld für eine Miete ausgeben.',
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
              de: 'Pfand-vs.-Mietpreis-Prüfung (10 € zurück)',
              en: 'Refundable deposit vs. rental fee check',
              ne: 'फिर्ता पाइने धरौटी र भाडा छुट्याउने जाँच',
            },
            evidence: 'Bei uns leihen Nachbarn aus dem Viertel Bohrmaschinen, Leitern, Hämmer und Stichsägen bis zu drei Tage komplett kostenlos aus! Nur 10 Euro Pfand (bekommen Sie bei Rückgabe sofort zurück).',
            explain: {
              en: 'Ad (b) lends drills ("Bohrmaschinen") completely free for up to 3 days — the 10 euros is just a deposit returned right away, not a fee.',
              ne: 'विज्ञापन (b) मा ड्रिल मेसिन ("Bohrmaschinen") ३ दिनसम्म पूरै निःशुल्क पाइन्छ; १० युरो त फर्काउँदा फिर्ता पाइने धरौटी मात्र हो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Herr Baumann (78) kann nach einer Knie-Operation noch nicht gut laufen und sucht jemanden, der montags und mittwochs morgens seine Lebensmittel kauft.',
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
              de: 'Zeit- & Aufgaben-Passung (Mo–Do vormittags + Einkäufe)',
              en: 'Weekday-morning grocery help match',
              ne: 'बिहानको समय र किनमेल सहयोग मिलान',
            },
            evidence: 'Ich bin Studentin aus der Nachbarschaft und erledige von Montag bis Donnerstag vormittags gern Ihre Einkäufe im Supermarkt oder Gänge zur Apotheke (10 Euro pro Stunde).',
            explain: {
              en: 'Ad (f) fits Herr Baumann’s needs: Eva does supermarket shopping Monday through Thursday mornings ("von Montag bis Donnerstag vormittags").',
              ne: 'विज्ञापन (f) ठ्याक्कै मिल्छ: इभाले सोमबारदेखि बिहीबार बिहान सुपरमार्केटबाट किनमेल गरिदिन्छिन्।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Familie Albrecht fährt für drei Wochen in den Urlaub und sucht einen Nachbarn, der die Blumen gießt und jeden Tag ihre Katze füttert.',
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
              de: 'Null-Treffer-Falle („maximal 2 Wochen“ + „keine Haustiere“)',
              en: 'No-match trap (max 2 weeks & no pets due to allergy)',
              ne: 'कुनै नमिलेको जाल (बढीमा २ हप्ता र घरपालुवा जनावर मनाही)',
            },
            evidence: 'Achtung: Leider keine Betreuung von Haustieren (Hunde, Katzen) wegen Allergie!',
            explain: {
              en: 'Watch ad (a) carefully! It waters plants, but only for up to 2 weeks (not 3) and clearly refuses pets including cats ("keine Betreuung von Haustieren") because of an allergy. No ad fits (0).',
              ne: 'विज्ञापन (a) राम्ररी हेर्नुहोस्! त्यहाँ बिरुवामा पानी हाले पनि बढीमा २ हप्ता मात्र र एलर्जीले गर्दा बिरालो/कुकुर हेर्न नसक्ने ("keine Betreuung von Haustieren") लेखिएको छ। त्यसैले कुनै मिल्दैन (0)।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Dennis zieht bald aus und sucht für Samstagmorgen zwei Helfer, die seine kaputte Waschmaschine aus dem vierten Stock tragen und zum Wertstoffhof fahren.',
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
              de: 'Zeit- & Ziel-Passung (Samstagmorgen + Wertstoffhof)',
              en: 'Saturday-morning heavy lifting & recycling-yard match',
              ne: 'शनिबार बिहान भारी बोक्ने र रिसाइक्लिङ सेन्टर जाने मिलान',
            },
            evidence: 'Wir sind zwei kräftige Studenten mit großem Lieferwagen und helfen samstagmorgens beim Tragen von Waschmaschinen, Sofas oder Kisten – gern auch mit direkter Fahrt zum Wertstoffhof!',
            explain: {
              en: 'Ad (c) matches every single point: two students with a van on Saturday mornings who carry washing machines and drive straight to the recycling yard ("Wertstoffhof").',
              ne: 'विज्ञापन (c) सबै कुरामा मिल्छ: भ्यान भएका दुई विद्यार्थीले शनिबार बिहान वासिङ मेसिन बोकेर सिधै रिसाइक्लिङ सेन्टर ("Wertstoffhof") पुर्‍याइदिन्छन्।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Nadia hat zu Hause viele gelesene Romane und schöne Tassen und möchte sie am Wochenende ohne Geld gegen andere Sachen tauschen.',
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
              de: 'Tausch- & Gegenstands-Passung (Bücher, Tassen, ohne Geld)',
              en: 'Free weekend book & cup swap match',
              ne: 'पैसाबिना किताब र कप साट्ने मिलान',
            },
            evidence: 'Bringen Sie gut erhaltene Bücher, Tassen, Teller oder Kleidung mit und nehmen Sie dafür kostenlos andere schöne Dinge nach Hause! Ohne Geld, alles im Tausch.',
            explain: {
              en: 'Ad (e) runs on Sunday (weekend) and lets neighbors swap books and cups ("Bücher, Tassen") completely without money ("Ohne Geld, alles im Tausch").',
              ne: 'विज्ञापन (e) आइतबार चल्छ र पैसा नतिरी किताब र कप ("Bücher, Tassen") अरू सामानसँग साट्न मिल्छ।',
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
          'Sie haben sich aus Ihrer Wohnung ausgesperrt, weil die Tür zugefallen ist. Ihr Freund Marek hat Ihren Ersatzschlüssel. Schreiben Sie eine SMS an Marek (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sagen Sie, warum Sie nicht in Ihre Wohnung kommen.',
            en: 'Say why you cannot get into your apartment.',
            ne: 'तपाईं किन आफ्नो कोठामा पस्न नसकेको हो कारण लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie Marek nach Ihrem Ersatzschlüssel.',
            en: 'Ask Marek about your spare key.',
            ne: 'मारेकसँग तपाईंको अतिरिक्त चाबीबारे सोध्नुहोस्।',
          },
          {
            de: 'Schlagen Sie vor, wann und wo Sie sich heute treffen können.',
            en: 'Suggest when and where you can meet today.',
            ne: 'आज कति बजे र कहाँ भेट्ने हो प्रस्ताव लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every bullet clearly: why you are locked out, asking for the spare key, and both a concrete time and meeting place.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: बाहिर थुनिनुको कारण, अतिरिक्त चाबीबारे प्रश्न, र भेट्ने ठ्याक्कै समय अनि ठाउँ दुवै।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use friendly informal SMS style for a friend ("Hallo Marek,", "du", "Danke!" + first name).',
            ne: 'साथीलाई पठाउने अनौपचारिक SMS शैली ("Hallo Marek,", "du", "Danke!" + पहिलो नाम) चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the verb at the end after "weil", use natural A2 apartment words, and write around 25–32 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा राख्नुहोस्, सफा A2 शब्द चलाउनुहोस् र करिब २५–३२ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Marek,\nich komme nicht rein, weil meine Wohnungstür zugefallen ist und mein Schlüssel drinnen liegt! Hast du meinen Ersatzschlüssel dabei? Treffen wir uns um 17:30 Uhr vor der Bäckerei?\nDanke!\nLakshmi',
          marks: [
            ['Hallo Marek,', 'clue'],
            ['weil meine Wohnungstür zugefallen ist und mein Schlüssel drinnen liegt!', 'answer'],
            ['Hast du meinen Ersatzschlüssel dabei?', 'answer'],
            ['um 17:30 Uhr vor der Bäckerei?', 'answer'],
            ['Danke!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (32 words): Warm informal "du" SMS tone, correct verb-final order after "weil" ("zugefallen ist ... liegt"), clear question about the spare key, and exact clock time (17:30) plus meeting spot (in front of the bakery).',
            ne: 'पूरा १०/१० (३२ शब्द): साथीलाई मिल्ने अनौपचारिक "du" शैली, "weil" पछि क्रिया अन्त्यमा ("zugefallen ist ... liegt"), अतिरिक्त चाबीको स्पष्ट प्रश्न, अनि ठ्याक्कै समय (१७:३०) र ठाउँ (बेकरीअगाडि) सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Marek,\nich bin draußen, weil meine Tür ist zu. Gib mir bitte den Schlüssel. Wir treffen uns heute Abend.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Marek,', 'trap'],
            ['weil meine Tür ist zu.', 'trap'],
            ['heute Abend.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (24 words): Uses stiff formal greeting and closing for a friend, puts "ist" in the wrong place after "weil", gives only vague "heute Abend" without a meeting spot, and forgets to sign her name.',
            ne: '६,५/१० मा झर्छ (२४ शब्द): साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, ठोस समय र भेट्ने ठाउँ नलेखी "heute Abend" मात्र लेख्यो र आफ्नो नाम छुटायो।',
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
          'Im Treppenhaus auf Ihrer Etage ist das Licht kaputt. Außerdem brauchen Sie einen Termin beim Hausmeister Herrn Koslowski, um Ihren neuen Haustürschlüssel abzuholen. Schreiben Sie eine E-Mail an Herrn Koslowski (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Beschreiben Sie das Problem im Treppenhaus.',
            en: 'Describe the problem in the staircase.',
            ne: 'भर्याङ क्षेत्रमा भएको समस्या स्पष्ट लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie um einen Termin für den neuen Haustürschlüssel.',
            en: 'Ask for an appointment for the new front door key.',
            ne: 'नयाँ मुख्य ढोकाको चाबी लिन समय मिलाइदिन अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, wann Sie diese Woche zu Hause sind.',
            en: 'Write when you are at home this week.',
            ne: 'यो हप्ता तपाईं कहिले घरमा हुनुहुन्छ भनेर लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Include all 3 points clearly: exact staircase light issue and floor, polite request for a key appointment, and a specific day/time you are home.',
            ne: 'तीनै बुँदा स्पष्ट पूरा गर्नुहोस्: भर्याङको बत्ती र तलाको विवरण, नयाँ चाबीका लागि समयको अनुरोध, अनि घरमा हुने निश्चित बार र समय।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite "Sie" from start to finish: "Sehr geehrter Herr Koslowski," + capital "Sie" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली राख्नुहोस्: "Sehr geehrter Herr Koslowski," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite A2 request form ("Könnten Sie mir bitte ... geben?"), accurate word order, and roughly 35–45 words.',
            ne: '"Könnten Sie mir bitte ... geben?" जस्तो विनम्र A2 वाक्य, शुद्ध वाक्य क्रम, र करिब ३५–४५ शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Koslowski,\n\nim Treppenhaus im dritten Stock ist die Lampe kaputt und es ist sehr dunkel. Könnten Sie mir bitte einen Termin für den neuen Haustürschlüssel geben? Am Mittwoch ab 17:00 Uhr bin ich zu Hause.\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Koslowski,', 'clue'],
            ['im Treppenhaus im dritten Stock ist die Lampe kaputt', 'answer'],
            ['Könnten Sie mir bitte einen Termin für den neuen Haustürschlüssel geben?', 'answer'],
            ['Am Mittwoch ab 17:00 Uhr bin ich zu Hause.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (43 words): Consistent polite "Sie" register from salutation to full-name sign-off, states the exact floor and problem, uses a polite modal request ("Könnten Sie ..."), and gives a clear availability window.',
            ne: 'पूरा १०/१० (४३ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म सफा विनम्र "Sie" शैली, सही तला र समस्या उल्लेख, "Könnten Sie ..." को विनम्र अनुरोध, र घरमा हुने ठोस दिन अनि समय स्पष्ट छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Koslowski,\n\ndas Licht geht nicht im Haus. Ich will einen neuen Schlüssel haben. Kannst du morgen kommen? Ich warte auf deine Antwort.\n\nViele Grüße\nLakshmi',
          marks: [
            ['Hallo Herr Koslowski,', 'trap'],
            ['im Haus.', 'trap'],
            ['Kannst du', 'trap'],
            ['deine Antwort.', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (27 words): Mixes "Herr Koslowski" with informal "Kannst du" and "deine", says only vague "im Haus" without naming the staircase or floor, skips bullet 3 (when she is home), and omits her surname.',
            ne: '६,५/१० मा झर्छ (२७ शब्द): "Herr Koslowski" सँग अनौपचारिक "Kannst du" र "deine" मिसायो, भर्याङ र तला नखुलाई "im Haus" मात्र लेख्यो, बुँदा ३ (घरमा हुने समय) छुटायो र थर लेखेन।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Wohnen & Nachbarschaft“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Nachbarschaft & Haus',
        cards: [
          {
            head: 'Karte 1 · Nachbarn',
            prompt: 'Kontakt / Hilfe',
            cue: 'Haben Sie guten Kontakt zu Ihren Nachbarn? Helfen Sie sich manchmal?',
          },
          {
            head: 'Karte 2 · Hausordnung',
            prompt: 'Ruhezeiten / Regeln',
            cue: 'Welche Regeln gibt es in Ihrem Haus? Finden Sie die Ruhezeiten wichtig?',
          },
          {
            head: 'Karte 3 · Mülltrennung',
            prompt: 'Papier / Glas / Plastik',
            cue: 'Trennen Sie zu Hause den Müll? Welche Tonnen stehen bei Ihnen?',
          },
          {
            head: 'Karte 4 · Hoffest',
            prompt: 'Feiern / Essen',
            cue: 'Gibt es in Ihrem Haus ein Hoffest? Was bringen Sie gern mit?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Hallo! Ich fange mal mit meiner ersten Karte an: Kennen Sie Ihre Nachbarn gut, und helfen Sie sich im Alltag manchmal?',
            en: 'Hello! I’ll start with my first card: Do you know your neighbors well, and do you sometimes help each other out?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: के तपाईं आफ्ना छिमेकीहरूलाई राम्ररी चिन्नुहुन्छ र कहिलेकाहीँ एकअर्कालाई सघाउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Und wie funktioniert bei Ihnen zu Hause die Mülltrennung?',
            en: 'And how does waste sorting work at your home?',
            ne: 'अनि तपाईंको घरमा फोहोर छुट्ट्याउने व्यवस्था कस्तो छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Guten Tag! Kennen Sie Ihre Nachbarn gut, und helfen Sie sich manchmal gegenseitig?',
            marks: [
              ['Kennen Sie Ihre Nachbarn gut', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, zum Glück habe ich sehr nette Nachbarn! Meine Nachbarin Sabine hat sogar meinen Ersatzschlüssel, und ich gieße im Urlaub oft ihre Blumen. Welche Regeln in der Hausordnung finden Sie am wichtigsten?',
            marks: [
              ['sehr nette Nachbarn!', 'answer'],
              ['hat sogar meinen Ersatzschlüssel', 'answer'],
              ['Welche Regeln in der Hausordnung finden Sie am wichtigsten?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Für mich ist die Nachtruhe ab 22 Uhr am wichtigsten, weil ich morgens früh aufstehen muss. Und wie machen Sie zu Hause die Mülltrennung?',
            marks: [
              ['wie machen Sie zu Hause die Mülltrennung?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'In unserer Küche haben wir drei kleine Eimer für Papier, Plastik und Biomüll, und leere Glasflaschen bringe ich einmal pro Woche zum Container an der Ecke. Gibt es bei Ihnen im Haus manchmal ein Hoffest?',
            marks: [
              ['drei kleine Eimer für Papier, Plastik und Biomüll', 'answer'],
              ['Gibt es bei Ihnen im Haus manchmal ein Hoffest?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Ja, jeden Sommer grillen wir zusammen im Garten und jeder bringt einen Salat oder Kuchen mit.',
            marks: [
              ['jeden Sommer grillen wir zusammen im Garten', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das klingt super gemütlich! Bei uns bringe ich immer selbstgemachte Momos aus Nepal mit, die mögen alle Nachbarn gern.',
            marks: [
              ['bringe ich immer selbstgemachte Momos aus Nepal mit', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a complete question ("Hausordnung" → "Welche Regeln in der Hausordnung finden Sie wichtig?") and answer with 2 full sentences plus a concrete example. Keep "Sie" steady across all 4 cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Hausordnung" → "Welche Regeln in der Hausordnung finden Sie wichtig?") र २ पूरा वाक्यमा ठोस उदाहरणसहित जवाफ दिनुहोस्। चारै कार्डमा "Sie" रूप एकै राख्नुहोस्।',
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
        promptTitle: 'Thema: Wie wohnen Sie und wie ist Ihre Nachbarschaft?',
        cards: [
          {
            head: 'Punkt 1 · Wohnung & Haus',
            prompt: 'Wo wohnen Sie? Allein oder in einer WG?',
            cue: 'Ich wohne seit … in einer …',
          },
          {
            head: 'Punkt 2 · Nachbarn',
            prompt: 'Wie ist der Kontakt zu den Nachbarn?',
            cue: 'Meine Nachbarn sind … Wir treffen uns oft …',
          },
          {
            head: 'Punkt 3 · Regeln im Haus',
            prompt: 'Was finden Sie gut? Was ist manchmal schwer?',
            cue: 'Ich finde es gut, dass … Am Anfang war es schwer, weil …',
          },
          {
            head: 'Punkt 4 · Hilfe im Alltag',
            prompt: 'Wobei helfen Sie Nachbarn oder Freunden?',
            cue: 'Im Alltag helfe ich gern, wenn …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Wie wohnen Sie und wie ist Ihre Nachbarschaft?',
            en: 'Please tell us: How do you live and what is your neighborhood like?',
            ne: 'कृपया हामीलाई भन्नुहोस्: तपाईं कसरी बस्नुहुन्छ र तपाईंको छिमेक कस्तो छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine Frage: Möchten Sie lieber in einem großen Mehrfamilienhaus in der Stadt oder in einem kleinen Haus auf dem Land wohnen?',
            en: 'Thank you, Ms. Shrestha! One more question: Would you rather live in a big apartment building in the city or in a small house in the countryside?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा अर्को प्रश्न: तपाईं सहरको ठूलो अपार्टमेन्ट घरमा बस्न चाहनुहुन्छ कि गाउँतिरको सानो घरमा?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie sind jetzt dran. Erzählen Sie bitte: Wie wohnen Sie und wie ist Ihre Nachbarschaft?',
            marks: [
              ['Wie wohnen Sie und wie ist Ihre Nachbarschaft?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich wohne und wie meine Nachbarschaft ist“. Ich wohne seit acht Monaten in einer kleinen Zweizimmer-WG im dritten Stock in Nürnberg. Der Kontakt zu meinen Nachbarn ist richtig freundlich: Im Sommer feiern wir zusammen ein Hoffest, und wir grüßen uns immer im Treppenhaus. Ich finde die Hausordnung bei uns gut, weil es ab 22 Uhr schön ruhig ist; nur am Anfang war die Mülltrennung mit den vier bunten Tonnen etwas schwer für mich. Im Alltag helfen wir uns oft – ich nehme Pakete für Nachbarn an oder gieße im Urlaub ihre Blumen auf dem Balkon.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['in einer kleinen Zweizimmer-WG im dritten Stock in Nürnberg', 'answer'],
              ['Der Kontakt zu meinen Nachbarn ist richtig freundlich', 'answer'],
              ['weil es ab 22 Uhr schön ruhig ist', 'answer'],
              ['ich nehme Pakete für Nachbarn an oder gieße im Urlaub ihre Blumen auf dem Balkon', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Möchten Sie lieber in einem großen Mehrfamilienhaus in der Stadt oder in einem kleinen Haus auf dem Land wohnen?',
            marks: [
              ['Mehrfamilienhaus in der Stadt oder in einem kleinen Haus auf dem Land', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Im Moment wohne ich lieber in einem Mehrfamilienhaus in der Stadt, weil meine Sprachschule und alle Geschäfte ganz nah sind und ich viele nette Nachbarn kenne. Später irgendwann fände ich aber ein kleines Haus mit Garten auch schön.',
            marks: [
              ['lieber in einem Mehrfamilienhaus in der Stadt', 'answer'],
              ['weil meine Sprachschule und alle Geschäfte ganz nah sind', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With 0 minutes of prep time, start straight away with "Mein Thema ist …" and walk through all 4 mindmap points in order without long pauses. For the follow-up question, pick one side clearly and give a "weil"-reason.',
          ne: 'तयारी समय शून्य हुने भएकाले सिधै "Mein Thema ist …" बाट सुरु गरेर चारै बुँदा क्रमशः नअड्किई बोल्नुहोस्। थप प्रश्नमा एउटा पक्ष स्पष्ट छानेर "weil" कारण दिनुहोस्।',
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
          'Sie möchten am Samstag mit Ihrem Nachbarn Emil den gemeinsamen Keller aufräumen und alte Kisten zum Wertstoffhof bringen (der Wertstoffhof schließt um 17:00 Uhr). Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und planen Sie den Transport.',
        promptTitle: 'Ihr Terminkalender: Samstag – Keller aufräumen & Wertstoffhof',
        cards: [
          {
            head: '08:30 – 10:30 Uhr · Belegt',
            prompt: 'Wocheneinkauf auf dem Wochenmarkt',
            cue: 'Absagen: Tut mir leid, morgens um 9 Uhr kann ich nicht, weil …',
          },
          {
            head: '11:00 – 12:30 Uhr · Belegt',
            prompt: 'Hausmeister Herr Koslowski prüft die Heizung in der Wohnung',
            cue: 'Absagen: Um 11 Uhr geht es leider nicht, da kommt …',
          },
          {
            head: '13:30 – 16:30 Uhr · FREI',
            prompt: 'Zeit für Keller aufräumen & Fahrt zum Wertstoffhof',
            cue: 'Vorschlagen: Wie wäre es ab 13:30 Uhr oder um 14:30 Uhr?',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'Einladung zum Abendessen bei Freunden',
            cue: 'Grenze nennen: Ab 17:30 Uhr bin ich schon zum Essen eingeladen.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir wollen ja am Samstag unseren Keller aufräumen und zum Wertstoffhof fahren. Hast du gleich morgens um 9 Uhr Zeit?',
            en: 'Hello Lakshmi! We want to clean out our basement and go to the recycling yard on Saturday. Are you free right at 9 AM in the morning?',
            ne: 'नमस्ते लक्ष्मी! शनिबार हामीले बेस्मेन्ट सफा गरेर रिसाइक्लिङ सेन्टर जानु छ नि। के तिमी बिहान ९ बजे नै खाली छौ?',
          },
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Um 13:30 Uhr esse ich noch mit meiner Schwester, aber ab 14:30 Uhr bin ich frei und kann das Auto meines Onkels ausleihen. Passt dir 14:30 Uhr?',
            en: 'At 1:30 PM I’m still having lunch with my sister, but I’m free from 2:30 PM and can borrow my uncle’s car. Does 2:30 PM work for you?',
            ne: 'दिउँसो १:३० बजे म दिदीसँग खाना खाँदै हुन्छु, तर २:३० बजेदेखि खाली छु र काकाको गाडी मागेर ल्याउन सक्छु। के २:३० बजे तिमीलाई मिल्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Hi Lakshmi! Wann sollen wir am Samstag den Keller aufräumen und die alten Kisten zum Wertstoffhof bringen? Geht es bei dir schon um 9 Uhr morgens?',
            marks: [
              ['schon um 9 Uhr morgens?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 9 Uhr kann ich leider nicht, weil ich auf dem Wochenmarkt einkaufe. Und von elf bis halb eins kommt der Hausmeister Herr Koslowski wegen der Heizung. Wie wäre es um 13:30 Uhr?',
            marks: [
              ['um 9 Uhr kann ich leider nicht', 'answer'],
              ['weil ich auf dem Wochenmarkt einkaufe.', 'clue'],
              ['Wie wäre es um 13:30 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Hm, um halb zwei esse ich noch mit meiner Schwester zu Mittag. Aber ab 14:30 Uhr habe ich Zeit, und ich kann den Kombi meines Onkels für die Kisten ausleihen! Passt dir 14:30 Uhr?',
            marks: [
              ['um halb zwei esse ich noch mit meiner Schwester', 'trap'],
              ['ab 14:30 Uhr habe ich Zeit', 'clue'],
              ['den Kombi meines Onkels für die Kisten ausleihen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Super, 14:30 Uhr passt perfekt! Der Wertstoffhof macht um 17 Uhr zu, und ab 17:30 Uhr bin ich zum Abendessen bei Freunden eingeladen – zwei Stunden reichen also genau. Treffen wir uns um 14:30 Uhr unten im Innenhof an der Kellertür?',
            marks: [
              ['14:30 Uhr passt perfekt!', 'answer'],
              ['ab 17:30 Uhr bin ich zum Abendessen bei Freunden eingeladen', 'clue'],
              ['unten im Innenhof an der Kellertür?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Emil)',
            gender: 'male',
            de: 'Klasse Idee! Ich parke das Auto direkt vor der Einfahrt und komme um 14:30 Uhr in den Innenhof. Bringst du bitte noch ein paar starke Müllsäcke mit?',
            marks: [
              ['um 14:30 Uhr in den Innenhof.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Klar, ich bringe Müllsäcke und Handschuhe mit! Also abgemacht: Samstag um 14:30 Uhr an der Kellertür.',
            marks: [
              ['abgemacht: Samstag um 14:30 Uhr an der Kellertür.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never say yes to a busy slot on your sheet! Politely refuse busy times using your calendar reason ("weil ..."), suggest your open afternoon slot (13:30–16:30), keep both the 17:00 closing time and your 17:30 dinner in mind, and confirm the final time, meeting spot, and transport.',
          ne: 'आफ्नो तालिकाको व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण दिएर ("weil ...") विनम्र अस्वीकार गर्नुहोस्, खाली समय (१३:३०–१६:३०) प्रस्ताव गर्नुहोस्, १७ बजे रिसाइक्लिङ सेन्टर बन्द हुने र १७:३० को डिनर दुवै याद राख्नुहोस्, अनि अन्त्यमा समय, भेट्ने ठाउँ र गाडीको व्यवस्था पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_14
