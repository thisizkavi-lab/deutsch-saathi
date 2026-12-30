// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 21
// Theme: Tierschutz & Artenvielfalt (Insektensterben & Schottergärten, Tierwohllabel in der Landwirtschaft, Rückkehr des Wolfs, Haustiere in Großstadtwohnungen, Tierheim-Vermittlungsordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_21 = {
  id: 'b2-21',
  level: 'b2',
  title: 'Übungssatz 21 · Tierschutz & Artenvielfalt',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Gespräche (1× EINMAL · 5 Clips · Aufgaben 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Gespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören nun fünf kurze Texte. Sie hören jeden Text nur EINMAL. Zu jedem Text lösen Sie zwei Aufgaben. Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie bei der zweiten Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0a',
            format: 'rf',
            prompt: 'Das städtische Tierheim bleibt am kommenden Sonntag wegen Umbauarbeiten geschlossen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür müssen sich Interessierte vor dem Besuch im Tierheim online anmelden?',
            options: [
              { key: 'a', label: 'a', text: 'Für die Abgabe von Futterspenden am Empfang.' },
              { key: 'b', label: 'b', text: 'Für den Einführungskurs zum ehrenamtlichen Hundeausführen.' },
              { key: 'c', label: 'c', text: 'Für den Rundgang durch das Kleintierhaus.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          // --- TEXT 1 (Aufgaben 1–2) ---
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Hast du das neue Schreiben vom Bauamt gesehen, Miriam? Unsere Gemeinde verbietet in Neubaugebieten jetzt graue Schottergärten und bietet sogar Zuschüsse an, wenn man bestehende Steinflächen wieder in heimische Staudenbeete umwandelt.',
                marks: [
                  ['verbietet in Neubaugebieten jetzt graue Schottergärten', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ja, ich habe den Brief gestern Abend gelesen. Als wir vor vier Jahren eingezogen sind, fand ich unseren Kiesvorgarten aus Zeitgründen ehrlich gesagt ganz praktisch. Aber inzwischen bin ich fest entschlossen, den ganzen Schotter im Frühjahr abzutragen: Zwischen den Steinen wuchert längst hartnäckiges Unkraut, im Juli strahlt die Fläche abends unerträgliche Hitze ab, und für Wildbienen gibt es dort rein gar nichts zu holen.',
                marks: [
                  ['fand ich unseren Kiesvorgarten aus Zeitgründen ehrlich gesagt ganz praktisch', 'trap'],
                  ['inzwischen bin ich fest entschlossen, den ganzen Schotter im Frühjahr abzutragen', 'answer'],
                  ['für Wildbienen gibt es dort rein gar nichts zu holen', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Das sehe ich genauso – ich will unseren Streifen an der Straße ebenfalls begrünen. Die kostenlose Beratung durch das Umweltamt fand ich übrigens sehr hilfreich, und auch die Liste der vorgeschriebenen heimischen Pflanzen passt mir gut. Was mich an dem Förderprogramm allerdings wirklich ärgert, ist das Kleingedruckte: Man bekommt den Zuschuss ausschließlich, wenn ein gewerblicher Gartenbaubetrieb die Rechnung schreibt. Wer selbst anpackt und nur Erde sowie Saatgut kauft, geht komplett leer aus.',
                marks: [
                  ['Die kostenlose Beratung durch das Umweltamt fand ich übrigens sehr hilfreich', 'trap'],
                  ['die Liste der vorgeschriebenen heimischen Pflanzen passt mir gut', 'trap'],
                  ['Man bekommt den Zuschuss ausschließlich, wenn ein gewerblicher Gartenbaubetrieb die Rechnung schreibt. Wer selbst anpackt und nur Erde sowie Saatgut kauft, geht komplett leer aus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam möchte ihren Kiesvorgarten aus Zeitgründen weiterhin behalten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Falle',
                  en: 'Past-vs.-now pivot trap',
                  ne: 'पहिले र अहिलेको फरक जाल',
                },
                evidence: 'Aber inzwischen bin ich fest entschlossen, den ganzen Schotter im Frühjahr abzutragen',
                explain: {
                  en: 'Miriam only found the gravel yard practical four years ago. Today (“inzwischen”) she is determined to remove all the gravel this spring.',
                  ne: 'Miriam लाई चार वर्षअघि मात्र ढुंगा ओछ्याएको आँगन सजिलो लागेको थियो। अहिले (“inzwischen”) उनी वसन्तमा पूरै ढुंगा हटाउने पक्का निर्णयमा पुगेकी छन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Worüber ärgert sich Timo am städtischen Förderprogramm am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass die Beratung durch das Umweltamt zu wenig konkret ist.' },
                  { key: 'b', label: 'b', text: 'Dass die vorgegebene Pflanzenauswahl zu stark eingeschränkt ist.' },
                  { key: 'c', label: 'c', text: 'Dass Eigenleistung beim Umbau nicht finanziell gefördert wird.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out details trap',
                  ne: 'अस्वीकार गरिएका बुँदाको जाल',
                },
                evidence: 'Man bekommt den Zuschuss ausschließlich, wenn ein gewerblicher Gartenbaubetrieb die Rechnung schreibt. Wer selbst anpackt und nur Erde sowie Saatgut kauft, geht komplett leer aus.',
                explain: {
                  en: 'Timo praises both the free advice and the native plant list. His real frustration is that grants only cover commercial landscapers, not DIY work.',
                  ne: 'Timo ले नि:शुल्क सल्लाह र बिरुवाको सूची दुवैको तारिफ गर्छन्। आफैँ काम गरेर माटो र बीउ किन्दा अनुदान नपाइने नियमप्रति उनको मुख्य रिस हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Guten Tag, ich habe neulich im Fernsehen gehört, dass ab diesem Jahr überall im Laden das neue staatliche Tierwohllabel mit fünf Haltungsstufen auf allen Fleisch- und Milchprodukten stehen muss. Stimmt das wirklich für das ganze Kühlregal?',
                marks: [
                  ['auf allen Fleisch- und Milchprodukten stehen muss', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kaya',
                gender: 'female',
                de: 'Ganz so weit ist die Regelung noch nicht, das fragen viele Kundinnen und Kunden. Verbindlich vorgeschrieben ist die staatliche Kennzeichnung bislang tatsächlich für frisches Schweinefleisch, also von der Stallhaltung bis zur Bio-Stufe. Für verarbeitete Wurstwaren, Geflügel und Käse bleibt das neue Siegel dagegen vorerst noch freiwillig.',
                marks: [
                  ['Verbindlich vorgeschrieben ist die staatliche Kennzeichnung bislang tatsächlich für frisches Schweinefleisch', 'answer'],
                  ['Für verarbeitete Wurstwaren, Geflügel und Käse bleibt das neue Siegel dagegen vorerst noch freiwillig', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Aha, gut zu wissen! Am nächsten Samstag feiert mein Vater seinen siebzigsten Geburtstag, und mir ist wirklich wichtig, dass die Tiere viel Auslauf hatten. Soll ich einfach das abgepackte Rindergulasch dort drüben nehmen oder lieber tiefgekühltes Geflügel?',
                marks: [
                  ['das abgepackte Rindergulasch dort drüben nehmen', 'trap'],
                  ['tiefgekühltes Geflügel', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kaya',
                gender: 'female',
                de: 'Bei dem abgepackten Gulasch stammt das Fleisch aus der Standardstufe ohne Weidegang, und das Tiefkühlgeflügel wird über lange Strecken angeliefert. Ich empfehle Ihnen stattdessen die Weiderind-Pakete vom Hof Steinbach aus unserem Nachbarort: Die Tiere stehen fast das ganze Jahr auf der Wiese, wir bekommen jeden Freitag frische Ware, Sie müssen Ihre Menge nur bis Montagmittag hier an der Theke vorbestellen.',
                marks: [
                  ['stammt das Fleisch aus der Standardstufe ohne Weidegang', 'trap'],
                  ['wird über lange Strecken angeliefert', 'trap'],
                  ['Ich empfehle Ihnen stattdessen die Weiderind-Pakete vom Hof Steinbach aus unserem Nachbarort', 'answer'],
                  ['nur bis Montagmittag hier an der Theke vorbestellen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die neue staatliche Haltungskennzeichnung gilt bereits verbindlich für frisches Schweinefleisch.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Teilbereich-Genauigkeit',
                  en: 'Scope-detail precision',
                  ne: 'सही दायरा छुट्याउने प्रश्न',
                },
                evidence: 'Verbindlich vorgeschrieben ist die staatliche Kennzeichnung bislang tatsächlich für frisches Schweinefleisch',
                explain: {
                  en: 'Frau Kaya clarifies that the label is not mandatory for all dairy and meat yet, but IS already legally binding for fresh pork.',
                  ne: 'Frau Kaya ले सबै सामानमा अनिवार्य नभए पनि ताजा सुँगुरको मासुमा चाहिँ नयाँ सरकारी लेबल अनिवार्य भइसकेको स्पष्ट पार्छिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt die Verkäuferin Herrn Brandt für die Geburtstagsfeier?',
                options: [
                  { key: 'a', label: 'a', text: 'Das fertig abgepackte Rindergulasch aus dem Kühlregal.' },
                  { key: 'b', label: 'b', text: 'Vorbestelltes Weidefleisch von einem Hof aus dem Nachbarort.' },
                  { key: 'c', label: 'c', text: 'Tiefgekühltes Geflügel mit freiwilligem Gütesiegel.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Ich empfehle Ihnen stattdessen die Weiderind-Pakete vom Hof Steinbach aus unserem Nachbarort ... Sie müssen Ihre Menge nur bis Montagmittag hier an der Theke vorbestellen.',
                explain: {
                  en: 'She advises against standard packaged beef (no pasture) and frozen poultry (long transport), recommending pre-ordered pasture beef from a neighboring farm.',
                  ne: 'उनले प्याक गरिएको साधारण मासु र टाढाबाट आउने फ्रोजन कुखुरा नलिन भन्दै नजिकैको फार्मको चरनमा हुर्केको मासु प्रि-अर्डर गर्न सुझाउँछिन्।',
                },
              },
            ],
          },

          // --- TEXT 3 (Aufgaben 5–6) ---
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'In vielen Innenstädten sorgen Stadttauben regelmäßig für hitzige Diskussionen. Eine mittelgroße Stadt im Süden setzt seit drei Jahren auf ein tierfreundliches Konzept mit betreuten Taubenschlägen. Unser Reporter Stefan Wegner hat nachgefragt, wie die Bilanz ausfällt.',
                marks: [
                  ['betreuten Taubenschlägen', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Jahrelang hatte die Stadtverwaltung ausschließlich auf ein strenges Fütterungsverbot mit hohen Bußgeldern gesetzt. Doch entgegen der Erwartung schrumpfte der Taubenbestand dadurch kaum; die hungrigen Tiere suchten sich einfach Essensreste vor Bäckereien und wurden immer kränker. Inzwischen betreibt die Kommune gemeinsam mit dem Tierschutzverein acht betreute Schläge auf öffentlichen Dächern, in denen frische Eier regelmäßig gegen Gipsattrappen ausgetauscht werden – und tatsächlich ist die Population um fast dreißig Prozent gesunken.',
                marks: [
                  ['entgegen der Erwartung schrumpfte der Taubenbestand dadurch kaum', 'answer'],
                  ['acht betreute Schläge auf öffentlichen Dächern, in denen frische Eier regelmäßig gegen Gipsattrappen ausgetauscht werden', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Finanziert wird das Projekt stabil über den städtischen Haushalt, und größere Proteste von Ladenbesitzern sind ebenfalls ausgeblieben. Am meisten überrascht hat die Projektleiterin aber eine ganz andere Entwicklung: Ausgerechnet mehrere frühere Gegner aus der Nachbarschaft, die anfangs vehement gegen die Dachschläge waren, melden sich inzwischen freiwillig zum Reinigen und Füttern, seit die Gehwege vor ihren Häusern spürbar sauberer geblieben sind.',
                marks: [
                  ['Finanziert wird das Projekt stabil über den städtischen Haushalt', 'trap'],
                  ['größere Proteste von Ladenbesitzern sind ebenfalls ausgeblieben', 'trap'],
                  ['Am meisten überrascht hat die Projektleiterin', 'clue'],
                  ['mehrere frühere Gegner aus der Nachbarschaft, die anfangs vehement gegen die Dachschläge waren, melden sich inzwischen freiwillig zum Reinigen und Füttern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Durch das frühere Fütterungsverbot konnte die Stadt die Zahl der Tauben deutlich verringern.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Maßnahmen-Verwechslung',
                  en: 'Old-vs.-new policy swap trap',
                  ne: 'पुरानो र नयाँ उपाय साटिने जाल',
                },
                evidence: 'Jahrelang hatte die Stadtverwaltung ausschließlich auf ein strenges Fütterungsverbot mit hohen Bußgeldern gesetzt. Doch entgegen der Erwartung schrumpfte der Taubenbestand dadurch kaum',
                explain: {
                  en: 'The nearly 30% drop only happened later thanks to the supervised pigeon lofts. The earlier feeding ban barely reduced numbers at all.',
                  ne: 'पहिलेको दाना नहाल्ने प्रतिबन्धले परेवाको संख्या खासै घटेन। पछि छतमा राखिएका व्यवस्थित खोरहरूले मात्र संख्या घटाए।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Leiterin des Projekts am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass frühere Kritiker heute ehrenamtlich bei der Pflege der Schläge mithelfen.' },
                  { key: 'b', label: 'b', text: 'Dass viele Ladenbesitzer das Konzept bis heute scharf ablehnen.' },
                  { key: 'c', label: 'c', text: 'Dass die laufende Finanzierung durch die Stadt unsicher geworden ist.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'mehrere frühere Gegner aus der Nachbarschaft, die anfangs vehement gegen die Dachschläge waren, melden sich inzwischen freiwillig zum Reinigen und Füttern',
                explain: {
                  en: 'Funding is stable and shopkeeper protests did not occur (ruling out b and c). What astonished her is former opponents now volunteering to clean and feed the lofts.',
                  ne: 'बजेट स्थिर छ र पसलेहरूको विरोध पनि भएन। पहिले कडा विरोध गर्ने छिमेकीहरू नै अहिले स्वेच्छाले सफाइमा सघाउन थालेको देखेर उनी छक्क परिन्।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Sag mal, Lakshmi, ich habe gestern gesehen, dass du regelmäßig mit einem braunen Mischlingshund durch den Park spazierst. Hast du dir endlich deinen Wunsch erfüllt und einen eigenen Hund adoptiert?',
                marks: [
                  ['einen eigenen Hund adoptiert', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Ach, wenn es nur so einfach wäre, Daniel! Der kleine Kerl gehört dem Tierheim, ich bin dort seit dem Frühjahr als ehrenamtliche Gassigeherin registriert. Für einen eigenen Hund passt mein Alltag momentan schlicht nicht: Ich wohne im vierten Stock ohne Aufzug und muss dreimal pro Woche den ganzen Tag ins Büro. Da möchte ich keinem Tier zumuten, so viele Stunden allein zu warten.',
                marks: [
                  ['als ehrenamtliche Gassigeherin registriert', 'clue'],
                  ['Für einen eigenen Hund passt mein Alltag momentan schlicht nicht: Ich wohne im vierten Stock ohne Aufzug und muss dreimal pro Woche den ganzen Tag ins Büro', 'answer'],
                ],
              },
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Das finde ich total vernünftig. Ich habe bei meinen beiden Wohnungskatzen vor einem Monat ja auch erst richtig gemerkt, wie viel Platz und Abwechslung Tiere brauchen. Mein Vermieter hatte gegen die beiden zum Glück nie etwas einzuwenden, und die Futterkosten waren auch kein Problem. Aber weil unsere jüngere Katze vor Langeweile angefangen hat, Tapeten von der Wand zu kratzen, habe ich das ganze Wohnzimmer mit hohen Kletterbrettern ausgebaut und den Balkon endlich mit einem sicheren Schutznetz versehen.',
                marks: [
                  ['Mein Vermieter hatte gegen die beiden zum Glück nie etwas einzuwenden', 'trap'],
                  ['die Futterkosten waren auch kein Problem', 'trap'],
                  ['habe ich das ganze Wohnzimmer mit hohen Kletterbrettern ausgebaut und den Balkon endlich mit einem sicheren Schutznetz versehen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi verzichtet derzeit auf einen eigenen Hund, weil ihre Wohnsituation und ihre Bürotage nicht dazu passen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Schein-Widerspruch (Ehrenamt vs. Besitz)',
                  en: 'Role-distinction check',
                  ne: 'स्वयंसेवा र आफ्नै पाल्तु जनावर छुट्याउने',
                },
                evidence: 'Für einen eigenen Hund passt mein Alltag momentan schlicht nicht: Ich wohne im vierten Stock ohne Aufzug und muss dreimal pro Woche den ganzen Tag ins Büro.',
                explain: {
                  en: 'She walks shelter dogs as a volunteer, but deliberately holds off adopting her own dog because of her 4th-floor walk-up and three full office days.',
                  ne: 'उनी सेल्टरका कुकुर मात्र घुमाउँछिन्; लिफ्ट नभएको चौथो तला र हप्तामा तीन दिन पूरा अफिस हुने भएकाले अहिले आफ्नै कुकुर नपाल्ने निर्णयमा छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat Daniel seine Wohnung vor Kurzem umgestaltet?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sein Vermieter strengere Auflagen für die Tierhaltung verlangt hat.' },
                  { key: 'b', label: 'b', text: 'Weil er Platz für einen günstigen großen Futtervorrat schaffen wollte.' },
                  { key: 'c', label: 'c', text: 'Weil seine Katzen mehr Beschäftigung und sicheren Zugang zum Balkon brauchten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'weil unsere jüngere Katze vor Langeweile angefangen hat, Tapeten von der Wand zu kratzen, habe ich das ganze Wohnzimmer mit hohen Kletterbrettern ausgebaut und den Balkon endlich mit einem sicheren Schutznetz versehen.',
                explain: {
                  en: 'Daniel explicitly clears his landlord and food costs. Boredom made the younger cat scratch the wallpaper, so he added climbing shelves and a safe balcony net.',
                  ne: 'घरबेटीको गुनासो वा खाना खर्चको समस्या थिएन। कान्छी बिरालो अल्छी लागेर भित्ता कोतर्न थालेपछि उनले चढ्ने फल्याक र बाल्कोनीमा सुरक्षित जाली हाले।',
                },
              },
            ],
          },

          // --- TEXT 5 (Aufgaben 9–10) ---
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss ein Naturtipp für diesen Samstagabend: Der Naturschutzbund lädt ab zwanzig Uhr dreißig zur kostenlosen Fledermaus-Nacht im Stadtpark ein. Die Biologin Beate Neumann verrät, was die Gäste erwartet.',
                marks: [
                  ['Fledermaus-Nacht im Stadtpark', 'clue'],
                ],
              },
              {
                speaker: 'Frau Neumann',
                gender: 'female',
                de: 'Viele Familien packen vor so einer Abendführung automatisch besonders starke Taschenlampen ein. Davon raten wir jedoch ausdrücklich ab, denn grelles Licht blendet die nachtaktiven Tiere und vertreibt sie sofort. Stattdessen bekommt jede Gruppe von uns kostenlos einen handlichen Ultraschall-Detektor geliehen, mit dem die sonst unhörbaren Rufe der Tiere plötzlich hörbar werden.',
                marks: [
                  ['packen vor so einer Abendführung automatisch besonders starke Taschenlampen ein', 'trap'],
                  ['Davon raten wir jedoch ausdrücklich ab, denn grelles Licht blendet die nachtaktiven Tiere', 'answer'],
                  ['bekommt jede Gruppe von uns kostenlos einen handlichen Ultraschall-Detektor geliehen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Neumann',
                gender: 'female',
                de: 'Während wir im letzten Sommer noch gemeinsam Holzkästen für Singvögel gebaut haben, geht es an diesem Abend ganz ohne Bastelarbeit um die lautlosen Jäger der Dämmerung. Neben dem Erkennen der verschiedenen Fledermausarten über ihre Rufe geben wir ganz praktische Tipps, wie man Gärten und Balkone abends dunkel hält und mit duftenden Nachtblühern für reichlich Insektennahrung sorgt.',
                marks: [
                  ['im letzten Sommer noch gemeinsam Holzkästen für Singvögel gebaut haben', 'trap'],
                  ['ganz ohne Bastelarbeit', 'trap'],
                  ['Neben dem Erkennen der verschiedenen Fledermausarten über ihre Rufe geben wir ganz praktische Tipps, wie man Gärten und Balkone abends dunkel hält und mit duftenden Nachtblühern für reichlich Insektennahrung sorgt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Besucherinnen und Besucher der Fledermaus-Nacht sollten möglichst helle Taschenlampen mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Abgeratene-Gewohnheit-Falle',
                  en: 'Discouraged-habit trap',
                  ne: 'नल्याउन भनिएको बानीको जाल',
                },
                evidence: 'Davon raten wir jedoch ausdrücklich ab, denn grelles Licht blendet die nachtaktiven Tiere und vertreibt sie sofort.',
                explain: {
                  en: 'Bright flashlights are only mentioned as a common mistake that she explicitly advises against because bright light scares the bats away.',
                  ne: 'उज्यालो टर्चलाइट नल्याउन उनले स्पष्ट सल्लाह दिएकी छन् किनकि चर्को उज्यालोले चमेरालाई तर्साएर भगाउँछ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was steht bei der Veranstaltung am Samstagabend im Vordergrund?',
                options: [
                  { key: 'a', label: 'a', text: 'Das gemeinsame Zimmern von Nistkästen für heimische Singvögel.' },
                  { key: 'b', label: 'b', text: 'Das Unterscheiden von Fledermausrufen und Hinweise für naturnahe Gärten.' },
                  { key: 'c', label: 'c', text: 'Der Verkauf professioneller Nachtsicht- und Ultraschallgeräte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & free-loan trap',
                  ne: 'पोहोरको विषय र नि:शुल्क उपकरण जाल',
                },
                evidence: 'Neben dem Erkennen der verschiedenen Fledermausarten über ihre Rufe geben wir ganz praktische Tipps, wie man Gärten und Balkone abends dunkel hält und mit duftenden Nachtblühern für reichlich Insektennahrung sorgt.',
                explain: {
                  en: 'Building bird boxes was last summer (“im letzten Sommer”), and detectors are lent free rather than sold. The evening centers on recognizing bat calls and wildlife-friendly garden tips.',
                  ne: 'चराको गुँड बनाउने काम पोहोरको थियो र उपकरण नि:शुल्क सापटी दिइन्छ। यसपालिको मुख्य विषय चमेराको आवाज चिन्ने र प्रकृतिमैत्री बगैँचाका टिप्स हुन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Radiointerview (2× ZWEIMAL · 1 Clip · Aufgaben 11–16)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören im Radio ein Interview mit der Wildtierbiologin Dr. Katrin Lehner über die Rückkehr des Wolfs nach Deutschland. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann werden in Dr. Lehners Untersuchungsregion wieder regelmäßig Wolfsrudel nachgewiesen?',
          options: [
            { key: 'a', label: 'a', text: 'Seit etwa drei Jahren.' },
            { key: 'b', label: 'b', text: 'Seit rund zwölf Jahren.' },
            { key: 'c', label: 'c', text: 'Seit mehr als vierzig Jahren.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Willkommen bei „Natur und Gesellschaft“. Mein Gast im Studio ist heute die Wildtierbiologin Dr. Katrin Lehner. Frau Dr. Lehner, in Ihrer Untersuchungsregion leben seit rund zwölf Jahren wieder regelmäßig Wolfsrudel. Viele Menschen vermuten noch immer, dass Naturschützer die Tiere heimlich ausgesetzt haben oder nur die milderen Winter schuld sind. Wie erklären Sie diese schnelle Rückkehr tatsächlich?',
                marks: [
                  ['seit rund zwölf Jahren', 'clue'],
                  ['heimlich ausgesetzt haben oder nur die milderen Winter schuld sind', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Lehner',
                gender: 'female',
                de: 'Die Geschichte von heimlich freigelassenen Wölfen hält sich hartnäckig, ist aber durch Genanalysen längst widerlegt – und auch das Klima spielte kaum eine Rolle, denn Wölfe sind extrem anpassungsfähig. Entscheidend waren zwei ganz nüchterne Faktoren: der strenge gesetzliche Schutz seit den Neunzigerjahren und große, weitgehend ungestörte Flächen wie ehemalige Truppenübungsplätze, über die junge Tiere aus Polen ganz natürlich nach Westen einwandern konnten.',
                marks: [
                  ['durch Genanalysen längst widerlegt', 'trap'],
                  ['das Klima spielte kaum eine Rolle', 'trap'],
                  ['der strenge gesetzliche Schutz seit den Neunzigerjahren und große, weitgehend ungestörte Flächen wie ehemalige Truppenübungsplätze', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sobald ein Wolf in der Nähe eines Dorfes gesehen wird, machen sich manche Familien Sorgen um ihre Kinder auf dem Schulweg oder beim Joggen im Wald. Wie schätzen Sie die Gefahr für Menschen ein?',
                marks: [
                  ['die Gefahr für Menschen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Lehner',
                gender: 'female',
                de: 'Gesunde, wild lebende Wölfe betrachten Menschen nicht als Beute und ziehen sich meist zurück, lange bevor ein Spaziergänger sie überhaupt bemerkt. Ein echtes Risiko entsteht fast ausschließlich dann, wenn Menschen aus falscher Tierliebe oder für ein spektakuläres Handyfoto junge Wölfe anfüttern. Verliert ein Tier erst einmal seine natürliche Scheu, weil es Menschen mit leichtem Futter verbindet, wird die Lage tatsächlich problematisch.',
                marks: [
                  ['ziehen sich meist zurück', 'clue'],
                  ['entsteht fast ausschließlich dann, wenn Menschen aus falscher Tierliebe oder für ein spektakuläres Handyfoto junge Wölfe anfüttern', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Deutlich angespannter ist die Stimmung bei Schäferinnen und Weidehaltern. Manche behaupten, ihnen fehle vor allem Geld für die Zäune oder die Touristen blieben wegen der Wölfe weg. Welcher Punkt belastet die Betriebe aus Ihrer Sicht am schwersten?',
                marks: [
                  ['fehle vor allem Geld für die Zäune oder die Touristen blieben wegen der Wölfe weg', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Lehner',
                gender: 'female',
                de: 'Im Tourismus verzeichnen die betroffenen Regionen sogar leicht steigende Gästezahlen, und die reinen Anschaffungskosten für Elektrozäune werden inzwischen meist zu achtzig bis hundert Prozent erstattet. Was viele kleine Familienbetriebe hingegen wirklich an den Rand der Aufgabe treibt, ist der enorme tägliche Mehraufwand: Schwere Netze müssen ständig umgesteckt, auf Stromspannung geprüft und von hohem Gras freigeschnitten werden – diese unbezahlten Arbeitsstunden überfordern viele Höfe.',
                marks: [
                  ['verzeichnen die betroffenen Regionen sogar leicht steigende Gästezahlen', 'trap'],
                  ['die reinen Anschaffungskosten für Elektrozäune werden inzwischen meist zu achtzig bis hundert Prozent erstattet', 'trap'],
                  ['Was viele kleine Familienbetriebe hingegen wirklich an den Rand der Aufgabe treibt, ist der enorme tägliche Mehraufwand', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Als wirksamer Schutz neben Zäunen gelten spezielle Herdenschutzhunde. Warum setzen dennoch nicht alle Schäfereien sofort solche Hunde ein?',
                marks: [
                  ['spezielle Herdenschutzhunde', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Lehner',
                gender: 'female',
                de: 'Gut ausgebildete Herdenschutzhunde schrecken Wölfe äußerst zuverlässig ab, sind aber keine gewöhnlichen Hofhunde, die man einfach dazustellen kann. Sie benötigen eine lange, fachkundige Prägung von Welpenbeinen an, hohe Futter- und Tierarztbudgets und in beliebten Ausflugsgebieten klare Hinweisschilder, damit Radfahrer und Spaziergänger mit eigenen Hunden den nötigen Sicherheitsabstand zur Herde einhalten.',
                marks: [
                  ['Sie benötigen eine lange, fachkundige Prägung von Welpenbeinen an, hohe Futter- und Tierarztbudgets und in beliebten Ausflugsgebieten klare Hinweisschilder', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Reden wir kurz über die ökologische Seite. Manche Jagdverbände befürchten, der Wolf rotte das heimische Rehwild aus, während andere ihn als Wunderwaffe für kranke Wälder feiern. Was zeigen Ihre Daten?',
                marks: [
                  ['rotte das heimische Rehwild aus', 'trap'],
                  ['Wunderwaffe für kranke Wälder', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Lehner',
                gender: 'female',
                de: 'Beide Extreme treffen nicht zu. Unsere Zählungen belegen, dass Reh- und Hirschbestände stabil bleiben und der Wolf allein keinen Klimawald zaubert. Seine Wirkung ist subtiler, aber wertvoll: Weil Rehe und Hirsche in Wolfsrevieren wachsamer bleiben und häufiger ihren Standort wechseln, fressen sie deutlich seltener an derselben Stelle alle jungen Bäumchen ab. So können sich artenreiche Mischwälder spürbar leichter natürlich verjüngen.',
                marks: [
                  ['Beide Extreme treffen nicht zu', 'clue'],
                  ['Weil Rehe und Hirsche in Wolfsrevieren wachsamer bleiben und häufiger ihren Standort wechseln, fressen sie deutlich seltener an derselben Stelle alle jungen Bäumchen ab. So können sich artenreiche Mischwälder spürbar leichter natürlich verjüngen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss: Wie gelingt aus Ihrer Sicht ein friedliches Miteinander, statt immer neuer erbitterter Streitereien?',
                marks: [
                  ['friedliches Miteinander', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Lehner',
                gender: 'female',
                de: 'Weder pauschale Abschussquoten noch das Wegschauen bei den Sorgen der Dörfer bringen uns weiter. Wir brauchen ein pragmatisches Regionalmanagement: unbürokratische Soforthilfen nach Rissen, laufende Prämien für die zeitintensive Zaunpflege und die ehrliche Bereitschaft, einzelne Tiere gezielt zu entnehmen, wenn sie wiederholt korrekt errichtete Schutzzäune überwinden.',
                marks: [
                  ['Weder pauschale Abschussquoten noch das Wegschauen bei den Sorgen der Dörfer bringen uns weiter', 'trap'],
                  ['unbürokratische Soforthilfen nach Rissen, laufende Prämien für die zeitintensive Zaunpflege und die ehrliche Bereitschaft, einzelne Tiere gezielt zu entnehmen, wenn sie wiederholt korrekt errichtete Schutzzäune überwinden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worauf führt Dr. Lehner die Rückkehr der Wölfe nach Deutschland hauptsächlich zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf geheime Auswilderungsprogramme von Naturschutzverbänden.' },
                  { key: 'b', label: 'b', text: 'Auf strengen Artenschutz und ruhige Flächen für die natürliche Einwanderung.' },
                  { key: 'c', label: 'c', text: 'Auf deutlich mildere Winter in Mitteleuropa.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Mythen-Falle',
                  en: 'Debunked-myths trap',
                  ne: 'खण्डन गरिएका भ्रमको जाल',
                },
                evidence: 'der strenge gesetzliche Schutz seit den Neunzigerjahren und große, weitgehend ungestörte Flächen wie ehemalige Truppenübungsplätze, über die junge Tiere aus Polen ganz natürlich nach Westen einwandern konnten.',
                explain: {
                  en: 'She says DNA analysis disproved secret releases and climate played little role; strict legal protection and quiet former military grounds let wolves migrate naturally from Poland.',
                  ne: 'गोप्य रूपमा छोडिएको र मौसमको कुरा उनले काटेकी छन्। कडा कानुनी सुरक्षा र शान्त खुला क्षेत्रले गर्दा ब्वाँसाहरू पोल्यान्डबाट प्राकृतिक रूपमै फर्किएका हुन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wann entsteht laut der Biologin tatsächlich eine Gefahr für Menschen?',
                options: [
                  { key: 'a', label: 'a', text: 'Wenn Menschen junge Wölfe füttern und sie dadurch ihre Scheu verlieren.' },
                  { key: 'b', label: 'b', text: 'Wenn Familien frühmorgens im Wald spazieren gehen.' },
                  { key: 'c', label: 'c', text: 'Sobald ein gesundes Rudel in der Nähe eines Dorfes lebt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausnahme-Bedingung-Check',
                  en: 'Conditional-risk precision',
                  ne: 'विशेष सर्त चिन्ने प्रश्न',
                },
                evidence: 'Ein echtes Risiko entsteht fast ausschließlich dann, wenn Menschen aus falscher Tierliebe oder für ein spektakuläres Handyfoto junge Wölfe anfüttern. Verliert ein Tier erst einmal seine natürliche Scheu',
                explain: {
                  en: 'Healthy wild wolves normally retreat unnoticed. Real risk occurs almost solely when humans feed young wolves and make them lose their natural shyness.',
                  ne: 'स्वस्थ जंगली ब्वाँसो मान्छे देख्नासाथ भाग्छ। फोटो खिच्न वा मायाले मान्छेले खाना खुवाएर प्राकृतिक डर हराए मात्र वास्तविक जोखिम बन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Problem bedroht kleine Weidebetriebe laut Dr. Lehner am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein spürbarer Rückgang der Touristenzahlen in Wolfsgebieten.' },
                  { key: 'b', label: 'b', text: 'Dass der Staat keinerlei Zuschüsse für den Kauf von Zäunen zahlt.' },
                  { key: 'c', label: 'c', text: 'Die vielen unbezahlten Arbeitsstunden für Pflege und Umsetzen der Zäune.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Material-vs.-Arbeit-Falle',
                  en: 'Material-cost vs. daily-labor trap',
                  ne: 'सामानको खर्च र दैनिक श्रम बीचको जाल',
                },
                evidence: 'Was viele kleine Familienbetriebe hingegen wirklich an den Rand der Aufgabe treibt, ist der enorme tägliche Mehraufwand: Schwere Netze müssen ständig umgesteckt, auf Stromspannung geprüft und von hohem Gras freigeschnitten werden – diese unbezahlten Arbeitsstunden überfordern viele Höfe.',
                explain: {
                  en: 'Tourism actually rose slightly and fence material is 80–100% reimbursed. The crushing burden is unpaid daily labor moving, checking, and mowing around heavy fences.',
                  ne: 'पर्यटन झन् बढ्यो र तारबार किन्ने पैसा ८०–१००% फिर्ता पाइन्छ। साना किसानलाई थिच्ने वास्तविक समस्या चाहिँ तार सार्ने, जाँच्ने र घाँस काट्ने दैनिक अतिरिक्त श्रम हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welche Voraussetzung nennt Dr. Lehner für den erfolgreichen Einsatz von Herdenschutzhunden?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Hunde müssen in abgelegenen Bergregionen ohne Wanderwege leben.' },
                  { key: 'b', label: 'b', text: 'Sie sollten gemeinsam mit gewöhnlichen Hofhunden frei durch Dörfer laufen.' },
                  { key: 'c', label: 'c', text: 'Sie brauchen frühe fachkundige Ausbildung, Geld für Versorgung und klare Hinweise für Besucher.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Detail-Bündel-Check',
                  en: 'Multi-requirement check',
                  ne: 'सबै आवश्यक सर्त मिलाउने प्रश्न',
                },
                evidence: 'Sie benötigen eine lange, fachkundige Prägung von Welpenbeinen an, hohe Futter- und Tierarztbudgets und in beliebten Ausflugsgebieten klare Hinweisschilder',
                explain: {
                  en: 'She stresses early expert socialization from puppyhood, solid funding for food and vets, and clear warning signs so hikers keep their distance.',
                  ne: 'कुकुरलाई बच्चाबेलादेखि विशेषज्ञ तालिम, खाना तथा डाक्टरको खर्च, र पर्यटकलाई दूरी राख्न स्पष्ट सूचना पाटी चाहिन्छ भनी उनले बताइन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Einfluss haben Wölfe laut den vorgestellten Daten auf den Wald?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil Rehe und Hirsche häufiger weiterziehen, können junge Bäume leichter nachwachsen.' },
                  { key: 'b', label: 'b', text: 'Sie verringern die Zahl der Rehe so stark, dass die Jagd völlig überflüssig wird.' },
                  { key: 'c', label: 'c', text: 'Sie schützen Wälder zuverlässig vor Trockenheit und Klimaschäden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी तर्कको जाल',
                },
                evidence: 'Weil Rehe und Hirsche in Wolfsrevieren wachsamer bleiben und häufiger ihren Standort wechseln, fressen sie deutlich seltener an derselben Stelle alle jungen Bäumchen ab. So können sich artenreiche Mischwälder spürbar leichter natürlich verjüngen.',
                explain: {
                  en: 'Deer populations stay stable and wolves are no magic cure for climate stress. Instead, keeping deer moving prevents overgrazing in one spot so mixed forests regenerate.',
                  ne: 'मृगको संख्या स्थिर रहन्छ र ब्वाँसोले जलवायु समस्या एक्लै सुल्झाउँदैन। तर मृगहरू एउटै ठाउँमा नबसी सर्ने हुनाले नयाँ बिरुवा जोगिएर मिश्रित जंगल हुर्कन सघाउँछ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welchen Kurs schlägt Dr. Lehner für den künftigen Umgang mit dem Wolf vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Jährliche pauschale Abschussquoten in allen ländlichen Bundesländern.' },
                  { key: 'b', label: 'b', text: 'Schnelle Entschädigung, Geld für Zaunpflege und gezieltes Eingreifen bei Problemwölfen.' },
                  { key: 'c', label: 'c', text: 'Einen unveränderten Schutz ohne Ausnahmen auch bei wiederholten Zaunübergriffen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Balance',
                  en: 'Neither-nor middle-ground check',
                  ne: 'सन्तुलित व्यावहारिक समाधान चिन्ने',
                },
                evidence: 'unbürokratische Soforthilfen nach Rissen, laufende Prämien für die zeitintensive Zaunpflege und die ehrliche Bereitschaft, einzelne Tiere gezielt zu entnehmen, wenn sie wiederholt korrekt errichtete Schutzzäune überwinden.',
                explain: {
                  en: 'She rejects both blanket culling quotas and ignoring rural concerns, advocating fast compensation, paid fence upkeep, and targeted removal only of repeat fence-jumpers.',
                  ne: 'उनले अन्धाधुन्ध मार्ने कोटा र गाउँको चिन्ता बेवास्ता गर्ने दुवै बाटो अस्वीकार गर्दै छिटो क्षतिपूर्ति, तार हेरचाह भत्ता र बारम्बार तार नाघ्ने ब्वाँसोमा मात्र कारबाही गर्ने उपाय सुझाउँछिन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Gesprächsrunde (1× EINMAL · 3 Sprecher · Aufgaben 17–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Gesprächsrunde',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Tierwohllabel und faire Preise in der Landwirtschaft“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Lindner (a), der Landwirt Martin Brenner (b) oder die Agrarökonomin Dr. Anja Solberg (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussionsrunde zum Thema Tierwohl und Lebensmittelpreise?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
            { key: 'b', label: 'b', text: 'Martin Brenner (Landwirt)' },
            { key: 'c', label: 'c', text: 'Dr. Anja Solberg (Agrarökonomin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Guten Abend zu unserer Diskussionsrunde „Vom Stall auf den Teller“. Bei mir im Studio sind der Landwirt Martin Brenner und die Agrarökonomin Dr. Anja Solberg. Herr Brenner, wenn Verbraucherinnen mehr Platz und Auslauf für Nutztiere fordern, klingt das erst einmal nach einer guten Nachricht für Höfe. Warum zögern trotzdem so viele Betriebe beim Stallumbau?',
                marks: [
                  ['Warum zögern trotzdem so viele Betriebe beim Stallumbau', 'clue'],
                ],
              },
              {
                speaker: 'Martin Brenner (Landwirt)',
                gender: 'male',
                de: 'Ganz einfach: Ein moderner Offenstall mit viel Stroh und Auslauf kostet schnell mehrere hunderttausend Euro und muss über zwanzig Jahre abgezahlt werden. Gleichzeitig bieten uns die großen Handelsketten oft nur Lieferverträge über wenige Monate an. Ohne verlässliche, langfristige Abnahmepreise können kleine und mittlere Höfe ein solches Risiko bei ihrer Bank schlicht nicht verantworten.',
                marks: [
                  ['bieten uns die großen Handelsketten oft nur Lieferverträge über wenige Monate an. Ohne verlässliche, langfristige Abnahmepreise können kleine und mittlere Höfe ein solches Risiko bei ihrer Bank schlicht nicht verantworten', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Das deckt sich mit einem Erlebnis, das ich selbst erst letzte Woche beim Einkaufen hatte. Ich stand vor der Kühltheke mit sieben verschiedenen grünen Logos und versuchte ernsthaft herauszufinden, hinter welchem Siegel tatsächlich Auslauf im Freien steckt. Selbst nach fünf Minuten Lesen auf den Verpackungen war ich eher verwirrt als informiert – vielen Kundinnen geht es da genauso.',
                marks: [
                  ['einem Erlebnis, das ich selbst erst letzte Woche beim Einkaufen hatte', 'clue'],
                  ['Selbst nach fünf Minuten Lesen auf den Verpackungen war ich eher verwirrt als informiert', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Anja Solberg',
                gender: 'female',
                de: 'Diese Siegel-Flut ist tatsächlich ein Problem, Frau Lindner. Allerdings zeigt die Verbraucherforschung noch eine unbequeme Wahrheit: In fast jeder Umfrage versichern über achtzig Prozent der Menschen, sie würden für artgerechte Tierhaltung gern mehr bezahlen. Stehen dieselben Personen am Samstag an der Supermarktkasse, greift jedoch ein erschreckend großer Teil am Ende trotzdem zum billigsten Aktionsangebot.',
                marks: [
                  ['Diese Siegel-Flut ist tatsächlich ein Problem', 'trap'],
                  ['In fast jeder Umfrage versichern über achtzig Prozent der Menschen, sie würden für artgerechte Tierhaltung gern mehr bezahlen. Stehen dieselben Personen am Samstag an der Supermarktkasse, greift jedoch ein erschreckend großer Teil am Ende trotzdem zum billigsten Aktionsangebot', 'answer'],
                ],
              },
              {
                speaker: 'Martin Brenner (Landwirt)',
                gender: 'male',
                de: 'Genau diese Kluft spüren wir jeden Monat auf dem Konto, Frau Dr. Solberg. Trotzdem glaube ich nicht, dass Menschen gleichgültig sind – vielen fehlt schlicht der direkte Bezug zur Landwirtschaft. Deshalb öffnen wir auf unserem Hof jeden zweiten Samstag die Stalltüren für Schulklassen und Nachbarn aus der Stadt. Sobald Kinder und Eltern selbst sehen, wie viel Arbeit hinter einem Liter Weidemilch steckt, verändert sich die Wertschätzung enorm.',
                marks: [
                  ['Genau diese Kluft spüren wir jeden Monat', 'trap'],
                  ['öffnen wir auf unserem Hof jeden zweiten Samstag die Stalltüren für Schulklassen und Nachbarn aus der Stadt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Frau Dr. Solberg, wenn freiwillige Appelle an der Kasse allein nicht ausreichen, welche politische Stellschraube wäre aus ökonomischer Sicht wirklich wirksam?',
                marks: [
                  ['welche politische Stellschraube', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Anja Solberg',
                gender: 'female',
                de: 'Ich halte eine kluge Kombination für den fairsten Weg: Der Staat sollte die Mehrwertsteuer auf Obst, Gemüse und Hülsenfrüchte vollständig streichen, damit Haushalte mit kleinerem Einkommen spürbar entlastet werden. Parallel dazu braucht es einen verlässlichen staatlichen Umbaufonds, der Höfen die höheren laufenden Kosten für mehr Tierwohl dauerhaft ausgleicht.',
                marks: [
                  ['Der Staat sollte die Mehrwertsteuer auf Obst, Gemüse und Hülsenfrüchte vollständig streichen', 'answer'],
                  ['einen verlässlichen staatlichen Umbaufonds, der Höfen die höheren laufenden Kosten für mehr Tierwohl dauerhaft ausgleicht', 'answer'],
                ],
              },
              {
                speaker: 'Martin Brenner (Landwirt)',
                gender: 'male',
                de: 'Einen stabilen Fonds für die laufenden Mehrkosten würde ich sofort unterschreiben, solange das Geld wirklich ohne endlose Antragsformulare direkt im Stall ankommt.',
                marks: [
                  ['würde ich sofort unterschreiben', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Ein riesiger blinder Fleck wird in dieser Debatte übrigens fast immer vergessen, wie mir eine Recherche für diese Sendung gezeigt hat: Fast vierzig Prozent aller Fleisch- und Milchprodukte werden gar nicht im Supermarkt verkauft, sondern in Kantinen, Krankenhäusern und Restaurants – und genau diese Außer-Haus-Gastronomie ist von der neuen Haltungskennzeichnung bislang fast vollständig ausgenommen.',
                marks: [
                  ['genau diese Außer-Haus-Gastronomie ist von der neuen Haltungskennzeichnung bislang fast vollständig ausgenommen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Anja Solberg',
                gender: 'female',
                de: 'Da legen Sie den Finger genau in die Wunde: Erst wenn auch Großküchen und Restaurants die Herkunft offen ausweisen müssen, entsteht ein ehrlicher Markt für mehr Tierwohl.',
                marks: [
                  ['Erst wenn auch Großküchen und Restaurants die Herkunft offen ausweisen müssen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer erklärt, dass kurzfristige Handelsverträge kleine Höfe an teuren Stallumbauten hindern?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Martin Brenner (Landwirt)' },
                  { key: 'c', label: 'c', text: 'Dr. Anja Solberg (Agrarökonomin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Zuordnung (Praxis vs. Ökonomie)',
                  en: 'Farmer vs. economist swap trap',
                  ne: 'किसान र अर्थशास्त्री छुट्याउने जाल',
                },
                evidence: 'bieten uns die großen Handelsketten oft nur Lieferverträge über wenige Monate an. Ohne verlässliche, langfristige Abnahmepreise können kleine und mittlere Höfe ein solches Risiko bei ihrer Bank schlicht nicht verantworten.',
                explain: {
                  en: 'Farmer Martin Brenner points out that a 20-year barn loan cannot be justified when retail chains only offer short contracts of a few months.',
                  ne: 'किसान Martin Brenner ले २० वर्षको ऋण लिनुपर्ने गोठ सुधारका लागि सुपरमार्केटले केही महिनाको मात्र करार दिने समस्या उठाउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer schildert eigene Verwirrung angesichts zu vieler verschiedener Tierwohl-Logos beim Einkauf?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Martin Brenner (Landwirt)' },
                  { key: 'c', label: 'c', text: 'Dr. Anja Solberg (Agrarökonomin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Host personal-story trap',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'einem Erlebnis, das ich selbst erst letzte Woche beim Einkaufen hatte. Ich stand vor der Kühltheke mit sieben verschiedenen grünen Logos ... Selbst nach fünf Minuten Lesen auf den Verpackungen war ich eher verwirrt als informiert',
                explain: {
                  en: 'The host (Frau Lindner) shares her own recent shopping trip where seven green logos left her confused after five minutes of reading labels.',
                  ne: 'कार्यक्रम प्रस्तोता Frau Lindner आफैँले गत हप्ता सातवटा फरक हरियो लोगो देखेर अलमलमा परेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer verweist auf den Widerspruch zwischen Umfrageantworten und dem tatsächlichen Kaufverhalten an der Kasse?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Martin Brenner (Landwirt)' },
                  { key: 'c', label: 'c', text: 'Dr. Anja Solberg (Agrarökonomin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Originator vs. agreer trap',
                  ne: 'मूल विचार र सहमति छुट्याउने जाल',
                },
                evidence: 'In fast jeder Umfrage versichern über achtzig Prozent der Menschen, sie würden für artgerechte Tierhaltung gern mehr bezahlen. Stehen dieselben Personen am Samstag an der Supermarktkasse, greift jedoch ein erschreckend großer Teil am Ende trotzdem zum billigsten Aktionsangebot.',
                explain: {
                  en: 'Although Martin Brenner agrees from experience, agricultural economist Dr. Anja Solberg introduces the survey-vs.-checkout gap.',
                  ne: 'Martin ले सहमति जनाए पनि सर्वेक्षणमा तिर्छु भन्ने तर काउन्टरमा सस्तो सामान उठाउने विरोधाभासको तथ्यांक Dr. Solberg ले प्रस्तुत गर्छिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer schlägt Steuerentlastungen für pflanzliche Lebensmittel kombiniert mit einem staatlichen Umbaufonds vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Martin Brenner (Landwirt)' },
                  { key: 'c', label: 'c', text: 'Dr. Anja Solberg (Agrarökonomin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmungs-Echo-Falle',
                  en: 'Agreement-echo trap',
                  ne: 'समर्थन दोहोर्‍याउने जाल',
                },
                evidence: 'Der Staat sollte die Mehrwertsteuer auf Obst, Gemüse und Hülsenfrüchte vollständig streichen ... Parallel dazu braucht es einen verlässlichen staatlichen Umbaufonds',
                explain: {
                  en: 'Dr. Solberg proposes removing VAT on fruit, vegetables, and legumes while funding barn welfare costs through a reliable state fund.',
                  ne: 'Dr. Solberg ले फलफूल र तरकारीमा कर हटाउने र गोठ सुधारका लागि स्थायी सरकारी कोष बनाउने प्रस्ताव राख्छिन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer lädt regelmäßig Schulklassen und Nachbarn ein, den eigenen Hof direkt kennenzulernen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Martin Brenner (Landwirt)' },
                  { key: 'c', label: 'c', text: 'Dr. Anja Solberg (Agrarökonomin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Beispiel-Zuordnung',
                  en: 'Farm-practice attribution',
                  ne: 'व्यावहारिक अभ्यास पहिचान',
                },
                evidence: 'Deshalb öffnen wir auf unserem Hof jeden zweiten Samstag die Stalltüren für Schulklassen und Nachbarn aus der Stadt.',
                explain: {
                  en: 'Martin Brenner opens his barn doors every second Saturday for school classes and urban neighbors so they see farm work firsthand.',
                  ne: 'किसान Martin Brenner ले हरेक दोस्रो शनिबार स्कुलका विद्यार्थी र सहरका छिमेकीका लागि आफ्नो फार्म खुला राख्छन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer macht darauf aufmerksam, dass Kantinen und Restaurants von der Kennzeichnungspflicht bisher weitgehend befreit sind?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Martin Brenner (Landwirt)' },
                  { key: 'c', label: 'c', text: 'Dr. Anja Solberg (Agrarökonomin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host attribution trap',
                  ne: 'अन्तिमतिरको प्रस्तोता पालो जाल',
                },
                evidence: 'Fast vierzig Prozent aller Fleisch- und Milchprodukte werden gar nicht im Supermarkt verkauft, sondern in Kantinen, Krankenhäusern und Restaurants – und genau diese Außer-Haus-Gastronomie ist von der neuen Haltungskennzeichnung bislang fast vollständig ausgenommen.',
                explain: {
                  en: 'Near the end, host Frau Lindner cites her own research showing that canteens, hospitals, and restaurants are still largely exempt from mandatory labeling.',
                  ne: 'अन्त्यतिर प्रस्तोता Frau Lindner ले आफ्नै खोजीबाट क्यान्टिन, अस्पताल र रेस्टुरेन्टहरू अझै लेबल नियमबाट बाहिर रहेको तथ्य उठाउँछिन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Vortrag (2× ZWEIMAL · 1 Clip · Aufgaben 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen Vortrag des Insektenökologen Dr. Henrik Falk über das Insektensterben in Stadt und Land sowie wirksame Schutzmaßnahmen. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Dr. Henrik Falk seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Fachmesse für kommerzielle Imkerei.' },
            { key: 'b', label: 'b', text: 'Bei einer Fachtagung für städtische Grünflächenplanung.' },
            { key: 'c', label: 'c', text: 'Bei einer Bürgerversammlung für Obstbauern.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu dieser Fachtagung für städtische Grünflächenplanung. Wenn heute vom Insektensterben die Rede ist, denken die meisten Menschen sofort an die Honigbiene. Lassen Sie mich gleich zu Beginn ein verbreitetes Missverständnis aufklären: Die von Imkerinnen betreuten Honigbienenvölker sind in Deutschland keineswegs vom Aussterben bedroht.',
                marks: [
                  ['Fachtagung für städtische Grünflächenplanung', 'clue'],
                  ['Honigbienenvölker sind in Deutschland keineswegs vom Aussterben bedroht', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Dramatisch eingebrochen ist hingegen die Vielfalt und Gesamtmasse der wild lebenden Arten: Über die Hälfte der mehr als fünfhundert heimischen Wildbienenarten, dazu zahlreiche Schmetterlinge, Schwebfliegen und Nachtfalter, stehen bereits auf der Roten Liste. Und gerade diese oft winzigen Wildarten bestäuben Obstbäume und Wildpflanzen selbst bei kühlem Wetter, wenn Honigbienen längst im Stock bleiben.',
                marks: [
                  ['Dramatisch eingebrochen ist hingegen die Vielfalt und Gesamtmasse der wild lebenden Arten', 'answer'],
                  ['Über die Hälfte der mehr als fünfhundert heimischen Wildbienenarten', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Unsere jüngsten Vergleichszählungen haben dabei ein auf den ersten Blick überraschendes Ergebnis geliefert: Während man früher annahm, auf dem Land gehe es der Natur automatisch besser, beherbergen Großstädte mit vielfältigen Parks, Friedhöfen und blühenden Balkonen heute häufig deutlich mehr Wildbienenarten als intensiv bewirtschaftete, eintönige Agrarflächen, auf denen kaum noch ein blühender Feldrand existiert.',
                marks: [
                  ['früher annahm, auf dem Land gehe es der Natur automatisch besser', 'trap'],
                  ['beherbergen Großstädte mit vielfältigen Parks, Friedhöfen und blühenden Balkonen heute häufig deutlich mehr Wildbienenarten als intensiv bewirtschaftete, eintönige Agrarflächen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Umso gravierender ist ein Trend, der diesen städtischen Rückzugsraum zerstört: sogenannte Schottergärten. Es geht dabei längst nicht bloß um persönlichen Geschmack. Unter den dichten Steinschichten liegen meist dicke Plastikfolien, die den Boden versiegeln, das Viertel im Sommer stark aufheizen und vor allem den drei Vierteln aller Wildbienenarten, die ihre Nester in offenen Sand- und Erdflächen anlegen, buchstäblich die Kinderstube entziehen.',
                marks: [
                  ['Es geht dabei längst nicht bloß um persönlichen Geschmack', 'trap'],
                  ['drei Vierteln aller Wildbienenarten, die ihre Nester in offenen Sand- und Erdflächen anlegen, buchstäblich die Kinderstube entziehen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Neben Lebensraumverlust und Spritzmitteln gerät ein weiterer Faktor erst langsam in den Blick der Öffentlichkeit: die künstliche Beleuchtung bei Nacht. Kaltweiße Straßenlampen und dauerhaft angestrahlte Fassaden ziehen Milliarden von Nachtfaltern an, die erschöpft im Lichtkegel kreisen, anstatt nachts Blüten zu bestäuben. Schon der Umstieg auf warmweiße, nach unten abgeschirmte Leuchten mit Zeitschaltuhr halbiert diese Verluste.',
                marks: [
                  ['die künstliche Beleuchtung bei Nacht', 'clue'],
                  ['ziehen Milliarden von Nachtfaltern an, die erschöpft im Lichtkegel kreisen, anstatt nachts Blüten zu bestäuben', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Viele Bürgerinnen möchten helfen und kaufen im Frühjahr bunte Samenpäckchen mit der Aufschrift „Bienenwiese“. Leider verbirgt sich dahinter oft ein klassischer Fehlkauf: Günstige Standardmischungen enthalten überwiegend gezüchtete, nicht heimische Zierblumen, die zwar einen Sommer lang hübsch aussehen, aber für spezialisierte heimische Wildbienen weder verwertbaren Pollen bieten noch dauerhaft wieder austreiben.',
                marks: [
                  ['überwiegend gezüchtete, nicht heimische Zierblumen', 'clue'],
                  ['zwar einen Sommer lang hübsch aussehen', 'trap'],
                  ['für spezialisierte heimische Wildbienen weder verwertbaren Pollen bieten noch dauerhaft wieder austreiben', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Ähnlich ernüchternd fällt unser Blick auf viele billige Insektenhotels aus dem Baumarkt aus. Bohrlöcher quer zur Holzfaser splittern rasch und verletzen die empfindlichen Flügel der Tiere, und lose Kiefernzapfen ziehen kaum Nützlinge an. Deutlich wertvoller sind ganz unspektakuläre Ecken: ein kleiner Haufen Totholz, stehen gelassene trockene Pflanzenstängel über den Winter und ein Quadratmeter unbewachsener Sandboden.',
                marks: [
                  ['Bohrlöcher quer zur Holzfaser splittern rasch und verletzen die empfindlichen Flügel der Tiere', 'clue'],
                  ['Deutlich wertvoller sind ganz unspektakuläre Ecken: ein kleiner Haufen Totholz, stehen gelassene trockene Pflanzenstängel über den Winter und ein Quadratmeter unbewachsener Sandboden', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Was können Kommunen und Wohnungsbaugesellschaften sofort ohne Mehrkosten umsetzen? Die wirksamste Maßnahme betrifft schlicht den Rasenmäher. Statt jede Grünfläche alle zehn Tage kurz zu schneiden, genügt ein versetztes Mähen: Wer die Hälfte einer Wiese nur zweimal im Jahr mäht und die andere Hälfte jeweils als blühende Rückzugsinsel stehen lässt, spart sogar Betriebskosten und verdreifacht binnen zwei Jahren die Insektenzahl.',
                marks: [
                  ['Statt jede Grünfläche alle zehn Tage kurz zu schneiden', 'trap'],
                  ['die Hälfte einer Wiese nur zweimal im Jahr mäht und die andere Hälfte jeweils als blühende Rückzugsinsel stehen lässt, spart sogar Betriebskosten und verdreifacht binnen zwei Jahren die Insektenzahl', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Falk',
                gender: 'male',
                de: 'Artenschutz verlangt also keineswegs, dass unsere Städte verwildern oder Parkanlagen ungepflegt wirken. Entscheidend ist das dichte Netz vieler kleiner, giftfreier Trittsteine: Wenn Balkone, Innenhöfe, Baumscheiben und Straßenränder klug miteinander verbunden werden, entsteht mitten im Siedlungsraum ein erstaunlich lebendiges Zuhause für die biologische Vielfalt. Vielen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['keineswegs, dass unsere Städte verwildern oder Parkanlagen ungepflegt wirken', 'trap'],
                  ['Wenn Balkone, Innenhöfe, Baumscheiben und Straßenränder klug miteinander verbunden werden, entsteht mitten im Siedlungsraum ein erstaunlich lebendiges Zuhause für die biologische Vielfalt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welches Missverständnis räumt Dr. Henrik Falk gleich zu Beginn aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Honigbienen bei kaltem Frühlingswetter am aktivsten bestäuben.' },
                  { key: 'b', label: 'b', text: 'Dass vor allem Honigbienen bedroht seien, obwohl besonders wilde Arten schwinden.' },
                  { key: 'c', label: 'c', text: 'Dass es in Deutschland insgesamt weniger als hundert Wildbienenarten gibt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Differenzierungs-Falle (Honig- vs. Wildbiene)',
                  en: 'Managed-vs.-wild distinction trap',
                  ne: 'पालुवा र जंगली मौरी छुट्याउने जाल',
                },
                evidence: 'Die von Imkerinnen betreuten Honigbienenvölker sind in Deutschland keineswegs vom Aussterben bedroht. Dramatisch eingebrochen ist hingegen die Vielfalt und Gesamtmasse der wild lebenden Arten',
                explain: {
                  en: 'Managed honeybees are not facing extinction; the real collapse hits wild bees (over 500 native species), butterflies, hoverflies, and moths.',
                  ne: 'पालिएका महुरी लोप हुने खतरामा छैनन्; गम्भीर गिरावट त ५०० भन्दा बढी जंगली मौरी, पुतली र अन्य प्राकृतिक किरामा आएको छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welches überraschende Ergebnis zeigten die Vergleichszählungen zwischen Stadt und Land?',
                options: [
                  { key: 'a', label: 'a', text: 'Vielfältige Stadtgebiete beherbergen oft mehr Wildbienenarten als eintönige Agrarflächen.' },
                  { key: 'b', label: 'b', text: 'Auf landwirtschaftlichen Feldern finden Wildbienen grundsätzlich doppelt so viele Blüten.' },
                  { key: 'c', label: 'c', text: 'Auf städtischen Friedhöfen und Balkonen siedeln sich kaum noch Insekten an.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erwartungs-Umkehr-Falle',
                  en: 'Reversed-assumption trap',
                  ne: 'सामान्य अनुमानको उल्टो जाल',
                },
                evidence: 'beherbergen Großstädte mit vielfältigen Parks, Friedhöfen und blühenden Balkonen heute häufig deutlich mehr Wildbienenarten als intensiv bewirtschaftete, eintönige Agrarflächen',
                explain: {
                  en: 'Contrary to common belief, cities with parks, cemeteries, and flower balconies often support more wild bee species than uniform, intensively farmed fields.',
                  ne: 'सामान्य सोचको उल्टो, पार्क र फुलबारी भएका सहरमा एकनासे रसायनयुक्त खेतीयोग्य जमिनभन्दा धेरै प्रजातिका जंगली मौरी भेटिन्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Warum schaden Schottergärten den meisten heimischen Wildbienen besonders stark?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die hellen Steine das Regenwasser zu schnell in die Tiefe leiten.' },
                  { key: 'b', label: 'b', text: 'Weil ihre unruhige Optik Singvögel aus den Nachbargärten vertreibt.' },
                  { key: 'c', label: 'c', text: 'Weil versiegelte Steinflächen bodennistenden Arten offene Erde und Sand rauben.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Sinn-Verdrehung-Falle',
                  en: 'Mechanism-distortion trap',
                  ne: 'प्रभाव उल्ट्याउने जाल',
                },
                evidence: 'Unter den dichten Steinschichten liegen meist dicke Plastikfolien, die den Boden versiegeln ... und vor allem den drei Vierteln aller Wildbienenarten, die ihre Nester in offenen Sand- und Erdflächen anlegen, buchstäblich die Kinderstube entziehen.',
                explain: {
                  en: 'Plastic liners block water (opposite of a), and three-quarters of wild bee species nest in bare sand or soil, which gravel lawns seal off.',
                  ne: 'प्लास्टिक र ढुंगाले जमिन थुनिदिन्छ, जसले गर्दा खुला माटो र बालुवामा गुँड बनाउने तीन-चौथाइ जंगली मौरीको बासस्थान नै नष्ट हुन्छ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wie wirkt sich starke künstliche Nachtbeleuchtung auf Insekten aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie lenkt Nachtfalter erschöpfend ab und stört so ihre nächtliche Bestäubung.' },
                  { key: 'b', label: 'b', text: 'Sie verlängert die tägliche Bestäubungszeit von Tagfaltern.' },
                  { key: 'c', label: 'c', text: 'Sie lässt sich nur durch die komplette Abschaltung aller Straßenlampen lösen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Lösungs-Übertreibung-Falle',
                  en: 'Overstated-solution trap',
                  ne: 'अतिशयोक्तिपूर्ण समाधानको जाल',
                },
                evidence: 'Kaltweiße Straßenlampen und dauerhaft angestrahlte Fassaden ziehen Milliarden von Nachtfaltern an, die erschöpft im Lichtkegel kreisen, anstatt nachts Blüten zu bestäuben.',
                explain: {
                  en: 'Cold-white lamps trap moths circling until exhausted instead of pollinating; switching to warm-white shielded timed lights already halves losses (ruling out total shutdown in c).',
                  ne: 'चिसो सेतो बत्तीमा रातका पुतली थाकेर घुमिरहन्छन् र परागसेचन गर्न पाउँदैनन्। सबै बत्ती बन्द नगरी न्यानो र तलतिर फर्किएको बत्तीले नै क्षति आधा घटाउँछ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Was kritisiert der Referent an vielen günstigen „Bienenwiesen“-Samenmischungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die enthaltenen Pflanzen blühen erst im zweiten oder dritten Jahr.' },
                  { key: 'b', label: 'b', text: 'Sie verdrängen seltene Bäume aus öffentlichen Stadtparks.' },
                  { key: 'c', label: 'c', text: 'Sie enthalten oft fremde Zierblumen mit wenig Nutzen für heimische Wildbienen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwar-aber-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … aber” मोडको जाल',
                },
                evidence: 'Günstige Standardmischungen enthalten überwiegend gezüchtete, nicht heimische Zierblumen, die zwar einen Sommer lang hübsch aussehen, aber für spezialisierte heimische Wildbienen weder verwertbaren Pollen bieten noch dauerhaft wieder austreiben.',
                explain: {
                  en: 'Although they look pretty for one summer, cheap commercial packets mostly contain exotic ornamentals that offer unsuitable pollen and do not come back next year.',
                  ne: 'एक याम राम्रा देखिए पनि सस्ता प्याकेटमा प्राय: विदेशी सजावटी फूल हुन्छन्, जसबाट स्थानीय जंगली मौरीले उपयुक्त पराग पाउँदैनन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Was hält Dr. Falk für wirksamer als billige Insektenhotels aus dem Baumarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Besonders große Holzhäuser, die mit lockeren Kiefernzapfen gefüllt sind.' },
                  { key: 'b', label: 'b', text: 'Natürliche Rückzugsecken mit Totholz, trockenen Pflanzenstängeln und offenem Sand.' },
                  { key: 'c', label: 'c', text: 'Künstliche Kunststoffröhren, die jedes Frühjahr gründlich gewaschen werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehntes-Material-Falle',
                  en: 'Rejected-material trap',
                  ne: 'अस्वीकार गरिएको सामग्रीको जाल',
                },
                evidence: 'Deutlich wertvoller sind ganz unspektakuläre Ecken: ein kleiner Haufen Totholz, stehen gelassene trockene Pflanzenstängel über den Winter und ein Quadratmeter unbewachsener Sandboden.',
                explain: {
                  en: 'Pinecones barely help and poorly drilled wood splinters wings; simple deadwood, standing dry plant stems, and bare sand work far better.',
                  ne: 'सल्लाको कोन र कमजोर काठले खासै काम गर्दैन वा पखेटामा चोट पुर्‍याउँछ; सुकेका हाँगा, बोटका डाँठ र अलिकति खुला बालुवा धेरै प्रभावकारी हुन्छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche kostensparende Maßnahme empfiehlt der Ökologe für öffentliche Rasenflächen?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle Grünflächen alle zehn Tage gleichmäßig kurz zu mähen.' },
                  { key: 'b', label: 'b', text: 'Wiesen versetzt und seltener zu mähen, sodass stets blühende Inseln bleiben.' },
                  { key: 'c', label: 'c', text: 'Sämtliche Parkrasen vollständig durch dichte Hecken zu ersetzen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Kontrast-Falle',
                  en: 'Instead-of contrast trap',
                  ne: '“Statt” विपरीत विकल्प जाल',
                },
                evidence: 'Wer die Hälfte einer Wiese nur zweimal im Jahr mäht und die andere Hälfte jeweils als blühende Rückzugsinsel stehen lässt, spart sogar Betriebskosten und verdreifacht binnen zwei Jahren die Insektenzahl.',
                explain: {
                  en: 'He advises against mowing every 10 days; staggered mowing twice a year keeps flowering refuges standing, cuts costs, and triples insect numbers.',
                  ne: 'हरेक १० दिनमा घाँस काट्नुको सट्टा आलोपालो गरी वर्षमा दुई पटक मात्र काटे खर्च पनि जोगिन्छ र दुई वर्षमै किराको संख्या तीन गुणा बढ्छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches Fazit zieht Dr. Henrik Falk am Ende seines Vortrags zum städtischen Artenschutz?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele vernetzte kleine Lebensräume schaffen mitten in der Stadt wertvolle Artenvielfalt.' },
                  { key: 'b', label: 'b', text: 'Wirksamer Insektenschutz gelingt nur, wenn städtische Parks völlig unberührt verwildern.' },
                  { key: 'c', label: 'c', text: 'Einzelne Balkone und Innenhöfe spielen für bedrohte Arten praktisch keine Rolle.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-These-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'अतिवादी निष्कर्षको जाल',
                },
                evidence: 'Wenn Balkone, Innenhöfe, Baumscheiben und Straßenränder klug miteinander verbunden werden, entsteht mitten im Siedlungsraum ein erstaunlich lebendiges Zuhause für die biologische Vielfalt.',
                explain: {
                  en: 'Cities do not need to look overgrown or neglected; connecting small pesticide-free islands across balconies, courtyards, and street trees builds vital urban biodiversity.',
                  ne: 'सहरलाई अव्यवस्थित जंगल बनाउनुपर्दैन; बाल्कोनी, आँगन र सडक किनारका साना रसायन-मुक्त ठाउँ जोड्दै जाँदा सहरमै समृद्ध जैविक विविधता बन्छ।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2 · LESEN (65 Minuten · 5 Teile · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Vier Standpunkte (4 Blogbeiträge a–d · Aufgaben 1–9)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vier Standpunkte',
        suggestedMin: 18,
        directionsDe:
          'Sie lesen in einem Stadtleben-Blog vier Beiträge zum Thema „Gehören Hunde und Katzen überhaupt in enge Großstadtwohnungen?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person betreut ehrenamtlich Hunde aus der Nachbarschaft, statt selbst einen anzuschaffen?',
          options: [
            { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Thomas Bergmann' },
            { key: 'd', label: 'd', text: 'Nadine Richter' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Haustiere in der Großstadtwohnung',
            cards: [
              {
                key: 'a',
                title: 'Dr. Sabine Köhler (48, Tierärztin in einer Großstadtpraxis)',
                meta: 'Stadtleben-Blog · vor 4 Stunden',
                de: 'In meiner Praxis sehe ich Woche für Woche die Folgen unüberlegter Tierkäufe: übergewichtige Wohnungskatzen ohne Klettermöglichkeiten und nervöse Hunde, die neun Stunden am Tag allein in einer Einzimmerwohnung verbringen. Besonders beunruhigt mich der boomende Online-Handel mit Welpen, bei dem Käufer weder die Herkunft prüfen noch ihren eigenen Zeitplan realistisch einschätzen. Dabei zeigt sich in Städten mit verpflichtendem Sachkundenachweis deutlich, wie hilfreich vorbereitende Kurse sind: Wer schon vor der Anschaffung lernt, Stresssignale früh zu deuten, erspart dem Tier jahrelanges Leid.',
                marks: [
                  ['übergewichtige Wohnungskatzen ohne Klettermöglichkeiten und nervöse Hunde, die neun Stunden am Tag allein in einer Einzimmerwohnung verbringen', 'answer'],
                  ['der boomende Online-Handel mit Welpen, bei dem Käufer weder die Herkunft prüfen noch ihren eigenen Zeitplan realistisch einschätzen', 'answer'],
                  ['wie hilfreich vorbereitende Kurse sind: Wer schon vor der Anschaffung lernt, Stresssignale früh zu deuten', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Grafikdesignerin in einer Zweizimmerwohnung)',
                meta: 'Stadtleben-Blog · gestern',
                de: 'Ich bin in Kathmandu mit vielen zutraulichen Straßenhunden in unserer Gasse aufgewachsen und liebe Tiere sehr. Trotzdem habe ich mich in meiner kleinen Dachgeschosswohnung im vierten Stock bewusst gegen ein eigenes Haustier entschieden und betreue stattdessen über ein Nachbarschaftsnetzwerk regelmäßig Hunde älterer Menschen, wenn diese krank sind. Echte Tierliebe bedeutet für mich manchmal gerade, ehrlich zu verzichten, wenn Raum und Arbeitszeiten nicht passen. Zudem wird in den sozialen Medien fast nie erwähnt, wie stark Tierarztgebühren und Versicherungen zuletzt gestiegen sind – eine einzige Operation sprengt schnell das Budget junger Berufstätiger.',
                marks: [
                  ['betreue stattdessen über ein Nachbarschaftsnetzwerk regelmäßig Hunde älterer Menschen', 'clue'],
                  ['Echte Tierliebe bedeutet für mich manchmal gerade, ehrlich zu verzichten, wenn Raum und Arbeitszeiten nicht passen', 'answer'],
                  ['wie stark Tierarztgebühren und Versicherungen zuletzt gestiegen sind – eine einzige Operation sprengt schnell das Budget junger Berufstätiger', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Thomas Bergmann (67, Rentner, lebt mit Tierheimhund Bruno)',
                meta: 'Stadtleben-Blog · vor 2 Tagen',
                de: 'Nachdem meine Frau vor drei Jahren gestorben war, habe ich tagelang kaum noch die Wohnung verlassen. Erst als ich unseren ruhigen neunjährigen Mischlingshund Bruno aus dem Tierheim holte, bekam mein Alltag wieder Struktur: Die drei täglichen Runden durch den Park halten mich körperlich fit, und über die anderen Hundehalter habe ich in meinem Viertel völlig neue Freundschaften geschlossen. Ärgerlich finde ich daher pauschale Tierhaltungsverbote vieler Wohnungsgesellschaften. Statt alle Mieter über einen Kamm zu scheren, sollte man im Einzelfall prüfen, ob ein Tier tatsächlich stört.',
                marks: [
                  ['Die drei täglichen Runden durch den Park halten mich körperlich fit, und über die anderen Hundehalter habe ich in meinem Viertel völlig neue Freundschaften geschlossen', 'answer'],
                  ['Ärgerlich finde ich daher pauschale Tierhaltungsverbote vieler Wohnungsgesellschaften', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Nadine Richter (34, zweifache Mutter und Mieterin im Mehrfamilienhaus)',
                meta: 'Stadtleben-Blog · vor 5 Tagen',
                de: 'Ich bin selbst auf einem Bauernhof groß geworden und habe grundsätzlich überhaupt nichts gegen Tiere in der Stadt. Was mich im Alltag jedoch wirklich zermürbt, ist die Rücksichtslosigkeit mancher Nachbarn: In unserem gemeinsamen Innenhof laufen große Hunde trotz Hausordnung frei neben dem Sandkasten der Kinder herum, und hinterlassener Kot bleibt regelmäßig liegen. Gleichzeitig gibt es im ganzen Stadtteil kaum Flächen, auf denen Hunde legal toben dürften. Die Stadt sollte die Einnahmen aus der Hundesteuer endlich zweckgebunden in gepflegte, eingezäunte Freilaufwiesen investieren.',
                marks: [
                  ['habe grundsätzlich überhaupt nichts gegen Tiere in der Stadt', 'trap'],
                  ['In unserem gemeinsamen Innenhof laufen große Hunde trotz Hausordnung frei neben dem Sandkasten der Kinder herum, und hinterlassener Kot bleibt regelmäßig liegen', 'answer'],
                  ['die Einnahmen aus der Hundesteuer endlich zweckgebunden in gepflegte, eingezäunte Freilaufwiesen investieren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer warnt davor, dass steigende Ausgaben für Tiermedizin und Versicherungen häufig unterschätzt werden?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Berufsrollen-Falle (Tierärztin vs. Mieterin)',
              en: 'Expected-profession swap trap',
              ne: 'पेशा हेरेर अन्दाज गर्ने जाल',
            },
            evidence: 'wie stark Tierarztgebühren und Versicherungen zuletzt gestiegen sind – eine einzige Operation sprengt schnell das Budget junger Berufstätiger.',
            explain: {
              en: 'You might guess the vet (a), but it is graphic designer Lakshmi Shrestha (b) who warns that rising vet bills and insurance can wreck a young worker’s budget.',
              ne: 'डाक्टर (a) ले भनिन् जस्तो लाग्न सक्छ, तर बढ्दो उपचार र बीमा खर्चले युवाको बजेट बिगार्ने चेतावनी लक्ष्मी श्रेष्ठ (b) ले दिएकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer betont, dass ein Hund im Ruhestand sowohl die Fitness als auch soziale Kontakte stärkt?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nachbarschafts-Stichwort-Falle',
              en: 'Shared-keyword split (neighborhood)',
              ne: 'छिमेक शब्दमा झुक्किने जाल',
            },
            evidence: 'Die drei täglichen Runden durch den Park halten mich körperlich fit, und über die anderen Hundehalter habe ich in meinem Viertel völlig neue Freundschaften geschlossen.',
            explain: {
              en: 'Retiree Thomas Bergmann (c) explains how three daily park walks with Bruno keep him fit and helped him build new friendships in his neighborhood.',
              ne: 'अवकाशप्राप्त Thomas Bergmann (c) ले दिनहुँ पार्क घुम्दा स्वास्थ्य ठीक भएको र टोलमा नयाँ साथी बनेको अनुभव सुनाएका छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer befürwortet vorbereitende Pflichtkurse, damit Halter Belastungen bei ihren Tieren früh erkennen?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Paraphrase-Erkennung (Sachkundenachweis)',
              en: 'Paraphrase check (training course)',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'in Städten mit verpflichtendem Sachkundenachweis deutlich, wie hilfreich vorbereitende Kurse sind: Wer schon vor der Anschaffung lernt, Stresssignale früh zu deuten',
            explain: {
              en: 'Vet Dr. Sabine Köhler (a) highlights mandatory owner-competence courses that teach future owners to spot stress signals early.',
              ne: 'पशु चिकित्सक Dr. Sabine Köhler (a) ले जनावर पाल्नुअघि तनावका संकेत चिन्न सिकाउने अनिवार्य तालिमको समर्थन गरेकी छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer ärgert sich darüber, dass manche Nachbarn gemeinsame Hofregeln nicht beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Einräumung-dann-Kritik-Falle',
              en: 'Concession-then-criticism check',
              ne: 'सुरुको सहमति र पछिको गुनासो चिन्ने',
            },
            evidence: 'In unserem gemeinsamen Innenhof laufen große Hunde trotz Hausordnung frei neben dem Sandkasten der Kinder herum, und hinterlassener Kot bleibt regelmäßig liegen.',
            explain: {
              en: 'Although Nadine (d) has nothing against pets in general, she is frustrated by neighbors letting dogs roam off-leash near the sandbox and leaving waste behind.',
              ne: 'Nadine (d) जनावर विरोधी होइनन्, तर घरको नियम मिचेर बच्चाको खेल मैदान छेउ कुकुर खुला छोड्ने र फोहोर नउठाउने छिमेकीप्रति रिसाएकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer spricht sich gegen generelle Haustierverbote in städtischen Mietverträgen aus?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Mieter-Stichwort-Falle',
              en: 'Tenant-keyword trap',
              ne: 'भाडावाला प्रसंगमा झुक्किने जाल',
            },
            evidence: 'Ärgerlich finde ich daher pauschale Tierhaltungsverbote vieler Wohnungsgesellschaften. Statt alle Mieter über einen Kamm zu scheren, sollte man im Einzelfall prüfen',
            explain: {
              en: 'Thomas Bergmann (c) criticizes blanket pet bans by housing companies and argues for case-by-case checks instead.',
              ne: 'घरधनी कम्पनीले सबैलाई एउटै नियम लगाएर पाल्तु जनावरमा पूर्ण रोक लगाउनु गलत हो, केसअनुसार हेर्नुपर्छ भन्ने Thomas Bergmann (c) हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer beobachtet beruflich häufig gesundheitliche und seelische Folgen von Bewegungsmangel und Alleinsein?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Praxis-Beobachtung-Suche',
              en: 'Clinical-evidence match',
              ne: 'व्यावसायिक अनुभव पहिचान',
            },
            evidence: 'In meiner Praxis sehe ich Woche für Woche die Folgen unüberlegter Tierkäufe: übergewichtige Wohnungskatzen ohne Klettermöglichkeiten und nervöse Hunde, die neun Stunden am Tag allein in einer Einzimmerwohnung verbringen.',
            explain: {
              en: 'Dr. Köhler (a) reports seeing overweight indoor cats and anxious dogs left alone for nine hours every week in her veterinary clinic.',
              ne: 'Dr. Köhler (a) ले क्लिनिकमा हरेक हप्ता मोटाएका बिरालो र दिनको ९ घण्टा एक्लै बसेर आत्तिएका कुकुर देख्ने गरेको बताइन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer fordert, kommunale Hundesteuern gezielt für sichere Auslaufflächen einzusetzen?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Finanz-Stichwort-Split (b vs. d)',
              en: 'Money-keyword split (vet bills vs. dog tax)',
              ne: 'पैसा सम्बन्धी फरक तर्क छुट्याउने',
            },
            evidence: 'Die Stadt sollte die Einnahmen aus der Hundesteuer endlich zweckgebunden in gepflegte, eingezäunte Freilaufwiesen investieren.',
            explain: {
              en: 'Nadine (d) notices a shortage of legal off-leash spots in her district and asks the city to earmark dog tax revenue for fenced dog parks.',
              ne: 'Nadine (d) ले सहरले कुकुर करबाट उठेको पैसा तारबार गरिएका सफा कुकुर पार्क बनाउन खर्च गर्नुपर्ने माग गरेकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer ist überzeugt, dass echter Tierschutz manchmal im bewussten Verzicht auf ein eigenes Tier liegt?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Tierliebe-Paraphrase',
              en: 'Core-principle paraphrase',
              ne: 'मुख्य विचारको अर्थ मिलान',
            },
            evidence: 'Echte Tierliebe bedeutet für mich manchmal gerade, ehrlich zu verzichten, wenn Raum und Arbeitszeiten nicht passen.',
            explain: {
              en: 'Lakshmi Shrestha (b) states that genuine love of animals sometimes means honestly choosing not to get one when space and work hours do not fit.',
              ne: 'ठाउँ र कामको समय नमिले इमान्दारीपूर्वक आफैँ नपाल्नु नै साँचो पशु प्रेम हो भन्ने धारणा लक्ष्मी श्रेष्ठ (b) को हो।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer warnt eindringlich vor spontanen Tierkäufen über das Internet?',
            options: [
              { key: 'a', label: 'a', text: 'Dr. Sabine Köhler' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Bergmann' },
              { key: 'd', label: 'd', text: 'Nadine Richter' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Online-Stichwort-Split (a vs. b)',
              en: 'Online-trade vs. social-media split',
              ne: 'अनलाइन व्यापार र सोसल मिडिया छुट्याउने',
            },
            evidence: 'Besonders beunruhigt mich der boomende Online-Handel mit Welpen, bei dem Käufer weder die Herkunft prüfen noch ihren eigenen Zeitplan realistisch einschätzen.',
            explain: {
              en: 'Lakshmi mentions social media briefly, but Dr. Sabine Köhler (a) specifically warns against the booming online puppy trade where buyers skip background and schedule checks.',
              ne: 'लक्ष्मीले सोसल मिडियाको मात्र कुरा गर्छिन्, तर इन्टरनेटबाट नसोची कुकुरको बच्चा किन्ने चलनप्रति कडा चिन्ता Dr. Köhler (a) ले जनाएकी छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Sätze einfügen (Artikel mit Lücken [10]–[15] · a–h)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Sätze einfügen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einem Umweltmagazin einen Artikel über Schottergärten und naturnahe Alternativen in deutschen Wohngebieten. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „In vielen Neubaugebieten prägen seit Jahren akkurat eingefasste Flächen aus grauem Splitt und Kies das Straßenbild.“ → führt das Thema Schottergärten ein.',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Graue Wüste oder lebendiger Garten? Warum immer mehr Städte gegen Schottergärten vorgehen',
            subhead: 'Was als pflegeleichte Gestaltungsidee begann, verschärft Sommerhitze, Starkregenfolgen und das Verschwinden heimischer Insekten',
            paragraphs: [
              {
                de: 'In vielen Neubaugebieten prägen seit Jahren akkurat eingefasste Flächen aus grauem Splitt und Kies das Straßenbild. Zahlreiche Hauseigentümer entschieden sich für solche Steinvorgärten, weil Baumärkte und Kataloge sie als dauerhaft saubere und nahezu arbeitssparende Lösung anpriesen. [10] Bereits nach zwei bis drei Jahren sammeln sich Staub, Blütenpollen und Laub zwischen den Steinen, sodass Disteln und Moos rasch zu wachsen beginnen und mühsam per Hand entfernt werden müssen.',
                marks: [
                  ['als dauerhaft saubere und nahezu arbeitssparende Lösung anpriesen', 'clue'],
                  ['Bereits nach zwei bis drei Jahren sammeln sich Staub, Blütenpollen und Laub zwischen den Steinen', 'clue'],
                ],
              },
              {
                de: 'Noch schwerer wiegen jedoch die Folgen für das örtliche Mikroklima in dicht bebauten Straßen. Während blühende Pflanzen Wasser verdunsten und ihre Umgebung im Hochsommer spürbar kühlen, heizen sich dunkle wie helle Steinflächen unter direkter Sonneneinstrahlung oft auf über fünfzig Grad auf. [11] Genau diese nächtliche Wärmeabstrahlung sorgt dafür, dass angrenzende Schlafzimmer selbst nach Sonnenuntergang kaum noch abkühlen.',
                marks: [
                  ['heizen sich dunkle wie helle Steinflächen unter direkter Sonneneinstrahlung oft auf über fünfzig Grad auf', 'clue'],
                  ['Genau diese nächtliche Wärmeabstrahlung sorgt dafür', 'answer'],
                ],
              },
              {
                de: 'Hinzu kommt ein oft unterschätztes Problem bei heftigen Sommergewittern, die infolge des Klimawandels immer häufiger auftreten. Damit keine Wurzeln aus der Tiefe durchbrechen, verlegen viele Hausbesitzer unter dem Kies zunächst ein dichtes Kunststoffvlies oder eine dicke Folie. [12] Das abfließende Oberflächenwasser überlastet dann die städtische Kanalisation und begünstigt vollgelaufene Keller in der gesamten Nachbarschaft.',
                marks: [
                  ['verlegen viele Hausbesitzer unter dem Kies zunächst ein dichtes Kunststoffvlies oder eine dicke Folie', 'clue'],
                  ['Das abfließende Oberflächenwasser überlastet dann die städtische Kanalisation', 'answer'],
                ],
              },
              {
                de: 'Besonders verheerend wirkt die zunehmende Versteinerung der Vorgärten schließlich auf die biologische Vielfalt in Wohngebieten. Wo früher Klee, Glockenblumen und heimische Sträucher wuchsen, finden Wildbienen, Hummeln und Schmetterlinge heute weder Nektar noch geschützte Nistplätze im offenen Erdreich. [13] Gerade für junge Singvögel wie Meisen und Amseln, die im Frühjahr tausende Raupen und kleine Insekten zur Aufzucht benötigen, schrumpft die Nahrungsgrundlage dadurch dramatisch.',
                marks: [
                  ['finden Wildbienen, Hummeln und Schmetterlinge heute weder Nektar noch geschützte Nistplätze', 'clue'],
                  ['Gerade für junge Singvögel wie Meisen und Amseln', 'clue'],
                ],
              },
              {
                de: 'Mehrere Bundesländer haben deshalb ihre Landesbauordnungen verschärft und neu angelegte Schottergärten ausdrücklich für unzulässig erklärt. In der Praxis merken viele Kommunen jedoch rasch, dass bloße Briefe mit Bußgeldandrohungen häufig Trotz statt Einsicht auslösen. [14] Wo Städte dagegen kostenlose Pflanzberatung, Tauschbörsen für Stauden und überschaubare Umbauprämien anbieten, greifen selbst skeptische Eigentümer deutlich häufiger freiwillig zur Schaufel.',
                marks: [
                  ['dass bloße Briefe mit Bußgeldandrohungen häufig Trotz statt Einsicht auslösen', 'clue'],
                  ['Wo Städte dagegen kostenlose Pflanzberatung, Tauschbörsen für Stauden und überschaubare Umbauprämien anbieten', 'answer'],
                ],
              },
              {
                de: 'Wer einen Vorgarten tatsächlich mit geringem Aufwand pflegen möchte, muss also keineswegs zu grauem Splitt greifen. Trockenheitsverträgliche heimische Stauden wie Thymian, Lavendel, Fetthenne und Salbei kommen nach dem ersten Anwachsen fast ohne zusätzliches Gießen aus und verdrängen durch ihren dichten Wuchs unerwünschtes Unkraut ganz von selbst. [15] So verwandelt sich ein unscheinbarer Streifen vor der Haustür in eine robuste Oase, die gleichermaßen den Menschen und der Stadtnatur zugutekommt.',
                marks: [
                  ['kommen nach dem ersten Anwachsen fast ohne zusätzliches Gießen aus', 'clue'],
                  ['in eine robuste Oase, die gleichermaßen den Menschen und der Stadtnatur zugutekommt', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Durch diese wasserundurchlässige Schicht kann starker Regen jedoch nicht mehr natürlich im Erdreich versickern.',
              },
              {
                key: 'b',
                de: 'In hochalpinen Nationalparks schützen gewaltige Geröllfelder dagegen seltene Gebirgspflanzen vor Lawinen.',
              },
              {
                key: 'c',
                de: 'In der Realität erweist sich dieses Versprechen von der mühelosen Pflege allerdings oft als Trugschluss.',
              },
              {
                key: 'd',
                de: 'Erfolgreiche Gemeinden setzen daher zunehmend auf eine Verbindung aus klaren Regeln und praktischer Unterstützung.',
              },
              {
                key: 'e',
                de: 'Die gespeicherte Hitze geben sie anschließend noch stundenlang bis tief in die Nacht an die umliegende Luft ab.',
              },
              {
                key: 'f',
                de: 'Bereits im achtzehnten Jahrhundert ließen europäische Fürsten weitläufige Barockparks mit symmetrischen Kieswegen errichten.',
              },
              {
                key: 'g',
                de: 'Zugleich bieten ihre unterschiedlichen Blütezeiten vom zeitigen Frühjahr bis in den Spätherbst ein verlässliches Buffet für Bestäuber.',
              },
              {
                key: 'h',
                de: 'Mit den Insekten verschwindet unweigerlich auch das nächste Glied in der städtischen Nahrungskette.',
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
            answer: 'c',
            trapTag: {
              de: 'Referenz-Anker („dieses Versprechen“)',
              en: 'Reference-anchor lock',
              ne: 'वाक्य-जडान संकेत मिलान',
            },
            evidence: 'als dauerhaft saubere und nahezu arbeitssparende Lösung anpriesen. [10] Bereits nach zwei bis drei Jahren sammeln sich Staub, Blütenpollen und Laub',
            explain: {
              en: 'Sentence c (“dieses Versprechen von der mühelosen Pflege … als Trugschluss”) directly refers back to the “arbeitssparende Lösung” and introduces the weed problem that follows.',
              ne: 'वाक्य c को “dieses Versprechen” ले अघिल्लो सजिलो हेरचाहको दाबीलाई गलत प्रमाणित गर्दै लगत्तैको झार र धुलोको समस्या जोड्छ।',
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
            answer: 'e',
            trapTag: {
              de: 'Pronomen-Kette („sie“ → „Genau diese nächtliche Wärmeabstrahlung“)',
              en: 'Pronoun-chain lock',
              ne: 'सर्वनाम-शृंखला मिलान',
            },
            evidence: 'heizen sich dunkle wie helle Steinflächen unter direkter Sonneneinstrahlung oft auf über fünfzig Grad auf. [11] Genau diese nächtliche Wärmeabstrahlung sorgt dafür',
            explain: {
              en: 'Sentence e explains that stone surfaces release stored heat deep into the night, setting up “Genau diese nächtliche Wärmeabstrahlung” right after [11].',
              ne: 'वाक्य e ले ढुंगामा जमेको तातो राति अबेरसम्म हावामा फैलने बताउँछ, जसले लगत्तैको “nächtliche Wärmeabstrahlung” सँग ठ्याक्कै जोड्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Ursache-Wirkung-Brücke („Folie“ → „Schicht“ → „abfließende“)',
              en: 'Cause-effect bridge check',
              ne: 'कारण-परिणाम पुल जाँच',
            },
            evidence: 'dichtes Kunststoffvlies oder eine dicke Folie. [12] Das abfließende Oberflächenwasser überlastet dann die städtische Kanalisation',
            explain: {
              en: 'Sentence a (“diese wasserundurchlässige Schicht”) points back to the plastic liner and explains why rainwater cannot seep into the soil, causing the runoff right after.',
              ne: 'वाक्य a को “wasserundurchlässige Schicht” ले अघिल्लो प्लास्टिक तहलाई बुझाउँदै वर्षाको पानी जमिनमा सोसिन नपाउने कारण खुलाउँछ।',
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
            answer: 'h',
            trapTag: {
              de: 'Themenübergang (Insekten → Nahrungskette → Singvögel)',
              en: 'Topic-step transition check',
              ne: 'विषय-क्रम संक्रमण जाँच',
            },
            evidence: 'finden Wildbienen, Hummeln und Schmetterlinge heute weder Nektar noch geschützte Nistplätze im offenen Erdreich. [13] Gerade für junge Singvögel wie Meisen und Amseln',
            explain: {
              en: 'Sentence h connects disappearing insects to the next link in the food chain, preparing the example of young songbirds needing caterpillars right after [13].',
              ne: 'वाक्य h ले हराउँदै गरेका किरालाई खाद्य शृंखलाको अर्को तहसँग जोड्छ, जसले लगत्तै आउने चराका बच्चाको उदाहरण खोल्छ।',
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
            answer: 'd',
            trapTag: {
              de: 'Konnektor-Kette („Bußgeld“ → „daher“ → „dagegen“)',
              en: 'Connector-logic check',
              ne: 'संयोजक तर्क मिलान',
            },
            evidence: 'bloße Briefe mit Bußgeldandrohungen häufig Trotz statt Einsicht auslösen. [14] Wo Städte dagegen kostenlose Pflanzberatung, Tauschbörsen für Stauden und überschaubare Umbauprämien anbieten',
            explain: {
              en: 'Sentence d concludes that successful municipalities combine clear rules with practical support (“daher”), leading into the concrete examples of free advice and grants.',
              ne: 'वाक्य d ले सफल नगरहरूले नियमसँगै व्यावहारिक सहयोग जोड्ने निष्कर्ष दिँदै लगत्तैको नि:शुल्क सल्लाह र अनुदानको उदाहरणमा लैजान्छ।',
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
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & f)',
              en: 'Off-topic distractor check',
              ne: 'अप्रासंगिक वाक्य (b र f) हटाउने जाँच',
            },
            evidence: 'verdrängen durch ihren dichten Wuchs unerwünschtes Unkraut ganz von selbst. [15] So verwandelt sich ein unscheinbarer Streifen vor der Haustür in eine robuste Oase',
            explain: {
              en: 'Sentence g (“Zugleich bieten ihre unterschiedlichen Blütezeiten …”) adds the pollinator benefit of those hardy perennials right before the closing summary. Sentences b (Alpine scree) and f (18th-century palace parks) do not fit.',
              ne: 'वाक्य g ले ती बिरुवाले वसन्तदेखि शरदसम्म परागसेचकलाई खाना दिने थप फाइदा जोड्छ। वाक्य b र f प्रसंगबाहिरका जाल हुन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Presseartikel (Analytischer Artikel · Aufgaben 16–21)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Presseartikel',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer überregionalen Zeitung einen Artikel über die staatliche Haltungskennzeichnung für tierische Lebensmittel. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Stall, Siegel, Supermarktregal: Was das neue Tierwohllabel wirklich verändert',
            subhead: 'Fünf staatliche Haltungsstufen sollen mehr Klarheit beim Einkauf schaffen – doch zwischen Anspruch, Umbaukosten und Kantine klaffen noch Lücken',
            paragraphs: [
              {
                de: 'Wer in den vergangenen Jahren vor einer deutschen Fleisch- oder Kühltheke stand, brauchte fast ein eigenes Nachschlagewerk. Lange bevor steigende Lebensmittelpreise viele Haushaltsbudgets belasteten oder Lieferketten ins Stocken gerieten, herrschte an der Theke bereits tiefe Verunsicherung. Dutzende freiwillige Logos von Handelsketten und Verbänden warben mit idyllischen Zeichnungen grüner Wiesen, obwohl die dahinterstehenden Kriterien kaum vergleichbar waren und selbst aufmerksame Käufer nicht erkennen konnten, wie viel Platz ein Tier tatsächlich im Stall hatte.',
                marks: [
                  ['Lange bevor steigende Lebensmittelpreise viele Haushaltsbudgets belasteten oder Lieferketten ins Stocken gerieten', 'trap'],
                  ['Dutzende freiwillige Logos von Handelsketten und Verbänden warben mit idyllischen Zeichnungen grüner Wiesen, obwohl die dahinterstehenden Kriterien kaum vergleichbar waren', 'answer'],
                ],
              },
              {
                de: 'Seit Kurzem soll die neue staatliche Haltungskennzeichnung mit fünf verbindlichen Stufen von „Stall“ bis „Bio“ Ordnung in dieses Dickicht bringen. Die Verbraucherschützerin Dr. Vera Holtzmann bewertet den Start dennoch differenziert: Ein einheitlicher gesetzlicher Maßstab sei ein unverzichtbarer erster Schritt, weil alle Betriebe erstmals nach überprüfbaren Regeln eingeordnet werden. Wirklich glaubwürdig werde das System allerdings erst dann, wenn es rasch über frisches Schweinefleisch hinaus auf verarbeitete Wurstwaren, Geflügel, Milchprodukte und die Gastronomie ausgeweitet wird.',
                marks: [
                  ['bewertet den Start dennoch differenziert', 'clue'],
                  ['Ein einheitlicher gesetzlicher Maßstab sei ein unverzichtbarer erster Schritt', 'answer'],
                  ['wenn es rasch über frisches Schweinefleisch hinaus auf verarbeitete Wurstwaren, Geflügel, Milchprodukte und die Gastronomie ausgeweitet wird', 'clue'],
                ],
              },
              {
                de: 'Wie ein Umstieg auf höhere Stufen in der Praxis funktionieren kann, zeigt ein dreijähriges Modellprojekt von vierzehn Familienbetrieben im Münsterland, die ihre Ställe auf offene Auslaufflächen mit reichlich Stroh umrüsteten. Zwar fiel die tägliche Stallarbeit zunächst spürbar zeitaufwendiger aus, doch blieben die befürchteten Verluste durch kranke Tiere aus: Dank besserer Luft und mehr Bewegung sanken die Ausgaben für Tierarzt und Antibiotika deutlich, während feste Direktverträge mit regionalen Supermärkten und Bäckereien stabile Erzeugerpreise sicherten.',
                marks: [
                  ['fiel die tägliche Stallarbeit zunächst spürbar zeitaufwendiger aus', 'trap'],
                  ['sanken die Ausgaben für Tierarzt und Antibiotika deutlich, während feste Direktverträge mit regionalen Supermärkten und Bäckereien stabile Erzeugerpreise sicherten', 'answer'],
                ],
              },
              {
                de: 'Trotz solcher ermutigenden Beispiele warnen viele bäuerliche Interessenverbände in Fachzeitschriften vor einer Überforderung mittelständischer Höfe. Ihr Widerstand richtet sich dabei selten gegen das Ziel besserer Haltungsbedingungen an sich, sondern gegen widersprüchliche Rahmenbedingungen: Während Umwelt- und Baubehörden oft jahrelang über Genehmigungen für luftige Offenställe streiten, sichern Handelskonzerne den Höfen meist nur wenige Monate Preisgarantie zu, sodass Banken Kredite für millionenschwere Umbauten verweigern.',
                marks: [
                  ['selten gegen das Ziel besserer Haltungsbedingungen an sich', 'trap'],
                  ['Während Umwelt- und Baubehörden oft jahrelang über Genehmigungen für luftige Offenställe streiten, sichern Handelskonzerne den Höfen meist nur wenige Monate Preisgarantie zu', 'answer'],
                ],
              },
              {
                de: 'Dass höherwertiges Fleisch nicht automatisch zu unbezahlbaren Mahlzeiten führen muss, beweist seit anderthalb Jahren das Pilotprojekt „Tierwohl-Kantine“ in mehreren öffentlichen Mensen und Kliniken in Freiburg. Die Küchenleitungen beziehen dort gezielt Fleisch aus den obersten Haltungsstufen regionaler Höfe, ohne die Menüpreise für Gäste anzuheben. Möglich wird diese Kalkulation durch zwei einfache Stellschrauben: An drei Wochentagen dominieren kreative saisonale Gemüsegerichte, und an den übrigen Tagen werden die Fleischportionen leicht verkleinert, dafür aber vollständig verwertet.',
                marks: [
                  ['ohne die Menüpreise für Gäste anzuheben', 'clue'],
                  ['An drei Wochentagen dominieren kreative saisonale Gemüsegerichte, und an den übrigen Tagen werden die Fleischportionen leicht verkleinert', 'answer'],
                ],
              },
              {
                de: 'Am Ende verdeutlichen diese Erfahrungen, dass einfache Schuldzuweisungen ins Leere laufen. Weder moralische Vorwürfe gegen Familien mit knappem Einkommen noch das Festhalten an einer billigen Massenproduktion führen aus der Sackgasse. Dauerhaft mehr Tierwohl entsteht nur dort, wo ehrliche Transparenz im Regal, verlässliche Finanzierungsmodelle für umbauwillige Höfe und ein bewussterer, maßvoller Konsum Hand in Hand gehen.',
                marks: [
                  ['Weder moralische Vorwürfe gegen Familien mit knappem Einkommen noch das Festhalten an einer billigen Massenproduktion', 'clue'],
                  ['wo ehrliche Transparenz im Regal, verlässliche Finanzierungsmodelle für umbauwillige Höfe und ein bewussterer, maßvoller Konsum Hand in Hand gehen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Worauf führt der erste Absatz die langjährige Verunsicherung beim Fleischeinkauf zurück?',
            options: [
              { key: 'a', label: 'a', text: 'Auf stark gestiegene Lebensmittelpreise und unterbrochene Lieferketten.' },
              { key: 'b', label: 'b', text: 'Auf zahlreiche freiwillige Logos mit unklaren, kaum vergleichbaren Kriterien.' },
              { key: 'c', label: 'c', text: 'Auf zu wenige Informationen über die korrekte Zubereitung von Fleisch.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Before-that timeline trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'Dutzende freiwillige Logos von Handelsketten und Verbänden warben mit idyllischen Zeichnungen grüner Wiesen, obwohl die dahinterstehenden Kriterien kaum vergleichbar waren',
            explain: {
              en: 'Higher prices and supply-chain disruptions came later (“Lange bevor”). Deep confusion already existed because dozens of private green-meadow seals lacked comparable standards.',
              ne: 'महँगी र आपूर्ति समस्या त धेरै पछि आएका हुन्। दर्जनौँ निजी लोगोका मापदण्ड तुलना गर्न नमिल्ने भएकाले उपभोक्ता पहिल्यै अलमलमा थिए।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie beurteilt die Verbraucherschützerin Dr. Vera Holtzmann das neue staatliche Siegel?',
            options: [
              { key: 'a', label: 'a', text: 'Es ist ein wichtiger Anfang, muss aber bald auf weitere Produkte und Lokale ausgeweitet werden.' },
              { key: 'b', label: 'b', text: 'Es ist überflüssig, weil freiwillige Handelssiegel bereits ausreichen.' },
              { key: 'c', label: 'c', text: 'Es sollte dauerhaft auf frisches Schweinefleisch begrenzt bleiben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Genauigkeit („erster Schritt … erst dann“)',
              en: 'Conditional-assessment check',
              ne: 'सर्तसहितको मूल्यांकन जाँच',
            },
            evidence: 'Ein einheitlicher gesetzlicher Maßstab sei ein unverzichtbarer erster Schritt ... Wirklich glaubwürdig werde das System allerdings erst dann, wenn es rasch über frisches Schweinefleisch hinaus auf verarbeitete Wurstwaren, Geflügel, Milchprodukte und die Gastronomie ausgeweitet wird.',
            explain: {
              en: 'She welcomes a uniform legal standard as an essential first step, but stresses it needs rapid expansion to sausage, poultry, dairy, and restaurants to be truly credible.',
              ne: 'उनी एकरूप सरकारी मापदण्डलाई राम्रो सुरुवात मान्छिन्, तर ससेज, कुखुरा, दूध र रेस्टुरेन्टमा छिट्टै विस्तार नगरी प्रणाली भरपर्दो हुँदैन भन्छिन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welches Ergebnis zeigte das dreijährige Modellprojekt im Münsterland?',
            options: [
              { key: 'a', label: 'a', text: 'Die tägliche Arbeit im Stall verringerte sich schon im ersten Monat spürbar.' },
              { key: 'b', label: 'b', text: 'Die Betriebe erlitten hohe finanzielle Verluste durch häufigere Tierkrankheiten.' },
              { key: 'c', label: 'c', text: 'Die Tiergesundheit verbesserte sich und Direktverträge sicherten verlässliche Preise.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenteil-Falle (Zwar-doch)',
              en: 'Concession-opposite trap',
              ne: 'विपरीत तथ्यको जाल',
            },
            evidence: 'Dank besserer Luft und mehr Bewegung sanken die Ausgaben für Tierarzt und Antibiotika deutlich, während feste Direktverträge mit regionalen Supermärkten und Bäckereien stabile Erzeugerpreise sicherten.',
            explain: {
              en: 'Daily chores actually took more time (killing a), and illness losses did not happen (killing b); vet and antibiotic bills fell while direct contracts secured steady prices.',
              ne: 'सुरुमा गोठको काम त बढ्यो तर रोग लागेन; बरु पशु उपचार खर्च घट्यो र स्थानीय पसलसँगको सीधा सम्झौताले स्थिर मूल्य मिल्यो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was kritisieren bäuerliche Verbände laut dem vierten Absatz am stärksten?',
            options: [
              { key: 'a', label: 'a', text: 'Dass höhere Tierwohlstandards grundsätzlich nicht sinnvoll seien.' },
              { key: 'b', label: 'b', text: 'Dass Kunden im Supermarkt ausschließlich ausländisches Fleisch kaufen.' },
              { key: 'c', label: 'c', text: 'Dass lange Genehmigungsverfahren und kurze Handelsverträge Umbaukredite blockieren.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nicht-das-Ziel-sondern-Falle',
              en: 'Not-principle-but-conditions trap',
              ne: 'सिद्धान्त होइन अवस्थाको विरोध चिन्ने',
            },
            evidence: 'Während Umwelt- und Baubehörden oft jahrelang über Genehmigungen für luftige Offenställe streiten, sichern Handelskonzerne den Höfen meist nur wenige Monate Preisgarantie zu, sodass Banken Kredite für millionenschwere Umbauten verweigern.',
            explain: {
              en: 'Farmers rarely oppose welfare goals themselves; their real complaint is years-long building permit disputes paired with short price guarantees that make banks refuse loans.',
              ne: 'किसान पशु कल्याणको विरोधी होइनन्; वर्षौँ अल्झिने नक्सा स्वीकृति र केही महिनाको मात्र मूल्य ग्यारेन्टीले गर्दा बैंकले ऋण नदिने समस्या उनीहरूको मुख्य आपत्ति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wie halten die Freiburger Kantinen trotz besseren Fleisches ihre Essenspreise stabil?',
            options: [
              { key: 'a', label: 'a', text: 'Durch mehr pflanzliche Tage und etwas kleinere, vollständig genutzte Fleischportionen.' },
              { key: 'b', label: 'b', text: 'Durch den vollständigen Verzicht auf tierische Produkte an allen Werktagen.' },
              { key: 'c', label: 'c', text: 'Durch einen verpflichtenden Zuschlag für externe Gäste an der Kasse.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Extrem-Verzerrung-Falle',
              en: 'All-or-nothing distortion trap',
              ne: 'अतिवादी अर्थ लगाउने जाल',
            },
            evidence: 'An drei Wochentagen dominieren kreative saisonale Gemüsegerichte, und an den übrigen Tagen werden die Fleischportionen leicht verkleinert, dafür aber vollständig verwertet.',
            explain: {
              en: 'Menu prices stay unchanged without banning meat completely: seasonal vegetable dishes lead on three days, while meat portions on other days are slightly smaller and nose-to-tail.',
              ne: 'मासु पूरै नहटाई वा भाउ नबढाई, हप्ताको तीन दिन तरकारीका परिकार प्रमुख राख्ने र अरू दिन मासुको परिमाण अलिकति घटाएर मूल्य स्थिर राखिएको छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel im Schlussabsatz für die Zukunft des Tierwohls?',
            options: [
              { key: 'a', label: 'a', text: 'Verbraucher mit niedrigem Einkommen tragen die Hauptverantwortung für schlechte Ställe.' },
              { key: 'b', label: 'b', text: 'Nachhaltiges Tierwohl erfordert klare Kennzeichnung, faire Hof-Finanzierung und maßvollen Konsum.' },
              { key: 'c', label: 'c', text: 'Die günstige Massenproduktion lässt sich wirtschaftlich nicht durch bessere Modelle ersetzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced conclusion',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Dauerhaft mehr Tierwohl entsteht nur dort, wo ehrliche Transparenz im Regal, verlässliche Finanzierungsmodelle für umbauwillige Höfe und ein bewussterer, maßvoller Konsum Hand in Hand gehen.',
            explain: {
              en: 'The writer dismisses blaming low-income families and keeping factory farming alike, calling for shelf transparency, dependable farm financing, and mindful moderate consumption.',
              ne: 'लेखक दुवै एकतर्फी दोष अस्वीकार गर्दै स्पष्ट लेबल, किसानका लागि भरपर्दो वित्तीय व्यवस्था र सचेत सन्तुलित उपभोग एकसाथ चल्नुपर्ने बताउँछन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Acht Meinungen (Leserkommentare a–h · Aufgaben 22–27)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Acht Meinungen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte der Wolf in Deutschland streng geschützt bleiben oder stärker reguliert werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand meint, dass unsere dicht besiedelte Kulturlandschaft kaum noch genügend ungestörten Raum für große Raubtiere bietet.',
          options: [],
          answer: 'b (Jürgen, 59)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Rückkehr des Wolfs nach Mitteleuropa',
            cards: [
              {
                key: 'a',
                title: 'Anika (28)',
                meta: 'Kommentar a',
                de: 'Als junge Försterin erlebe ich die Rückkehr des Wolfs im Revier ausgesprochen positiv. In Wäldern ohne große Beutegreifer fressen zu viele Rehe an denselben Stellen fast alle jungen Eichen und Buchen ab. Seit bei uns wieder ein Rudel streift, bleibt das Wild ständig in Bewegung, und unser klimastabiler Mischwald wächst ganz ohne teure Plastikschutzhüllen nach.',
                marks: [
                  ['erlebe ich die Rückkehr des Wolfs im Revier ausgesprochen positiv', 'clue'],
                  ['wächst ganz ohne teure Plastikschutzhüllen nach', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jürgen (59)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Deutschland ist nun einmal kein menschenleeres Alaska, sondern eine eng besiedelte Kulturlandschaft mit Dörfern, Straßen und Weiden direkt neben jedem Wald. Große Raubtiere stoßen hier zwangsläufig immer wieder an menschliche Siedlungen – das sollte man bei aller Naturromantik ehrlich zugeben.',
                marks: [
                  ['eine eng besiedelte Kulturlandschaft mit Dörfern, Straßen und Weiden', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Meike (41)',
                meta: 'Kommentar c',
                de: 'Immer wieder heißt es, wir Schäfer bekämen unsere Elektrozäune doch vom Land bezahlt. Das stimmt für das reine Material, verschweigt aber die tägliche Plackerei: Wir stehen jede Woche fünfzehn zusätzliche Stunden auf der Weide, um Netze umzusetzen und Stromleitungen freizumähen. Ohne laufende Pauschalen für diesen enormen Arbeitsaufwand geben immer mehr kleine Herden auf.',
                marks: [
                  ['Das stimmt für das reine Material, verschweigt aber die tägliche Plackerei', 'clue'],
                  ['Ohne laufende Pauschalen für diesen enormen Arbeitsaufwand geben immer mehr kleine Herden auf', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Lukas (23)',
                meta: 'Kommentar d',
                de: 'Wenn ich manche reißerische Schlagzeile über angeblich blutrünstige Rudel lese, muss ich nur den Kopf schütteln. Vor zwei Monaten bin ich bei einer frühen Fototour in Brandenburg selbst einem einzelnen Wolf begegnet: Er blieb zwanzig Sekunden lang ruhig am Waldrand stehen, musterte mich kurz und trabte dann völlig lautlos zurück zwischen die Kiefern.',
                marks: [
                  ['muss ich nur den Kopf schütteln', 'clue'],
                  ['blieb zwanzig Sekunden lang ruhig am Waldrand stehen, musterte mich kurz und trabte dann völlig lautlos zurück zwischen die Kiefern', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Uwe (52)',
                meta: 'Kommentar e',
                de: 'Ganz ehrlich, mir bereiten die Wildschweine an unserem Stadtrand viel größere Sorgen. Erst letzte Woche hat eine ganze Rotte unseren Schrebergarten und den Rasen des örtlichen Sportvereins komplett umgegraben. Da bräuchte die Gemeinde endlich höhere Zäune entlang der Kleingartenanlage.',
                marks: [
                  ['mir bereiten die Wildschweine an unserem Stadtrand viel größere Sorgen', 'trap'],
                  ['höhere Zäune entlang der Kleingartenanlage', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Dr. Karim (37)',
                meta: 'Kommentar f',
                de: 'Viele politische Forderungen nach einer pauschalen Lockerung des europäischen Artenschutzes gehen am Kern vorbei. Schon das heute geltende Naturschutzrecht sieht ausdrücklich vor, dass Behörden einzelne auffällige Tiere gezielt entnehmen dürfen, sobald diese wiederholt fachgerecht aufgestellte Schutzzäune überwinden. Statt Gesetze auszuhöhlen, müssten die zuständigen Ämter bestehende Verfahren nur zügiger anwenden.',
                marks: [
                  ['Schon das heute geltende Naturschutzrecht sieht ausdrücklich vor, dass Behörden einzelne auffällige Tiere gezielt entnehmen dürfen', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Petra (64)',
                meta: 'Kommentar g',
                de: 'Auf meinen geführten Wochenendwanderungen spüre ich, wie viel Angst schlicht aus Unwissen entsteht. Ich plädiere dafür, an allen wichtigen Wanderparkplätzen gut sichtbare Informationstafeln aufzustellen und schon in der Schule sachlich zu vermitteln, wie man sich richtig verhält, wenn man einem Wolf oder einem Herdenschutzhund begegnet.',
                marks: [
                  ['an allen wichtigen Wanderparkplätzen gut sichtbare Informationstafeln aufzustellen und schon in der Schule sachlich zu vermitteln, wie man sich richtig verhält', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Sven (49)',
                meta: 'Kommentar h',
                de: 'Bei uns an der Nordseeküste geht es nicht bloß um Romantik oder Landwirtschaft, sondern um schlichte Sicherheit. Unsere Schafherden trampeln den Boden auf den Deichen fest und halten das Gras kurz, damit schwere Sturmfluten keine Löcher reißen. Wenn Schäfereien wegen wiederholter Wolfsrisse aufgeben, gerät langfristig sogar der gesamte Küstenschutz ins Wanken.',
                marks: [
                  ['Unsere Schafherden trampeln den Boden auf den Deichen fest', 'clue'],
                  ['Wenn Schäfereien wegen wiederholter Wolfsrisse aufgeben, gerät langfristig sogar der gesamte Küstenschutz ins Wanken', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer verlangt finanzielle Hilfen, die neben Zaunmaterial auch den laufenden Arbeitsaufwand der Schäfer vergüten?',
            options: [
              { key: 'a', label: 'a', text: 'Anika' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Lukas' },
              { key: 'e', label: 'e', text: 'Uwe' },
              { key: 'f', label: 'f', text: 'Dr. Karim' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Sven' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Schäferei-Doppelung (c vs. h)',
              en: 'Shared-topic split (shepherds)',
              ne: 'भेडापालकका फरक तर्क छुट्याउने',
            },
            evidence: 'Wir stehen jede Woche fünfzehn zusätzliche Stunden auf der Weide, um Netze umzusetzen und Stromleitungen freizumähen. Ohne laufende Pauschalen für diesen enormen Arbeitsaufwand geben immer mehr kleine Herden auf.',
            explain: {
              en: 'Both Meike (c) and Sven (h) worry about sheep farms quitting, but Meike specifically asks for ongoing payments covering the 15 extra weekly hours of fence labor.',
              ne: 'Meike र Sven दुवैले भेडापालक घट्ने चिन्ता गर्छन्, तर तारबार सार्ने र घाँस काट्ने दैनिक श्रमको नियमित भत्ता माग्ने Meike (c) हुन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer warnt, dass das Verschwinden von Schafherden den Hochwasserschutz an Küstendeichen bedroht?',
            options: [
              { key: 'a', label: 'a', text: 'Anika' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Lukas' },
              { key: 'e', label: 'e', text: 'Uwe' },
              { key: 'f', label: 'f', text: 'Dr. Karim' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Sven' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Sicherheits-Folge-Zuordnung',
              en: 'Specific-consequence match',
              ne: 'विशेष परिणाम पहिचान',
            },
            evidence: 'Unsere Schafherden trampeln den Boden auf den Deichen fest und halten das Gras kurz, damit schwere Sturmfluten keine Löcher reißen. Wenn Schäfereien wegen wiederholter Wolfsrisse aufgeben, gerät langfristig sogar der gesamte Küstenschutz ins Wanken.',
            explain: {
              en: 'Sven (h) explains that grazing sheep compact coastal dikes against storm surges, so losing sheep farms threatens flood protection along the North Sea.',
              ne: 'भेडाको बथानले समुद्री तटबन्धको माटो थिचेर बलियो बनाउने भएकाले भेडापालन हराए बाढी सुरक्षा नै खतरामा पर्ने कुरा Sven (h) ले उठाएका छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer freut sich über Wölfe im Revier, weil junge Laubbäume dadurch besser natürlich nachwachsen?',
            options: [
              { key: 'a', label: 'a', text: 'Anika' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Lukas' },
              { key: 'e', label: 'e', text: 'Uwe' },
              { key: 'f', label: 'f', text: 'Dr. Karim' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Sven' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wald-Stichwort-Split (a vs. d)',
              en: 'Forest-keyword split',
              ne: 'जंगल प्रसंग छुट्याउने जाल',
            },
            evidence: 'Seit bei uns wieder ein Rudel streift, bleibt das Wild ständig in Bewegung, und unser klimastabiler Mischwald wächst ganz ohne teure Plastikschutzhüllen nach.',
            explain: {
              en: 'Forester Anika (a) welcomes wolves because they keep deer moving, letting young oaks and beeches regenerate without plastic tree guards.',
              ne: 'वन प्राविधिक Anika (a) ले ब्वाँसो आएपछि मृग एउटै ठाउँमा नअल्झिँदा साना बिरुवा प्राकृतिक रूपमै हुर्केको बताउँछिन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass bereits heutige Gesetze ein gezieltes Vorgehen gegen auffällige Einzeltiere erlauben?',
            options: [
              { key: 'a', label: 'a', text: 'Anika' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Lukas' },
              { key: 'e', label: 'e', text: 'Uwe' },
              { key: 'f', label: 'f', text: 'Dr. Karim' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Sven' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Zaun-Stichwort-Split (c vs. e vs. f)',
              en: 'Fence-keyword split',
              ne: 'तारबार शब्द तीन ठाउँ आउने जाल',
            },
            evidence: 'Schon das heute geltende Naturschutzrecht sieht ausdrücklich vor, dass Behörden einzelne auffällige Tiere gezielt entnehmen dürfen, sobald diese wiederholt fachgerecht aufgestellte Schutzzäune überwinden.',
            explain: {
              en: 'Dr. Karim (f) argues that current conservation law already lets authorities remove individual repeat fence-jumpers without weakening EU protection rules.',
              ne: 'Dr. Karim (f) ले हालकै कानुनले बारम्बार तार नाघ्ने निश्चित ब्वाँसोलाई हटाउने अधिकार दिइसकेकाले कानुन खुकुलो पार्न नपर्ने तर्क गर्छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer widerlegt dramatische Medienberichte anhand einer friedlichen persönlichen Begegnung im Wald?',
            options: [
              { key: 'a', label: 'a', text: 'Anika' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Lukas' },
              { key: 'e', label: 'e', text: 'Uwe' },
              { key: 'f', label: 'f', text: 'Dr. Karim' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Sven' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Konkretes-Erlebnis-Suche',
              en: 'Personal-encounter match',
              ne: 'व्यक्तिगत अनुभव पहिचान',
            },
            evidence: 'Vor zwei Monaten bin ich bei einer frühen Fototour in Brandenburg selbst einem einzelnen Wolf begegnet: Er blieb zwanzig Sekunden lang ruhig am Waldrand stehen, musterte mich kurz und trabte dann völlig lautlos zurück zwischen die Kiefern.',
            explain: {
              en: 'Lukas (d) shakes his head at sensational headlines and recounts a calm 20-second encounter with a lone wolf that quietly trotted back into the pines.',
              ne: 'सनसनीपूर्ण समाचारको खण्डन गर्दै जंगलमा एक्लो ब्वाँसो शान्तसँग हेरेर आफैँ फर्केको व्यक्तिगत अनुभव Lukas (d) ले सुनाएका छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer empfiehlt Infotafeln an Ausflugszielen und Aufklärung in Schulen über das richtige Verhalten?',
            options: [
              { key: 'a', label: 'a', text: 'Anika' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Lukas' },
              { key: 'e', label: 'e', text: 'Uwe' },
              { key: 'f', label: 'f', text: 'Dr. Karim' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Sven' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Falle (Uwe e)',
              en: 'Off-topic distractor check (wild boars)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'an allen wichtigen Wanderparkplätzen gut sichtbare Informationstafeln aufzustellen und schon in der Schule sachlich zu vermitteln, wie man sich richtig verhält, wenn man einem Wolf oder einem Herdenschutzhund begegnet.',
            explain: {
              en: 'Petra (g) wants visible information boards at trailhead car parks and calm school education on safe behavior. (Uwe e is the unused distractor about wild boars digging up gardens.)',
              ne: 'Petra (g) ले पदमार्गका पार्किङमा सूचना पाटी र स्कुलमा सही व्यवहार सिकाउन सुझाएकी छन्। (Uwe e जंगली बँदेलबारे भएकाले बाँकी रहने जाल हो।)',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Überschriften (3 Paragrafen · a–h · 28–30)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Überschriften',
        suggestedMin: 11,
        directionsDe:
          'Sie lesen Auszüge aus der Vermittlungs- und Schutzordnung eines städtischen Tierheims. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Vermittlungs- und Schutzordnung des Städtischen Tierheims (Auszug)',
            subhead: 'Verbindliche Bestimmungen für Interessierte, Adoptierende und ehrenamtliche Helferinnen und Helfer',
            paragraphs: [
              {
                de: '(28) · Tiere werden ausschließlich an volljährige Personen mit gültigem Ausweisdokument und festem Wohnsitz im Einzugsgebiet vermittelt. Mieterinnen und Mieter haben vor der Übergabe eine schriftliche Genehmigung der Hausverwaltung zur Tierhaltung vorzulegen. Bei Hunden sind zudem mindestens zwei begleitete Kennenlerntermine verpflichtend, bevor ein rechtsverbindlicher Schutzvertrag unterzeichnet wird; eine spätere Weitergabe des Tieres an Dritte ohne vorherige schriftliche Zustimmung des Tierheims ist ausdrücklich untersagt.',
                marks: [
                  ['ausschließlich an volljährige Personen mit gültigem Ausweisdokument', 'answer'],
                  ['eine schriftliche Genehmigung der Hausverwaltung zur Tierhaltung vorzulegen', 'answer'],
                  ['ein rechtsverbindlicher Schutzvertrag unterzeichnet wird', 'answer'],
                  ['eine spätere Weitergabe des Tieres an Dritte ohne vorherige schriftliche Zustimmung des Tierheims ist ausdrücklich untersagt', 'clue'],
                ],
              },
              {
                de: '(29) · Bei der Übernahme eines Tieres wird eine nach Tierart gestaffelte Schutzgebühr erhoben, die anteilig die entstandenen Ausgaben für Grundimmunisierung, tierärztliche Eingangsuntersuchung, Kastration sowie die elektronische Mikrochip-Kennzeichnung abdeckt; sie stellt keinen gewerblichen Kaufpreis dar. Sollte eine Haltung trotz sorgfältiger Beratung aus schwerwiegenden Gründen scheitern, verpflichtet sich das Tierheim zur jederzeitigen Rücknahme des Tieres. Eine anteilige Rückzahlung der Schutzgebühr ist nach Ablauf von vier Wochen ausgeschlossen.',
                marks: [
                  ['eine nach Tierart gestaffelte Schutzgebühr erhoben', 'answer'],
                  ['Grundimmunisierung, tierärztliche Eingangsuntersuchung, Kastration sowie die elektronische Mikrochip-Kennzeichnung', 'answer'],
                  ['zur jederzeitigen Rücknahme des Tieres', 'answer'],
                  ['Rückzahlung der Schutzgebühr ist nach Ablauf von vier Wochen ausgeschlossen', 'clue'],
                ],
              },
              {
                de: '(30) · Wer Hunde aus dem Tierheim regelmäßig ehrenamtlich ausführen möchte, muss das achtzehnte Lebensjahr vollendet haben und zuvor eine zweistündige theoretische sowie praktische Einweisung durch unsere Tierpflege absolvieren. Während des gesamten Spaziergangs gilt ausnahmslos Leinenpflicht; das Füttern mitgebrachter Leckerlis ohne ausdrückliche Freigabe durch das Fachpersonal sowie das Betreten fremder Hundewiesen sind zur Vermeidung von Unfällen und Unverträglichkeiten strikt untersagt.',
                marks: [
                  ['Hunde aus dem Tierheim regelmäßig ehrenamtlich ausführen möchte', 'clue'],
                  ['zweistündige theoretische sowie praktische Einweisung durch unsere Tierpflege absolvieren', 'answer'],
                  ['gilt ausnahmslos Leinenpflicht', 'answer'],
                  ['Füttern mitgebrachter Leckerlis', 'trap'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Öffnungszeiten der Fundtierstelle und Meldung entlaufener Haustiere' },
              { key: 'b', de: 'Schutzgebühr, medizinische Grundversorgung und Rücknahmeregelung' },
              { key: 'c', de: 'Zulassung gewerblicher Hundezüchter und privater Tierpensionen' },
              { key: 'd', de: 'Übernahme laufender Tierarztkosten nach Unfällen im neuen Zuhause' },
              { key: 'e', de: 'Sachspenden von Hundefutter und Entsorgung von Verpackungen' },
              { key: 'f', de: 'Voraussetzungen für die Adoption und vertragliche Pflichten' },
              { key: 'g', de: 'Einweisung und Sicherheitsvorschriften für ehrenamtliche Auslaufhelfer' },
              { key: 'h', de: 'Steuerliche Absetzbarkeit von Tierpatenschaften und Geldspenden' },
            ],
          },
        ],
        questions: [
          {
            num: 28,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (28)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'ausschließlich an volljährige Personen mit gültigem Ausweisdokument ... eine schriftliche Genehmigung der Hausverwaltung ... ein rechtsverbindlicher Schutzvertrag unterzeichnet wird',
            explain: {
              en: 'Paragraph (28) specifies who can adopt (18+, ID, landlord consent, two meet-and-greets) plus binding contract duties (no passing the pet on to third parties) — exactly heading f.',
              ne: 'अनुच्छेद (28) ले पाल्तु जनावर एडप्ट गर्ने सर्त (१८+, परिचयपत्र, घरबेटीको सहमति) र करारको दायित्व बताउँछ, जुन शीर्षक f सँग ठ्याक्कै मिल्छ।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (29)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Einzelwort-Falle („Tierarztkosten“)',
              en: 'Single-word trap (vet costs)',
              ne: 'एउटा शब्दमा झुक्किने जाल (उपचार खर्च)',
            },
            evidence: 'eine nach Tierart gestaffelte Schutzgebühr erhoben ... Grundimmunisierung, tierärztliche Eingangsuntersuchung, Kastration sowie die elektronische Mikrochip-Kennzeichnung ... zur jederzeitigen Rücknahme des Tieres.',
            explain: {
              en: 'Paragraph (29) covers all three parts of heading b: adoption fee (“Schutzgebühr”), basic vet care (shots, neutering, microchip), and return policy. Heading d invents future accident vet bills.',
              ne: 'अनुच्छेद (29) ले संरक्षण शुल्क, खोप-माइक्रोचिप जस्तो आधारभूत उपचार र फिर्ता लिने नियम तीनै समेट्छ (शीर्षक b)। शीर्षक d मा भविष्यको दुर्घटना खर्च भनिएको छ जुन पाठमा छैन।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (30)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Nebendetail-Falle („Leckerlis / Futter“)',
              en: 'Side-detail trap (treats vs. donations)',
              ne: 'सानो विवरण (खाना) मा झुक्किने जाल',
            },
            evidence: 'Hunde aus dem Tierheim regelmäßig ehrenamtlich ausführen möchte ... zweistündige theoretische sowie praktische Einweisung ... gilt ausnahmslos Leinenpflicht',
            explain: {
              en: 'Paragraph (30) regulates volunteer dog walkers: 2-hour induction, strict leash rule, no unapproved treats, and no foreign dog parks — matching heading g. Heading e twists “Leckerlis” into food donations.',
              ne: 'अनुच्छेद (30) ले स्वयंसेवी कुकुर घुमाउनेको २ घण्टे अभिमुखीकरण र सुरक्षा नियम (पट्टा अनिवार्य, अनुमतिबिना खानेकुरा निषेध) बताउँछ, जुन शीर्षक g सँग मिल्छ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (75 Minuten · 2 Aufgaben · 100 Punkte)
  // ===========================================================================
  schreiben: {
    minutes: 75,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Forumsbeitrag (Erörterung) · ~150 Wörter · 60 Punkte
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
          'Sie schreiben einen Forumsbeitrag für ein Online-Magazin zum Thema „Haustiere in der Großstadt – tiergerecht oder ein Problem im engen Wohnraum?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zur Haltung von Haustieren in Großstadtwohnungen.',
            en: 'State your own opinion on keeping pets in big-city apartments.',
            ne: 'ठूलो सहरको सानो फ्ल्याटमा पाल्तु जनावर पाल्नेबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum immer mehr Menschen in der Stadt ein Haustier halten.',
            en: 'Give reasons why more and more city residents keep a pet.',
            ne: 'सहरमा बस्ने धेरै मान्छेले किन पाल्तु जनावर पाल्न थालेका छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie Bedingungen oder Möglichkeiten für eine verantwortungsvolle und artgerechte Tierhaltung in der Stadt.',
            en: 'Name conditions or ways to keep pets responsibly and humanely in a city.',
            ne: 'सहरमा जिम्मेवार र जनावरमैत्री तरिकाले पाल्नका लागि चाहिने सर्त वा उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser verantwortungsvollen Haltung für Mensch und Tier.',
            en: 'Explain the benefits of responsible pet keeping for both humans and animals.',
            ne: 'जिम्मेवार तरिकाले पाल्दा मान्छे र जनावर दुवैलाई हुने फाइदाहरू लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points developed with concrete examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph structure with smooth B2 connectors (“Einerseits … andererseits”, “Damit … jedoch”, “Während …”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Damit … jedoch”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“dass”, “sodass”, “ob”, “während”), clean case endings, and accurate passive or modal constructions.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied B2 animal-welfare vocabulary (“artgerecht”, “Rahmenbedingungen”, “Sachkundenachweis”, “Tagesstrukturen”) instead of repeating “gut / Leute / Tier”.',
            ne: '“gut / Leute / Tier” नदोहोर्‍याई “artgerecht”, “Rahmenbedingungen”, “Sachkundenachweis” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über Haustiere in der Großstadt bin ich der Überzeugung, dass eine Haltung in engen Wohnungen nur unter strengen, verantwortungsvollen Bedingungen vertretbar ist. Ein Tier ist schließlich kein Dekorationsobjekt, sondern ein Lebewesen mit klaren Bedürfnissen nach Bewegung und Nähe.

Dass dennoch immer mehr Großstädterinnen und Großstädter Hunde oder Katzen aufnehmen, hat nachvollziehbare Gründe. Einerseits wächst in anonymen Mietshäusern das Gefühl von Einsamkeit, sodass ein Haustier emotionale Wärme und feste Tagesstrukturen schenkt; andererseits wünschen sich viele Familien, dass ihre Kinder trotz Asphalt und Bildschirmen täglich Verantwortung für ein anderes Wesen übernehmen.

Damit das Zusammenleben gelingt, müssen jedoch verlässliche Rahmenbedingungen geschaffen werden. Zukünftige Halterinnen sollten schon vor der Anschaffung ehrlich prüfen, ob Arbeitszeiten, Urlaubsbetreuung und Tierarztkosten abgedeckt sind, die Wohnung artgerecht mit Kletterflächen oder Schutznetzen ausstatten und bei Hunden feste Auslaufzeiten sowie einen Sachkundenachweis einplanen.

Der große Vorteil einer derart gut durchdachten Haltung liegt auf beiden Seiten: Während die Tiere gesund, ausgelastet und stressfrei aufwachsen, profitieren die Menschen von mehr Bewegung an der frischen Luft, geringerer Stressbelastung und lebendigen Gesprächen im Park. Zusammenfassend entscheidet nicht die Postleitzahl über Tierwohl, sondern die tägliche Fürsorge.`,
          marks: [
            ['bin ich der Überzeugung, dass eine Haltung in engen Wohnungen nur unter strengen, verantwortungsvollen Bedingungen vertretbar ist', 'answer'],
            ['Einerseits wächst in anonymen Mietshäusern das Gefühl von Einsamkeit', 'answer'],
            ['andererseits wünschen sich viele Familien, dass ihre Kinder trotz Asphalt und Bildschirmen täglich Verantwortung für ein anderes Wesen übernehmen', 'answer'],
            ['Damit das Zusammenleben gelingt, müssen jedoch verlässliche Rahmenbedingungen geschaffen werden', 'clue'],
            ['ob Arbeitszeiten, Urlaubsbetreuung und Tierarztkosten abgedeckt sind, die Wohnung artgerecht mit Kletterflächen oder Schutznetzen ausstatten und bei Hunden feste Auslaufzeiten sowie einen Sachkundenachweis einplanen', 'answer'],
            ['Während die Tiere gesund, ausgelastet und stressfrei aufwachsen, profitieren die Menschen von mehr Bewegung an der frischen Luft, geringerer Stressbelastung und lebendigen Gesprächen im Park', 'answer'],
            ['Zusammenfassend entscheidet nicht die Postleitzahl über Tierwohl, sondern die tägliche Fürsorge', 'clue'],
          ],
          why: {
            en: '184 words. Dedicates one focused paragraph to each of the 4 bullets, weaves smooth B2 connectors (“Einerseits … andererseits”, “Damit … jedoch”, “Während …”, “Zusammenfassend”) with sharp topic vocabulary (“artgerecht”, “Sachkundenachweis”, “Tagesstrukturen”), and ends with a memorable takeaway.',
            ne: '१८४ शब्द। चारै बुँदालाई एक-एक स्पष्ट अनुच्छेद दिइएको छ, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक तथा सटीक शब्दावलीले लेखलाई प्रभावशाली बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es gut, wenn Menschen in der Stadt ein Haustier haben, aber manchmal ist die Wohnung wirklich zu klein. Viele Leute kaufen heute einen Hund oder eine Katze, weil sie allein wohnen und traurig sind. Manche Kinder wollen auch gern ein Tier zum Spielen haben.

Man muss aber gut auf das Tier aufpassen. Zum Beispiel sollte man jeden Tag spazieren gehen und gutes Futter kaufen. Das ist sehr gut, weil das Tier dann gesund bleibt und die Leute mehr Sport machen. Ich hoffe, alle Menschen kümmern sich gut um ihre Tiere.`,
          marks: [
            ['Ich finde es gut', 'trap'],
            ['weil sie allein wohnen und traurig sind', 'clue'],
            ['Man muss aber gut auf das Tier aufpassen', 'trap'],
            ['Das ist sehr gut, weil das Tier dann gesund bleibt und die Leute mehr Sport machen', 'trap'],
          ],
          why: {
            en: 'Only 92 words (well below the 150-word B2 expectation), repeats basic words (“gut”, “Leute”, “Tier”), keeps bullets 3 and 4 very thin and generic, and relies on simple “weil / aber” clauses instead of varied B2 linkers.',
            ne: 'जम्मा ९२ शब्द मात्र छ (१५० को B2 लक्ष्यभन्दा धेरै कम), “gut / Leute / Tier” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य संरचना B1 तहभन्दा माथि उठेको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Assign ~40–45 words to each bullet upfront so you comfortably reach 165–185 words without leaving any point underdeveloped.',
            ne: 'सुरुमै हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा अधुरो नछोडी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade connectors', ne: '२. B2 संयोजक थप्नुहोस्' },
            en: 'Swap flat “und / aber / weil” strings for “Einerseits … andererseits”, “Damit … jedoch”, “Während …”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Einerseits … andererseits”, “Damit … jedoch”, “Während …” र “Zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Audit endings', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Use your final 5 minutes to count words (>150), check verb-final order in every subordinate clause, and verify noun capitalization.',
            ne: 'अन्तिम ५ मिनेटमा शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Nachricht (Scrambled Cards) · ~100w · 40 Pts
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
          'Sie wohnen in einem Mehrfamilienhaus, dessen großer Innenhof bislang fast vollständig mit grauen Betonplatten versiegelt ist und sich im Sommer stark aufheizt. Gemeinsam mit mehreren Nachbarinnen und Nachbarn möchten Sie einen Teil des Hofs auf eigene Initiative in eine insektenfreundliche Blühwiese umgestalten. Schreiben Sie eine formelle E-Mail an Ihre Hausverwaltung (Frau Petra Sommer). Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine Rückmeldung und einen kurzen Besichtigungstermin im Hof.',
            en: 'Politely ask for feedback and a brief on-site walk-through in the courtyard. (Scrambled — put this 4th, right before signing off!)',
            ne: 'शिष्टतापूर्वक जवाफ र आँगन हेर्ने छोटो भेटको समय माग्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie konkrete Vorschläge zur Umsetzung, zur Pflegeaufteilung unter den Mietern und zu möglichen städtischen Fördermitteln.',
            en: 'Give concrete ideas for carrying it out, sharing maintenance among tenants, and city grants. (Put this 3rd, after explaining the reasons!)',
            ne: 'कसरी बनाउने, भाडावालाले कसरी हेरचाह बाँड्ने र नगरको अनुदानबारे ठोस प्रस्ताव राख्नुहोस्। (कारण बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (Vorschlag zur Umgestaltung des betonierten Innenhofs).',
            en: 'State why you are writing (proposal to green the paved courtyard). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य विषय (सिमेन्टको आँगन हरियाली बनाउने प्रस्ताव) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie die Gründe und Vorteile für das Sommerklima, das Wohnumfeld und die Artenvielfalt.',
            en: 'Explain the reasons and benefits for summer cooling, neighborhood living, and biodiversity. (Put this 2nd, right after the occasion!)',
            ne: 'गर्मी घटाउने, बसोबासको वातावरण र जैविक विविधतामा हुने फाइदा तथा कारण लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards answered clearly with realistic courtyard details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, कारण/फाइदा, ठोस योजना, भेटको अनुरोध) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass → Gründe/Vorteile → konkreter Vorschlag → Bitte um Termin → Grußformel) using polite Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → विषय → कारण → ठोस प्रस्ताव → समय अनुरोध → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and accurate word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal housing & nature vocabulary (“Mietparteien”, “Entsiegelung”, “Mikroklima”, “heimische Blühwiese”, “Besichtigungstermin”).',
            ne: 'औपचारिक आवास र प्रकृति शब्दावली (“Mietparteien”, “Entsiegelung”, “Mikroklima”, “Besichtigungstermin”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Vorschlag zur insektenfreundlichen Begrünung des Innenhofs (Lindenstraße 14)

Sehr geehrte Frau Sommer,

im Namen mehrerer Mietparteien unseres Hauses wende ich mich heute mit einem Vorschlag zur Umgestaltung unseres betonierten Innenhofs an Sie.

Bislang besteht der Hof fast vollständig aus grauen Platten, die sich im Sommer stark aufheizen und kaum Lebensraum für Vögel oder Wildbienen bieten. Eine teilweise Entsiegelung würde nicht nur das Mikroklima spürbar verbessern, sondern auch das nachbarschaftliche Miteinander stärken.

Wir würden Ihnen daher vorschlagen, entlang der Südseite etwa zwanzig Quadratmeter als heimische Blühwiese anzulegen. Eine feste Gruppe aus sechs Haushalten übernähme das Gießen sowie die zweimal jährliche Pflege vollständig ehrenamtlich; zudem fördert die Stadt entsprechende Entsiegelungsprojekte finanziell.

Für eine kurze Rückmeldung und einen gemeinsamen Besichtigungstermin im Hof wäre ich Ihnen sehr dankbar.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Vorschlag zur insektenfreundlichen Begrünung des Innenhofs (Lindenstraße 14)', 'clue'],
            ['im Namen mehrerer Mietparteien unseres Hauses wende ich mich heute mit einem Vorschlag zur Umgestaltung unseres betonierten Innenhofs an Sie', 'answer'],
            ['die sich im Sommer stark aufheizen und kaum Lebensraum für Vögel oder Wildbienen bieten. Eine teilweise Entsiegelung würde nicht nur das Mikroklima spürbar verbessern, sondern auch das nachbarschaftliche Miteinander stärken', 'answer'],
            ['Wir würden Ihnen daher vorschlagen, entlang der Südseite etwa zwanzig Quadratmeter als heimische Blühwiese anzulegen. Eine feste Gruppe aus sechs Haushalten übernähme das Gießen sowie die zweimal jährliche Pflege vollständig ehrenamtlich; zudem fördert die Stadt entsprechende Entsiegelungsprojekte finanziell', 'answer'],
            ['Für eine kurze Rückmeldung und einen gemeinsamen Besichtigungstermin im Hof wäre ich Ihnen sehr dankbar', 'answer'],
          ],
          why: {
            en: '130 words. Reorders the 4 scrambled cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), uses a crisp subject line and polite Konjunktiv II (“würde … verbessern”, “würden Ihnen daher vorschlagen”, “übernähme”, “wäre ich Ihnen sehr dankbar”), and gives exact details (20 m², 6 volunteer households, city funding).',
            ne: '१३० शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र शिष्ट Konjunktiv II को प्रयोग छ, र २० वर्ग मिटर क्षेत्र, ६ परिवारको हेरचाह तथा नगर अनुदानको ठोस योजना छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Sommer,

bitte antworten Sie mir schnell wegen einem Termin. Wir wollen im Hof einfach Blumen pflanzen und die Betonplatten wegmachen. Ich schreibe Ihnen wegen unserem hässlichen Innenhof. Im Sommer ist es dort nämlich viel zu heiß und es gibt keine Bienen. Sie müssen das unbedingt erlauben, weil alle Mieter das schön finden.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Sommer', 'trap'],
            ['bitte antworten Sie mir schnell wegen einem Termin', 'trap'],
            ['Ich schreibe Ihnen wegen unserem hässlichen Innenhof', 'clue'],
            ['Sie müssen das unbedingt erlauben', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 57 words (dangerously close to the 50-word zero-point cutoff!). Blindly copies the scrambled card order (demanding a meeting before naming the topic), uses casual “Hallo / Liebe Grüße”, sounds aggressive (“Sie müssen …”, “hässlichen”), misses the maintenance/grant plan, and uses colloquial dative after “wegen”.',
            ne: 'जम्मा ५७ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा विषय नबताउँदै भेट मागिएको छ, “Hallo / Liebe Grüße” अनौपचारिक छ, “Sie müssen” आदेशात्मक सुनिन्छ, र हेरचाह तथा अनुदानको योजना छुटेको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Reorder cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 scrambled cards before writing: 1 Occasion → 2 Reasons/Benefits → 3 Concrete plan → 4 Polite reply/meeting request.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम लेख्नुहोस्: १ विषय → २ कारण र फाइदा → ३ ठोस योजना → ४ शिष्ट भेट अनुरोध।',
          },
          {
            label: { en: '2. Sound cooperative', ne: '२. सहयोगात्मक भाषा चलाउनुहोस्' },
            en: 'Property managers care about upkeep and cost — show voluntary tenant maintenance and municipal grants using polite Konjunktiv II.',
            ne: 'घर व्यवस्थापनलाई खर्च र हेरचाहको चिन्ता हुन्छ — भाडावालाको स्वयंसेवी हेरचाह र नगर अनुदानबारे शिष्ट Konjunktiv II मा प्रस्ताव राख्नुहोस्।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Verify “Betreff:”, “Sehr geehrte Frau …,” + lowercase opening word, consistent “Sie / Ihnen”, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,” पछि सानो अक्षर, शुद्ध “Sie / Ihnen” र “Mit freundlichen Grüßen” + पूरा नाम जाँच्नुहोस्।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 4 · SPRECHEN (15 Minuten Vorbereitung · 2 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag halten (15 min prep · ~4 min talk + Q&A)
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
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum gewählten Thema. Beschreiben Sie verschiedene Möglichkeiten, stellen Sie eine Option genauer dar, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden.',
        promptTitle: 'Thema: Artenvielfalt im Alltag schützen',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, wie einzelne Menschen im Alltag zur Artenvielfalt beitragen können.',
            cue: 'Wildblumen auf dem Balkon · bewusster Einkauf · regionale Schutzprojekte · Naturbildung',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (konkrete Umsetzung, Aufwand, Kosten und Nutzen für die Natur).',
            cue: 'Fokus: heimische Wildblumen und Kräuter auf dem Balkon oder der Fensterbank',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (günstig, sofort umsetzbar, Nahrungsinseln) … andererseits (ersetzt keine Agrar- und Flächenpolitik)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Was kann man denn im Alltag konkret tun, wenn man gar keinen eigenen Balkon hat und nur wenig Zeit neben der Arbeit findet?',
            en: 'Thanks for your vivid talk! What can someone realistically do in everyday life if they don’t have a balcony at all and have very little free time outside work?',
            ne: 'तपाईंको राम्रो प्रस्तुतिको लागि धन्यवाद! आफ्नै बाल्कोनी नभएको र कामबाहेक थोरै मात्र समय हुने मान्छेले दैनिक जीवनमा के गर्न सक्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Manche Kritiker sagen, ein paar Blumenkästen auf dem Balkon seien bloß ein Tropfen auf den heißen Stein gegenüber der industriellen Landwirtschaft. Wie sehen Sie dieses Verhältnis zwischen persönlichem Handeln und Politik?',
            en: 'Some critics say a few flower boxes on a balcony are just a drop in the ocean compared to industrial farming. How do you see that balance between personal action and politics?',
            ne: 'कोही आलोचकहरू औद्योगिक खेतीको तुलनामा बाल्कोनीका दुई-चार गमला समुद्रमा एक थोपा मात्र हुन् भन्छन्। व्यक्तिगत पहल र राजनीतिक कदमको सम्बन्धलाई तपाईं कसरी हेर्नुहुन्छ?',
          },
          {
            speaker: 'Prüfer (Herr Baumann)',
            gender: 'male',
            de: 'Haben Sie im Vergleich zwischen Ihrem Heimatland Nepal und Deutschland Unterschiede festgestellt, wie die Menschen im Alltag über Artenschutz sprechen?',
            en: 'Comparing your home country Nepal and Germany, have you noticed differences in how people talk about protecting species in everyday life?',
            ne: 'आफ्नो देश नेपाल र जर्मनी तुलना गर्दा दैनिक जीवनमा जैविक विविधता संरक्षणबारे मान्छेको सोचमा केही फरक देख्नुभएको छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem heutigen Vortrag möchte ich das Thema „Artenvielfalt im Alltag schützen“ näher beleuchten. Viele Menschen denken bei Artenschutz zuerst an ferne Regenwälder, doch auch direkt vor unserer Haustür gibt es ganz unterschiedliche Wege zum Mitmachen: Man kann heimische Wildblumen auf dem Balkon säen, beim Einkaufen bewusst regionale Bio-Produkte ohne Spritzmittel wählen, sich ehrenamtlich in regionalen Schutzprojekten engagieren oder durch Naturbildung schon Kinder für Tiere und Pflanzen begeistern.',
            marks: [
              ['In meinem heutigen Vortrag möchte ich das Thema', 'clue'],
              ['heimische Wildblumen auf dem Balkon säen, beim Einkaufen bewusst regionale Bio-Produkte ohne Spritzmittel wählen, sich ehrenamtlich in regionalen Schutzprojekten engagieren oder durch Naturbildung schon Kinder für Tiere und Pflanzen begeistern', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Besonders genau vorstellen möchte ich die erste Möglichkeit, nämlich die naturnahe Bepflanzung von Balkon oder Fensterbank. Dafür braucht man weder einen großen Garten noch viel Geld: Entscheidend ist, torffreie Erde zu verwenden und ungefüllte heimische Blüten wie Thymian, Lavendel, Salbei und Glockenblumen zu kombinieren, damit Wildbienen und Schwebfliegen tatsächlich an den Nektar gelangen. Ergänzt durch eine flache Wasserschale mit kleinen Steinen als Landeplatz und den völligen Verzicht auf chemische Spritzmittel entsteht innerhalb weniger Wochen eine wertvolle kleine Tankstelle mitten im Häusermeer.',
            marks: [
              ['Besonders genau vorstellen möchte ich die erste Möglichkeit', 'clue'],
              ['torffreie Erde zu verwenden und ungefüllte heimische Blüten wie Thymian, Lavendel, Salbei und Glockenblumen zu kombinieren', 'answer'],
              ['eine flache Wasserschale mit kleinen Steinen als Landeplatz und den völligen Verzicht auf chemische Spritzmittel', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Methode. Ein großer Vorteil besteht darin, dass fast jeder Haushalt sofort und mit geringen Kosten beginnen kann und viele kleine Balkone zusammen wichtige Trittsteine zwischen Parks bilden. Außerdem erleben Familien und Nachbarn ganz unmittelbar, wie schnell das Summen zurückkehrt. Auf der anderen Seite muss man realistisch bleiben: Ein paar Quadratmeter auf dem Balkon allein können den Verlust ganzer Wiesen oder den Einsatz von Pestiziden in der Landwirtschaft natürlich nicht ausgleichen. Zusammenfassend ist der naturnahe Balkon ein wunderbarer Einstieg, der durch bewussten Einkauf und Engagement ergänzt werden sollte. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich nun auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Methode', 'clue'],
              ['dass fast jeder Haushalt sofort und mit geringen Kosten beginnen kann und viele kleine Balkone zusammen wichtige Trittsteine zwischen Parks bilden', 'answer'],
              ['Auf der anderen Seite muss man realistisch bleiben: Ein paar Quadratmeter auf dem Balkon allein können den Verlust ganzer Wiesen oder den Einsatz von Pestiziden in der Landwirtschaft natürlich nicht ausgleichen', 'answer'],
              ['ich freue mich nun auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Was kann man denn im Alltag konkret tun, wenn man gar keinen eigenen Balkon hat und nur wenig Zeit neben der Arbeit findet?',
            marks: [
              ['wenn man gar keinen eigenen Balkon hat und nur wenig Zeit neben der Arbeit findet', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr praxisnahe Frage! Selbst ohne Balkon reicht oft schon ein einzelner Kräuterkasten auf der äußeren Fensterbank, den man nur zweimal pro Woche gießt. Und noch wichtiger ist der wöchentliche Einkauf: Wer beim Supermarktbesuch öfter zu saisonalen Bio-Lebensmitteln greift, unterstützt automatisch Felder ohne chemische Insektengifte – das kostet im Alltag überhaupt keine zusätzliche Zeit.',
            marks: [
              ['Das ist eine sehr praxisnahe Frage', 'clue'],
              ['ein einzelner Kräuterkasten auf der äußeren Fensterbank', 'answer'],
              ['öfter zu saisonalen Bio-Lebensmitteln greift, unterstützt automatisch Felder ohne chemische Insektengifte', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Manche Kritiker sagen, ein paar Blumenkästen auf dem Balkon seien bloß ein Tropfen auf den heißen Stein gegenüber der industriellen Landwirtschaft. Wie sehen Sie dieses Verhältnis zwischen persönlichem Handeln und Politik?',
            marks: [
              ['Verhältnis zwischen persönlichem Handeln und Politik', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Ich sehe darin keinen Widerspruch, sondern zwei notwendige Ebenen. Natürlich brauchen wir strengere politische Rahmenbedingungen für weniger Pestizide, Blühstreifen auf Äckern und einen Stopp der Flächenversiegelung. Aber gerade wenn Millionen Bürgerinnen im eigenen Alltag aktiv werden, wächst das Bewusstsein in der Bevölkerung – und erst dieser sichtbare gesellschaftliche Rückhalt sorgt dafür, dass Politiker mutige Naturschutzgesetze auch tatsächlich durchsetzen.',
            marks: [
              ['Ich sehe darin keinen Widerspruch, sondern zwei notwendige Ebenen', 'clue'],
              ['strengere politische Rahmenbedingungen für weniger Pestizide, Blühstreifen auf Äckern und einen Stopp der Flächenversiegelung', 'answer'],
              ['erst dieser sichtbare gesellschaftliche Rückhalt sorgt dafür, dass Politiker mutige Naturschutzgesetze auch tatsächlich durchsetzen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only crisp keywords during your 15-minute prep — reading full sentences hurts Delivery immediately. Signpost each transition aloud (“Besonders genau vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer both partner and examiner questions with concrete, nuanced points.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे प्रस्तुति अंक तुरुन्त घट्छ। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा ठोस र सन्तुलित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Budget 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword blocks for Teil 1 and reserve 7 minutes for your Teil 2 zoo-debate arguments and compromise.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौताको तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost clearly', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Announce your overview, deep-dive option, pros/cons, and conclusion explicitly so examiners can tick off every requirement effortlessly.',
            ne: 'परिचय, मुख्य विकल्प, फाइदा-बेफाइदा र निष्कर्ष स्पष्ट संकेत शब्दले जोड्नुहोस् ताकि परीक्षकले सजिलै संरचना पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Answer both levels', ne: '३. प्रश्नोत्तरमा गहिराइ दिनुहोस्' },
            en: 'React warmly (“Das ist eine sehr praxisnahe Frage …”) and avoid extreme one-sided answers when examiners challenge you on policy vs. individual action.',
            ne: '“Das ist eine sehr praxisnahe Frage …” बाट सुरु गरेर परीक्षकले चुनौतीपूर्ण प्रश्न सोध्दा एकतर्फी होइन, सन्तुलित २–३ वाक्यमा जवाफ दिनुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (Pro & Kontra · 15m prep · ~5 min debate)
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
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Vertreten Sie Ihren Standpunkt mit überzeugenden Argumenten, gehen Sie direkt auf die Einwände Ihres Partners ein und versuchen Sie am Ende, einen tragfähigen Kompromiss zu finden.',
        promptTitle: 'Streitfrage: Sind klassische Zoos mit exotischen Wildtieren im 21. Jahrhundert noch zeitgemäß?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob klassische Zoos mit exotischen Wildtieren heute noch vertretbar sind oder nicht.',
            cue: 'Meiner Überzeugung nach … / Ich sehe klassische Zoos sehr kritisch …',
          },
          {
            head: '2. Artenschutz & Bildung (Pro)',
            prompt: 'Koordinierte Erhaltungszucht für bedrohte Arten · direkte Tierbegegnung weckt Schutzbereitschaft bei Kindern · Forschung und Spenden.',
            cue: 'Umweltbildung & Artenerhalt',
          },
          {
            head: '3. Tierwohl & Lebensraum (Kontra)',
            prompt: 'Zu kleine Gehege für weit wandernde Arten wie Eisbären oder Elefanten · unpassendes Klima und Verhaltensstörungen · Schutz im natürlichen Lebensraum oft wirksamer.',
            cue: 'Artgerechte Haltung & Würde',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Argumente Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine realistische Zukunftsperspektive.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Aber mal ehrlich: Wenn Stadtkinder wilde Tiere nur noch auf dem Smartphone sehen, verlieren sie doch jede emotionale Verbindung zur Natur und setzen sich später kaum noch für ihren Schutz ein!',
            en: 'Honestly though: if city kids only ever see wild animals on a smartphone, won’t they lose all emotional connection to nature and stop caring about protecting it later?',
            ne: 'तर साँच्चै भन्नुपर्दा, सहरका बच्चाले जंगली जनावर फोनको स्क्रिनमा मात्र देखे भने प्रकृतिप्रतिको भावनात्मक लगाव हराउँदैन र? पछि संरक्षणमा चासो नै नराख्लान् नि!',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und vergiss nicht die erfolgreichen Erhaltungszuchtprogramme: Ohne europäische Zoos wären Tierarten wie das Przewalski-Pferd oder der Wisent heute möglicherweise längst ausgestorben.',
            en: 'And don’t forget successful conservation breeding programs: without European zoos, species like the Przewalski horse or European bison might already be extinct today.',
            ne: 'अनि सफल प्रजनन संरक्षण कार्यक्रम पनि नबिर्सनुहोस्: युरोपेली चिडियाखाना नभएको भए Przewalski घोडा वा Wisent जस्ता प्रजाति आज लोप भइसक्थे होला।',
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Wie sollten umgebaute Artenschutzzentren denn internationale Projekte in Afrika oder Asien finanzieren, wenn die beliebten Großtiere als Publikumsmagnet wegfallen?',
            en: 'How would transformed conservation centers finance international projects in Africa or Asia if crowd-pulling exotic megafauna are no longer on display?',
            ne: 'मान्छे तान्ने ठूला विदेशी जनावर हटाइयो भने परिवर्तित संरक्षण केन्द्रले अफ्रिका वा एसियाका परियोजनाका लागि पैसा कसरी जुटाउलान्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt in die Streitfrage einsteigen. Aus meiner Sicht sind klassische Zoos mit exotischen Großtieren wie Eisbären, Elefanten oder Großkatzen im einundzwanzigsten Jahrhundert nicht mehr zeitgemäß. Diese Tiere legen in freier Wildbahn täglich dutzende Kilometer zurück und entwickeln in engen, klimatisch fremden Gehegen häufig schwere Verhaltensstörungen – das lässt sich mit modernem Tierschutz kaum vereinbaren.',
            marks: [
              ['sind klassische Zoos mit exotischen Großtieren wie Eisbären, Elefanten oder Großkatzen im einundzwanzigsten Jahrhundert nicht mehr zeitgemäß', 'answer'],
              ['entwickeln in engen, klimatisch fremden Gehegen häufig schwere Verhaltensstörungen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Die Kritik an alten Betonkäfigen teile ich völlig, aber ein pauschales Aus für Zoos halte ich für falsch. Viele moderne Einrichtungen leisten heute wichtige Bildungsarbeit: Wenn Stadtkinder erstmals direkt vor einem echten Wildtier stehen, entsteht eine emotionale Bindung, die kein kurzes Video ersetzen kann – und genau das fördert langfristig die Bereitschaft zum Artenschutz.',
            marks: [
              ['Die Kritik an alten Betonkäfigen teile ich völlig, aber', 'clue'],
              ['entsteht eine emotionale Bindung, die kein kurzes Video ersetzen kann', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen wichtigen Punkt an – Naturbegeisterung bei Kindern ist tatsächlich unverzichtbar. Allerdings frage ich mich, welche Botschaft Kinder wirklich mitnehmen, wenn sie einen Eisbären im Hochsommer gelangweilt an einer Glaswand auf und ab laufen sehen. Für echte Naturbildung eignen sich heimische Wildparks mit riesigen Waldgehegen, beeindruckende Dokumentarfilme und moderne virtuelle Erlebniswelten oft viel besser, ohne empfindliche Exoten einzusperren.',
            marks: [
              ['Da sprichst du einen wichtigen Punkt an', 'clue'],
              ['Allerdings frage ich mich, welche Botschaft Kinder wirklich mitnehmen', 'clue'],
              ['heimische Wildparks mit riesigen Waldgehegen, beeindruckende Dokumentarfilme und moderne virtuelle Erlebniswelten', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Bei Eisbären oder Delfinen muss ich dir recht geben, die gehören wirklich nicht in ein Stadtgehege. Trotzdem sollten wir erfolgreiche Erhaltungszuchtprogramme nicht übersehen: Arten wie der europäische Wisent oder das Przewalski-Pferd wurden dank zoologischer Gärten vor dem Aussterben bewahrt und wieder ausgewildert. Und mit den Eintrittsgeldern finanzieren große Zoos auch Schutzgebiete in Afrika und Asien.',
            marks: [
              ['Bei Eisbären oder Delfinen muss ich dir recht geben', 'clue'],
              ['erfolgreiche Erhaltungszuchtprogramme nicht übersehen', 'trap'],
              ['finanzieren große Zoos auch Schutzgebiete in Afrika und Asien', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dieses Argument überzeugt mich teilweise, denn geprüfte Auswilderungsprojekte sind enorm wertvoll. Könnten wir uns deshalb auf folgenden schrittweisen Mittelweg einigen: Klassische Zoos stoppen ab sofort den Zukauf und die Nachzucht besonders anspruchsvoller Großarten wie Eisbären, Elefanten und Delfine und bauen sich über die nächsten zwanzig Jahre zu modernen Artenschutz- und Auffangzentren um. Dort leben deutlich weniger, dafür klimatisch passende Arten in sehr weitläufigen Anlagen, ergänzt durch interaktive Ausstellungen – und ein verbindlicher Anteil jedes Eintrittstickets fließt direkt in Schutzgebiete vor Ort in den Herkunftsländern.',
            marks: [
              ['Dieses Argument überzeugt mich teilweise', 'clue'],
              ['Könnten wir uns deshalb auf folgenden schrittweisen Mittelweg einigen', 'clue'],
              ['stoppen ab sofort den Zukauf und die Nachzucht besonders anspruchsvoller Großarten wie Eisbären, Elefanten und Delfine und bauen sich über die nächsten zwanzig Jahre zu modernen Artenschutz- und Auffangzentren um', 'answer'],
              ['ein verbindlicher Anteil jedes Eintrittstickets fließt direkt in Schutzgebiete vor Ort in den Herkunftsländern', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Mit diesem Kompromiss bin ich absolut einverstanden! So beenden wir Schritt für Schritt nicht artgerechte Haltung, bewahren aber sinnvolle Bildungs- und Erhaltungszuchtprogramme und stärken gleichzeitig den Schutz im natürlichen Lebensraum. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Kompromiss bin ich absolut einverstanden', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 rewards real turn-taking: explicitly acknowledge your partner’s latest argument (“Da sprichst du einen wichtigen Punkt an …”, “Dieses Argument überzeugt mich teilweise …”) before countering or proposing a structured, realistic compromise.',
          ne: 'साथीको भर्खरैको तर्कलाई स्पष्ट सम्बोधन गरेर (“Da sprichst du einen wichtigen Punkt an …”, “Dieses Argument überzeugt mich teilweise …”) आफ्नो प्रतिवाद राख्ने र अन्त्यमा व्यावहारिक सम्झौतामा पुग्ने गरे B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Write down 2 solid reasons for your stance, 2 counter-arguments your partner is likely to raise (education, breeding), and 1 concrete compromise.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ प्रतिवाद (शिक्षा, प्रजनन) र १ ठोस बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Bounce every turn', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Keep each turn to 30–40 seconds: validate part of what your partner said, then pivot with “Allerdings …” or “Trotzdem …”.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: साथीको कुरा आंशिक स्वीकार गरेर “Allerdings …” वा “Trotzdem …” बाट आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Close together', ne: '३. सँगै निष्कर्ष निकाल्नुहोस्' },
            en: 'Around minute 4, invite agreement with “Könnten wir uns auf folgenden Mittelweg einigen …” so both speakers finish cleanly together.',
            ne: 'चौथो मिनेटतिर “Könnten wir uns auf folgenden Mittelweg einigen …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_21
