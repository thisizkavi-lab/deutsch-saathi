// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 14 · Natur & Klima).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_14 = {
  id: 'b1-14',
  level: 'b1',
  title: 'Übungssatz 14 · Natur & Klima',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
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
          'Sie hören nun fünf kurze Alltags- und Ansagetexte. Jeder Text wird zweimal abgespielt. Lösen Sie zu jedem Text zwei Aufgaben: Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach die passende Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Im Stadtpark darf man an diesem Wochenende auf der großen Wiese grillen.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Warum gilt im Stadtpark derzeit ein strenges Grillverbot?',
            options: [
              { key: 'a', text: 'Wegen einer Baustelle an den Wegen.' },
              { key: 'b', text: 'Wegen einer großen Musikveranstaltung.' },
              { key: 'c', text: 'Wegen der anhaltenden Trockenheit.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Kerstin Baumann (Gartenverein)',
                gender: 'female',
                de: 'Hallo liebe Nachbarinnen und Nachbarn, hier spricht Kerstin Baumann vom Gemeinschaftsgarten „Sonnenbeet“ in Mainz. Eigentlich wollten wir am kommenden Samstag erst ab vierzehn Uhr unsere neuen Hochbeete bepflanzen.',
                marks: [
                  ['Eigentlich wollten wir am kommenden Samstag erst ab vierzehn Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Kerstin Baumann (Gartenverein)',
                gender: 'female',
                de: 'Weil der Wetterdienst für Samstagnachmittag aber kräftige Gewitter und Starkregen ankündigt, verlegen wir unseren Arbeitseinsatz nach vorn: Wir treffen uns nun schon vormittags von neun bis zwölf Uhr am Gartentor.',
                marks: [
                  ['verlegen wir unseren Arbeitseinsatz nach vorn', 'clue'],
                  ['Wir treffen uns nun schon vormittags von neun bis zwölf Uhr am Gartentor.', 'answer'],
                ],
              },
              {
                speaker: 'Kerstin Baumann (Gartenverein)',
                gender: 'female',
                de: 'Spaten, Harken und Gießkannen leiht uns die Stadtgärtnerei, und junge Gemüsepflanzen für alle Beete habe ich bereits auf dem Wochenmarkt abgeholt. Bitte denkt aber daran, eure eigenen festen Arbeitshandschuhe mitzubringen, denn davon haben wir im Geräteschuppen leider nicht genug. Bis Samstag früh!',
                marks: [
                  ['Spaten, Harken und Gießkannen leiht uns die Stadtgärtnerei', 'trap'],
                  ['junge Gemüsepflanzen für alle Beete habe ich bereits auf dem Wochenmarkt abgeholt', 'trap'],
                  ['eure eigenen festen Arbeitshandschuhe mitzubringen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der gemeinsame Arbeitseinsatz im Garten „Sonnenbeet“ findet am Samstagnachmittag statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Planänderungs-Falle',
                  en: 'Rescheduled-Time Trap',
                  ne: 'समय सरेको जाल',
                },
                evidence: 'Wir treffen uns nun schon vormittags von neun bis zwölf Uhr am Gartentor.',
                explain: {
                  en: 'Saturday afternoon (14:00) was only the original plan ("Eigentlich"). Because thunderstorms are forecast, the workday was moved up to Saturday morning (9:00–12:00).',
                  ne: 'शनिबार दिउँसो २ बजे त पहिलेको योजना मात्र थियो ("Eigentlich")। दिउँसो हावाहुरी र पानी पर्ने भएकाले काम बिहान ९ देखि १२ बजे सारिएको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was sollen die Mitglieder am Samstag von zu Hause mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Spaten und eigene Gießkannen.' },
                  { key: 'b', label: 'b', text: 'Feste Arbeitshandschuhe.' },
                  { key: 'c', label: 'c', text: 'Junge Gemüsepflanzen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schon-vorhanden-Falle',
                  en: 'Already-Provided Trap',
                  ne: 'पहिले नै व्यवस्था भएको सामानको जाल',
                },
                evidence: 'Bitte denkt aber daran, eure eigenen festen Arbeitshandschuhe mitzubringen',
                explain: {
                  en: 'Tools and watering cans are lent by the city nursery and seedlings are already bought; members only need to bring sturdy gardening gloves.',
                  ne: 'साबेल र हजारी नगरपालिकाको नर्सरीले दिन्छ अनि बिरुवा पनि किनिसकियो; सदस्यहरूले बलियो पञ्जा मात्र घरबाट ल्याउनुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'In unserem Verbrauchertipp bei Radio Elbe geht es heute um kleine Solaranlagen für den eigenen Balkon. Frau Möller von der Energieberatung Dresden, lohnt sich so ein Balkonkraftwerk für Mieter überhaupt, oder ist der Papierkram zu kompliziert?',
                marks: [
                  ['Balkonkraftwerk für Mieter', 'clue'],
                ],
              },
              {
                speaker: 'Frau Möller (Energieberatung)',
                gender: 'female',
                de: 'Da gibt es richtig gute Nachrichten: Seit den neuen Regeln ist die Anmeldung extrem einfach geworden. Man muss keine schriftliche Genehmigung mehr beim Stromnetzbetreiber einholen – es reicht, das Gerät kurz online im zentralen Register einzutragen.',
                marks: [
                  ['keine schriftliche Genehmigung mehr beim Stromnetzbetreiber einholen', 'answer'],
                  ['online im zentralen Register einzutragen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Möller (Energieberatung)',
                gender: 'female',
                de: 'Und für alle, die in Dresden wohnen, lohnt sich der Blick auf das städtische Förderprogramm: Die Stadt zahlt derzeit einen Zuschuss von einhundertfünfzig Euro, wenn man ein Balkonkraftwerk mit mindestens zwei Solarmodulen kauft. Kosten für einen Handwerker oder für einen teuren Stromspeicher im Keller werden dabei allerdings nicht übernommen.',
                marks: [
                  ['einen Zuschuss von einhundertfünfzig Euro, wenn man ein Balkonkraftwerk mit mindestens zwei Solarmodulen kauft', 'answer'],
                  ['Handwerker', 'trap'],
                  ['Stromspeicher im Keller werden dabei allerdings nicht übernommen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Für ein Balkonkraftwerk braucht man heute keine schriftliche Erlaubnis vom Stromnetzbetreiber mehr.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Neuregelungs-Prüfung',
                  en: 'New-Rule Confirmation',
                  ne: 'नयाँ नियम पुष्टि जाँच',
                },
                evidence: 'Man muss keine schriftliche Genehmigung mehr beim Stromnetzbetreiber einholen',
                explain: {
                  en: 'Ms. Möller confirms that under the new rules you no longer need written permission ("keine schriftliche Genehmigung mehr") from the grid operator — a quick online registration is enough.',
                  ne: 'नयाँ नियमअनुसार विद्युत् ग्रिड कम्पनीबाट लिखित अनुमति ("schriftliche Genehmigung") लिनु पर्दैन, अनलाइन दर्ता गरे पुग्छ भनेर प्रस्ट भनिएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wofür zahlt die Stadt Dresden aktuell einen Zuschuss?',
                options: [
                  { key: 'a', label: 'a', text: 'Für den Kauf einer Balkon-Solaranlage mit mindestens zwei Modulen.' },
                  { key: 'b', label: 'b', text: 'Für den Einbau der Anlage durch einen Handwerker.' },
                  { key: 'c', label: 'c', text: 'Für die Anschaffung eines Stromspeichers im Keller.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschluss-Falle',
                  en: 'Not-Covered Trap',
                  ne: 'नसमेटिने खर्चको जाल',
                },
                evidence: 'Die Stadt zahlt derzeit einen Zuschuss von einhundertfünfzig Euro, wenn man ein Balkonkraftwerk mit mindestens zwei Solarmodulen kauft.',
                explain: {
                  en: 'The 150 € grant applies to buying a set with at least two solar panels. Both handyman fees and basement batteries are explicitly excluded ("nicht übernommen").',
                  ne: 'कम्तीमा दुईवटा सोलार प्यानल भएको सेट किन्दा सहरले १५० युरो अनुदान दिन्छ। मिस्त्रीको खर्च र बेसमेन्ट ब्याट्रीको पैसाचाहिँ पाइँदैन।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Sag mal, Mateo, hast du eigentlich schon den neuen Unverpackt-Laden „Ohne Hülle“ drüben in der Sanderstraße ausprobiert? Ich war diese Woche schon zweimal dort.',
                marks: [
                  ['neuen Unverpackt-Laden', 'clue'],
                  ['Ich war diese Woche schon zweimal dort.', 'trap'],
                ],
              },
              {
                speaker: 'Mateo',
                gender: 'male',
                de: 'Nein, ich bin bisher nur zweimal am Schaufenster vorbeigelaufen, habe mich aber noch gar nicht hineingetraut. Wie läuft das denn genau ab, wenn ich meine eigenen Schraubgläser für Haferflocken und Linsen mitnehme?',
                marks: [
                  ['ich bin bisher nur zweimal am Schaufenster vorbeigelaufen, habe mich aber noch gar nicht hineingetraut', 'answer'],
                ],
              },
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Das ist total unkompliziert! Gleich nach dem Reinkommen stellst du deine leeren Gläser auf die Waage an der Theke und klebst das kleine Gewichtsetikett darauf, damit du an der Kasse später nicht für das Glas mitbezahlst. Eine Pfandkarte brauchst du nicht, und Leihgläser nimmst du nur, falls du mal deine eigenen Gefäße vergessen hast.',
                marks: [
                  ['Gleich nach dem Reinkommen stellst du deine leeren Gläser auf die Waage an der Theke', 'answer'],
                  ['Eine Pfandkarte brauchst du nicht', 'trap'],
                  ['Leihgläser nimmst du nur, falls du mal deine eigenen Gefäße vergessen hast', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Mateo hat bereits zweimal im Unverpackt-Laden „Ohne Hülle“ eingekauft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Tausch-Falle',
                  en: 'Person-Swap Trap',
                  ne: 'व्यक्ति साट्ने जाल',
                },
                evidence: 'ich bin bisher nur zweimal am Schaufenster vorbeigelaufen, habe mich aber noch gar nicht hineingetraut',
                explain: {
                  en: 'Clara went twice this week — Mateo only walked past the shop window twice and hasn’t stepped inside yet.',
                  ne: 'यो हप्ता दुईपटक पसलमा गएकी त क्लारा हुन् — मातेओ त पसलको सिसाबाहिरबाट दुईपटक हिँडेका मात्र हुन्, भित्र पसेकै छैनन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was muss man im Unverpackt-Laden als Erstes tun, wenn man eigene Gläser mitbringt?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine persönliche Pfandkarte an der Kasse beantragen.' },
                  { key: 'b', label: 'b', text: 'Die leeren Gläser an der Theke abwiegen.' },
                  { key: 'c', label: 'c', text: 'Zuerst ein Leihglas aus dem Regal nehmen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ablauf-Detail-Falle',
                  en: 'First-Step Trap',
                  ne: 'पहिलो चरणको जाल',
                },
                evidence: 'Gleich nach dem Reinkommen stellst du deine leeren Gläser auf die Waage an der Theke',
                explain: {
                  en: 'Right after walking in, you weigh your empty jars on the counter scale so you don’t pay for the glass weight later. No deposit card is needed, and loan jars are only for people who forgot theirs.',
                  ne: 'भित्र पस्नेबित्तिकै काउन्टरको तराजुमा खाली सिसी जोख्नुपर्छ ताकि सिसीको तौलको पैसा नतिर्न परोस्। डिपोजिट कार्ड चाहिँदैन र भाडाको सिसी त आफ्नो बिर्सेमा मात्र लिने हो।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Rangerin (Nationalpark Eifel)',
                gender: 'female',
                de: 'Liebe Besucherinnen und Besucher des Nationalparks Eifel, bitte achten Sie heute auf eine wichtige Wegänderung rund um den Urftsee. Die umgestürzten Bäume vom Frühlingssturm wurden zwar schon vor Wochen weggeräumt, trotzdem bleibt der schmale Wanderweg durch das Bachtal bis Ende Juni komplett gesperrt.',
                marks: [
                  ['Die umgestürzten Bäume vom Frühlingssturm wurden zwar schon vor Wochen weggeräumt', 'trap'],
                  ['trotzdem bleibt der schmale Wanderweg durch das Bachtal bis Ende Juni komplett gesperrt', 'clue'],
                ],
              },
              {
                speaker: 'Rangerin (Nationalpark Eifel)',
                gender: 'female',
                de: 'Der Grund ist erfreulich: Direkt über dem Tal brütet wieder ein Paar seltener Schwarzstörche, das absolute Ruhe braucht. Bitte bleiben Sie deshalb unbedingt auf den freigegebenen Routen und respektieren Sie die Absperrungen.',
                marks: [
                  ['Direkt über dem Tal brütet wieder ein Paar seltener Schwarzstörche, das absolute Ruhe braucht.', 'answer'],
                ],
              },
              {
                speaker: 'Rangerin (Nationalpark Eifel)',
                gender: 'female',
                de: 'Wenn Sie heute zur großen Aussichtsplattform am See wandern möchten, folgen Sie einfach dem gelb markierten Umweg durch den alten Buchenwald – die Strecke verlängert sich dadurch nur um etwa zwanzig Minuten. Die kleine Holzbrücke am Fluss gehört zum Schutzgebiet und ist ebenfalls gesperrt, und der Linienbus ab dem Nordeingang fährt heute nur zurück zum Bahnhof.',
                marks: [
                  ['folgen Sie einfach dem gelb markierten Umweg durch den alten Buchenwald', 'answer'],
                  ['Holzbrücke am Fluss gehört zum Schutzgebiet und ist ebenfalls gesperrt', 'trap'],
                  ['Linienbus ab dem Nordeingang fährt heute nur zurück zum Bahnhof', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Der Wanderweg durch das Bachtal ist zurzeit wegen umgestürzter Bäume gesperrt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Alter-vs.-Neuer-Grund-Falle',
                  en: 'Old vs. Real Reason Trap',
                  ne: 'पुरानो र वास्तविक कारण साट्ने जाल',
                },
                evidence: 'Direkt über dem Tal brütet wieder ein Paar seltener Schwarzstörche, das absolute Ruhe braucht.',
                explain: {
                  en: 'The fallen storm trees were cleared weeks ago. The real reason for the closure is a pair of rare black storks nesting above the valley.',
                  ne: 'हुरीले ढालेका रूख त हप्तौँअगाडि हटाइसकियो। अहिले बाटो बन्द हुनुको असली कारण दुर्लभ कालो गरुडले त्यहाँ गुँड बनाएकाले शान्ति चाहिनु हो।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wie gelangen Wandernde heute zur Aussichtsplattform am See?',
                options: [
                  { key: 'a', label: 'a', text: 'Über einen gelb ausgeschilderten Umweg durch den Buchenwald.' },
                  { key: 'b', label: 'b', text: 'Mit dem Linienbus ab dem Nordeingang.' },
                  { key: 'c', label: 'c', text: 'Über die kleine Holzbrücke am Fluss.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Umleitungs-Falle',
                  en: 'Detour-Option Trap',
                  ne: 'वैकल्पिक बाटो पहिचान',
                },
                evidence: 'folgen Sie einfach dem gelb markierten Umweg durch den alten Buchenwald',
                explain: {
                  en: 'Hikers should follow the yellow-marked detour through the beech forest. The wooden bridge is also closed, and the bus from the north gate only heads back to the train station.',
                  ne: 'यात्रुहरूले जङ्गल हुँदै पहेँलो चिह्न लगाइएको वैकल्पिक बाटो समात्नुपर्छ। काठको पुल पनि बन्द छ र बस त स्टेसन फर्किन मात्र जान्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Wetterredakteur (Welle Neckar)',
                gender: 'male',
                de: 'Liebe Hörerinnen und Hörer in Stuttgart, heute erwartet uns der heißeste Tag der Woche mit bis zu sechsunddreißig Grad in der Innenstadt. Die Stadtverwaltung hat deshalb ihren Hitze-Aktionsplan gestartet.',
                marks: [
                  ['sechsunddreißig Grad', 'clue'],
                  ['Hitze-Aktionsplan gestartet', 'clue'],
                ],
              },
              {
                speaker: 'Wetterredakteur (Welle Neckar)',
                gender: 'male',
                de: 'Alle fünf städtischen Bibliotheken öffnen heute ihre klimatisierten Lesesäle als kostenlose Abkühlräume für die gesamte Bevölkerung – man braucht keinen Bibliotheksausweis und bekommt am Eingang frisches Leitungswasser gratis.',
                marks: [
                  ['öffnen heute ihre klimatisierten Lesesäle als kostenlose Abkühlräume für die gesamte Bevölkerung', 'answer'],
                  ['braucht keinen Bibliotheksausweis', 'clue'],
                ],
              },
              {
                speaker: 'Wetterredakteur (Welle Neckar)',
                gender: 'male',
                de: 'Auch für das Freibad am Höhenpark gibt es eine praktische Änderung: Wegen der warmen Abendluft bleibt das Bad heute zwei Stunden länger als üblich geöffnet, nämlich bis zweiundzwanzig Uhr. Der Eintrittspreis bleibt regulär, und auf der großen Liegewiese wurden extra zusätzliche Sonnensegel aufgespannt, sodass sie voll nutzbar bleibt.',
                marks: [
                  ['bleibt das Bad heute zwei Stunden länger als üblich geöffnet, nämlich bis zweiundzwanzig Uhr', 'answer'],
                  ['Eintrittspreis bleibt regulär', 'trap'],
                  ['Liegewiese wurden extra zusätzliche Sonnensegel aufgespannt', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'In den städtischen Bibliotheken können sich heute alle Menschen kostenlos abkühlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zugangs-Bestätigung',
                  en: 'Open-Access Check',
                  ne: 'सबैका लागि खुला पुष्टि',
                },
                evidence: 'öffnen heute ihre klimatisierten Lesesäle als kostenlose Abkühlräume für die gesamte Bevölkerung',
                explain: {
                  en: 'All five city libraries open their air-conditioned reading rooms as free cooling rooms for everyone ("für die gesamte Bevölkerung"), with no library card needed.',
                  ne: 'पाँचवटै नगर पुस्तकालयले सबै नागरिकका लागि निःशुल्क चिसो कोठा खोलेका छन् र कार्ड पनि चाहिँदैन।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was ist heute im Freibad am Höhenpark anders als sonst?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Nachmittag muss man keinen Eintritt bezahlen.' },
                  { key: 'b', label: 'b', text: 'Die große Liegewiese bleibt wegen der Hitze gesperrt.' },
                  { key: 'c', label: 'c', text: 'Man kann dort abends zwei Stunden länger schwimmen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Öffnungszeit-vs.-Preis-Falle',
                  en: 'Hours vs. Price Trap',
                  ne: 'समय र शुल्क साट्ने जाल',
                },
                evidence: 'bleibt das Bad heute zwei Stunden länger als üblich geöffnet, nämlich bis zweiundzwanzig Uhr',
                explain: {
                  en: 'Option c matches: the pool stays open two hours later until 22:00. Admission remains regular price, and the lawn stays open with extra shade sails.',
                  ne: 'c सही छ: पौडी पोखरी राति १० बजेसम्म सामान्यभन्दा दुई घण्टा बढी खुल्छ। टिकट दर पुरानै छ र घाँसे चौर पनि छायाको पाल राखेर खुला राखिएको छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Information / Führung (1× EINMAL · Aufgaben 11–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Einführung bei einer Führung durch den neuen Klimagarten „Grüne Mitte“ in Freiburg. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und wählen Sie danach jeweils die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert der geführte Rundgang durch den Klimagarten?',
          options: [
            { key: 'a', text: 'Etwa vierzig Minuten.' },
            { key: 'b', text: 'Ungefähr eine Viertelstunde.' },
            { key: 'c', text: 'Knapp zwei Stunden.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Dr. Sonja Weber',
                gender: 'female',
                de: 'Herzlich willkommen im neuen Klimagarten „Grüne Mitte“ hier in Freiburg! Ich bin Sonja Weber, Biologin und Leiterin dieser Anlage. In den kommenden vierzig Minuten zeige ich Ihnen, wie wir auf einer früheren grauen Betonfläche einen lebendigen Lernort für Klimaschutz im Alltag geschaffen haben.',
                marks: [
                  ['Klimagarten „Grüne Mitte“', 'clue'],
                  ['vierzig Minuten', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sonja Weber',
                gender: 'female',
                de: 'Schauen Sie zuerst hier rechts auf die großen blauen Speicher unter dem Holzdach. Von allen Dächern unseres Geländes fließt das Regenwasser über Filter direkt in diese unterirdischen Tanks – insgesamt zwanzigtausend Liter. Als Trinkwasser für unsere Teeküche ist es natürlich nicht geeignet, und wir leiten es auch nicht einfach in den nächsten Bach ab. Stattdessen versorgen wir damit in trockenen Sommerwochen fast vollständig unsere Gemüse- und Kräuterbeete.',
                marks: [
                  ['Als Trinkwasser für unsere Teeküche ist es natürlich nicht geeignet', 'trap'],
                  ['leiten es auch nicht einfach in den nächsten Bach ab', 'trap'],
                  ['versorgen wir damit in trockenen Sommerwochen fast vollständig unsere Gemüse- und Kräuterbeete.', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sonja Weber',
                gender: 'female',
                de: 'Gleich nebenan steht unsere neue Balkon-Solarwand, die vor allem für Mieterinnen und Mieter gedacht ist. Dort sind drei echte Balkonkraftwerke an beweglichen Geländern angebracht. Besucher können die Module selbst kippen und an einer Anzeige sofort ablesen, wie stark sich der Stromertrag verändert, wenn man den Neigungswinkel zur Sonne anpasst. Eigene Module bauen wir hier nicht zusammen, und Stromverträge vermitteln wir ebenfalls nicht – es geht rein um neutrale Information.',
                marks: [
                  ['wie stark sich der Stromertrag verändert, wenn man den Neigungswinkel zur Sonne anpasst', 'answer'],
                  ['Eigene Module bauen wir hier nicht zusammen', 'trap'],
                  ['Stromverträge vermitteln wir ebenfalls nicht', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sonja Weber',
                gender: 'female',
                de: 'Wenn wir jetzt in den Innenhof weitergehen, spüren Sie sofort, dass es hier vier bis fünf Grad kühler ist als draußen auf der Straße. Wir verzichten komplett auf elektrische Klimaanlagen und lassen den Hof auch in der Mittagshitze bewusst offen. Unser Geheimnis ist ganz einfach: Dichte Kletterpflanzen spenden über dem Holzgerüst Schatten, und helle Natursteine am Boden werfen das Sonnenlicht zurück, statt die Wärme zu speichern.',
                marks: [
                  ['verzichten komplett auf elektrische Klimaanlagen', 'trap'],
                  ['lassen den Hof auch in der Mittagshitze bewusst offen', 'trap'],
                  ['Dichte Kletterpflanzen spenden über dem Holzgerüst Schatten, und helle Natursteine am Boden werfen das Sonnenlicht zurück', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sonja Weber',
                gender: 'female',
                de: 'Im hinteren Teil liegen unsere dreißig gemeinschaftlichen Hochbeete. Viele Gäste fragen uns, ob man dafür eine Gärtner-Ausbildung braucht oder ob nur Familien aus derselben Straße mitmachen dürfen. Ganz im Gegenteil: Jede Person aus dem Stadtteil kann nach einer kurzen Anmeldung ein kleines Beet übernehmen – Anfänger lernen hier direkt von den erfahreneren Nachbarn.',
                marks: [
                  ['Gärtner-Ausbildung braucht', 'trap'],
                  ['nur Familien aus derselben Straße', 'trap'],
                  ['Jede Person aus dem Stadtteil kann nach einer kurzen Anmeldung ein kleines Beet übernehmen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sonja Weber',
                gender: 'female',
                de: 'Noch ein Veranstaltungshinweis zum Abschluss unserer Einführung: Diesen Sonntag findet bei uns von elf bis sechzehn Uhr eine kostenlose Tauschbörse für Saatgut und junge Balkonpflanzen statt. Wer zu viele Tomaten- oder Basilikumpflänzchen gezogen hat, bringt sie einfach vorbei und nimmt dafür neue Sorten mit. Der Flohmarkt für gebrauchte Gartengeräte folgt erst im Oktober, und unser Vortrag über Alpen-Nationalparks musste leider in den November verschoben werden.',
                marks: [
                  ['Diesen Sonntag findet bei uns von elf bis sechzehn Uhr eine kostenlose Tauschbörse für Saatgut und junge Balkonpflanzen statt.', 'answer'],
                  ['Flohmarkt für gebrauchte Gartengeräte folgt erst im Oktober', 'trap'],
                  ['Vortrag über Alpen-Nationalparks musste leider in den November verschoben werden', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sonja Weber',
                gender: 'female',
                de: 'Wenn Sie Fragen haben, stellen Sie diese gern jederzeit unterwegs. Bitte bleiben Sie auf den geschotterten Wegen, damit unsere Wildblumenwiesen ungestört blühen können. Kommen Sie nun bitte mit zur ersten Station!',
                marks: [
                  ['geschotterten Wegen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wofür wird das gesammelte Regenwasser im Klimagarten genutzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Als Trinkwasser für die kleine Teeküche.' },
                  { key: 'b', label: 'b', text: 'Um den nahe gelegenen Bach mit Wasser zu füllen.' },
                  { key: 'c', label: 'c', text: 'Zum Gießen der Gemüse- und Kräuterbeete im Sommer.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausschluss-und-Stattdessen-Falle',
                  en: 'Not-A-Instead-C Trap',
                  ne: 'होइन बरु यो जाल',
                },
                evidence: 'versorgen wir damit in trockenen Sommerwochen fast vollständig unsere Gemüse- und Kräuterbeete.',
                explain: {
                  en: 'Dr. Weber rules out both drinking water and draining into the creek, then explains with "Stattdessen" that the rainwater waters the vegetable and herb beds in dry summer weeks.',
                  ne: 'पिउन र खोलामा बगाउन होइन, सुक्खा गर्मी हप्तामा तरकारी र जडीबुटीको ड्याङमा पानी हाल्न प्रयोग गरिन्छ भनेर प्रस्ट भनिएको छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was können Besucherinnen und Besucher an der Balkon-Solarwand testen?',
                options: [
                  { key: 'a', label: 'a', text: 'Wie sich der Winkel zur Sonne auf die Strommenge auswirkt.' },
                  { key: 'b', label: 'b', text: 'Wie man ein einfaches Solarmodul selbst zusammenbaut.' },
                  { key: 'c', label: 'c', text: 'Welcher Stromanbieter den günstigsten Tarif anbietet.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kontrast-Detail-Falle',
                  en: 'Function-Detail Trap',
                  ne: 'कार्य विवरणको जाल',
                },
                evidence: 'wie stark sich der Stromertrag verändert, wenn man den Neigungswinkel zur Sonne anpasst',
                explain: {
                  en: 'Visitors can tilt real balcony panels and see right away how the angle to the sun changes power output ("Stromertrag"). Building panels and switching contracts are explicitly ruled out.',
                  ne: 'आगन्तुकहरूले सोलार प्यानलको कोण मिलाएर घामअनुसार बिजुली उत्पादन कसरी बदलिन्छ भनेर प्रत्यक्ष हेर्न सक्छन्। प्यानल बनाउने र सम्झौता बदल्ने काम त्यहाँ हुँदैन।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Warum bleibt es im Innenhof auch an heißen Tagen angenehm kühl?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil unter den Bänken leise Klimaanlagen laufen.' },
                  { key: 'b', label: 'b', text: 'Weil Kletterpflanzen Schatten geben und helle Steine die Sonne reflektieren.' },
                  { key: 'c', label: 'c', text: 'Weil der Innenhof während der Mittagshitze geschlossen bleibt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verzicht-Falle',
                  en: 'No-AC Trap',
                  ne: 'एसी नभएको जाल',
                },
                evidence: 'Dichte Kletterpflanzen spenden über dem Holzgerüst Schatten, und helle Natursteine am Boden werfen das Sonnenlicht zurück',
                explain: {
                  en: 'They avoid electric AC completely and keep the courtyard open at noon. Thick climbing plants create shade and light natural stones bounce sunlight back.',
                  ne: 'विद्युतीय एसी राखेको छैन र दिउँसो पनि चोक खुला रहन्छ। लहरे बिरुवाको छाया र भुइँको उज्यालो ढुङ्गाले घाम परावर्तन गरेर शीतल बनाउँछ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wer kann im Klimagarten eines der dreißig Hochbeete pflegen?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur Familien mit Kindern aus derselben Straße.' },
                  { key: 'b', label: 'b', text: 'Nur Menschen mit nachgewiesener Gartenerfahrung.' },
                  { key: 'c', label: 'c', text: 'Alle Bewohnerinnen und Bewohner des Stadtteils nach kurzer Anmeldung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Exklusivitäts-Falle',
                  en: 'Only-Group Trap',
                  ne: 'सीमित समूहको जाल',
                },
                evidence: 'Jede Person aus dem Stadtteil kann nach einer kurzen Anmeldung ein kleines Beet übernehmen',
                explain: {
                  en: 'The speaker introduces the two myths ("Gärtner-Ausbildung", "nur Familien aus derselben Straße") and rejects them with "Ganz im Gegenteil": anyone in the district can sign up.',
                  ne: '"Ganz im Gegenteil" (त्यसको ठीक उल्टो) भनेर अघिल्ला दुवै शर्त काटिएको छ: टोलको जोकोहीले छोटो दर्ता गरेर ड्याङ लिन पाउँछ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welche Sonderveranstaltung findet an diesem Sonntag im Klimagarten statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine kostenlose Tauschbörse für Samen und junge Pflanzen.' },
                  { key: 'b', label: 'b', text: 'Ein Flohmarkt für gebrauchte Gartengeräte.' },
                  { key: 'c', label: 'c', text: 'Ein Vortrag über Nationalparks in den Alpen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Termin-Verwechslungs-Falle',
                  en: 'Date-Swap Trap',
                  ne: 'मिति साट्ने जाल',
                },
                evidence: 'Diesen Sonntag findet bei uns von elf bis sechzehn Uhr eine kostenlose Tauschbörse für Saatgut und junge Balkonpflanzen statt.',
                explain: {
                  en: 'This Sunday is the free seed and seedling swap. The tool flea market isn’t until October, and the Alpine national parks talk was moved to November.',
                  ne: 'यो आइतबार बीउ र बिरुवा साट्ने निःशुल्क कार्यक्रम छ। औजारको मेला अक्टोबरमा र नेसनल पार्कको प्रस्तुति नोभेम्बरमा सरेको छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Alltagsgespräch (1× EINMAL · Aufgaben 16–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei Bekannten, die sich am Samstagvormittag in Heidelberg auf dem Wochenmarkt treffen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Tobias und Lakshmi treffen sich zufällig auf dem Wochenmarkt.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Hey Lakshmi, was für eine schöne Überraschung, dich hier auf dem Wochenmarkt zu sehen! Kaufst du fürs Wochenende ein?',
                marks: [
                  ['auf dem Wochenmarkt', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hallo Tobias! Ja, ich brauche noch frische Zucchini und Kräuter für unsere WG. Und übrigens: Erinnerst du dich noch an unsere Idee mit dem Balkonkraftwerk? Seit letztem Monat hängt es endlich an unserem Südbalkon!',
                marks: [
                  ['Idee mit dem Balkonkraftwerk', 'clue'],
                  ['Seit letztem Monat hängt es endlich an unserem Südbalkon!', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Echt jetzt? Wie cool! Aber ich dachte, eure Vermieterin war anfangs ziemlich streng und wollte das gar nicht erlauben?',
                marks: [
                  ['Vermieterin war anfangs ziemlich streng', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stimmt, am Anfang hatte sie Sorge, dass wir Löcher in die frisch gestrichene Fassade bohren müssen. Als wir ihr dann aber gezeigt haben, dass die Halterung nur mit stabilen Klemmen am Metallgeländer befestigt wird und keinerlei Spuren hinterlässt, hat sie sofort schriftlich zugestimmt.',
                marks: [
                  ['hatte sie Sorge', 'clue'],
                  ['hat sie sofort schriftlich zugestimmt.', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Super gelöst! Und merkt ihr das schon deutlich auf der Stromrechnung? Zahlt ihr im Sommer überhaupt nichts mehr dazu?',
                marks: [
                  ['Zahlt ihr im Sommer überhaupt nichts mehr dazu?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Na ja, ganz auf null kommen wir natürlich nicht, vor allem abends läuft der normale Strom weiter. Aber wenn wir die Waschmaschine und die Spülmaschine mittags bei voller Sonne einschalten, sparen wir ungefähr ein Viertel unserer monatlichen Stromkosten. Und in drei Jahren hat sich der Kaufpreis wohl schon gelohnt.',
                marks: [
                  ['ganz auf null kommen wir natürlich nicht', 'answer'],
                  ['sparen wir ungefähr ein Viertel unserer monatlichen Stromkosten', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Das klingt richtig vernünftig. Bei mir dreht sich in der Freizeit gerade alles um unseren neuen Gemeinschaftsgarten am Neckarufer. Allein hätte ich gar nicht genug Zeit für ein ganzes Stück Land, deshalb teile ich mir ein großes Beet mit zwei netten Nachbarn aus meinem Haus.',
                marks: [
                  ['Allein hätte ich gar nicht genug Zeit', 'clue'],
                  ['teile ich mir ein großes Beet mit zwei netten Nachbarn aus meinem Haus.', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das ist bestimmt toll im Frühling! Aber wie habt ihr das eigentlich in den extrem heißen Juliwochen geschafft? Bei mir auf dem Balkon sind die Basilikumblätter schon nach einem Tag welk geworden.',
                marks: [
                  ['extrem heißen Juliwochen', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Oh ja, das war echt anstrengend! Normalerweise reicht zweimal Gießen pro Woche locker aus, aber in dieser Hitzewelle im Juli mussten wir fast jeden frühen Morgen und oft auch spät abends noch mal mit der Gießkanne ausrücken, sonst wäre der ganze Salat vertrocknet.',
                marks: [
                  ['Normalerweise reicht zweimal Gießen pro Woche', 'trap'],
                  ['in dieser Hitzewelle im Juli mussten wir fast jeden frühen Morgen und oft auch spät abends noch mal mit der Gießkanne ausrücken', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Wahnsinn, wie stark man die Trockenheit mittlerweile selbst mitten in der Stadt spürt. Apropos nachhaltiger Alltag: Du gehst doch öfter in diesen Unverpackt-Laden in der Weststadt, oder?',
                marks: [
                  ['Unverpackt-Laden in der Weststadt', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Ja, ungefähr alle zwei Wochen mit meinen Stoffbeuteln. Und du? Machst du inzwischen alle deine Einkäufe komplett ohne Verpackung?',
                marks: [
                  ['alle deine Einkäufe komplett ohne Verpackung?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nicht ganz alles. Haferflocken, Reis, Nüsse und Linsen hole ich mir tatsächlich immer lose im Unverpackt-Laden. Aber frisches Obst und Gemüse kaufe ich lieber direkt hier auf dem Markt, und Milch im Pfandglas gibt es im normalen Supermarkt um die Ecke deutlich günstiger.',
                marks: [
                  ['Nicht ganz alles.', 'answer'],
                  ['frisches Obst und Gemüse kaufe ich lieber direkt hier auf dem Markt, und Milch im Pfandglas gibt es im normalen Supermarkt um die Ecke deutlich günstiger.', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Klingt nach einer sehr realistischen Mischung! Sag mal, hast du morgen am Sonntag schon etwas vor? Das Wetter soll endlich etwas kühler werden – hast du Lust auf eine gemütliche Wanderung durch den Naturpark Odenwald?',
                marks: [
                  ['morgen am Sonntag', 'clue'],
                  ['Lust auf eine gemütliche Wanderung durch den Naturpark Odenwald?', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Au ja, super gern! Nach der ganzen Prüfungslernerei brauche ich dringend frische Waldluft. Lass uns um neun Uhr den Regionalzug nehmen – ich packe wiederverwendbare Brotdosen und eine große Flasche Wasser ein!',
                marks: [
                  ['Au ja, super gern!', 'answer'],
                  ['um neun Uhr den Regionalzug nehmen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Lakshmis WG betreibt seit dem letzten Monat eine kleine Solaranlage am Balkon.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte-Bestätigung',
                  en: 'Direct Confirmation',
                  ne: 'सीधा पुष्टि जाँच',
                },
                evidence: 'Seit letztem Monat hängt es endlich an unserem Südbalkon!',
                explain: {
                  en: 'Lakshmi explicitly tells Tobias that their shared flat’s balcony solar panel has finally been hanging on their south balcony since last month.',
                  ne: 'अघिल्लो महिनादेखि नै आफ्नो दक्षिणतिरको बाल्कोनीमा सोलार प्यानल जडान भइसक्यो भनेर लक्ष्मीले सिधै बताएकी छन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Die Vermieterin hat das Balkonkraftwerk am Ende verboten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfangsbedenken-vs.-Ergebnis-Falle',
                  en: 'Initial Worry vs. Final Yes Trap',
                  ne: 'सुरुको शङ्का र अन्तिम निर्णयको जाल',
                },
                evidence: 'hat sie sofort schriftlich zugestimmt.',
                explain: {
                  en: 'The landlady only worried at first about drilling holes; once she saw the clamp mounts leave zero damage, she gave written approval right away.',
                  ne: 'घरधनीलाई सुरुमा भित्तामा प्वाल पार्नुपर्छ कि भन्ने चिन्ता मात्र थियो; क्ल्याम्पले दाग नबस्ने देखेपछि उनले तुरुन्तै लिखित सहमति दिइन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Im Sommer deckt das Balkonkraftwerk den gesamten Stromverbrauch der WG.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Alles-vs.-Teil-Falle',
                  en: 'All vs. Partial Trap',
                  ne: 'पूरा र आंशिक बीचको जाल',
                },
                evidence: 'ganz auf null kommen wir natürlich nicht',
                explain: {
                  en: 'They do not reach zero electricity costs ("ganz auf null kommen wir natürlich nicht"); they save about a quarter ("ein Viertel") of their monthly bill.',
                  ne: 'बिजुली बिल पूरै शून्य त हुँदैन, मासिक खर्चको करिब एक चौथाइ ("ein Viertel") मात्र बचत हुन्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Tobias kümmert sich im Gemeinschaftsgarten nicht allein um sein Beet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Verneinungs-Paraphrase',
                  en: 'Negative Paraphrase ("nicht allein" = shared)',
                  ne: 'नकारात्मक शब्दको अर्थ मिलान',
                },
                evidence: 'teile ich mir ein großes Beet mit zwei netten Nachbarn aus meinem Haus.',
                explain: {
                  en: 'Tobias says he wouldn’t have enough time alone, so he shares ("teile ich mir") one large bed with two neighbors from his building.',
                  ne: 'एक्लै भ्याउँदिनँ भनेर टोबियासले घरकै दुई छिमेकीसँग मिलेर ("teile ich mir") ठूलो ड्याङको हेरचाह गर्छन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Während der Hitze im Juli musste Tobias’ Gruppe viel öfter gießen als gewöhnlich.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Normal-vs.-Ausnahme-Vergleich',
                  en: 'Normal vs. Heatwave Check',
                  ne: 'सामान्य अवस्था र गर्मी लहरको तुलना',
                },
                evidence: 'in dieser Hitzewelle im Juli mussten wir fast jeden frühen Morgen und oft auch spät abends noch mal mit der Gießkanne ausrücken',
                explain: {
                  en: 'Normally twice a week is enough, but during the July heatwave they had to water almost every morning and often late evenings too.',
                  ne: 'सामान्य बेला हप्तामा दुईपटक पानी हाले पुग्थ्यो, तर जुलाईको गर्मी लहरमा प्रायः हरेक बिहान र बेलुका पानी हाल्नुपरेको थियो।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Lakshmi kauft sämtliche Lebensmittel nur noch im Unverpackt-Laden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Sämtliche-Falle',
                  en: 'All-Without-Exception Trap',
                  ne: '"सबै मात्र" भन्ने अतिशयोक्ति जाल',
                },
                evidence: 'Nicht ganz alles.',
                explain: {
                  en: 'Lakshmi buys dry goods like oats, rice, nuts, and lentils packaging-free, but gets fresh produce at the weekly market and returnable-bottle milk at the regular supermarket.',
                  ne: 'लक्ष्मीले ओट्स, चामल र दाल मात्र प्याकेजिङबिनाको पसलबाट किन्छिन्; तरकारी हाटबजारबाट र सिसीको दूध नजिकको सुपरमार्केटबाट ल्याउँछिन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Die beiden verabreden sich für Sonntag zu einer gemeinsamen Wanderung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zustimmungs-Prüfung',
                  en: 'Plan-Agreement Check',
                  ne: 'योजना सहमति जाँच',
                },
                evidence: 'Au ja, super gern!',
                explain: {
                  en: 'When Tobias invites Lakshmi on a Sunday hike in the Odenwald nature park, she immediately agrees ("Au ja, super gern!") and suggests the 9:00 regional train.',
                  ne: 'टोबियासले आइतबार ओडेनवाल्ड नेचर पार्कमा हाइकिङ जाने प्रस्ताव राख्दा लक्ष्मीले तुरुन्तै खुसी भएर स्वीकार गर्छिन् र ९ बजेको रेल समात्ने कुरा गर्छिन्।',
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
          'Sie hören nun eine Radiodiskussion zum Thema „Hitzesommer in der Stadt: Brauchen wir strenge Pflichten für mehr Grün?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Herr Schäfer (b) oder Frau Demir (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In dicht bebauten Innenstädten steigen die Sommertemperaturen deutlich stärker als auf dem Land.',
          options: [
            { key: 'a', text: 'Moderatorin Anja Richter' },
            { key: 'b', text: 'Martin Schäfer' },
            { key: 'c', text: 'Leyla Demir' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Guten Abend bei „Klima im Gespräch“! Die Sommer werden spürbar heißer, und gerade in dicht bebauten Innenstädten steigen die Temperaturen oft deutlich stärker als im grünen Umland. Wie machen wir unsere Städte wieder lebenswert – helfen nur strenge Vorschriften oder eher freiwillige Initiativen? Dazu begrüße ich den Stadtplaner Martin Schäfer und Leyla Demir, Vorsitzende eines Nachbarschafts- und Hausbesitzervereins. Willkommen!',
                marks: [
                  ['dicht bebauten Innenstädten steigen die Temperaturen oft deutlich stärker als im grünen Umland', 'clue'],
                  ['strenge Vorschriften oder eher freiwillige Initiativen', 'clue'],
                ],
              },
              {
                speaker: 'Martin Schäfer',
                gender: 'male',
                de: 'Schönen guten Abend! Aus stadtplanerischer Sicht ist das Hauptproblem offensichtlich: Unsere Innenstädte sind schlicht zu stark versiegelt. Dunkle Asphaltstraßen und Parkplätze heizen sich tagsüber extrem auf und strahlen diese gespeicherte Hitze noch weit bis in die Nacht hinein ab – deshalb kühlen viele Schlafzimmer im Sommer gar nicht mehr ab.',
                marks: [
                  ['Dunkle Asphaltstraßen und Parkplätze heizen sich tagsüber extrem auf und strahlen diese gespeicherte Hitze noch weit bis in die Nacht hinein ab', 'answer'],
                ],
              },
              {
                speaker: 'Leyla Demir',
                gender: 'female',
                de: 'Das erleben wir alle jeden Juli hautnah, Herr Schäfer. Trotzdem mache ich mir große Sorgen, wenn die Politik jetzt pauschal teure Pflichten beschließt. Gerade viele ältere Eigentümerinnen und Eigentümer mit kleiner Rente können sich eine aufwendige Dachbegrünung ohne kräftige staatliche Zuschüsse schlicht nicht leisten.',
                marks: [
                  ['Gerade viele ältere Eigentümerinnen und Eigentümer mit kleiner Rente können sich eine aufwendige Dachbegrünung ohne kräftige staatliche Zuschüsse schlicht nicht leisten.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Und die Hitze hat längst auch wirtschaftliche Folgen für unsere Innenstädte. Eine aktuelle Umfrage des Handelsverbands zeigt nämlich, dass fast zwei Drittel der Befragten bei Temperaturen über dreißig Grad ganz auf einen Einkaufsbummel im Zentrum verzichten und lieber zu Hause bleiben.',
                marks: [
                  ['dass fast zwei Drittel der Befragten bei Temperaturen über dreißig Grad ganz auf einen Einkaufsbummel im Zentrum verzichten', 'answer'],
                ],
              },
              {
                speaker: 'Leyla Demir',
                gender: 'female',
                de: 'Eben, genau das spüren die kleinen Läden bei uns im Viertel! Aber meine Erfahrung im Nachbarschaftsverein zeigt etwas Wichtiges: Wenn Anwohnende freiwillig zusammen ihren Innenhof entsiegeln oder gemeinsam Hochbeete anlegen, stehen fast alle dahinter. Solche gemeinsamen Projekte stoßen auf viel mehr Zustimmung als starre Verbote von oben.',
                marks: [
                  ['Wenn Anwohnende freiwillig zusammen ihren Innenhof entsiegeln oder gemeinsam Hochbeete anlegen', 'clue'],
                  ['Solche gemeinsamen Projekte stoßen auf viel mehr Zustimmung als starre Verbote von oben.', 'answer'],
                ],
              },
              {
                speaker: 'Martin Schäfer',
                gender: 'male',
                de: 'Nachbarschaftsgärten sind wunderbar für den Zusammenhalt, da widerspreche ich gar nicht. Für das Stadtklima allein reichen bunte Blumenkästen aber leider nicht aus. Messungen beweisen eindeutig, dass ein paar große, tief wurzelnde Straßenbäume ein Wohnviertel viel wirksamer herunterkühlen als Dutzende kleine Kübelpflanzen.',
                marks: [
                  ['Nachbarschaftsgärten sind wunderbar', 'trap'],
                  ['dass ein paar große, tief wurzelnde Straßenbäume ein Wohnviertel viel wirksamer herunterkühlen als Dutzende kleine Kübelpflanzen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Neben Schatten durch Bäume fordern viele Ärztinnen und Ärzte auch leichteren Zugang zu Wasser unterwegs. Schaut man in Nachbarländer wie Österreich oder die Schweiz, stehen dort längst kostenlose Trinkwasserbrunnen an fast jedem größeren Platz und an vielen Haltestellen – da hat Deutschland noch deutlich Nachholbedarf.',
                marks: [
                  ['stehen dort längst kostenlose Trinkwasserbrunnen an fast jedem größeren Platz und an vielen Haltestellen', 'answer'],
                ],
              },
              {
                speaker: 'Martin Schäfer',
                gender: 'male',
                de: 'Absolut, Trinkbrunnen sind eine günstige Maßnahme mit riesiger Wirkung! Und wenn wir noch einmal über gesetzliche Regeln sprechen: Bestehende Altbauten will niemand überfordern. Aber bei allen künftigen Neubauten sollten begrünte Dächer und helle, sonnenabweisende Fassaden meiner Meinung nach verbindlich im Baugesetz stehen.',
                marks: [
                  ['bei allen künftigen Neubauten sollten begrünte Dächer und helle, sonnenabweisende Fassaden meiner Meinung nach verbindlich im Baugesetz stehen.', 'answer'],
                ],
              },
              {
                speaker: 'Leyla Demir',
                gender: 'female',
                de: 'Bei Neubauten finde ich feste Vorgaben tatsächlich deutlich fairer als bei alten Häusern! Ein sensibles Thema bleibt bei uns im Viertel aber der Platz auf der Straße. Viele Nachbarn wären durchaus bereit, einzelne Autoparkplätze zugunsten neuer Bäume aufzugeben – aber nur, wenn sie dafür wenigstens sichere, überdachte Fahrradständer direkt vor der Haustür bekommen.',
                marks: [
                  ['einzelne Autoparkplätze zugunsten neuer Bäume aufzugeben', 'clue'],
                  ['wenn sie dafür wenigstens sichere, überdachte Fahrradständer direkt vor der Haustür bekommen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Das klingt nach einem sehr vernünftigen Kompromiss: mehr Bäume und Wasser für heiße Tage, klare Regeln für Neubauten und praktische Lösungen für die Anwohnenden. Herr Schäfer, haben Sie noch einen kurzen Wunsch für den kommenden Sommer?',
                marks: [
                  ['vernünftigen Kompromiss', 'clue'],
                ],
              },
              {
                speaker: 'Martin Schäfer',
                gender: 'male',
                de: 'Ja, dass die Kommunen jetzt im Herbst und Winter mutig anfangen, junge Bäume zu pflanzen – denn bis ein Baum großen Schatten wirft, braucht er schließlich Jahre.',
                marks: [
                  ['junge Bäume zu pflanzen', 'clue'],
                ],
              },
              {
                speaker: 'Leyla Demir',
                gender: 'female',
                de: 'Und ich wünsche mir einfache Förderanträge ohne zwanzig Seiten Bürokratie, damit wirklich jede Hausgemeinschaft mitmachen kann!',
                marks: [
                  ['einfache Förderanträge', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Richter)',
                gender: 'female',
                de: 'Ein starkes Schlusswort! Herzlichen Dank an Frau Demir und Herrn Schäfer für dieses anregende Gespräch. Alle Infos zu städtischen Klimazuschüssen finden Sie wie gewohnt auf unserer Senderseite.',
                marks: [
                  ['städtischen Klimazuschüssen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Asphaltierte Flächen speichern tagsüber viel Wärme und geben sie nachts wieder an die Umgebung ab.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'Dunkle Asphaltstraßen und Parkplätze heizen sich tagsüber extrem auf und strahlen diese gespeicherte Hitze noch weit bis in die Nacht hinein ab',
                explain: {
                  en: 'Urban planner Martin Schäfer explains right away how dark asphalt streets and parking lots absorb heat all day and radiate it back into the night.',
                  ne: 'सहर योजनाकार मार्टिन शेफरले कालोपत्रे सडक र पार्किङले दिनभरि तातो सोसेर रातिसम्म फ्याँक्छ भनेर सुरुमै बताउँछन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Ältere Hausbesitzer können ein grünes Dach ohne staatliche Unterstützung oft nicht bezahlen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kostenargument-Zuordnung',
                  en: 'Cost-Concern Attribution',
                  ne: 'खर्चसम्बन्धी तर्क पहिचान',
                },
                evidence: 'Gerade viele ältere Eigentümerinnen und Eigentümer mit kleiner Rente können sich eine aufwendige Dachbegrünung ohne kräftige staatliche Zuschüsse schlicht nicht leisten.',
                explain: {
                  en: 'Leyla Demir voices the worry of older homeowners with small pensions who cannot afford costly green roofs without strong public grants.',
                  ne: 'थोरै पेन्सन भएका वृद्ध घरधनीहरूले सरकारी अनुदानबिना महँगो छत हरियाली खर्च व्यहोर्न सक्दैनन् भन्ने कुरा लेयला डेमिरले राखेकी हुन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Bei sehr hohen Temperaturen gehen viele Menschen nicht mehr in der Innenstadt einkaufen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Fakt-Falle',
                  en: 'Host-Survey Trap',
                  ne: 'सञ्चालकको तथ्याङ्क पहिचान',
                },
                evidence: 'dass fast zwei Drittel der Befragten bei Temperaturen über dreißig Grad ganz auf einen Einkaufsbummel im Zentrum verzichten',
                explain: {
                  en: 'Watch out for the host! Moderatorin Anja Richter cites the retail association survey showing nearly two-thirds skip downtown shopping above 30 °C.',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्! ३० डिग्रीभन्दा बढी गर्मीमा झन्डै दुई तिहाइ मान्छे सहरमा किनमेल गर्न जाँदैनन् भन्ने सर्वेक्षण आन्या रिख्टरले सुनाएकी हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Freiwillige Begrünungsprojekte der Nachbarschaft werden besser akzeptiert als strenge Verbote.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Meinungs-Paraphrase',
                  en: 'Viewpoint Paraphrase',
                  ne: 'विचारको समानार्थी पहिचान',
                },
                evidence: 'Solche gemeinsamen Projekte stoßen auf viel mehr Zustimmung als starre Verbote von oben.',
                explain: {
                  en: 'Leyla Demir draws on her neighborhood group’s experience: voluntary shared courtyard projects get far more support ("Zustimmung") than rigid top-down bans.',
                  ne: 'छिमेकीहरू मिलेर स्वेच्छाले गर्ने हरियाली योजनामा माथिबाट लगाइने प्रतिबन्धभन्दा धेरै समर्थन मिल्छ भनेर लेयला डेमिरले भन्छिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Große Bäume entlang der Straßen senken die Hitze deutlich besser als kleine Pflanzkübel.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Fachargument-Zuordnung',
                  en: 'Expert-Data Match',
                  ne: 'विशेषज्ञको तथ्य पहिचान',
                },
                evidence: 'dass ein paar große, tief wurzelnde Straßenbäume ein Wohnviertel viel wirksamer herunterkühlen als Dutzende kleine Kübelpflanzen.',
                explain: {
                  en: 'Martin Schäfer cites measurements showing that a few large street trees cool a neighborhood far more effectively than dozens of small potted plants.',
                  ne: 'साना गमलाका बिरुवाभन्दा सडक छेउका ठूला रूखहरूले टोललाई धेरै प्रभावकारी रूपमा चिसो बनाउँछन् भन्ने तर्क मार्टिन शेफरको हो।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'In einigen Nachbarländern gibt es bereits fast überall kostenlose Trinkbrunnen im öffentlichen Raum.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Vergleich-Falle',
                  en: 'Host-Comparison Trap',
                  ne: 'सञ्चालकको तुलना पहिचान',
                },
                evidence: 'stehen dort längst kostenlose Trinkwasserbrunnen an fast jedem größeren Platz und an vielen Haltestellen',
                explain: {
                  en: 'Moderatorin Anja Richter brings up Austria and Switzerland having free public drinking fountains at major squares and transit stops; Schäfer only agrees afterward.',
                  ne: 'अस्ट्रिया र स्विट्जरल्यान्डका चोक र स्टपहरूमा निःशुल्क पिउने पानीका धारा पहिल्यै छन् भन्ने कुरा सञ्चालक आन्या रिख्टरले उठाएकी हुन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Für neu gebaute Häuser sollten begrünte Dächer und helle Wände künftig Pflicht sein.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorschlags-Zuordnung',
                  en: 'Policy-Proposal Match',
                  ne: 'नीति सुझाव पहिचान',
                },
                evidence: 'bei allen künftigen Neubauten sollten begrünte Dächer und helle, sonnenabweisende Fassaden meiner Meinung nach verbindlich im Baugesetz stehen.',
                explain: {
                  en: 'Martin Schäfer proposes making green roofs and light, sun-reflecting facades mandatory by law ("verbindlich im Baugesetz") for all future new buildings.',
                  ne: 'नयाँ बन्ने सबै घरमा हरियो छत र उज्यालो बाहिरी रङ कानुनमै अनिवार्य हुनुपर्छ भन्ने प्रस्ताव मार्टिन शेफरले राखेका हुन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Wenn Autoparkplätze für Bäume wegfallen, sollten dafür gute Fahrradabstellplätze direkt am Haus entstehen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Richter' },
                  { key: 'b', label: 'b', text: 'Martin Schäfer' },
                  { key: 'c', label: 'c', text: 'Leyla Demir' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Bedingungs-Zuordnung',
                  en: 'Trade-Off Condition Match',
                  ne: 'शर्तसहितको सुझाव पहिचान',
                },
                evidence: 'wenn sie dafür wenigstens sichere, überdachte Fahrradständer direkt vor der Haustür bekommen.',
                explain: {
                  en: 'Leyla Demir explains that many neighbors would give up individual car spots for trees if they get safe, covered bike racks right outside their front door.',
                  ne: 'रूख रोप्न कार पार्किङ छोड्न छिमेकीहरू तयार छन्, तर त्यसको बदलामा घरअगाडि सुरक्षित साइकल स्ट्यान्ड हुनुपर्छ भन्ने कुरा लेयला डेमिरले बताएकी हुन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2 · LESEN (65 Minuten · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Blog / Tagebuch (ca. 10 Min. · Aufgaben 1–6 · R/F)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den folgenden Blogbeitrag über einen neu entstandenen Gemeinschaftsgarten in einem Kölner Hinterhof. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Mirjam wohnt in einem Mehrfamilienhaus in Köln.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'stadtgruen-tagebuch.de/unser-erstes-jahr-im-hofgarten',
            subhead: 'Von Mirjam Kähler · 29. September · Kategorie: Stadtnatur & Alltag',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! Heute vor genau zwölf Monaten sah der Hinterhof unseres Mehrfamilienhauses in Köln-Ehrenfeld noch aus wie ein grauer Parkplatz ohne Leben: nichts als alte Betonplatten, Mülltonnen und drei rostige Fahrradständer. Die Idee, daraus einen grünen Gemeinschaftsgarten zu machen, stammte übrigens nicht von unserer Hausverwaltung, sondern entstand ganz spontan an einem glühend heißen Juliabend bei mir und zwei Nachbarn aus dem dritten Stock. Die Verwaltung war anfangs sogar eher skeptisch, gab aber nach einem genauen Plan schließlich grünes Licht.',
                marks: [
                  ['nicht von unserer Hausverwaltung, sondern entstand ganz spontan an einem glühend heißen Juliabend bei mir und zwei Nachbarn', 'answer'],
                  ['war anfangs sogar eher skeptisch', 'clue'],
                ],
              },
              {
                de: 'Im März ging die eigentliche Arbeit los – und wir haben ganz schön geschwitzt! Bevor überhaupt ein einziges Samenpaket geöffnet werden konnte, schleppten acht Freiwillige aus dem Haus stundenlang schwere Betonplatten aus der Mitte des Hofes weg. Danach sägten wir in einer befreundeten Werkstatt unbehandelte Holzbretter zurecht und bauten daraus sechs große Hochbeete sowie eine kleine Holzbank.',
                marks: [
                  ['schleppten acht Freiwillige aus dem Haus stundenlang schwere Betonplatten aus der Mitte des Hofes weg.', 'answer'],
                  ['sägten wir in einer befreundeten Werkstatt unbehandelte Holzbretter zurecht', 'answer'],
                ],
              },
              {
                de: 'Natürlich lief in unserem ersten Gartenjahr längst nicht alles wie im Lehrbuch. Voller Ungeduld setzten wir schon Anfang Mai zwanzig kleine Tomatenpflanzen nach draußen, weil die Sonne tagsüber so herrlich warm schien. Leider folgte eine Woche später eine unerwartet kalte Nacht mit leichtem Bodenfrost, und fast die Hälfte unserer jungen Tomaten überlebte das nicht. Seitdem wissen wir, warum erfahrene Gärtner erst nach Mitte Mai pflanzen!',
                marks: [
                  ['eine unerwartet kalte Nacht mit leichtem Bodenfrost, und fast die Hälfte unserer jungen Tomaten überlebte das nicht.', 'answer'],
                ],
              },
              {
                de: 'Viele Besucher fragen mich, wie wir das Projekt finanzieren und ob alle Mietparteien im Haus dafür zahlen müssen. Ganz klar nein: Die Teilnahme ist vollkommen freiwillig, und niemand muss einen festen Monatsbeitrag überweisen. Das Holz und die erste Erde konnten wir komplett über einen kleinen Klimazuschuss der Stadt bezahlen, und für das Gießen sammeln wir kostenlos Regenwasser vom Dach des Fahrradschuppens in zwei großen Fässern.',
                marks: [
                  ['Die Teilnahme ist vollkommen freiwillig, und niemand muss einen festen Monatsbeitrag überweisen.', 'answer'],
                  ['sammeln wir kostenlos Regenwasser', 'clue'],
                ],
              },
              {
                de: 'Am meisten überrascht hat mich, wie stark sich das Klima direkt vor unseren Fenstern verändert hat. Als das Thermometer im August draußen auf der Hauptstraße über fünfunddreißig Grad kletterte, blieb es unter unseren Kletterbohnen, Sonnenblumen und dem aufgespannten Sonnensegel im Hof spürbar angenehmer. Abends sitzen jetzt plötzlich ältere Bewohnerinnen und junge Studierende gemeinsam auf der Bank und tauschen Rezepte für Zucchini aus.',
                marks: [
                  ['blieb es unter unseren Kletterbohnen, Sonnenblumen und dem aufgespannten Sonnensegel im Hof spürbar angenehmer.', 'answer'],
                  ['tauschen Rezepte für Zucchini aus', 'clue'],
                ],
              },
              {
                de: 'Manchmal stöhnen wir natürlich, wenn im Sommer ständig Unkraut gezupft und abends noch gegossen werden muss. Trotzdem denkt keine einzige Person aus unserem Team daran, im nächsten Frühjahr aufzuhören – im Gegenteil! Wir planen bereits eine Kräuterspirale aus alten Ziegelsteinen und ein großes Insektenhotel für Wildbienen. Wenn ihr auch einen grauen Hof habt: Fangt einfach klein an!',
                marks: [
                  ['Manchmal stöhnen wir natürlich', 'trap'],
                  ['Trotzdem denkt keine einzige Person aus unserem Team daran, im nächsten Frühjahr aufzuhören', 'answer'],
                  ['planen bereits eine Kräuterspirale', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Die Hausverwaltung hatte ursprünglich die Idee für den Hinterhofgarten.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Nicht-Sondern-Falle',
              en: 'Not-A-But-B Trap',
              ne: 'होइन बरु अर्कैले भन्ने जाल',
            },
            evidence: 'nicht von unserer Hausverwaltung, sondern entstand ganz spontan an einem glühend heißen Juliabend bei mir und zwei Nachbarn',
            explain: {
              en: 'The idea came from Mirjam and two neighbors on a hot July evening; the property management was skeptical at first and only approved it later.',
              ne: 'यो विचार घर व्यवस्थापनबाट आएको होइन, गर्मी साँझमा मिरियम र दुई छिमेकीबाट आएको थियो। व्यवस्थापन त सुरुमा शङ्कालु थियो।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Für den Bau der Hochbeete entfernten die Hausbewohner zuerst Betonplatten und sägten Holzbretter.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ablauf-Bestätigung',
              en: 'Step-by-Step Match',
              ne: 'चरणबद्ध पुष्टि जाँच',
            },
            evidence: 'schleppten acht Freiwillige aus dem Haus stundenlang schwere Betonplatten aus der Mitte des Hofes weg. Danach sägten wir in einer befreundeten Werkstatt unbehandelte Holzbretter zurecht',
            explain: {
              en: 'Eight volunteers hauled away heavy concrete slabs first and then sawed untreated wooden boards to build six raised beds.',
              ne: 'घरका आठ जना स्वयंसेवकले पहिले भारी कङ्क्रिटका स्ल्याब हटाए अनि काठका फल्याक काटेर उच्च ड्याङ बनाए।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Eine kalte Nacht im Mai zerstörte einen Teil der jungen Tomatenpflanzen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Mengen-Paraphrase',
              en: 'Quantity Match (fast die Hälfte = ein Teil)',
              ne: 'मात्रा मिलान (आधाजति = एक भाग)',
            },
            evidence: 'eine unerwartet kalte Nacht mit leichtem Bodenfrost, und fast die Hälfte unserer jungen Tomaten überlebte das nicht.',
            explain: {
              en: 'An unexpectedly cold night with light ground frost killed almost half ("fast die Hälfte" = einen Teil) of their young tomato plants in May.',
              ne: 'मे महिनाको अप्रत्याशित चिसो रातको तुषारोले झन्डै आधा गोलभेँडाका बिरुवा ("fast die Hälfte") मरे।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Jeder Haushalt im Gebäude muss monatlich einen festen Beitrag für den Garten zahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Pflicht-vs.-Freiwillig-Falle',
              en: 'Mandatory vs. Voluntary Trap',
              ne: 'अनिवार्य र ऐच्छिक बीचको जाल',
            },
            evidence: 'Die Teilnahme ist vollkommen freiwillig, und niemand muss einen festen Monatsbeitrag überweisen.',
            explain: {
              en: 'Participation is completely voluntary and nobody pays a fixed monthly fee; a city climate grant covered wood and soil, and rainwater is collected for free.',
              ne: 'सहभागिता पूरै ऐच्छिक छ र कसैले निश्चित मासिक शुल्क तिर्नु पर्दैन; सहरको अनुदान र वर्षाको पानीले खर्च टरेको छ।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'An sehr heißen Tagen im August war es im begrünten Hof angenehmer als auf der Straße.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Klima-Vergleich-Check',
              en: 'Temperature-Comparison Match',
              ne: 'तापक्रम तुलना मिलान',
            },
            evidence: 'blieb es unter unseren Kletterbohnen, Sonnenblumen und dem aufgespannten Sonnensegel im Hof spürbar angenehmer.',
            explain: {
              en: 'When the main street climbed past 35 °C in August, it stayed noticeably more pleasant under the climbing beans, sunflowers, and shade sail in the courtyard.',
              ne: 'अगस्टमा मुख्य सडकमा ३५ डिग्रीभन्दा बढी गर्मी हुँदा पनि हरियाली र पालमुनिको चोकमा धेरै शीतल र सहज रह्यो।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Wegen der vielen Arbeit möchte Mirjams Gruppe das Gartenprojekt im Frühjahr beenden.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Trotzdem-Umkehr-Falle',
              en: 'Trotzdem-Pivot Trap',
              ne: '"Trotzdem" पछि अर्थ उल्टिने जाल',
            },
            evidence: 'Trotzdem denkt keine einzige Person aus unserem Team daran, im nächsten Frühjahr aufzuhören',
            explain: {
              en: 'Even though they sometimes groan about weeding and watering, not a single person wants to quit — on the contrary, they are already planning a herb spiral and insect hotel.',
              ne: 'गोडमेल र पानी हाल्न कहिलेकाहीँ थकाइ लागे पनि कोही छोड्ने सोचमा छैनन्, उल्टै अर्को वसन्तमा जडीबुटीको ड्याङ र कीराको घर बनाउने योजना छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Zwei Pressetexte (ca. 20 Min. · Aufgaben 7–12 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden kurzen Zeitungsartikel aus der Presse. Lösen Sie zu Text 1 die Aufgaben 7 bis 9 und zu Text 2 die Aufgaben 10 bis 12. Kreuzen Sie jeweils die zutreffende Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In welcher Stadt betreibt Katharina Seidel ihren Unverpackt-Laden?',
          options: [
            { key: 'a', text: 'In Kiel.' },
            { key: 'b', text: 'In Köln.' },
            { key: 'c', text: 'In Erfurt.' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Einkaufen ohne Plastik – Wie Unverpackt-Läden überleben',
            subhead: 'Mitteldeutsche Wirtschaftszeitung · Konsum & Umwelt',
            paragraphs: [
              {
                de: 'Vor wenigen Jahren eröffneten in fast jeder größeren deutschen Stadt kleine Läden, in denen Kundinnen und Kunden Nudeln, Reis oder Waschmittel lose in eigene Gläser abfüllen konnten. Doch steigende Energiepreise und die allgemeine Inflation brachten die junge Branche zuletzt stark unter Druck: Zahlreiche Geschäfte mussten wieder schließen. Wie es dennoch gelingen kann, wirtschaftlich stabil zu bleiben, zeigt ein Blick in den Erfurter Laden „Lose & Nah“ von Katharina Seidel.',
                marks: [
                  ['Wie es dennoch gelingen kann, wirtschaftlich stabil zu bleiben, zeigt ein Blick in den Erfurter Laden „Lose & Nah“ von Katharina Seidel.', 'answer'],
                ],
              },
              {
                de: 'Seidel merkte rasch, dass viele Berufstätige zwar gern weniger Plastikmüll erzeugen würden, nach einem langen Arbeitstag aber kaum Geduld haben, zwanzig Minuten lang einzelne Gläser abzuwiegen und zu beschriften. Statt eine teure Smartphone-App zu entwickeln oder einen Lieferdienst einzurichten, setzte sie auf eine ganz bodenständige Lösung: Vorne am Eingang stehen heute bereits fertig abgefüllte Mehrweggläser mit Linsen, Haferflocken und Müsli zum schnellen Mitnehmen gegen ein kleines Pfand.',
                marks: [
                  ['Statt eine teure Smartphone-App zu entwickeln oder einen Lieferdienst einzurichten', 'trap'],
                  ['Vorne am Eingang stehen heute bereits fertig abgefüllte Mehrweggläser mit Linsen, Haferflocken und Müsli zum schnellen Mitnehmen', 'answer'],
                ],
              },
              {
                de: 'Ein zweites Standbein gegen leere Kassen und Lebensmittelverschwendung wurde die kleine Mittagstheke im hinteren Ladenteil. Gemüse von regionalen Höfen, das am Vortag leichte Druckstellen bekommen hat oder krumm gewachsen ist, geht weder zurück an die Bauern noch landet es im Abfall – Seidel und ihre Mitarbeiterin kochen daraus jeden Vormittag zwei frische, günstige Tagessuppen für die Büros in der Nachbarschaft.',
                marks: [
                  ['geht weder zurück an die Bauern noch landet es im Abfall', 'trap'],
                  ['kochen daraus jeden Vormittag zwei frische, günstige Tagessuppen', 'answer'],
                ],
              },
              {
                de: 'Dank dieser Kombination schreibt „Lose & Nah“ seit anderthalb Jahren wieder schwarze Zahlen. Dennoch wünscht sich Katharina Seidel mehr Unterstützung aus der Politik: Wenn unverpackte Grundnahrungsmittel steuerlich entlastet würden, könnten noch viel mehr Haushalte mit kleinerem Budget regelmäßig ohne Einwegverpackung einkaufen.',
                marks: [
                  ['steuerlich entlastet würden', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Strom vom eigenen Geländer – Balkonkraftwerke im Aufwind',
            subhead: 'Norddeutsches Technikjournal · Energie & Wohnen',
            paragraphs: [
              {
                de: 'Ob in Kiel, Lübeck oder Bremen: An immer mehr Balkongeländern glänzen heute dunkle Solarmodule in der Sonne. Über eine Million dieser kompakten Stecker-Solargeräte erzeugen in Deutschland bereits eigenen Strom für Kühlschrank, Router und Laptop. Der starke Zuwachs hat vor allem rechtliche Gründe: Durch neue Gesetze zählt ein Balkonkraftwerk nun zu den privilegierten Maßnahmen, sodass Vermieter die Anbringung nicht mehr einfach ohne triftigen Grund untersagen dürfen.',
                marks: [
                  ['sodass Vermieter die Anbringung nicht mehr einfach ohne triftigen Grund untersagen dürfen.', 'answer'],
                ],
              },
              {
                de: 'Auch technisch wurden die Hürden deutlich abgebaut. Moderne Sets bis achthundert Watt lassen sich ohne spezielle Umbauten direkt an eine normale Haushaltssteckdose anschließen. Kaufen müssen Mieterinnen und Mieter die Anlagen natürlich weiterhin selbst – Städte verleihen sie nicht kostenlos –, doch die Gerätepreise sind in den letzten zwei Jahren fast um die Hälfte gesunken.',
                marks: [
                  ['Städte verleihen sie nicht kostenlos', 'trap'],
                  ['Gerätepreise sind in den letzten zwei Jahren fast um die Hälfte gesunken', 'clue'],
                ],
              },
              {
                de: 'Viele Interessierte zögern allerdings, weil ihre Wohnung keinen direkten Südbalkon besitzt. Energieingenieur Henrik Paulsen aus Kiel beruhigt: „Das ist ein weit verbreiteter Irrtum. Auch Balkone nach Osten oder Westen liefern im Frühjahr und Sommer hervorragende Erträge – besonders wenn man morgens oder am späten Nachmittag zu Hause arbeitet oder die Spülmaschine passend programmiert.“ Im trüben Winterhalbjahr produzieren allerdings alle Ausrichtungen deutlich weniger Strom.',
                marks: [
                  ['Auch Balkone nach Osten oder Westen liefern im Frühjahr und Sommer hervorragende Erträge', 'answer'],
                  ['Im trüben Winterhalbjahr produzieren allerdings alle Ausrichtungen deutlich weniger Strom.', 'trap'],
                ],
              },
              {
                de: 'Wo also liegt heute noch das größte Problem in dicht bebauten Wohngebieten? Nicht bei der Wartung – ein gelegentlicher Regenschauer hält die Glasfläche meist sauber – und auch nicht bei fehlenden Elektrikern. Entscheidend ist laut Paulsen vor allem starker Schatten: Wenn hohe Nachbarhäuser oder dichte Baumkronen den Balkon fast den ganzen Tag verdecken, sinkt die Leistung so stark ab, dass sich die Anschaffung kaum lohnt.',
                marks: [
                  ['Nicht bei der Wartung', 'trap'],
                  ['nicht bei fehlenden Elektrikern', 'trap'],
                  ['Wenn hohe Nachbarhäuser oder dichte Baumkronen den Balkon fast den ganzen Tag verdecken, sinkt die Leistung so stark ab', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Worum geht es in Text 1 vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Um praktische Konzepte, mit denen Unverpackt-Läden wirtschaftlich bestehen können.' },
              { key: 'b', label: 'b', text: 'Um ein geplantes Gesetz zum Verbot von Plastik im Supermarkt.' },
              { key: 'c', label: 'c', text: 'Um den Mangel an freien Ladenflächen in Erfurt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'Wie es dennoch gelingen kann, wirtschaftlich stabil zu bleiben, zeigt ein Blick in den Erfurter Laden „Lose & Nah“ von Katharina Seidel.',
            explain: {
              en: 'Text 1 focuses on how a packaging-free shop in Erfurt stays financially stable through smart practical ideas despite inflation and rising costs.',
              ne: 'पाठ १ को मुख्य विषय महँगीको बीचमा पनि प्याकेजिङबिनाको पसल व्यावहारिक उपायमार्फत कसरी आर्थिक रूपमा टिक्न सक्छ भन्ने हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Wie erleichtert Katharina Seidel Berufstätigen mit wenig Zeit den Einkauf?',
            options: [
              { key: 'a', label: 'a', text: 'Mit einer eigenen Bezahl-App ohne Wartezeit.' },
              { key: 'b', label: 'b', text: 'Mit einem schnellen Lieferdienst nach Feierabend.' },
              { key: 'c', label: 'c', text: 'Mit bereits vorab befüllten Pfandgläsern am Eingang.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Statt-Falle',
              en: 'Instead-Of Trap',
              ne: '"Statt" (बदलामा) को जाल',
            },
            evidence: 'Vorne am Eingang stehen heute bereits fertig abgefüllte Mehrweggläser mit Linsen, Haferflocken und Müsli zum schnellen Mitnehmen',
            explain: {
              en: 'She skipped an expensive app and a delivery service ("Statt …") and instead placed pre-filled reusable deposit jars right at the front entrance for quick pickup.',
              ne: 'महँगो एप वा डेलिभरी सेवा नराखी प्रवेशद्वारमै दाल, ओट्स र म्युस्ली पहिल्यै भरेका सिसी राखिएकाले हतारमा भएकाले तुरुन्तै लान पाउँछन्।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Was geschieht im Laden „Lose & Nah“ mit leicht beschädigtem Gemüse?',
            options: [
              { key: 'a', label: 'a', text: 'Es wird an die regionalen Bauernhöfe zurückgeschickt.' },
              { key: 'b', label: 'b', text: 'Es wird täglich zu frischen Mittagssuppen verarbeitet.' },
              { key: 'c', label: 'c', text: 'Es wird abends kostenlos vor der Tür verteilt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-Noch-Falle',
              en: 'Neither-Nor Trap',
              ne: 'न यो न त्यो जाल',
            },
            evidence: 'kochen daraus jeden Vormittag zwei frische, günstige Tagessuppen',
            explain: {
              en: 'Slightly bruised or crooked vegetables are neither returned to farmers nor thrown out — Seidel and her staff turn them into two fresh, affordable daily soups.',
              ne: 'हल्का दाग लागेका तरकारी किसानलाई फिर्ता पनि पठाइँदैन र फ्याँकिँदैन पनि — त्यसबाट हरेक दिन ताजा सस्तो सुप पकाइन्छ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was hat sich für Mieterinnen und Mieter bei Balkonkraftwerken rechtlich verbessert?',
            options: [
              { key: 'a', label: 'a', text: 'Die Städte stellen ihnen die Solarmodule nun kostenlos zur Verfügung.' },
              { key: 'b', label: 'b', text: 'Vermieter können die Montage nicht mehr ohne guten Grund verbieten.' },
              { key: 'c', label: 'c', text: 'Neue Wohnungen müssen ab sofort immer mit Solaranlage vermietet werden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Synonym-Prüfung',
              en: 'Legal-Synonym Match (untersagen = verbieten)',
              ne: 'समानार्थी मिलान (untersagen = verbieten)',
            },
            evidence: 'sodass Vermieter die Anbringung nicht mehr einfach ohne triftigen Grund untersagen dürfen.',
            explain: {
              en: 'Under the new rules, landlords can no longer simply forbid ("untersagen") balcony solar panels without a valid reason ("triftigen Grund"). Tenants still buy the sets themselves.',
              ne: 'नयाँ कानुनअनुसार घरधनीले ठोस कारणबिना ("ohne triftigen Grund") बाल्कोनी सोलार जडान गर्न रोक्न ("untersagen") पाउँदैनन्।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was sagt der Ingenieur Henrik Paulsen über Ost- und Westbalkone?',
            options: [
              { key: 'a', label: 'a', text: 'Auch dort lässt sich im Frühling und Sommer gut eigener Strom gewinnen.' },
              { key: 'b', label: 'b', text: 'Sie bringen im Winter deutlich mehr Strom als Südbalkone.' },
              { key: 'c', label: 'c', text: 'Für sie lohnt sich ein Balkonkraftwerk grundsätzlich nicht.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Irrtum-Korrektur-Falle',
              en: 'Myth-Correction Check',
              ne: 'भ्रम सच्याउने बुँदा जाँच',
            },
            evidence: 'Auch Balkone nach Osten oder Westen liefern im Frühjahr und Sommer hervorragende Erträge',
            explain: {
              en: 'Paulsen calls the "south-only" belief a widespread myth ("Irrtum") and explains that east- and west-facing balconies produce strong yields in spring and summer.',
              ne: 'दक्षिणपट्टि मात्र चल्छ भन्ने कुरा भ्रम हो र पूर्व वा पश्चिम फर्केका बाल्कोनीमा पनि वसन्त र गर्मीमा राम्रो बिजुली निस्किन्छ भनेर इन्जिनियरले बताए।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Welches Hindernis bremst Balkonkraftwerke in der Stadt laut Artikel am häufigsten?',
            options: [
              { key: 'a', label: 'a', text: 'Hohe Kosten für die regelmäßige Reinigung der Glasflächen.' },
              { key: 'b', label: 'b', text: 'Lange Wartezeiten auf einen Elektriker für den Anschluss.' },
              { key: 'c', label: 'c', text: 'Dauerhafter Schatten durch hohe Gebäude oder dichte Bäume.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausschluss-Falle',
              en: 'Ruled-Out Problems Trap',
              ne: 'नकारिएका समस्याहरूको जाल',
            },
            evidence: 'Wenn hohe Nachbarhäuser oder dichte Baumkronen den Balkon fast den ganzen Tag verdecken, sinkt die Leistung so stark ab',
            explain: {
              en: 'Rain cleans the panels and normal sockets need no electrician. The real obstacle is heavy shade from tall neighboring blocks or dense tree crowns.',
              ne: 'वर्षाको पानीले प्यानल सफा हुन्छ र सामान्य प्लगमा जोडिन्छ। सहरको मुख्य अवरोधचाहिँ अग्ला घर वा बाक्ला रूखको छाया हो।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Anzeigen zuordnen (ca. 10 Min. · Aufgaben 13–19 · 1× '0')
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie zuerst die Situationen 13 bis 19 und danach die zehn Anzeigen (a bis j). Finden Sie für jede Situation die passende Anzeige. Wenn es für eine Situation keine geeignete Anzeige gibt, wählen Sie „0“. Jede Anzeige darf nur einmal verwendet werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Ihr älterer Nachbar möchte am frühen Samstagmorgen kostenlos an einer ruhigen Vogelbeobachtung teilnehmen.',
          answer: 'f',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Natur, Klima & nachhaltiger Alltag',
            cards: [
              {
                key: 'a',
                title: 'Solar-Werkstatt „Sonnenstecker“ – Infotag Balkonkraftwerk',
                de: 'Sie überlegen, ein Balkonkraftwerk anzuschaffen? An unserem kostenlosen Infonachmittag am Samstag (14–17 Uhr) zeigen wir Ihnen echte Halterungen, rechnen Ihren Stromertrag aus und helfen beim Online-Anmeldeformular. Kein Verkauf vor Ort – rein unabhängige Beratung!',
                marks: [
                  ['kostenlosen Infonachmittag', 'answer'],
                  ['echte Halterungen, rechnen Ihren Stromertrag aus und helfen beim Online-Anmeldeformular', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Biomarkt & Abfüllstation „Feld & Glas“',
                de: 'Nudeln, Gewürze, Nüsse und Öle ganz ohne Plastikverpackung zum Selbstabfüllen in eigene Behälter! Unsere Öffnungszeiten: Mo–Fr 9–18 Uhr, Samstag geschlossen. Alle Waren aus kontrolliert biologischem Anbau.',
                marks: [
                  ['ganz ohne Plastikverpackung', 'trap'],
                  ['Mo–Fr 9–18 Uhr, Samstag geschlossen.', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Nationalpark-Ranger „Waldspuren“ – Familienwanderung',
                de: 'Gemeinsam Natur entdecken! Jeden Sonntag (10–14 Uhr) laden unsere Ranger Familien mit Kindern ab 6 Jahren zu einer leichten, sechs Kilometer langen Rundwanderung ein. Wir suchen Tierspuren und bauen gemeinsam kleine Nisthilfen. Beitrag: 8 € pro Familie.',
                marks: [
                  ['Jeden Sonntag (10–14 Uhr)', 'answer'],
                  ['Familien mit Kindern ab 6 Jahren zu einer leichten, sechs Kilometer langen Rundwanderung', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Stadtprogramm „Schatten & Wasser“ – Förderung Hofbegrünung',
                de: 'Mach deinen Hinterhof kühler! Die Stadt übernimmt bis zu 50 % der Kosten, wenn Hausgemeinschaften graue Hofflächen entsiegeln, Kletterpflanzen setzen oder große Regentonnen aufstellen. Kostenlose Erstberatung und einfacher Online-Antrag bis 30. Mai.',
                marks: [
                  ['übernimmt bis zu 50 % der Kosten', 'answer'],
                  ['Kletterpflanzen setzen oder große Regentonnen aufstellen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Bürgergarten „Wiesenstück“ – Neue Mitgärtner gesucht!',
                de: 'Lust auf frisches Gemüse aus der Nachbarschaft? Vorkenntnisse sind überhaupt nicht erforderlich! Wir gärtnern gemeinsam mittwochs ab 17:30 Uhr und samstags von 10 bis 13 Uhr. Spaten, Gießwasser und Kompost sind im Jahresbeitrag von 25 € enthalten.',
                marks: [
                  ['Vorkenntnisse sind überhaupt nicht erforderlich!', 'answer'],
                  ['mittwochs ab 17:30 Uhr und samstags von 10 bis 13 Uhr', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Naturschutzbund – Morgendliche Vogelwanderung',
                de: 'Den Gesang der Flussauen erleben! Jeden zweiten Samstag starten wir um 6:30 Uhr zu einer gemütlichen, barrierearmen Beobachtungstour für Naturfreunde jeden Alters – auch bestens für Seniorinnen und Senioren geeignet. Ferngläser können gratis geliehen werden, Teilnahme frei.',
                marks: [
                  ['Jeden zweiten Samstag starten wir um 6:30 Uhr', 'clue'],
                  ['Teilnahme frei.', 'clue'],
                ],
              },
              {
                key: 'g',
                title: 'Klimaberatung „Kühle Wohnung“ – Hitzecheck für Mieter',
                de: 'Im Sommer staut sich die Hitze unter dem Dach? Unsere unabhängigen Beraterinnen besuchen Sie kostenfrei zu Hause und geben praktische Tipps zu richtigem Nachtlüften, abnehmbaren Sonnenschutzfolien ganz ohne Bohren und sparsamen Ventilatoren.',
                marks: [
                  ['besuchen Sie kostenfrei zu Hause', 'answer'],
                  ['abnehmbaren Sonnenschutzfolien ganz ohne Bohren', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Lieferbox „Plastikfrei Direkt“ – Großgebinde für Betriebe',
                de: 'Nachhaltige Vorräte für Büros, Cafés und Kantinen: Wir liefern Kaffee, Haferflocken, Zucker und Handseife im praktischen 10-Kilo-Pfandeimer, auch samstags nach Termin. Mindestbestellwert 150 €, keine Abgabe an Privatpersonen.',
                marks: [
                  ['auch samstags', 'trap'],
                  ['keine Abgabe an Privatpersonen.', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Bergsport-Klub – Viertägige Gratwanderung im Hochgebirge',
                de: 'Nur für sehr trainierte Bergsteiger! Anspruchsvolle Mehrtagestour mit täglich über 1200 Höhenmetern und steilen Kletterpassagen. Eigene Sicherheitsausrüstung zwingend erforderlich; Teilnahme erst ab 18 Jahren.',
                marks: [
                  ['Nur für sehr trainierte Bergsteiger!', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'Saatgutbibliothek in der Stadtbücherei Ost',
                de: 'Alte, samenfeste Tomaten-, Kräuter- und Wildblumensamen einfach kostenlos mitnehmen! Säen Sie die Sorten im Balkonkasten aus und bringen Sie im Herbst gern ein paar geerntete Samen zurück. Für die Saatgut-Ecke ist kein Bibliotheksausweis nötig.',
                marks: [
                  ['samenfeste Tomaten-, Kräuter- und Wildblumensamen einfach kostenlos mitnehmen!', 'answer'],
                  ['kein Bibliotheksausweis nötig.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Eine Familie mit einem achtjährigen Sohn sucht für Sonntag eine leichte, geführte Wanderung in der Natur.',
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
              de: 'Zielgruppen-und-Tag-Match',
              en: 'Family & Sunday Match',
              ne: 'परिवार र आइतबार मिलान',
            },
            evidence: 'Jeden Sonntag (10–14 Uhr) laden unsere Ranger Familien mit Kindern ab 6 Jahren zu einer leichten, sechs Kilometer langen Rundwanderung ein.',
            explain: {
              en: 'Ad c matches every requirement: Sunday, easy 6 km guided ranger walk for families with kids aged 6+ (unlike ad i, which is an alpine climb for adults only).',
              ne: 'विज्ञापन c मा आइतबारको ६ वर्षमाथिका बालबालिकासहितको सजिलो ६ किमि रेंजर यात्रा ठ्याक्कै मिल्छ (विज्ञापन i त १८+ अनुभवी आरोहीका लागि मात्र हो)।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihre Nachbarin will sich vor dem Kauf eines Balkonkraftwerks kostenlos über Befestigung und Anmeldung informieren.',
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
              de: 'Beratungs-Treffer',
              en: 'Free-Advice Match',
              ne: 'निःशुल्क परामर्श मिलान',
            },
            evidence: 'An unserem kostenlosen Infonachmittag am Samstag (14–17 Uhr) zeigen wir Ihnen echte Halterungen, rechnen Ihren Stromertrag aus und helfen beim Online-Anmeldeformular.',
            explain: {
              en: 'Ad a offers a free independent Saturday info session demonstrating real mounts ("Halterungen") and helping with online registration, with zero sales pressure.',
              ne: 'विज्ञापन a मा किन्नुअघि निःशुल्क जानकारी सत्रमा जडान गर्ने क्ल्याम्प र अनलाइन दर्ताबारे सिकाइन्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Eine Studentin in einer sehr heißen Dachgeschosswohnung sucht kostenlose Tipps zum Hitzeschutz ohne Bohren.',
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
              de: 'Bedingungs-Volltreffer',
              en: 'Exact-Condition Match',
              ne: 'सटीक शर्त मिलान',
            },
            evidence: 'Unsere unabhängigen Beraterinnen besuchen Sie kostenfrei zu Hause und geben praktische Tipps zu richtigem Nachtlüften, abnehmbaren Sonnenschutzfolien ganz ohne Bohren und sparsamen Ventilatoren.',
            explain: {
              en: 'Ad g specifically targets hot top-floor apartments ("unter dem Dach"), visits for free, and advises on removable sun-protection films without drilling ("ganz ohne Bohren").',
              ne: 'विज्ञापन g मा छतमुनिको तातो कोठाका लागि घरमै निःशुल्क आएर प्वाल नपारी ("ohne Bohren") गर्मी घटाउने उपाय सिकाइन्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Hausgemeinschaft möchte ihren grauen Innenhof mit Kletterpflanzen und Regentonnen verschönern und sucht einen Zuschuss.',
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
              de: 'Förderungs-Treffer',
              en: 'Grant-Program Match',
              ne: 'अनुदान कार्यक्रम मिलान',
            },
            evidence: 'Die Stadt übernimmt bis zu 50 % der Kosten, wenn Hausgemeinschaften graue Hofflächen entsiegeln, Kletterpflanzen setzen oder große Regentonnen aufstellen.',
            explain: {
              en: 'Ad d is the city’s courtyard-greening subsidy covering up to 50% of costs for climbing plants, rain barrels, and unsealing grey courtyards.',
              ne: 'विज्ञापन d मा घरका बासिन्दाले चोकमा लहरे बिरुवा रोप्न र पानीको ट्याङ्की राख्न सहरबाट ५०% सम्म अनुदान पाइन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Sie arbeiten werktags immer bis 19 Uhr und suchen einen Unverpackt-Laden, in dem Sie als Privatperson am Samstag einkaufen können.',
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
              de: 'Null-Falle (Keine passende Anzeige)',
              en: 'Zero-Match Trap (b & h both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Unsere Öffnungszeiten: Mo–Fr 9–18 Uhr, Samstag geschlossen.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad b closes at 18:00 on weekdays and is closed on Saturday, while ad h delivers on Saturdays only to businesses ("keine Abgabe an Privatpersonen").',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन b सोम–शुक्र ६ बजे बन्द हुन्छ र शनिबार बन्द छ; अनि विज्ञापन h ले शनिबार डेलिभरी गरे पनि व्यक्तिगत ग्राहकलाई बेच्दैन ("keine Abgabe an Privatpersonen")।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ein Kollege ohne jede Gartenerfahrung möchte abends unter der Woche und am Samstag in einem Gemeinschaftsgarten mitarbeiten.',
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
            answer: 'e',
            trapTag: {
              de: 'Zeiten-und-Anfänger-Match',
              en: 'Schedule & Beginner Match',
              ne: 'समय र सुरुवाती मिलान',
            },
            evidence: 'Vorkenntnisse sind überhaupt nicht erforderlich! Wir gärtnern gemeinsam mittwochs ab 17:30 Uhr und samstags von 10 bis 13 Uhr.',
            explain: {
              en: 'Ad e explicitly welcomes beginners with zero experience and meets both on a weekday evening (Wednesday from 17:30) and on Saturday mornings.',
              ne: 'विज्ञापन e मा पूर्वअनुभव नभएकालाई पनि स्वागत छ र बुधबार साँझ ५:३० तथा शनिबार बिहान सँगै बगैँचामा काम गरिन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihre Freundin sucht kostenlose Kräuter- und Blumensamen für ihren Balkon, ohne dafür einen Büchereiausweis machen zu müssen.',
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
              de: 'Zusatzbedingungs-Match',
              en: 'No-Card-Needed Match',
              ne: 'कार्ड नचाहिने शर्त मिलान',
            },
            evidence: 'Für die Saatgut-Ecke ist kein Bibliotheksausweis nötig.',
            explain: {
              en: 'Ad j (Saatgutbibliothek) gives away free heirloom herb and wildflower seeds for balcony boxes and clearly states no library card is required.',
              ne: 'विज्ञापन j को बीउ पुस्तकालयबाट बाल्कोनीका लागि जडीबुटी र फूलको बीउ निःशुल्क पाइन्छ र पुस्तकालय कार्ड पनि चाहिँदैन।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Leserbriefe (ca. 15 Min. · Aufgaben 20–26 · Ja/Nein)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einem Naturmagazin wird die Frage diskutiert: „Sollten stark besuchte Nationalparks tägliche Besucher-Obergrenzen mit Online-Tickets einführen?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person für eine tägliche Besucher-Obergrenze? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Kerstin für eine tägliche Besucher-Obergrenze in Nationalparks?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Besucher-Obergrenze in Nationalparks?',
            cards: [
              {
                key: '20',
                title: 'Lukas, 29, Bamberg',
                de: 'Natürlich nervt es mich auch, wenn am Sonntagmittag hundert Leute gleichzeitig auf demselben Aussichtsfelsen stehen. Trotzdem bin ich streng gegen feste Obergrenzen und Online-Buchungen: Unsere Wälder und Berge gehören allen Menschen. Wer morgens spontan merkt, dass die Sonne scheint, sollte einfach loswandern dürfen, ohne vorher am Handy ein Ticket jagen zu müssen.',
                marks: [
                  ['nervt es mich auch', 'trap'],
                  ['Trotzdem bin ich streng gegen feste Obergrenzen und Online-Buchungen', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Nadine, 41, Garmisch',
                de: 'Ich wohne direkt am Rand eines Nationalparks und sehe jeden Sommer die Folgen des Massenansturms: Zugeparkte Wiesen, aufgeschrecktes Wild und zerstörte seltene Pflanzen neben den Wegen. Mit freundlichen Appellen allein erreichen wir leider nichts mehr. Nur eine klare tägliche Obergrenze kann diese empfindliche Natur wirklich vor uns selbst schützen.',
                marks: [
                  ['Nur eine klare tägliche Obergrenze kann diese empfindliche Natur wirklich vor uns selbst schützen.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Faruk, 34, Dortmund',
                de: 'Auf den ersten Blick klingt ein Ticket-Limit ganz vernünftig, aber es trifft vor allem Familien mit kleinen Kindern, die Ausflüge erst am Morgen je nach Wetter planen können. Statt den Zugang pauschal abzuriegeln, sollten die Parks lieber häufigere Shuttlebusse anbieten und Besucher über digitale Tafeln geschickt auf weniger bekannte Routen lenken.',
                marks: [
                  ['Auf den ersten Blick klingt ein Ticket-Limit ganz vernünftig', 'trap'],
                  ['Statt den Zugang pauschal abzuriegeln', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Heidi, 63, Oldenburg',
                de: 'Auf Reisen in Kanada und Nordamerika habe ich erlebt, wie entspannt Naturerlebnisse mit vorab reservierten Zeitfenstern funktionieren. Die Buchung dauerte zwei Minuten, die Pfade waren angenehm ruhig und wir konnten tatsächlich scheue Tiere aus der Ferne beobachten. So ein faires Tageslimit wünsche ich mir unbedingt auch für unsere deutschen Schutzgebiete.',
                marks: [
                  ['So ein faires Tageslimit wünsche ich mir unbedingt auch für unsere deutschen Schutzgebiete.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Simon, 22, Jena',
                de: 'Als ehrenamtlicher Wegehelfer sammle ich nach langen Feiertagswochenenden säckeweise Verpackungen ein und repariere ausgetretene Hänge. Ein Nationalpark ist nun einmal kein Freizeitpark ohne Kapazitätsgrenze. Deshalb halte ich eine feste tägliche Besuchergrenze – zumindest an Wochenenden und in den Ferien – für längst überfällig.',
                marks: [
                  ['Deshalb halte ich eine feste tägliche Besuchergrenze – zumindest an Wochenenden und in den Ferien – für längst überfällig.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Bettina, 52, Passau',
                de: 'Eine Pflicht zu Online-Tickets schließt viele ältere Menschen ohne Smartphone aus und schafft eine riesige, teure Bürokratie mitten im Wald. Wer die Natur bewahren will, sollte lieber mehr Ranger für persönliche Aufklärung einstellen und hohe Bußgelder gegen Müll verhängen – aber keine neuen Eintrittsschranken errichten.',
                marks: [
                  ['keine neuen Eintrittsschranken errichten.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Ralf, 46, Trier',
                de: 'In jedem großen Kunstmuseum akzeptieren wir ganz selbstverständlich, dass pro Stunde nur eine bestimmte Anzahl Gäste eingelassen wird, damit wertvolle Bilder keinen Schaden nehmen. Warum behandeln wir jahrhundertealte Wälder schlechter als Gemälde? Ein klares tägliches Limit schützt seltene Arten, bevor es unwiderruflich zu spät ist.',
                marks: [
                  ['Ein klares tägliches Limit schützt seltene Arten, bevor es unwiderruflich zu spät ist.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Lukas für eine tägliche Besucher-Obergrenze in Nationalparks?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Verständnis-aber-Nein-Falle',
              en: 'Sympathy-Then-No Trap',
              ne: 'समस्या माने पनि अस्वीकार गर्ने जाल',
            },
            evidence: 'Trotzdem bin ich streng gegen feste Obergrenzen und Online-Buchungen',
            explain: {
              en: 'Lukas dislikes crowded rocks too, but pivots with "Trotzdem": he is strictly against visitor caps ("streng gegen feste Obergrenzen") because nature should stay open for spontaneous hikes.',
              ne: 'भिड त लुकासलाई पनि मन पर्दैन, तर "Trotzdem" पछि उनी प्रकृति सबैको हो भन्दै दैनिक सीमा र अनलाइन टिकटको कडा विरोध गर्छन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Nadine für eine tägliche Besucher-Obergrenze in Nationalparks?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Clear-Yes Stance',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'Nur eine klare tägliche Obergrenze kann diese empfindliche Natur wirklich vor uns selbst schützen.',
            explain: {
              en: 'Nadine sees trampled meadows and disturbed wildlife outside her door and says only a clear daily cap can truly protect sensitive nature.',
              ne: 'नाडिनले वन्यजन्तु र दुर्लभ बिरुवा जोगाउन स्पष्ट दैनिक सीमाबाहेक अर्को उपाय छैन भनेर समर्थन गरेकी छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Faruk für eine tägliche Besucher-Obergrenze in Nationalparks?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Erster-Blick-vs.-Alternative-Falle',
              en: 'First-Glance vs. Alternative Trap',
              ne: 'सुरुमा ठीक लागे पनि अर्को उपाय देखाउने जाल',
            },
            evidence: 'Statt den Zugang pauschal abzuriegeln, sollten die Parks lieber häufigere Shuttlebusse anbieten',
            explain: {
              en: 'Although a ticket limit sounds sensible at first glance, Faruk rejects closing off access ("Statt … abzuriegeln") and wants better shuttle buses and digital trail guidance instead.',
              ne: 'सुरुमा ठीक सुनिए पनि फारुकले प्रवेश रोक्नुको सट्टा सटल बस र डिजिटल बोर्डबाट भिड बाँड्नुपर्छ भन्छन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Heidi für eine tägliche Besucher-Obergrenze in Nationalparks?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Auslandserfahrungs-Zustimmung',
              en: 'Positive-Example Yes',
              ne: 'विदेशको उदाहरणसहित समर्थन',
            },
            evidence: 'So ein faires Tageslimit wünsche ich mir unbedingt auch für unsere deutschen Schutzgebiete.',
            explain: {
              en: 'Heidi had a great, peaceful experience with booked time slots in North America and explicitly wishes for such a fair daily limit in Germany too.',
              ne: 'क्यानडा र उत्तर अमेरिकाको शान्त अनुभव सुनाउँदै हाइडीले जर्मनीमा पनि यस्तो दैनिक सीमा अनिवार्य चाहिन्छ भन्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Simon für eine tägliche Besucher-Obergrenze in Nationalparks?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Überfällig-Ausdruck',
              en: 'Strong-Yes Phrase ("längst überfällig")',
              ne: 'स्पष्ट समर्थन ("längst überfällig")',
            },
            evidence: 'Deshalb halte ich eine feste tägliche Besuchergrenze – zumindest an Wochenenden und in den Ferien – für längst überfällig.',
            explain: {
              en: 'Calling a fixed daily visitor limit "long overdue" ("längst überfällig") is an unmistakable Yes, even if he emphasizes peak weekends and holidays.',
              ne: 'दैनिक सीमा "धेरै ढिला भइसक्यो" ("längst überfällig") भन्नु नै साइमनको स्पष्ट समर्थन हो।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Bettina für eine tägliche Besucher-Obergrenze in Nationalparks?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Ablehnung-mit-Gegenvorschlag',
              en: 'No-With-Counterproposal',
              ne: 'अर्को विकल्प राखेर अस्वीकार',
            },
            evidence: 'aber keine neuen Eintrittsschranken errichten.',
            explain: {
              en: 'Bettina worries online tickets exclude older visitors without smartphones and prefers more rangers and littering fines rather than new entry barriers.',
              ne: 'बेटिनाले अनलाइन टिकटले स्मार्टफोन नभएका वृद्धलाई बाहिर पार्छ भन्दै नयाँ प्रवेश बार नराख्न ("keine neuen Eintrittsschranken") भन्छिन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Ralf für eine tägliche Besucher-Obergrenze in Nationalparks?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Vergleichs-Zustimmung',
              en: 'Analogy-Yes Stance',
              ne: 'तुलनाबाट स्पष्ट समर्थन',
            },
            evidence: 'Ein klares tägliches Limit schützt seltene Arten, bevor es unwiderruflich zu spät ist.',
            explain: {
              en: 'Ralf compares ancient forests to artworks in museums that limit hourly guests, concluding a clear daily limit protects rare species before it is too late.',
              ne: 'राल्फले सङ्ग्रहालयको उदाहरण दिँदै दुर्लभ प्रजाति जोगाउन स्पष्ट दैनिक सीमा चाहिन्छ भनेर समर्थन गर्छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Hinweise (ca. 10 Min. · Aufgaben 27–30 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die folgende Besucherordnung für Wandernde im Nationalpark Bergwald. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Besucherordnung & Wanderregeln im Nationalpark Bergwald',
            subhead: 'Nationalparkverwaltung Bergwald · Ganzjährig gültig für alle Zonen',
            paragraphs: [
              {
                de: '1. Wegegebot und Sammeln in der Natur: Um seltene Pflanzen und bodenbrütende Vögel zu schützen, dürfen Besucherinnen und Besucher in der gesamten Kernzone ausschließlich die offiziell markierten Wanderwege betreten. Das Pflücken von Blumen sowie das Sammeln von Pilzen oder Waldbeeren ist in der Kernzone streng untersagt. Lediglich in der ausgeschilderten Randzone dürfen zwischen August und Oktober kleine Mengen für den persönlichen Eigenbedarf gesammelt werden – selbstverständlich kostenlos und ohne Genehmigung.',
                marks: [
                  ['in der Kernzone streng untersagt.', 'trap'],
                  ['Lediglich in der ausgeschilderten Randzone dürfen zwischen August und Oktober kleine Mengen für den persönlichen Eigenbedarf gesammelt werden', 'answer'],
                  ['kostenlos und ohne Genehmigung.', 'trap'],
                ],
              },
              {
                de: '2. Hunde und Fahrräder: Hunde sind herzlich willkommen, müssen jedoch im gesamten Schutzgebiet das ganze Jahr über an einer kurzen Leine von höchstens zwei Metern geführt werden – das gilt auch im Winter und selbst für sehr ruhige, gut erzogene Tiere. Fahrräder und E-Bikes sind ausschließlich auf breiten, grün ausgeschilderten Forststraßen gestattet; auf schmalen Wanderpfaden besteht generelles Fahrverbot.',
                marks: [
                  ['müssen jedoch im gesamten Schutzgebiet das ganze Jahr über an einer kurzen Leine von höchstens zwei Metern geführt werden', 'answer'],
                  ['gilt auch im Winter', 'trap'],
                  ['auf schmalen Wanderpfaden besteht generelles Fahrverbot.', 'trap'],
                ],
              },
              {
                de: '3. Feuer, Rauchen und Übernachten: Aufgrund der stark gestiegenen Waldbrandgefahr sind offenes Feuer, tragbare Gaskocher sowie das Rauchen von März bis Oktober im gesamten Nationalpark verboten. Wildes Zelten und Biwakieren abseits befestigter Plätze ist ganzjährig untersagt. Wer mehrtägige Touren plant, kann jedoch legal auf einem unserer sechs naturnahen Trekkingplätze übernachten, sofern der Stellplatz vorab über das Online-Buchungssystem reserviert wurde.',
                marks: [
                  ['Wildes Zelten und Biwakieren abseits befestigter Plätze ist ganzjährig untersagt.', 'trap'],
                  ['legal auf einem unserer sechs naturnahen Trekkingplätze übernachten, sofern der Stellplatz vorab über das Online-Buchungssystem reserviert wurde.', 'answer'],
                ],
              },
              {
                de: '4. Drohnen und Abfall: Das Steigenlassen privater Kameradrohnen ist im gesamten Gebiet ganzjährig verboten, da die Motorengeräusche Greifvögel und Wildtiere vertreiben; Ausnahmen gelten ausschließlich für wissenschaftliche Forschungsprojekte. Bitte beachten Sie außerdem, dass entlang der Waldwege bewusst keine Mülleimer aufgestellt sind. Sämtliche Abfälle – ausdrücklich auch Obstschalen, Essensreste und Papiertaschentücher – müssen vollständig im Rucksack wieder mit aus dem Park genommen werden.',
                marks: [
                  ['Das Steigenlassen privater Kameradrohnen ist im gesamten Gebiet ganzjährig verboten', 'answer'],
                  ['bewusst keine Mülleimer aufgestellt sind.', 'trap'],
                  ['Sämtliche Abfälle – ausdrücklich auch Obstschalen, Essensreste und Papiertaschentücher – müssen vollständig im Rucksack wieder mit aus dem Park genommen werden.', 'answer'],
                ],
              },
              {
                de: '5. Wetterwarnungen und Notfälle: Bei amtlichen Sturmwarnungen oder starkem Wind ist das Betreten der Waldwege wegen herabstürzender Äste untersagt – selbst auf eigene Gefahr. An jeder größeren Wegkreuzung finden Sie ein grünes Schild mit einer eindeutigen Rettungspunkt-Nummer, die Sie im Notfall direkt an den Notruf 112 durchgeben können.',
                marks: [
                  ['grünes Schild mit einer eindeutigen Rettungspunkt-Nummer', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann und wo ist das Sammeln von Pilzen oder Waldbeeren erlaubt?',
            options: [
              { key: 'a', label: 'a', text: 'In der gesamten Kernzone, solange man auf den Wegen bleibt.' },
              { key: 'b', label: 'b', text: 'Nur in der Randzone zwischen August und Oktober in kleinen Mengen.' },
              { key: 'c', label: 'c', text: 'Im ganzen Nationalpark, wenn man im Besucherzentrum eine Gebühr zahlt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zonen-und-Zeit-Falle',
              en: 'Zone & Season Trap',
              ne: 'क्षेत्र र मौसम छुट्याउने जाल',
            },
            evidence: 'Lediglich in der ausgeschilderten Randzone dürfen zwischen August und Oktober kleine Mengen für den persönlichen Eigenbedarf gesammelt werden',
            explain: {
              en: 'Picking mushrooms or berries is strictly forbidden in the core zone ("Kernzone") and allowed only in the outer edge zone ("Randzone") from August to October in small personal amounts, free of charge.',
              ne: 'मुख्य क्षेत्र ("Kernzone") मा पूर्ण प्रतिबन्ध छ; किनाराको क्षेत्र ("Randzone") मा मात्र अगस्टदेखि अक्टोबरसम्म व्यक्तिगत प्रयोगका लागि थोरै टिप्न पाइन्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Welche Regel gilt für Besuche mit Hund oder Fahrrad?',
            options: [
              { key: 'a', label: 'a', text: 'Hunde müssen das ganze Jahr über an einer kurzen Leine bleiben.' },
              { key: 'b', label: 'b', text: 'Gut erzogene Hunde dürfen im Winter ohne Leine laufen.' },
              { key: 'c', label: 'c', text: 'Fahrräder sind auf schmalen Wanderpfaden bei langsamem Tempo erlaubt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Verneinungs-Falle',
              en: 'No-Exception Trap',
              ne: 'कुनै अपवाद नहुने जाल',
            },
            evidence: 'müssen jedoch im gesamten Schutzgebiet das ganze Jahr über an einer kurzen Leine von höchstens zwei Metern geführt werden',
            explain: {
              en: 'Dogs must stay on a short leash (max. 2 m) all year — explicitly including winter and calm dogs. Bikes are banned on all narrow hiking paths.',
              ne: 'कुकुरलाई वर्षैभरि बढीमा २ मिटरको छोटो डोरीमा बाँध्नुपर्छ — जाडोमा र शान्त कुकुरलाई पनि त्यही नियम छ। साँघुरो पैदल बाटोमा साइकल निषेध छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Wie kann man bei einer mehrtägigen Tour legal im Nationalpark übernachten?',
            options: [
              { key: 'a', label: 'a', text: 'Mit einem kleinen Zelt abseits der Wege für eine einzelne Nacht.' },
              { key: 'b', label: 'b', text: 'Spontan ohne Anmeldung auf einem der sechs Trekkingplätze.' },
              { key: 'c', label: 'c', text: 'Auf offiziellen Trekkingplätzen nach vorheriger Online-Reservierung.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Voraussetzungs-Falle',
              en: 'Booking-Condition Trap',
              ne: 'अग्रिम बुकिङ शर्तको जाल',
            },
            evidence: 'legal auf einem unserer sechs naturnahen Trekkingplätze übernachten, sofern der Stellplatz vorab über das Online-Buchungssystem reserviert wurde.',
            explain: {
              en: 'Wild camping is forbidden year-round. Staying at one of the six official trekking camps is legal only if ("sofern") booked online beforehand.',
              ne: 'जङ्गलमा आफूखुसी पाल टाँग्न वर्षैभरि मनाही छ। ६ वटा आधिकारिक ट्रेकिङ क्याम्पमा पनि पहिल्यै अनलाइन बुक गरे मात्र बास बस्न पाइन्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was schreibt die Besucherordnung zu Drohnen und Abfall vor?',
            options: [
              { key: 'a', label: 'a', text: 'Obstschalen dürfen im Wald liegen bleiben, weil sie natürlich zerfallen.' },
              { key: 'b', label: 'b', text: 'Private Drohnen sind verboten und jeglicher Müll muss wieder mitgenommen werden.' },
              { key: 'c', label: 'c', text: 'An jeder Wegkreuzung gibt es grüne Abfalltonnen für Verpackungen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Grünes-Schild-Verwechslungs-Falle',
              en: 'Green-Sign vs. Trash-Bin Trap',
              ne: 'हरियो बोर्ड र डस्टबिन मिसाउने जाल',
            },
            evidence: 'Das Steigenlassen privater Kameradrohnen ist im gesamten Gebiet ganzjährig verboten',
            explain: {
              en: 'Private camera drones are banned year-round, and ALL trash — explicitly including fruit peels — must be packed out. The green signs at crossings are rescue numbers, not trash bins.',
              ne: 'निजी ड्रोन उडाउन वर्षैभरि मनाही छ र फलफूलको बोक्रासहित सबै फोहोर झोलामै फिर्ता लैजानुपर्छ। चोकका हरिया बोर्ड डस्टबिन होइनन्, उद्धार नम्बर हुन्।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (60 Minuten · 3 Aufgaben)
  // ===========================================================================
  schreiben: {
    minutes: 60,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (~80 Wörter · 40 Punkte · du)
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
          'Sie haben am letzten Samstag zum ersten Mal in einem neuen Gemeinschaftsgarten in Ihrem Stadtteil mitgeholfen und waren begeistert. Schreiben Sie Ihrem Freund Moritz eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, wie der Gemeinschaftsgarten aussieht und was Sie dort gemacht haben.',
            en: 'Describe what the community garden looks like and what you did there.',
            ne: 'सामुदायिक बगैँचा कस्तो देखिन्छ र तपाईंले त्यहाँ के काम गर्नुभयो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum solche grünen Orte gerade in heißen Sommern wichtig für die Stadt sind.',
            en: 'Explain why such green spaces matter for cities especially in hot summers.',
            ne: 'चर्को गर्मीमा सहरका लागि यस्ता हरियाली ठाउँ किन महत्त्वपूर्ण छन् कारण दिनुहोस्।',
          },
          {
            de: 'Laden Sie Moritz ein, am nächsten Samstag zum gemeinsamen Gießen und Ernten mitzukommen.',
            en: 'Invite Moritz to join you next Saturday for watering and harvesting together.',
            ne: 'अर्को शनिबार सँगै पानी हाल्न र तरकारी टिप्न आउन मोरिट्जलाई निम्तो दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered with clear details, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Logical paragraphs linked smoothly with B1 connectors (weil, außerdem, deshalb, wenn).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (weil, außerdem, deshalb, wenn) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Fitting nature and city-heat vocabulary (Hochbeete, Schatten, Regenwasser, kühlen, ernten) without repeating basic fillers.',
            ne: 'सामान्य शब्द दोहोर्‍याउनुको सट्टा सान्दर्भिक शब्द (Hochbeete, Schatten, Regenwasser, ernten)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate Perfekt for past actions, verb-final Nebensätze, and friendly invitation phrasing.',
            ne: 'बितेका कामका लागि शुद्ध Perfekt, सहायक वाक्यको अन्त्यमा क्रिया र मिठो निमन्त्रणा शैली।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Moritz,

ich muss dir unbedingt von unserem neuen Gemeinschaftsgarten im Viertel erzählen! Auf einer früheren grauen Parkfläche stehen jetzt zwölf bunte Hochbeete mit Tomaten, Kräutern und Sonnenblumen. Am Samstag habe ich zusammen mit zwei Nachbarinnen Unkraut gejätet und frisches Basilikum gepflanzt.

Ich finde solche grünen Inseln extrem wichtig, weil Pflanzen in heißen Sommern wertvollen Schatten spenden und die Stadtluft spürbar abkühlen. Außerdem lernt man dort schnell nette Leute kennen.

Hast du nächsten Samstag um 10 Uhr Lust mitzukommen? Wir wollen gießen und die ersten Erdbeeren ernten!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Moritz,', 'clue'],
            ['zwölf bunte Hochbeete mit Tomaten, Kräutern und Sonnenblumen. Am Samstag habe ich zusammen mit zwei Nachbarinnen Unkraut gejätet und frisches Basilikum gepflanzt.', 'answer'],
            ['weil Pflanzen in heißen Sommern wertvollen Schatten spenden und die Stadtluft spürbar abkühlen.', 'answer'],
            ['Hast du nächsten Samstag um 10 Uhr Lust mitzukommen? Wir wollen gießen und die ersten Erdbeeren ernten!', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 90 words: paints a vivid picture of the garden and Saturday tasks in clean Perfekt, explains the summer cooling effect with accurate verb-final "weil", and ends with a specific Saturday 10:00 invite.',
            ne: '९० शब्दमा पूरा ४०/४० अंक: बगैँचा र शनिबारको काम Perfekt मा जीवन्त ढंगले देखाइएको छ, "weil" पछि क्रिया अन्त्यमा राखेर गर्मी घटाउने कारण प्रस्ट छ र अर्को शनिबार १० बजेको स्पष्ट निम्तो छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Moritz,

wie geht es dir? Am Samstag ich war in einem Garten in meiner Straße. Der Garten ist sehr schön und grün und hat viele Blumen und Bäume. Im Sommer es ist sehr heiß in der Stadt, weil gibt es zu viele Autos und zu wenig Schatten. Deshalb Gärten sind gut für alle Menschen.

Kommst du am Samstag mit? Wir können zusammen arbeiten und reden.

Tschüss
Lakshmi`,
          marks: [
            ['Am Samstag ich war', 'trap'],
            ['Im Sommer es ist', 'trap'],
            ['weil gibt es zu viele Autos', 'trap'],
            ['Deshalb Gärten sind gut', 'trap'],
            ['Kommst du am Samstag mit?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40: skips what you actually did in the garden, omits watering/harvesting from the invite, and makes repeated word-order mistakes ("Am Samstag ich war", "Im Sommer es ist", "weil gibt es", "Deshalb Gärten sind").',
            ne: 'बगैँचामा के काम गरियो भन्ने छुटेको छ, पानी हाल्ने र टिप्ने कुरा निम्तोमा छैन, अनि चार ठाउँमा क्रियाको स्थान गलत छ ("Am Samstag ich war", "weil gibt es")।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Forumsbeitrag / Meinung (~80 Wörter · 40 Punkte)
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
          'In einem Online-Umweltforum diskutieren Leserinnen und Leser über das Thema „Einkaufen im Unverpackt-Laden – sinnvoller Klimaschutz oder zu umständlich im Alltag?“. Sie lesen folgenden Beitrag von Dennis: „Eigene Gläser mitzuschleppen dauert mir nach der Arbeit einfach viel zu lange, außerdem sind lose Lebensmittel meistens deutlich teurer als im normalen Supermarkt.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Dennis’ Beitrag ein.',
            en: 'Briefly respond to Dennis’s comment.',
            ne: 'डेनिसको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Äußern Sie klar Ihre eigene Meinung zum verpackungsfreien Einkaufen.',
            en: 'Clearly give your own view on packaging-free shopping.',
            ne: 'प्याकेजिङबिनाको किनमेलबारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie einen praktischen Vorschlag, wie man im Alltag leicht Verpackungsmüll sparen kann.',
            en: 'Share one practical tip for cutting packaging waste easily in daily life.',
            ne: 'दैनिक जीवनमा सजिलै प्लास्टिक फोहोर घटाउने एउटा व्यावहारिक उपाय सुझाउनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reaction to Dennis, clear personal position, one concrete everyday tip, ~80 words, no letter salutation.',
            ne: 'डेनिसको कुरामा सिधा प्रतिक्रिया, स्पष्ट मत, एउटा ठोस दैनिक उपाय र करिब ८० शब्द (चिठीको सुरुवात नराख्ने)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Balanced structure using contrast and reason connectors (zwar … aber, trotzdem, meiner Meinung nach, zum Beispiel).',
            ne: '"zwar … aber", "trotzdem", "meiner Meinung nach" जस्ता शब्दले तर्क स्पष्ट जोडेको।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Natural sustainability words (Plastikmüll, Stoffbeutel, Pfandglas, Wochenmarkt, Vorräte) without copying Dennis verbatim.',
            ne: 'डेनिसको वाक्य नक्कल नगरी उपयुक्त शब्द (Plastikmüll, Stoffbeutel, Pfandglas, Wochenmarkt)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate subordinate clauses, modal verbs, and clear verb position throughout.',
            ne: 'शुद्ध सहायक वाक्य, मोडल क्रिया र सही क्रिया क्रम।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Ich verstehe Dennis’ Kritik gut, denn nach einem langen Arbeitstag fehlt tatsächlich oft die Zeit zum Wiegen und Abfüllen. Auch die höheren Preise spielen für viele Haushalte eine wichtige Rolle.

Trotzdem finde ich das Prinzip der Unverpackt-Läden sehr sinnvoll, weil wir dringend weniger Plastikmüll produzieren müssen. Niemand muss sofort seinen gesamten Einkauf perfekt umstellen.

Ein einfacher Schritt für den Alltag ist zum Beispiel, immer einen leichten Stoffbeutel einzustecken, frisches Gemüse lose auf dem Wochenmarkt zu kaufen und bei Milch oder Joghurt konsequent zu Pfandgläsern zu greifen.`,
          marks: [
            ['Ich verstehe Dennis’ Kritik gut, denn', 'answer'],
            ['Trotzdem finde ich das Prinzip der Unverpackt-Läden sehr sinnvoll, weil wir dringend weniger Plastikmüll produzieren müssen.', 'answer'],
            ['immer einen leichten Stoffbeutel einzustecken, frisches Gemüse lose auf dem Wochenmarkt zu kaufen und bei Milch oder Joghurt konsequent zu Pfandgläsern zu greifen.', 'answer'],
          ],
          why: {
            en: 'Top-mark 86-word forum post: reacts directly to Dennis on time and price, gives a clear balanced stance with "Trotzdem … weil", and closes with three crisp everyday tips using clean "zu"-infinitives.',
            ne: '८६ शब्दको उत्कृष्ट फोरम उत्तर: समय र मूल्यबारे डेनिसको कुरामा सिधै प्रतिक्रिया, "Trotzdem … weil" सहित स्पष्ट विचार अनि कपडाको झोला, हाटबजार र रिफिल सिसीजस्ता व्यावहारिक उपाय समेटिएका छन्।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Liebe Leute,

ich finde das Thema Plastik sehr interessant und wichtig für unsere Zukunft. Im Supermarkt alles ist in Plastik und das ist schlecht für die Natur und die Tiere im Meer. Unverpackt-Läden sind leider teuer, aber man kann dort gut einkaufen, wenn man hat Zeit am Nachmittag. Ich kaufe manchmal Obst ohne Tüte beim Händler. Jeder Mensch soll ein bisschen helfen!

Viele Grüße`,
          marks: [
            ['Liebe Leute,', 'trap'],
            ['Im Supermarkt alles ist in Plastik', 'trap'],
            ['wenn man hat Zeit', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40: never mentions Dennis, adds letter greeting/closing in a forum post, gives no clear personal recommendation beyond one brief remark, and has two word-order slips ("alles ist", "wenn man hat").',
            ne: 'डेनिसको नाम र प्रतिक्रिया छुटेको छ, फोरममा अनावश्यक चिठीको सुरुवात-अन्त्य राखिएको छ, अनि "Im Supermarkt alles ist" र "wenn man hat" मा क्रिया स्थान गलत छ।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 3 · Formelle E-Mail (~40 Wörter · 20 Punkte · Sie)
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
          'Sie möchten am Geländer Ihres Balkons ein kleines, steckerfertiges Balkonkraftwerk anbringen, ohne Löcher in die Hauswand zu bohren. Schreiben Sie eine kurze formelle E-Mail an Ihre Vermieterin, Frau Brenner (circa 40 Wörter):',
        bullets: [
          {
            de: 'Informieren Sie Frau Brenner über Ihr Vorhaben und erklären Sie, dass nichts beschädigt wird.',
            en: 'Inform Ms. Brenner of your plan and reassure her nothing will be damaged.',
            ne: 'आफ्नो योजनाबारे श्रीमती ब्रेनरलाई जानकारी दिनुहोस् र घरमा कुनै क्षति नहुने प्रस्ट पार्नुहोस्।',
          },
          {
            de: 'Bitten Sie höflich um ihre schriftliche Zustimmung.',
            en: 'Politely ask for her written approval.',
            ne: 'उनको लिखित सहमतिका लागि विनम्र अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Bieten Sie an, ihr die technischen Angaben zur Anlage zu schicken.',
            en: 'Offer to send her the technical details for the solar unit.',
            ne: 'उपकरणको प्राविधिक विवरण पठाउन तयार रहेको बताउनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 points covered politely with exact formal opening ("Sehr geehrte Frau Brenner,") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा स्पष्ट पूरा र सही औपचारिक सुरुवात, अन्त्य तथा पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear, tight 45–55 word email without rambling.',
            ne: '४५–५५ शब्दभित्र छरितो र स्पष्ट प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Polite formal expressions (möchte anbringen, ohne die Wand zu beschädigen, schriftliche Zustimmung, technische Unterlagen).',
            ne: 'सही औपचारिक शब्द (anbringen, schriftliche Zustimmung, technische Unterlagen)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct capitalized "Sie / Ihnen / Ihre", clean "ohne … zu" or "da"-clause, and polite Konjunktiv II.',
            ne: 'ठूलो अक्षरको "Sie / Ihnen / Ihre", शुद्ध "ohne … zu" वाक्य र विनम्र Konjunktiv II।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Brenner,

ich möchte am Geländer meines Balkons gern ein kleines Balkonkraftwerk anbringen. Es wird nur mit Klemmen befestigt, ohne zu bohren oder die Fassade zu beschädigen.

Wären Sie damit einverstanden und könnten mir das kurz schriftlich bestätigen? Gern sende ich Ihnen vorab alle technischen Unterlagen zu.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Brenner,', 'clue'],
            ['Es wird nur mit Klemmen befestigt, ohne zu bohren oder die Fassade zu beschädigen.', 'answer'],
            ['Wären Sie damit einverstanden und könnten mir das kurz schriftlich bestätigen?', 'answer'],
            ['Gern sende ich Ihnen vorab alle technischen Unterlagen zu.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (54 words): exact formal greeting and closing with full name, reassures her using Passiv + "ohne … zu", asks politely with Konjunktiv II ("Wären Sie … einverstanden?"), and proactively offers technical documents.',
            ne: '५४ शब्दमा पूरा २०/२० अंक: सही औपचारिक सुरुवात र पूरा नाम, "ohne … zu" सहित क्षति नहुने भरोसा, विनम्र प्रश्न र प्राविधिक कागजात पठाउने प्रस्ताव सबै स्पष्ट छन्।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Brenner,

ich will nächste Woche ein kleines Solarmodul an meinem Balkon machen. Es geht nichts kaputt an der Wand, weil ich bohre nicht. Bitte schreiben Sie mir schnell ein Ja!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Brenner,', 'trap'],
            ['weil ich bohre nicht.', 'trap'],
            ['Bitte schreiben Sie mir schnell ein Ja!', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20: "Hallo" and "Liebe Grüße" break formal Sie-register, skips offering the technical specs completely, sounds demanding ("schreiben Sie mir schnell ein Ja!"), and puts the verb in position 2 after "weil".',
            ne: '"Hallo" र "Liebe Grüße" औपचारिक इमेलमा मिल्दैन, प्राविधिक विवरण पठाउने बुँदा छुटेको छ, शैली आदेशजस्तो छ र "weil ich bohre" मा क्रिया स्थान गलत छ।',
          },
        },
      },
    ],
  },

  // ===========================================================================
  // MODUL 4 · SPRECHEN (15 Min. Vorbereitung · 3 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Gemeinsam planen (15 Min. Prep · ~3 Min.)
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
        promptTitle: 'Einen plastikfreien Natur- und Wandertag für den Deutschkurs organisieren',
        directionsDe:
          'Ihr Deutschkurs möchte zum Abschluss des Semesters einen gemeinsamen, möglichst umweltfreundlichen Wandertag in einem nahen Naturpark organisieren. Planen Sie zusammen mit Ihrem Partner / Ihrer Partnerin alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & Anreise?',
            prompt: 'An welchem Tag fahren Sie los und wie kommt die Gruppe klimafreundlich hin?',
            cue: 'Stichwort: Samstag 8:30 Uhr · Regionalbahn mit Gruppenticket',
          },
          {
            head: 'Route & Parkregeln?',
            prompt: 'Wie lang soll die Wanderung sein und auf welche Naturschutzregeln müssen alle achten?',
            cue: 'Stichwort: leichte 8-km-Runde · auf Wegen bleiben, kein Müll',
          },
          {
            head: 'Essen ohne Einwegmüll?',
            prompt: 'Wie organisiert die Gruppe Verpflegung und Getränke möglichst verpackungsfrei?',
            cue: 'Stichwort: Brotdosen, Trinkflaschen, Obst & Nüsse lose',
          },
          {
            head: 'Hitze & Wetterplan?',
            prompt: 'Woran sollte die Gruppe denken, falls es sehr heiß wird oder plötzlich regnet?',
            cue: 'Stichwort: früh starten, Schattenpausen, Hut & Regenjacke',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich schon auf unseren Kursausflug in den Naturpark. Sollen wir am Sonntag gegen elf Uhr starten und mit drei Autos dorthin fahren?',
            en: 'Hi Lakshmi! I’m really looking forward to our class trip to the nature park. Should we start around 11:00 on Sunday and drive there in three cars?',
            ne: 'हाई लक्ष्मी! नेचर पार्क जाने कक्षाको भ्रमणको लागि म एकदम उत्साहित छु। आइतबार ११ बजेतिर तीनवटा कारमा जाने हो?',
          },
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Stimmt, mit dem Zug am Samstagmorgen ist viel entspannter und kühler! Und für die Verpflegung können wir doch unterwegs schnell abgepackte Sandwiches und Plastikwasserflaschen an der Tankstelle kaufen, oder?',
            en: 'True, taking the train Saturday morning is much more relaxed and cooler! And for food, we can just grab packaged sandwiches and plastic water bottles at the gas station on the way, right?',
            ne: 'हो त, शनिबार बिहान रेलमा जानु धेरै सहज र शीतल हुन्छ! अनि खानाका लागि बाटैमा पेट्रोल पम्पबाट प्याक गरिएका स्यान्डविच र प्लास्टिक बोतलको पानी किनौँला नि, हुँदैन?',
          },
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Gute Idee mit den Brotdosen und dem Obst vom Markt! Wie lang machen wir die Strecke und wer informiert die anderen im Kurs über die Parkregeln und den Wetterplan?',
            en: 'Great idea with lunchboxes and market fruit! How long should we make the trail, and who will tell the rest of the class about park rules and the weather plan?',
            ne: 'लन्चबक्स र बजारको फलफूल ल्याउने राम्रो विचार हो! बाटो कति लामो राख्ने अनि पार्कका नियम र मौसमबारे अरू साथीलाई कसले खबर गर्ने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich schon auf unseren Kursausflug in den Naturpark. Sollen wir am Sonntag gegen elf Uhr starten und mit drei Autos dorthin fahren?',
            marks: [
              ['gegen elf Uhr starten', 'trap'],
              ['mit drei Autos dorthin fahren', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Kilian! Elf Uhr finde ich ein bisschen spät, weil es mittags im Sommer schnell über dreißig Grad heiß wird. Außerdem wollen wir den Tag doch umweltfreundlich gestalten – wie wäre es, wenn wir schon am Samstag um halb neun die Regionalbahn mit einem günstigen Gruppenticket nehmen? Der Bahnhof liegt direkt am Eingang des Naturparks.',
            marks: [
              ['Elf Uhr finde ich ein bisschen spät', 'clue'],
              ['am Samstag um halb neun die Regionalbahn mit einem günstigen Gruppenticket nehmen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Stimmt, der Zug ist klimafreundlich und niemand muss einen Parkplatz suchen! Und beim Essen machen wir es uns leicht: Wir kaufen am Bahnhof einfach fertige Sandwiches und Plastikflaschen für alle, oder?',
            marks: [
              ['fertige Sandwiches und Plastikflaschen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Da würde leider ziemlich viel Einwegmüll entstehen, und im Naturpark gibt es unterwegs gar keine Mülleimer. Ich schlage vor, dass jede Person eine eigene Trinkflasche und belegte Brote in einer Brotdose mitbringt. Zusätzlich könnten wir gemeinsam auf dem Wochenmarkt frische Äpfel und Nüsse lose in Stoffbeuteln kaufen.',
            marks: [
              ['Ich schlage vor, dass', 'clue'],
              ['eine eigene Trinkflasche und belegte Brote in einer Brotdose mitbringt', 'answer'],
              ['frische Äpfel und Nüsse lose in Stoffbeuteln kaufen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Das überzeugt mich total! Welche Route passt für alle im Kurs, und woran müssen wir wegen der Regeln und des Wetters denken?',
            marks: [
              ['Welche Route', 'clue'],
              ['Regeln und des Wetters', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Am besten wählen wir den leichten acht Kilometer langen Waldrundweg, weil dort viele Bäume Schatten spenden und alle gut mithalten können. Ich schreibe heute Abend eine kurze Nachricht in unsere Kursgruppe mit den Parkregeln – also auf den Wegen bleiben, keinen Abfall liegen lassen – sowie dem Tipp, Sonnenhut und leichte Regenjacke einzupacken. Kannst du morgen das Gruppenticket für die Bahn heraussuchen?',
            marks: [
              ['leichten acht Kilometer langen Waldrundweg', 'answer'],
              ['auf den Wegen bleiben, keinen Abfall liegen lassen', 'answer'],
              ['Sonnenhut und leichte Regenjacke einzupacken', 'answer'],
              ['Kannst du morgen das Gruppenticket für die Bahn heraussuchen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Strong B1 pairs actively negotiate rather than saying "Ja, super" to everything: politely push back on driving and plastic bottles with clear climate/heat reasons, then divide exact action items before closing.',
          ne: 'सबै कुरामा "हुन्छ" मात्र नभनी शिष्ट तर्कसहित विकल्प दिनुहोस्: कार र प्लास्टिक बोतलको सट्टा रेल र टिफिन-बोतलको कारण बताउनुहोस् र अन्त्यमा काम स्पष्ट बाँड्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 Folien · 15 Min. Prep · ~3 Min.)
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
        promptTitle: 'Mehr Grün in der Stadt – Gemeinschaftsgärten und Balkonpflanzen gegen die Hitze',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und erklären Sie kurz den Aufbau Ihrer Präsentation.',
            cue: 'Begrüßung · Stadtnatur gegen Hitze · 4 Punkte',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Welche eigenen Erfahrungen haben Sie mit Balkonpflanzen oder einem Garten in der Stadt?',
            cue: 'Kräuter & Tomaten auf WG-Balkon · Nachbarschafts-Gießplan',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie gehen Menschen in Städten wie Kathmandu mit wenig Grünflächen und Wärme um?',
            cue: 'Dachgärten auf flachen Hausdächern in Kathmandu · Gemeindewälder',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche Vor- und Nachteile bringen Stadtgärten und begrünte Balkone mit sich?',
            cue: 'Plus: Schatten, frisches Gemüse, Gemeinschaft · Minus: Wasser & Zeit',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre persönliche Meinung zusammen, danken Sie und laden Sie zu Fragen ein.',
            cue: 'Städte sollten fördern · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Wir kommen nun zu Teil zwei. Frau Shrestha, bitte beginnen Sie mit Ihrer Präsentation. Sie haben etwa drei Minuten Zeit.',
            en: 'We now move to Part 2. Ms. Shrestha, please begin your presentation. You have about three minutes.',
            ne: 'अब हामी भाग २ मा आउँछौँ। सुश्री श्रेष्ठ, कृपया आफ्नो प्रस्तुति सुरु गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Nutzen Sie Ihre Notizen gern als kleine Orientierung, aber sprechen Sie bitte möglichst frei. Bitte schön!',
            en: 'Feel free to use your notes as a light guide, but please try to speak as freely as possible. Go ahead!',
            ne: 'आफ्नो नोटलाई सानो आधार मान्नुहोस्, तर सकेसम्म खुलेर बोल्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! In meiner heutigen Präsentation geht es um das Thema „Mehr Grün in der Stadt – Gemeinschaftsgärten und Balkonpflanzen gegen die Hitze“. Zuerst erzähle ich kurz von meinen persönlichen Erfahrungen. Danach berichte ich über die Situation in meinem Heimatland Nepal, vergleiche wichtige Vor- und Nachteile und schließe mit meiner eigenen Meinung ab.',
            marks: [
              ['geht es um das Thema', 'clue'],
              ['Zuerst erzähle ich', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['schließe mit meiner eigenen Meinung ab.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine persönlichen Erfahrungen betrifft, bauen meine Mitbewohner und ich seit dem letzten Frühling Kräuter, Chilis und kleine Tomaten auf unserem Balkon an. Außerdem helfe ich manchmal im Gemeinschaftsgarten nebenan beim Gießen mit. Mich hat wirklich überrascht, wie viel angenehmer es im Sommer auf einem begrünten Balkon ist und wie schnell man mit Nachbarn ins Gespräch kommt.',
            marks: [
              ['Was meine persönlichen Erfahrungen betrifft,', 'clue'],
              ['bauen meine Mitbewohner und ich seit dem letzten Frühling Kräuter, Chilis und kleine Tomaten auf unserem Balkon an.', 'answer'],
              ['helfe ich manchmal im Gemeinschaftsgarten nebenan beim Gießen mit.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal ist das Thema besonders in dicht bebauten Städten wie Kathmandu sehr aktuell. Weil in den letzten Jahren viele freie Felder verschwunden sind und die Sommer spürbar wärmer werden, legen immer mehr Familien kleine Dachgärten auf ihren flachen Hausdächern an. Dort wachsen Koriander, Spinat, Tomaten und Blumen in Kisten oder alten Eimern, was gleichzeitig das Haus darunter etwas kühlt. Außerhalb der Städte spielen außerdem traditionelle Gemeindewälder eine große Rolle für den Klimaschutz.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['legen immer mehr Familien kleine Dachgärten auf ihren flachen Hausdächern an.', 'answer'],
              ['spielen außerdem traditionelle Gemeindewälder eine große Rolle für den Klimaschutz.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Natürlich gibt es bei Stadtgärten und Balkonpflanzen sowohl Vorteile als auch Nachteile. Ein großer Vorteil ist, dass Pflanzen Schatten spenden, Regenwasser aufnehmen und wichtigen Lebensraum für Bienen und Insekten bieten. Außerdem spart man Verpackungsmüll, wenn man eigene Kräuter erntet. Andererseits kosten Erde, Töpfe und Saatgut am Anfang Geld, und während langer Hitzewellen braucht man viel Zeit sowie genügend Wasser zum täglichen Gießen.',
            marks: [
              ['Ein großer Vorteil ist,', 'clue'],
              ['Pflanzen Schatten spenden, Regenwasser aufnehmen und wichtigen Lebensraum für Bienen und Insekten bieten.', 'answer'],
              ['Andererseits kosten Erde, Töpfe und Saatgut am Anfang Geld', 'answer'],
              ['braucht man viel Zeit sowie genügend Wasser zum täglichen Gießen.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach überwiegen die Vorteile ganz klar. Gerade weil die Sommer immer heißer werden, sollten Städte viel häufiger Innenhöfe entsiegeln, Gemeinschaftsgärten fördern und Regentonnen bereitstellen – denn selbst kleine grüne Inseln machen ein ganzes Viertel lebenswerter. Damit bin ich am Ende meines Vortrags. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach überwiegen die Vorteile ganz klar.', 'answer'],
              ['Innenhöfe entsiegeln, Gemeinschaftsgärten fördern und Regentonnen bereitstellen', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Hit every single slide cleanly in ~30–40 seconds each, use clear transition phrases ("Was meine persönlichen Erfahrungen betrifft…", "Andererseits…"), and tie your Nepal example directly to the heat-and-green-space theme.',
          ne: 'पाँचवटै स्लाइडमा करिब ३०–४० सेकेन्डको सन्तुलन राख्नुहोस्, स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस् र नेपालको छत खेतीको उदाहरणलाई सहरको गर्मीसँग प्रत्यक्ष जोड्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ~2 Min.)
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
        promptTitle: 'Rückmeldung geben, nachfragen und spontan antworten',
        directionsDe:
          'Nach Ihrer Präsentation antworten Sie spontan auf die Fragen Ihres Partners und der Prüfenden. Danach geben Sie Ihrem Partner eine kurze, konkrete Rückmeldung zu seinem Vortrag (Thema: „Balkonkraftwerke für Mieter – lohnt sich der eigene Strom?“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Fragen antworten',
            prompt: 'Reagieren Sie natürlich auf eine Rückfrage Ihres Partners und eine vertiefende Frage der Prüfenden.',
            cue: '„Danke für die Frage! In Kathmandu sammeln viele Familien …“',
          },
          {
            head: '2. Feedback & Rückfrage geben',
            prompt: 'Heben Sie ein konkretes Detail aus dem Vortrag Ihres Partners positiv hervor und stellen Sie eine offene Frage.',
            cue: '„Mir hat besonders gefallen, wie klar du … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Danke für deine tolle Präsentation, Lakshmi! Den Einblick in die Dachgärten in Kathmandu fand ich richtig spannend. Woher bekommen die Familien dort in trockenen Monaten eigentlich genug Wasser zum Gießen?',
            en: 'Thanks for your great presentation, Lakshmi! I found the look at rooftop gardens in Kathmandu really fascinating. Where do families there actually get enough water for watering during dry months?',
            ne: 'राम्रो प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँको छत खेतीको कुरा मलाई एकदम रोचक लाग्यो। सुक्खा महिनामा त्यहाँका परिवारले बोटबिरुवामा हाल्ने पानी कहाँबाट जुटाउँछन् नि?',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Vielen Dank! Frau Shrestha, finden Sie, dass begrünte Dächer in Zukunft bei allen neuen Häusern in Deutschland Pflicht werden sollten?',
            en: 'Thank you very much! Ms. Shrestha, do you think green roofs should become mandatory on all new buildings in Germany in the future?',
            ne: 'धेरै धन्यवाद! सुश्री श्रेष्ठ, के भविष्यमा जर्मनीमा बन्ने सबै नयाँ घरमा हरियो छत अनिवार्य गरिनुपर्छ जस्तो तपाईंलाई लाग्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Kilian)',
            gender: 'male',
            de: 'Danke für deine tolle Präsentation, Lakshmi! Den Einblick in die Dachgärten in Kathmandu fand ich richtig spannend. Woher bekommen die Familien dort in trockenen Monaten eigentlich genug Wasser zum Gießen?',
            marks: [
              ['Woher bekommen die Familien dort in trockenen Monaten eigentlich genug Wasser zum Gießen?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Vielen Dank für dein liebes Feedback, Kilian! Das ist eine sehr gute Frage: Während der Monsunzeit sammeln viele Familien in Kathmandu gezielt Regenwasser in großen Tanks auf dem Dach. Außerdem nutzen viele beim Gießen ganz sparsam Wasser weiter, mit dem vorher zum Beispiel Reis oder Gemüse gewaschen wurde.',
            marks: [
              ['Vielen Dank für dein liebes Feedback', 'clue'],
              ['sammeln viele Familien in Kathmandu gezielt Regenwasser in großen Tanks', 'answer'],
              ['mit dem vorher zum Beispiel Reis oder Gemüse gewaschen wurde.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage: Ja, bei Neubauten halte ich eine Pflicht für grüne Dächer für sehr sinnvoll. Wenn man es gleich beim Bauen einplant, sind die zusätzlichen Kosten überschaubar, und die ganze Nachbarschaft profitiert über Jahrzehnte von weniger Hitze und besserem Schutz bei Starkregen. Bei alten Häusern sollte man statt Zwang aber lieber finanzielle Zuschüsse anbieten.',
            marks: [
              ['bei Neubauten halte ich eine Pflicht für grüne Dächer für sehr sinnvoll.', 'answer'],
              ['weniger Hitze und besserem Schutz bei Starkregen.', 'answer'],
              ['Bei alten Häusern sollte man statt Zwang aber lieber finanzielle Zuschüsse anbieten.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Kilian, dein Vortrag über Balkonkraftwerke hat mir übrigens sehr gut gefallen! Besonders hilfreich fand ich dein Rechenbeispiel, nach wie vielen Jahren sich die Anlage bezahlt macht – das war total anschaulich. Mich würde noch interessieren: Denkst du, dass man sich auch bei einem kleinen Ostbalkon im zweiten Stock ein Balkonkraftwerk anschaffen sollte?',
            marks: [
              ['Besonders hilfreich fand ich dein Rechenbeispiel', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['bei einem kleinen Ostbalkon im zweiten Stock ein Balkonkraftwerk anschaffen sollte?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Thank your partner briefly, answer both questions with concrete examples rather than a flat "Ja/Nein", and give specific praise ("dein Rechenbeispiel") followed by a genuine open question.',
          ne: 'छोटो धन्यवाद दिएर "हो/होइन" मात्र नभई ठोस उदाहरणसहित उत्तर दिनुहोस्, अनि साथीको प्रस्तुतिको कुनै खास राम्रो बुँदा उल्लेख गरेर खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_14
