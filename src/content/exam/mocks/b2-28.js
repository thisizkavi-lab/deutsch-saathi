// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 28
// Theme: Wasser, Wald & Natürliche Ressourcen (Sommerliche Dürre & Wassersparen, Waldumbau für den Klimawandel, Mikroplastik im Trinkwasser, Hochwasserschutz an Flüssen, Kleingarten-Wasserordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_28 = {
  id: 'b2-28',
  level: 'b2',
  title: 'Übungssatz 28 · Wasser, Wald & Natürliche Ressourcen',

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
            prompt: 'Die telefonische Beratungsstelle der Stadtwerke ist nur noch schriftlich erreichbar.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Worüber informiert das neue Merkblatt der Stadtwerke vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Über neue Preise für Warmwasserzähler.' },
              { key: 'b', label: 'b', text: 'Über den Austausch alter Bleileitungen im Keller.' },
              { key: 'c', label: 'c', text: 'Über den aktuellen Härtegrad und die Mineralwerte des Leitungswassers.' },
            ],
            answer: 'c',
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
                de: 'Hast du heute den neuen Hinweis der Stadtwerke im Briefkasten gesehen, Lakshmi? Wenn ich das richtig verstanden habe, darf man ab nächster Woche bei Hitze überhaupt nicht mehr im Garten gießen, nicht einmal die Tomaten auf der Terrasse.',
                marks: [
                  ['überhaupt nicht mehr im Garten gießen, nicht einmal die Tomaten auf der Terrasse', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Keine Sorge, Timo, so streng ist die neue Sommerverordnung zum Glück nicht. Sobald eine offizielle Trockenheitswarnung gilt, bleiben lediglich automatische Rasensprenger und das Befüllen privater Pools mit Leitungswasser zwischen zehn und zwanzig Uhr verboten. Mit der Gießkanne oder aus der eigenen Regentonne darfst du deine Gemüsebeete jederzeit bewässern.',
                marks: [
                  ['automatische Rasensprenger und das Befüllen privater Pools mit Leitungswasser zwischen zehn und zwanzig Uhr verboten', 'clue'],
                  ['Mit der Gießkanne oder aus der eigenen Regentonne darfst du deine Gemüsebeete jederzeit bewässern', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Puh, da bin ich echt erleichtert! Ich habe vorhin trotzdem direkt bei den Stadtwerken angerufen. Nicht wegen unseres Wasserzählers im Keller – der läuft völlig fehlerfrei – und die Gebühren bleiben dieses Jahr ja auch stabil. Ich wollte mich erkundigen, wie wir den städtischen Zuschuss für eine unterirdische Regenwasserzisterne beantragen können.',
                marks: [
                  ['Nicht wegen unseres Wasserzählers im Keller – der läuft völlig fehlerfrei', 'trap'],
                  ['die Gebühren bleiben dieses Jahr ja auch stabil', 'trap'],
                  ['wie wir den städtischen Zuschuss für eine unterirdische Regenwasserzisterne beantragen können', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Während einer Trockenheitswarnung verbietet die Stadt grundsätzlich jedes Gießen im Garten, auch mit der Gießkanne.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Übertreibungs-Falle',
                  en: 'Overstatement trap',
                  ne: 'अतिशयोक्ति नियमको जाल',
                },
                evidence: 'Mit der Gießkanne oder aus der eigenen Regentonne darfst du deine Gemüsebeete jederzeit bewässern.',
                explain: {
                  en: 'Only automatic sprinklers and filling private pools with tap water are restricted during dry alerts; hand watering with a watering can or rain barrel stays allowed anytime.',
                  ne: 'सुक्खा चेतावनीको बेला स्वचालित स्प्रे र ट्यापको पानीले स्विमिङ पुल भर्न मात्र रोक छ; हजारी वा वर्षाको पानीको ट्यांकीबाट तरकारीमा पानी हाल्न सधैँ पाइन्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Aus welchem Grund hat Timo bei den Stadtwerken angerufen?',
                options: [
                  { key: 'a', label: 'a', text: 'Er möchte sich über einen Zuschuss für eine Regenwasserzisterne informieren.' },
                  { key: 'b', label: 'b', text: 'Sein Wasserzähler im Keller zeigt falsche Verbrauchswerte an.' },
                  { key: 'c', label: 'c', text: 'Er will sich gegen eine plötzliche Erhöhung der Wassergebühren wehren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Ruled-out reasons trap',
                  ne: 'अस्वीकार गरिएका कारणको जाल',
                },
                evidence: 'Ich wollte mich erkundigen, wie wir den städtischen Zuschuss für eine unterirdische Regenwasserzisterne beantragen können.',
                explain: {
                  en: 'Timo explicitly rules out a faulty meter (works flawlessly) and fee hikes (prices stay stable). He called to ask how to apply for the city subsidy for an underground rainwater cistern.',
                  ne: 'Timo ले मिटर ठीक रहेको र शुल्क पनि नबढेको स्पष्ट बताउँछन्। उनले जमिनमुनिको वर्षाको पानी संकलन गर्ने ट्यांकी (Zisterne) को अनुदान कसरी लिने भनेर सोध्न फोन गरेका हुन्।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Albers',
                gender: 'male',
                de: 'Guten Tag, Frau Kröger. Ich rufe für unsere Wandergruppe an – wir haben uns für die große Baumpflanzaktion am Samstag im Stadtwald angemeldet. Stimmt es, dass dort wieder junge Fichten gesetzt werden, um die großen Sturmlücken schnell zu schließen?',
                marks: [
                  ['dort wieder junge Fichten gesetzt werden', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kröger',
                gender: 'female',
                de: 'Hallo Herr Albers, wie schön, dass Ihre Gruppe dabei ist! Reine Fichtenbestände pflanzen wir nach den schweren Dürreschäden der letzten Jahre überhaupt nicht mehr an. Am Samstag setzen wir stattdessen eine robuste Mischung aus Traubeneichen, Rotbuchen und einzelnen Douglasien, die künftige Hitzesommer deutlich besser verkraften.',
                marks: [
                  ['Reine Fichtenbestände pflanzen wir nach den schweren Dürreschäden der letzten Jahre überhaupt nicht mehr an', 'clue'],
                  ['setzen wir stattdessen eine robuste Mischung aus Traubeneichen, Rotbuchen und einzelnen Douglasien', 'answer'],
                ],
              },
              {
                speaker: 'Herr Albers',
                gender: 'male',
                de: 'Das klingt sehr sinnvoll! Und was sollen unsere acht Mitglieder am Samstagmorgen mitbringen? Sollen wir eigene Spaten einpacken oder reichen hohe Gummistiefel aus?',
                marks: [
                  ['eigene Spaten einpacken', 'trap'],
                  ['hohe Gummistiefel', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kröger',
                gender: 'female',
                de: 'Sämtliche Setzlinge sowie spezielle Pflanzspaten stellt unser Forstamt komplett vor Ort bereit. Von Gummistiefeln rate ich am Hang dringend ab, weil man auf feuchten Wurzeln leicht umknickt. Bitte bringen Sie stattdessen feste knöchelhohe Wanderschuhe und robuste Arbeitshandschuhe mit – für heißen Tee und Brötchen sorgen wir.',
                marks: [
                  ['Sämtliche Setzlinge sowie spezielle Pflanzspaten stellt unser Forstamt komplett vor Ort bereit', 'trap'],
                  ['Von Gummistiefeln rate ich am Hang dringend ab', 'trap'],
                  ['Bitte bringen Sie stattdessen feste knöchelhohe Wanderschuhe und robuste Arbeitshandschuhe mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Bei der Pflanzaktion am Wochenende werden gezielt verschiedene widerstandsfähige Baumarten statt reiner Fichten gepflanzt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Annahme-Korrektur-Prüfung',
                  en: 'Corrected-assumption match',
                  ne: 'अनुमान सच्याउने तथ्य पहिचान',
                },
                evidence: 'setzen wir stattdessen eine robuste Mischung aus Traubeneichen, Rotbuchen und einzelnen Douglasien',
                explain: {
                  en: 'Frau Kröger confirms they no longer plant pure spruce stands and instead plant a resilient mix of oaks, beeches, and Douglas firs.',
                  ne: 'Frau Kröger ले अब एक्लै सल्ला-फिख्टे नरोप्ने र त्यसको सट्टा गर्मी सहन सक्ने मिश्रित रूखका बिरुवा रोप्ने स्पष्ट बताउँछिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was sollen die Teilnehmenden laut der Försterin unbedingt selbst zur Pflanzaktion mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eigene Pflanzspaten und junge Setzlinge.' },
                  { key: 'b', label: 'b', text: 'Feste knöchelhohe Wanderschuhe und robuste Handschuhe.' },
                  { key: 'c', label: 'c', text: 'Hohe Gummistiefel sowie Verpflegung für die Pause.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgeratene-Ausrüstung-Falle',
                  en: 'Discouraged-gear trap',
                  ne: 'नल्याउन भनिएका सामानको जाल',
                },
                evidence: 'Bitte bringen Sie stattdessen feste knöchelhohe Wanderschuhe und robuste Arbeitshandschuhe mit',
                explain: {
                  en: 'The forestry office supplies saplings, spades, tea, and rolls, and she advises against rubber boots on slopes. Volunteers need sturdy ankle-high hiking boots and tough gloves.',
                  ne: 'बिरुवा, कोदालो र चिया-खाजा वन कार्यालयले नै दिन्छ अनि गमबुट भिरालोमा चिप्लिने भएकाले नलगाउन भनिएको छ। आफैँ ल्याउनुपर्ने कुरा बलियो हाइकिङ बुट र पन्जा हुन्।',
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
                de: 'Ein kommunales Wasserwerk nahe Heidelberg sorgt derzeit bundesweit für Aufsehen: Dort filtert eine neu entwickelte Membrananlage winzige Kunststoffpartikel aus dem Wasser. Unser Reporter Jonas Heller hat das Labor besucht.',
                marks: [
                  ['neu entwickelte Membrananlage', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als die Ingenieure vor fünf Jahren begannen, reinigte eine kleine Versuchsanlage tatsächlich zunächst nur Abwässer aus benachbarten Industriebetrieben. Seit diesem Frühjahr bereitet die ausgebaute Filterstufe jedoch das gesamte Trinkwasser für vierzigtausend Haushalte der Region auf – ohne dass sich der Geschmack verändert oder der Stromverbrauch das geplante Budget überschreitet.',
                marks: [
                  ['reinigte eine kleine Versuchsanlage tatsächlich zunächst nur Abwässer aus benachbarten Industriebetrieben', 'trap'],
                  ['Seit diesem Frühjahr bereitet die ausgebaute Filterstufe jedoch das gesamte Trinkwasser für vierzigtausend Haushalte der Region auf', 'answer'],
                  ['ohne dass sich der Geschmack verändert oder der Stromverbrauch das geplante Budget überschreitet', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Was die Laborleiterin bei den Messungen am Fluss am meisten verblüfft hat, war übrigens nicht der bekannte Befund, dass Mineralwasser aus Kunststoffflaschen oft mehr Partikel enthält als Leitungswasser. Überraschend war vielmehr, dass der mit Abstand größte Anteil künstlicher Fasern im Flusswasser nicht von achtlos weggeworfenem Müll am Ufer stammt, sondern über private Waschmaschinen beim Waschen von Sport- und Fleecekleidung in die Gewässer gelangt.',
                marks: [
                  ['am meisten verblüfft hat', 'clue'],
                  ['dass Mineralwasser aus Kunststoffflaschen oft mehr Partikel enthält als Leitungswasser', 'trap'],
                  ['dass der mit Abstand größte Anteil künstlicher Fasern im Flusswasser nicht von achtlos weggeworfenem Müll am Ufer stammt, sondern über private Waschmaschinen beim Waschen von Sport- und Fleecekleidung in die Gewässer gelangt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die neue Filteranlage des Wasserwerks reinigt bis heute ausschließlich Abwässer aus örtlichen Industriebetrieben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Falle',
                  en: 'Then-vs.-now shift trap',
                  ne: 'पहिले र अहिलेको समय-फरक जाल',
                },
                evidence: 'Seit diesem Frühjahr bereitet die ausgebaute Filterstufe jedoch das gesamte Trinkwasser für vierzigtausend Haushalte der Region auf',
                explain: {
                  en: 'Treating industrial wastewater was only the small pilot test five years ago (“zunächst”). Since this spring, the expanded stage treats drinking water for 40,000 households.',
                  ne: 'उद्योगको फोहोर पानी सफा गर्ने काम त पाँच वर्षअघिको परीक्षण मात्र थियो। यो वसन्तदेखि यसले ४० हजार घरको पूरै पिउने पानी सफा गर्छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welche Erkenntnis der Laborleiterin war für das Team am überraschendsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Mineralwasser aus Kunststoffflaschen enthält oft mehr Partikel als Leitungswasser.' },
                  { key: 'b', label: 'b', text: 'Der Stromverbrauch der Membrananlage sprengt das geplante Budget deutlich.' },
                  { key: 'c', label: 'c', text: 'Die meisten künstlichen Fasern im Fluss stammen aus privaten Waschmaschinen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Bekannt-vs.-Überraschend-Falle',
                  en: 'Already-known vs. surprise trap',
                  ne: 'पहिले नै थाहा भएको र अचम्म लागेको कुरा छुट्याउने जाल',
                },
                evidence: 'Überraschend war vielmehr, dass der mit Abstand größte Anteil künstlicher Fasern im Flusswasser nicht von achtlos weggeworfenem Müll am Ufer stammt, sondern über private Waschmaschinen beim Waschen von Sport- und Fleecekleidung in die Gewässer gelangt.',
                explain: {
                  en: 'Plastic-bottle particle levels were already a known finding and electricity stayed on budget. The real surprise was how much synthetic fiber enters rivers from household laundry.',
                  ne: 'बोतलको पानीमा कण हुनु पहिले नै थाहा थियो र बिजुली खर्च बजेटभित्रै छ। अचम्मको कुरा चाहिँ नदीमा पुग्ने धेरैजसो प्लास्टिक रेशा घरको वासिङ मेसिनबाट आउँदो रहेछ।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Nanu, Stefan, bei euch im Innenhof reißen Bagger ja den ganzen grauen Asphalt auf! Baut eure Wohnungsgenossenschaft dort etwa eine neue Tiefgarage?',
                marks: [
                  ['eine neue Tiefgarage', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Im Gegenteil, Miriam – wir entsiegeln den Hof endlich! Nach dem schweren Starkregen vor zwei Sommern stand bei uns fast einen halben Meter Wasser in den Kellern. Jetzt kommen wasserdurchlässige Rasengittersteine rein und an der Nordseite entsteht eine flache Versickerungsmulde mit Stauden, die künftig große Regenmengen direkt im Boden auffängt.',
                marks: [
                  ['wir entsiegeln den Hof endlich', 'answer'],
                  ['die künftig große Regenmengen direkt im Boden auffängt', 'answer'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Tolle Idee! Aber da gab es bei der Mieterversammlung bestimmt großen Ärger wegen steigender Mieten oder wegen des wochenlangen Baulärms, oder?',
                marks: [
                  ['wegen steigender Mieten oder wegen des wochenlangen Baulärms', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Erstaunlicherweise überhaupt nicht. Die Miete bleibt unverändert, weil die Stadt achtzig Prozent über ihr Klimaanpassungsprogramm bezuschusst, und der Bagger ist nach fünf Tagen schon wieder weg. Richtig hitzig diskutiert wurde eigentlich nur darüber, dass durch die Grünfläche vier inoffizielle Auto-Stellplätze im Hof endgültig wegfallen.',
                marks: [
                  ['Die Miete bleibt unverändert', 'trap'],
                  ['der Bagger ist nach fünf Tagen schon wieder weg', 'trap'],
                  ['Richtig hitzig diskutiert wurde eigentlich nur darüber, dass durch die Grünfläche vier inoffizielle Auto-Stellplätze im Hof endgültig wegfallen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Im Innenhof von Stefans Wohnhaus wird der Asphalt entfernt, damit starker Regen künftig besser im Boden versickern kann.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kontrast-Bestätigung',
                  en: 'Contrast confirmation',
                  ne: 'विपरीत अनुमान काटी तथ्य पुष्टि',
                },
                evidence: 'wir entsiegeln den Hof endlich ... die künftig große Regenmengen direkt im Boden auffängt.',
                explain: {
                  en: 'Instead of an underground garage, the cooperative removes the sealed asphalt and installs permeable pavers plus a planted basin so heavy rain soaks into the soil.',
                  ne: 'त्यहाँ पार्किङ होइन, बरु आँगनको कालोपत्रे हटाएर भारी वर्षाको पानी सिधै जमिनमुनि सोस्ने व्यवस्था बनाइँदै छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Worüber wurde bei der Mieterversammlung am heftigsten gestritten?',
                options: [
                  { key: 'a', label: 'a', text: 'Über den Verlust mehrerer Parkplätze für Autos im Innenhof.' },
                  { key: 'b', label: 'b', text: 'Über eine deutliche Erhöhung der monatlichen Miete.' },
                  { key: 'c', label: 'c', text: 'Über wochenlangen Lärm durch die Baggerarbeiten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vermutungs-Falle',
                  en: 'Guessed-conflict trap',
                  ne: 'अनुमानित विवादको जाल',
                },
                evidence: 'Richtig hitzig diskutiert wurde eigentlich nur darüber, dass durch die Grünfläche vier inoffizielle Auto-Stellplätze im Hof endgültig wegfallen.',
                explain: {
                  en: 'Rent does not rise (80% city grant) and the digger leaves after five days. The heated argument was solely over losing four informal parking spots in the courtyard.',
                  ne: 'भाडा बढ्दैन र डोजर पनि पाँच दिनमा जान्छ। सबैभन्दा चर्को बहस त आँगनका चारवटा कार पार्किङ ठाउँ हट्ने कुरामा मात्र भयो।',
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
                de: 'Zum Abschluss noch ein Wochenendtipp für alle Garten- und Balkonfreunde: Der Landesverband der Kleingärtner lädt am kommenden Samstag zu seinem offenen Infotag ein. Fachberaterin Anke Brandt verrät uns, was Besucher erwartet.',
                marks: [
                  ['Landesverband der Kleingärtner', 'clue'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Viele Interessierte denken leider, man müsse bereits eine eigene Parzelle pachten oder Vereinsmitglied sein, um vorbeischauen zu dürfen. Das stimmt natürlich gar nicht: Unsere Tore stehen für alle offen – ausdrücklich auch für Familien auf der Warteliste oder Menschen, die bloß ein paar Kräuterkästen auf dem Balkon pflegen. Der Eintritt ist komplett frei.',
                marks: [
                  ['man müsse bereits eine eigene Parzelle pachten oder Vereinsmitglied sein', 'trap'],
                  ['Unsere Tore stehen für alle offen – ausdrücklich auch für Familien auf der Warteliste oder Menschen, die bloß ein paar Kräuterkästen auf dem Balkon pflegen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Während wir im vergangenen Jahr intensiv gezeigt haben, wie man Küchenabfälle und Rasenschnitt richtig kompostiert, dreht sich an diesem Samstag alles um kluges Wassermanagement im heißen Sommer. Statt teurer Smartphone-Bewässerungsanlagen führen unsere Gartenberater ganz alltagstaugliche Lösungen vor: wie man Dachregen effektiv auffängt und Beete mit Mulch und trockenresistenten Stauden vor dem Austrocknen schützt.',
                marks: [
                  ['im vergangenen Jahr intensiv gezeigt haben, wie man Küchenabfälle und Rasenschnitt richtig kompostiert', 'trap'],
                  ['Statt teurer Smartphone-Bewässerungsanlagen', 'trap'],
                  ['wie man Dachregen effektiv auffängt und Beete mit Mulch und trockenresistenten Stauden vor dem Austrocknen schützt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der Informationstag des Kleingärtnerverbands ist ausschließlich für Personen zugänglich, die bereits eine eigene Parzelle pachten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'Unsere Tore stehen für alle offen – ausdrücklich auch für Familien auf der Warteliste oder Menschen, die bloß ein paar Kräuterkästen auf dem Balkon pflegen.',
                explain: {
                  en: 'She explicitly corrects the myth that you need your own plot or membership — entry is free and open to everyone, including balcony gardeners.',
                  ne: 'आफ्नै बगैँचा वा सदस्यता चाहिन्छ भन्ने भ्रम उनले स्पष्ट काटेकी छन् — बाल्कोनीमा गमला राख्नेलगायत सबैका लागि नि:शुल्क खुला छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was steht beim Informationstag am kommenden Samstag im Mittelpunkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Das richtige Anlegen eines Komposthaufens für Küchenabfälle.' },
                  { key: 'b', label: 'b', text: 'Praktische Wege zum Sammeln von Regenwasser und zum Schutz des Bodens vor Austrocknung.' },
                  { key: 'c', label: 'c', text: 'Die Einrichtung automatischer Bewässerungssysteme über Smartphone-Apps.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & contrast trap',
                  ne: 'पोहोरको विषय र विपरीत शब्दको जाल',
                },
                evidence: 'wie man Dachregen effektiv auffängt und Beete mit Mulch und trockenresistenten Stauden vor dem Austrocknen schützt.',
                explain: {
                  en: 'Composting was last year (“im vergangenen Jahr”) and smartphone irrigation is ruled out (“Statt teurer …”). This Saturday focuses on catching roof rain and protecting soil from drying out.',
                  ne: 'कम्पोस्ट मल पोहोरको विषय थियो र महँगो स्मार्टफोन प्रणाली देखाइँदैन (“Statt”)। यसपालि छतको वर्षाको पानी जम्मा गर्ने र माटो सुक्न नदिने व्यावहारिक उपाय सिकाइन्छ।',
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
          'Sie hören im Radio ein Interview mit der Forstökologin Dr. Katrin Westermann über den klimagerechten Umbau deutscher Wälder. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie groß ist der Anteil der alten Fichtenbestände, die im Revier von Frau Westermann seit 2018 schwer geschädigt wurden?',
          options: [
            { key: 'a', label: 'a', text: 'Rund zwanzig Prozent.' },
            { key: 'b', label: 'b', text: 'Mehr als die Hälfte.' },
            { key: 'c', label: 'c', text: 'Knapp zehn Prozent.' },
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
                de: 'Willkommen bei „Natur und Zukunft“. Mein Gast im Studio ist die Forstökologin Doktor Katrin Westermann, die ein großes staatliches Forstrevier im Mittelgebirge leitet. Frau Westermann, seit dem Dürrejahr zweitausendachtzehn sind in Ihrer Region mehr als die Hälfte der alten Fichtenbestände abgestorben. War daran vor allem ein einzelner schwerer Wintersturm oder die Luftbelastung aus nahen Industriegebieten schuld?',
                marks: [
                  ['mehr als die Hälfte der alten Fichtenbestände', 'clue'],
                  ['ein einzelner schwerer Wintersturm oder die Luftbelastung', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Katrin Westermann',
                gender: 'female',
                de: 'Die Luftqualität ist heute deutlich besser als noch vor vierzig Jahren, und einzelne Stürme hat der Wald früher immer verkraftet. Den eigentlichen Zusammenbruch lösten drei extrem heiße, niederschlagsarme Sommer unmittelbar hintereinander aus. Weil Fichten sehr flache Wurzeln bilden, bekamen sie schlicht kein Wasser mehr, konnten kaum noch schützendes Harz produzieren und waren dem Borkenkäfer praktisch wehrlos ausgeliefert.',
                marks: [
                  ['Die Luftqualität ist heute deutlich besser', 'trap'],
                  ['einzelne Stürme hat der Wald früher immer verkraftet', 'trap'],
                  ['lösten drei extrem heiße, niederschlagsarme Sommer unmittelbar hintereinander aus', 'answer'],
                  ['konnten kaum noch schützendes Harz produzieren und waren dem Borkenkäfer praktisch wehrlos ausgeliefert', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn man heute über diese kahlen Hänge wandert, sieht man oft kaum frisch gepflanzte Baumreihen. Haben Sie zu wenig Personal, um die Flächen wieder komplett neu aufzuforsten?',
                marks: [
                  ['kaum frisch gepflanzte Baumreihen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Katrin Westermann',
                gender: 'female',
                de: 'Das wirkt auf den ersten Blick vielleicht wie Untätigkeit, ist aber eine ganz bewusste ökologische Strategie. Auf voll besonnten Kahlflächen vertrocknen teure, in Reih und Glied gesetzte Jungpflanzen im nächsten Sommer oft massenhaft. Deshalb setzen wir zunächst stark auf Naturverjüngung: Wind und Vögel bringen Samen von Birken, Ebereschen und Ahorn, die rasch ein schützendes Vorwalddach bilden. Erst in diesem Schatten pflanzen wir gezielt tief wurzelnde Eichen und Weißtannen dazu.',
                marks: [
                  ['Auf voll besonnten Kahlflächen vertrocknen teure, in Reih und Glied gesetzte Jungpflanzen im nächsten Sommer oft massenhaft', 'trap'],
                  ['Deshalb setzen wir zunächst stark auf Naturverjüngung: Wind und Vögel bringen Samen von Birken, Ebereschen und Ahorn', 'answer'],
                  ['Erst in diesem Schatten pflanzen wir gezielt tief wurzelnde Eichen und Weißtannen dazu', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Leserbriefen klagen Spaziergänger allerdings häufig über herumliegende abgestorbene Baumstämme und fürchten eine höhere Waldbrandgefahr. Gleichzeitig gibt es Kritik an großen Erntemaschinen. Welche Einwände teilen Sie?',
                marks: [
                  ['herumliegende abgestorbene Baumstämme und fürchten eine höhere Waldbrandgefahr', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Katrin Westermann',
                gender: 'female',
                de: 'Die Angst vor liegen gelassenem Totholz teile ich überhaupt nicht – feuchtes, verrottendes Holz speichert Wasser wie ein Schwamm, spendet jungen Trieben Schatten und brennt viel schlechter als trockenes Gras. Sehr ernst nehme ich hingegen die Kritik am Einsatz schwerer Forstmaschinen bei nassem Wetter: Werden empfindliche Waldböden einmal tief verdichtet, leidet ihre Wasserspeicherfähigkeit für Jahrzehnte. Deshalb erlauben wir Maschinen nur auf fest markierten Rückegassen und bei trockenem oder gefrorenem Boden.',
                marks: [
                  ['Die Angst vor liegen gelassenem Totholz teile ich überhaupt nicht', 'trap'],
                  ['Sehr ernst nehme ich hingegen die Kritik am Einsatz schwerer Forstmaschinen bei nassem Wetter: Werden empfindliche Waldböden einmal tief verdichtet, leidet ihre Wasserspeicherfähigkeit für Jahrzehnte', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ein heikles Thema beim Waldumbau ist immer wieder die Jagd. Warum fordern viele Forstbetriebe strengere Regeln, um die Zahl von Rehen und Hirschen in jungen Waldflächen zu begrenzen?',
                marks: [
                  ['die Zahl von Rehen und Hirschen in jungen Waldflächen zu begrenzen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Katrin Westermann',
                gender: 'female',
                de: 'Es geht dabei weder um Konflikte mit Wanderern noch um seltene Vogelarten. Das Problem ist schlicht der Speiseplan der Tiere: Rehe fressen im Winter mit Vorliebe genau jene jungen Laubbäume wie Eiche, Ahorn und Tanne, die wir für einen klimafesten Mischwald dringend brauchen. Wenn der Wildbestand viel zu hoch ist, überleben ohne kilometerlange Zäune am Ende wieder nur die anspruchsloseren Fichten.',
                marks: [
                  ['weder um Konflikte mit Wanderern noch um seltene Vogelarten', 'trap'],
                  ['Rehe fressen im Winter mit Vorliebe genau jene jungen Laubbäume wie Eiche, Ahorn und Tanne, die wir für einen klimafesten Mischwald dringend brauchen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Manche Experten schlagen vor, künftig verstärkt hitzeresistente Baumarten aus Nordamerika oder Südeuropa anzupflanzen. Wäre das nicht die schnellste Rettung?',
                marks: [
                  ['hitzeresistente Baumarten aus Nordamerika oder Südeuropa', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Katrin Westermann',
                gender: 'female',
                de: 'Ein pauschales Verbot fremder Arten halte ich für zu engstirnig, aber ganze Landstriche mit exotischen Plantagen aufzuforsten wäre ebenso riskant, weil heimische Insekten, Pilze und Vögel oft auf unsere einheimischen Baumarten spezialisiert sind. Ich plädiere für kleine, wissenschaftlich begleitete Versuchsflächen, auf denen man ausgewählte trockenheitsverträgliche Arten behutsam in heimische Mischwälder einmischt.',
                marks: [
                  ['Ein pauschales Verbot fremder Arten halte ich für zu engstirnig', 'trap'],
                  ['ganze Landstriche mit exotischen Plantagen aufzuforsten wäre ebenso riskant', 'trap'],
                  ['Ich plädiere für kleine, wissenschaftlich begleitete Versuchsflächen, auf denen man ausgewählte trockenheitsverträgliche Arten behutsam in heimische Mischwälder einmischt', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss ein Blick auf die Finanzen: Wenn junge Mischwälder jahrzehntelang wachsen müssen, brechen vielen Forstbetrieben die Holzerlöse weg. Wie lässt sich der Waldumbau wirtschaftlich stemmen?',
                marks: [
                  ['wirtschaftlich stemmen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Katrin Westermann',
                gender: 'female',
                de: 'Allein über den Verkauf von Brennholz und Brettern wird das in den nächsten dreißig Jahren kaum funktionieren, und eine Privatisierung öffentlicher Wälder lehne ich klar ab. Entscheidend ist ein neues Vergütungsmodell: Die Gesellschaft profitiert täglich davon, dass gesunde Wälder Kohlendioxid binden, die Umgebung kühlen und sauberes Grundwasser filtern – genau diese Ökosystemleistungen müssen den Waldbesitzern künftig verlässlich honoriert werden.',
                marks: [
                  ['Allein über den Verkauf von Brennholz und Brettern wird das in den nächsten dreißig Jahren kaum funktionieren', 'trap'],
                  ['Privatisierung öffentlicher Wälder lehne ich klar ab', 'trap'],
                  ['dass gesunde Wälder Kohlendioxid binden, die Umgebung kühlen und sauberes Grundwasser filtern – genau diese Ökosystemleistungen müssen den Waldbesitzern künftig verlässlich honoriert werden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worauf führt Dr. Westermann das massenhafte Absterben der Fichten seit 2018 hauptsächlich zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf zunehmende Luftverschmutzung aus umliegenden Industriegebieten.' },
                  { key: 'b', label: 'b', text: 'Auf einen einzelnen außergewöhnlich schweren Wintersturm.' },
                  { key: 'c', label: 'c', text: 'Auf mehrere trockene Hitzesommer in Folge, die die Bäume gegen Schädlinge schwächten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Ursachen-Falle',
                  en: 'Ruled-out causes trap',
                  ne: 'खण्डन गरिएका कारणको जाल',
                },
                evidence: 'lösten drei extrem heiße, niederschlagsarme Sommer unmittelbar hintereinander aus ... konnten kaum noch schützendes Harz produzieren und waren dem Borkenkäfer praktisch wehrlos ausgeliefert.',
                explain: {
                  en: 'She points out that air quality improved and forests survived isolated storms before; three dry hot summers in a row left shallow-rooted spruces unable to produce resin against bark beetles.',
                  ne: 'हावाको गुणस्तर पहिलेभन्दा राम्रो छ र एक्लो आँधी वनले सहँदै आएको थियो। लगातार तीनवटा सुक्खा तातो गर्मीले सल्लाको रूख कमजोर भई कीरासँग लड्न नसकेको हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie geht das Forstamt bei der Wiederbewaldung kahler Hänge vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Es nutzt zunächst natürlich wachsende Pionierbäume als Schatten für gezielt gepflanzte Baumarten.' },
                  { key: 'b', label: 'b', text: 'Es pflanzt sofort dichte, gerade Reihen aus einer einzigen widerstandsfähigen Baumart.' },
                  { key: 'c', label: 'c', text: 'Es wartet aus Personalmangel einige Jahre ab, bevor überhaupt neue Bäume wachsen können.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schein-Untätigkeit-Falle',
                  en: 'Apparent-inaction trap',
                  ne: 'बाहिरी देखावटमा झुक्किने जाल',
                },
                evidence: 'Deshalb setzen wir zunächst stark auf Naturverjüngung: Wind und Vögel bringen Samen von Birken, Ebereschen und Ahorn ... Erst in diesem Schatten pflanzen wir gezielt tief wurzelnde Eichen und Weißtannen dazu.',
                explain: {
                  en: 'Rather than staff shortages or sunny uniform rows that dry out, they rely on natural pioneer trees first and then plant deep-rooting oaks and silver firs in their shade.',
                  ne: 'कर्मचारी नपुगेर होइन, योजनाबद्ध रूपमा पहिला प्राकृतिक बिरुवालाई हुर्कन दिइन्छ र तिनकै छहारीमा पछि गहिरो जरा हुने रूख रोपिन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Kritik aus der Bevölkerung nimmt die Forstökologin sehr ernst?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass liegen gelassenes Totholz die Waldbrandgefahr drastisch erhöht.' },
                  { key: 'b', label: 'b', text: 'Dass schwere Forstmaschinen nasse Waldböden dauerhaft verdichten können.' },
                  { key: 'c', label: 'c', text: 'Dass Wanderwege während der Holzernte zu selten abgesperrt werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-vs.-Berechtigte-Kritik-Falle',
                  en: 'Rejected vs. accepted criticism trap',
                  ne: 'अस्वीकृत र स्वीकृत आलोचना छुट्याउने जाल',
                },
                evidence: 'Sehr ernst nehme ich hingegen die Kritik am Einsatz schwerer Forstmaschinen bei nassem Wetter: Werden empfindliche Waldböden einmal tief verdichtet, leidet ihre Wasserspeicherfähigkeit für Jahrzehnte.',
                explain: {
                  en: 'She debunks the deadwood fire myth (moist deadwood holds water like a sponge), but agrees heavy machines on wet soil compact the ground and hurt water retention for decades.',
                  ne: 'सुकेका मुढाले आगलागी बढाउँछ भन्ने कुरा उनले काटिन्, तर चिसो मौसममा ठूला मेसिन चलाउँदा माटो थिचिएर दशकौँसम्म पानी सोस्ने क्षमता घट्ने आलोचनालाई गम्भीर रूपमा लिइन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum hält Dr. Westermann eine Begrenzung des Wildbestands für notwendig?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil Rehe bevorzugt junge Triebe genau jener Laubbäume fressen, die den Mischwald sichern.' },
                  { key: 'b', label: 'b', text: 'Weil große Hirschgruppen regelmäßig markierte Wanderwege zerstören.' },
                  { key: 'c', label: 'c', text: 'Weil Rehe seltene Vogelarten aus dem Unterholz verdrängen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Ausschluss-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: '“weder … noch” अस्वीकार जाल',
                },
                evidence: 'Rehe fressen im Winter mit Vorliebe genau jene jungen Laubbäume wie Eiche, Ahorn und Tanne, die wir für einen klimafesten Mischwald dringend brauchen.',
                explain: {
                  en: 'She rules out hiker conflicts and rare birds right away (“weder … noch”); deer prefer eating young oak, maple, and fir shoots needed for a climate-resilient mixed forest.',
                  ne: 'पदयात्री वा चराचुरुंगीसँगको विवाद होइन; हरिणहरूले जाडोमा मिश्रित वनका लागि चाहिने कलिला बिरुवा नै खोजी-खोजी खाइदिने भएकाले संख्या नियन्त्रण चाहिन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie steht die Expertin zum Anbau nicht heimischer Baumarten aus wärmeren Regionen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie fordert ein gesetzliches Verbot sämtlicher fremder Baumarten.' },
                  { key: 'b', label: 'b', text: 'Sie empfiehlt, geschädigte Flächen komplett mit schnell wachsenden exotischen Bäumen zu bepflanzen.' },
                  { key: 'c', label: 'c', text: 'Sie befürwortet vorsichtige, begleitete Beimischungen auf kleinen Versuchsflächen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'दुवै अतिवाद अस्वीकार गर्ने जाल',
                },
                evidence: 'Ich plädiere für kleine, wissenschaftlich begleitete Versuchsflächen, auf denen man ausgewählte trockenheitsverträgliche Arten behutsam in heimische Mischwälder einmischt.',
                explain: {
                  en: 'She rejects both a blanket ban (“zu engstirnig”) and large exotic plantations (“riskant”), favoring small scientifically monitored test plots mixing drought-tolerant trees with native species.',
                  ne: 'उनी पूरै प्रतिबन्ध लगाउन पनि चाहन्नन् र पूरै विदेशी रूखको बगैँचा बनाउन पनि जोखिमपूर्ण मान्छिन्; साना परीक्षण क्षेत्रमा स्थानीय रूखसँग सन्तुलित मिश्रण गर्न सुझाउँछिन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Wie sollten Forstbetriebe laut Dr. Westermann während des jahrzehntelangen Waldumbaus finanziell unterstützt werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch den schrittweisen Verkauf öffentlicher Wälder an private Investoren.' },
                  { key: 'b', label: 'b', text: 'Durch verlässliche Zahlungen für Umweltleistungen wie Klimaschutz und Grundwasserfilterung.' },
                  { key: 'c', label: 'c', text: 'Ausschließlich durch höhere Verkaufspreise für Brennholz und Bauholz.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Finanzwege-Falle',
                  en: 'Rejected-funding trap',
                  ne: 'अस्वीकृत आर्थिक उपायको जाल',
                },
                evidence: 'dass gesunde Wälder Kohlendioxid binden, die Umgebung kühlen und sauberes Grundwasser filtern – genau diese Ökosystemleistungen müssen den Waldbesitzern künftig verlässlich honoriert werden.',
                explain: {
                  en: 'Lumber sales alone won’t suffice and she opposes privatization; forest owners should be paid reliably for ecosystem services like carbon storage, cooling, and groundwater filtration.',
                  ne: 'दाउरा-काठ बेचेर मात्र पुग्दैन र निजीकरण उनलाई स्वीकार्य छैन; वनले कार्बन सोस्ने, शीतल दिने र भूमिगत पानी छान्ने वातावरणीय सेवाको उचित पारिश्रमिक दिनुपर्छ।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Mikroplastik im Trinkwasser – wer trägt die Verantwortung?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Prof. Dr. Thomas Gebhardt (b) oder Sabine Reimann von der Verbraucherzentrale (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussionsrunde zum Thema Mikroplastik im Trinkwasser?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
            { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Gebhardt (Umweltchemiker)' },
            { key: 'c', label: 'c', text: 'Sabine Reimann (Verbraucherzentrale)' },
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
                de: 'Guten Abend zu unserer Gesprächsrunde „Saubere Quellen“. Bei mir im Studio sind der Umweltchemiker Professor Thomas Gebhardt und Sabine Reimann von der Verbraucherzentrale. Herr Gebhardt, immer mehr Menschen sind verunsichert: Muss man beim Glas Leitungswasser heute tatsächlich um seine Gesundheit fürchten?',
                marks: [
                  ['Muss man beim Glas Leitungswasser heute tatsächlich um seine Gesundheit fürchten', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Gebhardt',
                gender: 'male',
                de: 'Ich kann zunächst beruhigen: Dank moderner Sand- und Aktivkohlefilter ist deutsches Leitungswasser extrem sauber und enthält in der Regel deutlich weniger Kunststoffteilchen als viele abgefüllte Getränke. Dennoch mahne ich zur Vorsicht, denn für winzigste Nanoplastik-Partikel unter einem Mikrometer fehlen uns weltweit bislang schlicht aussagekräftige Langzeitstudien über mögliche Folgen im menschlichen Gewebe.',
                marks: [
                  ['ist deutsches Leitungswasser extrem sauber', 'clue'],
                  ['für winzigste Nanoplastik-Partikel unter einem Mikrometer fehlen uns weltweit bislang schlicht aussagekräftige Langzeitstudien', 'answer'],
                ],
              },
              {
                speaker: 'Sabine Reimann',
                gender: 'female',
                de: 'Genau deshalb stört mich die Richtung der öffentlichen Debatte so sehr. Ständig wird Verbraucherinnen und Verbrauchern ein schlechtes Gewissen eingeredet, sie sollten bloß Baumwollbeutel und Holz-Zahnbürsten kaufen. Damit wälzt man die Verantwortung einseitig auf Einzelne ab, statt Hersteller von Reifen und Kunstfaser-Textilien gesetzlich zu abriebärmeren Produkten zu verpflichten.',
                marks: [
                  ['Damit wälzt man die Verantwortung einseitig auf Einzelne ab, statt Hersteller von Reifen und Kunstfaser-Textilien gesetzlich zu abriebärmeren Produkten zu verpflichten', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Das habe ich vor Kurzem im eigenen Haushalt bitter gemerkt. Als ich zu Hause die Etiketten in unserem Wäschekorb durchgeschaut habe, bestand fast jedes bezahlbare Sporttrikot meiner Kinder und jede Fleecejacke zu hundert Prozent aus Polyester – erschwingliche Alternativen aus Naturfasern waren im Geschäft kaum zu finden.',
                marks: [
                  ['Als ich zu Hause die Etiketten in unserem Wäschekorb durchgeschaut habe', 'answer'],
                  ['bestand fast jedes bezahlbare Sporttrikot meiner Kinder und jede Fleecejacke zu hundert Prozent aus Polyester', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Gebhardt',
                gender: 'male',
                de: 'Und Textilien sind nur ein Teil des Bildes. Eine noch größere, oft unterschätzte Quelle ist der Abrieb von Autoreifen auf dem Asphalt, den jeder Regenguss direkt in die Kanalisation spült. Deshalb brauchen wir an stark befahrenen Straßen dringend moderne Rückhaltebecken mit speziellen Boden- und Pflanzenfiltern, die dieses Regenwasser gründlich reinigen, bevor es in den nächsten Bach fließt.',
                marks: [
                  ['Textilien sind nur ein Teil des Bildes', 'trap'],
                  ['an stark befahrenen Straßen dringend moderne Rückhaltebecken mit speziellen Boden- und Pflanzenfiltern, die dieses Regenwasser gründlich reinigen, bevor es in den nächsten Bach fließt', 'answer'],
                ],
              },
              {
                speaker: 'Sabine Reimann',
                gender: 'female',
                de: 'Absolut, und bei der Wäsche gäbe es eine sofort wirksame technische Lösung, wie unser Nachbarland Frankreich zeigt: Wenn der Gesetzgeber fest eingebaute Mikroplastikfilter in jeder neuen Waschmaschine vorschreibt, kostet das pro Gerät nur wenige Euro mehr und fängt einen riesigen Anteil der Kunststofffasern ab, ohne dass Familien teure Spezialkleidung kaufen müssen.',
                marks: [
                  ['Wenn der Gesetzgeber fest eingebaute Mikroplastikfilter in jeder neuen Waschmaschine vorschreibt, kostet das pro Gerät nur wenige Euro mehr und fängt einen riesigen Anteil der Kunststofffasern ab', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Viele Hörerinnen fragen uns auch nach Tischwasserfiltern für die Küche, die im Internet stark beworben werden. Lohnen sich solche Kannen überhaupt?',
                marks: [
                  ['Tischwasserfiltern für die Küche', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Thomas Gebhardt',
                gender: 'male',
                de: 'Für die meisten Haushalte sind sie schlicht überflüssig – und manchmal sogar kontraproduktiv. Werden die feuchten Filterkartuschen nicht pünktlich alle paar Wochen gewechselt, vermehren sich darin rasch Keime, sodass die Wasserqualität am Ende schlechter ist als direkt aus dem Hahn.',
                marks: [
                  ['vermehren sich darin rasch Keime', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Lindner)',
                gender: 'female',
                de: 'Und wer bezahlt am Ende die Milliarden für noch bessere Klärwerke? Ich habe vor der Sendung mit mehreren kommunalen Wasserverbänden telefoniert: Die Städte fordern jetzt geschlossen, dass Hersteller von Kosmetik, Textilien und Arzneimitteln über das Verursacherprinzip finanziell am Ausbau einer vierten Reinigungsstufe beteiligt werden, statt die Kosten allein auf die Wasserrechnungen der Bürger umzulegen.',
                marks: [
                  ['Die Städte fordern jetzt geschlossen, dass Hersteller von Kosmetik, Textilien und Arzneimitteln über das Verursacherprinzip finanziell am Ausbau einer vierten Reinigungsstufe beteiligt werden', 'answer'],
                ],
              },
              {
                speaker: 'Sabine Reimann',
                gender: 'female',
                de: 'Ein konsequentes Verursacherprinzip wäre tatsächlich der fairste Weg – denn nur wenn Verschmutzung für Konzerne Geld kostet, entstehen rasch sauberere Materialien.',
                marks: [
                  ['Ein konsequentes Verursacherprinzip wäre tatsächlich der fairste Weg', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer weist darauf hin, dass für extrem kleine Kunststoffpartikel bislang belastbare Langzeitstudien fehlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Gebhardt (Umweltchemiker)' },
                  { key: 'c', label: 'c', text: 'Sabine Reimann (Verbraucherzentrale)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Beruhigung-dann-Warnung-Falle',
                  en: 'Reassurance-then-caution check',
                  ne: 'सुरुमा आश्वासन अनि चेतावनी पहिचान',
                },
                evidence: 'für winzigste Nanoplastik-Partikel unter einem Mikrometer fehlen uns weltweit bislang schlicht aussagekräftige Langzeitstudien',
                explain: {
                  en: 'After reassuring listeners about German tap water, environmental chemist Prof. Gebhardt warns that long-term human studies on tiny nanoplastics are still missing.',
                  ne: 'सुरुमा धाराको पानी सफा छ भनेर आश्वस्त पारेपछि रसायनविद् Prof. Gebhardt ले सूक्ष्म नानोप्लास्टिकबारे दीर्घकालीन अध्ययन नभएको चेतावनी दिन्छन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer kritisiert, dass die Verantwortung zu stark auf einzelne Käuferinnen und Käufer geschoben wird?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Gebhardt (Umweltchemiker)' },
                  { key: 'c', label: 'c', text: 'Sabine Reimann (Verbraucherzentrale)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rollen-Zuordnung',
                  en: 'Advocate-stance match',
                  ne: 'सहभागीको मुख्य तर्क पहिचान',
                },
                evidence: 'Damit wälzt man die Verantwortung einseitig auf Einzelne ab, statt Hersteller von Reifen und Kunstfaser-Textilien gesetzlich zu abriebärmeren Produkten zu verpflichten.',
                explain: {
                  en: 'Sabine Reimann from the consumer association criticizes guilt-tripping shoppers instead of legally obliging tire and textile makers to produce cleaner goods.',
                  ne: 'उपभोक्ता संस्थाकी Sabine Reimann ले उत्पादक कम्पनीलाई नियम लगाउनुको सट्टा उपभोक्तालाई मात्र दोषी देखाइएकोमा आलोचना गर्छिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer schildert eine eigene Erfahrung beim Überprüfen von Kleidungsetiketten im Familienhaushalt?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Gebhardt (Umweltchemiker)' },
                  { key: 'c', label: 'c', text: 'Sabine Reimann (Verbraucherzentrale)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Als ich zu Hause die Etiketten in unserem Wäschekorb durchgeschaut habe, bestand fast jedes bezahlbare Sporttrikot meiner Kinder und jede Fleecejacke zu hundert Prozent aus Polyester',
                explain: {
                  en: 'Surprisingly, the host herself (Frau Lindner) describes checking her family’s laundry basket and finding almost all affordable kids’ sportswear was 100% polyester.',
                  ne: 'अचम्मको कुरा, कार्यक्रम प्रस्तोता Frau Lindner आफैँले घरको लुगाको ट्याग जाँच्दा बच्चाको खेलकुद लुगा सबै पोलिएस्टर भेटिएको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer fordert bessere Filterbecken für Regenwasser entlang stark befahrener Straßen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Gebhardt (Umweltchemiker)' },
                  { key: 'c', label: 'c', text: 'Sabine Reimann (Verbraucherzentrale)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Reifen-Stichwort-Falle (b vs. c)',
                  en: 'Shared-keyword split (tires)',
                  ne: '“Reifen” शब्द दुई सहभागीमा आउने जाल',
                },
                evidence: 'brauchen wir an stark befahrenen Straßen dringend moderne Rückhaltebecken mit speziellen Boden- und Pflanzenfiltern, die dieses Regenwasser gründlich reinigen, bevor es in den nächsten Bach fließt.',
                explain: {
                  en: 'Sabine Reimann briefly mentions tire makers, but it is Prof. Gebhardt who proposes soil-and-plant filtration basins along busy roads to clean runoff before it enters streams.',
                  ne: 'Sabine Reimann ले टायर उत्पादकको नाम मात्र लिन्छिन्, तर व्यस्त सडकको वर्षाको पानी खोलामा जानुअघि छान्ने फिल्टर बेसिनको प्रस्ताव Prof. Gebhardt को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer befürwortet gesetzlich vorgeschriebene Filter in neuen Waschmaschinen als günstige Maßnahme?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Gebhardt (Umweltchemiker)' },
                  { key: 'c', label: 'c', text: 'Sabine Reimann (Verbraucherzentrale)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Filter-Verwechslungs-Falle',
                  en: 'Filter-type swap trap',
                  ne: 'फरक खाले फिल्टरमा झुक्किने जाल',
                },
                evidence: 'Wenn der Gesetzgeber fest eingebaute Mikroplastikfilter in jeder neuen Waschmaschine vorschreibt, kostet das pro Gerät nur wenige Euro mehr und fängt einen riesigen Anteil der Kunststofffasern ab',
                explain: {
                  en: 'Prof. Gebhardt discusses waterworks and kitchen jug filters; Sabine Reimann points to France and champions mandatory built-in washing-machine filters costing only a few euros.',
                  ne: 'Prof. Gebhardt भान्साको जग फिल्टरबारे बोल्छन्; नयाँ वासिङ मेसिनमै अनिवार्य सस्तो फिल्टर राख्नुपर्ने प्रस्ताव Sabine Reimann को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer berichtet davon, dass Kommunen eine Kostenbeteiligung der Hersteller beim Ausbau von Kläranlagen verlangen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Lindner)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Thomas Gebhardt (Umweltchemiker)' },
                  { key: 'c', label: 'c', text: 'Sabine Reimann (Verbraucherzentrale)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zustimmung-vs.-Quelle-Falle',
                  en: 'Agreement vs. reporter trap',
                  ne: 'सहमति जनाउने र मूल खबर दिने छुट्याउने जाल',
                },
                evidence: 'Die Städte fordern jetzt geschlossen, dass Hersteller von Kosmetik, Textilien und Arzneimitteln über das Verursacherprinzip finanziell am Ausbau einer vierten Reinigungsstufe beteiligt werden',
                explain: {
                  en: 'Sabine Reimann endorses the polluter-pays idea right afterward, but the host (Frau Lindner) is the one reporting what municipal water associations told her before the show.',
                  ne: 'Sabine Reimann ले पछि समर्थन मात्र जनाउँछिन्; प्रसारणअघि नगरका पानी संघहरूसँग कुरा गरेर यो माग सुनाउने प्रस्तोता Frau Lindner हुन्।',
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
          'Sie hören einen Vortrag der Hydrologin Prof. Dr. Claudia Bergmann über modernen Hochwasserschutz an deutschen Flüssen. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Bergmann ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Fachkonferenz für nachhaltige Wasserwirtschaft.' },
            { key: 'b', label: 'b', text: 'Bei einer Bürgerversammlung zum Bau eines neuen Hafens.' },
            { key: 'c', label: 'c', text: 'In einem Seminar für Binnenschifffahrt.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf dieser Fachkonferenz für nachhaltige Wasserwirtschaft über den Schutz unserer Flusslandschaften zu sprechen. Zu Beginn möchte ich einem häufigen Missverständnis widersprechen: Es greift deutlich zu kurz, verheerende Hochwasser ausschließlich mit stärkeren Regenfällen durch den Klimawandel zu erklären. Über ein ganzes Jahrhundert hinweg wurden Flüsse wie Rhein, Elbe und Donau begradigt, eingedeicht und bis ans Ufer bebaut – dadurch verloren sie fast achtzig Prozent ihrer natürlichen Überschwemmungsflächen, sodass jede Flutwelle heute viel schneller und höher heranrollt.',
                marks: [
                  ['Fachkonferenz für nachhaltige Wasserwirtschaft', 'clue'],
                  ['ausschließlich mit stärkeren Regenfällen durch den Klimawandel zu erklären', 'trap'],
                  ['wurden Flüsse wie Rhein, Elbe und Donau begradigt, eingedeicht und bis ans Ufer bebaut – dadurch verloren sie fast achtzig Prozent ihrer natürlichen Überschwemmungsflächen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Die klassische Antwort nach jeder Flut lautet meist: Wir bauen die Betondeiche einfach noch einen halben Meter höher. Doch genau dieser Reflex verschärft oft das Gesamtproblem. Ein höherer Wall schützt zwar kurzfristig eine einzelne Ortschaft, presst aber die gewaltigen Wassermassen noch enger zusammen und beschleunigt die Flutwelle direkt in Richtung der flussabwärts gelegenen Städte.',
                marks: [
                  ['schützt zwar kurzfristig eine einzelne Ortschaft', 'trap'],
                  ['presst aber die gewaltigen Wassermassen noch enger zusammen und beschleunigt die Flutwelle direkt in Richtung der flussabwärts gelegenen Städte', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Deshalb setzen Hydrologen heute verstärkt auf Deichrückverlegungen und die Wiederherstellung natürlicher Flussauen. Solche breiten Auenwiesen erfüllen eine doppelte Funktion: Bei Hochwasser wirken sie wie riesige flache Auffangbecken, die Millionen Kubikmeter Wasser abbremsen, und in langen sommerlichen Dürrephasen geben genau diese wassergesättigten Böden langsam wieder Feuchtigkeit an den Fluss und die Umgebung ab.',
                marks: [
                  ['Wiederherstellung natürlicher Flussauen', 'clue'],
                  ['Bei Hochwasser wirken sie wie riesige flache Auffangbecken, die Millionen Kubikmeter Wasser abbremsen, und in langen sommerlichen Dürrephasen geben genau diese wassergesättigten Böden langsam wieder Feuchtigkeit an den Fluss und die Umgebung ab', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Wie überzeugend das in der Praxis wirkt, belegte ein großes Renaturierungsprojekt an der Mittleren Elbe im Jahr zweitausenddreiundzwanzig. Dort wurde ein alter Deich auf mehreren Kilometern nach hinten verlegt, wodurch vierhundert Hektar neue Überflutungsfläche entstanden. Schon beim nächsten Winterhochwasser sank der Scheitelstand für die unterhalb liegenden Dörfer messbar ab, während seltene Amphibien und Auwälder zurückkehrten – und der Schiffsverkehr in der Fahrrinne blieb davon völlig unbeeinträchtigt.',
                marks: [
                  ['sank der Scheitelstand für die unterhalb liegenden Dörfer messbar ab, während seltene Amphibien und Auwälder zurückkehrten', 'answer'],
                  ['der Schiffsverkehr in der Fahrrinne blieb davon völlig unbeeinträchtigt', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Warum schreitet dieser Umbau dennoch so langsam voran? Das größte Hindernis liegt selten in der Technik, sondern bei den Eigentumsverhältnissen am Flussufer. Landwirte lehnen Rückhalteflächen nicht etwa aus Sturheit gegen die Natur ab; vielmehr bilden fruchtbare Flusswiesen ihre wirtschaftliche Lebensgrundlage. Solange Betroffene fürchten müssen, bei Überflutungen ohne faire, zügige Entschädigung oder gleichwertige Tauschflächen dazustehen, bleibt der Widerstand völlig nachvollziehbar.',
                marks: [
                  ['nicht etwa aus Sturheit gegen die Natur', 'trap'],
                  ['fürchten müssen, bei Überflutungen ohne faire, zügige Entschädigung oder gleichwertige Tauschflächen dazustehen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Schwere Wasserschäden treten heute allerdings längst nicht mehr nur an großen Strömen auf, sondern zunehmend nach lokalen Wolkenbrüchen mitten in dicht bebauten Städten. Viele Kommunen reagieren darauf noch immer vor allem mit immer dickeren unterirdischen Kanalrohren, die bei Extremregen trotzdem rasch überlaufen. Deutlich wirksamer ist das Konzept der Schwammstadt: Entsiegelte Parkplätze, begrünte Dächer und tiefere Baumgruben speichern Regenwasser direkt vor Ort und kühlen überhitzte Viertel im Sommer merklich ab.',
                marks: [
                  ['immer dickeren unterirdischen Kanalrohren, die bei Extremregen trotzdem rasch überlaufen', 'trap'],
                  ['Entsiegelte Parkplätze, begrünte Dächer und tiefere Baumgruben speichern Regenwasser direkt vor Ort und kühlen überhitzte Viertel im Sommer merklich ab', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Auch Hausbesitzerinnen und Hausbesitzer können viel zur eigenen Vorsorge beitragen. Statt erst bei akuter Unwetterwarnung hektisch Sandsäcke vor die Kellertür zu stapeln, empfehle ich eine nüchterne Vorbereitung im trockenen Alltag: Eine geprüfte Rückstauklappe im Abwasserrohr einbauen lassen, die Heizungsanlage bei einer Sanierung aus dem Keller nach oben verlegen und vor jedem Umbau die kostenlosen amtlichen Gefahrenkarten der Gemeinde prüfen.',
                marks: [
                  ['Statt erst bei akuter Unwetterwarnung hektisch Sandsäcke vor die Kellertür zu stapeln', 'trap'],
                  ['Eine geprüfte Rückstauklappe im Abwasserrohr einbauen lassen, die Heizungsanlage bei einer Sanierung aus dem Keller nach oben verlegen und vor jedem Umbau die kostenlosen amtlichen Gefahrenkarten der Gemeinde prüfen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Natürlich können wir historisch gewachsene Altstädte nicht einfach komplett aus den Flusstälern umsiedeln – moderne technische Schutzmauern bleiben in dicht besiedelten Zentren unverzichtbar. Aber sie funktionieren nur im Zusammenspiel mit weiten natürlichen Überflutungsräumen oberhalb der Städte und einer klugen Schwammstadt-Planung in jeder Gemeinde.',
                marks: [
                  ['historisch gewachsene Altstädte nicht einfach komplett aus den Flusstälern umsiedeln', 'trap'],
                  ['im Zusammenspiel mit weiten natürlichen Überflutungsräumen oberhalb der Städte und einer klugen Schwammstadt-Planung', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Claudia Bergmann',
                gender: 'female',
                de: 'Unser Ziel sollte also nicht mehr sein, Regenwasser wie einen lästigen Feind möglichst schnell aus der Landschaft wegzuleiten, sondern es klug zurückzuhalten – zum Schutz vor Fluten ebenso wie als Reserve für trockene Sommer. Ich danke Ihnen herzlich für Ihre Aufmerksamkeit.',
                marks: [
                  ['Regenwasser wie einen lästigen Feind möglichst schnell aus der Landschaft wegzuleiten', 'trap'],
                  ['es klug zurückzuhalten – zum Schutz vor Fluten ebenso wie als Reserve für trockene Sommer', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was betont Prof. Dr. Bergmann zu Beginn über die Ursachen schwerer Hochwasser?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie entstehen fast ausschließlich durch heftigere Niederschläge infolge des Klimawandels.' },
                  { key: 'b', label: 'b', text: 'Die großen Flüsse führen heute insgesamt mehr Wasser aus schmelzenden Gletschern.' },
                  { key: 'c', label: 'c', text: 'Jahrzehntelange Flussbegradigungen und der Verlust von Auen haben die Gefahr stark verschärft.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausschließlichkeits-Falle',
                  en: 'Single-cause trap',
                  ne: 'एउटै कारण देखाउने जाल',
                },
                evidence: 'wurden Flüsse wie Rhein, Elbe und Donau begradigt, eingedeicht und bis ans Ufer bebaut – dadurch verloren sie fast achtzig Prozent ihrer natürlichen Überschwemmungsflächen',
                explain: {
                  en: 'She stresses that blaming climate rainfall alone falls short (“greift zu kurz”); straightening rivers and wiping out nearly 80% of floodplains dramatically increased flood speed and height.',
                  ne: 'जलवायु परिवर्तनको भारी वर्षालाई मात्र दोष दिनु अपूरो हुन्छ; सय वर्षसम्म नदी सोझो पार्दा र किनारका प्राकृतिक मैदान मास्दा बाढी झन् खतरनाक भएको हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welches Problem entsteht, wenn Kommunen immer höhere Betondeiche errichten?',
                options: [
                  { key: 'a', label: 'a', text: 'Das eingeengte Wasser rast schneller und gefährlicher auf weiter unten liegende Orte zu.' },
                  { key: 'b', label: 'b', text: 'Die höheren Mauern schützen nicht einmal die unmittelbar angrenzende Ortschaft.' },
                  { key: 'c', label: 'c', text: 'Betondeiche verhindern den gesamten Schiffsverkehr bei normalem Wasserstand.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zwar-aber-Falle',
                  en: 'Short-term-vs.-downstream trap',
                  ne: '“zwar … aber” मोडको जाल',
                },
                evidence: 'Ein höherer Wall schützt zwar kurzfristig eine einzelne Ortschaft, presst aber die gewaltigen Wassermassen noch enger zusammen und beschleunigt die Flutwelle direkt in Richtung der flussabwärts gelegenen Städte.',
                explain: {
                  en: 'A taller wall may shelter one town briefly, but squeezes the water tighter and pushes a faster, higher surge straight onto downstream towns.',
                  ne: 'अग्ला पर्खालले एउटा सहरलाई तत्काल जोगाए पनि पानी झन् साँघुरो भई तल्लो तटीय सहरतिर अझ तेज वेगमा बाढी पुग्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Worin besteht der doppelte Nutzen wiederhergestellter Flussauen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie liefern fruchtbare Bauflächen und senken gleichzeitig die Stromkosten.' },
                  { key: 'b', label: 'b', text: 'Sie dämpfen Hochwasserwellen und geben in trockenen Sommern gespeicherte Feuchtigkeit ab.' },
                  { key: 'c', label: 'c', text: 'Sie leiten Regenwasser doppelt so schnell ins Meer ab.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gegenteil-Wirkungs-Falle',
                  en: 'Opposite-effect trap',
                  ne: 'उल्टो असर देखाउने जाल',
                },
                evidence: 'Bei Hochwasser wirken sie wie riesige flache Auffangbecken, die Millionen Kubikmeter Wasser abbremsen, und in langen sommerlichen Dürrephasen geben genau diese wassergesättigten Böden langsam wieder Feuchtigkeit an den Fluss und die Umgebung ab.',
                explain: {
                  en: 'Natural floodplains slow down millions of cubic meters during floods (not speed it to the sea) and release stored moisture back to rivers during summer droughts.',
                  ne: 'प्राकृतिक नदी मैदानले बाढीको बेला लाखौँ घनमिटर पानी रोक्छन् र गर्मीको सुक्खा याममा त्यही चिस्यान बिस्तारै नदी र वरपर फर्काउँछन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was zeigte das Renaturierungsprojekt an der Mittleren Elbe von 2023?',
                options: [
                  { key: 'a', label: 'a', text: 'Es senkte die Hochwasserstände flussabwärts und belebte die Natur ohne Schaden für die Schifffahrt.' },
                  { key: 'b', label: 'b', text: 'Es musste wegen großer Behinderungen für Frachtschiffe nach einem Jahr angepasst werden.' },
                  { key: 'c', label: 'c', text: 'Es schützte zwar Amphibien, hatte aber keinen messbaren Einfluss auf den Wasserstand.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nebenbedingungs-Verdrehung',
                  en: 'Flipped-condition trap',
                  ne: 'सर्त उल्ट्याउने जाल',
                },
                evidence: 'Schon beim nächsten Winterhochwasser sank der Scheitelstand für die unterhalb liegenden Dörfer messbar ab, während seltene Amphibien und Auwälder zurückkehrten – und der Schiffsverkehr in der Fahrrinne blieb davon völlig unbeeinträchtigt.',
                explain: {
                  en: 'The dike relocation measurably lowered winter flood peaks downstream, revived rare amphibians and floodplain woods, and left main-channel shipping completely unaffected.',
                  ne: 'बाँध पछाडि सार्दा तल्लो गाउँमा बाढीको उचाइ घट्यो, दुर्लभ जीव र वन फर्किए र मुख्य जलमार्गमा जहाज चल्न कुनै बाधा परेन।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Warum stoßen geplante Rückhalteflächen bei Landwirten häufig auf Widerstand?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil Bauern Naturschutzmaßnahmen aus grundsätzlicher Sturheit ablehnen.' },
                  { key: 'b', label: 'b', text: 'Weil der Bau der neuen Deiche technisch noch nicht ausgereift ist.' },
                  { key: 'c', label: 'c', text: 'Weil Betroffene ohne schnelle Entschädigung oder Tauschland ihre Existenz gefährdet sehen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorurteils-Widerlegung-Falle',
                  en: 'Rejected-stereotype trap',
                  ne: 'गलत आरोप खण्डनको जाल',
                },
                evidence: 'Solange Betroffene fürchten müssen, bei Überflutungen ohne faire, zügige Entschädigung oder gleichwertige Tauschflächen dazustehen, bleibt der Widerstand völlig nachvollziehbar.',
                explain: {
                  en: 'She rejects blaming farmers for stubbornness or technical flaws; fertile river meadows are their livelihood, and they need swift compensation or equivalent exchange land.',
                  ne: 'किसानको जिद्दीपन वा प्राविधिक कमजोरी होइन; उब्जाउ खेत डुब्दा छिटो क्षतिपूर्ति वा सट्टा जग्गा नपाउने डरले उनीहरूले विरोध गरेका हुन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welchen Vorteil bietet das Konzept der „Schwammstadt“ gegenüber größeren Kanalrohren?',
                options: [
                  { key: 'a', label: 'a', text: 'Es macht die regelmäßige Wartung städtischer Kanäle vollständig überflüssig.' },
                  { key: 'b', label: 'b', text: 'Es nimmt Regenwasser direkt vor Ort auf und kühlt zugleich überhitzte Stadtviertel.' },
                  { key: 'c', label: 'c', text: 'Es leitet Wolkenbrüche deutlich rascher in den nächstgelegenen Fluss.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Alt-vs.-Neu-Verwechslung',
                  en: 'Old-vs.-new method trap',
                  ne: 'पुरानो र नयाँ तरिका मिसिने जाल',
                },
                evidence: 'Entsiegelte Parkplätze, begrünte Dächer und tiefere Baumgruben speichern Regenwasser direkt vor Ort und kühlen überhitzte Viertel im Sommer merklich ab.',
                explain: {
                  en: 'Bigger underground pipes still overflow during cloudbursts; sponge-city features retain rainwater right where it falls and noticeably cool hot city districts.',
                  ne: 'ठूला ढलको पाइप पनि भारी वर्षामा छिट्टै भरिन्छन्; तर स्पन्ज सिटीले वर्षाको पानी त्यहीँ सोसेर राख्छ र गर्मीमा सहरलाई शीतल पनि बनाउँछ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche praktische Vorsorge empfiehlt die Referentin privaten Hauseigentümerinnen und Hauseigentümern?',
                options: [
                  { key: 'a', label: 'a', text: 'Erst unmittelbar nach einer Unwetterwarnung ausreichend Sandsäcke bereitzulegen.' },
                  { key: 'b', label: 'b', text: 'Auf eigene Kosten kleine Betondämme rund um das Grundstück zu gießen.' },
                  { key: 'c', label: 'c', text: 'Rückstauklappen einzubauen, Heizungen höher zu verlegen und Gefahrenkarten zu prüfen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Panik-vs.-Vorsorge-Falle',
                  en: 'Panic-reaction vs. prevention trap',
                  ne: 'अन्तिम घडीको हतार र पूर्वतयारी छुट्याउने जाल',
                },
                evidence: 'Eine geprüfte Rückstauklappe im Abwasserrohr einbauen lassen, die Heizungsanlage bei einer Sanierung aus dem Keller nach oben verlegen und vor jedem Umbau die kostenlosen amtlichen Gefahrenkarten der Gemeinde prüfen.',
                explain: {
                  en: 'Instead of frantic sandbagging at the last minute, she advises installing backflow valves, moving heating systems out of basements, and checking official hazard maps.',
                  ne: 'बाढी आएपछि हतारमा बालुवाको बोरा थुपार्नुको सट्टा पहिल्यै नालीमा ब्याकफ्लो भल्भ राख्ने, हिटर बेसमेन्टबाट माथि सार्ने र सरकारी जोखिम नक्सा हेर्ने सल्लाह दिन्छिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche zentrale Schlussfolgerung zieht Prof. Dr. Bergmann für die Zukunft der Wasserwirtschaft?',
                options: [
                  { key: 'a', label: 'a', text: 'Städte brauchen eine Verbindung aus technischen Schutzbauten, natürlichen Auen und lokaler Wasserspeicherung.' },
                  { key: 'b', label: 'b', text: 'Historische Altstädte sollten langfristig vollständig aus allen Flusstälern verlegt werden.' },
                  { key: 'c', label: 'c', text: 'Regenwasser muss über ausgebaute Kanäle künftig noch schneller abgeleitet werden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-Lösung-Falle',
                  en: 'Extreme-solution trap',
                  ne: 'अतिवादी समाधानको जाल',
                },
                evidence: 'moderne technische Schutzmauern bleiben in dicht besiedelten Zentren unverzichtbar. Aber sie funktionieren nur im Zusammenspiel mit weiten natürlichen Überflutungsräumen oberhalb der Städte und einer klugen Schwammstadt-Planung',
                explain: {
                  en: 'She rejects relocating historic town centers and rushing water away; true resilience pairs urban flood defenses with upstream natural floodplains and sponge-city water retention.',
                  ne: 'पुराना सहर सार्नु वा पानी छिटो बगाउनु समाधान होइन; सहरको प्राविधिक सुरक्षा, माथिल्लो भेगका प्राकृतिक मैदान र स्थानीय पानी सञ्चयको सन्तुलन नै मुख्य निष्कर्ष हो।',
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
          'Sie lesen in einem Umwelt-Blog vier Beiträge zum Thema „Wie retten und nutzen wir unsere Wälder im Klimawandel?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat ein Stück Wald innerhalb der eigenen Familie geerbt?',
          options: [
            { key: 'a', label: 'a', text: 'Lukas' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Heinrich Baumann' },
            { key: 'd', label: 'd', text: 'Nadine' },
          ],
          answer: 'd',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Waldumbau und klimafeste Forstwirtschaft',
            cards: [
              {
                key: 'a',
                title: 'Lukas (29, Mountainbiker und Landschaftsarchitekt)',
                meta: 'Umweltforum · vor 4 Stunden',
                de: 'Ich bin fast jedes Wochenende mit dem Mountainbike im Mittelgebirge unterwegs und sehe dort leider auch die Schattenseiten meines eigenen Hobbys. Wenn Radfahrer querfeldein abkürzen und neue wilde Pfade in steile Hänge fräsen, reißt der nächste Starkregen tiefe Rinnen in den empfindlichen Waldboden und schädigt das Wurzelwerk dauerhaft. Pauschale Fahrverbote und immer mehr Verbotsschilder lösen diesen Konflikt allerdings kaum. Viel besser funktioniert es dort, wo Forstämter und lokale Sportvereine gemeinsam klar ausgewiesene Strecken planen und bei regelmäßigen Pflegetagen zusammen instand halten – wer selbst mit der Schaufel geholfen hat, passt auch auf die Natur auf.',
                marks: [
                  ['Wenn Radfahrer querfeldein abkürzen und neue wilde Pfade in steile Hänge fräsen, reißt der nächste Starkregen tiefe Rinnen in den empfindlichen Waldboden und schädigt das Wurzelwerk dauerhaft', 'answer'],
                  ['Pauschale Fahrverbote und immer mehr Verbotsschilder lösen diesen Konflikt allerdings kaum', 'trap'],
                  ['wo Forstämter und lokale Sportvereine gemeinsam klar ausgewiesene Strecken planen und bei regelmäßigen Pflegetagen zusammen instand halten', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Masterstudentin der Umweltwissenschaften)',
                meta: 'Umweltforum · gestern',
                de: 'Während meines Forschungspraktikums in einem bayerischen Naturpark musste ich oft an die erfolgreichen Gemeindewälder denken, die ich aus Nepal kenne: Dort, wo Anwohner direkt mitentscheiden und Verantwortung tragen, bleiben Baumbestände langfristig deutlich stabiler als durch reine Verbote von oben. Unverständlich finde ich in Deutschland dagegen den krassen Widerspruch in der Stadtplanung – in Sonntagsreden wird der Klimaschutz beschworen, während am Stadtrand weiterhin gesunde Waldstreifen für neue Logistikhallen und breite Zufahrtsstraßen abgeholzt werden. Mut machen mir aber neue Mitmach-Apps von Universitäten, über die Freiwillige ausgetrocknete Waldbäche und kranke Bäume für die Forschung melden können.',
                marks: [
                  ['musste ich oft an die erfolgreichen Gemeindewälder denken, die ich aus Nepal kenne: Dort, wo Anwohner direkt mitentscheiden und Verantwortung tragen, bleiben Baumbestände langfristig deutlich stabiler', 'answer'],
                  ['in Sonntagsreden wird der Klimaschutz beschworen, während am Stadtrand weiterhin gesunde Waldstreifen für neue Logistikhallen und breite Zufahrtsstraßen abgeholzt werden', 'answer'],
                  ['neue Mitmach-Apps von Universitäten, über die Freiwillige ausgetrocknete Waldbäche und kranke Bäume für die Forschung melden können', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Heinrich Baumann (64, ehemaliger Revierförster)',
                meta: 'Umweltforum · vor 2 Tagen',
                de: 'Nach achtunddreißig Jahren im Forstdienst ärgern mich manchmal die schnellen Vorwürfe gegenüber meinen Vorgängern. Nach dem Zweiten Weltkrieg herrschte extreme Holznot, und nur die schnell wachsende Fichte lieferte rasch genug Bauholz für den Wiederaufbau – damals handelte man nach bestem Wissen. Heute bin ich natürlich ebenfalls für artenreiche Mischwälder, warne jedoch davor, jeden Forst komplett stillzulegen und gar kein Holz mehr zu schlagen. Wenn wir im Wohnungsbau klimaschädlichen Beton und Stahl ersetzen wollen, brauchen wir dringend nachhaltig geerntetes heimisches Holz aus bewirtschafteten Wäldern.',
                marks: [
                  ['ärgern mich manchmal die schnellen Vorwürfe gegenüber meinen Vorgängern. Nach dem Zweiten Weltkrieg herrschte extreme Holznot, und nur die schnell wachsende Fichte lieferte rasch genug Bauholz', 'answer'],
                  ['warne jedoch davor, jeden Forst komplett stillzulegen', 'clue'],
                  ['Wenn wir im Wohnungsbau klimaschädlichen Beton und Stahl ersetzen wollen, brauchen wir dringend nachhaltig geerntetes heimisches Holz aus bewirtschafteten Wäldern', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Nadine (37, private Kleinwaldbesitzerin)',
                meta: 'Umweltforum · vor 4 Tagen',
                de: 'Vor fünf Jahren habe ich von meinem Großvater vier Hektar Kiefern- und Fichtenwald geerbt, von denen inzwischen fast die Hälfte nach Dürre und Käferbefall abgestorben ist. Wer wie ich im Nebenberuf aufforsten will, verzweifelt zunächst an den staatlichen Förderanträgen: seitenlange Formulare, monatelange Wartezeiten und kostspielige Gutachten fressen einen Großteil der Hilfe wieder auf. Geholfen hat mir erst der Zusammenschluss mit zwölf anderen Kleinwaldbesitzern in unserer Gemeinde – über diese Gemeinschaft teilen wir uns nun die Kosten für Maschinen und kaufen gemeinsam trockenheitsfeste Eichen- und Esskastaniensetzlinge zu deutlich faireren Preisen.',
                marks: [
                  ['von meinem Großvater vier Hektar Kiefern- und Fichtenwald geerbt', 'clue'],
                  ['verzweifelt zunächst an den staatlichen Förderanträgen: seitenlange Formulare, monatelange Wartezeiten und kostspielige Gutachten', 'answer'],
                  ['über diese Gemeinschaft teilen wir uns nun die Kosten für Maschinen und kaufen gemeinsam trockenheitsfeste Eichen- und Esskastaniensetzlinge', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer verteidigt frühere Generationen von Forstleuten gegen pauschale Kritik wegen der vielen Fichtenwälder?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Fichten-Stichwort-Falle (c vs. d)',
              en: 'Shared-keyword split (spruces)',
              ne: '“Fichte” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'ärgern mich manchmal die schnellen Vorwürfe gegenüber meinen Vorgängern. Nach dem Zweiten Weltkrieg herrschte extreme Holznot, und nur die schnell wachsende Fichte lieferte rasch genug Bauholz',
            explain: {
              en: 'Nadine also mentions damaged spruce plots, but retired forester Heinrich Baumann defends past foresters by explaining post-war timber shortages.',
              ne: 'Nadine ले पनि सल्ला सुकेको कुरा गर्छिन्, तर युद्धपछिको काठ अभावले पुराना वनकर्मीले जानेबुझेअनुसार काम गरेका थिए भनी बचाउ गर्ने Heinrich Baumann हुन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer zieht einen Vergleich zwischen deutschen Schutzmodellen und gemeinschaftlich verwalteten Wäldern im Ausland?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gemeinschafts-Stichwort-Falle (b vs. d)',
              en: 'Community-keyword split',
              ne: '“Gemeinschaft” शब्दमा झुक्किने जाल',
            },
            evidence: 'musste ich oft an die erfolgreichen Gemeindewälder denken, die ich aus Nepal kenne: Dort, wo Anwohner direkt mitentscheiden und Verantwortung tragen, bleiben Baumbestände langfristig deutlich stabiler',
            explain: {
              en: 'Nadine joins a local German owners’ cooperative, whereas Lakshmi Shrestha compares German park models with community forests she knows from Nepal.',
              ne: 'Nadine ले जर्मनीकै साना वनमालिकको समूहबारे लेखेकी छन्; नेपालका सामुदायिक वनसँग तुलना गर्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer beklagt den hohen bürokratischen Aufwand bei staatlichen Zuschüssen für kleine Waldflächen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'verzweifelt zunächst an den staatlichen Förderanträgen: seitenlange Formulare, monatelange Wartezeiten und kostspielige Gutachten',
            explain: {
              en: 'Nadine describes pages of forms, months-long waits, and expensive assessments eating up public reforestation grants.',
              ne: 'लामा फारम, महिनौँ पर्खाइ र महँगो प्रतिवेदनले सरकारी अनुदानको फाइदा नै खाइदिने गुनासो Nadine को हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer schlägt vor, Freizeitsportler direkt in Planung und Instandhaltung fester Waldwege einzubeziehen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verbote-Stichwort-Falle (a vs. b)',
              en: 'Ban-critique split',
              ne: 'प्रतिबन्धको आलोचना छुट्याउने जाल',
            },
            evidence: 'wo Forstämter und lokale Sportvereine gemeinsam klar ausgewiesene Strecken planen und bei regelmäßigen Pflegetagen zusammen instand halten',
            explain: {
              en: 'Both Lukas and Lakshmi question top-down bans, but Lukas specifically proposes involving sports clubs in planning and maintaining designated trails.',
              ne: 'Lukas र लक्ष्मी दुवैले माथिको प्रतिबन्ध मात्र नपुग्ने बताउँछन्, तर खेलकुद क्लबलाई बाटो बनाउन र मर्मतमा संलग्न गराउने प्रस्ताव Lukas को हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer unterstreicht, dass nachhaltige Holznutzung wichtig bleibt, um klimaschädliche Baustoffe zu ersetzen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Schutz-vs.-Nutzung-Spannung',
              en: 'Protection vs. use nuance',
              ne: 'संरक्षण र उपयोग बीचको सन्तुलन',
            },
            evidence: 'Wenn wir im Wohnungsbau klimaschädlichen Beton und Stahl ersetzen wollen, brauchen wir dringend nachhaltig geerntetes heimisches Holz aus bewirtschafteten Wäldern.',
            explain: {
              en: 'Heinrich Baumann warns against locking up all forests because sustainably harvested regional timber is needed to replace carbon-heavy concrete and steel in housing.',
              ne: 'घर बनाउँदा कंक्रीट र फलामको सट्टा दिगो रूपमा निकालिएको स्थानीय काठ नभई नहुने कुरा Heinrich Baumann ले जोड दिएका छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer tut sich mit anderen Eigentümern zusammen, um Ausgaben für Geräte und Jungpflanzen zu senken?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Kosten-Fokus-Abgleich',
              en: 'Cost-sharing match',
              ne: 'खर्च बाँड्ने उपाय पहिचान',
            },
            evidence: 'über diese Gemeinschaft teilen wir uns nun die Kosten für Maschinen und kaufen gemeinsam trockenheitsfeste Eichen- und Esskastaniensetzlinge',
            explain: {
              en: 'Nadine joined twelve neighboring small forest owners to share machine expenses and buy drought-tolerant oak and chestnut saplings together.',
              ne: 'छिमेकी १२ साना वनमालिकसँग मिलेर मेसिनको खर्च बाँड्ने र सस्तोमा बिरुवा किन्ने काम Nadine ले गरेकी छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer bemängelt, dass trotz großer Klimaversprechen weiterhin Waldflächen für Gewerbe und Straßen weichen müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bau-Stichwort-Falle (b vs. c)',
              en: 'Construction-keyword split',
              ne: 'निर्माण शब्दमा झुक्किने जाल',
            },
            evidence: 'in Sonntagsreden wird der Klimaschutz beschworen, während am Stadtrand weiterhin gesunde Waldstreifen für neue Logistikhallen und breite Zufahrtsstraßen abgeholzt werden.',
            explain: {
              en: 'Heinrich mentions residential construction with wood, while Lakshmi criticizes cutting down healthy suburban woods for logistics halls and wide access roads despite climate speeches.',
              ne: 'Heinrich ले काठको घरको कुरा गर्छन्, तर जलवायु भाषण गर्दै सहरछेउको जंगल गोदाम र सडकका लागि काटिएको विरोध लक्ष्मी श्रेष्ठले गरेकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer gibt selbstkritisch zu, dass das Verlassen markierter Routen den Waldboden langfristig zerstört?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Selbstkritik-Signal',
              en: 'Self-critique cue',
              ne: 'आत्मालोचना चिन्ने प्रश्न',
            },
            evidence: 'Wenn Radfahrer querfeldein abkürzen und neue wilde Pfade in steile Hänge fräsen, reißt der nächste Starkregen tiefe Rinnen in den empfindlichen Waldboden und schädigt das Wurzelwerk dauerhaft.',
            explain: {
              en: 'As an avid mountain biker himself, Lukas openly admits that cutting illegal off-trail shortcuts causes erosion channels and lasting root damage.',
              ne: 'आफैँ माउन्टेन बाइकर भए पनि तोकिएको बाटो छाडेर जाँदा वर्षामा माटो बग्ने र रूखको जरा बिग्रने कुरा Lukas ले इमानदारीपूर्वक स्वीकारेका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer sieht digitale Bürgerprojekte positiv, bei denen Freiwillige Trockenschäden und kranke Bäume melden?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heinrich Baumann' },
              { key: 'd', label: 'd', text: 'Nadine' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Späte-Wendung-im-Beitrag',
              en: 'End-of-post detail check',
              ne: 'पोस्टको अन्तिम वाक्यको विवरण जाँच',
            },
            evidence: 'Mut machen mir aber neue Mitmach-Apps von Universitäten, über die Freiwillige ausgetrocknete Waldbäche und kranke Bäume für die Forschung melden können.',
            explain: {
              en: 'In the final sentence of her blog post, Lakshmi praises university citizen-science apps where volunteers report dried-up forest streams and diseased trees.',
              ne: 'आफ्नो पोस्टको अन्त्यमा लक्ष्मी श्रेष्ठले स्वयंसेवकले सुकेका खोल्सा र रोगी रूख रिपोर्ट गर्न मिल्ने युनिभर्सिटी एपको तारिफ गरेकी छन्।',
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
          'Sie lesen in einer Umweltzeitschrift einen Artikel über sommerliche Trockenheit und klugen Umgang mit Wasser in Städten. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Lange galt Deutschland als ein Land im dauerhaften Wasserüberfluss.“ → passt vor den Kontrast „Seit den aufeinanderfolgenden Dürresommern ab 2018 …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wenn das Wasser knapp wird: Wie Städte sich auf trockene Sommer einstellen',
            subhead: 'Sinkende Grundwasserstände zwingen Kommunen, Stadtplaner und Haushalte zum Umdenken – weit über das bloße Abdrehen des Wasserhahns hinaus',
            paragraphs: [
              {
                de: 'Lange galt Deutschland als ein Land im dauerhaften Wasserüberfluss. Seit den aufeinanderfolgenden Dürresommern ab 2018 zeigt sich jedoch ein anderes Bild: Selbst nach regenreichen Wintern haben sich die tiefen Grundwasserspeicher in weiten Teilen Ost- und Mitteldeutschlands kaum erholt. [10] Genau dieses Ungleichgewicht zwischen ausgedörrten Sommermonaten und heftigen Wolkenbrüchen stellt die regionalen Wasserversorger vor völlig neue Herausforderungen.',
                marks: [
                  ['haben sich die tiefen Grundwasserspeicher in weiten Teilen Ost- und Mitteldeutschlands kaum erholt', 'clue'],
                  ['Genau dieses Ungleichgewicht zwischen ausgedörrten Sommermonaten und heftigen Wolkenbrüchen', 'answer'],
                ],
              },
              {
                de: 'Beim Stichwort Wassersparen denken viele Menschen zuerst an kürzeres Duschen oder das Abstellen des Hahns beim Zähneputzen. Solche Alltagsgewohnheiten bleiben zwar sinnvoll, doch der direkte Trinkwasserverbrauch privater Haushalte ist hierzulande seit 1990 bereits um fast ein Viertel gesunken. [11] Allein für die Produktion einer einzigen Jeanshose oder eines Kilogramms Rindfleisch werden in fernen Anbauregionen mehrere tausend Liter Wasser benötigt.',
                marks: [
                  ['der direkte Trinkwasserverbrauch privater Haushalte ist hierzulande seit 1990 bereits um fast ein Viertel gesunken', 'clue'],
                  ['Allein für die Produktion einer einzigen Jeanshose oder eines Kilogramms Rindfleisch', 'answer'],
                ],
              },
              {
                de: 'Zugleich beginnen viele Städte, ihre eigene Infrastruktur grundlegend umzubauen. Jahrzehntelang galt in der Stadtplanung das oberste Gebot, jeden Regentropfen über dichte Asphaltflächen und Rohre möglichst schnell aus den Wohnvierteln abzuleiten. [12] Deshalb errichten Vorreiterkommunen heute große unterirdische Zisternen unter Schulhöfen und Parks, die Winterniederschläge für heiße Julitage speichern.',
                marks: [
                  ['jeden Regentropfen über dichte Asphaltflächen und Rohre möglichst schnell aus den Wohnvierteln abzuleiten', 'clue'],
                  ['Deshalb errichten Vorreiterkommunen heute große unterirdische Zisternen unter Schulhöfen und Parks', 'answer'],
                ],
              },
              {
                de: 'Auch die moderne Wohnungsarchitektur eröffnet erstaunliche Einsparpotenziale. In neueren Mehrfamilienhäusern sammeln sogenannte Grauwasseranlagen leicht verschmutztes Wasser aus Duschen und Waschbecken, reinigen es biologisch über feine Membranen und leiten es direkt in die Toilettenspülungen weiter. [13] Allerdings scheitert der nachträgliche Einbau in historischen Altbauten bislang oft an den hohen Umbaukosten für doppelte Rohrnetze.',
                marks: [
                  ['sammeln sogenannte Grauwasseranlagen leicht verschmutztes Wasser aus Duschen und Waschbecken', 'clue'],
                  ['Allerdings scheitert der nachträgliche Einbau in historischen Altbauten bislang oft an den hohen Umbaukosten', 'clue'],
                ],
              },
              {
                de: 'Im ländlichen Umland verschärfen sich unterdessen die Interessengegensätze rund um knappe Grundwasserreserven. Landwirtschaftliche Betriebe benötigen in trockenen Frühjahrsmonaten Beregnung, Industriebetriebe fordern Kühlwasser und wachsende Vororte verlangen verlässliche Leitungen für neue Baugebiete. [14] Erste Bundesländer arbeiten daher an verbindlichen Wasserstrategien, die der öffentlichen Trinkwasserversorgung ausdrücklich oberste Priorität einräumen.',
                marks: [
                  ['Landwirtschaftliche Betriebe benötigen in trockenen Frühjahrsmonaten Beregnung, Industriebetriebe fordern Kühlwasser und wachsende Vororte', 'clue'],
                  ['die der öffentlichen Trinkwasserversorgung ausdrücklich oberste Priorität einräumen', 'answer'],
                ],
              },
              {
                de: 'Langfristiger Erfolg hängt letztlich davon ab, technische Lösungen mit fairen Preissignalen und klarem Bewusstsein zu verknüpfen. Digitale Wasserzähler warnen Familien frühzeitig vor versteckten Rohrlecks, während gestaffelte Tarife maßvollen Verbrauch belohnen und übermäßigen Luxusbedarf verteuern. [15] Wer heute vorausschauend handelt, bewahrt nicht nur kühle Stadtbäume und lebendige Bäche, sondern sichert eine verlässliche Versorgung für kommende Generationen.',
                marks: [
                  ['während gestaffelte Tarife maßvollen Verbrauch belohnen und übermäßigen Luxusbedarf verteuern', 'clue'],
                  ['sichert eine verlässliche Versorgung für kommende Generationen', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Auf diese Weise lässt sich der Bedarf an kostbarem Leitungswasser in einem Wohnblock um bis zu dreißig Prozent verringern.',
              },
              {
                key: 'b',
                de: 'Deutlich stärker ins Gewicht fällt dagegen der versteckte Wasserverbrauch, der weltweit bei der Herstellung von Kleidung und Lebensmitteln entsteht.',
              },
              {
                key: 'c',
                de: 'Bereits im antiken Rom transportierten monumentale Aquädukte frisches Quellwasser über dutzende Kilometer bis in die städtischen Thermen.',
              },
              {
                key: 'd',
                de: 'So wandelt sich Wasser im öffentlichen Bewusstsein allmählich von einer selbstverständlichen Billigware zu einer wertvollen Gemeinschaftsressource.',
              },
              {
                key: 'e',
                de: 'Gerade bei kurzen, heftigen Schauern fließt das Wasser auf ausgetrockneten Böden nämlich rasch oberflächlich ab, statt tief zu versickern.',
              },
              {
                key: 'f',
                de: 'Ohne eindeutige gesetzliche Vorrangregeln droht in extrem trockenen Jahren ein offener Verteilungskampf zwischen diesen Nutzergruppen.',
              },
              {
                key: 'g',
                de: 'Darüber hinaus diskutieren europäische Reedereien seit Jahren über strengere Abgasgrenzwerte für Kreuzfahrtschiffe in Küstenhäfen.',
              },
              {
                key: 'h',
                de: 'Dieses frühere Prinzip rächt sich in Zeiten langer Hitzewellen jedoch doppelt, weil das kostbare Nass ungenutzt im nächsten Fluss verschwindet.',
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
              de: 'Erklärungs-Brücke („nämlich“ → „dieses Ungleichgewicht“)',
              en: 'Cause-bridge cohesion lock',
              ne: 'कारण-संयोजक पुल मिलान',
            },
            evidence: 'haben sich die tiefen Grundwasserspeicher in weiten Teilen Ost- und Mitteldeutschlands kaum erholt. [10] Genau dieses Ungleichgewicht zwischen ausgedörrten Sommermonaten und heftigen Wolkenbrüchen',
            explain: {
              en: 'Sentence e explains with “nämlich” why heavy showers run off dry soil instead of refilling deep groundwater, leading directly into “Genau dieses Ungleichgewicht”.',
              ne: 'वाक्य e ले भारी वर्षा सुक्खा माटोबाट बगेर जाने कारण (“nämlich”) बताउँछ, जुन लगत्तैको “Genau dieses Ungleichgewicht” सँग ठ्याक्कै जोडिन्छ।',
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
              de: 'Kontrast-Brücke („direkter Verbrauch“ → „dagegen versteckter“)',
              en: 'Direct vs. hidden contrast lock',
              ne: 'प्रत्यक्ष र लुकेको खपत बीचको तुलना',
            },
            evidence: 'der direkte Trinkwasserverbrauch privater Haushalte ist hierzulande seit 1990 bereits um fast ein Viertel gesunken. [11] Allein für die Produktion einer einzigen Jeanshose oder eines Kilogramms Rindfleisch',
            explain: {
              en: 'Sentence b contrasts direct household tap use with “versteckter Wasserverbrauch” in clothes and food, unlocking the jeans and beef example right after [11].',
              ne: 'वाक्य b ले सिधा धाराको खपतको विपरीत लुगा र खानामा लाग्ने लुकेको पानी खपतको कुरा ल्याउँछ, जसले लगत्तैको जिन्स र मासुको उदाहरण खोल्छ।',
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
              de: 'Referenz-Anker („Dieses frühere Prinzip“)',
              en: 'Pronoun-anchor check',
              ne: 'सर्वनाम संकेत मिलान',
            },
            evidence: 'jeden Regentropfen über dichte Asphaltflächen und Rohre möglichst schnell aus den Wohnvierteln abzuleiten. [12] Deshalb errichten Vorreiterkommunen heute große unterirdische Zisternen',
            explain: {
              en: 'Sentence h refers back via “Dieses frühere Prinzip” to rapid rainwater drainage and explains why losing that rain during heatwaves prompts cities (“Deshalb”) to build cisterns.',
              ne: 'वाक्य h को “Dieses frühere Prinzip” ले अघिल्लो छिटो पानी बगाउने नीतितिर संकेत गर्छ र त्यसैले (“Deshalb”) सहरले ट्यांकी बनाउन थालेको कारण जोड्छ।',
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
              de: 'Wirkung-vor-Einschränkung („Auf diese Weise“ → „Allerdings“)',
              en: 'Benefit-before-caveat flow',
              ne: 'फाइदा अनि सीमाको क्रम',
            },
            evidence: 'leiten es direkt in die Toilettenspülungen weiter. [13] Allerdings scheitert der nachträgliche Einbau in historischen Altbauten bislang oft an den hohen Umbaukosten',
            explain: {
              en: 'Sentence a quantifies the benefit of greywater reuse (“Auf diese Weise … bis zu dreißig Prozent”), setting up the “Allerdings” contrast about retrofitting old buildings.',
              ne: 'वाक्य a ले खैरो पानी पुनः प्रयोग गर्दा ३०% सम्म पानी बच्ने फाइदा दिन्छ, जसपछि लगत्तै पुराना घरको खर्चिलो अवरोध (“Allerdings”) जोडिन्छ।',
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
              de: 'Gruppen-Bezug („zwischen diesen Nutzergruppen“)',
              en: 'Group-reference lock',
              ne: 'समूह-संकेत मिलान',
            },
            evidence: 'Landwirtschaftliche Betriebe benötigen in trockenen Frühjahrsmonaten Beregnung, Industriebetriebe fordern Kühlwasser und wachsende Vororte verlangen verlässliche Leitungen für neue Baugebiete. [14] Erste Bundesländer arbeiten daher an verbindlichen Wasserstrategien',
            explain: {
              en: '“diese Nutzergruppen” in sentence f points directly to agriculture, industry, and growing towns, and “Vorrangregeln” bridges straight to “oberste Priorität”.',
              ne: 'वाक्य f को “diese Nutzergruppen” ले कृषि, उद्योग र नयाँ बस्तीलाई जनाउँछ र प्राथमिकता नियमको कुराले लगत्तैको सरकारी रणनीतिसँग पुल बनाउँछ।',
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
              de: 'Ablenker-Ausschluss (c & g)',
              en: 'Off-topic distractor elimination',
              ne: 'अप्रासंगिक वाक्य (c र g) हटाउने जाँच',
            },
            evidence: 'während gestaffelte Tarife maßvollen Verbrauch belohnen und übermäßigen Luxusbedarf verteuern. [15] Wer heute vorausschauend handelt',
            explain: {
              en: 'Sentence d (“So wandelt sich Wasser im öffentlichen Bewusstsein …”) sums up how smart meters and tiered pricing reshape awareness. Sentences c (ancient Rome) and g (cruise-ship exhaust) do not fit anywhere.',
              ne: 'वाक्य d ले मिटर र तहगत शुल्कले पानीप्रतिको सोच कसरी बदल्छ भनी निष्कर्ष दिन्छ। वाक्य c (प्राचीन रोम) र g (क्रुज जहाज) प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über Mikroplastik im Wasserkreislauf. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Unsichtbare Spuren im Glas: Was Forschung und Wasserwerke gegen Mikroplastik tun',
            subhead: 'Winzige Kunststoffpartikel finden sich inzwischen selbst in entlegenen Bergseen – doch pauschale Panik verdeckt, wo die eigentlichen Quellen liegen',
            paragraphs: [
              {
                de: 'Kaum ein Umweltthema hat in den letzten Jahren so viele besorgte Schlagzeilen hervorgerufen wie Funde von Mikroplastik in Flüssen, Grundwasser und Lebensmitteln. Dass das Thema plötzlich allgegenwärtig scheint, liegt jedoch weder an einer plötzlichen Verschlechterung deutscher Trinkwasserstandards noch an nachlässigen Kontrollen in den Wasserwerken. Vielmehr ermöglichen hochauflösende Lasermikroskope erst seit wenigen Jahren, winzige Fragmente im Mikrometerbereich überhaupt zuverlässig zu zählen – Messwerte, die früher schlicht unsichtbar blieben, sorgen nun schnell für dramatische Überschriften.',
                marks: [
                  ['weder an einer plötzlichen Verschlechterung deutscher Trinkwasserstandards noch an nachlässigen Kontrollen', 'trap'],
                  ['ermöglichen hochauflösende Lasermikroskope erst seit wenigen Jahren, winzige Fragmente im Mikrometerbereich überhaupt zuverlässig zu zählen', 'answer'],
                ],
              },
              {
                de: 'Wie riskant diese winzigen Teilchen für den menschlichen Körper wirklich sind, beurteilt der Toxikologe Dr. Farid Mansour auffallend differenziert. Für akute Vergiftungen durch Leitungswasser gebe es bislang keinerlei medizinische Belege, und größere Partikel schieden Menschen in der Regel unverändert wieder aus. Seine eigentliche Sorge gilt jedoch extrem kleinen Nanoplastik-Partikeln: Weil sie theoretisch Zellgrenzen überwinden und sich über Jahrzehnte im Organismus anreichern könnten, hält Mansour vorbeugende Maßnahmen für zwingend geboten, bevor letzte Beweise vorliegen.',
                marks: [
                  ['Für akute Vergiftungen durch Leitungswasser gebe es bislang keinerlei medizinische Belege', 'trap'],
                  ['Seine eigentliche Sorge gilt jedoch extrem kleinen Nanoplastik-Partikeln: Weil sie theoretisch Zellgrenzen überwinden und sich über Jahrzehnte im Organismus anreichern könnten', 'answer'],
                ],
              },
              {
                de: 'Wer das Problem wirksam eindämmen will, muss genau wissen, woher die Kunststoffe in Flüssen wie Rhein und Elbe tatsächlich stammen. Eine groß angelegte Messreihe zweier Umweltinstitute brachte dabei ein für viele Bürger unerwartetes Ergebnis zutage: Kosmetische Peeling-Gele, über Jahre hinweg das bekannteste Ziel öffentlicher Kampagnen und inzwischen weitgehend verboten, machten nur noch einen winzigen Bruchteil aus. Den mit Abstand größten Anteil bildeten hingegen der tägliche Abrieb von Autoreifen auf Asphaltstraßen sowie mikroskopische Fasern aus synthetischer Alltagskleidung.',
                marks: [
                  ['Kosmetische Peeling-Gele, über Jahre hinweg das bekannteste Ziel öffentlicher Kampagnen und inzwischen weitgehend verboten, machten nur noch einen winzigen Bruchteil aus', 'trap'],
                  ['Den mit Abstand größten Anteil bildeten hingegen der tägliche Abrieb von Autoreifen auf Asphaltstraßen sowie mikroskopische Fasern aus synthetischer Alltagskleidung', 'answer'],
                ],
              },
              {
                de: 'In der Politik wird häufig gefordert, sämtliche kommunalen Kläranlagen rasch mit modernster Ultrafiltration und Aktivkohle nachzurüsten. Die Verfahrenstechnik selbst ist dabei kaum noch der Engpass, denn moderne Versuchsanlagen halten bereits über fünfundneunzig Prozent der Partikel zuverlässig zurück. Verbandsingenieure weisen jedoch warnend auf die Kehrseite hin: Der erhebliche zusätzliche Strombedarf und die hohen Investitionskosten würden die Abwassergebühren drastisch in die Höhe treiben und vor allem kleine ländliche Gemeinden ohne Bundesförderung finanziell überfordern.',
                marks: [
                  ['Die Verfahrenstechnik selbst ist dabei kaum noch der Engpass', 'trap'],
                  ['Der erhebliche zusätzliche Strombedarf und die hohen Investitionskosten würden die Abwassergebühren drastisch in die Höhe treiben und vor allem kleine ländliche Gemeinden ohne Bundesförderung finanziell überfordern', 'answer'],
                ],
              },
              {
                de: 'Dass es auch vorbeugend an der Quelle geht, demonstriert seit gut einem Jahr ein gemeinsames Industrieprojekt in Baden-Württemberg. Textilforscher und Waschmaschinen-Ingenieure entwickelten dort besonders dicht gewebte Recyclingstoffe, die beim Waschen bis zu siebzig Prozent weniger Fasern verlieren, kombiniert mit einem einfach zu reinigenden Flusenmodul. Zwar liegen die Herstellungskosten dieser Gewebe leicht über herkömmlicher Billigware, doch beteiligte Sport- und Outdoor-Marken berichten von großer Bereitschaft der Kundschaft, für langlebige und faserarme Kleidung etwas mehr zu bezahlen.',
                marks: [
                  ['besonders dicht gewebte Recyclingstoffe, die beim Waschen bis zu siebzig Prozent weniger Fasern verlieren', 'answer'],
                  ['Zwar liegen die Herstellungskosten dieser Gewebe leicht über herkömmlicher Billigware, doch beteiligte Sport- und Outdoor-Marken berichten von großer Bereitschaft der Kundschaft', 'answer'],
                ],
              },
              {
                de: 'Aus dem Gesamtbild lässt sich eine nüchterne Lehre ziehen: Weder der panische Umstieg auf teures Flaschenwasser noch das passive Warten auf ein weltweites Verbot sämtlicher Kunststoffe führt realistisch weiter. Wirksamer Gewässerschutz setzt ganz am Anfang der Produktkette an – durch verbindliche Abrieb-Grenzwerte für Reifen und Textilien, bessere Straßenwasser-Reinigung und eine transparente Aufklärung, die das berechtigte Vertrauen in streng kontrolliertes Leitungswasser nicht leichtfertig verspielt.',
                marks: [
                  ['Weder der panische Umstieg auf teures Flaschenwasser noch das passive Warten auf ein weltweites Verbot sämtlicher Kunststoffe führt realistisch weiter', 'trap'],
                  ['Wirksamer Gewässerschutz setzt ganz am Anfang der Produktkette an – durch verbindliche Abrieb-Grenzwerte für Reifen und Textilien, bessere Straßenwasser-Reinigung und eine transparente Aufklärung', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum taucht Mikroplastik laut dem ersten Absatz plötzlich so häufig in den Medien auf?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die gesetzlichen Trinkwasserstandards in Deutschland gesenkt wurden.' },
              { key: 'b', label: 'b', text: 'Weil moderne Messgeräte winzige Partikel erst seit Kurzem sichtbar machen können.' },
              { key: 'c', label: 'c', text: 'Weil viele Wasserwerke ihre regelmäßigen Laborprüfungen ausgesetzt haben.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-noch-Falle',
              en: 'Neither-nor trap',
              ne: '“weder … noch” अस्वीकार जाल',
            },
            evidence: 'ermöglichen hochauflösende Lasermikroskope erst seit wenigen Jahren, winzige Fragmente im Mikrometerbereich überhaupt zuverlässig zu zählen',
            explain: {
              en: 'Standards did not drop and labs did not skip tests (“weder … noch”). High-resolution laser microscopes only recently made tiny micrometer particles countable.',
              ne: 'मापदण्ड घटेको वा जाँच रोकिएको होइन; आधुनिक लेजर माइक्रोस्कोपले केही वर्षयता मात्र ती सूक्ष्म कण गन्न सकिने बनाएकोले चर्चा बढेको हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie schätzt der Toxikologe Dr. Farid Mansour das Gesundheitsrisiko durch Mikroplastik ein?',
            options: [
              { key: 'a', label: 'a', text: 'Er sieht keine akute Vergiftungsgefahr, mahnt aber wegen möglicher Langzeitfolgen von Nanoplastik zur Vorsorge.' },
              { key: 'b', label: 'b', text: 'Er hält sämtliche Kunststoffpartikel im Trinkwasser für nachweislich harmlos.' },
              { key: 'c', label: 'c', text: 'Er rechnet bereits bei größeren Partikeln mit sofortigen Schäden in menschlichen Zellen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Nuancen-Genauigkeit',
              en: 'Balanced-stance check',
              ne: 'सन्तुलित वैज्ञानिक धारणा जाँच',
            },
            evidence: 'Für akute Vergiftungen durch Leitungswasser gebe es bislang keinerlei medizinische Belege ... Seine eigentliche Sorge gilt jedoch extrem kleinen Nanoplastik-Partikeln: Weil sie theoretisch Zellgrenzen überwinden und sich über Jahrzehnte im Organismus anreichern könnten',
            explain: {
              en: 'Mansour says there is no evidence of acute poisoning and larger fragments pass through, yet he urges precaution because ultra-small nanoplastics could cross cell walls over decades.',
              ne: 'तत्काल विषालु असरको प्रमाण छैन र ठूला कण बाहिर निस्कन्छन्, तर अति सूक्ष्म नानोप्लास्टिक दशकौँमा कोषभित्र जम्मा हुन सक्ने भएकाले पूर्वसावधानी चाहिन्छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Was ergab die umfangreiche Messreihe an Rhein und Elbe über die Hauptquellen der Partikel?',
            options: [
              { key: 'a', label: 'a', text: 'Kosmetische Peeling-Produkte verursachen weiterhin mehr als die Hälfte der Belastung.' },
              { key: 'b', label: 'b', text: 'Industrielle Verpackungsabfälle stellen die einzige messbare Quelle dar.' },
              { key: 'c', label: 'c', text: 'Vor allem Reifenabrieb auf Straßen und Fasern aus synthetischer Kleidung dominieren.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Klischee-Korrektur-Falle',
              en: 'Outdated-culprit trap',
              ne: 'पुरानो चर्चित कारणमा झुक्किने जाल',
            },
            evidence: 'Den mit Abstand größten Anteil bildeten hingegen der tägliche Abrieb von Autoreifen auf Asphaltstraßen sowie mikroskopische Fasern aus synthetischer Alltagskleidung.',
            explain: {
              en: 'Cosmetic exfoliants now account for only a tiny fraction; road tire wear and synthetic clothing fibers make up by far the largest share.',
              ne: 'कस्मेटिक पिलिङको हिस्सा अहिले एकदम सानो छ; सबैभन्दा ठूलो स्रोत सडकमा घिस्रिने गाडीका टायर र सिन्थेटिक लुगाका रेशा हुन्।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welches Hauptproblem sehen Ingenieure beim flächendeckenden Einbau von Ultrafiltration in Kläranlagen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Filtertechnik hält derzeit weniger als die Hälfte der Partikel zurück.' },
              { key: 'b', label: 'b', text: 'Der hohe Strom- und Finanzbedarf würde Gebühren erhöhen und kleinere Gemeinden überlasten.' },
              { key: 'c', label: 'c', text: 'Aktivkohlefilter funktionieren ausschließlich in großen Küstenstädten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Technik-vs.-Kosten-Falle',
              en: 'Tech-feasibility vs. cost trap',
              ne: 'प्रविधि र खर्च छुट्याउने जाल',
            },
            evidence: 'Der erhebliche zusätzliche Strombedarf und die hohen Investitionskosten würden die Abwassergebühren drastisch in die Höhe treiben und vor allem kleine ländliche Gemeinden ohne Bundesförderung finanziell überfordern.',
            explain: {
              en: 'Technically the filters already capture over 95% of particles; the bottleneck is heavy power consumption and high costs that overwhelm rural municipalities.',
              ne: 'प्रविधिले त ९५% भन्दा बढी कण छान्छ, तर धेरै बिजुली र लगानी खर्चले गर्दा साना ग्रामीण नगरपालिकालाई आर्थिक भार थेग्न गाह्रो पर्छ।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet das Textil- und Waschmaschinenprojekt in Baden-Württemberg?',
            options: [
              { key: 'a', label: 'a', text: 'Dicht gewebte Stoffe reduzieren den Faserverlust stark und finden trotz leicht höherer Kosten Akzeptanz.' },
              { key: 'b', label: 'b', text: 'Die neuen Stoffe sind deutlich günstiger als herkömmliche Kleidung, verlieren aber viele Fasern.' },
              { key: 'c', label: 'c', text: 'Kundinnen und Kunden lehnen die neuen Outdoor-Stoffe wegen des Preises weitgehend ab.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zwar-doch-Falle',
              en: 'Although-yet flip trap',
              ne: '“zwar … doch” उल्टो पारेको जाल',
            },
            evidence: 'besonders dicht gewebte Recyclingstoffe, die beim Waschen bis zu siebzig Prozent weniger Fasern verlieren ... Zwar liegen die Herstellungskosten dieser Gewebe leicht über herkömmlicher Billigware, doch beteiligte Sport- und Outdoor-Marken berichten von großer Bereitschaft der Kundschaft',
            explain: {
              en: 'Production costs are slightly higher (“Zwar …”), yet the tighter weave cuts fiber shedding by up to 70% and outdoor shoppers show strong willingness to pay.',
              ne: 'उत्पादन खर्च अलिकति बढी भए पनि यी कपडाले ७०% कम रेशा छाड्छन् र ग्राहकले टिकाउ कपडाका लागि थोरै बढी तिर्न तत्परता देखाएका छन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel am Ende im Hinblick auf den Schutz vor Mikroplastik?',
            options: [
              { key: 'a', label: 'a', text: 'Verbraucher sollten aus Vorsicht vollständig auf abgefülltes Flaschenwasser umsteigen.' },
              { key: 'b', label: 'b', text: 'Nur ein sofortiges weltweites Verbot sämtlicher Kunststoffe kann unsere Gewässer retten.' },
              { key: 'c', label: 'c', text: 'Verbindliche Produktstandards, bessere Straßenwasserfilter und sachliche Aufklärung sind der richtige Weg.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced conclusion',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Wirksamer Gewässerschutz setzt ganz am Anfang der Produktkette an – durch verbindliche Abrieb-Grenzwerte für Reifen und Textilien, bessere Straßenwasser-Reinigung und eine transparente Aufklärung',
            explain: {
              en: 'The author dismisses both panic-buying bottled water and waiting for a total global plastics ban, advocating upstream standards, road-runoff filtration, and transparent communication.',
              ne: 'आत्तिएर बोतलको पानी किन्नु वा विश्वव्यापी प्लास्टिक प्रतिबन्ध कुर्नु समाधान होइन; सुरुमै उत्पादन मापदण्ड, सडकको पानी छान्ने व्यवस्था र स्पष्ट जानकारी आवश्यक छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten gefährdete Häuser an Flussufern dauerhaft umgesiedelt und Flächen renaturiert werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand ist überzeugt, dass immer höhere Schutzmauern und Pumpen am Ufer künftige Extremfluten nicht aufhalten können.',
          options: [],
          answer: 'c (Martin, 58)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Hochwasserschutz und Rückbau an deutschen Flüssen',
            cards: [
              {
                key: 'a',
                title: 'Petra (49)',
                meta: 'Kommentar a',
                de: 'Wer aus der Ferne leichtfertig Umsiedlungen fordert, kennt unsere gewachsenen Flussstädte nicht. Unsere Altstadt besteht seit Jahrhunderten, hier leben Handwerker, Läden und Generationen von Familien. Statt ganze Viertel aufzugeben, sollten wir moderne mobile Schutzwände ausbauen und gleichzeitig strikt verbieten, noch ein einziges neues Baugebiet im Überschwemmungsbereich auszuweisen.',
                marks: [
                  ['Statt ganze Viertel aufzugeben', 'clue'],
                  ['moderne mobile Schutzwände ausbauen und gleichzeitig strikt verbieten, noch ein einziges neues Baugebiet im Überschwemmungsbereich auszuweisen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jannis (24)',
                meta: 'Kommentar b',
                de: 'Ich engagiere mich seit vier Jahren ehrenamtlich beim Technischen Hilfswerk. Vor drei Jahren haben wir drei Nächte lang tausende Sandsäcke geschleppt, nur um zwei Jahre später wieder dieselben vollgelaufenen Keller leerzupumpen. Staatliche Wiederaufbauhilfen darf es in Hochrisikozonen künftig nur noch geben, wenn Häuser wirklich hochwasserfest saniert werden oder Betroffene den Umzug auf sicherere Flächen annehmen.',
                marks: [
                  ['ehrenamtlich beim Technischen Hilfswerk', 'clue'],
                  ['Staatliche Wiederaufbauhilfen darf es in Hochrisikozonen künftig nur noch geben, wenn Häuser wirklich hochwasserfest saniert werden oder Betroffene den Umzug auf sicherere Flächen annehmen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Martin (58)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Jahrzehntelang haben wir geglaubt, die Natur mit immer höheren Betonmauern und stärkeren Pumpen bezwingen zu können. Jedes Jahrhundert-Hochwasser beweist das Gegenteil: Spätestens wenn der Pegel Rekorde bricht, holt sich der Fluss seinen alten Raum zurück – wir müssen ihm endlich wieder breite Auen lassen.',
                marks: [
                  ['mit immer höheren Betonmauern und stärkeren Pumpen bezwingen zu können', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Aylin (35)',
                meta: 'Kommentar d',
                de: 'Als Stadtplanerin stört mich, dass sich die gesamte Diskussion nur um große Ströme wie Rhein oder Donau dreht. Mindestens genauso zerstörerisch sind heute sommerliche Sturzfluten abseits großer Flüsse, wenn versiegelte Steilhänge und große Supermarkt-Parkplätze das Wasser ungebremst in kleine Dörfer schießen lassen. Jedes neue Gewerbedach braucht eine verbindliche Pflicht zur Regenwasserrückhaltung.',
                marks: [
                  ['sommerliche Sturzfluten abseits großer Flüsse', 'clue'],
                  ['Jedes neue Gewerbedach braucht eine verbindliche Pflicht zur Regenwasserrückhaltung', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Gerhard (67)',
                meta: 'Kommentar e',
                de: 'Ich bewirtschafte seit vierzig Jahren Wiesen nahe der Donau und bin gar nicht gegen Flutpolder, die Städte flussabwärts retten. Aber wenn mein Grünland im Ernstfall geflutet und mit Schlamm bedeckt wird, brauche ich eine schnelle, unbürokratische Entschädigung für Ernteausfälle und Reinigung statt jahrelanger Gutachterstreits vor Gericht.',
                marks: [
                  ['bin gar nicht gegen Flutpolder', 'clue'],
                  ['brauche ich eine schnelle, unbürokratische Entschädigung für Ernteausfälle und Reinigung statt jahrelanger Gutachterstreits vor Gericht', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Tanja (41)',
                meta: 'Kommentar f',
                de: 'Wir haben im letzten August mit unseren beiden Kindern eine herrliche fünftägige Kanutour auf einem ruhigen Nebenfluss in Brandenburg gemacht. Wenn mehr naturnahe Campingplätze entlang der Ufer zusätzlich Leihräder und regionale Frühstücksbrötchen anbieten würden, könnten noch viel mehr Familien ihren Urlaub ganz ohne Flugreise verbringen.',
                marks: [
                  ['fünftägige Kanutour auf einem ruhigen Nebenfluss', 'trap'],
                  ['mehr naturnahe Campingplätze entlang der Ufer', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Konrad (53)',
                meta: 'Kommentar g',
                de: 'Aus meiner Arbeit in der Versicherungsbranche weiß ich, wie viele Eigentümer das reale Risiko ihres Grundstücks völlig unterschätzen. Eine allgemeine Pflichtversicherung gegen Elementarschäden mit transparenten, nach Gefährdungsklassen gestaffelten Beiträgen würde sofort ehrlich zeigen, wo Bauen unverantwortlich teuer wird – ganz ohne staatliche Zwangsumsiedlung.',
                marks: [
                  ['Eine allgemeine Pflichtversicherung gegen Elementarschäden mit transparenten, nach Gefährdungsklassen gestaffelten Beiträgen', 'answer'],
                  ['ganz ohne staatliche Zwangsumsiedlung', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Leonie (21)',
                meta: 'Kommentar h',
                de: 'Auf einer Exkursion meines Geografiestudiums in Bayern haben wir erlebt, wie ein schnurgerader Betonkanal wieder in einen geschwungenen Fluss mit Kiesbänken verwandelt wurde. Das Projekt hat nicht nur die Flutwelle für die Nachbarstadt spürbar abgebremst, sondern den Bewohnern zugleich ein wunderbares, kühles Naherholungsgebiet für heiße Sommertage geschenkt.',
                marks: [
                  ['wie ein schnurgerader Betonkanal wieder in einen geschwungenen Fluss mit Kiesbänken verwandelt wurde', 'clue'],
                  ['nicht nur die Flutwelle für die Nachbarstadt spürbar abgebremst, sondern den Bewohnern zugleich ein wunderbares, kühles Naherholungsgebiet für heiße Sommertage geschenkt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer fordert aufgrund eigener Einsatzerfahrung, staatliche Hilfsgelder an Schutzmaßnahmen oder einen Umzug zu knüpfen?',
            options: [
              { key: 'a', label: 'a', text: 'Petra' },
              { key: 'b', label: 'b', text: 'Jannis' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gerhard' },
              { key: 'f', label: 'f', text: 'Tanja' },
              { key: 'g', label: 'g', text: 'Konrad' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Umzug-Stichwort-Falle (a vs. b vs. g)',
              en: 'Relocation-keyword split',
              ne: 'बसाइँसराइ शब्दमा झुक्किने जाल',
            },
            evidence: 'ehrenamtlich beim Technischen Hilfswerk ... Staatliche Wiederaufbauhilfen darf es in Hochrisikozonen künftig nur noch geben, wenn Häuser wirklich hochwasserfest saniert werden oder Betroffene den Umzug auf sicherere Flächen annehmen.',
            explain: {
              en: 'Emergency volunteer Jannis (b) is tired of pumping out the same flooded basements and demands tying rebuilding aid to flood-proofing or relocating.',
              ne: 'उद्धार स्वयंसेवक Jannis (b) ले एउटै घर पटक-पटक डुब्ने देखेकाले सरकारी सहायतालाई बाढी-सुरक्षित मर्मत वा सुरक्षित ठाउँमा सर्ने सर्तसँग जोड्नुपर्ने माग गर्छन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer ist bereit, eigene Flächen im Notfall fluten zu lassen, verlangt dafür aber rasche finanzielle Entschädigung?',
            options: [
              { key: 'a', label: 'a', text: 'Petra' },
              { key: 'b', label: 'b', text: 'Jannis' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gerhard' },
              { key: 'f', label: 'f', text: 'Tanja' },
              { key: 'g', label: 'g', text: 'Konrad' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Bedingte-Zustimmung-Erkennung',
              en: 'Conditional-cooperation match',
              ne: 'सर्तसहितको सहमति पहिचान',
            },
            evidence: 'bin gar nicht gegen Flutpolder ... brauche ich eine schnelle, unbürokratische Entschädigung für Ernteausfälle und Reinigung statt jahrelanger Gutachterstreits vor Gericht.',
            explain: {
              en: 'Farmer Gerhard (e) accepts using his riverside meadows as emergency flood polders if lost crops and mud cleanup are compensated swiftly without court battles.',
              ne: 'किसान Gerhard (e) आफ्नो खेतलाई आपतकालीन बाढी रोक्ने ठाउँ बनाउन तयार छन्, तर बाली क्षति र सरसफाइको छिटो क्षतिपूर्ति चाहन्छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer lehnt das Aufgeben historischer Ortskerne ab und setzt auf mobile Schutzsysteme sowie Baustopps für neue Gebiete?',
            options: [
              { key: 'a', label: 'a', text: 'Petra' },
              { key: 'b', label: 'b', text: 'Jannis' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gerhard' },
              { key: 'f', label: 'f', text: 'Tanja' },
              { key: 'g', label: 'g', text: 'Konrad' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Mauer-vs.-Mobilwand-Falle (a vs. c)',
              en: 'Fixed-wall vs. mobile-barrier split',
              ne: 'स्थायी पर्खाल र मोबाइल पर्खाल छुट्याउने',
            },
            evidence: 'Statt ganze Viertel aufzugeben, sollten wir moderne mobile Schutzwände ausbauen und gleichzeitig strikt verbieten, noch ein einziges neues Baugebiet im Überschwemmungsbereich auszuweisen.',
            explain: {
              en: 'Petra (a) defends preserving historic riverside towns by expanding mobile flood barriers while strictly banning any new construction in flood zones.',
              ne: 'Petra (a) ले पुराना सहर नत्यागी आधुनिक मोबाइल सुरक्षा पर्खाल बनाउने र डुबान क्षेत्रमा नयाँ निर्माणमा कडा रोक लगाउने सुझाव दिएकी छन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer möchte Bauwilligen das Risiko von Grundstücken über verpflichtende, risikogerechte Versicherungsbeiträge verdeutlichen?',
            options: [
              { key: 'a', label: 'a', text: 'Petra' },
              { key: 'b', label: 'b', text: 'Jannis' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gerhard' },
              { key: 'f', label: 'f', text: 'Tanja' },
              { key: 'g', label: 'g', text: 'Konrad' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Geld-Instrument-Zuordnung',
              en: 'Financial-mechanism match',
              ne: 'बिमा उपाय चिन्ने प्रश्न',
            },
            evidence: 'Eine allgemeine Pflichtversicherung gegen Elementarschäden mit transparenten, nach Gefährdungsklassen gestaffelten Beiträgen würde sofort ehrlich zeigen, wo Bauen unverantwortlich teuer wird',
            explain: {
              en: 'Insurance specialist Konrad (g) backs compulsory natural-hazard insurance with risk-tiered premiums so land buyers see clearly where building is unsafe.',
              ne: 'बिमा क्षेत्रका Konrad (g) ले जोखिमअनुसारको प्रिमियम भएको अनिवार्य प्राकृतिक प्रकोप बिमा लागू गरे सुरक्षित र जोखिमयुक्त जग्गा आफैँ छुट्टिने बताउँछन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer lenkt den Blick auf Starkregen abseits großer Flüsse und fordert Rückhaltemaßnahmen bei gewerblichen Neubauten?',
            options: [
              { key: 'a', label: 'a', text: 'Petra' },
              { key: 'b', label: 'b', text: 'Jannis' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gerhard' },
              { key: 'f', label: 'f', text: 'Tanja' },
              { key: 'g', label: 'g', text: 'Konrad' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Perspektivwechsel-Suche',
              en: 'Scope-shift match',
              ne: 'विषयको दायरा विस्तार पहिचान',
            },
            evidence: 'sommerliche Sturzfluten abseits großer Flüsse ... Jedes neue Gewerbedach braucht eine verbindliche Pflicht zur Regenwasserrückhaltung.',
            explain: {
              en: 'Urban planner Aylin (d) points beyond big rivers to summer flash floods off paved slopes and demands mandatory rainwater retention on every new commercial roof.',
              ne: 'सहर योजनाकार Aylin (d) ले ठूला नदीबाहिरका आकस्मिक भल-बाढी औँल्याउँदै हरेक नयाँ व्यावसायिक छतमा वर्षाको पानी रोक्ने व्यवस्था अनिवार्य गर्न माग गर्छिन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer nennt ein konkretes Beispiel, bei dem ein zurückgebauter Fluss zugleich Schutz und einen Erholungsort geschaffen hat?',
            options: [
              { key: 'a', label: 'a', text: 'Petra' },
              { key: 'b', label: 'b', text: 'Jannis' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Aylin' },
              { key: 'e', label: 'e', text: 'Gerhard' },
              { key: 'f', label: 'f', text: 'Tanja' },
              { key: 'g', label: 'g', text: 'Konrad' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Freizeit-Ablenker-Falle (Tanja f vs. Leonie h)',
              en: 'Leisure-distractor trap (f vs. h)',
              ne: 'घुमघामको जाल (Tanja f बनाम Leonie h)',
            },
            evidence: 'wie ein schnurgerader Betonkanal wieder in einen geschwungenen Fluss mit Kiesbänken verwandelt wurde. Das Projekt hat nicht nur die Flutwelle für die Nachbarstadt spürbar abgebremst, sondern den Bewohnern zugleich ein wunderbares, kühles Naherholungsgebiet für heiße Sommertage geschenkt.',
            explain: {
              en: 'Leonie (h) describes a restored Bavarian river that both slowed flood peaks and gave residents a cool recreation spot. (Tanja f is the unused off-topic distractor about a canoe holiday.)',
              ne: 'Leonie (h) ले प्राकृतिक रूप फर्काइएको नदीले बाढी रोक्नुका साथै गर्मीमा घुम्ने शीतल ठाउँ पनि दिएको उदाहरण दिन्छिन्। (Tanja f डुंगा घुमाइको मात्र कुरा गर्ने बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Wasser- und Nutzungsordnung einer Kleingartenanlage. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Wasser- und Nutzungsordnung des Kleingartenvereins „Grüne Aue e. V.“ (Auszug)',
            subhead: 'Verbindliche Bestimmungen für alle Pächterinnen und Pächter zur nachhaltigen Wassernutzung in der Gartenanlage',
            paragraphs: [
              {
                de: '(28) · Das gemeinschaftliche Trinkwassernetz der Gartenanlage wird je nach Witterung zwischen Mitte April und Ende Oktober in Betrieb genommen. Jede Parzelle verfügt über eine geeichte Einzelwasseruhr, deren Zählerstand am letzten Oktoberwochenende durch den Vorstand abgelesen wird. Undichte Anschlüsse sind dem Wasserwart unverzüglich zu melden; zudem sind alle Pächterinnen und Pächter verpflichtet, ihre eigenen Parzellenleitungen vor dem ersten Nachtfrost vollständig zu entleeren, da Schäden durch geplatzte Rohre sonst selbst getragen werden müssen.',
                marks: [
                  ['zwischen Mitte April und Ende Oktober in Betrieb genommen', 'answer'],
                  ['deren Zählerstand am letzten Oktoberwochenende durch den Vorstand abgelesen wird', 'answer'],
                  ['vor dem ersten Nachtfrost vollständig zu entleeren', 'answer'],
                  ['da Schäden durch geplatzte Rohre sonst selbst getragen werden müssen', 'trap'],
                ],
              },
              {
                de: '(29) · Zum sparsamen Umgang mit Trinkwasser wird jede Parzelle ausdrücklich angehalten, das Niederschlagswasser vom Dach der Gartenlaube in Regentonnen oder Zisternen aufzufangen. Sämtliche offenen Sammelbehälter müssen mit einem festsitzenden Deckel oder einem feinen Sicherheitsgitter versehen sein, um die Ausbreitung von Stechmücken zu verhindern und Kleintiere wie Igel vor dem Ertrinken zu schützen. Der Einbau unterirdischer Zisternen mit einem Fassungsvermögen von mehr als zweitausend Litern bedarf vor Beginn der Erdarbeiten einer schriftlichen Genehmigung des Vereinsvorstands.',
                marks: [
                  ['das Niederschlagswasser vom Dach der Gartenlaube in Regentonnen oder Zisternen aufzufangen', 'answer'],
                  ['mit einem festsitzenden Deckel oder einem feinen Sicherheitsgitter versehen sein', 'clue'],
                  ['Der Einbau unterirdischer Zisternen mit einem Fassungsvermögen von mehr als zweitausend Litern bedarf vor Beginn der Erdarbeiten einer schriftlichen Genehmigung des Vereinsvorstands', 'answer'],
                ],
              },
              {
                de: '(30) · Ruft die Stadtverwaltung eine Trockenheitswarnung aus, sind der Betrieb automatischer Rasensprenger sowie das Befüllen privater Planschbecken aus dem Vereinswassernetz mit sofortiger Wirkung untersagt; die Bewässerung beschränkt sich dann auf Gemüsebeete und junge Obstbäume in den frühen Morgen- oder späten Abendstunden. Unabhängig von der Wetterlage bleiben das Waschen von Fahrzeugen, das Ausgießen chemischer Reinigungsmittel sowie der Einsatz synthetischer Pflanzenschutzmittel auf dem gesamten Gelände verboten, um das örtliche Grundwasser dauerhaft rein zu halten.',
                marks: [
                  ['Ruft die Stadtverwaltung eine Trockenheitswarnung aus, sind der Betrieb automatischer Rasensprenger sowie das Befüllen privater Planschbecken aus dem Vereinswassernetz mit sofortiger Wirkung untersagt', 'answer'],
                  ['das Ausgießen chemischer Reinigungsmittel sowie der Einsatz synthetischer Pflanzenschutzmittel auf dem gesamten Gelände verboten, um das örtliche Grundwasser dauerhaft rein zu halten', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Kündigung des Pachtvertrags bei verspäteter Zahlung des Jahresbeitrags' },
              { key: 'b', de: 'Vorschriften zum Sammeln von Regenwasser und zum Bau von Zisternen' },
              { key: 'c', de: 'Erstattung von Reparaturkosten bei Frostschäden durch die Vereinsversicherung' },
              { key: 'd', de: 'Erlaubte Ruhezeiten für den Einsatz motorbetriebener Rasenmäher' },
              { key: 'e', de: 'Betriebszeiten der Wasserleitungen, Zählerablesung und Frostschutz' },
              { key: 'f', de: 'Zulässige Größe und Dachhöhe von Gartenlauben und Gewächshäusern' },
              { key: 'g', de: 'Einschränkungen bei Trockenheit und Schutz des Grundwassers' },
              { key: 'h', de: 'Gebührenordnung für die Nutzung von Gemeinschaftspools im Vereinsheim' },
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
            answer: 'e',
            trapTag: {
              de: 'Einzelwort-Falle („Frostschäden“ → c)',
              en: 'Single-word trap (frost damage)',
              ne: 'एउटै शब्द (Frost) मा झुक्किने जाल',
            },
            evidence: 'zwischen Mitte April und Ende Oktober in Betrieb genommen ... deren Zählerstand am letzten Oktoberwochenende durch den Vorstand abgelesen wird ... vor dem ersten Nachtfrost vollständig zu entleeren',
            explain: {
              en: 'Paragraph (28) covers all three parts of heading e: operating season (April–October), October meter reading, and draining pipes for frost protection. Heading c flips the rule — tenants pay frost damage themselves, not club insurance.',
              ne: 'अनुच्छेद (28) ले शीर्षक e का तीनै भाग समेट्छ: पानी चल्ने समय (अप्रिल–अक्टोबर), मिटर रिडिङ र तुसारोबाट पाइप जोगाउने नियम। शीर्षक c उल्टो जाल हो (बिमाले खर्च तिर्दैन)।',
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
              de: 'Nebendetail-Falle („Dach der Gartenlaube“ → f)',
              en: 'Side-detail trap (shed roof)',
              ne: 'सानो शब्द (Gartenlaube) को जाल',
            },
            evidence: 'das Niederschlagswasser vom Dach der Gartenlaube in Regentonnen oder Zisternen aufzufangen ... Der Einbau unterirdischer Zisternen mit einem Fassungsvermögen von mehr als zweitausend Litern bedarf vor Beginn der Erdarbeiten einer schriftlichen Genehmigung des Vereinsvorstands.',
            explain: {
              en: 'Paragraph (29) regulates collecting rainwater safely with covered barrels and getting board approval before digging large underground cisterns, matching heading b completely.',
              ne: 'अनुच्छेद (29) ले वर्षाको पानी संकलन गर्ने सुरक्षित नियम र २,००० लिटरभन्दा ठूलो ट्यांकी खन्नुअघि स्वीकृति लिने कुरा गर्छ, जुन शीर्षक b सँग ठ्याक्कै मिल्छ।',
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
              de: 'Stichwort-Ablenker („Planschbecken“ → h)',
              en: 'Keyword-distractor trap (pools)',
              ne: '“Pool / Planschbecken” शब्दको जाल',
            },
            evidence: 'Ruft die Stadtverwaltung eine Trockenheitswarnung aus, sind der Betrieb automatischer Rasensprenger sowie das Befüllen privater Planschbecken aus dem Vereinswassernetz mit sofortiger Wirkung untersagt ... um das örtliche Grundwasser dauerhaft rein zu halten.',
            explain: {
              en: 'Paragraph (30) pairs drought-alert watering bans with permanent bans on chemicals and car washing to keep local groundwater clean — matching heading g. Heading h invents club pool fees.',
              ne: 'अनुच्छेद (30) मा सुक्खा चेतावनीमा पानी रोक्ने नियम र भूमिगत पानी शुद्ध राख्ने स्थायी प्रतिबन्ध दुवै छन्, त्यसैले शीर्षक g मिल्छ। शीर्षक h ले काल्पनिक पुल शुल्क जोडेको छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Umweltportal zum Thema „Trinkwasser als knappes Gut – wie sollten Städte und Haushalte verantwortungsvoller damit umgehen?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, warum Trinkwasser heute bewusster als knappes Gut geschützt werden muss.',
            en: 'State your opinion on why drinking water must be protected more consciously as a scarce resource today.',
            ne: 'आज पिउने पानीलाई सीमित स्रोतका रूपमा किन अझ सचेत भई जोगाउनुपर्छ भन्ने आफ्नो धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum in Städten und Privathaushalten dennoch viel Wasser verschwendet wird.',
            en: 'Give reasons why large amounts of water are still wasted in cities and private households.',
            ne: 'सहर र घरपरिवारमा अझै पनि किन धेरै पानी खेर गइरहेको छ भन्ने कारणहरू दिनुहोस्।',
          },
          {
            de: 'Nennen Sie konkrete Möglichkeiten, wie Städte und Haushalte verantwortungsvoller mit Wasser umgehen können.',
            en: 'Name concrete ways cities and households can manage water more responsibly.',
            ne: 'सहर र घरपरिवारले अझ जिम्मेवार ढंगले पानी चलाउने ठोस उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile eines sparsameren und vorausschauenden Umgangs mit dieser Ressource.',
            en: 'Explain the advantages of a more frugal, forward-looking approach to water.',
            ne: 'पानी मितव्ययी र दूरदर्शी ढंगले चलाउँदा हुने फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets addressed in depth with concrete urban and household examples. Under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा सहर र घरका ठोस उदाहरणसहित स्पष्ट लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph essay structure with B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Um …”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको संरचना र “Angesichts …”, “Einerseits … andererseits”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final order in subordinate clauses (“dass”, “weil”, “sodass”), clean case endings, and varied modal or Konjunktiv II forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सन्तुलित वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 environment terms (“Grundwasserstände”, “versiegelte Flächen”, “Regenzisternen”, “Versorgungssicherheit”) instead of repeating “gut / viel / wichtig”.',
            ne: '“gut / viel / wichtig” नदोहोर्‍याई “Grundwasserstände”, “versiegelte Flächen”, “Regenzisternen” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `Angesichts immer häufigerer Hitzesommer und sinkender Grundwasserstände bin ich überzeugt, dass wir Trinkwasser heute viel bewusster als kostbares, endliches Gut schützen müssen. Selbst in Mitteleuropa ist eine unbegrenzte Versorgung keineswegs mehr selbstverständlich.

Dass dennoch im Alltag und in vielen Städten enorme Mengen verschwendet werden, hat mehrere Gründe. Einerseits verleiten niedrige Grundpreise manche Haushalte dazu, Ziergärten und private Pools bedenkenlos mit hochwertigem Leitungswasser zu füllen; andererseits leiten stark versiegelte Straßen wertvolles Regenwasser ungenutzt in die Kanalisation, während marode Rohrnetze Millionen Liter durch unbemerkte Lecks verlieren.

Um verantwortungsvoller mit dieser Ressource umzugehen, sollten Städte und Privatpersonen gemeinsam handeln. Kommunen könnten versiegelte Plätze aufbrechen, unterirdische Regenzisternen für öffentliche Parks errichten und digitale Leckwarnungen konsequent ausbauen. Haushalte wiederum können Regentonnen nutzen, sparsame Armaturen einbauen und beim Einkauf verstärkt auf langlebige, regional erzeugte Lebensmittel und Kleidung achten.

Ein solcher Wandel bietet entscheidende Vorteile: Er sichert langfristig eine stabile Trinkwasserqualität, bewahrt Stadtbäume sowie heimische Flüsse vor dem Austrocknen und verhindert drastische Gebührensprünge in künftigen Dürrejahren. Zusammenfassend zahlt sich ein vorausschauender Umgang mit Wasser für Natur und Gesellschaft gleichermaßen aus.`,
          marks: [
            ['bin ich überzeugt, dass wir Trinkwasser heute viel bewusster als kostbares, endliches Gut schützen müssen', 'answer'],
            ['Einerseits verleiten niedrige Grundpreise manche Haushalte dazu, Ziergärten und private Pools bedenkenlos mit hochwertigem Leitungswasser zu füllen', 'answer'],
            ['andererseits leiten stark versiegelte Straßen wertvolles Regenwasser ungenutzt in die Kanalisation', 'answer'],
            ['Um verantwortungsvoller mit dieser Ressource umzugehen, sollten Städte und Privatpersonen gemeinsam handeln', 'clue'],
            ['Kommunen könnten versiegelte Plätze aufbrechen, unterirdische Regenzisternen für öffentliche Parks errichten', 'answer'],
            ['Haushalte wiederum können Regentonnen nutzen, sparsame Armaturen einbauen', 'answer'],
            ['Er sichert langfristig eine stabile Trinkwasserqualität, bewahrt Stadtbäume sowie heimische Flüsse vor dem Austrocknen', 'answer'],
            ['Zusammenfassend zahlt sich ein vorausschauender Umgang mit Wasser für Natur und Gesellschaft gleichermaßen aus', 'clue'],
          ],
          why: {
            en: '173 words. Gives each of the 4 prompt points its own balanced paragraph, links ideas smoothly with B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Um …”, “Zusammenfassend”), and uses crisp topic vocabulary (“Grundwasserstände”, “versiegelte Plätze”, “Regenzisternen”).',
            ne: '१७३ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक वातावरणीय शब्दावलीले लेख प्रभावशाली बनेको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde, dass Trinkwasser sehr wichtig ist und alle Menschen heute mehr Wasser sparen müssen. Ohne Wasser können wir nicht leben und der Sommer wird immer wärmer.

Viele Leute verschwenden trotzdem viel Wasser, weil sie zu lange duschen oder jeden Tag ihren Garten gießen. Oft vergessen Menschen auch einfach, den Wasserhahn zuzudrehen.

Städte und Familien können auch andere Sachen machen. Zum Beispiel kann man Regenwasser sammeln oder kürzer duschen. Das ist sehr gut, weil man dann weniger Geld bezahlt und die Natur gesund bleibt. Ich hoffe, dass in Zukunft alle Leute viel besser auf das Wasser aufpassen.`,
          marks: [
            ['Ich finde, dass Trinkwasser sehr wichtig ist', 'trap'],
            ['weil sie zu lange duschen oder jeden Tag ihren Garten gießen', 'clue'],
            ['Städte und Familien können auch andere Sachen machen', 'trap'],
            ['Das ist sehr gut, weil man dann weniger Geld bezahlt und die Natur gesund bleibt', 'trap'],
          ],
          why: {
            en: 'Only 97 words (well short of the 150-word B2 target), repeats simple words (“Leute”, “Sachen”, “sehr gut”, “viel Wasser”), barely addresses urban infrastructure in bullets 2 and 3, and relies on basic “weil”-clauses without B2 connectors.',
            ne: 'जम्मा ९७ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “Leute / Sachen / sehr gut” दोहोरिएको छ, सहरको भूमिका बुँदा २ र ३ मा झन्डै छुटेको छ, र वाक्य संरचना B1 तहकै छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Reserve ~40–45 words for each bullet point so your post naturally lands around 170–185 words with zero missing points.',
            ne: 'हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १७०–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Pair city & home angles', ne: '२. सहर र घर दुवै पक्ष जोड्नुहोस्' },
            en: 'The prompt explicitly asks about BOTH cities and households — make sure paragraphs 2 and 3 mention concrete actions for each.',
            ne: 'प्रश्नले सहर र घर दुवैबारे सोधेको छ — अनुच्छेद २ र ३ मा दुवै पक्षका ठोस उदाहरण लेख्नुहोस्।',
          },
          {
            label: { en: '3. Audit grammar & length', ne: '३. व्याकरण र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Spend the final 5 minutes verifying >150 words, subordinate verb-final endings, and upgraded B2 linking phrases.',
            ne: 'अन्तिम ५ मिनेटमा १५० भन्दा बढी शब्द, सहायक वाक्यको अन्त्यको क्रिया र B2 संयोजक जाँच्नुहोस्।',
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
          'Sie pachten eine Parzelle im Kleingartenverein „Lindenblick“. Nach den letzten Nachtfrösten und starkem Regen haben Sie entdeckt, dass die gemeinschaftliche Regenwasserzisterne am Weg B beschädigt ist: Das Ablassventil tropft stark und das Überlaufrohr hat einen Riss, sodass wertvolles Regenwasser ungenutzt abfließt. Schreiben Sie eine formelle E-Mail an den Vereinsvorsitzenden, Herrn Martin Seifert. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine baldige Rückmeldung und bedanken Sie sich für das Engagement des Vorstands.',
            en: 'Politely ask for a quick reply and thank the board for its work. (Scrambled — put this 4th, right before signing off!)',
            ne: 'छिटो जवाफको शिष्ट अनुरोध गर्दै समितिको कामप्रति धन्यवाद दिनुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für eine gemeinschaftliche Reparaturaktion am Wochenende.',
            en: 'Propose a concrete joint repair session on the weekend. (Put this 3rd, right after describing the damage!)',
            ne: 'शनिबार-आइतबार सामूहिक मर्मत अभियानको ठोस प्रस्ताव राख्नुहोस्। (समस्या बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (defekte Gemeinschafts-Regenwasserzisterne in der Anlage).',
            en: 'State why you are writing (broken shared rainwater cistern in the allotment garden). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य कारण (बगैँचाको साझा वर्षा-पानी ट्यांकी बिग्रिएको) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie kurz das genaue Problem und welche Folgen der Defekt für die Anlage hat.',
            en: 'Briefly describe the exact damage and its consequences for the garden complex. (Put this 2nd, right after the occasion!)',
            ne: 'खास समस्या के हो र यसले बगैँचामा के असर पार्छ छोटकरीमा लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards developed clearly with concrete plot, damage, and repair details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, क्षति र असर, ठोस मर्मत प्रस्ताव, धन्यवाद/जवाफ अनुरोध) स्पष्ट आउनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass → Problem & Folgen → konkreter Vorschlag → Bitte um Rückmeldung & Dank → Grußformel) using diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा (Betreff → विषय → समस्या → प्रस्ताव → धन्यवाद → बिदाइ) र शिष्ट Konjunktiv II मा मिलाउने।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean subordinate clauses.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate formal community-email wording (“Pächterin”, “Ablassventil”, “Überlaufrohr”, “Reparaturaktion”, “Engagement im Vorstand”).',
            ne: 'औपचारिक सामुदायिक इमेल शब्दावली (“Pächterin”, “Ablassventil”, “Reparaturaktion”, “Engagement im Vorstand”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Defekte Gemeinschaftszisterne am Weg B – Vorschlag zur Reparaturaktion

Sehr geehrter Herr Seifert,

ich wende mich heute als Pächterin der Parzelle 18 wegen unserer gemeinschaftlichen Regenwasserzisterne am Weg B an Sie.

Nach den jüngsten Nachtfrösten und dem starken Regen der letzten Woche ist mir aufgefallen, dass sowohl das Ablassventil tropft als auch das Überlaufrohr einen deutlichen Riss aufweist. Dadurch läuft bereits wertvolles Regenwasser ungenutzt auf den Gartenweg, sodass uns im kommenden Sommer eine wichtige Gießreserve fehlen dürfte.

Ich würde Ihnen daher vorschlagen, am übernächsten Samstag ab zehn Uhr eine kleine gemeinschaftliche Reparaturaktion zu organisieren. Zwei Nachbarn aus unserem Weg würden mithelfen, und ich könnte gern passende Dichtungen aus dem Baumarkt besorgen.

Über eine kurze Rückmeldung würde ich mich sehr freuen und danke Ihnen herzlich für Ihr Engagement im Vorstand.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Defekte Gemeinschaftszisterne am Weg B – Vorschlag zur Reparaturaktion', 'clue'],
            ['ich wende mich heute als Pächterin der Parzelle 18 wegen unserer gemeinschaftlichen Regenwasserzisterne am Weg B an Sie', 'answer'],
            ['dass sowohl das Ablassventil tropft als auch das Überlaufrohr einen deutlichen Riss aufweist', 'answer'],
            ['sodass uns im kommenden Sommer eine wichtige Gießreserve fehlen dürfte', 'clue'],
            ['Ich würde Ihnen daher vorschlagen, am übernächsten Samstag ab zehn Uhr eine kleine gemeinschaftliche Reparaturaktion zu organisieren', 'answer'],
            ['Über eine kurze Rückmeldung würde ich mich sehr freuen und danke Ihnen herzlich für Ihr Engagement im Vorstand', 'answer'],
          ],
          why: {
            en: '135 words. Reorders the 4 scrambled note cards into clean formal logic (Card 3 → Card 4 → Card 2 → Card 1), opens with an exact Betreff and formal salutation, explains both defect and summer impact, proposes a concrete Saturday date with active help in polite Konjunktiv II, and closes warmly.',
            ne: '१३५ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र सम्बोधन छ, क्षति र असर स्पष्ट देखाइएको छ, र शिष्ट Konjunktiv II मा ठोस शनिबारको समय र सहयोग प्रस्ताव गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Herr Seifert,

danke für Ihre Arbeit und schreiben Sie mir bitte bald zurück. Wir können irgendwann mal am Wochenende etwas reparieren. Ich schreibe wegen der großen Regentonne am Weg. Da kommt nämlich seit Tagen Wasser raus und alles ist nass. Sie müssen das sehr schnell in Ordnung bringen, weil wir im Sommer Wasser brauchen.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Seifert', 'trap'],
            ['danke für Ihre Arbeit und schreiben Sie mir bitte bald zurück', 'trap'],
            ['irgendwann mal am Wochenende etwas reparieren', 'trap'],
            ['Ich schreibe wegen der großen Regentonne am Weg', 'clue'],
            ['Sie müssen das sehr schnell in Ordnung bringen', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 58 words (dangerously near the 50-word cutoff). Copies the scrambled card order blindly (thanking and asking for a reply before stating the problem), uses casual “Hallo / Viele Grüße”, gives no concrete date (“irgendwann mal”), and sounds demanding (“Sie müssen das sehr schnell …”).',
            ne: 'जम्मा ५८ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेख्दा समस्या नबताई धन्यवाद र जवाफ मागिएको छ, “Hallo / Viele Grüße” अनौपचारिक छ, समय अस्पष्ट (“irgendwann mal”) छ, र “Sie müssen” आदेशात्मक सुनिन्छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards in natural German email flow (1 Occasion → 2 Problem & impact → 3 Concrete proposal → 4 Reply request & thanks) before drafting.',
            ne: 'लेख्नुअघि ४ कार्डमा सही क्रम लेख्नुहोस् (१ विषय → २ समस्या र असर → ३ ठोस प्रस्ताव → ४ जवाफ अनुरोध र धन्यवाद)।',
          },
          {
            label: { en: '2. Keep formal register', ne: '२. औपचारिक शैली कायम राख्नुहोस्' },
            en: 'Include “Betreff:”, “Sehr geehrter Herr Seifert,”, lowercase opening word, polite Konjunktiv II (“würde Ihnen vorschlagen”), and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrter Herr Seifert,”, अल्पविरामपछिको सानो अक्षर, शिष्ट Konjunktiv II र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Offer concrete help', ne: '३. ठोस समय र सहयोग प्रस्ताव गर्नुहोस्' },
            en: 'Name a specific day, time, and practical contribution (neighbors helping, buying seals) instead of vague requests.',
            ne: 'अस्पष्ट आग्रहको सट्टा निश्चित बार, समय र आफूले गर्न सक्ने व्यावहारिक सहयोग स्पष्ट लेख्नुहोस्।',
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
        promptTitle: 'Thema: Schutz unserer Wälder und Gewässer – Regenwassernutzung, weniger Plastik im Alltag, Baumpflanzaktionen oder politischer Druck?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, wie Bürgerinnen und Bürger Wälder und Gewässer schützen können.',
            cue: 'Regenwassernutzung · weniger Plastik · Baumpflanzaktionen · politischer Druck',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Aufwand, Wirkung und Alltagstauglichkeit).',
            cue: 'Fokus: ehrenamtliche Baumpflanzaktionen mit regionalen Forstämtern',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen dieser Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (sichtbarer Beitrag, Gemeinschaft, Naturwissen) … andererseits (ersetzt keine Gesetze, braucht Pflege)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Fragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Aber mal ehrlich: Bringt so ein einzelner Pflanztag überhaupt etwas, wenn viele der jungen Bäume schon im nächsten heißen Sommer wieder vertrocknen?',
            en: 'Thanks for your vivid presentation! Honestly though, does a single planting day even achieve anything if many of the young trees dry out again in the very next hot summer?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! तर साँच्चै भन्नुपर्दा, धेरैजसो नयाँ बिरुवा अर्को गर्मीमै सुकेर मरे भने एक दिनको वृक्षारोपणले केही फाइदा होला र?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Welche Rolle spielt aus Ihrer Sicht politischer Druck durch strengere Umweltgesetze im Vergleich zu freiwilligen Schritten im Alltag, etwa weniger Plastik zu verbrauchen?',
            en: 'In your view, what role does political pressure through stricter environmental laws play compared to voluntary everyday steps like using less plastic?',
            ne: 'तपाईंको विचारमा दैनिक जीवनमा कम प्लास्टिक चलाउने जस्ता स्वैच्छिक कदमको तुलनामा कडा वातावरण कानुन र राजनीतिक दबाबको भूमिका कत्तिको हुन्छ?',
          },
          {
            speaker: 'Prüfer (Herr Scholz)',
            gender: 'male',
            de: 'Wie könnten Städte oder Schulen junge Menschen, die mitten in einer Großstadt ohne eigenen Garten leben, stärker für den Schutz von Wäldern und Gewässern begeistern?',
            en: 'How could cities or schools get young people living in big-city apartments without a garden more excited about protecting forests and waterways?',
            ne: 'आफ्नै बगैँचा नभएका ठूला सहरका अपार्टमेन्टमा बस्ने युवालाई वन र पानी जोगाउन सहर वा स्कुलले कसरी अझ उत्साहित बनाउन सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Schutz unserer Wälder und Gewässer“ beleuchten. Angesichts trockener Sommer, abgestorbener Fichtenwälder und Mikroplastik in Flüssen stehen uns im Alltag ganz unterschiedliche Wege offen: Man kann im Garten oder Wohnblock Regenwasser sammeln, bewusst weniger Kunststoffprodukte kaufen, sich an regionalen Baumpflanzaktionen beteiligen oder durch Petitionen und Kommunalpolitik politischen Druck für strengere Umweltgesetze aufbauen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['Regenwasser sammeln, bewusst weniger Kunststoffprodukte kaufen, sich an regionalen Baumpflanzaktionen beteiligen oder durch Petitionen und Kommunalpolitik politischen Druck für strengere Umweltgesetze aufbauen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die ehrenamtlichen Baumpflanzaktionen in Zusammenarbeit mit regionalen Forstämtern, weil ich selbst schon zweimal an einem Samstag mitgemacht habe. Dabei bereiten Försterinnen und Förster geschädigte Flächen vor, wählen passende Mischbaumarten wie Eichen und Buchen aus und zeigen den Freiwilligen am Morgen genau, wie man Setzlinge tief und stabil einsetzt. Der finanzielle Aufwand für Teilnehmende liegt bei null, man benötigt lediglich wetterfeste Kleidung, und schon nach wenigen Stunden spürt man ganz unmittelbar, wie Gemeinschaftsarbeit konkret dem Wald und dem Grundwasserspeicher hilft.',
            marks: [
              ['Genauer vorstellen möchte ich die ehrenamtlichen Baumpflanzaktionen in Zusammenarbeit mit regionalen Forstämtern', 'clue'],
              ['bereiten Försterinnen und Förster geschädigte Flächen vor, wählen passende Mischbaumarten wie Eichen und Buchen aus', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit. Ein großer Vorteil besteht darin, dass Menschen durch eigenes Anpacken eine persönliche Bindung zur Natur entwickeln und zugleich viel über klimafeste Mischwälder lernen – ähnlich wie ich es aus den Gemeindewäldern in Nepal kenne. Auf der anderen Seite darf man die Grenzen nicht übersehen: Freiwillige Pflanzaktionen ersetzen weder langfristige forstliche Pflege noch klare politische Gesetze gegen Flächenversiegelung und Gewässerverschmutzung. Zusammenfassend sollten praktisches Engagement vor Ort und politischer Druck immer Hand in Hand gehen. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit', 'clue'],
              ['dass Menschen durch eigenes Anpacken eine persönliche Bindung zur Natur entwickeln', 'answer'],
              ['Auf der anderen Seite darf man die Grenzen nicht übersehen: Freiwillige Pflanzaktionen ersetzen weder langfristige forstliche Pflege noch klare politische Gesetze', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Aber mal ehrlich: Bringt so ein einzelner Pflanztag überhaupt etwas, wenn viele der jungen Bäume schon im nächsten heißen Sommer wieder vertrocknen?',
            marks: [
              ['wenn viele der jungen Bäume schon im nächsten heißen Sommer wieder vertrocknen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein sehr berechtigter Einwand, Daniel! Genau deshalb ist es entscheidend, nicht einfach irgendwo blind Bäume zu setzen, sondern mit erfahrenen Forstämtern zusammenzuarbeiten. Die Fachleute pflanzen junge Eichen und Tannen bevorzugt im schützenden Halbschatten älterer Pionierbäume, decken den Boden mit Mulch ab und kümmern sich anschließend gemeinsam mit Patinnen und Paten um den Schutz vor Wildverbiss und sommerlicher Trockenheit.',
            marks: [
              ['Das ist ein sehr berechtigter Einwand', 'clue'],
              ['mit erfahrenen Forstämtern zusammenzuarbeiten', 'answer'],
              ['im schützenden Halbschatten älterer Pionierbäume', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Welche Rolle spielt aus Ihrer Sicht politischer Druck durch strengere Umweltgesetze im Vergleich zu freiwilligen Schritten im Alltag, etwa weniger Plastik zu verbrauchen?',
            marks: [
              ['politischer Druck durch strengere Umweltgesetze im Vergleich zu freiwilligen Schritten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Beide Ebenen bedingen einander sehr stark. Persönliche Gewohnheiten wie weniger Plastik oder sparsamer Wasserverbrauch schärfen das eigene Bewusstsein und zeigen der Politik, dass Bürgerinnen und Bürger hinter Veränderungen stehen. Die wirklich großen Hebel – wie strenge Abriebgrenzen für Autoreifen, Filterpflichten in Waschmaschinen oder ein Baustopp in Flussauen – lassen sich jedoch nur durch verbindliche Gesetze erreichen, damit Verantwortung nicht allein auf den Schultern einzelner Haushalte lastet.',
            marks: [
              ['Beide Ebenen bedingen einander sehr stark', 'clue'],
              ['schärfen das eigene Bewusstsein und zeigen der Politik', 'answer'],
              ['lassen sich jedoch nur durch verbindliche Gesetze erreichen, damit Verantwortung nicht allein auf den Schultern einzelner Haushalte lastet', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only short keywords in prep — never read full sentences off your sheet. Announce each section clearly (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer both partner and examiner questions with concrete B2 arguments.',
          ne: 'तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — कागज हेरेर पूरै वाक्य कहिल्यै नपढ्नुहोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा ठोस B2 तर्कसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep wisely', ne: '१. १५ मिनेट तयारी बुद्धिमानीपूर्वक बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword blocks for Teil 1 and keep 7 minutes to prepare your Teil 2 debate arguments.',
            ne: 'भाग १ का ४ मुख्य शब्द-समूह बनाउन ८ मिनेट लगाउनुहोस् र भाग २ को बहसको लागि ७ मिनेट बचाउनुहोस्।',
          },
          {
            label: { en: '2. Signpost every shift', ne: '२. हरेक मोडमा स्पष्ट संकेत दिनुहोस्' },
            en: 'Name all four options briefly first, zoom in on one realistic option, balance pros and cons, and close by inviting questions.',
            ne: 'सुरुमा चारै विकल्प छोटकरीमा भन्नुहोस्, एउटा विकल्प विस्तार गर्नुहोस्, फाइदा-बेफाइदा तौल्नुहोस् र प्रश्नका लागि आह्वान गर्दै टुंग्याउनुहोस्।',
          },
          {
            label: { en: '3. Nail both Q&A turns', ne: '३. दुवै प्रश्नोत्तरमा बलियो जवाफ दिनुहोस्' },
            en: 'Acknowledge each question warmly (“Das ist ein sehr berechtigter Einwand …”) and reply in 2–3 structured sentences with an example.',
            ne: 'प्रत्येक प्रश्नलाई सहजै स्वीकारेर (“Das ist ein sehr berechtigter Einwand …”) ठोस उदाहरणसहित २–३ वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte der Wasserverbrauch für private Pools und große Rasenflächen in trockenen Sommermonaten gesetzlich begrenzt werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob gesetzliche Obergrenzen im trockenen Sommer gerechtfertigt sind oder nicht.',
            cue: 'Meiner Ansicht nach … / Ich sehe pauschale Verbote skeptisch …',
          },
          {
            head: '2. Versorgungssicherheit & Fairness (Pro)',
            prompt: 'Trinkwasser ist ein Gemeinschaftsgut · Spitzennachfrage an heißen Abenden belastet Wasserwerke · Grundversorgung geht vor Luxus.',
            cue: 'Gemeinwohl & Krisenvorsorge',
          },
          {
            head: '3. Verhältnismäßigkeit & Kontrolle (Kontra)',
            prompt: 'Industrie und Landwirtschaft verbrauchen deutlich mehr · schwierige Kontrolle privater Gärten · Gefahr von Nachbarschaftsstreit.',
            cue: 'Kontrollaufwand & Eigenverantwortung',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und entwickeln Sie in der Schlussminute eine faire, praktikable Regelung.',
            cue: 'Wie wäre folgender Mittelweg …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber private Gärten und Pools machen doch nur einen winzigen Bruchteil des gesamten Wasserverbrauchs aus – verglichen mit Industrie und Landwirtschaft wirkt so ein Verbot eher wie reine Symbolpolitik!',
            en: 'But private gardens and pools make up only a tiny fraction of total water use — compared to industry and agriculture, a ban feels like pure symbolic politics!',
            ne: 'तर उद्योग र कृषिको तुलनामा निजी बगैँचा र पुलको पानी खपत त एकदम सानो हिस्सा मात्र हो — यस्तो प्रतिबन्ध त देखावटी नीति जस्तो मात्र लाग्छ नि!',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und wer soll das überhaupt in jedem einzelnen Hinterhof kontrollieren? Am Ende führen solche Verbote nur dazu, dass Nachbarn sich gegenseitig beobachten und beim Ordnungsamt anschwärzen.',
            en: 'And who is even supposed to police every single backyard? In the end, bans like that just make neighbors spy on and report each other to city authorities.',
            ne: 'अनि हरेक घरपछाडिको आँगनमा कसले निगरानी गर्ने? अन्त्यमा यस्ता प्रतिबन्धले छिमेकीबीच एकअर्काको जासुसी र उजुरी मात्र बढाउँछ नि।',
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Wären deutlich höhere Wasserpreise ab einer bestimmten Verbrauchsmenge aus Ihrer Sicht wirksamer und gerechter als direkte gesetzliche Verbote?',
            en: 'In your view, would sharply higher water prices above a certain usage threshold be more effective and fairer than direct legal bans?',
            ne: 'तपाईंको विचारमा सिधै कानुनी प्रतिबन्ध लगाउनुभन्दा निश्चित सीमाभन्दा बढी पानी चलाउँदा धेरै शुल्क लिने व्यवस्था अझ प्रभावकारी र न्यायसंगत होला?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt in die Diskussion einsteigen. Ich bin klar dafür, den Trinkwasserverbrauch für private Pools und große Zierrasenflächen in extrem trockenen Sommermonaten gesetzlich zu begrenzen. Sauberes Leitungswasser ist schließlich ein gemeinsames Grundgut: Wenn an heißen Juliabenden tausende Rasensprenger gleichzeitig laufen, geraten lokale Wasserwerke an ihre Leistungsgrenze, und die Grundversorgung für Haushalte und Krankenhäuser muss eindeutig Vorrang vor reinem Luxus haben.',
            marks: [
              ['Ich bin klar dafür, den Trinkwasserverbrauch für private Pools und große Zierrasenflächen in extrem trockenen Sommermonaten gesetzlich zu begrenzen', 'answer'],
              ['die Grundversorgung für Haushalte und Krankenhäuser muss eindeutig Vorrang vor reinem Luxus haben', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Dass die Grundversorgung vorgeht, stelle ich gar nicht infrage. Trotzdem habe ich mit gesetzlichen Verboten für Privathaushalte ein Problem: Gemessen am enormen Verbrauch von Industrie und intensiver Landwirtschaft machen private Pools nur einen winzigen Bruchteil aus. Viele Familien sparen das ganze Jahr über Wasser und fühlen sich durch pauschale Verbote schlicht ungerecht behandelt.',
            marks: [
              ['Dass die Grundversorgung vorgeht, stelle ich gar nicht infrage. Trotzdem', 'clue'],
              ['machen private Pools nur einen winzigen Bruchteil aus', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da hast du durchaus einen wichtigen Punkt – natürlich müssen auch Industrie und Landwirtschaft ihren Beitrag leisten. Allerdings geht es im Hochsommer oft gar nicht nur um die bundesweite Jahresmenge, sondern um akute lokale Spitzenlasten in einzelnen trockenen Landkreisen. Wenn dort an einem Nachmittag mehrere zehntausend Liter aus dem Trinkwassernetz in einen Pool fließen, sinkt im ganzen Ort der Leitungsdruck – und genau für solche Engpässe braucht es klare Regeln.',
            marks: [
              ['Da hast du durchaus einen wichtigen Punkt', 'clue'],
              ['geht es im Hochsommer oft gar nicht nur um die bundesweite Jahresmenge, sondern um akute lokale Spitzenlasten', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'In akuten Krisengebieten leuchtet mir das eher ein. Mich stört aber noch eine praktische Frage: Wer soll denn jede Hecke und jeden Garten kontrollieren? Wenn das Ordnungsamt kaum hinterherkommt, führt ein Verbot nur zu Misstrauen und dazu, dass Nachbarn sich gegenseitig melden. Wären deutlich höhere Preise für extremen Mehrverbrauch da nicht viel unbürokratischer?',
            marks: [
              ['Wer soll denn jede Hecke und jeden Garten kontrollieren', 'clue'],
              ['Wären deutlich höhere Preise für extremen Mehrverbrauch da nicht viel unbürokratischer', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dein Hinweis auf gestaffelte Preise gefällt mir wirklich gut, weil er ohne lästige Gartenkontrollen auskommt – allerdings allein noch nicht ausreicht, weil sehr wohlhabende Haushalte hohe Gebühren einfach in Kauf nehmen könnten. Wie wäre daher folgender Kompromiss: Erstens führen Kommunen gestaffelte Tarife mit bezahlbarem Grundbedarf und spürbaren Aufschlägen bei Luxusverbrauch ein. Zweitens greifen zeitlich begrenzte Verbote für Pools und Rasensprenger nur dann, wenn regional offiziell eine hohe Dürrestufe ausgerufen wird – und drittens fördern Städte Regenwasserzisternen, denn wer gesammeltes Regenwasser nutzt, darf seinen Garten natürlich frei pflegen.',
            marks: [
              ['Dein Hinweis auf gestaffelte Preise gefällt mir wirklich gut', 'clue'],
              ['Wie wäre daher folgender Kompromiss', 'clue'],
              ['gestaffelte Tarife mit bezahlbarem Grundbedarf und spürbaren Aufschlägen bei Luxusverbrauch', 'answer'],
              ['zeitlich begrenzte Verbote für Pools und Rasensprenger nur dann, wenn regional offiziell eine hohe Dürrestufe ausgerufen wird', 'answer'],
              ['fördern Städte Regenwasserzisternen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Damit kann ich mich sehr gut anfreunden! Gestaffelte Preise wirken im normalen Alltag fair, gesetzliche Grenzen greifen gezielt bei echter Wasserknappheit, und niemand wird bestraft, der klug Regenwasser sammelt. Halten wir diesen dreistufigen Vorschlag als gemeinsames Ergebnis fest.',
            marks: [
              ['Damit kann ich mich sehr gut anfreunden', 'clue'],
              ['Halten wir diesen dreistufigen Vorschlag als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Earn full B2 Interaction marks by reacting directly to your partner’s latest point (“Da hast du durchaus einen wichtigen Punkt …”, “Dein Hinweis auf … gefällt mir gut”) before refining your view and building a concrete compromise together.',
          ne: 'साथीको भर्खरैको तर्क सिधै समातेर (“Da hast du durchaus einen wichtigen Punkt …”, “Dein Hinweis auf … gefällt mir gut”) जवाफ फर्काए र अन्त्यमा ठोस साझा समाधान निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep Pro, Contra & bridge', ne: '१. पक्ष, विपक्ष र मध्यमार्ग तयार गर्नुहोस्' },
            en: 'Note 2 arguments for your side, 2 likely partner objections, and 1 workable compromise idea during your 15-minute prep.',
            ne: '१५ मिनेटको तयारीमै आफ्नो पक्षका २ तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. Keep turns interactive', ne: '२. पालैपालो संवाद चलाउनुहोस्' },
            en: 'Speak for ~30–40 seconds per turn, validate one piece of your partner’s objection, then counter with a concrete reason.',
            ne: 'एक पालो ३०–४० सेकेन्ड बोल्नुहोस्: पहिला साथीको कुराको एउटा पक्ष स्वीकार्नुहोस् अनि आफ्नो ठोस तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Land a clear compromise', ne: '३. स्पष्ट सम्झौतामा टुंग्याउनुहोस्' },
            en: 'In minute 4, combine both sides’ best ideas with “Wie wäre daher folgender Kompromiss …” and confirm agreement together.',
            ne: 'चौथो मिनेटमा दुवै पक्षका राम्रा विचार जोड्दै “Wie wäre daher folgender Kompromiss …” भनेर साझा सहमतिमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_28
